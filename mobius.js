const $=id=>document.getElementById(id)
const canvas=document.querySelector('canvas'),ctx=canvas.getContext('2d')
const names='C C♯ D E♭ E F F♯ G A♭ A B♭ B'.split(' ')
const labels=['Unison','Minor second','Major second','Minor third','Major third','Perfect fourth','Tritone']
const mod=n=>(n+12)%12
const key=(a,b)=>Math.min(a,b)*12+Math.max(a,b)
const dots=[]
for(let i=0;i<12;i++)for(let d=i%2;d<=12;d+=2){
  const a=mod((i-d)/2),b=mod((i+d)/2)
  dots.push({m:i/2,d,a,b,id:key(a,b)})
}
let yaw=.55,tilt=.78,drag,timer,audio,hits=[]
function draw(){
  const w=canvas.clientWidth,h=canvas.clientHeight,r=devicePixelRatio
  canvas.width=Math.round(w*r);canvas.height=Math.round(h*r)
  ctx.scale(r,r)
  const scale=Math.min(w/3.26,h/3.12)*1.02
  function project(m,d){
    const u=m*Math.PI/3,v=(d-6)*.078
    const radius=1+v*Math.cos(u/2)
    const x=radius*Math.cos(u+yaw),y=radius*Math.sin(u+yaw),z=v*Math.sin(u/2)
    return [w/2+x*scale,h/2+(y*Math.sin(tilt)-z*Math.cos(tilt))*scale,y*Math.cos(tilt)+z*Math.sin(tilt)]
  }
  for(let i=0;i<96;i++)for(let j=0;j<12;j++){
    const m=i/16,n=(i+1)/16
    ctx.beginPath()
    for(const [x,y] of [project(m,j),project(n,j),project(n,j+1),project(m,j+1)])ctx.lineTo(x,y)
    ctx.closePath();ctx.fillStyle='rgba(64,202,190,.16)';ctx.fill()
    ctx.strokeStyle='rgba(114,222,218,.10)';ctx.stroke()
  }
  for(const d of [0,6,12]){
    ctx.beginPath()
    for(let i=0;i<=144;i++)ctx.lineTo(...project(i/24,d).slice(0,2))
    ctx.strokeStyle=d===6?'#ffc871':'#60deca';ctx.lineWidth=2;ctx.stroke()
  }
  const a=$('a').selectedIndex,b=$('b').selectedIndex
  $('readout').textContent=names[a]+' + '+names[b]+' · '+labels[Math.min(mod(a-b),mod(b-a))]+(timer?' · step '+stepCount+'/12':'')
  hits=dots.map(p=>{
    const [x,y,z]=project(p.m,p.d)
    return {...p,x,y,z,on:p.id===key(a,b)}
  }).sort((p,q)=>p.on-q.on||p.z-q.z)
  for(const p of hits){
    ctx.beginPath();ctx.arc(p.x,p.y,p.on?9:w<520?3.5:5,0,Math.PI*2)
    ctx.fillStyle=p.on?'white':p.d===6?'#ffc871':'#74e3d8'
    ctx.strokeStyle=p.on?'#ee9652':'#102432';ctx.lineWidth=p.on?4:1.5;ctx.fill();ctx.stroke()
  }
}
function play(a=$('a').selectedIndex,b=$('b').selectedIndex){
  audio??=new AudioContext();audio.resume()
  ;[48+a,60+b].forEach((midi,i)=>{
    const o=audio.createOscillator(),g=audio.createGain(),t=audio.currentTime
    o.type=i?'sine':'triangle';o.frequency.value=440*2**((midi-69)/12)
    g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.14,t+.02)
    g.gain.exponentialRampToValueAtTime(.0001,t+.85)
    o.connect(g).connect(audio.destination);o.start(t);o.stop(t+.9)
  })
}
let stepCount=0
function stop(){
  clearInterval(timer);timer=null;$('loop').textContent='▶ Tritone loop'
}
function set(a,b){
  $('a').selectedIndex=mod(a);$('b').selectedIndex=mod(b);draw();play(a,b)
}
for(const id of ['a','b']){
  names.forEach(n=>$(id).add(new Option(n)))
  $(id).onchange=()=>{stop();draw();play()}
}
$('b').selectedIndex=6
$('hear').onclick=()=>{stop();draw();play()}
$('step').onclick=()=>{stop();set($('a').selectedIndex+1,$('b').selectedIndex+1)}
$('loop').onclick=()=>{
  if(timer){stop();draw();return}
  stepCount=0;$('loop').textContent='■ Stop'
  timer=setInterval(()=>{
    stepCount++
    if(stepCount===12)stop()
    set(stepCount,6+stepCount)
  },550)
  set(0,6)
}
$('reset').onclick=()=>{yaw=.55;tilt=.78;draw()}
canvas.onpointerdown=e=>{
  canvas.setPointerCapture(e.pointerId)
  drag={x:e.clientX,y:e.clientY,yaw,tilt}
}
canvas.onpointermove=e=>{
  if(!drag)return
  yaw=drag.yaw+(e.clientX-drag.x)*.01
  tilt=drag.tilt+(e.clientY-drag.y)*.01
  draw()
}
canvas.onpointercancel=()=>drag=null
canvas.onpointerup=e=>{
  if(!drag)return
  const tap=Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<6
  drag=null
  if(!tap)return
  const distance=p=>Math.hypot(p.x-e.offsetX,p.y-e.offsetY)
  const p=hits.reduce((q,p)=>distance(p)<distance(q)?p:q)
  if(distance(p)<18){stop();set(p.a,p.b)}
}
window.onresize=draw
draw()
