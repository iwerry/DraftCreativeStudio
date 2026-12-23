const form=document.querySelector('#brief')
const submit=form.querySelector('button')
const feedback=form.querySelector('output')
const fallback=document.querySelector('#alternative')
const fields=form.elements
const topicLinks=document.querySelectorAll('[data-topic]')
for(const link of topicLinks)link.onclick=()=>{fields.topic.value=link.dataset.topic}
function offline(){
 submit.hidden=true
 fallback.hidden=false
 feedback.textContent=form.dataset.offline
}
async function init(){
 try{
  const response=await fetch('/api/contact',{cache:'no-store'})
  if(!response.ok||!(await response.json()).ready)return offline()
  submit.hidden=false
  fallback.hidden=true
  feedback.textContent=''
 }catch{offline()}
}
form.onsubmit=async e=>{
 e.preventDefault()
 if(submit.hidden||submit.disabled)return
 submit.disabled=true
 feedback.textContent='…'
 try{
  const response=await fetch('/api/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(Object.fromEntries(new FormData(form))),signal:AbortSignal.timeout(15000)})
  if(response.status!==202||!(await response.json()).ready)throw Error()
  feedback.textContent=form.dataset.sent
  form.reset()
 }catch{
  feedback.textContent=form.dataset.failed
  fallback.hidden=false
 }finally{submit.disabled=false}
}
fallback.querySelector('button').onclick=async()=>{
 const text=[fields.name.value,fields.email.value,fields.topic.value,fields.brief.value].join('\n')
 try{await navigator.clipboard.writeText(text);feedback.textContent=form.dataset.copied}
 catch{fields.brief.focus();fields.brief.select()}
}
init()
