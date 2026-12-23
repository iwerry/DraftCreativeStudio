const a='<path fill="#ff592c" d="M32 1 62 63H22L35 51H43L32 27 19 55 2 63Z"/>'
const contacts='<g fill="none" stroke="#ff8863" stroke-width="3.5"><path d="M9 24V41L14 46M54 18V38L49 43"/><circle cx="9" cy="20" r="4"/><circle cx="54" cy="14" r="4"/></g>'
export const icon='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">'+a+contacts+'</svg>'
export const wordmark=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 278 66" fill="#f5f3ed" fill-rule="evenodd">
<path d="M1 11H22C60 11 60 63 22 63H1ZM14 23V51H22C42 51 42 23 22 23Z"/>
<path d="M58 11H82C107 11 109 39 94 45L106 63H90L80 47H71V63H58ZM71 22V36H82C93 36 93 22 82 22Z"/>
<g transform="translate(108 0)">${a}${contacts}</g>
<path d="M177 11H221V23H190V33H216V45H190V63H177ZM227 11H277V23H259V63H245V23H227Z"/>
</svg>`
export const scene=`<div class="depth" aria-hidden="true"><div class="light"></div>
<svg class="traces" viewBox="0 0 1440 960" preserveAspectRatio="xMidYMid slice" fill="none" stroke="currentColor">
<g id="circuit"><path d="M-10 210H105L192 123H294M-10 230H112L198 144H232M-10 756H80L231 605H400M-10 774H90L240 624H310M1450 85H1320L1168 237H1080M1450 110H1327L1174 263H1143M1450 760H1300L1200 660H999L926 587H843M1450 797H1280L1172 689H1080"/>
<circle cx="294" cy="123" r="5"/><circle cx="232" cy="144" r="4"/><circle cx="400" cy="605" r="5"/><circle cx="310" cy="624" r="4"/><circle cx="1080" cy="237" r="5"/><circle cx="1143" cy="263" r="4"/><circle cx="843" cy="587" r="5"/><circle cx="1080" cy="689" r="4"/></g>
<use href="#circuit" stroke="#ff8859" stroke-dasharray="46 480" class="signal"/></svg></div>`
export const css=`
body{background:#0e0d12;isolation:isolate}
.logo img{width:148px;height:auto;display:block}
.logo:hover{transform:translateY(-2px)}
.depth{position:fixed;inset:0;z-index:-1;overflow:hidden;pointer-events:none;background:radial-gradient(ellipse at 84% 18%,#34203b70,transparent 53%),linear-gradient(130deg,#0a0c14,#100e14 60%,#0a0b10)}
.light,.traces{position:absolute;inset:-16%;width:132%;height:132%}
.light{background:radial-gradient(ellipse 32% 48% at 72% 46%,#ff501729,transparent),radial-gradient(ellipse 36% 51% at 28% 62%,#8243ac40,transparent);animation:drift 17s ease-in-out infinite alternate}
.depth:after{content:'';position:absolute;inset:0;background:radial-gradient(#e7d5ff25 .8px,transparent 1px) 0 0/26px 26px;mask-image:linear-gradient(90deg,#0006,transparent 44%,#000)}
.traces{color:#ccb7e833;stroke-width:1.15;inset:-15% 0;width:100%;height:130%}
.signal{opacity:.62;animation:transmit 9s linear infinite}
@keyframes transmit{to{stroke-dashoffset:-1052}}
@keyframes drift{from{transform:translate(-5%,3%) rotate(-6deg)}to{transform:translate(6%,-5%) rotate(9deg)}}
.art,.stage{transform:perspective(1100px) rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg));transition:transform .28s ease-out;box-shadow:0 22px 55px #0004,inset 0 0 0 1px #ffffff19}
.art:after,.stage b{transition:translate .4s}
.stage:hover b{translate:0 -5px}
#studio{background:radial-gradient(ellipse at 16% 55%,#834ba524,transparent 58%)}
.paused .depth *{animation-play-state:paused}
.paused .art,.paused .stage{transform:none}
@media(max-width:820px){.logo img{width:118px}.traces{opacity:.55}.light{animation-duration:28s}}
@media(prefers-reduced-motion:reduce){.depth *,.stage i{animation-play-state:paused}.stage:hover b,.cards a:hover b,.cards a:hover .art:before,.logo:hover{transform:none;translate:none}}
`
export const motion=`
const traces=document.querySelector('.traces')
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const desktop=matchMedia('(min-width:821px) and (pointer:fine)')
let scrollFrame=0
function depth(){
 scrollFrame=0
 const progress=scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)
 const active=!paused&&!reduced.matches
 traces.style.transform=active?'translate3d(0,'+((.5-progress)*(desktop.matches?20:7))+'%,0)':'none'
 c.style.transform=active&&desktop.matches?'translateY('+Math.min(scrollY*.075,52)+'px)':'none'
}
function scheduleDepth(){if(!scrollFrame)scrollFrame=requestAnimationFrame(depth)}
addEventListener('scroll',scheduleDepth,{passive:true})
addEventListener('resize',scheduleDepth)
btn.addEventListener('click',scheduleDepth)
reduced.addEventListener('change',()=>{paused=reduced.matches;state();depth()})
depth()
for(const panel of document.querySelectorAll('.art,.stage')){
 panel.addEventListener('pointermove',e=>{
  if(paused||!desktop.matches||reduced.matches)return
  const box=panel.getBoundingClientRect()
  panel.style.setProperty('--rx',((.5-(e.clientY-box.top)/box.height)*9)+'deg')
  panel.style.setProperty('--ry',(((e.clientX-box.left)/box.width-.5)*12)+'deg')
 })
 panel.addEventListener('pointerleave',()=>{panel.style.removeProperty('--rx');panel.style.removeProperty('--ry')})
}
`
