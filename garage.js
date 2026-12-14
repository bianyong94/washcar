import * as T from 'three'
// Ray/project the reference bay onto four vertical walls and a horizontal wet slab.
// The viewer can be outside the near wall; intersect the far wall only.
export function garage(renderer,photo,scene,camera){
 const world=new T.Scene(),ortho=new T.OrthographicCamera(-1,1,1,-1,0,2)
 const map=new T.Texture(photo);map.minFilter=T.LinearFilter;map.generateMipmaps=false
 const mirror=new T.WebGLRenderTarget(1,1)
 const eye=new T.PerspectiveCamera()
 const uniforms={landscape:{value:map},site:{value:0},walls:{value:map},refl:{value:mirror.texture},world:{value:camera.matrixWorld},proj:{value:camera.projectionMatrixInverse},axle:{value:new T.Vector2()},extent:{value:new T.Vector2()},size:{value:1},base:{value:0}}
 const mat=new T.ShaderMaterial({uniforms,vertexShader:'varying vec2 v; void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:`
 varying vec2 v;uniform mat4 world,proj;uniform sampler2D walls,refl,landscape;uniform float site;uniform vec2 axle,extent;uniform float size,base;
 float hash(vec2 p){vec3 a=fract(vec3(p.xyx)*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
 float noise(vec2 p){vec2 i=floor(p),f=smoothstep(0.,1.,fract(p));return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
 vec2 fold(vec2 p){return abs(fract(p)*2.-1.);}
 vec3 wall(vec3 p,bool side){
 float u=(side?p.z:p.x)/12.+.5;
 float h=clamp(p.y/5.6,0.,1.);
 vec2 uv=vec2(.071+.858*u,.403+h*.59);
 uv.x=.204+.592*u;
 vec3 col=texture2D(walls,uv).rgb;
 float lum=dot(col,vec3(.3,.59,.11));
 col=mix(col,vec3(lum*1.48+.16)*vec3(.92,.97,1.02),.68);
 if(side)col*=vec3(.88,.92,.96);
 float edge=min(u,1.-u);
 col*=.68+.32*smoothstep(.0,.09,edge);
 float post=abs(edge-.116);
 col+=vec3(.12,.38,.52)*exp(-post*36.)*smoothstep(.0,.16,h);
 if(post<.0025&&h>.08&&h<.76)col=mix(col,vec3(.78,.94,1.),.42);
 col*=.56+.44*smoothstep(0.,.12,h);
 if(p.y>5.6)col*=.42;
 return col;
 }
 void main(){
 vec3 o=world[3].xyz;
 vec3 d=mat3(world)*(proj*vec4(v*2.-1.,1.,1.)).xyz;
 vec2 hit=(sign(d.xz)*6.-o.xz)/d.xz;
 float t=min(hit.x,hit.y);
 vec3 p=o+d*t;bool side=hit.x<hit.y;
 vec2 offset=vec2(mod(site-1.,2.),1.-floor((site-1.)/2.))*.5;
 // Project the distant skyline onto a level plane behind the bay.
 vec2 forward=-normalize(o.xz);
 if(site>.5){
 float dir=dot(d.xz,forward);
 p=dir>.001?o+d*((length(o.xz)+6.)/dir):vec3(0.,-6.,0.);
 }
 float widthRatio=clamp(proj[0].x/proj[1].y*.57,.33,.962);
 float pan=.5+(v.x-.5)*widthRatio+(.48-widthRatio*.5)*forward.y;
 float elev=.617*(1.-exp(-max(p.y,0.)*.222));
 if(p.y>0.){
 vec3 sky=site<.5?wall(p,side):texture2D(landscape,offset+.5*vec2(pan,.351+elev)).rgb;
 gl_FragColor=vec4(sky,1.);return;}
 vec2 q=(o-d*o.y/d.y).xz;
 vec2 a=abs(q);
 float grain=noise(q*132.);
 float patchy=noise(q*1.5)*.52+noise(q*4.6)*.31+.17*grain;
 vec2 texuv=vec2(.205,.215)+fold(q*vec2(.115,.31)) *vec2(.59,.17);
 vec3 floorCol=texture2D(walls,texuv).rgb*vec3(.98,1.05,1.10)*(.72+.42*patchy+.20*grain);
 if(site<.5){
  float flum=dot(floorCol,vec3(.3,.59,.11));
  floorCol=mix(floorCol,vec3(flum*1.32+.09)*vec3(.92,.96,1.01),.52);
 }
 vec2 seam=abs(fract(q*.64)-.5);
 floorCol*=.82+.18*smoothstep(.0,.003,min(seam.x,seam.y));
 float stripe=min(abs(a.x-1.78),abs(a.y-3.13));
 if(a.x<1.804&&a.y<3.154&&stripe<.024&&(a.x>1.4&&a.y>2.42))floorCol=mix(floorCol,vec3(.8,.78,.61),.6*grain+.2);
 float drain=abs(a.x-2.14);
 if(drain<.114)floorCol=vec3(.1,.135,.15)*((drain<.092&&fract(q.y*16.)>.18)?.45:2.4)*(.75+grain*.7);
 if(abs(a.y-3.61)<.112)floorCol=vec3(.12,.145,.16)*((abs(a.y-3.61)<.094&&fract(q.x*16.)>.22)?.35:2.6);
 float ripple=(noise(q*vec2(12.,59.))-.5)*.024;
 vec3 reflected=wall(vec3(p.x,-p.y,p.z),side);
 if(site>.5){
 reflected=texture2D(landscape,offset+.5*vec2(pan,clamp(.35+p.y*.074+ripple,.067,.365))).rgb;
 floorCol=mix(floorCol,reflected,.33);
 }
 float wet=smoothstep(.28,.73,patchy);
 floorCol=mix(floorCol,reflected,.08+.23*wet);
 vec2 coord=vec2(v.x+ripple*.16,1.-v.y+ripple);
 vec4 image=texture2D(refl,coord);
 vec4 m=image*.36+texture2D(refl,coord+vec2(.003,.008))*.24+texture2D(refl,coord-vec2(.003,.008))*.24+texture2D(refl,coord+vec2(.006,.004))*.08+texture2D(refl,coord-vec2(.006,.004))*.08;
 floorCol=mix(floorCol,sqrt(max(m.rgb,vec3(.0))),m.a*(.14+.19*wet));
 float spot=exp(-dot(q*vec2(.36,.22),q*vec2(.36,.22)));
 floorCol*=.9+.28*spot;
 vec2 wheel=vec2((a.x-size)*3.4,(q.y-(q.y>0.?axle.x:axle.y))*3.1);
 vec2 shadow=max(a-extent*vec2(.69,.72),0.)*vec2(1.88,1.21);
 floorCol*=1.-.86*exp(-dot(shadow,shadow));
 floorCol*=1.-.96*exp(-dot(wheel,wheel));
 gl_FragColor=vec4(floorCol,1.);
 }`})
 world.add(new T.Mesh(new T.PlaneGeometry(2,2),mat))
 const cache=document.createElement('canvas'),ctx=cache.getContext('2d')
 let key=''
 return (vehicle,W,H,car,site,landscape)=>{
 if(!photo.naturalWidth)return null
 uniforms.site.value=site;uniforms.landscape.value=landscape||map;const now=[site,...camera.position,vehicle.id,W,H,car.id,car.userData.version,landscape?.version].join(',')
 if(key===now)return cache
 if(!key)map.needsUpdate=true
 key=now;cache.width=W;cache.height=H
 const {axles,L,width}=vehicle
 uniforms.axle.value.set(...axles);uniforms.extent.value.set(width,L);uniforms.size.value=width*.91
 eye.copy(camera);eye.position.y*=-1;eye.lookAt(0,-vehicle.center,0)
 mirror.setSize(Math.floor(W*.28),Math.floor(H*.28))
 renderer.setRenderTarget(mirror);renderer.render(scene,eye);renderer.setRenderTarget(null)
 renderer.render(world,ortho);ctx.drawImage(renderer.domElement,0,0)
 return cache
 }
}
