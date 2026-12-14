import * as T from 'three'
let data=typeof window!=='undefined'?window.__GT_DATA__:null,loading=null,waiters=[]
export const hasGT=()=>!!data
export function loadGT(cb){
 if(cb)waiters.push(cb)
 if(data){while(waiters.length)waiters.shift()();return Promise.resolve(data)}
 if(!loading)loading=fetch('gt.json').then(r=>r.json()).then(d=>{data=d;while(waiters.length)waiters.shift()();return d}).catch(()=>{loading=null})
 return loading
}
const bytes=str=>{const bin=atob(str),res=new Uint8Array(bin.length);for(let i=0;i<res.length;i++)res[i]=bin.charCodeAt(i);return res.buffer}
const materials={
 body:[0xffae06,.42,.216],tire:[0x171818,.02,.78],glass:[0x101f28,.72,.112],
 chrome:[0xbac6ca,.94,.15],lights:[0xc6e7ff,.65,.16,0xa3dbff],lights_red:[0xb10502,.4,.2,0x500000],
 leds:[0xf2ffff,.26,.15,0xedffff],rim:[0xa2a9b1,.94,.22],wheel:[0x353638,.72,.28],centre:[0xf4a300,.35,.23],brake:[0x707471,.8,.34],brakes:[0xcf1005,.28,.29],metal:[0x84888d,.75,.29],yellow_trim:[0xffce00,.5,.22],nuts:[0x81868a,.9,.24]
}
export function gt(v){
 let type=v.body
 let group=new T.Group()
 if(!data){loadGT();return group}
 for(let [name,n,vertex,index] of data){
 const key=name.split('_')[0]==='rim'?'rim':name
 if(type&&!['wheel','tire','centre','nuts','rim','brake'].includes(key))continue
 const raw=bytes(vertex),p=new Float32Array(new Int16Array(raw,0,n*3)),norm=new Int8Array(raw,n*6,n*3)
 for(let i=0;i<p.length;i+=3){
 p[i]/=10000;p[i+1]/=10000;p[i+2]/=10000
 if(type){
 let sign=Math.sign(p[i]),front=p[i+2]>0
 p[i]=sign*.91*v.width+(p[i]-sign*(front?.835:.823))*v.radius/.36
 p[i+1]*=v.radius/.36
 p[i+2]=(p[i+2]-(front?1.155:-1.495))*v.radius/.36+v.axles[front?0:1]
 }}
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.BufferAttribute(p,3));g.setAttribute('normal',new T.BufferAttribute(norm,3,true))
 g.setIndex(new T.BufferAttribute(new (n>65535?Uint32Array:Uint16Array)(bytes(index)),1))
 const [color,metalness,roughness,emissive=0]=materials[key]||[0x14171a,.27,.43]
 const m=new T.MeshPhysicalMaterial({color,metalness,roughness,emissive,envMapIntensity:1.35})
 if(name==='body'){m.metalness=.62;m.roughness=.19;m.clearcoat=1;m.clearcoatRoughness=.045;m.envMapIntensity=1.55;m.color.set(v.color)}
 if(key==='rim'){m.metalness=.88;m.roughness=.16;m.clearcoat=.65;m.clearcoatRoughness=.08;m.color.set([0xbec3cf,0x393d41,0xa98b58,0xe2e5ec][v.kit])}
 if(key==='chrome'){m.metalness=.95;m.roughness=.11;m.clearcoat=.4;m.envMapIntensity=1.5}
 if(key==='tire'){m.color.set(0x16181c);m.metalness=.02;m.roughness=.86;m.envMapIntensity=.7}
 if(key==='brake'){m.metalness=.88;m.roughness=.26}
 if(name==='glass'){
 // Separate the headlamp covers so the reflector and LEDs stay visible.
 m.clearcoat=1;m.clearcoatRoughness=.04;m.roughness=.06;m.metalness=.12;m.envMapIntensity=1.8
 const ids=g.index.array,body=[],lens=[]
 for(let k=0;k<ids.length;k+=3){
 let i=ids[k]*3
 ;(p[i+2]>1.28&&p[i+1]<.86?lens:body).push(ids[k],ids[k+1],ids[k+2])
 }
 const cover=g.clone();cover.setIndex(lens);g.setIndex(body)
 group.add(new T.Mesh(cover,new T.MeshPhysicalMaterial({color:0x8aa8c4,roughness:.06,metalness:.1,clearcoat:1,clearcoatRoughness:.04,transparent:true,opacity:.26,depthWrite:false,envMapIntensity:1.8})))
 }
 const mesh=new T.Mesh(g,m);mesh.name=name;group.add(mesh)
 }
 return group
}
