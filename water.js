import {Vector3 as Vec,Matrix4} from 'three'

// Coordinates are in metres. Visual beads and the movable water film share
// the same surface normals, gravity and air impulse.
export function surfaceWater(camera){
 let points=[],tick=0,visible=0,airCount=0,moved=0,drained=0
 const delta=new Vec(),air=new Vec(),tangent=new Vec(),offset=new Vec(),eye=new Vec()
 const vp=new Matrix4(),pos=new Vec(),end=new Vec()
 const cell=p=>Math.floor(p.x*4)+64*Math.floor(p.y*4)+4096*Math.floor(p.z*4)
 function reset(spots){
 points=spots;tick=visible=airCount=moved=drained=0
 const map=new Map()
 for(const s of spots){
 const k=cell(s.p)
 if(!map.has(k))map.set(k,[])
 map.get(k).push(s)
 s.slope=new Vec(0,-1,0).projectOnPlane(s.normal)
 // Nearly vertical doors drain vertically even where the body has small seams.
 if(Math.abs(s.normal.y)<.16)s.slope.set(0,-1,0)
 s.wind=new Vec();s.shift=new Vec();s.next=[];s.transfer=0
 s.phase=Math.random();s.rate=.46+Math.random()*1.19
 s.size=.59+.68*Math.random();s.below=null
 }
 for(const s of spots){
 const key=cell(s.p)
 let best=.55
 for(let dx=-1;dx<=1;dx++)for(let dy=-1;dy<=1;dy++)for(let dz=-1;dz<=1;dz++){
 const items=map.get(key+dx+64*dy+4096*dz)
 if(!items)continue
 for(const b of items){
 if(b===s||s.normal.dot(b.normal)<.33)continue
 delta.subVectors(b.p,s.p)
 const d=delta.length()
 if(d>.219||d<.024||Math.abs(delta.dot(s.normal))>.055)continue
 delta.divideScalar(d)
 s.next.push({b,dir:delta.clone(),d})
 const q=delta.dot(s.slope)-.6*d
 if(q>best&&b.p.y<s.p.y-.026){s.below=b;best=q}
 }
 }
 }
 }
 function drain(dt){
 // Move only the free film. Residual surface moisture needs a towel or air.
 for(const s of points){
 if(s.wet<=.54)continue
 const amount=(s.wet-.54)*dt*(.028+.115*s.slope.length())
 s.wet-=amount;drained+=amount
 if(s.below&&s.below.wet>.18)s.below.transfer+=amount*.62
 }
 applyTransfers()
 }
 function applyTransfers(){
 for(const s of points)if(s.transfer){
 s.wet=Math.min(1,s.wet+s.transfer);s.transfer=0
 }
 }
 function blow(hit,r,angle,dt){
 // Back-project the nozzle axis, then remove the component into the paint.
 air.set(-Math.cos(angle),Math.sin(angle),0).applyQuaternion(camera.quaternion)
 let changed=false
 const attack=1-Math.exp(-dt*22)
 for(const s of points){
 if(s.wet<.015||s.normal.dot(eye.subVectors(camera.position,s.p))<=0)continue
 delta.subVectors(s.p,hit)
 const along=delta.dot(air)
 if(along< -r||along>2.28*r)continue
 const dist=delta.lengthSq()-.8*along*along
 const weight=1-dist/(r*r*1.24)-Math.max(0,-along/r)*.75
 if(weight<=0)continue
 tangent.copy(air).projectOnPlane(s.normal)
 if(tangent.lengthSq()<.028)continue
 tangent.normalize()
 s.wind.lerp(offset.copy(tangent).multiplyScalar(weight*1.46),attack)
 let target=null,score=.39
 for(const edge of s.next){
 const dot=tangent.dot(edge.dir)-edge.d*.64
 if(dot>score){target=edge.b;score=dot}
 }
 // The edge of the jet moves water into neighbouring cells. Excess sheds
 // as spray at panel breaks or where the next cell is saturated.
 const amount=Math.min(s.wet,s.wet*weight*dt*4.6)
 s.wet-=amount;changed=true
 if(target){target.transfer+=amount*.82;moved+=amount*.82}
 }
 applyTransfers()
 return changed
 }
 function paint(c,dt,W,H){
 tick++;visible=airCount=0
 vp.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse)
 const decay=Math.exp(-dt*7.2)
 let active=false
 c.save();c.lineCap='round'
 for(const s of points){
 if(s.wet<.028){s.wind.set(0,0,0);s.shift.set(0,0,0);continue}
 active=true
 const gust=s.wind.lengthSq()>.0025
 if(gust)airCount++
 s.shift.addScaledVector(s.wind,dt).clampLength(0,.164)
 s.wind.multiplyScalar(decay)
 s.phase+=dt*s.rate*(.46+.54*s.wet)
 if(s.phase>=1){
 s.phase-=1
 // Retire the bead at the end of its track instead of pulling it back
 // toward the nozzle once the stream of air is gone.
 if(!gust)s.shift.set(0,0,0)
 }
 const t=s.phase
 if(!gust&&(t>.82||s.rate<1.04))continue
 if(s.foam>.49||s.normal.dot(eye.subVectors(camera.position,s.p))<.10||s.dir.dot(camera.position)<-.02)continue
 const fade=gust?1:Math.min(1,t*7,(.82-t)*6)
 const slope=s.slope
 // Along the local downhill tangent, never along texture UV axes. Keep
 // horizontal roof beads pinned and let them gather before release.
 const speed=slope.lengthSq()
 const path=(t*t-.27)*.287
 pos.copy(s.p).addScaledVector(slope,path).add(s.shift)
 end.copy(pos).addScaledVector(slope,-.131*t).addScaledVector(s.wind,-.081)
 pos.applyMatrix4(vp);end.applyMatrix4(vp)
 if(Math.abs(pos.x)>1||Math.abs(pos.y)>1)continue
 const x=(1+pos.x)*W*.5,y=(1-pos.y)*H*.5
 const r=Math.min(2.4,Math.max(.56,H*1.8/eye.length()*.0095))*s.size
 const alpha=fade*Math.min(1,s.wet*1.45)*(1-s.foam)*(gust?1:.88)
 if(gust||speed>.022){
 c.globalAlpha=alpha*(gust?.62:.42)
 c.strokeStyle='#dcf4ff';c.lineWidth=r*1.25
 c.beginPath();c.moveTo((1+end.x)*W*.5,(1-end.y)*H*.5);c.lineTo(x,y);c.stroke()
 }
 c.globalAlpha=alpha*.68;c.fillStyle='#103347'
 c.beginPath();c.ellipse(x,y+r*.36,r,r*(speed>.02?.14+1:1),0,0,6.29);c.fill()
 c.globalAlpha=alpha*.95;c.fillStyle='#eaf9ff'
 c.beginPath();c.ellipse(x-r*.16,y-r*.24,r*.68,r*.58,0,0,6.29);c.fill()
 visible++
 }
 c.restore()
 return active
 }
 function stats(){return {tick,visible,airCount,moved,drained}}
 return {reset,drain,blow,paint,stats}
}
