const reply=(status,ready=false)=>Response.json({ready},{status,headers:{'Cache-Control':'no-store'}})
const topics=['Web','AI','Motyro','Other']
export default {
 async fetch(request,env){
  const url=new URL(request.url)
  if(url.pathname!='/api/contact') return env.ASSETS.fetch(request)
  const ready=Boolean(env.CONTACT_TO&&env.MAILER&&env.CONTACT_FROM&&env.CONTACT_LIMIT)
  if(request.method==='GET')return reply(200,ready)
  if(request.method!=='POST')return reply(405)
  if(!ready)return reply(503)
  if(request.headers.get('Origin')!==url.origin||url.hostname!=='draftcreative.com.br')return reply(403)
  if(request.headers.get('Content-Type')!=='application/json')return reply(415)
  const length=Number(request.headers.get('Content-Length'))
  if(!length||length>12000)return reply(413)
  try{
   const limited=await env.CONTACT_LIMIT.limit({key:request.headers.get('CF-Connecting-IP')||'unknown'})
   if(!limited.success)return reply(429)
   const data=await request.json().catch(()=>null)
   if(!data||data.website||!topics.includes(data.topic))return reply(400)
   const {name,email,brief,topic}=data
   if(typeof name!=='string'||!name.trim()||name.length>90||/[\r\n]/.test(name)||
    typeof email!=='string'||email.length>254||!/^[-a-z0-9._+]+@[a-z0-9.-]+\.[a-z]{2,}$/i.test(email)||
    typeof brief!=='string'||brief.trim().length<10||brief.length>2000)return reply(400)
   await env.MAILER.send({from:env.CONTACT_FROM,to:env.CONTACT_TO,replyTo:email,subject:'Draft | '+topic,text:[name,email,topic,'',brief].join('\n')})
   return reply(202,true)
  }catch{return reply(502)}
 }
}
