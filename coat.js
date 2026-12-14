import * as T from 'three'
// A shared 3D field keeps fluid stuck to the same panel as the viewer moves.
const X=40,Y=44,Z=94,field=new Uint8Array(X*Y*Z*4),volume=new T.Data3DTexture(field,X,Y,Z)
volume.minFilter=volume.magFilter=T.LinearFilter
const layers=new Uint8Array(field.length),detail=new T.Data3DTexture(layers,X,Y,Z)
detail.minFilter=detail.magFilter=T.LinearFilter
export function seed(spots){
 for(const s of spots){
 const {x,y,z}=s.p,xx=x*14+19.5,yy=y*14+1.5,zz=z*14+46.5
 let indices=[],weights=[]
 for(let a=Math.max(0,Math.ceil(xx-3));a<=Math.min(X-1,xx+3);a++)
 for(let b=Math.max(0,Math.ceil(yy-3));b<=Math.min(Y-1,yy+3);b++)
 for(let c=Math.max(0,Math.ceil(zz-3));c<=Math.min(Z-1,zz+3);c++){
 const d=(a-xx)**2+(b-yy)**2+(c-zz)**2
 if(d<5.76){indices.push(4*(a+X*(b+Y*c)));weights.push(Math.round(255*(1-d/5.76)))}
 }
 s.ids=new Uint32Array(indices);s.weights=new Uint8Array(weights)
 }
}
let hasFoam=false,layersDirty=true
export function update(spots,won,compare=false){
 hasFoam=false;let hasLayer=false
 field.fill(0)
 if(layersDirty)layers.fill(0)
 for(let s of spots){
 const {ids,weights}=s,wet=compare?0:s.wet,foam=compare||won?0:s.foam,amount=compare?1:won?0:s.left/s.mass,kind=s.kind*120
 const crust=compare?s.initial:s.crust
 if(!wet&&!foam&&!amount&&!crust)continue
 if(foam>.001)hasFoam=true
 if(foam>.001||(!won||compare)&&crust>.001)hasLayer=true
 for(let i=0;i<ids.length;i++){
 const idx=ids[i],f=weights[i],dust=f*amount
 if(dust>field[idx]){field[idx]=dust;field[idx+1]=kind}
 if(f*foam>field[idx+2]){
 field[idx+2]=f*foam
 layers[idx]=(s.hue||0)*40
 layers[idx+1]=Math.min(255,(s.react||0)*255)
 }
 if(!won||compare)layers[idx+3]=Math.max(layers[idx+3],crust*f)
 if(f*wet>field[idx+3])field[idx+3]=f*wet
 }}
 volume.needsUpdate=true
 if(hasLayer||layersDirty){detail.needsUpdate=true;layersDirty=hasLayer}
}
export function coating(renderer,scene,camera){
 const rt=new T.WebGLRenderTarget(1,1,{depthTexture:new T.DepthTexture(1,1),type:T.UnsignedByteType})
 const quad=new T.Scene(),ortho=new T.OrthographicCamera(-1,1,1,-1,0,2)
 const uniforms={hasFoam:{value:false},layersMap:{value:detail},mystery:{value:0},base:{value:rt.texture},depthMap:{value:rt.depthTexture},fluid:{value:volume},proj:{value:camera.projectionMatrixInverse},world:{value:camera.matrixWorld},time:{value:0},variant:{value:0},tint:{value:new T.Color()}}
 quad.add(new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({uniforms,
 vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',
 fragmentShader:`
 varying vec2 v;uniform sampler2D base,depthMap;uniform highp sampler3D fluid,layersMap;uniform float mystery;uniform bool hasFoam;
 uniform vec3 tint;uniform mat4 proj,world;uniform float time,variant;
 float hash(vec2 p){vec3 a=fract(vec3(p.xyx)*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
 float noise(vec2 p){vec2 i=floor(p),f=smoothstep(0.,1.,fract(p));return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
 float fb(vec2 p){return noise(p)*.46+noise(p*2.13)*.26+noise(p*5.27)*.17+noise(p*12.13)*.11;}
 vec4 sampleAt(vec3 p){return texture(fluid,(p*14.+vec3(20.,2.,47.))/vec3(40.,44.,94.));}
 void main(){
 float d=texture2D(depthMap,v).x;
 if(d>=1.)discard;
 vec4 view=proj*vec4(v*2.-1.,d*2.-1.,1.);
 vec3 p=(world*(view/view.w)).xyz;
 vec3 c=texture2D(base,v).rgb;
 vec2 uv=vec2(p.z-.83*p.x,p.y+.74*p.x+.39*p.z);
 vec2 alt=vec2(p.z+p.x*.9,p.y-.5*p.x-.33*p.z);
 uv+=.043*vec2(noise(alt*5.3),noise(alt*3.7));
 vec2 wall=vec2(p.z-.83*p.x,p.y);
 vec4 state=sampleAt(p);
 vec4 extra=texture(layersMap,(p*14.+vec3(20.,2.,47.))/vec3(40.,44.,94.));
 vec3 N=normalize(cross(dFdx(p),dFdy(p)));
 float up=abs(N.y);
 // A clean, rinsed pixel needs neither the mud noise nor the foam pass.
 float dust=state.r,wet=state.a;
 float directional=clamp(dot(N,normalize(vec3(.25,.92,-.59))),-.55,1.);
 float light=dot(c,vec3(.24,.53,.23));
 float grain=0.,n=0.,streak=0.,blend=0.;
 if(dust>.008||state.b>.008||extra.a>.015){
 grain=noise(uv*290.);n=fb(uv*12.)*.65+fb(alt*17.)*.35;
 streak=fb(wall*vec2(53.,3.7));blend=fb(uv*2.3);
 }
 if(dust>.008||extra.a>.015){
 float film=smoothstep(.2,.8,dust)*(.55+.35*variant);
 float brown=smoothstep(.25,.48,abs(state.g-.0));
 float oily=brown*(1.-smoothstep(.57,.78,state.g));
 float insect=smoothstep(.62,.88,state.g);

 float m=n*.65+blend*.37+streak*.25+grain*.14+.315*dust;
 float cover=smoothstep(1.055,1.258,m+.132*(1.-smoothstep(.2,1.05,p.y))+.057*variant+.008)*smoothstep(.0,.6,dust);
 cover=mix(cover,cover*.53+smoothstep(.74,.86,grain*.54+n*.55)*.47,insect);
 float opa=min(1.,cover*.92+film*.24)*smoothstep(.01,.40,dust)*mix(1.,.70,smoothstep(.98,1.42,p.y));
 vec3 mudLight=tint*1.22+vec3(.07,.06,.04);
 vec3 mud=mix(mudLight,tint*.78,smoothstep(.28,.86,cover));
 mud=mix(mud,vec3(.036,.030,.022),oily);
 mud=mix(mud,vec3(.26,.20,.095),insect);
 float mudBump=clamp((dFdx(cover)-dFdy(cover))*3.2,-.28,.28);
 mud*=max(.24,(.98+grain*.46-.75*cover+.26*streak+mudBump))*(1.-.56*wet);
 c=mix(c,mud*(.68+light*.78),opa);
 // A cellular crust breaks along irregular edges. A thinner stain remains.
 if(extra.a>.03||(mystery>.5&&dust>.02)){
 vec2 block=uv*16.+vec2(n,blend)*1.4;
 vec2 loc=fract(block);float first=8.,second=9.;
 for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++){
 vec2 b=vec2(float(x),float(y));
 vec2 r=b+.12+.76*vec2(hash(floor(block)+b),hash(floor(block)+b+7.3))-loc;
 float dd=dot(r,r);second=min(second,max(first,dd));first=min(first,dd);
 }
 float ridge=smoothstep(.0,.055,second-first);
 float lump=extra.a*.87+.34*n+.2*blend+.052*grain+.045*ridge;
 float shell=smoothstep(.723,.814,lump)*smoothstep(.05,.32,extra.a);
 shell=max(shell,mystery*smoothstep(.04,.35,dust));
 float cavity=.74+.26*smoothstep(.05,.89,p.y);
 float crustBump=clamp((dFdx(lump)*.8-dFdy(lump))*4.2,-.34,.36);
 float relief=(.20+.54*n+.24*grain+.29*ridge+crustBump)*(.72+.62*directional)*cavity;
 relief*=.72+.26*streak+.34*blend+.21*min(light,1.);
 vec3 earth=tint*relief*(1.-.52*wet);
 earth+=vec3(.14,.12,.095)*wet*pow(ridge*grain,3.6);
 earth+=vec3(.018,.015,.011)*pow(grain,4.)*ridge;
 c=mix(c,earth,shell*.996);
 }}
 // Thin beads of water with a shadow, meniscus and moving highlights.
 c=mix(c,c*.91+vec3(.04,.075,.11)*max(0.,directional+.3),wet*.34*(1.-dust));
 vec2 cell=uv*68.;float rnd=hash(floor(cell));
 vec2 center=fract(cell)-.24-.53*vec2(rnd,hash(floor(cell)+52.));
 float rad=length(center);
 float bead=(1.-smoothstep(.09,.20,rad))*step(.62,rnd);
 vec2 microCell=uv*155.;float mrnd=hash(floor(microCell));
 float micro=(1.-smoothstep(.07,.16,length(fract(microCell)-.25-.5*vec2(mrnd,hash(floor(microCell)+19.)))))*step(.70,mrnd);
 float drop=pow(max(0.,1.-length(center-vec2(.04,.068))*13.),2.);
 c+=vec3(.64,.84,1.)*wet*(.60*drop*step(.52,rnd)+.24*micro);
 c*=1.-wet*(.11+.31*bead);
 c+=wet*bead*max(0.,center.y*5.+.14)*.88;
 if(hasFoam){
 // Thick foam breaks into streaks as it flows down.
 float wave=noise(vec2(wall.x*25.,p.y*3.+time*.61));
 float runoff=(1.-up)*wave*(.6+.4*noise(wall*vec2(96.,2.)));
 
 float sud=state.b;
 float drip=sampleAt(p+vec3(0.,.25*runoff,0.)).b*smoothstep(.46,.76,streak+.25*wave)*(1.-up);
 float thickness=max(sud,drip*.82);
 float f=smoothstep(.12,.52,thickness+n*.49-.29+grain*.07)*smoothstep(.01,.26,thickness);
 float bubble=1.-smoothstep(.01,.094,abs(rad-(.1+.24*rnd)));
 float iridescent=bubble*max(.0,center.y)*step(.38,rnd);
 float froth=.7+.16*grain-.24*bubble+.26*blend-.59*(1.-thickness)+.14*n;
 froth*=.88+.18*directional+.065*noise(wall*vec2(53.,12.));
 float lip=smoothstep(.24,.54,thickness)*(1.-smoothstep(.58,.84,thickness));
 froth+=clamp(dFdy(thickness)*1.7,-.25,.23)*lip;
 vec3 normal=normalize(cross(dFdx(p),dFdy(p)));
 float rim=.13*abs(normal.x)+.26*max(normal.y,0.)+.08*abs(normal.z);
 vec4 tintSrc=drip*.82>sud?texture(layersMap,((p+vec3(0.,.25*runoff,0.))*14.+vec3(20.,2.,47.))/vec3(40.,44.,94.)):extra;
 float hue=floor(tintSrc.r*6.375+.5);
 vec3 dye=vec3(.84,.915,1.);
 if(hue==1.)dye=vec3(.33,.72,1.);
 if(hue==2.)dye=vec3(.47,1.,.65);
 if(hue==3.)dye=vec3(1.,.405,.619);
 if(hue==4.)dye=vec3(.806,.46,1.);
 if(hue==5.)dye=.65+.35*cos(uv.y*7.+p.z*3.+vec3(.0,2.,4.));
 if(hue==6.)dye=vec3(.985,.88,.51);
 vec3 chemical=mix(vec3(.55,.195,.033),vec3(.51,.054,.81),step(.24,state.g));
 chemical=mix(chemical,vec3(.894,.493,.084),step(.676,state.g));
 dye=mix(dye,chemical,extra.g*smoothstep(.15,.88,dust)*(.45+.48*streak));
 float edgeLight=smoothstep(.13,.32,thickness)*(1.-smoothstep(.35,.7,thickness));
 vec3 foam=dye*froth*(.63+rim+.155*light)+vec3(.52,.65,.77)*iridescent+edgeLight*.057;
 c*=1.-edgeLight*.3;
 foam+=vec3(.09)*smoothstep(.7,.91,grain);
 c=mix(c,foam,f);
 }
 gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
 }`})))
 let prev=''
 const mudColors={'沙滩细砂':0xd1ab71,'雨后浮泥':0x926444,'林间尘土':0x736243,'轮拱油泥':0x79563b,'公路虫渍':0xa58359,'树下久停':0x755238,'越野归来':0x804220,'长途穿越':0x936948,'泥地挑战':0x684228}
 return (job,now,scenario,mystery=false)=>{
 uniforms.hasFoam.value=hasFoam
 uniforms.mystery.value=mystery?1:0
 uniforms.tint.value.set(mudColors[scenario])
 const {width:w,height:h}=renderer.domElement,key=[scene.children.at(-1).id,scene.children.at(-1).userData.version,w,h,...camera.position,job,scene.environment.version].join(',')
 if(prev!==key){rt.setSize(w,h);renderer.setRenderTarget(rt);renderer.render(scene,camera);renderer.setRenderTarget(null);prev=key}
 uniforms.time.value=now/1000;uniforms.variant.value=job*.5;renderer.render(quad,ortho)
 }
}
