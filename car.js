import {profiles} from "./profiles.js"
import * as T from 'three'
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import {gt} from './gt.js'
export function build(v){
 const {shape:k,grille:g,L,width:w,roof:h,radius:R,color,equipment:spec}=v
 const group=k==="gt"?gt(v):new T.Group(), batches=new Map()
 if(k==='gt')return group
 function mat(color,metalness=.4,roughness=.23,emissive=0){return new T.MeshStandardMaterial({color,metalness,roughness,emissive,envMapIntensity:1.25})}
 function phys(color,metalness=.5,roughness=.2,clearcoat=0,clearcoatRoughness=.06,emissive=0){
  return new T.MeshPhysicalMaterial({color,metalness,roughness,clearcoat,clearcoatRoughness,emissive,envMapIntensity:1.45})
 }
 const paint=phys(color,.58,.205,1,.045)
 const black=mat(0x101418,.28,.46)
 const glass=phys(0x0b161f,.22,.055,1,.035)
 const chrome=mat(0xd2dade,.94,.12)
 const red=mat(0xd41a1a,.42,.18,0x840202)
 const led=mat(0xf5feff,.12,.12,0xc6eeff)
 const amber=mat(0xffa428,.3,.2,0x8a4800)
 const blue=mat(0x1466e8,.18,.2,0x174fbb)
 const gold=mat(0xffb518,.42,.22)
 function put(geo,m,x=0,y=0,z=0,a=0,b=0,c=0){
  geo.deleteAttribute('uv');geo.rotateX(a);geo.rotateY(b);geo.rotateZ(c);geo.translate(x,y,z)
  if(!batches.has(m))batches.set(m,[])
  batches.get(m).push(geo.index?geo.toNonIndexed():geo)}
 function box(m,x,y,z,W,H,D,r=.009,...rot){put(r?new RoundedBoxGeometry(W,H,D,1,r):new T.BoxGeometry(W,H,D),m,x,y,z,...rot)}
 function rod(m,a,b,d){const A=new T.Vector3(...a),B=new T.Vector3(...b),geo=new RoundedBoxGeometry(d,A.distanceTo(B)+.014,d,1,d*.42)
  geo.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),B.clone().sub(A).normalize()));put(geo,m,...A.lerp(B,.5).toArray())}
 function disc(m,x,y,z,r,d=.022){put(new T.CylinderGeometry(r,r,d,30),m,x,y,z,Math.PI/2)}
 function cylX(m,x,y,z,r,d=.022,seg=28){put(new T.CylinderGeometry(r,r,d,seg),m,x,y,z,0,0,Math.PI/2)}
 function cylZ(m,x,y,z,rTop,rBot,d=.06,seg=18){put(new T.CylinderGeometry(rTop,rBot,d,seg),m,x,y,z,Math.PI/2)}
 function ring(m,x,y,z,r,d,scaleY=1){put(new T.TorusGeometry(r,d,6,30).scale(1,scaleY,1),m,x,y,z)}
 const boxy=k==='box',truck=k==='truck',van=k==='van',suv=k==='suv'||k==='crossover',mini=k==='mini',mpv=k==='mpv'
 const square=boxy||van||truck,high=square||suv||mpv
 const ev=['tesla','su7','han','li','m9','seagull'].includes(g)
 const [f1,f2,b2,b1,H,nose,roofWidth,rise,wrap]=profiles[v.id]
 // Liftgates meet the rear corners. A saloon alone needs a full trunk deck.
 const liftgate=boxy||van||suv||k==='hatch'||mini||mpv
 const spare=boxy&&g!=='rover'
 const corner=-L+wrap*.79
 const F=f1*L,A=f2*L,C=b2*L,B=liftgate?Math.min(C-.044,corner+.028):b1*L,base=boxy?.28:truck?.259:suv?.197:van?.206:.143
 const mix=(a,b,t)=>a+(b-a)*t,clamp=t=>Math.max(0,Math.min(1,t))
 const sm=t=>(t=clamp(t),t*t*(3-2*t)),sq=t=>t*t
 const rubber=mat(0x16181c,.02,.86)
 const hub=mat(0x282c32,.65,.34)
 const rotor=mat(0x959da6,.9,.24)
 const caliper=mat(k==='fast'||g==='bmw'||g==='audi'?0xd41f1f:0x4b535e,.45,.28)
 const alloy=mat([0xd4dae0,0x495059,0xa5b0bc,0x89979e][v.kit],.88,.17)
 const seal=mat(0x080b0f,.08,.52)
 const line=mat(0x090e14,.22,.28)
 const dark=mat(0x222a34,.72,.22)
 const lens=mat(0x9cb8d0,.2,.06)
 lens.transparent=true;lens.opacity=.42;lens.depthWrite=false
 const mirrorGlass=mat(0xaec8dc,.96,.04)

 // Loft regular grids, preserving the real outer normals for dirt and contact rays.
 function patch(material,U,V,fn,out){
  const pts=[],idx=[]
  for(let j=0;j<=V;j++)for(let i=0;i<=U;i++)pts.push(...fn(i/U,j/V))
  const a=new T.Vector3(),b=new T.Vector3(),c=new T.Vector3(),N=new T.Vector3(...out)
  const at=(o,i)=>o.fromArray(pts,3*i)
  const mid=Math.floor(V/2)*(U+1)+Math.floor(U/2)
  const flip=at(b,mid+1).sub(at(a,mid)).cross(at(c,mid+U+1).sub(a)).dot(N)<0
  for(let j=0;j<V;j++)for(let i=0;i<U;i++){
   const a=j*(U+1)+i,b=a+1,c=a+U+1,d=c+1
   if(flip)idx.push(a,c,b,c,d,b);else idx.push(a,b,c,c,b,d)
  }
  const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pts,3));geo.setIndex(idx);geo.computeVertexNormals();put(geo,material)
 }
 function trim(material,fn,diam=.009,n=16){
  const pts=Array.from({length:n+1},(_,i)=>new T.Vector3(...fn(i/n)))
  put(new T.TubeGeometry(new T.CatmullRomCurve3(pts),n,diam/2,6,false),material)
 }
 const end=z=>z>=0?L-wrap:-L+wrap*.79
 const wheel=z=>Math.min(...v.axles.map(a=>Math.abs(z-a)))
 const arch=R+(boxy?.055:high?.047:.034),edge=R*.99
 const sw=z=>w*(.972+.031*Math.exp(-sq(wheel(z)/.46))-(square?.021:.062)*Math.pow(Math.abs(z)/L,6))
 const belt=z=>H+rise*sm((F-z)/(F-B))-(z>F?nose*Math.pow(clamp((z-F)/(L-F)),1.58):z<B?(liftgate?.015:truck?.018:k==="fast"?.040:.055)*sm((B-z)/(L+B)):0)
 const sill=z=>wheel(z)<arch?edge+Math.sqrt(Math.max(0,arch*arch-sq(wheel(z)))):base
 const cross=(z,y)=>{
  const q=clamp((y-base)/(belt(z)-base))
  return sw(z)+.029*Math.sin(q*3.11)-.043*Math.exp(-sq(q*7))-.035*Math.pow(q,9)+.020*Math.exp(-sq((q-.82)*22))-.021*Math.exp(-sq((q-.25)*14))
 }
 const wall=(s,z,y,d=0)=>[s*(cross(z,y)+d),y,z]
 const bumpU=u=>Math.pow(Math.abs(u),square?5.2:3.1)
 const endZ=(side,u)=>side*L+(end(side)-side*L)*bumpU(u)

 const deck=(u,z)=>{
  const rear=sm((B+.34-z)/.34)
  const shoulderBevel=Math.pow(Math.max(0,(Math.abs(u)-.86)/.14),1.7)*.012
  const powerBulge=(1-rear)*(.012*Math.exp(-sq((Math.abs(u)-.68)*12))+(k==='fast'||g==='bmw'||g==='su7'?.009*Math.exp(-sq(u*4)):0))
  const arch=mix(.042+.022*sm((z-F)*3),liftgate?.018:.026,rear)
  return [cross(z,belt(z))*u,belt(z)+arch*(1-u**4)+powerBulge-shoulderBevel,z]
 }
 // Bonnet, trunk deck, and sculpted fender shoulders with curved panel gaps.
 for(const side of [-1,1])patch(paint,38,18,(u,t)=>{
  u=2*u-1;return deck(u,mix(side===1?F:B,endZ(side,u),t))
 },[0,1,0])
 for(const side of [-1,1])patch(paint,5,26,(u,t)=>deck(side*(.935+.065*u),mix(B,F,t)),[0,1,0])

 // Underbody chassis floor pan
 box(black,0,base+.011,0,w*1.58,.048,2*L-.36,.019)

 // Side bodywork, flush sculpted fender arches, and rocker skirts
 for(const s of [-1,1]){
  const cuts=[end(-1),end(1)]
  for(const a of v.axles){
   cuts.push(a-arch-.0001,a+arch+.0001)
   for(let i=0;i<=34;i++)cuts.push(a-arch*Math.cos(Math.PI*i/34))
   // Deep wheel well liner so no daylight peeks through behind the tire.
   cylX(black,s*w*.68,edge,a,arch+.004,.16,36)
   patch(black,32,2,(t,q)=>{
    const z=a+arch*Math.cos(t*Math.PI),y=edge+arch*Math.sin(t*Math.PI)
    return [s*mix(w*.66,cross(z,y)+.004,q),y,z]
   },[0,-1,0])
   // Sculpted flat-chamfered fender flare around the wheel arch instead of a round pipe.
   const flareMat=square||suv?black:paint
   const flareW=boxy?.052:high?.038:.022
   const flareOut=boxy?.024:high?.016:.011
   patch(flareMat,34,2,(t,q)=>{
    const ang=t*Math.PI
    const r=mix(arch-.002,arch+flareW,q)
    const z=a+r*Math.cos(ang),y=edge+r*Math.sin(ang)
    const out=Math.sin(q*Math.PI)*flareOut+(1-q)*.004
    return wall(s,z,y,out)
   },[s,0,0])
   for(const sign of [-1,1]){
    patch(high?black:paint,2,4,(q,t)=>{
     const z=a+sign*(arch+q*flareW*.82),y=mix(base,edge,t)
     return wall(s,z,y,Math.sin(q*Math.PI)*flareOut*.85+.003)
    },[s,0,0])
   }
  }
  for(let i=1;i<49;i++){let z=mix(end(-1),end(1),i/49);if(wheel(z)>arch+.001)cuts.push(z)}
  cuts.sort((a,b)=>a-b)
  patch(paint,cuts.length-1,22,(u,t)=>{
   const z=cuts[Math.round(u*(cuts.length-1))];return wall(s,z,mix(sill(z),belt(z),t))
  },[s,0,0])

  // Sculpted side rocker skirts & lower trim molding
  const [zf,zr]=v.axles
  let l=zr+arch+.008,r=zf-arch-.008
  patch(high?black:dark,20,3,(t,q)=>{
   const z=mix(l,r,t),y=base+q*.072
   return wall(s,z,y,.008+.016*Math.sin(q*Math.PI))
  },[s,0,0])
  trim(high?chrome:paint,t=>wall(s,mix(l,r,t),base+.096,.013),.012)
  if(boxy||truck)box(black,s*w,base+.006,(l+r)*.5,.142,.072,r-l,.024)
  for(let a of [-1,1]){
   const z=v.axles[a>0?0:1]+a*arch
   patch(black,8,2,(t,q)=>wall(s,mix(z,end(a),t),base+q*.055,.006+.012*q),[s,0,0])
  }
  if(F<end(1)-.08)trim(line,t=>deck(s*(.828-.132*t),mix(F+.015,end(1)-.014,t)),.007)
 }

 // Sculpted tires with tread grooves, ventilated rotors, painted calipers & multi-spoke alloy rims.
 const spokes=boxy?6:van?8:truck?6:ev?10:[5,7,5,6,9,5,8][v.id%7]
 for(const s of [-1,1])for(const z of v.axles){
  const lip=R*(square?.625:high?.704:mini?.655:ev?.777:.742)
  const x=w*.983,wide=R*.585
  const profile=[
   [lip-.014,0],[lip,.011],[R*.82,.016],[R*.92,.012],[R*.97,-.018],[R,-.052],
   [R,-wide*.36],[R-.007,-wide*.38],[R,-wide*.40],
   [R,-wide*.64],[R-.007,-wide*.66],[R,-wide*.68],
   [R,-.92*wide],[R*.968,-wide],[lip-.023,-wide],[lip-.014,0]
  ]
  const tire=new T.LatheGeometry(profile.map(([r,d])=>new T.Vector2(r,d*s)),44)
  rubber.side=T.DoubleSide;put(tire,rubber,s*x,R,z,0,0,-Math.PI/2)
  const wheelRing=(m,r,d,o)=>put(new T.TorusGeometry(r,d,6,36),m,s*(x+o),R,z,0,Math.PI/2)
  const hubDisc=(m,r,d,o)=>cylX(m,s*(x+o),R,z,r,d,32)
  wheelRing(alloy,lip-.008,.011,.008)
  wheelRing(black,R*.86,.003,.014)
  wheelRing(black,R*.895,.002,.010)
  // Inner barrel & ventilated steel brake rotor
  hubDisc(black,lip*.96,.042,-.068)
  hubDisc(rotor,lip*.78,.016,-.036)
  wheelRing(dark,lip*.71,.0025,-.027)
  wheelRing(dark,lip*.58,.003,-.026)
  hubDisc(hub,lip*.42,.024,-.028)
  if(!van&&!mini){
   const calAngle=z>0?-.55:.55
   box(caliper,s*(x-.024),R+Math.sin(calAngle)*lip*.58,z+Math.cos(calAngle)*lip*.58,.034,.118,.068,.014)
  }
  // Center hub & lug nuts
  hubDisc(alloy,lip*.27,.034,.009)
  hubDisc(black,lip*.145,.038,.016)
  wheelRing(chrome,lip*.145,.005,.028)
  hubDisc(chrome,lip*.085,.018,.031)
  for(let j=0;j<spokes;j++){
   const a=j*2*Math.PI/spokes
   const spoke=(t,shift=0)=>{
    const angle=a+s*((ev?.19:.048)*t+shift),r=(.206+.774*t)*lip
    return [s*(x+.012-.026*Math.sin(Math.PI*t)),R+r*Math.cos(angle),z+r*Math.sin(angle)]}
   trim(alloy,t=>spoke(t),square?.054:ev?.042:.029,6)
   if(!square&&!ev&&spokes<=7)trim(alloy,t=>spoke(t,-t*.19),.018,6)
   if(ev)trim(alloy,t=>spoke(t,-.125*t),.022,6)
  }
  for(let j=0;j<5;j++){
   const a=j*2*Math.PI/5
   cylX(chrome,s*(x+.028),R+Math.sin(a)*lip*.21,z+Math.cos(a)*lip*.21,.0085,.014,6)
  }
 }

 // Refined interior visible through tinted physical glass: dashboard, binnacle, screen, rearview mirror, seats & wheel.
 const windowGlass=phys(0x0f202c,.18,.045,1,.025)
 windowGlass.transparent=true;windowGlass.opacity=.72;windowGlass.depthWrite=true
 const leather=mat(0x241f23,.03,.68),fabric=mat(0x16191e,.02,.88)
 box(fabric,0,H-.102,(F+B)/2,1.808*w,.219,F-B,.058)
 patch(fabric,2,18,(u,t)=>{const z=mix(B,F,t);return [(2*u-1)*cross(z,belt(z))*.95,belt(z)-.022,z]},[0,1,0])
 box(black,0,H+.028,F-.238,1.66*w,.112,.44,.038)
 // Driver gauge cluster binnacle & rearview mirror
 box(black,w*.43,H+.082,F-.29,.27,.082,.14,.025)
 box(black,0,h-.088,A-.06,.19,.052,.034,.01)
 // Infotainment center display & center console
 box(dark,0,H+.078,F-.42,.31,.165,.024,.012,-.18)
 box(blue,0,H+.078,F-.431,.28,.138,.006,.003,-.18)
 box(leather,0,H-.03,(F+B)*.52,.26,.16,(F-B)*.56,.03)
 for(const s of [-1,1])for(const row of [0,1]){
  if((mini||van)&&row)continue
  const z=row?mix(B,F,.306):mix(B,F,.586)
  const y=H+(h-H)*.26
  box(leather,s*w*.429,y,z,.432,(h-H)*.66,.145,.062,-.116)
  box(leather,s*w*.429,H+(h-H)*(row?.511:.59),z-.06,.212,Math.min(.175,(h-H)*.208),.134,.058)
 }
 put(new T.TorusGeometry(.158,.017,8,30),black,w*.43,H+.11,F-.44,-.58)

 // Roof, windshield, rear window, and FLUSH sculpted A/B/C pillars (zero protruding horn tubes!).
 const crown=ev?glass:g==='mini'||spec==='taxi'?chrome:paint
 const roofCrown=square?.021:Math.min(.074,.052*(A-C+.25))
 const cap=(u,t)=>{
  const lip=(1-u*u)*(square?.018:.076)
  return [w*u*(roofWidth+.016*Math.sin(t*Math.PI)),h-(square?.022:.062)*u*u-roofCrown*Math.pow(2*t-1,2),mix(C-lip,A+lip,t)]
 }
 const cabin=(s,t,q)=>{
  const rear=mix(B,C,q),front=mix(F,A,q)
  const z=mix(rear,front,t),ground=mix(B,F,t)
  const rim=cap(s,t)
  const x=mix(cross(ground,belt(ground))-.022,rim[0]*s,q)+Math.sin(q*Math.PI)*(square?.014:.036)
  return [s*x,mix(belt(ground)+.01,rim[1],q)+Math.sin(q*Math.PI)*(square?.016:.048),z]
 }
 const pane=(side,u,q)=>{
  const t=side===1?1:0,z=side===1?F:B
  const xy=cabin(1,t,q),lip=(1-u*u)*(square?.018:.076)
  if(side<0){
   const back=liftgate?mix(B,endZ(-1,u),.875):B-lip*.69
   const foot=deck(u,back)
   const edge=cap(u,0),curve=Math.sin(Math.PI*q)
   return [mix(foot[0],edge[0],q)+u*curve*(square?.012:.026),mix(foot[1],edge[1],q)+curve*(square?.010:.032),mix(back,edge[2],q)-curve*(1-u*u)*.016]
  }
  return [xy[0]*u,xy[1]+(1-u*u)*mix(.045,square?.022:.062,q)+.011*Math.sin(q*Math.PI),xy[2]+side*lip*(1+.26*Math.sin(q*Math.PI))]
 }

 // Roof surface
 patch(crown,24,18,(u,t)=>cap(2*u-1,t),[0,1,0])

 // Front windshield & Rear glass + flush A/C pillars
 for(let side of [-1,1]){
  const gMat=van&&side<0?paint:windowGlass
  patch(gMat,28,16,(u,t)=>pane(side,2*u-1,t),[0,0,side])
  // Slim flush cowl/header rubber seal
  trim(seal,t=>pane(side,2*t-1,side<0?.008:.02),.016,20)
  trim(seal,t=>pane(side,2*t-1,.99),.013,20)
  // Flush painted pillar strips along side edges of front/rear glass (replaces bulging tubes!)
  for(const s of [-1,1]){
   const pW=side<0?.056:.068
   patch(paint,4,14,(u,q)=>{
    const p=pane(side,s*(1-pW+pW*u),q)
    const edge=cabin(s,side===1?1:0,q)
    if(u>.7){const blend=(u-.7)/.3;p[0]=mix(p[0],edge[0],blend);p[1]=mix(p[1],edge[1],blend);p[2]=mix(p[2],edge[2],blend)}
    p[0]+=s*.004*Math.sin(u*Math.PI);p[2]+=side*.003*Math.sin(u*Math.PI)
    return p
   },[s,0,side])
   if(side<0){
    // Smooth C-pillar quarter panel bridging side cabin to rear deck/glass
    patch(paint,4,14,(u,q)=>{
     const a=cabin(s,.038,q),b=pane(side,s*(1-pW),q)
     return [mix(a[0],b[0],u)+s*.005,mix(a[1],b[1],u),mix(a[2],b[2],u)-.003]
    },[s,0,-1])
   }
   trim(seal,t=>pane(side,s*(1-pW-.008),t),.012,14)
  }
 }
 // Windshield wipers parked cleanly at the base of front glass
 for(let side of [-1,1])trim(black,t=>pane(1,side*.41-.33+t*.61,.052+t*.024),.014,10)

 // Side windows, flush roof rails, B-pillars, C-pillars & door shut lines
 for(const s of [-1,1]){
  const quarter=van?.64:truck?.064:boxy?.085:mpv?.073:mini?.096:suv?.135:.123
  const mid=mini?.33:truck?.465:van?.643:mpv?.574:.529
  const left=q=>quarter+(high?.022:.048)*q
  const right=q=>.982-q*.014
  patch(windowGlass,28,12,(u,q)=>cabin(s,u,q),[s,0,0])
  // Flush rear quarter panel
  patch(paint,6,12,(u,q)=>{let p=cabin(s,u*left(q),q);p[0]+=s*.008;return p},[s,0,0])
  // Flush painted roof rail bridging side glass top to roof edge (zero sticking-up pipe!)
  patch(paint,18,2,(t,q)=>{
   const a=cabin(s,t,.94),b=cap(s*(1-.04*(1-q)),t)
   return [mix(a[0],b[0],q)+s*.005*Math.sin(q*Math.PI),mix(a[1],b[1],q)+.004*Math.sin(q*Math.PI),mix(a[2],b[2],q)]
  },[s,1,0])
  trim(ev?seal:chrome,t=>cabin(s,t,.018),.015,28)
  trim(ev?black:chrome,t=>cabin(s,mix(left(1),.97,t),.945),.011,24)
  trim(black,t=>cabin(s,left(t),t),.014,14)
  trim(black,t=>cabin(s,right(t),t),.018,14)
  for(let post of (suv||boxy||mpv?[mid,.253]:[mid])){
   if(post<quarter)continue
   patch(black,3,14,(u,q)=>{let p=cabin(s,post+(.5-u)*.092/mix(F-B,A-C,q),q);p[0]+=s*.006;return p},[s,0,0])
  }
  if(suv||mpv||g==='rover'){
   trim(g==='li'||g==='m9'?chrome:black,t=>{let p=cap(.85*s,.09+.82*t);p[1]+=.024;return p},.028,24)
  }
  // Door shut lines
  const divider=mix(B,F,mid)
  const start=F-.079,back=van?B+.24:Math.max(B+.23,v.axles[1]-.033)
  const doors=mini?[start,back]:[start,divider,back]
  for(const z of doors){
   const depth=belt(z)-sill(z)
   if(depth<.049)continue
   trim(line,t=>{let a=z-.03*Math.sin(t*Math.PI);return wall(s,a,mix(belt(a),sill(a)+.024,t),.002)},.006,24)
  }
  // Sculpted flush/recessed door handles
  for(const z of (mini?[back+.2]:[divider+.175,back+.209])){
   const y=belt(z)-.116
   box(black,s*(cross(z,y)+.004),y,z,.022,.038,.172,.011)
   box(ev?paint:chrome,s*(cross(z,y)+.014),y+.002,z,.018,.024,.156,.009)
  }
  // Aerodynamic side mirrors with two-tone cap, LED turn indicator & mirror glass
  const mz=F-.195,my=belt(mz)+.102
  rod(black,[s*w*.93,my-.085,mz+.04],[s*(w+.072),my-.018,mz],.036)
  box(black,s*(w+.074),my-.006,mz,.225,.082,.152,.038)
  box(paint,s*(w+.072),my+.024,mz+.010,.228,.072,.148,.034)
  box(led,s*(w+.085),my+.004,mz+.076,.14,.012,.012,.004)
  box(mirrorGlass,s*(w+.073),my+.006,mz-.074,.175,.070,.014,.006)
  if(van){
   box(paint,s*(w-.057),1.65,-.55,.031,.632,2.22,.015)
   if(spec==='ambulance'){
    box(blue,s*(w-.03),1.66,-.67,.026,.118,.49)
    box(blue,s*(w-.03),1.66,-.67,.026,.49,.118)}
  }
  if(spec==='ambulance'||spec==='rescue'){
   patch(spec==='ambulance'?red:gold,100,3,(u,v)=>{const z=mix(end(-1),end(1),u);return wall(s,z,H-.212+.096*v,.006)},[s,0,0])
  }
 }

 // Roof shark-fin antenna (modern passenger cars) & subtle ducktail spoiler on fastbacks
 if(!van&&!boxy&&!mini&&spec!=='taxi'){
  const ant=cap(0,.14)
  box(black,0,ant[1]+.026,ant[2],.024,.054,.125,.01,-.22)
 }
 if(k==='fast'||g==='su7'||g==='bmw'){
  patch(dark,24,4,(u,t)=>{
   const p=deck(mix(-.74,.74,u),mix(B+.04,B-.045,t))
   p[1]+=.024*t*(1-.3*sq(2*u-1))
   return p
  },[0,1,0])
 }

 if(truck){
  const bed=(u,t,offset)=>{
   const p=deck(u,mix(B-.04,endZ(-1,u)+.048,t))
   p[1]+=offset
   return p
  }
  patch(black,32,24,(u,t)=>bed(1.78*u-.89,t,.006),[0,1,0])
  for(let i=-6;i<=6;i++)trim(dark,t=>bed(i*.125,t,.013),.012,18)
  for(let s of [-1,1])trim(black,t=>bed(s*.89,t,.012),.022,28)
  trim(black,t=>bed(t*1.78-.89,1,.012),.015,28)
 }

 // Front and rear fascias wrapping smoothly around corners.
 const face=(side,u,t,off=0)=>{
  const z=endZ(side,u),z0=end(side)
  const y=mix(base,deck(u,z)[1],t)
  const x=u*mix(cross(z0,y),cross(z,belt(z)),t**9)
  const contour=side===1?.031*Math.sin(t*Math.PI*2)+.049*(1-sm(t*6)):
   .039*(1-sm(t*7))+.014*sm((t-.26)/.16)*(1-sm((t-.57)/.17))-.009*Math.sin(t*Math.PI)
  return [x,y,z+side*(off-(1-bumpU(u))*contour)]
 }
 const ribbon=(m,side,u0,u1,low,high,off=.008,n=20)=>{
  patch(m,n,4,(t,q)=>face(side,mix(u0,u1,t),mix(low(t),high(t),q),off),[0,0,side])
 }
 for(const side of [-1,1]){
  patch(paint,48,22,(u,t)=>face(side,2*u-1,t),[0,0,side])
  // Lower bumper lip / chin splitter
  ribbon(black,side,-1,1,t=>0,t=>high?.098:.076,.012)
  trim(dark,t=>face(side,t*1.93-.965,high?.098:.078,.016),.016,28)
 }
 if(!high){
  // Subtle front aero splitter lip on sedans & fastbacks
  patch(dark,24,2,(u,t)=>{const p=face(1,2*u-1,.018,.012+.032*t);return p},[0,1,0])
 }

 const round=['mini','g','tank','jeep'].includes(g)
 const split=['li','seagull','m9','wuling'].includes(g)
 const wide=['li','han','m9','qin','seagull'].includes(g)
 const fin=['su7','tesla','camry','toyota','honda','nissan'].includes(g)
 const beamY=split?.56:truck?.648:round?.695:ev?.756:.713
 if(wide)ribbon(led,1,-.89,.89,t=>.824-.044*sq(t*2-1),t=>.848-.044*sq(t*2-1),.018)
 const bar=ev||g==='qin'||g==='m9'||g==='audi'||g==='pao'||g==='rover'
 const lamp=mat(0x520810,.35,.15,0x220004)
 const lensBar=mat(0xf52820,.24,.12,0xba0701)
 if(bar){
  ribbon(lamp,-1,-.91,.91,t=>.718,t=>.792,.005)
  ribbon(lensBar,-1,-.89,.89,t=>.748,t=>.774,.009)
  ribbon(lens,-1,-.91,.91,t=>.722,t=>.788,.012)
 }
 const hatchHalf=van?.872:truck?.711:liftgate?.762:.701
 const hatchFloor=truck?.224:liftgate?.26:.33
 for(const side of [-1,1]){
  trim(line,t=>face(-1,side*(hatchHalf-.046*(1-sm(t*6))),mix(hatchFloor,.985,t),.003),.006,30)
  trim(line,t=>face(-1,t*side*(hatchHalf-.046),hatchFloor-.014*(1-t*t),.004),.007)
 }
 if(van)trim(line,t=>face(-1,0,.27+.73*t,.004),.008)
 // Rear diffuser with vertical aero strakes
 ribbon(dark,-1,-.94,.94,t=>.035,t=>.162+.035*sq(2*t-1),.006,52)
 trim(line,t=>face(-1,1.88*t-.94,.198+.039*sq(2*t-1),.005),.009,55)
 if(!van&&!boxy){
  for(const u of [-.34,-.17,0,.17,.34])trim(black,t=>face(-1,u,mix(.045,.155,t),.013),.012,6)
 }
 if(!spare&&!van){
  trim(chrome,t=>face(-1,.41*(t-.5),.628+.005*Math.sin(Math.PI*t),.009),.009)
 }

 // Multi-element headlights, air curtains, taillights & real 3D exhaust tips
 for(let s of [-1,1]){
  if(round){
   const [x,y,z]=face(1,s*.716,beamY)
   disc(black,x,y,z-.008,.154,.042);ring(chrome,x,y,z+.012,.142,.008);ring(led,x,y,z+.015,.112,.010);disc(dark,x,y,z+.010,.068);disc(led,x,y,z+.014,.04,.010);disc(lens,x,y,z+.020,.136,.008)
  }else{
   const size=truck||van?.245:split?.142:fin?.118:.145
   let start=s*(split?.598:truck?.606:g==='bmw'?.448:fin?.476:.456)
   const lo=t=>beamY-size*.58+(fin?.096:.024)*t*t+.022*Math.pow(t,5)
   const hi=t=>Math.min(.932,lo(t)+size*(.70+.30*Math.sin(t*Math.PI))+.02)
   // Inner dark bucket + chrome reflector bezel + projector pods + LED DRL + outer lens
   ribbon(black,1,start,s*.955,lo,hi,.006)
   ribbon(dark,1,start+s*.012,s*.945,t=>lo(t)+.012,t=>hi(t)-.010,.009)
   for(let j of [.62,.79]){
    const p=face(1,s*j,mix(lo(.5),hi(.5),.45),.012)
    disc(chrome,...p,.036,.010)
    disc(led,p[0],p[1],p[2]+.005,.023,.007)
    ring(led,p[0],p[1],p[2]+.006,.031,.0032)
   }
   trim(led,t=>face(1,mix(start,s*.948,t),hi(t)-.022,.014),truck?.018:.012,23)
   if(fin||g==='vw'||truck)trim(led,t=>face(1,mix(start,s*.942,t),lo(t)+.014,.014),.009)
   if(truck||split)trim(led,t=>face(1,s*.868,mix(lo(.78),hi(.78),t),.015),.014)
   if(g==='su7'||g==='audi'||g==='bmw')trim(amber,t=>face(1,mix(start+s*.02,s*.92,t),lo(t)+.012,.014),.007)
   ribbon(lens,1,start,s*.955,lo,hi,.018)
  }
  // Recessed side air curtains & fog accent
  if(!square||truck){
   ribbon(black,1,s*.53,s*.912,t=>.159+.022*t,t=>.306+.038*t-.05*Math.pow(t,7),.012)
   trim(dark,t=>face(1,s*(.576+.29*t),.213+.02*t,.020),.014)
   if(!ev)trim(chrome,t=>face(1,s*(.628+.155*t),.265+.02*t,.022),.015)
  }
  // Taillight sculpted clusters
  if(boxy||truck||van){
   ribbon(lamp,-1,s*.736,s*.935,t=>.37+.04*sq(2*t-1),t=>.844-.04*sq(2*t-1),.007)
   ribbon(red,-1,s*.76,s*.91,t=>.407,t=>.798,.011)
   for(const h of [.464,.673,.727])trim(lensBar,t=>face(-1,s*(.77+.126*t),h,.014),.019)
   trim(led,t=>face(-1,s*(.771+.124*t),.564,.016),.016)
   ribbon(lens,-1,s*.736,s*.935,t=>.37+.04*sq(2*t-1),t=>.844-.04*sq(2*t-1),.018)
  }else{
   const lower=t=>.639+.045*t+.029*Math.pow(1-t,3)
   const upper=t=>.755+.074*t+.02*Math.sin(Math.PI*t)
   ribbon(lamp,-1,s*.364,s*.974,lower,upper,.006)
   ribbon(red,-1,s*.391,s*.95,t=>lower(t)+.016,t=>upper(t)-.013,.010)
   trim(lensBar,t=>face(-1,s*(.401+.53*t),upper(t)-.035,.014),.017)
   trim(led,t=>face(-1,s*(.495+.26*t),.698+.018*t,.014),.010)
   ribbon(lens,-1,s*.364,s*.974,lower,upper,.017)
  }
  trim(red,t=>face(-1,s*(.693+.176*t),.237+.012*t,.009),.018)
  if(!ev&&!mini&&!van){
   // Real recessed 3D chrome exhaust tips with dark inner bore
   ribbon(dark,-1,s*.512,s*.772,t=>.05+.016*sq(t*2-1),t=>.146-.012*sq(t*2-1),.010)
   const exP=face(-1,s*.64,.095,.012)
   cylZ(chrome,exP[0],exP[1],exP[2]-.015,.042,.042,.055,20)
   cylZ(black,exP[0],exP[1],exP[2]-.022,.033,.033,.052,20)
   if(k==='fast'||g==='bmw'||g==='audi'){
    const exP2=face(-1,s*.54,.095,.012)
    cylZ(chrome,exP2[0],exP2[1],exP2[2]-.015,.036,.036,.055,20)
    cylZ(black,exP2[0],exP2[1],exP2[2]-.022,.028,.028,.052,20)
   }
  }
 }

 // Flush-mounted front grilles & brand emblems (no floating protruding blocks!)
 if(g==='bmw'){
  for(const s of [-1,1]){
   const height=suv?.34:.27
   const edge=t=>Math.pow(Math.abs(t*2-1),5)*.046
   ribbon(chrome,1,s*.012,s*.444,t=>.688-height*.60+edge(t),t=>.688+height*.38-edge(t),.014)
   ribbon(black,1,s*.028,s*.426,t=>.704-height*.60+edge(t),t=>.674+height*.38-edge(t),.018)
   for(let i=0;i<8;i++)trim(chrome,t=>face(1,s*(.064+.046*i),.688+height*(t*.78-.50),.022),.0065,9)
  }
  disc(blue,...face(1,0,.884,.011),.031,.010)
  ring(chrome,...face(1,0,.884,.016),.031,.004)
 }else if(g==='jeep'){
  for(let i=-3;i<=3;i++){const p=face(1,.118*i,.61,.008);box(black,...p,.074,.31,.036,.024)}
 }else if(!ev){
  const tall=truck||van||g==='alphard'||g==='audi'||g==='pao'||g==='qin'
  const grW=(tall?.565:g==='benz'?.525:.468)
  const low=g==='alphard'?.135:tall?.23:g==='vw'?.611:g==='camry'?.275:.476
  const high=g==='vw'?.803:g==='qin'?.786:.832
  const outer=t=>Math.pow(Math.abs(t*2-1),6)*(tall?.12:.06)
  ribbon(chrome,1,-grW,grW,t=>low+outer(t),t=>high-outer(t),.012)
  ribbon(seal,1,-grW+.018,grW-.018,t=>low+.016+outer(t),t=>high-.016-outer(t),.016)
  const vert=['geely','buick','alphard','pao'].includes(g)
  if(vert){
   for(let j=-9;j<=9;j++)trim(chrome,t=>face(1,grW*j*.095,mix(low+.042,high-.036,t),.022),.010,16)
  }else{
   for(let j=1;j<=(tall?6:3);j++){
    const y=mix(low,high,j/(tall?7:4)),width=grW*(j===1?.80:.90)
    trim(g==='vw'||g==='g'||g==='ford'||g==='tank'?chrome:dark,t=>face(1,width*(2*t-1),y,.022),.013,36)}
  }
  const mid=(high+low)*.5,Z=face(1,0,mid,.034)[2],Y=face(1,0,mid)[1]
  if(g==='benz'||g==='g'){ring(chrome,0,Y,Z,.098,.010);for(let i=0;i<3;i++)rod(chrome,[0,Y,Z],[.092*Math.sin(i*2.094),Y+.092*Math.cos(i*2.094),Z],.012)}
  else if(g==='audi'){for(let j=0;j<4;j++)ring(chrome,(j-1.5)*.066,Y,Z,.042,.0065)}
  else if(g==='vw'){ring(chrome,0,Y,Z,.060,.0075);for(let s of [-1,1])rod(chrome,[0,Y-.029,Z],[s*.038,Y+.039,Z],.0085)}
  else if(g==='ford'||g==='haval'){box(chrome,0,Y,Z,.205,.068,.014,.01)}
  else ring(chrome,0,Y,Z,.070,.0075,.65)
 }
 if(!truck&&g!=='alphard'&&g!=='qin'&&g!=='audi'){
  ribbon(black,1,-.505,.505,t=>.142,t=>.324-.105*Math.pow(Math.abs(2*t-1),4),.012)
  for(let i=0;i<2;i++)trim(dark,t=>face(1,.82*(t-.5),.178+.048*i,.018),.010,24)
 }
 if(spare){
  const y=H+.004
  disc(rubber,0,y,-L-.083,.338,.18)
  ring(black,0,y,-L-.165,.293,.035)
  disc(g==='g'?paint:hub,0,y,-L-.177,.244,.025)
  ring(chrome,0,y,-L-.19,.231,.009)
  if(g!=='g'){
   disc(black,0,y,-L-.191,.213,.009)
   for(let j=0;j<6;j++)rod(alloy,[0,y,-L-.2],[.207*Math.sin(j*Math.PI/3),y+.207*Math.cos(j*Math.PI/3),-L-.2],.042)
   disc(hub,0,y,-L-.211,.065,.026)
  }
 }
 // Clean license plates with metallic border
 for(let side of [-1,1]){
  const y=side===1?.331:spare?.314:.471
  const [,Y,Z]=face(side,0,y,side===1?.026:.008)
  box(chrome,0,Y,Z,.412,.124,.014,.005)
  box(ev?mat(0x1f9c60,.1,.35):blue,0,Y,Z+side*.008,.388,.102,.006,.003)
  box(led,0,Y,Z+side*.011,.31,.014,.002,0)
 }
 if(spec==='taxi'){box(gold,0,h+.062,.02,.391,.151,.199,.037);box(black,0,h+.081,.125,.253,.059,.01)}
 if(spec==='ambulance'||spec==='rescue'){box(black,0,h+.019,A-.212,1.12,.062,.24)
  for(let s of [-1,1])box(spec==='ambulance'?blue:gold,.284*s,h+.092,A-.212,.533,.102,.202,.041)}
 for(const [m,gs] of batches){const mesh=new T.Mesh(mergeGeometries(gs),m);mesh.name=m===paint?'body':m===led?'leds':m===alloy?'rim':'';group.add(mesh);gs.forEach(q=>q.dispose())}
 return group
}
