// All surfaces share the original 7.9-unit camera. Sample their illuminated
// contours only at transition boundaries, never during normal playback.
const heroTitle=document.querySelector('.hero h1')
const caption=document.querySelector('.hero .row small')
const langIndex=['en','es','pt-BR'].indexOf(document.documentElement.lang)
const lines=[
 ['Digital|products.|Creative AI.','Ideas|in full|bloom.','Code|in|motion.'],
 ['Productos|digitales.|IA creativa.','Ideas|que|florecen.','Código|que|se mueve.'],
 ['Produtos|digitais.|IA criativa.','Ideias|que|florescem.','Código|em|ação.']
][langIndex]
const labels=[['Form','Bloom','Flight'],['Forma','Flor','Vuelo'],['Forma','Flor','Voo']][langIndex]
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
function surface(id){
 if(!id){draw();return}
 const w=c.width,h=c.height,s=Math.min(w,h)/7.9
 ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,w,h)
 ctx.setTransform(s,0,0,s,w*.51,h*.51)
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
const hold=5500,travel=2250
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
 caption.textContent='0'+(id+1)+' / '+labels[id]
}
function renderHero(){
 if(!c.width||!c.height)return
 const period=hold+travel,slot=Math.floor(elapsed/period)%3,next=(slot+1)%3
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
caption.textContent='01 / '+labels[0]
heroTitle.setAttribute('aria-label',lines[0].replaceAll('|',' '))
requestAnimationFrame(animate)
function settle(){
 if(!paused)return
 const phase=elapsed%(hold+travel)
 if(phase>hold)elapsed+=hold+travel-phase
 renderHero()
}
matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',()=>requestAnimationFrame(settle))
