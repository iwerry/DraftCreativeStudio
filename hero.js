// All surfaces share the original 7.9-unit camera. Sample their illuminated
// contours only at transition boundaries, never during normal playback.
const heroTitle=document.querySelector('.hero h1')
const caption=document.querySelector('.hero .row small')
const langIndex=['en','es','pt-BR'].indexOf(document.documentElement.lang)
const lines=[
 ['Digital|products.|Creative AI.','Ideas|in full|bloom.','Art|in|motion.','Built|with|code.','Apps|for real|people.','Stories|on|film.','Light|in|focus.'],
 ['Productos|digitales.|IA creativa.','Ideas|que|florecen.','Arte|que|se mueve.','Ideas|en|código.','Apps|para|personas.','Historias|en|vídeo.','Luz|en|foco.'],
 ['Produtos|digitais.|IA criativa.','Ideias|que|florescem.','Arte|em|ação.','Ideias|em|código.','Apps|para|pessoas.','Histórias|em|vídeo.','Luz|em|foco.']
][langIndex]
const labels=[['Form','Bloom','Flight','Code','Apps','Film','Focus'],['Forma','Flor','Vuelo','Código','Apps','Cine','Foco'],['Forma','Flor','Voo','Código','Apps','Cinema','Foco']][langIndex]
const glow=document.createElement('div')
glow.className='cursor-light'
glow.setAttribute('aria-hidden','true')
document.body.append(glow)
let mx=0,my=0,px=0,py=0,lit=false
addEventListener('pointermove',e=>{
 if(e.pointerType!=='mouse'||paused)return
 mx=e.clientX;my=e.clientY
 if(!lit){px=mx;py=my;lit=true;glow.style.opacity='1'}
},{passive:true})
document.addEventListener('pointerleave',()=>{lit=false;glow.style.opacity='0'})
function follow(){
 if(!lit)return
 px+=(mx-px)*.15;py+=(my-py)*.15
 glow.style.transform='translate3d('+px+'px,'+py+'px,0)'
 dx=(px/innerWidth-.5)*.42;dy=(py/innerHeight-.5)*.32
}
const tau=PI*2
const clamp=x=>Math.max(0,Math.min(x,1))
const ease=x=>x*x*(3-2*x)
// Layered outlines share a rotating extrusion axis.
function objects(id){
 const yaw=.34*sin(t*1.2)+dx,tip=.22*cos(t)+dy
 ctx.rotate(.08*sin(t*.6))
 function layer(path,z,solid=false,width=.026){
  ctx.save()
  ctx.transform(cos(yaw),sin(yaw)*sin(tip),0,cos(tip),z*sin(yaw),-z*sin(tip))
  const fill=ctx.createLinearGradient(-2,-3,2,3)
  fill.addColorStop(0,'#ffe1af');fill.addColorStop(.28,'#ff8040')
  fill.addColorStop(.58,'#ff4214');fill.addColorStop(1,'#ffab58')
  ctx.lineJoin='round';ctx.lineCap='round'
  if(solid){ctx.fillStyle='#230e0b';ctx.fill(path,'evenodd')}
  ctx.strokeStyle=fill;ctx.lineWidth=width;ctx.stroke(path);ctx.restore()
 }
 function extrude(path,depth=.9,n=24){
  for(let j=0;j<=n;j++){
   ctx.globalAlpha=.28+.72*j/n
   layer(path,depth*(j/n-.5),j===n,j===n?.048:.018)
  }
 }
 function rect(x,y,w,h,r){
  const p=new Path2D();p.roundRect(x,y,w,h,r);return p
 }
 function disk(x,y,r){
  const p=new Path2D();p.arc(x,y,r,0,tau);return p
 }
 if(id===3){
  const path=new Path2D('M-1.26 -1.93 L-3.43 0 -1.26 1.93 -.86 1.43 -2.41 0 -.86 -1.43 Z M1.26 -1.93 L3.43 0 1.26 1.93 .86 1.43 2.41 0 .86 -1.43 Z M.41 -2.54 L1.04 -2.54 -.41 2.54 -1.04 2.54 Z')
  extrude(path,1.35)
  for(let j=0;j<9;j++){
   ctx.save();ctx.scale(1-j*.012,1-j*.015)
   layer(path,.7+j*.013,false,.012);ctx.restore()
  }
 }else if(id===4){
  extrude(rect(-1.83,-3.27,3.66,6.54,.53),.66)
  layer(rect(-1.7,-3.12,3.4,6.24,.45),.36)
  layer(rect(-.43,-2.95,.86,.15,.075),.37,true)
  layer(rect(-.54,2.82,1.08,.05,.025),.39)
  for(let j=0;j<12;j++){
   const y=-2.08+Math.floor(j/3)*1.16,x=(j%3-1)*1.04
   const z=.56+.29*sin(t*2-j*.52)
   for(let n=0;n<6;n++)layer(rect(x-.39,y-.39,.78,.78,.2),z+n*.046,n===0,.026)
   layer(disk(x,y,.115),z+.32,false,.07)
  }
 }else if(id===5){
  const frame=new Path2D('M-3.2 -1.38 Q-3.2 -1.8 -2.78 -1.8 H-1.2 L-.75 -2.46 H1.04 L1.56 -1.8 H2.78 Q3.2 -1.8 3.2 -1.38 V1.72 Q3.2 2.14 2.78 2.14 H-2.78 Q-3.2 2.14 -3.2 1.72 Z')
  extrude(frame,1)
  layer(rect(-2.67,-2.04,.88,.22,.06),.35,true)
  layer(rect(1.98,-1.43,.73,.37,.08),.53)
  for(let j=0;j<10;j++)layer(rect(-3+j*.067,-1.17,.06,2.84,.03),.54)
  for(let j=0;j<26;j++)layer(disk(.18,.13,1.59-j*.009),.53+j*.04,j===25)
  for(let j=0;j<10;j++)layer(disk(.18,.13,1.26-j*.093),1.55-j*.065,false,.034)
  layer(disk(-.22,-.25,.15),1.59,false,.13)
 }else{
  ctx.rotate(t*.25)
  for(let j=0;j<12;j++)layer(disk(0,0,3.22-j*.029),.4-j*.078)
  const r=1.02+.44*sin(t*2.1)
  for(let i=0;i<8;i++){
   ctx.rotate(tau/8)
   for(let j=0;j<27;j++){
    const a=j/27*tau/8
    const p=new Path2D()
    p.moveTo(r*cos(a),r*sin(a))
    p.quadraticCurveTo(1.9*cos(a+.48),1.9*sin(a+.48),2.83*cos(a+1.05),2.83*sin(a+1.05))
    layer(p,.1+j*.014,false,j===0?.058:.025)
   }
  }
  layer(disk(0,0,r),.1)
 }
}

function surface(id){
 if(!id){draw();return}
 const w=c.width,h=c.height,s=Math.min(w,h)/7.9
 ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,w,h)
 ctx.setTransform(s,0,0,s,w*.51,h*.51)
 if(id>=3){objects(id);return}
 const yaw=dx+.14*sin(t),pitch=dy+.18*cos(t*.8)
 const cy=cos(yaw),sy=sin(yaw),cp=cos(pitch),sp=sin(pitch)
 function project(x,y,z){
  const u=x*cy+z*sy,v=z*cy-x*sy,q=11/(11-v*cp-y*sp)
  return [u*q,(y*cp-v*sp)*q]
 }
 function leaf(fn,steps,n,hot){
  const path=new Path2D()
  for(let j=0;j<=steps;j++)path.lineTo(...fn(j/steps,-1))
  for(let j=steps;j>=0;j--)path.lineTo(...fn(j/steps,1))
  path.closePath()
  ctx.fillStyle='#210e14';ctx.fill(path)
  ctx.strokeStyle='#ff9560';ctx.lineWidth=.015;ctx.stroke(path)
  const g=ctx.createLinearGradient(...fn(.01,0),...fn(1,0))
  g.addColorStop(0,'#8e1e09');g.addColorStop(.35,'#ff4513')
  g.addColorStop(.73,hot?'#ff9458':'#ff5319');g.addColorStop(1,'#ffe1a2')
  ctx.strokeStyle=g
  for(let i=0;i<=n;i++){
   const v=2*i/n-1
   ctx.lineWidth=.009+.012*(.5+.5*cos(v*8+t))
   ctx.beginPath()
   for(let j=0;j<=steps;j++)ctx.lineTo(...fn(j/steps,v))
   ctx.stroke()
  }
 }
 if(id===1){
  ctx.rotate(t*.12)
  for(let layer=0;layer<3;layer++){
   const count=layer===0?10:layer===1?8:6
   for(let k=0;k<count;k++){
    const angle=tau*k/count+layer*.58
    const length=(3.34-layer*.68)*(.96+.04*sin(t*2+k*.6))
    leaf((u,v)=>{
     const width=(.87-layer*.08)*Math.pow(Math.max(0,sin(PI*u)),.64)*(.58+.66*u)
     const r=.13+u*length,a=angle+.42*u*u
     const z=layer*.42+.44*sin(u*PI)+.42*v*v*width+.19*sin(2*t+angle)*u
     return project(r*cos(a)-width*v*sin(a),r*sin(a)+width*v*cos(a),z)
    },26,27,layer===1)
   }
  }
  for(let j=0;j<240;j++){
   const r=.5*Math.sqrt(j/240),a=j*2.39996
   ctx.beginPath();ctx.arc(...project(r*cos(a),r*sin(a),1.48-r*r),.026,0,tau)
   ctx.fillStyle=j%3?'#ffa843':'#fff2be';ctx.fill()
  }
 }else{
  ctx.rotate(-.13+.055*sin(t))
  for(const side of [-1,1]){
   const flap=.42+.33*sin(t*2.7+side*.14)
   for(const top of [false,true]){
    leaf((u,v)=>{
     const q=Math.max(0,sin(PI*u))
     const x=top?3.23*u+.58*v*q:1.97*u+.74*v*q
     const y=top?-.31-2.17*u+.88*v*q+.34*sin(2*PI*u):-.09+2.43*u-.79*v*q+.24*sin(PI*u)
     return project(side*(.05+x*cos(flap)),y,x*sin(flap)-.34*q*(1-v*v)-.42)
    },38,42,top)
   }
   ctx.strokeStyle='#ff9f65';ctx.lineWidth=.023
   ctx.beginPath();ctx.moveTo(0,-.68);ctx.quadraticCurveTo(.22*side,-1.52,.72*side,-1.76);ctx.stroke()
   ctx.beginPath();ctx.arc(.72*side,-1.76,.052,0,tau);ctx.fillStyle='#ffe2ac';ctx.fill()
  }
  for(let j=0;j<20;j++){
   ctx.beginPath();ctx.ellipse(0,-.74+j*.11,.13-.004*j,.085,0,0,tau)
   ctx.fillStyle=j%2?'#ff5c21':'#ffba76';ctx.fill()
  }
 }
}
const sampler=document.createElement('canvas')
sampler.width=sampler.height=300
const scan=sampler.getContext('2d',{willReadFrequently:true})
function sample(id){
 surface(id)
 const size=Math.min(c.width,c.height)
 scan.clearRect(0,0,300,300)
 scan.drawImage(c,c.width*.51-size/2,c.height*.51-size/2,size,size,0,0,300,300)
 const data=scan.getImageData(0,0,300,300).data,p=[]
 for(let j=0;j<data.length;j+=4){
  if(data[j]>96&&data[j+3]>70)p.push(j/4)
 }
 return p.length?p:[45150]
}
let elapsed=0,cloud=null,current=0
const hold=4100,travel=1800
function particles(a,b){
 const from=sample(a),to=sample(b)
 let seed=73
 const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const points=[]
 for(let i=0;i<(innerWidth<821?3200:6800);i++){
  const p=from[Math.floor(random()*from.length)],q=to[Math.floor(random()*to.length)]
  const angle=random()*tau,r=15+random()*113
  points.push([p%300,p/300|0,q%300,q/300|0,r*cos(angle),r*sin(angle),random()*.28,.35+random()*.85])
 }
 return points
}
function headline(id){
 if(id===current)return
 current=id
 const nodes=[]
 for(const line of lines[id].split('|')){
  if(nodes.length)nodes.push(document.createElement('br'))
  nodes.push(document.createTextNode(line.replace(/\.$/,'')))
  if(line.endsWith('.')){const dot=document.createElement('em');dot.textContent='.';nodes.push(dot)}
 }
 heroTitle.replaceChildren(...nodes)
 caption.textContent='0'+(id+1)+' — 07 / '+labels[id]
}
function renderHero(){
 if(!c.width||!c.height)return
 const period=hold+travel,slot=Math.floor(elapsed/period)%lines.length,next=(slot+1)%lines.length
 const phase=(elapsed%period-hold)/travel
 headline(phase<.5?slot:next)
 if(phase<=0){cloud=null;surface(slot);heroTitle.style.opacity='1';heroTitle.style.transform='';return}
 if(!cloud)cloud=particles(slot,next)
 const away=ease(clamp(Math.abs(phase-.5)*6))
 heroTitle.style.opacity=String(away)
 heroTitle.style.transform='translateY('+((phase<.5?-1:1)*(1-away)*12)+'px)'
 const s=Math.min(c.width,c.height)/300
 const opacity=ease(clamp(Math.min(phase,1-phase)*6))
 if(opacity<1)surface(phase<.5?slot:next)
 ctx.setTransform(1,0,0,1,0,0)
 if(opacity===1)ctx.clearRect(0,0,c.width,c.height)
 else{ctx.globalCompositeOperation='destination-out';ctx.globalAlpha=opacity;ctx.fillStyle='#000';ctx.fillRect(0,0,c.width,c.height)}
 ctx.setTransform(s,0,0,s,c.width*.51-150*s,c.height*.51-150*s)
 ctx.globalCompositeOperation='lighter';ctx.globalAlpha=opacity*.86
 for(let i=0;i<cloud.length;i++){
  const [x,y,X,Y,u,v,lag,r]=cloud[i],f=ease(clamp((phase-lag)/.72)),k=sin(PI*f)
  const a=x+(X-x)*f+k*(u*cos(f*3)-v*sin(f*3)),b=y+(Y-y)*f+k*(u*sin(f*3)+v*cos(f*3))
  const radius=r*(1+.48*k)
  ctx.fillStyle=i%8===0?'#ffe1a2':i%4===0?'#ff8735':'#ed390c'
  ctx.fillRect(a,b,radius,radius)
 }
 ctx.globalCompositeOperation='source-over';ctx.globalAlpha=1
}
function animate(now){
 if(visible&&!paused&&!document.hidden&&now-last>=32){
  const dt=Math.min(now-last,55)
  last=now;elapsed+=dt;t+=dt*.00052
  follow();renderHero()
 }
 requestAnimationFrame(animate)
}
caption.textContent='01 — 07 / '+labels[0]
heroTitle.setAttribute('aria-label',lines[0].replaceAll('|',' '))
requestAnimationFrame(animate)
function settle(){
 if(!paused)return
 const phase=elapsed%(hold+travel)
 if(phase>hold)elapsed+=hold+travel-phase
 renderHero()
}
matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',()=>requestAnimationFrame(settle))
// Once the hero is out of view, reuse its artwork as a low-contrast backdrop.
// Cache a single frame per section; scroll changes only the layer transform.
const echo=document.createElement('canvas')
echo.className='echo'
echo.width=echo.height=580
const echoCtx=echo.getContext('2d')
document.querySelector('.depth').append(echo)
const chapters=[['services',3],['work',5],['products',1],['studio',6],['contact',2]].map(([key,id])=>[document.getElementById(key),id])
let lastEcho=-1,echoRequest=0
function updateEcho(){
 echoRequest=0
 const y=scrollY,windowH=innerHeight
 if(paused||matchMedia('(prefers-reduced-motion: reduce)').matches||y<1){
  echo.style.opacity='0';return
 }
 let id=-1
 for(const [section,key] of chapters)if(section.getBoundingClientRect().top<windowH*.63)id=key
 if(id===-1||visible){echo.style.opacity='0';return}
 if(id!==lastEcho&&c.width&&c.height){
  lastEcho=id
  const size=Math.min(c.width,c.height)
  surface(id)
  echoCtx.clearRect(0,0,580,580)
  echoCtx.drawImage(c,c.width*.51-size/2,c.height*.51-size/2,size,size,0,0,580,580)
  renderHero()
 }
 const progress=y/Math.max(1,document.documentElement.scrollHeight-windowH)
 echo.style.opacity=innerWidth>820?'.15':'.09'
 echo.style.transform='translateY('+(-progress*29)+'vh) rotate('+(progress*68-30)+'deg) scale('+(.8+.4*progress)+')'
}
function scrollEcho(){if(!echoRequest)echoRequest=requestAnimationFrame(updateEcho)}
addEventListener('scroll',scrollEcho,{passive:true})
btn.addEventListener('click',scrollEcho)
new IntersectionObserver(scrollEcho).observe(c)
