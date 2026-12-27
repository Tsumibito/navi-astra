import test from 'node:test';
import assert from 'node:assert/strict';
import worker from '../workers/lead-intake/src/index.ts';

test('all form types retain page language and use geography from Cloudflare', async()=>{
  const sent=[];
  const env={LEAD_QUEUE:{async send(body){sent.push(JSON.parse(JSON.stringify(body)));}}};
  const edge={country:'FR',region:'Île-de-France',regionCode:'IDF',city:'Paris',timezone:'Europe/Paris'};
  for(const kind of ['contact','newsletter']){
    const request=new Request('https://forms.navi.training/api/public/leads',{
      method:'POST',headers:{Origin:'https://navi.training','CF-Connecting-IP':'192.0.2.1'},
      body:JSON.stringify({submissionId:'synthetic-context-1234',kind,email:'probe@example.test',consent:true,
        locale:'ua',sourceUrl:'https://navi.training/ua/',utm:'utm_source=fixture',
        context:{region:'Ionian Islands'},geo:{countryCode:'XX'},ip:'192.0.2.9'}),
    });
    Object.defineProperty(request,'cf',{value:edge});
    assert.equal((await worker.fetch(request,env)).status,202);
  }
  for(const body of sent){
    assert.equal(body.locale,'ua');
    assert.equal(body.sourceUrl,'https://navi.training/ua/');
    assert.equal(body.utm,'utm_source=fixture');
    assert.deepEqual(body.context,{region:'Ionian Islands'});
    assert.equal(body.ip,'192.0.2.1');
    assert.deepEqual(body.geo,{countryCode:'FR',region:'Île-de-France',regionCode:'IDF',city:'Paris',timezone:'Europe/Paris'});
  }
  assert.equal(sent.length,2);
});

test('queued deliveries authenticate to Studio and retry a failed notification', async(t)=>{
  const replies=[503,200], requests=[];
  t.mock.method(globalThis,'fetch',async(url,request)=>{
    requests.push({url,request});
    return new Response(null,{status:replies.shift()});
  });
  const actions=[];
  const message={body:{submissionId:'synthetic-probe-1234'},attempts:1,
    ack(){actions.push('ack');},retry(){actions.push('retry');}};
  const env={STUDIO_INTAKE_URL:'https://studio.example/api/intake',NAVI_INTAKE_TOKEN:'synthetic'};
  for(let i=0;i<2;i++) await worker.queue({messages:[message]},env);
  assert.deepEqual(actions,['retry','ack']);
  for(const {url,request} of requests){
    assert.equal(url,env.STUDIO_INTAKE_URL);
    assert.equal(request.headers.Authorization,'Bearer synthetic');
    assert.deepEqual(JSON.parse(request.body),message.body);
  }
});

test('charter files go only to Studio with explicit permission and never to the public queue',async t=>{
  const requests=[];
  t.mock.method(globalThis,'fetch',async(url,req)=>{
    const data=JSON.parse(req.body);
    requests.push(data);
    return Response.json({ok:true,charterStage:data.stage});
  });
  const env={STUDIO_INTAKE_URL:'https://studio.example/api/intake',NAVI_INTAKE_TOKEN:'synthetic'};
  async function send(stage,consent,withFile){
    const body=new FormData();
    body.set('payload',JSON.stringify({submissionId:'synthetic-request-12',email:'test@example.invalid',
      kind:'contact',consent:true,service:'yacht-charter',stage,licenceConsent:consent}));
    if(withFile)body.set('licence',new File(['%PDF-test'],'sample.pdf',{type:'application/pdf'}));
    const req=new Request('https://forms.navi.training/api/public/charter',{method:'POST',
      headers:{Origin:'https://navi.training','Content-Length':'1024'},body});
    return (await worker.fetch(req,env)).status;
  }
  assert.equal(await send('contact',false,false),200);
  assert.equal(await send('contact',true,true),422);
  assert.equal(await send('complete',false,true),422);
  assert.equal(await send('complete',true,true),200);
  assert.equal(requests.length,2);
  assert.equal(requests[0].licence,undefined);
  assert.equal(requests[1].licence.content,Buffer.from('%PDF-test').toString('base64'));
});

test('only accepted complete requests queue a minimal availability check', async t=>{
  const sent=[];
  const env={STUDIO_INTAKE_URL:'https://studio.example/api/intake',NAVI_INTAKE_TOKEN:'synthetic',
    CHARTER_CHECKS:{async send(data){sent.push(data)}}};
  let accepted=true;
  t.mock.method(globalThis,'fetch',async(_,req)=>Response.json(
    {charterStage:JSON.parse(req.body).stage},{status:accepted?200:422}));
  async function post(stage,start='2027-04-03'){
    const body=new FormData();
    body.set('payload',JSON.stringify({submissionId:'synthetic-request-12',email:'test@example.invalid',
      kind:'contact',consent:true,service:'yacht-charter',stage,context:{yacht_id:'9842421430902509',
      requested_start:start,requested_end:'2027-04-10',adults:'2',children:'0',
      charter_format:'bareboat',skipper_qualification:'private'}}));
    const req=new Request('https://forms.navi.training/api/public/charter',{method:'POST',
      headers:{Origin:'https://navi.training','Content-Length':'1024'},body});
    return (await worker.fetch(req,env)).status;
  }
  await post('contact');
  await post('complete','2027-04-04');
  accepted=false;
  await post('complete');
  assert.equal(sent.length,0);
  accepted=true;
  assert.equal(await post('complete'),200);
  assert.deepEqual(sent,[{yacht:'9842421430902509',from:'2027-04-03',to:'2027-04-10',
    adults:2,children:0,format:'bareboat'}]);
});
