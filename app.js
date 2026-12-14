import {garage} from './garage.js'
import {catalog,deals,order} from './catalog.js'
let rinseOnly=false,remainingFoam=0,areas=[],combo=0,burst=0,paid=0,compare=false,lastStage=0,rec=0,recSoap=0,celebrate=0,firstTime=false
const zones=['车头','左侧','车尾','右侧','车顶']
let vehicle,offers,slot=0,profile={seen:[],jobs:0,up:[0,0,0],badges:[],earned:0}
try{Object.assign(profile,JSON.parse(localStorage.bayProfile||'{}'))}catch{}
offers=deals(profile.seen)
if(!profile.jobs&&!offers.slice(1).some(v=>v.body===1))offers[0]=order(0,0)
import {surfaceWater} from './water.js'
import {onToolsReady,assetsReady} from './tools.js'
import {hand,ready,dyes,blowerAngle} from './tools.js'
import {setAudio,sound,silence,contact,tone as ding} from './audio.js'
let aim={},mute=false,renderUntil=0,zoom=1
import {coating,seed,update} from './coat.js'
import * as T from 'three'
import {acceleratedRaycast,computeBoundsTree} from 'three-mesh-bvh'
import {build} from './car.js'
import {hasGT,loadGT} from './gt.js'
T.Mesh.prototype.raycast=acceleratedRaycast
const $=id=>document.getElementById(id),game=$('game'),c=game.getContext('2d'),nav=document.querySelector('nav'),V=T.Vector3,rand=Math.random,clamp=x=>Math.max(0,Math.min(1,x))
let mobile=navigator.maxTouchPoints>0||matchMedia('(pointer:coarse)').matches
const renderer=new T.WebGLRenderer({stencil:true,alpha:true,antialias:true,preserveDrawingBuffer:true}),scene=new T.Scene(),camera=new T.PerspectiveCamera(31,1,.1,55),ray=new T.Raycaster()
ray.firstHitOnly=true
const room=new Image();room.src='room.webp'
const env=document.createElement('canvas');env.width=1024;env.height=512
const e=env.getContext('2d')
function drawSoftboxes(alpha=1){
 e.save();e.globalAlpha=alpha
 // Overhead studio diffused light banks (soft feathered gradients for clearcoat paint)
 for(const [x,y,w,h] of [[120,38,240,56],[410,32,210,60],[680,38,230,56]]){
  const g=e.createRadialGradient(x+w/2,y+h/2,4,x+w/2,y+h/2,w*.62)
  g.addColorStop(0,'rgba(255,255,255,.95)');g.addColorStop(.55,'rgba(225,245,255,.48)');g.addColorStop(1,'rgba(200,235,255,0)')
  e.fillStyle=g;e.fillRect(x-w*.2,y-h*.3,w*1.4,h*1.6)
 }
 // Horizontal studio rim strip
 const hGrad=e.createLinearGradient(0,115,0,225)
 hGrad.addColorStop(0,'rgba(210,242,255,0)');hGrad.addColorStop(.45,'rgba(235,248,255,.52)');hGrad.addColorStop(.55,'rgba(255,255,255,.65)');hGrad.addColorStop(1,'rgba(170,215,240,0)')
 e.fillStyle=hGrad;e.fillRect(0,115,1024,110)
 e.restore()
}
e.fillStyle='#243444';e.fillRect(0,0,1024,512)
e.fillStyle='#5c768a';e.fillRect(0,0,1024,215)
drawSoftboxes(.92)
scene.environment=new T.CanvasTexture(env);scene.environment.mapping=T.EquirectangularReflectionMapping;scene.environmentIntensity=1.24
scene.add(new T.HemisphereLight(0xf8fcff,0xa9cce8,.88))
for(let [x,y,z,k] of [[3.5,6.5,5.2,1.72],[-3.4,3.6,-2.8,2.08]]){let l=new T.DirectionalLight(0xffffff,k);l.position.set(x,y,z);scene.add(l)}
const drawGarage=garage(renderer,room,scene,camera)
const renderCar=coating(renderer,scene,camera)
const waterLayer=surfaceWater(camera)
const baseImage=document.createElement('canvas'),baseCtx=baseImage.getContext('2d')
let coatDirty=false,lastPaint=0,lastUI=0,dripping=false,foamUntil=0,lastActive=performance.now()
function fluidChange(){coatDirty=true;dripping=true;lastActive=performance.now()}
function refreshUI(){
 const now=performance.now()
 if(now-lastUI>80){lastUI=now;ui()}
}
let marker=null,W,H,dpr,car,spots,angle,pitch,total,progress,tool=0,gun=0,foam=0,soap=0,job=0,down=null,dirty=true,particles=[],money=0,won=false,tipTime=0
try{money=Number(localStorage.washCash)||0}catch{}
const levels=['速洗','精洗','深洗'],kinds=['泥沙','油污','虫渍'],agents=['中性洗车液','强力除油剂','虫渍软化剂'],water=['扇形水枪','聚束水枪','旋转增压','宽幅冲淋'],foams=['广角泡沫枪','浓泡喷壶']
function cameraMove(){
 const dist=Math.max((vehicle.L*(W<H?3.48:4.32)+(W<H?.62:.84))/camera.aspect,8.1+(vehicle.roof-1.2)*1.82+Math.max(0,pitch-.32)*5.6+(H<520?1.35:0))/zoom
 let center=new V(0,vehicle.center,0)
 camera.position.set(Math.sin(angle)*Math.cos(pitch),Math.sin(pitch),Math.cos(angle)*Math.cos(pitch)).multiplyScalar(dist).add(center)
 camera.lookAt(center);camera.updateMatrixWorld();dirty=true;lastActive=performance.now();if(spots?.some(s=>s.wet>=.028))dripping=true
}
function resize(){aim={};stop();W=innerWidth;H=innerHeight;const cap=mobile?1450000:1600000,dprMax=mobile?1.75:1.65;dpr=Math.min(devicePixelRatio,dprMax,Math.sqrt(cap/(W*H)));game.width=baseImage.width=W*dpr;game.height=baseImage.height=H*dpr;c.setTransform(dpr,0,0,dpr,0,0);renderer.setSize(game.width,game.height);camera.aspect=W/H;camera.updateProjectionMatrix();cameraMove()}
window.onresize=resize
function hit(x,y){ray.setFromCamera({x:x/W*2-1,y:1-y/H*2},camera);return ray.intersectObjects(car.children,false)[0]?.point}
function start(id){
 caring=rewarded=false;dry=0;resetFilm();document.body.classList.remove('caring')
 hiddenCar=mode==='mystery';applyMode();lastOpts=''
 $('beauty').textContent='吹干 +80'
 $('next').textContent=hiddenCar?'下辆神秘车 →':'下批订单 →'

 areas=zones.map(name=>({name,total:0,left:0,done:false}))
 rinseOnly=false;remainingFoam=combo=burst=lastStage=paid=rec=celebrate=0;compare=false;firstTime=false;aim={}
 $('finish').hidden=true;$('toast').hidden=true;document.body.classList.remove('complete')
 zoom=1;marker=null;stop();closeMenu();slot=id;vehicle=offers[id];job=vehicle.level;won=false;angle=.84;pitch=.222;tool=soap=0;particles=[];progress=total=0;spots=[];tipTime=0
 if(car){scene.remove(car);for(let o of car.children){o.geometry.dispose();o.material.dispose()}}
 car=build(vehicle);customize();scene.add(car);for(let m of car.children){
 Object.assign(m.material,{stencilWrite:true,stencilRef:1,stencilZPass:T.ReplaceStencilOp})
 computeBoundsTree.call(m.geometry)
 }
 if(vehicle.shape==='gt'&&!hasGT()){notice('正在加载超跑高精度模型…');loadGT(()=>{if(vehicle.shape==='gt'&&mode!=='vault')start(slot)})}
 resize()
 const seedOffset=rand()*5
 for(let dir of [new V(1,0,0),new V(-1,0,0),new V(0,0,1),new V(0,0,-1),new V(0,1,0)]){
 let roof=dir.y,end=dir.z,dx=end?1.22:3.07,dy=roof?1.22:vehicle.roof+.3
 for(let a=-dx;a<dx;a+=.094)for(let b=roof?-dy:.05;b<dy;b+=.094){
 let u=a+rand()*.09,v=b+rand()*.09
 ray.set(new V(end?u:roof?v:0,roof?0:v,end?0:u).addScaledVector(dir,4),dir.clone().negate())
 let h=ray.intersectObjects(car.children,false)[0];if(!h||h.face.normal.dot(dir)<.37)continue
 let p=h.point
 let density=[.46,.66,.84][job]*(roof?.47:p.y>.91?.61:1)
 if(!hiddenCar&&rand()>density+.18)continue
 const zone=roof?4:dir.z>0?0:dir.z<0?2:dir.x>0?1:3
 const bands=Math.sin(p.z*4+p.y*6+seedOffset)+.44*Math.sin(p.x*4+seedOffset)
 const oil=(p.y<.84&&(bands>.46||p.z< -2.06))
 const bug=(p.z>vehicle.L*.46&&p.y>.54&&p.y<1.55&&p.y>.2*bands)
 let kind=job===0?0:job===1?(vehicle.special===1?oil?1:0:bug?2:0):bug?2:oil?1:0
 const mass=(hiddenCar?1.27:mode==="zen"?soil:1)*(.76+.48*rand())*(1+.17*job)*(kind?1.11:1)
 // Hard residue lives in continuous patches, keeping the rest pressure-washable.
 const hard=job===2&&kind!==0&&(bands>.77&&Math.abs(p.z)>vehicle.L*.57||p.z>vehicle.L-.31)
 const splatter=.69+.18*Math.sin(seedOffset+p.z*3+p.y*7)+.08*Math.cos(9*p.x-p.y)+.18*rand()
 const initial=hiddenCar?1:clamp((.44+job*.12+.20*rand())*splatter*(roof?.41:p.y>.94?.56:1)*(mode==='zen'?soil:1))
 spots.push({dir,p,normal:h.face.normal.clone(),kind,initial,crust:initial,react:0,hue:0,mass,left:mass,wet:0,foam:0,soft:0,need:hard?.94:.68,zone})
 areas[zone].total+=mass
 total+=mass
 }}
 for(let a of areas)a.left=a.total
 dripping=false;foamUntil=0;waterLayer.reset(spots);seed(spots);captureStep(0,true);ui()
 $('brief').textContent=vehicle.scenario+' · '+['清水冲净',vehicle.special===1?'除油泡沫＋冲洗':'虫渍泡沫＋冲洗','分区浸润，再冲净'][job]
 $('assist').hidden=true;renderUntil=performance.now()+530
}
let finishedAt=0
function measureCare(){
 let water=0
 for(const s of spots)water+=s.wet
 dry=1-water/spots.length
}
function runoff(dt){
 if(won&&!replay&&!compare&&mode!=='vault'&&!caring){
 waterLayer.drain(dt)
 measureCare()
 }
 if(replay||won||mode==='vault'||down||!remainingFoam||performance.now()>foamUntil)return
 let change=0
 for(const s of spots){
 const b=s.below
 if(!b||s.foam<.28||b.foam>.94)continue
 const amount=Math.min(s.foam-.27,dt*.088*s.foam*(1-b.foam),1-b.foam)
 if(b.foam<amount*2)b.hue=s.hue
 b.wet=clamp(b.wet+amount);b.foam+=amount;s.foam-=amount
 change+=amount*(b.mass-s.mass)
 }
 remainingFoam=clamp(remainingFoam+change/total)
}
function advice(s){
 return s&&s.kind&&s.left>.01&&s.soft<s.need?1:0
}
function suggest(s){
 rec=advice(s);recSoap=s?.kind||0
 $('assist').textContent='换用'+(rec===0?'水枪':agents[recSoap])
 $('assist').hidden=tool===rec&&(rec!==1||soap===recSoap)||won
}
// Every tool shares a metric footprint with its screen sprite. Integrate along
// short strokes, with less contact time per sample when moving quickly.
function footprint(p){
 const radius=[ [.318,.165,.238,.417][gun],foam?.305:.39,0,.295,.19 ][tool]*(1+.035*(profile.up[tool>=3?2:tool]||0))
 const old=down.lastContact
 down.lastContact=p
 const depth=p?-p.clone().applyMatrix4(camera.matrixWorldInverse).z:camera.position.length()
 down.radius=radius*H*camera.projectionMatrix.elements[5]/(2*depth)
 down.meters=radius
 const line=p&&old?old.clone().sub(p):null
 const d2=line?.lengthSq()||0
 const sweep=d2>.0001&&d2<.36
 const delta=new V(),fraction=sweep?Math.min(1,1.65*radius/Math.sqrt(d2)):1
 return {radius,fraction,distance(s){
 if(!p)return Infinity
 delta.subVectors(s.p,p)
 if(sweep)delta.addScaledVector(line,-clamp(delta.dot(line)/d2))
 if(s.dir.dot(camera.position)<-.04&&delta.lengthSq()>.013)return Infinity
 return delta.length()
 }}
}
function wash(dt){
 let {x,y}=down,p=hit(x,y)
 if(tool>=3){treat(dt,p);return}
 down.hue=hue
 const strength=mode==='zen'?pressure:1
 const focus=tool===0&&gun===1
 const brush=footprint(p),r=brush.radius
 down.amount=null;down.hit=!!p;down.charge=burst>0
 down.age=(down.age||0)+dt;down.strength=strength
 let changed=false,peel=0,residue=0,suds=0,target=null,nearest=99,gain=0
 for(let a of areas)a.left=0
 for(let s of spots){
 const dist=brush.distance(s)
 if(dist<r){
 const u=dist/r,t=dt*brush.fraction*(1-.95*u*u*u)*(1+.105*profile.up[tool]),match=soap===s.kind,old=s.left
 if(tool===0){
 const wet=s.wet,bubbles=s.foam,crust=s.crust
 s.wet=clamp(s.wet+t*3.35)
 s.foam=clamp(s.foam-t*(focus?5.4:3.35))
 const bond=s.kind?(s.need>.9?.78:.66)*(1-clamp(s.soft/s.need)):0
 const power=[2.14,3.95,2.93,1.59][gun]*(burst>0?1.32:1)*strength
 const shell=s.crust
 s.crust=Math.max(0,s.crust-t*power*(.18+1.22*s.wet+.33*s.soft))
 peel+=shell-s.crust
 if(s.foam<.01)s.react=0
 s.left=Math.min(old,Math.max(bond*s.mass,old-t*power*(.24+.76*s.wet)*(.99-.36*s.crust)))
 changed ||= s.left!==old||s.wet!==wet||bubbles!==s.foam||crust!==s.crust
 }else if(tool===1){
 changed ||= s.foam<1||s.wet<1||s.hue!==hue||s.crust>0||match&&s.soft<1||!match&&s.react>0
 s.hue=hue;s.wet=clamp(s.wet+t*.84)
 s.foam=clamp(s.foam+t*(foam?2.83:2.12))
 if(match)s.soft=clamp(s.soft+t*(foam?3.45:2.69)*(.83+.17*s.wet)*s.foam)
 s.react=match?clamp(s.soft*s.foam*(s.kind?1.38:.51)):0
 s.crust=Math.max(0,s.crust-t*(match?.53:.17)*s.foam)
 }
 s.crust=Math.min(s.crust,s.left/s.mass);gain+=old-s.left
 const priority=dist+(s.left>.02&&s.kind?-.16:0)+(advice(s)===tool?-.065:0)
 if((s.left>.006||s.foam>.05)&&priority<nearest){nearest=priority;target=s}
 }
 const remaining=s.left;suds+=s.foam*s.mass
 residue+=remaining;areas[s.zone].left+=remaining
 }
 down.motion*=Math.exp(-dt*11)
 if(p){
 
 suggest(target)
 const s=target
 let msg='这片已洗净'
 if(s){
 down.amount=tool===1?s.soft:s.wet
 msg=kinds[s.kind]+' · '+(rec===1?tool===1&&soap===s.kind?'浸润 '+Math.round(100*clamp(s.soft/s.need))+'%':'使用'+agents[s.kind]:tool===0?'高压冲洗中':'清水冲净')
 }
 $('hint').textContent=msg;tipTime=performance.now()+1600
 }
 contact(tool,x/W,down.motion,!!p,focus,gain>0)
 if(changed)fluidChange()
 if(tool===1&&p)foamUntil=performance.now()+6200
 if(won){if(p)spray(dt,x,y,0,0,strength,focus);return}
 remainingFoam=suds/total;rinseOnly=residue/total<=.036
 progress=Math.max(progress,clamp((1-residue/total)/.964))
 if(progress>=1&&(!p||suds/total>.033||tool!==0)){
 progress=.9999;rec=0;$('hint').textContent='最后一步 · 冲净剩余泡沫';tipTime=performance.now()+1900
 if(tool!==0)suggest(null)
 }
 captureStep(dt)
 if(hiddenCar&&progress>=.45){hiddenCar=false;notice('揭晓 · '+vehicle.name+'  · 交车加 ¥120');ding(957)}
 if(tool===0)burst=Math.max(0,burst-dt)
 if(tool===0&&gain>.0001)combo+=gain/total
 if(mode!=="zen"&&tool===0&&combo>=.18&&!burst&&progress<.95){combo=0;burst=4;notice('强压加速 · 4 秒');ding(740,.05)}
 for(const a of areas)if(!a.done&&a.total&&a.left/a.total<.034){
 a.done=true;if(mode!=='zen'&&!hiddenCar){notice(a.name+'洗净  ✓');ding(560+areas.filter(a=>a.done).length*94,.059)}
 }
 if(mode!=="zen"&&progress>=1&&!won&&p){finish();return}
 refreshUI()
 if(p)spray(dt,x,y,gain,peel,strength,focus)
}
function spray(dt,x,y,gain,peel,strength,focus){
 if(tool===0&&peel>.15)for(let k=0;k<Math.min(12,peel*1.4);k++){
 const angle=rand()*6.28,v=rand()*186
 particles.push({x:x+Math.cos(angle)*down.radius*.57,y:y+Math.sin(angle)*down.radius*.54,vx:Math.cos(angle)*v,vy:-68+Math.sin(angle)*v,life:.22+rand()*.31,r:1+rand()*3,mud:true,chip:true})
 }
 const pressure=tool===0?strength*(focus?1.34:1)*(burst?1.3:1):.54
 const maxDrops=mobile?30:48,rate=mobile?(tool?140:420):(tool?200:680)
 for(let i=0;i<Math.min(maxDrops,dt*rate);i++){
 let a=rand()*Math.PI*2,v=(60+rand()*325)*pressure,offset=rand()*down.radius*.37
 particles.push({x:x+Math.cos(a)*offset,y:y+Math.sin(a)*offset,vx:Math.cos(a)*v,vy:Math.sin(a)*v*.68-114,life:.1+rand()*.35,r:rand()*(tool?3.4:1.4)+.42,b:tool,hue,mud:gain>.001&&rand()<.19})
 }
}
function drawProgress(){
 for(const [i,a] of areas.entries()){
 const b=$('zones').children[i],percent=a.done||won?100:Math.round(100*clamp(1-a.left/(a.total||1)))
 if(b.dataset.progress===String(percent))continue
 b.dataset.progress=percent;b.classList.toggle('done',percent===100)
 b.style.setProperty('--p',percent+'%')
 b.title=a.name+' '+percent+'%'
 b.setAttribute('aria-label',a.name+' '+percent+'%')
 }
}
function save(){
 try{localStorage.washCash=money;localStorage.bayProfile=JSON.stringify(profile)}catch{}
}
let hideToast
function notice(msg){
 const el=$('toast');el.hidden=false;el.textContent=msg;clearTimeout(hideToast);hideToast=setTimeout(()=>el.hidden=true,1500)
}
// Drips fall in world coordinates from wet sill samples and make rings at y=0.
// Reproject on every frame so rotating never leaves water hanging in screen space.
function floorDrips(now){
 const elapsed=(now-finishedAt)*.001
 if(pitch>.72||compare||replay||mode==='vault')return
 const toScreen=p=>{const v=p.clone().project(camera);return [W*(1+v.x)/2,H*(1-v.y)/2]}
 c.save()
 for(let i=0;i<spots.length;i+=3){
 const s=spots[i],p=s.p
 if(s.wet<.45||p.y<.105||p.y>.38||s.below||s.dir.dot(camera.position)<1.9||s.zone===4)continue
 const period=1.54+(i%13)*.233
 const age=(elapsed+(i*.173)%period)%period
 const duration=Math.sqrt(2*p.y/9.81)
 if(age>duration+.38)continue
 const drop=p.clone().addScaledVector(s.dir,.039)
 drop.y=Math.max(.005,p.y-4.905*age*age)
 const [x,y]=toScreen(drop)
 const scale=H*1.8/drop.distanceTo(camera.position)
 const alpha=clamp((s.wet-.4)*(1.05+.5*Math.exp(-elapsed/10)))
 if(age<duration){
 c.fillStyle='rgba(211,242,255,'+alpha+')'
 c.beginPath();c.ellipse(x,y,Math.max(.57,scale*.005),Math.max(1,scale*(.01+.109*age)),0,0,7);c.fill()
 }else{
 const u=(age-duration)/.38,r=scale*(.015+.116*u)
 c.lineWidth=.89;c.strokeStyle='rgba(188,233,252,'+alpha*.79*(1-u)+')'
 c.beginPath();c.ellipse(x,y,r,r*(.088+.91*Math.sin(pitch)),0,0,7);c.stroke()
 }
 }
 c.restore()
}
function finish(){
 won=true;tipTime=burst=0;marker=null;dirty=true
 // Release hands-free spray before hiding its control. Preserve the camera.
 if(down?.latched)stop()
 finishedAt=performance.now();dripping=true;celebrate=0
 firstTime=!profile.seen.includes(vehicle.id)
 if(firstTime)profile.seen.push(vehicle.id)
 profile.jobs++
 paid=vehicle.price+(mode==='mystery'?120:0)+(firstTime?40:0)+(profile.jobs%3===0?100:0)
 profile.earned+=paid;money+=paid
 for(const a of areas)a.done=true
 save()
 ;[523,659,784,1047].forEach((f,i)=>setTimeout(()=>ding(f),105*i))
 $('toast').hidden=true;$('assist').hidden=true
 for(const s of spots){s.left=s.crust=s.foam=s.react=0}
 remainingFoam=0;measureCare();captureStep(0,true)
 $('award').textContent='洗净交车  + ¥'+paid
 const newRank=firstTime&&[12,24,36,48].includes(profile.seen.length)
 $('summary').textContent=(mode==='mystery'?vehicle.name+' 神秘奖励 +120 · ':'')+(newRank?'晋升'+['','熟练技师','精洗达人','金牌店长','收藏大师'][profile.seen.length/12]+' · ':'')+(firstTime?'新车入册 +40  ·  ':'')+(profile.jobs%3===0?'三单奖励 +100  ·  ':'')+'收藏 '+profile.seen.length+'/48'
 $('finish').hidden=false;document.body.classList.add('complete')
 ui()
}
function draw(dt){
 if((dt||!down?.age)&&down&&!down.turn)wash(dt||.016)
 const now=performance.now()
 if(dirty||(coatDirty&&(!dt||now-lastPaint>=paintSpacing))){
 const bg=drawGarage(vehicle,game.width,game.height,car,site,landscape)
 const samples=mode==="vault"?[]:replay?replay.copy:spots
 update(samples,!replay&&(won||mode==='vault'),compare)
 renderCar(job,now,vehicle.scenario,mode==='vault'?false:replay?replay.secret:compare?mode==='mystery':hiddenCar)
 if(bg&&bg.width)baseCtx.drawImage(bg,0,0)
 else{baseCtx.fillStyle='#081624';baseCtx.fillRect(0,0,game.width,game.height)}
 baseCtx.drawImage(renderer.domElement,0,0)
 lastPaint=now;dirty=coatDirty=false
 if(bg&&bg.width)bootCheck(true)
 }
 c.clearRect(0,0,W,H)
 c.drawImage(baseImage,0,0,W,H)
 if(won&&dripping)floorDrips(now)
 if(dripping&&!compare&&!replay&&mode!=='vault')dripping=waterLayer.paint(c,dt,W,H)
 if(marker&&(!won||caring)&&mode!=="vault"){let v=marker.p.clone().project(camera);c.beginPath();c.arc(W*(1+v.x)/2,H*(1-v.y)/2,19+3*Math.sin(performance.now()*.006),0,7);c.lineWidth=4;c.strokeStyle='#002338';c.stroke();c.lineWidth=2;c.strokeStyle='#69faff';c.stroke()}
 if((!won||caring||down&&!down.turn)&&mode!=="vault")hand(c,W,H,tool,down,aim,gun,foam)
 particles=particles.filter(q=>{
 q.x+=q.vx*dt;q.vy+=930*dt;q.y+=q.vy*dt;q.life-=dt
 c.fillStyle=q.mud?q.chip?'#56351d':'#785337':q.b?dyes[q.hue||0]:'#e2f7ff';c.globalAlpha=clamp(q.life*3)
 c.beginPath();c.ellipse(q.x,q.y,q.r,q.b?q.r:q.r+Math.hypot(q.vx,q.vy)*.009,Math.atan2(-q.vx,q.vy),0,7);c.fill();return q.life>0
 });c.globalAlpha=1
 if(down?.latched){
 const {x,y,hit}=down
 c.save();c.translate(x,y)
 c.beginPath();c.arc(0,0,13,0,Math.PI*2)
 for(let i=0;i<4;i++){c.moveTo(0,9);c.lineTo(0,19);c.rotate(Math.PI/2)}
 c.lineWidth=4;c.strokeStyle='#001321cb';c.stroke()
 c.lineWidth=2;c.strokeStyle=hit?'#83ffff':'#ffbd62';c.stroke();c.restore()
 }
}
const touches=new Map(),trigger=$('trigger')
let pinch=0,pad=null
document.body.classList.toggle('touch',mobile)
const remoteNames=['喷水','喷泡沫','','吹干','擦拭']
function syncTrigger(){
 const active=!!down?.latched
 const hidden=!mobile||tool===2||mode==='vault'||won&&!caring
 if(trigger.hidden!==hidden)trigger.hidden=hidden
 if(hidden)return
 const text=active?'停止':remoteNames[tool]
 if(trigger.getAttribute('aria-pressed')!==String(active))trigger.setAttribute('aria-pressed',String(active))
 if(trigger.lastChild.textContent!==text)trigger.lastChild.textContent=text
}
function stop(){
 touches.clear();pinch=0;pad=null;dirty=true
 if(down?.latched)tipTime=1
 down=null;sound(false);syncTrigger()
}
function beginRemote(){
 // Prefer a located stain, then resume the last stroke, then aim at the car.
 let {x,y}=aim
 if(marker){
 const v=marker.p.clone().project(camera)
 x=W*(1+v.x)/2;y=H*(1-v.y)/2
 }
 if(!Number.isFinite(x)||!hit(x,y)){
 x=W/2;y=H/2
 for(const dy of [0,.05,-.05,.1,-.1]){
 if(hit(x,H*(.5+dy))){y=H*(.5+dy);break}
 }
 }
 marker=null;aim={x,y};tipTime=0
 down={latched:true,x,y,turn:false,motion:0,age:0}
 sound(true,tool,tool?foam:gun);syncTrigger()
}
trigger.onclick=()=>{
 if(trigger.hidden||replay)return
 closeMenu()
 if(down||pinch)stop()
 else beginRemote()
 ui()
}
for(const type of ['selectstart','contextmenu','dragstart']){
 document.addEventListener(type,e=>{
 if(!e.target.closest?.('a,input,textarea'))e.preventDefault()
 },true)
}
for(const type of ['touchstart','touchmove']){
 game.addEventListener(type,e=>{if(e.cancelable)e.preventDefault()},{passive:false})
}
game.onpointerdown=ev=>{
 if(replay)return
 if(!down&&menu.style.display==='block'){closeMenu();return}
 const x=ev.clientX,y=ev.clientY,id=ev.pointerId
 if(ev.pointerType==='touch'){
 ev.preventDefault()
 if(!mobile){mobile=true;document.body.classList.add('touch');syncTrigger()}
 touches.set(id,[x,y])
 if(touches.size===2){
 game.setPointerCapture(id)
 const [a,b]=touches.values()
 pinch=Math.hypot(a[0]-b[0],a[1]-b[1])||1
 sound(false);down=null;pad=null;tipTime=0;syncTrigger();ui();return
 }
 if(touches.size>2)return
 }
 if(down?.latched){
 game.setPointerCapture(id)
 pad={id,x,y,distance:0,time:ev.timeStamp}
 return
 }
 if(down)return
 marker=null;closeMenu()
 game.setPointerCapture(id)
 down={id,x,y,turn:mode==="vault"||won&&!caring||tool===2||!hit(x,y)||ev.button===2,motion:0}
 if(!down.turn){
 aim={x,y}
 sound(true,tool,tool?foam:gun);down.age=0
 if(ev.pointerType==='touch'&&navigator.vibrate&&tool===0)navigator.vibrate(12)
 }
}
game.onwheel=e=>{if(replay)return;e.preventDefault();zoom=Math.max(.85,Math.min(1.65,zoom*Math.exp(-e.deltaY*.001)));cameraMove()}
game.onpointermove=ev=>{
 if(touches.has(ev.pointerId))touches.set(ev.pointerId,[ev.clientX,ev.clientY])
 if(pinch&&touches.has(ev.pointerId)){
 const [a,b]=touches.values(),span=Math.hypot(a[0]-b[0],a[1]-b[1])||1
 zoom=Math.max(.85,Math.min(1.65,zoom*span/pinch));pinch=span;cameraMove();return
 }
 if(down?.latched){
 // Relative movement lets the player lift and reposition their finger anywhere.
 if(pad?.id!==ev.pointerId)return
 const dx=ev.clientX-pad.x,dy=ev.clientY-pad.y
 pad.x=ev.clientX;pad.y=ev.clientY;pad.distance+=Math.hypot(dx,dy)
 const x=Math.max(10,Math.min(W-10,down.x+dx)),y=Math.max(10,Math.min(H-10,down.y+dy))
 down.dx=x-down.x;down.motion+=Math.hypot(x-down.x,y-down.y)
 down.x=x;down.y=y;aim={x,y}
 return
 }
 aim={x:ev.clientX,y:ev.clientY};renderUntil=performance.now()+50
 if(down?.id!==ev.pointerId)return
 let dx=ev.clientX-down.x,dy=ev.clientY-down.y
 if(down.turn){angle-=dx*5/W;pitch=Math.max(.055,Math.min(1.38,pitch+dy*4/H));cameraMove()}
 down.dx=dx;down.motion+=Math.hypot(dx,dy);down.x=ev.clientX;down.y=ev.clientY
}
game.onlostpointercapture=game.onpointerup=game.onpointercancel=ev=>{
 const up=ev.type==='pointerup'
 if(pad?.id===ev.pointerId){
 if(!up){stop();return}
 const x=ev.clientX,y=ev.clientY
 if(pad.distance<6&&ev.timeStamp-pad.time<270&&hit(x,y)){
 down.x=x;down.y=y;down.lastContact=null;down.motion=0;aim={x,y}
 }
 touches.delete(ev.pointerId);pad=null;return
 }
 if(down?.id===ev.pointerId&&!down.turn&&down.age===0&&up)wash(.048)
 if(down?.id===ev.pointerId||pinch&&touches.has(ev.pointerId))stop()
}
window.onblur=()=>{compare=false;stop()}
const icons=[
 '<path d="M2 10h11v4H2z" fill="#63e6ff"/><path d="M13 7h12l3 4-4 2v11h-5l-2-11h-4z" fill="#e6f7ff"/><path d="M14 14v5h4" stroke="#1b3a4b"/>',
 '<path d="M8 14h10v13H8z" fill="#ffe694"/><path d="M4 6h23v4H4z" fill="#70ebff"/><path d="M8 10v4l-3 3v10h13V17l-3-3v-4M22 10l3 10h4l-3-10M9 3v3" stroke="#d9f4ff"/>',
 '<rect x="5" y="9" width="22" height="14" rx="4" fill="#a8d8ff" fill-opacity=".35"/><circle cx="16" cy="16" r="4" fill="#66ebff"/><path d="M5 9h5l2-3h8l2 3h5a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V11a2 2 0 0 1 2-2z"/>',
 '<path d="M3 10h20l5 5H13l-1 10H7l1-10H3z" fill="#70dcff"/><path d="M2 19l-1 3m4-3-1 5" stroke="#bfefff"/>',
 '<path d="M6 6h17l4 16H10z" fill="#5cf2c6"/><path d="M6 6 3 23l7 3h17" stroke="#c8fff0"/>'
]
nav.innerHTML=['水枪','泡沫','视角','风干','擦拭'].map((name,i)=>'<button><svg viewBox="0 0 32 32">'+icons[i]+'</svg><span>'+name+'</span></button>').join('')
function select(i){if(replay||mode==="vault"||nav.children[i]?.hidden)return;$('assist').hidden=true;stop();closeMenu();tool=i;tipTime=0;renderUntil=performance.now()+350;ui()}
Array.from(nav.children).forEach((b,i)=>b.onclick=()=>select(i))
const fleet=$('fleet'),orderModal=$('orderModal')
function openOrders(){stop();closeMenu();populate();makeThumbs();orderModal.classList.add('open')}
function closeOrders(){orderModal.classList.remove('open')}
$('closeOrders').onclick=closeOrders
orderModal.onclick=e=>{if(e.target===orderModal)closeOrders()}
$('modalMode').onclick=()=>{closeOrders();$('mode').click()}
$('modalVault').onclick=()=>{closeOrders();$('vault').click()}
function populate(){
 fleet.innerHTML=offers.map(({name,price,scenario},i)=>
  '<button class="lv-'+i+'"><img alt="" style="visibility:hidden"><span class="info"><span class="tier">'+levels[i]+'</span><span class="carName">'+name+'</span><span class="scen">'+scenario+' · '+['清水冲净','除油/虫渍','分区深洗'][i]+'</span></span><span class="cta"><span class="price">+¥'+price+'</span><span class="go">'+(i===slot?'清洗中':'开始')+'</span></span></button>'
 ).join('')
 Array.from(fleet.children).forEach((btn,i)=>btn.onclick=()=>switchTo(i))
}
function guard(fn){
 if(mode!=="zen"&&!won&&(progress>0||spots.some(s=>s.foam>0))){panel('离开会重置这辆车的清洗进度');choice('继续清洗',true,closeMenu);choice('确认离开',false,fn)}
 else fn()
}
function switchTo(i){closeOrders();if(slot===i&&!won)return;guard(()=>start(i))}
function shuffle(){
 if(mode==='mystery'){closeOrders();return mysteryOrder()}
 guard(()=>{const current=vehicle.id;offers=deals(profile.seen,current);populate();start(0);setTimeout(preview,40)})
}
$('shuffle').onclick=shuffle
$('next').onclick=shuffle
$('before').onpointerdown=e=>{e.currentTarget.setPointerCapture(e.pointerId);compare=true;dirty=true}
$('before').onlostpointercapture=$('before').onpointercancel=$('before').onpointerup=()=>{compare=false;dirty=true}
$('zones').innerHTML=zones.map(n=>'<button aria-label="'+n+'" title="'+n+'"></button>').join('')
let camZone=0
function snapZone(i){camZone=i%5;stop();marker=null;zoom=1;angle=camZone*Math.PI/2;pitch=camZone===4?1.38:.161;cameraMove();Array.from($('zones').children).forEach((b,k)=>b.classList.toggle('viewing',k===camZone))}
Array.from($('zones').children).forEach((b,i)=>b.onclick=()=>snapZone(i))
$('camNext').onclick=()=>snapZone(camZone+1)
$('assist').onclick=()=>{soap=recSoap;select(rec);$('assist').hidden=true}
function setHelper(){
 $('auto').classList.toggle('active',!!profile.helper)
 $('auto').lastElementChild.textContent=profile.helper?'已开启':'自动'
}
$('auto').onclick=()=>{profile.helper=!profile.helper;setHelper();save();notice(profile.helper?'点「找污渍」自动匹配工具':'已切回手动选择')}
setHelper()
function book(){
 panel('洗车手册  ·  '+profile.seen.length+' / 48')
 const rank=['新手学徒','熟练技师','精洗达人','金牌店长','收藏大师'][Math.min(4,Math.floor(profile.seen.length/12))]
 menu.insertAdjacentHTML('beforeend','<p>'+rank+'　交车 '+profile.jobs+' 辆　余额 ¥'+money+'</p><p>新车型奖励 ¥40，每交付三单再奖 ¥100。</p>')
 ;['水泵增压','泡沫加浓','干燥提速'].forEach((name,i)=>{
 const n=profile.up[i],cost=[200,480,900][n]
 choice(name+'　Lv.'+n+(cost?'　升级 ¥'+cost:'　已满级'),false,()=>{
 if(!cost)return
 if(money<cost){notice('还差 ¥'+(cost-money));return}
 money-=cost;profile.up[i]++;save();ui();book();ding(880)
 })
 })
 menu.insertAdjacentHTML('beforeend','<p>每级扩大 3.5% 范围，提升 10.5% 效率</p><p>点车型自选难度 · 每收集 12 辆晋升一级</p><div id="album"></div>')
 for(const v of catalog){
 let unlocked=profile.seen.includes(v.id),b=document.createElement('button')
 b.textContent=(unlocked?'✓ ':'')+v.name;b.classList.toggle('collected',unlocked)
 b.onclick=()=>{panel(v.name+' · 选择难度');levels.forEach((n,i)=>choice(n,false,()=>guard(()=>{mode='career';offers=deals(profile.seen,v.id);offers[i]=order(v.id,i);populate();start(i);setTimeout(preview,60)})))}
 $('album').append(b)
 }
}
$('cash').onclick=$('book').onclick=book
const nozzleSvgs=[
 '<svg viewBox="0 0 20 20"><path d="M2 10h5l10-5v10L7 10z" fill="currentColor" fill-opacity=".28"/><path d="M2 10h5l9-5M7 10l9 5"/></svg>',
 '<svg viewBox="0 0 20 20"><path d="M2 10h16M14 7l4 3-4 3"/></svg>',
 '<svg viewBox="0 0 20 20"><path d="M3 10c4-4 6 4 10 0s4-2 5 0"/><circle cx="10" cy="10" r="6" stroke-dasharray="3 3"/></svg>',
 '<svg viewBox="0 0 20 20"><path d="M2 10h4L17 3v14L6 10z" fill="currentColor" fill-opacity=".24"/><path d="M2 10h4l11-7M6 10l11 7"/></svg>'
]
const foamSvgs=[
 '<svg viewBox="0 0 20 20"><path d="M3 10h4l10-5v10L7 10z" fill="currentColor" fill-opacity=".25"/><circle cx="15" cy="8" r="1.4" fill="currentColor"/><circle cx="16" cy="12" r="1.2" fill="currentColor"/></svg>',
 '<svg viewBox="0 0 20 20"><circle cx="7" cy="11" r="4" fill="currentColor" fill-opacity=".28"/><circle cx="13" cy="8" r="3" fill="currentColor" fill-opacity=".28"/><circle cx="13" cy="14" r="2.2" fill="currentColor" fill-opacity=".28"/></svg>'
]
const agentSvgs=[
 '<svg viewBox="0 0 20 20"><path d="M10 3c3.5 4.2 5 7 5 9.5a5 5 0 1 1-10 0C5 10 6.5 7.2 10 3Z" fill="#5ce8ff" fill-opacity=".35"/></svg>',
 '<svg viewBox="0 0 20 20"><path d="M4 13h10l3-3v5H4z" fill="#c285ff" fill-opacity=".35"/><circle cx="15" cy="7" r="2" fill="#e2bdff"/></svg>',
 '<svg viewBox="0 0 20 20"><ellipse cx="10" cy="11" rx="4" ry="5" fill="#ffb84d" fill-opacity=".35"/><path d="M6 9 3 7M14 9l3-2M6 13l-3 2M14 13l3 2M8 6 7 3M12 6l1-3"/></svg>'
]
const opts=$('opts')
let lastOpts=''
function options(){
 let key=[tool,soap,gun,foam,hue,caring,mode].join()
 if(key===lastOpts)return
 lastOpts=key
 opts.innerHTML=''
 function add(html,on,act,cls='',title=''){let b=document.createElement('button');b.innerHTML=html;if(cls)b.className=cls;if(title)b.title=title;if(on)b.classList.add('active');b.onclick=()=>{stop();act();marker=null;tipTime=0;ui();dirty=true};opts.append(b)}
 if(tool===0)['25° 扇形','0° 聚束','旋转','40° 宽幅'].forEach((n,i)=>add(nozzleSvgs[i]+'<span>'+n.split(' ')[0]+'</span>',i===gun,()=>gun=i,'chip',n))
 if(tool===1){
  foams.forEach((n,i)=>add(foamSvgs[i],foam===i,()=>foam=i,'iconChip',n))
  ;['中性 · 泥沙','除油 · 油污','软化 · 虫渍'].forEach((n,i)=>add(agentSvgs[i]+'<span>'+n.slice(0,2)+'</span>',soap===i,()=>soap=i,'chip',n))
  add('',false,palette,'swatchDot',colors[hue]+'泡沫')
  opts.lastChild.style.background=dyes[hue]
 }
 if(caring)add('返回交车',false,()=>endCare(false))
}
function ui(){
 syncTrigger()
 if(mode==='vault')return
 drawProgress()
 Array.from(nav.children).forEach((b,i)=>b.hidden=i>2?!caring&&mode!=='zen':caring&&i<2)
 $('locate').lastElementChild.textContent=caring?'找待干':'定位'

 $('book').textContent=profile.seen.length+'/48'
 $('stage').textContent=burst>0&&tool===0?'强压加速 '+Math.ceil(burst)+'s':hiddenCar?'神秘车辆':vehicle.name
 $('briefTag').textContent=caring?'干燥 88%':vehicle.scenario
 const pct=caring?Math.floor(clamp(dry)*100):Math.floor(progress*100)
 $('percent').textContent=pct+'%'
 $('bar').style.width=pct+'%'
 const starEls=$('stars')?.children
 if(starEls){starEls[0].classList.toggle('lit',pct>=33);starEls[1].classList.toggle('lit',pct>=66);starEls[2].classList.toggle('lit',pct>=100)}
 options();Array.from(fleet.children).forEach((b,i)=>b.classList.toggle('active',i===slot))
 const ord=$('orders')
 if(ord){
  ord.lastChild.textContent='订单 '+(slot+1)+'/3'
  if(thumbs.has(vehicle.id)){ord.firstChild.src=thumbs.get(vehicle.id);ord.firstChild.style.visibility='visible'}
 }
 $('cash').textContent='¥ '+money
 Array.from(nav.children).forEach((b,i)=>b.classList.toggle('active',i===tool))
 if(won&&!caring)$('stage').textContent='已洗净'
 if(caring)$('stage').textContent='干燥度'
 $('tip').hidden=!(performance.now()<tipTime)
}
const menu=$('menu')
function closeMenu(){menu.style.display='none'}
function panel(title){stop();closeOrders();menu.style.display='block';menu.scrollTop=0;menu.innerHTML='<strong>'+title+'</strong><button class="close">×</button>';menu.lastChild.onclick=closeMenu}
function choice(label,on,fn){let b=document.createElement('button');b.textContent=label;b.className=on?'active':'';b.onclick=fn;menu.append(b)}
function showOrders(){openOrders()}
$('orders').onclick=openOrders
$('restart').onclick=()=>mode==='vault'?resetPose():start(slot)
$('locate').onclick=()=>{
 closeMenu();stop();zoom=1;if(won&&!caring)return showOrders()
 let best
 // Test visibility from the camera, including a small margin for finger motion.
 const rinse=rinseOnly&&remainingFoam>.002
 // Prefer one workflow at a time, and the densest reachable patches.
 const score=s=>{
 if(caring)return s.wet
 const weight=rinse?s.foam:s.left/s.mass
 if(weight<.01)return 0
 const t=rinse?0:advice(s)
 const same=tool===t&&(t!==1||soap===s.kind)
 return weight+(same?1.18:0)+(s.zone===lastStage?.22:0)
 }
 const ranked=spots.map(s=>({s,w:score(s)})).filter(o=>o.w>0).sort((a,b)=>b.w-a.w)
 const shortlist=ranked.slice(0,120)
 for(const item of shortlist){
 let count=0
 for(const j of ranked){
 if(j.s.zone!==item.s.zone||advice(item.s)!==advice(j.s))continue
 if(advice(item.s)===1&&j.s.kind!==item.s.kind)continue
 if(item.s.p.distanceToSquared(j.s.p)<.074)count++
 }
 item.w+=Math.min(.65,count*.009)
 }
 shortlist.sort((a,b)=>b.w-a.w)
 search:for(let {s} of shortlist){
 const {p,dir}=s,base=dir.y?Math.atan2(p.x,p.z):Math.atan2(dir.x,dir.z)
 for(let offset of [0,.38,-.38,.84,-.84,1.57,-1.57]){
 angle=base+offset;pitch=dir.y?1.28:.13;cameraMove()
 const v=p.clone().project(camera),x=W*(1+v.x)/2,y=H*(1-v.y)/2
 if([0,3,-3].every(dx=>(hit(x+dx,y)?.distanceTo(p)??10)<.098)){best=s;break search}
 }}
 marker=best||null
 if(!best){$('hint').textContent='调整视角，冲净最后的泡沫';tipTime=performance.now()+2400;$('tip').hidden=false;return}
 if(caring){select(tool===4?4:3);return}
 lastStage=best.zone
 suggest(rinse?null:best)
 if(profile.helper){soap=recSoap;select(rec)}
 $('hint').textContent='此侧有'+kinds[best.kind]+' · '+(rec===0?'用水枪冲净':agents[best.kind]);tipTime=performance.now()+2400;$('tip').hidden=false
}
function volume(){$('audioBtn').innerHTML='<svg viewBox="0 0 24 24"><path d="M3 9H7L12 5V19L7 15H3Z '+(mute?'M16 9L22 15M22 9L16 15':'M16 8Q20 12 16 16M19 5Q26 12 19 19')+'"/></svg>'}
$('audioBtn').onclick=()=>{mute=!mute;volume();silence(mute)}
onkeydown=e=>{if(e.key==='Escape'){stop();closeMenu()};if(replay)return;if(/^[1-5]$/.test(e.key))select(+e.key-1);if(e.key==='f')document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.()}
window.render_game_to_text=()=>JSON.stringify({latched:!!down?.latched,radius:down?.meters,hit:down?.hit,draining:dripping&&!compare&&!replay&&mode!=='vault',flow:waterLayer.stats(),mode,site,hiddenCar,rewarded,dry,caring,hue,frames:film.length,replay:!!replay,style:profile.style[vehicle.id],reactions:[1,2].map(k=>spots.filter(s=>s.kind===k&&s.react>.1).length),reacting:spots.filter(s=>s.react>.1).length,crust:spots.reduce((v,s)=>v+s.crust,0)/spots.length,marker:marker?((v)=>[W*(1+v.x)/2,H*(1-v.y)/2])(marker.p.clone().project(camera)):null,car:vehicle.name,vehicle:vehicle.id,level:job,price:vehicle.price,recommended:rec,agent:recSoap,offers:offers.map(v=>v.id),collection:profile.seen.length,paid,foamLeft:remainingFoam,helper:!!profile.helper,upgrades:profile.up,areas:areas.map(a=>a.done?1:1-a.left/a.total),progress,angle,pitch,zoom,gun,soap,foam,tool,money,won,spots:spots.length,remaining:won?0:spots.filter(s=>s.left>.01).length,action:down?.turn?'rotate':down?'wash':'idle',coordinates:'screen px from top left, x right y down',target:down&&[down.x,down.y]})
window.advanceTime=(ms,render=true)=>{for(let i=0;i<ms&&down&&!down.turn;i+=50)wash(Math.min(50,ms-i)/1000);particles=particles.slice(-130);if(render)draw(0)}
// Session preferences and the light probe used by paint, glass and chrome.
let mode='career',site=profile.site||0,hue=profile.hue||0,soil=1,pressure=1,hiddenCar=false
let mix=profile.mix||[1,1,1,.37],caring=false,rewarded=false,dry=0,parked=null
profile.style??={}
const sites=['室内精洗房','山谷落日','霓虹夜场','海边晴日','林间雨雾'],colors=['雪白','冰蓝','薄荷','樱粉','紫藤','彩虹','香槟']
const sky=new Image(),landscape=new T.Texture(sky)
landscape.minFilter=T.LinearFilter;landscape.generateMipmaps=false
sky.onload=()=>{landscape.needsUpdate=true;lightSite();bootCheck()}
sky.onerror=()=>bootCheck()
sky.src='scenery.webp'
function lightSite(){
 const photo=site?sky:room
 if(!photo.naturalWidth)return
 const i=site-1,w=photo.width/(site?2:1),h=photo.height/(site?2:1)
 e.fillStyle='#223242';e.fillRect(0,0,1024,512)
 e.drawImage(photo,site?i%2*w:0,site?Math.floor(i/2)*h:0,w,h,0,0,1024,512)
 drawSoftboxes(site?.55:.88)
 scene.children[1].color.set([0xffffff,0xffc18b,0xbdadff,0xfff9dc,0xc7e4ff][site])
 scene.children[2].color.set(site===2?0xfe5baf:0xdcebff)
 scene.environmentIntensity=[1.12,.96,1.02,1.22,.88][site]
 scene.environment.needsUpdate=true;dirty=true
}
setAudio(site,mix)
$('place').onclick=()=>{
 panel('洗车场景')
 sites.forEach((n,i)=>choice(n,site===i,()=>{profile.site=site=i;lightSite();setAudio(site,mix,true);save();closeMenu()}))
}
function applyMode(){
 document.body.dataset.mode=mode
 $('mode').textContent=({career:'职业',mystery:'神秘',zen:'ASMR',vault:'车库'})[mode]
 $('vault').hidden=mode==='vault'
 $('book').hidden=mode==='mystery'||caring
}
function chooseJob(id,lv,nextMode){
 guard(()=>{
 mode=nextMode
 offers=deals(profile.seen,id);offers[lv]=order(id,lv);populate();start(lv);preview()
 })
}
function mysteryOrder(){
 const pool=catalog.filter(v=>v.id!==vehicle.id),fresh=pool.filter(v=>!profile.seen.includes(v.id)),list=fresh.length?fresh:pool
 chooseJob(list[Math.floor(rand()*list.length)].id,rand()<.54?1:2,'mystery')
}
function menuCars(title,list,fn){
 panel(title)
 const grid=document.createElement('div');grid.className='grid';menu.append(grid)
 list.forEach(v=>{let b=document.createElement('button');b.textContent=v.name;b.onclick=()=>fn(v);grid.append(b)})
}
function chooseZen(){
 menuCars('自由清洗 · 选择车辆',catalog,v=>{
 panel(v.name);levels.forEach((n,i)=>choice(n,false,()=>chooseJob(v.id,i,'zen')))
 })
}
$('mode').onclick=()=>{
 if(mode==='vault'){leaveVault();return}
 panel('玩法')
 choice('职业订单 · 清洗赚钱，升级设备',mode==='career',()=>mode==='career'?closeMenu():chooseJob(vehicle.id,0,'career'))
 choice('神秘重泥车 · 揭晓车型，额外 ¥120',mode==='mystery',mysteryOrder)
 choice('ASMR 自由洗 · 无结算，无计时',mode==='zen',()=>mode==='zen'?closeMenu():chooseJob(vehicle.id,0,'zen'))
 choice('特殊订单 · 出租 / 救护 / 货运 / 救援',false,()=>menuCars('特殊订单 · 深度清洗',catalog.slice(44),v=>chooseJob(v.id,2,'career')))
 choice('声音设置',false,mixer)
 if(innerWidth<=640){
  choice('洗车场景 · '+sites[site],false,()=>$('place').click())
  choice('私人车库',false,()=>$('vault').click())
 }
 choice('操作与素材说明',false,()=>{
 panel('操作与素材说明')
 menu.insertAdjacentHTML('beforeend','<p>清水剥离泥沙。油污与虫渍要用对应药剂浸润，深洗顽渍需多浸润一会儿，最后用清水冲净。点击「找污渍」定位，开启「辅助换枪」会一并切换工具。</p><p>结算后可选择精护。吹水或用吸水巾来回擦干，干燥度达 88% 可得 ¥80。</p><p>车身按现实车型简化建模。跑车模型改编自 <a href="https://threejs.org/examples/webgl_materials_car.html" target="_blank">vicent091036 的 Ferrari 458 Italia</a>，已调整几何与材质，使用 <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank">CC BY 4.0</a> 许可。</p>')
 })
 menu.insertAdjacentHTML('beforeend','<p>手机点「连续喷」后，可在画面任意位置滑动控制准星，轻点车身可换目标。点「停止」后，拖动空白处环视。也可以直接按住车身清洗。双指或滚轮缩放。职业交车后可精护、回放，已洗车辆可在私人车库改装。</p>')
}
function controls(name,value,fn,max=100,min=0){
 const row=document.createElement('label'),bar=document.createElement('input')
 bar.type='range';bar.min=min;bar.max=max;bar.value=Math.round(value*100)
 const out=document.createElement('span')
 const sync=()=>out.textContent=name+' '+bar.value+'%'
 bar.oninput=()=>{sync();fn(bar.value/100)};sync();row.append(out,bar);menu.append(row)
}
function mixer(){
 panel(mode==='zen'?'ASMR · 自由调节':'声音设置')
 ;['水流','泡沫','摩擦','环境'].forEach((name,i)=>controls(name,mix[i],x=>{mix[i]=x;profile.mix=mix;save();setAudio(site,mix,true)}))
 if(mode==='zen'){
 controls('水压',pressure,x=>pressure=x,175,30)
 controls('泥量',soil,x=>soil=x,180,50)
 choice('按当前泥量重新上泥',false,()=>start(slot))
 choice('泡沫颜色 · '+colors[hue],false,palette)
 }
 choice('完成',true,closeMenu)
}
function palette(){
 panel('泡沫颜色 · '+colors[hue])
 colors.forEach((n,i)=>choice(n,i===hue,()=>{profile.hue=hue=i;save();closeMenu();ui()}))
 menu.insertAdjacentHTML('beforeend','<p>除油剂遇油污变紫，软化剂遇虫渍变琥珀色。泡沫会带走松动的泥土。</p>')
}
$('zenPick').onclick=chooseZen;$('zenMix').onclick=mixer
$('zenReset').onclick=()=>{let t=tool;start(slot);select(t)}
$('hideAll').onclick=()=>{stop();document.body.classList.add('blind')}
$('return').onclick=()=>document.body.classList.remove('blind')
// The active order stays in memory while visiting the showroom.
function customize(){
 const cfg=profile.style[vehicle.id]||{}
 for(const m of car.children){
 const mat=m.material
 if(m.name==='body')mat.color.set(cfg.paint??vehicle.color)
 if(m.name.startsWith('rim')&&cfg.wheel!=null)mat.color.set(cfg.wheel)
 if(m.name==='leds'&&cfg.lamp!=null){mat.emissive.set(cfg.lamp);mat.color.set(cfg.lamp)}
 }
 car.userData.version=(car.userData.version||0)+1;dirty=true
}
function resetPose(){angle=.84;pitch=.222;zoom=1;cameraMove()}
function showroom(v){
 stop();closeMenu();scene.remove(car)
 if(!parked)parked={car,angle,pitch,zoom,vehicle,mode}
 else car.children.forEach(m=>{m.geometry.dispose();m.material.dispose()})
 vehicle=v;car=build(v);customize();scene.add(car);mode='vault';applyMode();resetPose()
 if(v.shape==='gt'&&!hasGT()){notice('正在加载超跑高精度模型…');loadGT(()=>{if(mode==='vault'&&vehicle.shape==='gt')showroom(v)})}
 $('garageName').textContent=(profile.seen.includes(v.id)?'已收藏 · ':'预览 · ')+v.name+'　'+profile.seen.length+'/48'
}
function leaveVault(){
 stop();closeMenu();scene.remove(car);car.children.forEach(m=>{m.geometry.dispose();m.material.dispose()})
 ;({car,angle,pitch,zoom,vehicle,mode}=parked);parked=null;scene.add(car);customize();applyMode();cameraMove();ui()
}
$('vault').onclick=()=>showroom(catalog[profile.seen.includes(vehicle.id)?vehicle.id:profile.seen.at(-1)??0])
$('leaveVault').onclick=leaveVault
$('library').onclick=()=>menuCars('私人车库 · 已收藏优先',catalog.map(v=>({...v,name:(profile.seen.includes(v.id)?'✓ ':'')+v.name})).sort((a,b)=>+profile.seen.includes(b.id)-+profile.seen.includes(a.id)),v=>showroom(catalog[v.id]))
$('decorate').onclick=function decorate(){
 if(!profile.seen.includes(vehicle.id)){notice('在职业订单中洗净这辆车后，可改装');return}
 panel('私人定制 · '+vehicle.name)
 const cfg=profile.style[vehicle.id]??={}
 for(const [key,name,items] of [['paint','车身漆色',[vehicle.color,0x164b87,0x007461,0x6e4fa1,0xd61b22,0xf3aa29,0xdde2ef,0x121418]],['wheel','轮毂涂装',[0xbec2ce,0x31333a,0xb89754,0xc54630,0x574b8c]],['lamp','车灯色温',[0xe8fcff,0xffbc69,0x6cbcff,0x80ffda,0xff92dd]]]){
 const row=document.createElement('div');row.className='chips'
 menu.insertAdjacentHTML('beforeend','<p>'+name+'</p>');menu.append(row)
 items.forEach((color,i)=>{
 let el=document.createElement('button');el.className='swatch'+(color===cfg[key]?' active':'');el.setAttribute('aria-label',name+(i+1));el.style.background='#'+color.toString(16).padStart(6,'0')
 el.onclick=()=>{cfg[key]=color;customize();save();decorate()};row.append(el)
 })
 }
 choice('恢复原厂配色',false,()=>{delete profile.style[vehicle.id];showroom(vehicle);save()})
 choice('完成',true,closeMenu)
}
function download(blob,name){
 if(!blob)return notice('保存失败，请尝试截图')
 const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=vehicle.name+'-'+name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),60000)
}
$('snap').onclick=$('picture').onclick=()=>{celebrate=0;dirty=true;draw(0);game.toBlob(b=>download(b,'洗车照.png'))}
// Optional care has its own thresholds; no extra payment on re-entry.
$('beauty').onclick=()=>{
 stop();measureCare();caring=true;celebrate=0;applyMode();document.body.classList.remove('complete');document.body.classList.add('caring');$('finish').hidden=true
 ui();select(tool===4?4:3)
}
function endCare(bonus){
 stop();marker=null;caring=false;applyMode()
 if(bonus&&!rewarded){
 rewarded=true;paid+=80;money+=80;profile.earned+=80;save();ding(1047)
 $('award').textContent='精护完成  + ¥'+paid
 $('beauty').textContent='吹干完成';captureStep(0,true)
 }
 document.body.classList.remove('caring');document.body.classList.add('complete');$('finish').hidden=false;ui()
}
function treat(dt,p){
 const brush=footprint(p),r=brush.radius
 down.age+=dt;down.hit=!!p
 let wet=0,before=0
 const a=blowerAngle(down.x,down.y,W,H)
 if(p&&tool===3&&waterLayer.blow(p,r,a,dt))fluidChange()
 for(const s of spots){
 const d=brush.distance(s)
 if(d<r){
 let amount=dt*brush.fraction*(1-.91*(d/r)**3)*(1+.105*profile.up[2])
 before+=s.wet
 if(tool===3)s.wet=clamp(s.wet-amount*1.82)
 if(tool===4)s.wet=clamp(s.wet-amount*4.4*clamp(down.motion/6))
 }
 wet+=s.wet
 }
 if(p&&before>.3&&tool===3){
 for(let j=0;j<Math.min(13,before*1.7);j++){
 const theta=a+(rand()-.5)*1.54,v=(2.7+rand()*4)*down.radius
 particles.push({x:down.x+(rand()-.5)*down.radius,y:down.y+(rand()-.5)*down.radius,vx:-v*Math.cos(theta),vy:-v*Math.sin(theta),life:.16+rand()*.22,r:.45+rand()*1.1})
 }
 }
 dry=1-wet/spots.length
 contact(tool,down.x/W,down.motion,!!p,false,false);down.motion*=Math.exp(-dt*12)
 if(p&&before>0)fluidChange()
 captureStep(dt);refreshUI()
 if(caring&&!rewarded&&dry>=.88)endCare(true)
}
// Sample only time spent washing. Decimation bounds the in-memory history.
let film=[],replay=null,period=.24,acc=0,recording=null
function resetFilm(){film=[];acc=0;period=.24}
function captureStep(dt,force=false){
 if(mode==='zen'||mode==='vault'||replay)return
 acc+=dt
 if(!force&&acc<period)return
 if(film.length>=128){film=film.filter((_,i)=>i%2===0);period*=2}
 acc=0
 const frame=new Uint8Array(spots.length*6);let j=0
 for(const s of spots){
 frame[j++]=s.left/s.mass*255;frame[j++]=s.wet*255;frame[j++]=s.foam*255;frame[j++]=s.crust*255
 frame[j++]=s.react*255;frame[j++]=s.hue
 }
 film.push({angle,pitch,zoom,frame,secret:hiddenCar})
}
let orbit=true
$('orbit').onclick=()=>{
 orbit=!orbit;$('orbit').textContent=orbit?'原视角':'环拍'
 replay.index=-1;seek(replay.t)
}
function seek(t){
 replay.t=clamp(t);$('seek').value=replay.t*1000
 const index=Math.round(replay.t*(film.length-1))
 if(orbit){
 angle=.84+replay.t*Math.PI*2;pitch=.222+.31*Math.sin(replay.t*Math.PI)**2;zoom=1;cameraMove()
 }
 if(replay.index===index)return
 replay.index=index
 const f=film[index];if(!orbit){angle=f.angle;pitch=f.pitch;zoom=f.zoom}replay.secret=f.secret
 let j=0,a=f.frame
 for(const s of replay.copy){
 s.left=a[j++]/255*s.mass;s.wet=a[j++]/255;s.foam=a[j++]/255;s.crust=a[j++]/255;s.react=a[j++]/255;s.hue=a[j++]
 }
 cameraMove()
}
function pause(paused){replay.paused=paused;replay.last=performance.now();$('playPause').textContent=paused?replay.t===1?'重播':'继续':'暂停'}
function playStep(now){
 if(replay.paused||now-replay.last<32)return
 seek(replay.t+Math.max(0,now-replay.last)/10000);replay.last=now
 if(replay.t>=1){pause(true);if(recording){draw(0);recording.stop()}}
}
$('film').onclick=()=>{
 stop();celebrate=0;document.body.classList.add('playing')
 replay={copy:spots.map(s=>({...s})),angle,pitch,zoom};seek(0);pause(false)
}
$('seek').oninput=()=>{seek(+$('seek').value/1000);pause(true)}
$('playPause').onclick=()=>{if(replay.t===1)seek(0);pause(!replay.paused)}
$('exitReplay').onclick=()=>{
 if(recording?.state==='recording'){recording.stop();return}
 ;({angle,pitch,zoom}=replay);replay=null;document.body.classList.remove('playing');cameraMove()
}
$('exportFilm').hidden=!(game.captureStream&&window.MediaRecorder)
$('exportFilm').onclick=()=>{
 if(recording)return
 const stream=game.captureStream(30),chunks=[]
 try{
 const rec=recording=new MediaRecorder(stream)
 rec.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)}
 rec.onstop=()=>{
 stream.getTracks().forEach(t=>t.stop())
 const blob=new Blob(chunks,{type:rec.mimeType})
 recording=null
 $('orbit').disabled=$('playPause').disabled=$('seek').disabled=false;$('exportFilm').textContent='存视频';$('exitReplay').textContent='退出'
 if(blob.size)download(blob,rec.mimeType.includes('mp4')?'回放.mp4':'回放.webm')
 }
 seek(0);draw(0);rec.start();pause(false)
 $('orbit').disabled=$('playPause').disabled=$('seek').disabled=true;$('exportFilm').textContent='录制中…';$('exitReplay').textContent='停止保存'
 }catch{recording=null;stream.getTracks().forEach(t=>t.stop());$('exportFilm').textContent='暂不支持录制'}
}

const thumbs=new Map()
let previewTimer,thumbsReady=false,firstPainted=false,booted=false
function bootCheck(painted=false){
 if(painted)firstPainted=true
 if(booted)return
 const parts=[room.complete,sky.complete,assetsReady(),thumbsReady,firstPainted]
 const pct=Math.min(100,15+Math.round(parts.filter(Boolean).length/parts.length*85))
 const fill=$('bootFill'),meta=$('bootMeta')
 if(fill)fill.style.width=pct+'%'
 if(meta)meta.textContent=pct>=100?'加载完成，准备进入洗车房…':'正在加载洗车房与精洗工具 '+pct+'%'
 if(parts.every(Boolean)){
  booted=true
  const boot=$('boot')
  if(boot){boot.classList.add('done');setTimeout(()=>boot.remove(),320)}
 }
}
onToolsReady(()=>bootCheck())
setTimeout(()=>{if(!booted){booted=true;const boot=$('boot');if(boot){boot.classList.add('done');setTimeout(()=>boot.remove(),320)}}},8000)

populate();volume();start(0)

function preview(){
 clearTimeout(previewTimer);previewTimer=setTimeout(makeThumbs,20)
}
function makeThumbs(){
 for(let i=0;i<3;i++){const pic=fleet.children[i]?.querySelector('img');if(!pic)continue;pic.onload=()=>pic.style.visibility="visible";if(thumbs.has(offers[i].id))pic.src=thumbs.get(offers[i].id)}
 if(offers.every(v=>thumbs.has(v.id))){thumbsReady=true;ui();bootCheck();return}
 const thumb=new T.WebGLRenderer({alpha:true,antialias:true})
 thumb.setSize(224,126)
 let cam=new T.PerspectiveCamera(29,224/126,.1,25);cam.position.set(4.55,2.1,3.55);cam.lookAt(0,.79,0)
 const garage=new T.Scene();garage.environment=scene.environment
 scene.children.filter(m=>m.isLight).forEach(m=>garage.add(m.clone()))
 for(let i=0;i<3;i++){
 if(thumbs.has(offers[i].id))continue
 if(offers[i].shape==='gt'&&!hasGT()){loadGT(()=>{thumbs.delete(offers[i].id);preview()});continue}
 let model=build(offers[i]);cam.position.set(4.55,2.1,3.55).multiplyScalar(Math.max(1,offers[i].L/2.42,offers[i].roof/1.73));cam.lookAt(0,offers[i].center,0);garage.add(model);thumb.render(garage,cam)
 const url=thumb.domElement.toDataURL();thumbs.set(offers[i].id,url)
 const pic=fleet.children[i]?.querySelector('img');if(pic)pic.src=url
 garage.remove(model)
 model.children.forEach(m=>{m.geometry.dispose();m.material.dispose()})
 }
 thumb.dispose();thumb.forceContextLoss()
 thumbsReady=true;ui();bootCheck()
}
makeThumbs()

let lastDrain=0,last=performance.now(),lastDraw=0,paintSpacing=mobile?44:30,frameCost=16.67
room.onload=()=>{lightSite();bootCheck()};room.onerror=()=>bootCheck();lightSite()
document.addEventListener('visibilitychange',()=>{
 last=lastDrain=lastDraw=performance.now()
 if(document.hidden)stop()
 else dirty=true
})
function frame(now){
 const ms=Math.max(0,now-last)
 last=now
 if(replay)playStep(now)
 if(now>tipTime&&tipTime){tipTime=0;ui()}
 if(ms<100&&down&&!down.turn){
 frameCost+=.08*(ms-frameCost)
 paintSpacing=frameCost>28?68:frameCost>21?52:mobile?44:30
 }
 if(down||particles.length)lastActive=now
 const active=dripping&&!compare&&!replay&&mode!=='vault'
 if(active&&!won&&!down&&!particles.length&&now-lastActive>8000&&now>foamUntil)dripping=false
 if(active&&now-lastDrain>110){
 runoff(Math.min(.2,(now-lastDrain)*.001))
 lastDrain=now
 if(!won&&remainingFoam>0&&now<foamUntil)coatDirty=true
 }
 const busy=!!(down||particles.length||replay||now<renderUntil)
 const minStep=busy?(mobile?21:0):(mobile?48:32)
 if((dirty||coatDirty||busy||active||marker||!ready())&&(dirty||coatDirty||now-lastDraw>=minStep)){
 const drawDt=lastDraw?Math.min(.09,(now-lastDraw)*.001):Math.min(.09,ms*.001)
 lastDraw=now
 draw(drawDt)
 }
 requestAnimationFrame(frame)
}
requestAnimationFrame(frame)
