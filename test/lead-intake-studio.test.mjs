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
