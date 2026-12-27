interface LeadSubmission {
  submissionId: string
  kind: 'contact' | 'newsletter'
  email: string
  consent: true
  [key: string]: unknown
}

interface CharterCheck {
  yacht: string
  from: string
  to: string
  adults: number
  children: number
  format: string
}

function checkTarget(context: unknown): CharterCheck | null {
  if (!context || typeof context !== 'object') return null
  const {yacht_id:yacht, requested_start:from, requested_end:to, adults, children,
    charter_format:format} = context as Record<string, unknown>
  if (typeof yacht !== 'string' || !/^\d{1,20}$/.test(yacht) ||
      typeof from !== 'string' || typeof to !== 'string' ||
      typeof format !== 'string' || !['bareboat','skippered'].includes(format)) return null
  for (const day of [from,to]) {
    const d = new Date(day)
    if (!/^\d{4}-\d{2}-\d{2}$/.test(day) || d.getUTCDay() !== 6 ||
        d.toISOString().slice(0,10) !== day) return null
  }
  if (from >= to || ![adults,children].every(n => typeof n === 'string' && /^\d{1,2}$/.test(n))
      || Number(adults) < 1) return null
  return {yacht,from,to,adults:Number(adults),children:Number(children),format}
}

interface Env {
  CHARTER_CHECKS?: Queue<CharterCheck>
  LEAD_QUEUE: Queue<LeadSubmission>
  STUDIO_INTAKE_URL: string
  NAVI_INTAKE_TOKEN: string
}

async function charter(request:Request,env:Env,origin:string){
  const max=5*1024*1024
  if(Number(request.headers.get('Content-Length') || Infinity)>max+32768)return response({ok:false},origin,413)
  const form=await request.formData().catch(()=>null)
  const payload=form?.get('payload')
  if(typeof payload!=='string'||payload.length>20000)return response({ok:false},origin,422)
  let data
  try {data=JSON.parse(payload)} catch{return response({ok:false},origin,422)}
  if(!validSubmission(data)||data.kind!=='contact'||!['contact','complete'].includes(String(data.stage))||
     !['yacht-charter','yacht-charter-hold'].includes(String(data.service))||data.company)
    return response({ok:false},origin,422)
  delete data.licence
  const file=form?.get('licence')
  if(file){
    if(data.stage!=='complete'||typeof file==='string'||!file.size||file.size>max||
      !['application/pdf','image/jpeg','image/png'].includes(file.type)||data.licenceConsent!==true)
      return response({ok:false},origin,422)
    const bytes=new Uint8Array(await file.arrayBuffer())
    let binary=''
    for(let i=0;i<bytes.length;i+=16384)binary+=String.fromCharCode(...bytes.subarray(i,i+16384))
    data.licence={mime:file.type,content:btoa(binary)}
  }
  // Synchronous private handoff. Never put documents or contact drafts in the notification queue.
  const result=await fetch(env.STUDIO_INTAKE_URL,{method:'POST',
    headers:{'Content-Type':'application/json',Authorization:'Bearer '+env.NAVI_INTAKE_TOKEN},
    body:JSON.stringify({...data,ip:request.headers.get('CF-Connecting-IP')||'',userAgent:request.headers.get('User-Agent')||''})})
  const ok=result.ok && (await result.json<{charterStage?:string}>()).charterStage===data.stage
  // The consumer must resolve the approved base/operator and deduplicate by search parameters.
  if (ok && data.stage === 'complete' && env.CHARTER_CHECKS) {
    const query = checkTarget(data.context)
    if (query) {
      try { await env.CHARTER_CHECKS.send(query) }
      catch { console.warn('charter_check_enqueue_failed') }
    }
  }
  return response({ok},origin,ok?200:result.status===422?422:503)
}

const allowedOrigins = new Set(['https://navi.training', 'https://www.navi.training'])

function cors(origin: string): Record<string, string> {
  return {
    'Access-Control-Allow-Origin': origin,
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Max-Age': '86400',
    Vary: 'Origin',
  }
}

function response(body: Record<string, unknown>, origin: string, status = 200): Response {
  return Response.json(body, {
    status,
    headers: { 'Cache-Control': 'no-store', ...cors(origin) },
  })
}

function validSubmission(value: unknown): value is LeadSubmission {
  if (!value || typeof value !== 'object') return false
  const data = value as Record<string, unknown>
  return /^[a-zA-Z0-9_-]{16,100}$/.test(String(data.submissionId || ''))
    && ['contact', 'newsletter'].includes(String(data.kind))
    && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(data.email || ''))
    && data.consent === true
}

export default {
  async fetch(request, env): Promise<Response> {
    const origin = request.headers.get('Origin') || ''
    const allowed = allowedOrigins.has(origin) || /^https:\/\/[a-z0-9-]+\.navi-training\.pages\.dev$/.test(origin)
    if (!allowed) return response({ ok: false, error: 'origin_not_allowed' }, 'https://navi.training', 403)
    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors(origin) })
    if (request.method !== 'POST') return response({ ok: false, error: 'method_not_allowed' }, origin, 405)
    if(new URL(request.url).pathname==='/api/public/charter')return charter(request,env,origin)
    const body = await request.json().catch(() => null)
    if (!validSubmission(body)) return response({ ok: false, error: 'invalid_fields' }, origin, 422)
    delete body.licence
    delete body.stage
    const edge = request.cf
    const enriched = {
      ...body,
      ip: request.headers.get('CF-Connecting-IP') || '',
      userAgent: request.headers.get('User-Agent') || '',
      geo: {
        countryCode: edge?.country,
        region: edge?.region,
        regionCode: edge?.regionCode,
        city: edge?.city,
        timezone: edge?.timezone,
      },
      queuedAt: new Date().toISOString(),
    }
    await env.LEAD_QUEUE.send(enriched, { contentType: 'json' })
    return response({ ok: true, queued: true, submissionId: body.submissionId }, origin, 202)
  },

  async queue(batch, env): Promise<void> {
    for (const message of batch.messages) {
      try {
        const upstream = await fetch(env.STUDIO_INTAKE_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + env.NAVI_INTAKE_TOKEN },
          body: JSON.stringify(message.body),
        })
        if (upstream.ok) {
          message.ack()
        } else if (upstream.status !== 422 && upstream.status !== 400) {
          message.retry({ delaySeconds: Math.min(30 * (2 ** message.attempts), 900) })
        } else {
          console.error('Permanent lead rejection', message.body.submissionId, upstream.status)
          message.ack()
        }
      } catch (error) {
        console.error('Transient lead delivery failure', message.body.submissionId, error)
        message.retry({ delaySeconds: Math.min(30 * (2 ** message.attempts), 900) })
      }
    }
  },
} satisfies ExportedHandler<Env, LeadSubmission>
