(()=>{var Kp=0,Ef=1,jp=2;var Ea=1,Qp=2,ho=3,Pi=0,Cn=1,ni=2,vr=0,fo=1,Cf=2,Rf=3,Pf=4,tm=5;var Mr=100,em=101,nm=102,im=103,sm=104,rm=200,om=201,am=202,lm=203,If=204,Lf=205,cm=206,um=207,hm=208,fm=209,dm=210,pm=211,mm=212,gm=213,xm=214,lc=0,cc=1,uc=2,Qr=3,hc=4,fc=5,dc=6,pc=7,Nf=0,_m=1,ym=2,Ki=0,Df=1,Uf=2,Ff=3,Bf=4,Of=5,zf=6,kf=7;var Vf=300,Sr=301,po=302,mo=303,Zc=304,mc=1e3,qi=1001,gc=1002,Sn=1003,vm=1004;var Ca=1005;var je=1006,Jc=1007;var bs=1008;var zn=1009,Gf=1010,Hf=1011,go=1012,$c=1013,xi=1014,ai=1015,Ii=1016,Kc=1017,jc=1018,br=1020,Wf=35902,Xf=35899,qf=1021,Yf=1022,li=1023,xs=1026,Ts=1027,Zf=1028,Ra=1029,qs=1030,Qc=1031;var tu=1033,Pa=33776,Ia=33777,La=33778,Na=33779,eu=35840,nu=35841,iu=35842,su=35843,ru=36196,ou=37492,au=37496,lu=37488,cu=37489,Da=37490,uu=37491,hu=37808,fu=37809,du=37810,pu=37811,mu=37812,gu=37813,xu=37814,_u=37815,yu=37816,vu=37817,Mu=37818,Su=37819,bu=37820,Tu=37821,wu=36492,Au=36494,Eu=36495,Cu=36283,Ru=36284,Ua=36285,Pu=36286;var sa=2300,xc=2301,oc=2302,xf=2303,_f=2400,yf=2401,vf=2402;var Mm=3200;var Iu=0,Sm=1,ws="",oi="srgb",ra="srgb-linear",oa="linear",Te="srgb";var ac=7680,Jf=7681;var bm=519,Tm=512,wm=513,Am=514,$f=515,Em=516,Cm=517,Kf=518,jf=519,Rm=35044;var Qf="300 es",pi=2e3,to=2001;function ex(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function nx(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function aa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Pm(){let i=aa("canvas");return i.style.display="block",i}var pp={},eo=null;function td(...i){let t="THREE."+i.shift();eo?eo("log",t,...i):console.log(t,...i)}function Im(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ht(...i){i=Im(i);let t="THREE."+i.shift();if(eo)eo("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function $t(...i){i=Im(i);let t="THREE."+i.shift();if(eo)eo("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function mr(...i){let t=i.join(" ");t in pp||(pp[t]=!0,Ht(...i))}function Lm(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Nm={[lc]:lc,[uc]:dc,[hc]:hc,[Qr]:fc,[cc]:cc,[dc]:uc,[pc]:pc,[fc]:Qr},Yi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var kh=Math.PI/180,_c=180/Math.PI;function Fa(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Un[i&255]+Un[i>>8&255]+Un[i>>16&255]+Un[i>>24&255]+"-"+Un[t&255]+Un[t>>8&255]+"-"+Un[t>>16&15|64]+Un[t>>24&255]+"-"+Un[e&63|128]+Un[e>>8&255]+"-"+Un[e>>16&255]+Un[e>>24&255]+Un[n&255]+Un[n>>8&255]+Un[n>>16&255]+Un[n>>24&255]).toLowerCase()}function te(i,t,e){return Math.max(t,Math.min(e,i))}function ix(i,t){return(i%t+t)%t}function Vh(i,t,e){return(1-e)*i+e*t}function Dm(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function ed(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function sx(i,t){if(t.constructor===Float32Array)return i;let e=ed(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function rx(i,t){if(t.constructor===Float32Array)return i;let e=ed(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Et=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(te(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},mi=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],d=n[s+3],h=r[o+0],f=r[o+1],m=r[o+2],x=r[o+3];if(d!==x||l!==h||c!==f||u!==m){let p=l*h+c*f+u*m+d*x;p<0&&(h=-h,f=-f,m=-m,x=-x,p=-p);let g=1-a;if(p<.9995){let y=Math.acos(p),M=Math.sin(y);g=Math.sin(g*y)/M,a=Math.sin(a*y)/M,l=l*g+h*a,c=c*g+f*a,u=u*g+m*a,d=d*g+x*a}else{l=l*g+h*a,c=c*g+f*a,u=u*g+m*a,d=d*g+x*a;let y=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=y,c*=y,u*=y,d*=y}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],d=r[o],h=r[o+1],f=r[o+2],m=r[o+3];return t[e]=a*m+u*d+l*f-c*h,t[e+1]=l*m+u*h+c*d-a*f,t[e+2]=c*m+u*f+a*h-l*d,t[e+3]=u*m-a*d-l*h-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),d=a(r/2),h=l(n/2),f=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=h*u*d+c*f*m,this._y=c*f*d-h*u*m,this._z=c*u*m+h*f*d,this._w=c*u*d-h*f*m;break;case"YXZ":this._x=h*u*d+c*f*m,this._y=c*f*d-h*u*m,this._z=c*u*m-h*f*d,this._w=c*u*d+h*f*m;break;case"ZXY":this._x=h*u*d-c*f*m,this._y=c*f*d+h*u*m,this._z=c*u*m+h*f*d,this._w=c*u*d-h*f*m;break;case"ZYX":this._x=h*u*d-c*f*m,this._y=c*f*d+h*u*m,this._z=c*u*m-h*f*d,this._w=c*u*d+h*f*m;break;case"YZX":this._x=h*u*d+c*f*m,this._y=c*f*d+h*u*m,this._z=c*u*m-h*f*d,this._w=c*u*d-h*f*m;break;case"XZY":this._x=h*u*d-c*f*m,this._y=c*f*d-h*u*m,this._z=c*u*m+h*f*d,this._w=c*u*d+h*f*m;break;default:Ht("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],d=e[10],h=n+a+d;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>d){let f=2*Math.sqrt(1+n-a-d);this._w=(u-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>d){let f=2*Math.sqrt(1+a-n-d);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+d-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(te(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(mp.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(mp.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),u=2*(a*e-r*s),d=2*(r*n-o*e);return this.x=e+l*c+o*d-a*u,this.y=n+l*u+a*c-r*d,this.z=s+l*d+r*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Gh.copy(this).projectOnVector(t),this.sub(Gh)}reflect(t){return this.sub(Gh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(te(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Gh=new N,mp=new mi,Qt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],d=n[7],h=n[2],f=n[5],m=n[8],x=s[0],p=s[3],g=s[6],y=s[1],M=s[4],v=s[7],b=s[2],T=s[5],_=s[8];return r[0]=o*x+a*y+l*b,r[3]=o*p+a*M+l*T,r[6]=o*g+a*v+l*_,r[1]=c*x+u*y+d*b,r[4]=c*p+u*M+d*T,r[7]=c*g+u*v+d*_,r[2]=h*x+f*y+m*b,r[5]=h*p+f*M+m*T,r[8]=h*g+f*v+m*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],d=u*o-a*c,h=a*l-u*r,f=c*r-o*l,m=e*d+n*h+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=d*x,t[1]=(s*c-u*n)*x,t[2]=(a*n-s*o)*x,t[3]=h*x,t[4]=(u*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=f*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return mr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Hh.makeScale(t,e)),this}rotate(t){return mr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Hh.makeRotation(-t)),this}translate(t,e){return mr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Hh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Hh=new Qt,gp=new Qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xp=new Qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ox(){let i={enabled:!0,workingColorSpace:ra,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Te&&(s.r=gs(s.r),s.g=gs(s.g),s.b=gs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Te&&(s.r=jr(s.r),s.g=jr(s.g),s.b=jr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ws?oa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ra]:{primaries:t,whitePoint:n,transfer:oa,toXYZ:gp,fromXYZ:xp,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:oi},outputColorSpaceConfig:{drawingBufferColorSpace:oi}},[oi]:{primaries:t,whitePoint:n,transfer:Te,toXYZ:gp,fromXYZ:xp,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:oi}}}),i}var fe=ox();function gs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function jr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Br,yc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Br===void 0&&(Br=aa("canvas")),Br.width=t.width,Br.height=t.height;let s=Br.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Br}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=aa("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=gs(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(gs(e[n]/255)*255):e[n]=gs(e[n]);return{data:e,width:t.width,height:t.height}}else return Ht("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},ax=0,no=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ax++}),this.uuid=Fa(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Wh(s[o].image)):r.push(Wh(s[o]))}else r=Wh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Wh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?yc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ht("Texture: Unable to serialize Texture."),{})}var lx=0,Xh=new N,mn=class i extends Yi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=qi,s=qi,r=je,o=bs,a=li,l=zn,c=i.DEFAULT_ANISOTROPY,u=ws){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:lx++}),this.uuid=Fa(),this.name="",this.source=new no(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Et(0,0),this.repeat=new Et(1,1),this.center=new Et(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Xh).x}get height(){return this.source.getSize(Xh).y}get depth(){return this.source.getSize(Xh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Ht(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ht(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Vf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case mc:t.x=t.x-Math.floor(t.x);break;case qi:t.x=t.x<0?0:1;break;case gc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case mc:t.y=t.y-Math.floor(t.y);break;case qi:t.y=t.y<0?0:1;break;case gc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};mn.DEFAULT_IMAGE=null;mn.DEFAULT_MAPPING=Vf;mn.DEFAULT_ANISOTROPY=1;var qe=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],u=l[4],d=l[8],h=l[1],f=l[5],m=l[9],x=l[2],p=l[6],g=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-x)<.01&&Math.abs(m-p)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+x)<.1&&Math.abs(m+p)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,v=(f+1)/2,b=(g+1)/2,T=(u+h)/4,_=(d+x)/4,S=(m+p)/4;return M>v&&M>b?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=T/n,r=_/n):v>b?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=T/s,r=S/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=_/r,s=S/r),this.set(n,s,r,e),this}let y=Math.sqrt((p-m)*(p-m)+(d-x)*(d-x)+(h-u)*(h-u));return Math.abs(y)<.001&&(y=1),this.x=(p-m)/y,this.y=(d-x)/y,this.z=(h-u)/y,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this.w=te(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this.w=te(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},vc=class extends Yi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:je,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new qe(0,0,t,e),this.scissorTest=!1,this.viewport=new qe(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new mn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:je,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new no(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},En=class extends vc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},la=class extends mn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var xr=class extends mn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var jt=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,l,c,u,d,h,f,m,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,u,d,h,f,m,x,p)}set(t,e,n,s,r,o,a,l,c,u,d,h,f,m,x,p){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=u,g[10]=d,g[14]=h,g[3]=f,g[7]=m,g[11]=x,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Or.setFromMatrixColumn(t,0).length(),r=1/Or.setFromMatrixColumn(t,1).length(),o=1/Or.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let h=o*u,f=o*d,m=a*u,x=a*d;e[0]=l*u,e[4]=-l*d,e[8]=c,e[1]=f+m*c,e[5]=h-x*c,e[9]=-a*l,e[2]=x-h*c,e[6]=m+f*c,e[10]=o*l}else if(t.order==="YXZ"){let h=l*u,f=l*d,m=c*u,x=c*d;e[0]=h+x*a,e[4]=m*a-f,e[8]=o*c,e[1]=o*d,e[5]=o*u,e[9]=-a,e[2]=f*a-m,e[6]=x+h*a,e[10]=o*l}else if(t.order==="ZXY"){let h=l*u,f=l*d,m=c*u,x=c*d;e[0]=h-x*a,e[4]=-o*d,e[8]=m+f*a,e[1]=f+m*a,e[5]=o*u,e[9]=x-h*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let h=o*u,f=o*d,m=a*u,x=a*d;e[0]=l*u,e[4]=m*c-f,e[8]=h*c+x,e[1]=l*d,e[5]=x*c+h,e[9]=f*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let h=o*l,f=o*c,m=a*l,x=a*c;e[0]=l*u,e[4]=x-h*d,e[8]=m*d+f,e[1]=d,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=f*d+m,e[10]=h-x*d}else if(t.order==="XZY"){let h=o*l,f=o*c,m=a*l,x=a*c;e[0]=l*u,e[4]=-d,e[8]=c*u,e[1]=h*d+x,e[5]=o*u,e[9]=f*d-m,e[2]=m*d-f,e[6]=a*u,e[10]=x*d+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(cx,t,ux)}lookAt(t,e,n){let s=this.elements;return si.subVectors(t,e),si.lengthSq()===0&&(si.z=1),si.normalize(),Fs.crossVectors(n,si),Fs.lengthSq()===0&&(Math.abs(n.z)===1?si.x+=1e-4:si.z+=1e-4,si.normalize(),Fs.crossVectors(n,si)),Fs.normalize(),Nl.crossVectors(si,Fs),s[0]=Fs.x,s[4]=Nl.x,s[8]=si.x,s[1]=Fs.y,s[5]=Nl.y,s[9]=si.y,s[2]=Fs.z,s[6]=Nl.z,s[10]=si.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],d=n[5],h=n[9],f=n[13],m=n[2],x=n[6],p=n[10],g=n[14],y=n[3],M=n[7],v=n[11],b=n[15],T=s[0],_=s[4],S=s[8],P=s[12],E=s[1],L=s[5],C=s[9],F=s[13],I=s[2],k=s[6],q=s[10],Y=s[14],rt=s[3],Z=s[7],K=s[11],Q=s[15];return r[0]=o*T+a*E+l*I+c*rt,r[4]=o*_+a*L+l*k+c*Z,r[8]=o*S+a*C+l*q+c*K,r[12]=o*P+a*F+l*Y+c*Q,r[1]=u*T+d*E+h*I+f*rt,r[5]=u*_+d*L+h*k+f*Z,r[9]=u*S+d*C+h*q+f*K,r[13]=u*P+d*F+h*Y+f*Q,r[2]=m*T+x*E+p*I+g*rt,r[6]=m*_+x*L+p*k+g*Z,r[10]=m*S+x*C+p*q+g*K,r[14]=m*P+x*F+p*Y+g*Q,r[3]=y*T+M*E+v*I+b*rt,r[7]=y*_+M*L+v*k+b*Z,r[11]=y*S+M*C+v*q+b*K,r[15]=y*P+M*F+v*Y+b*Q,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],d=t[6],h=t[10],f=t[14],m=t[3],x=t[7],p=t[11],g=t[15],y=l*f-c*h,M=a*f-c*d,v=a*h-l*d,b=o*f-c*u,T=o*h-l*u,_=o*d-a*u;return e*(x*y-p*M+g*v)-n*(m*y-p*b+g*T)+s*(m*M-x*b+g*_)-r*(m*v-x*T+p*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],u=t[10];return e*(o*u-a*c)-n*(r*u-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],d=t[9],h=t[10],f=t[11],m=t[12],x=t[13],p=t[14],g=t[15],y=e*a-n*o,M=e*l-s*o,v=e*c-r*o,b=n*l-s*a,T=n*c-r*a,_=s*c-r*l,S=u*x-d*m,P=u*p-h*m,E=u*g-f*m,L=d*p-h*x,C=d*g-f*x,F=h*g-f*p,I=y*F-M*C+v*L+b*E-T*P+_*S;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/I;return t[0]=(a*F-l*C+c*L)*k,t[1]=(s*C-n*F-r*L)*k,t[2]=(x*_-p*T+g*b)*k,t[3]=(h*T-d*_-f*b)*k,t[4]=(l*E-o*F-c*P)*k,t[5]=(e*F-s*E+r*P)*k,t[6]=(p*v-m*_-g*M)*k,t[7]=(u*_-h*v+f*M)*k,t[8]=(o*C-a*E+c*S)*k,t[9]=(n*E-e*C-r*S)*k,t[10]=(m*T-x*v+g*y)*k,t[11]=(d*v-u*T-f*y)*k,t[12]=(a*P-o*L-l*S)*k,t[13]=(e*L-n*P+s*S)*k,t[14]=(x*M-m*b-p*y)*k,t[15]=(u*b-d*M+h*y)*k,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,u=o+o,d=a+a,h=r*c,f=r*u,m=r*d,x=o*u,p=o*d,g=a*d,y=l*c,M=l*u,v=l*d,b=n.x,T=n.y,_=n.z;return s[0]=(1-(x+g))*b,s[1]=(f+v)*b,s[2]=(m-M)*b,s[3]=0,s[4]=(f-v)*T,s[5]=(1-(h+g))*T,s[6]=(p+y)*T,s[7]=0,s[8]=(m+M)*_,s[9]=(p-y)*_,s[10]=(1-(h+x))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Or.set(s[0],s[1],s[2]).length(),a=Or.set(s[4],s[5],s[6]).length(),l=Or.set(s[8],s[9],s[10]).length();r<0&&(o=-o),wi.copy(this);let c=1/o,u=1/a,d=1/l;return wi.elements[0]*=c,wi.elements[1]*=c,wi.elements[2]*=c,wi.elements[4]*=u,wi.elements[5]*=u,wi.elements[6]*=u,wi.elements[8]*=d,wi.elements[9]*=d,wi.elements[10]*=d,e.setFromRotationMatrix(wi),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=pi,l=!1){let c=this.elements,u=2*r/(e-t),d=2*r/(n-s),h=(e+t)/(e-t),f=(n+s)/(n-s),m,x;if(l)m=r/(o-r),x=o*r/(o-r);else if(a===pi)m=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===to)m=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=pi,l=!1){let c=this.elements,u=2/(e-t),d=2/(n-s),h=-(e+t)/(e-t),f=-(n+s)/(n-s),m,x;if(l)m=1/(o-r),x=o/(o-r);else if(a===pi)m=-2/(o-r),x=-(o+r)/(o-r);else if(a===to)m=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Or=new N,wi=new jt,cx=new N(0,0,0),ux=new N(1,1,1),Fs=new N,Nl=new N,si=new N,_p=new jt,yp=new mi,_s=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],d=s[2],h=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(te(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-te(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(te(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-te(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(te(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-te(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:Ht("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return _p.makeRotationFromQuaternion(t),this.setFromRotationMatrix(_p,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return yp.setFromEuler(this),this.setFromQuaternion(yp,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};_s.DEFAULT_ORDER="XYZ";var io=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},hx=0,vp=new N,zr=new mi,hs=new jt,Dl=new N,Ko=new N,fx=new N,dx=new mi,Mp=new N(1,0,0),Sp=new N(0,1,0),bp=new N(0,0,1),Tp={type:"added"},px={type:"removed"},kr={type:"childadded",child:null},qh={type:"childremoved",child:null},bn=class i extends Yi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:hx++}),this.uuid=Fa(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new N,e=new _s,n=new mi,s=new N(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new jt},normalMatrix:{value:new Qt}}),this.matrix=new jt,this.matrixWorld=new jt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new io,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return zr.setFromAxisAngle(t,e),this.quaternion.multiply(zr),this}rotateOnWorldAxis(t,e){return zr.setFromAxisAngle(t,e),this.quaternion.premultiply(zr),this}rotateX(t){return this.rotateOnAxis(Mp,t)}rotateY(t){return this.rotateOnAxis(Sp,t)}rotateZ(t){return this.rotateOnAxis(bp,t)}translateOnAxis(t,e){return vp.copy(t).applyQuaternion(this.quaternion),this.position.add(vp.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Mp,t)}translateY(t){return this.translateOnAxis(Sp,t)}translateZ(t){return this.translateOnAxis(bp,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(hs.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Dl.copy(t):Dl.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ko.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hs.lookAt(Ko,Dl,this.up):hs.lookAt(Dl,Ko,this.up),this.quaternion.setFromRotationMatrix(hs),s&&(hs.extractRotation(s.matrixWorld),zr.setFromRotationMatrix(hs),this.quaternion.premultiply(zr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?($t("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Tp),kr.child=t,this.dispatchEvent(kr),kr.child=null):$t("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(px),qh.child=t,this.dispatchEvent(qh),qh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),hs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),hs.multiply(t.parent.matrixWorld)),t.applyMatrix4(hs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Tp),kr.child=t,this.dispatchEvent(kr),kr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ko,t,fx),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ko,dx,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),d=o(t.shapes),h=o(t.skeletons),f=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};bn.DEFAULT_UP=new N(0,1,0);bn.DEFAULT_MATRIX_AUTO_UPDATE=!0;bn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ci=class extends bn{constructor(){super(),this.isGroup=!0,this.type="Group"}},mx={type:"move"},so=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ci,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ci,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ci,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let p=e.getJointPose(x,n),g=this._getHandJoint(c,x);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,m=.005;c.inputState.pinching&&h>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(mx)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ci;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Um={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Bs={h:0,s:0,l:0},Ul={h:0,s:0,l:0};function Yh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ee=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=oi){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,fe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=fe.workingColorSpace){return this.r=t,this.g=e,this.b=n,fe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=fe.workingColorSpace){if(t=ix(t,1),e=te(e,0,1),n=te(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Yh(o,r,t+1/3),this.g=Yh(o,r,t),this.b=Yh(o,r,t-1/3)}return fe.colorSpaceToWorking(this,s),this}setStyle(t,e=oi){function n(r){r!==void 0&&parseFloat(r)<1&&Ht("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ht("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Ht("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=oi){let n=Um[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ht("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=gs(t.r),this.g=gs(t.g),this.b=gs(t.b),this}copyLinearToSRGB(t){return this.r=jr(t.r),this.g=jr(t.g),this.b=jr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=oi){return fe.workingToColorSpace(Fn.copy(this),t),Math.round(te(Fn.r*255,0,255))*65536+Math.round(te(Fn.g*255,0,255))*256+Math.round(te(Fn.b*255,0,255))}getHexString(t=oi){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=fe.workingColorSpace){fe.workingToColorSpace(Fn.copy(this),e);let n=Fn.r,s=Fn.g,r=Fn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=u<=.5?d/(o+a):d/(2-o-a),o){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=fe.workingColorSpace){return fe.workingToColorSpace(Fn.copy(this),e),t.r=Fn.r,t.g=Fn.g,t.b=Fn.b,t}getStyle(t=oi){fe.workingToColorSpace(Fn.copy(this),t);let e=Fn.r,n=Fn.g,s=Fn.b;return t!==oi?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Bs),this.setHSL(Bs.h+t,Bs.s+e,Bs.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Bs),t.getHSL(Ul);let n=Vh(Bs.h,Ul.h,e),s=Vh(Bs.s,Ul.s,e),r=Vh(Bs.l,Ul.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Fn=new ee;ee.NAMES=Um;var Zi=class extends bn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _s,this.environmentIntensity=1,this.environmentRotation=new _s,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ai=new N,fs=new N,Zh=new N,ds=new N,Vr=new N,Gr=new N,wp=new N,Jh=new N,$h=new N,Kh=new N,jh=new qe,Qh=new qe,tf=new qe,On=class i{constructor(t=new N,e=new N,n=new N){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Ai.subVectors(t,e),s.cross(Ai);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Ai.subVectors(s,e),fs.subVectors(n,e),Zh.subVectors(t,e);let o=Ai.dot(Ai),a=Ai.dot(fs),l=Ai.dot(Zh),c=fs.dot(fs),u=fs.dot(Zh),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let h=1/d,f=(c*l-a*u)*h,m=(o*u-a*l)*h;return r.set(1-f-m,m,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ds)===null?!1:ds.x>=0&&ds.y>=0&&ds.x+ds.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,ds)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ds.x),l.addScaledVector(o,ds.y),l.addScaledVector(a,ds.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return jh.setScalar(0),Qh.setScalar(0),tf.setScalar(0),jh.fromBufferAttribute(t,e),Qh.fromBufferAttribute(t,n),tf.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(jh,r.x),o.addScaledVector(Qh,r.y),o.addScaledVector(tf,r.z),o}static isFrontFacing(t,e,n,s){return Ai.subVectors(n,e),fs.subVectors(t,e),Ai.cross(fs).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ai.subVectors(this.c,this.b),fs.subVectors(this.a,this.b),Ai.cross(fs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Vr.subVectors(s,n),Gr.subVectors(r,n),Jh.subVectors(t,n);let l=Vr.dot(Jh),c=Gr.dot(Jh);if(l<=0&&c<=0)return e.copy(n);$h.subVectors(t,s);let u=Vr.dot($h),d=Gr.dot($h);if(u>=0&&d<=u)return e.copy(s);let h=l*d-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),e.copy(n).addScaledVector(Vr,o);Kh.subVectors(t,r);let f=Vr.dot(Kh),m=Gr.dot(Kh);if(m>=0&&f<=m)return e.copy(r);let x=f*c-l*m;if(x<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(n).addScaledVector(Gr,a);let p=u*m-f*d;if(p<=0&&d-u>=0&&f-m>=0)return wp.subVectors(r,s),a=(d-u)/(d-u+(f-m)),e.copy(s).addScaledVector(wp,a);let g=1/(p+x+h);return o=x*g,a=h*g,e.copy(n).addScaledVector(Vr,o).addScaledVector(Gr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ce=class{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ei.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ei.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ei.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Ei):Ei.fromBufferAttribute(r,o),Ei.applyMatrix4(t.matrixWorld),this.expandByPoint(Ei);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Fl.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Fl.copy(n.boundingBox)),Fl.applyMatrix4(t.matrixWorld),this.union(Fl)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ei),Ei.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(jo),Bl.subVectors(this.max,jo),Hr.subVectors(t.a,jo),Wr.subVectors(t.b,jo),Xr.subVectors(t.c,jo),Os.subVectors(Wr,Hr),zs.subVectors(Xr,Wr),ur.subVectors(Hr,Xr);let e=[0,-Os.z,Os.y,0,-zs.z,zs.y,0,-ur.z,ur.y,Os.z,0,-Os.x,zs.z,0,-zs.x,ur.z,0,-ur.x,-Os.y,Os.x,0,-zs.y,zs.x,0,-ur.y,ur.x,0];return!ef(e,Hr,Wr,Xr,Bl)||(e=[1,0,0,0,1,0,0,0,1],!ef(e,Hr,Wr,Xr,Bl))?!1:(Ol.crossVectors(Os,zs),e=[Ol.x,Ol.y,Ol.z],ef(e,Hr,Wr,Xr,Bl))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ei).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ei).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ps[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ps[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ps[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ps[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ps[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ps[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ps[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ps[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ps),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ps=[new N,new N,new N,new N,new N,new N,new N,new N],Ei=new N,Fl=new Ce,Hr=new N,Wr=new N,Xr=new N,Os=new N,zs=new N,ur=new N,jo=new N,Bl=new N,Ol=new N,hr=new N;function ef(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){hr.fromArray(i,r);let a=s.x*Math.abs(hr.x)+s.y*Math.abs(hr.y)+s.z*Math.abs(hr.z),l=t.dot(hr),c=e.dot(hr),u=n.dot(hr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var fn=new N,zl=new Et,gx=0,Ke=class extends Yi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:gx++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Rm,this.updateRanges=[],this.gpuType=ai,this.version=0,this._normalizationScale=t!==void 0?ed(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)zl.fromBufferAttribute(this,e),zl.applyMatrix3(t),this.setXY(e,zl.x,zl.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.applyMatrix3(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.applyMatrix4(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.applyNormalMatrix(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.transformDirection(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):sx(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):rx(t,this.array)}};var ca=class extends Ke{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ua=class extends Ke{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ee=class extends Ke{constructor(t,e,n){super(new Float32Array(t),e,n)}},xx=new Ce,Qo=new N,nf=new N,ti=class{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):xx.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Qo.subVectors(t,this.center);let e=Qo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Qo,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(nf.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Qo.copy(t.center).add(nf)),this.expandByPoint(Qo.copy(t.center).sub(nf))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},_x=0,di=new jt,sf=new bn,qr=new N,ri=new Ce,ta=new Ce,vn=new N,Qe=class i extends Yi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_x++}),this.uuid=Fa(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ex(t)?ua:ca)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Qt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return di.makeRotationFromQuaternion(t),this.applyMatrix4(di),this}rotateX(t){return di.makeRotationX(t),this.applyMatrix4(di),this}rotateY(t){return di.makeRotationY(t),this.applyMatrix4(di),this}rotateZ(t){return di.makeRotationZ(t),this.applyMatrix4(di),this}translate(t,e,n){return di.makeTranslation(t,e,n),this.applyMatrix4(di),this}scale(t,e,n){return di.makeScale(t,e,n),this.applyMatrix4(di),this}lookAt(t){return sf.lookAt(t),sf.updateMatrix(),this.applyMatrix4(sf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qr).negate(),this.translate(qr.x,qr.y,qr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ee(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ht("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ce);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){$t("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];ri.setFromBufferAttribute(r),this.morphTargetsRelative?(vn.addVectors(this.boundingBox.min,ri.min),this.boundingBox.expandByPoint(vn),vn.addVectors(this.boundingBox.max,ri.max),this.boundingBox.expandByPoint(vn)):(this.boundingBox.expandByPoint(ri.min),this.boundingBox.expandByPoint(ri.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&$t('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ti);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){$t("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){let n=this.boundingSphere.center;if(ri.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];ta.setFromBufferAttribute(a),this.morphTargetsRelative?(vn.addVectors(ri.min,ta.min),ri.expandByPoint(vn),vn.addVectors(ri.max,ta.max),ri.expandByPoint(vn)):(ri.expandByPoint(ta.min),ri.expandByPoint(ta.max))}ri.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)vn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(vn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)vn.fromBufferAttribute(a,c),l&&(qr.fromBufferAttribute(t,c),vn.add(qr)),s=Math.max(s,n.distanceToSquared(vn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&$t('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){$t("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Ke(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)a[P]=new N,l[P]=new N;let u=new N,d=new N,h=new N,f=new Et,m=new Et,x=new Et,p=new N,g=new N;function y(P,E,L){c[P]=c[E]=c[L]=1,u.fromBufferAttribute(n,P),d.fromBufferAttribute(n,E),h.fromBufferAttribute(n,L),f.fromBufferAttribute(r,P),m.fromBufferAttribute(r,E),x.fromBufferAttribute(r,L),d.sub(u),h.sub(u),m.sub(f),x.sub(f);let C=1/(m.x*x.y-x.x*m.y);isFinite(C)&&(p.copy(d).multiplyScalar(x.y).addScaledVector(h,-m.y).multiplyScalar(C),g.copy(h).multiplyScalar(m.x).addScaledVector(d,-x.x).multiplyScalar(C),a[P].add(p),a[E].add(p),a[L].add(p),l[P].add(g),l[E].add(g),l[L].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let P=0,E=M.length;P<E;++P){let L=M[P],C=L.start,F=L.count;for(let I=C,k=C+F;I<k;I+=3)y(t.getX(I+0),t.getX(I+1),t.getX(I+2))}let v=new N,b=new N,T=new N,_=new N;function S(P){T.fromBufferAttribute(s,P),_.copy(T);let E=a[P];v.copy(E),v.sub(T.multiplyScalar(T.dot(E))).normalize(),b.crossVectors(_,E);let C=b.dot(l[P])<0?-1:1;o.setXYZW(P,v.x,v.y,v.z,C)}for(let P=0,E=n.count;P<E;++P)c[P]&&S(P);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ke(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);let s=new N,r=new N,o=new N,a=new N,l=new N,c=new N,u=new N,d=new N;if(t)for(let h=0,f=t.count;h<f;h+=3){let m=t.getX(h+0),x=t.getX(h+1),p=t.getX(h+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,p),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,p),a.add(u),l.add(u),c.add(u),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let h=0,f=e.count;h<f;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),o.fromBufferAttribute(e,h+2),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)vn.fromBufferAttribute(t,e),vn.normalize(),t.setXYZ(e,vn.x,vn.y,vn.z)}toNonIndexed(){function t(a,l){let c=a.array,u=a.itemSize,d=a.normalized,h=new c.constructor(l.length*u),f=0,m=0;for(let x=0,p=l.length;x<p;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*u;for(let g=0;g<u;g++)h[m++]=c[f++]}return new Ke(h,u,d)}if(this.index===null)return Ht("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,d=c.length;u<d;u++){let h=c[u],f=t(h,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){let f=c[d];u.push(f.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],d=r[c];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,u=o.length;c<u;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var rf=new N,yx=new N,vx=new Qt,Xn=class{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=rf.subVectors(n,e).cross(yx.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(rf),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||vx.getNormalMatrix(t),s=this.coplanarPoint(rf).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Mx=0,Ji=class extends Yi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Mx++}),this.uuid=Fa(),this.name="",this.type="Material",this.blending=fo,this.side=Pi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=If,this.blendDst=Lf,this.blendEquation=Mr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ee(0,0,0),this.blendAlpha=0,this.depthFunc=Qr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=bm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ac,this.stencilZFail=ac,this.stencilZPass=ac,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Ht(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ht(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ee().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Xn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Et().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Et().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var ms=new N,of=new N,kl=new N,Vl=new N,ys=class{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ms)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ms.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ms.copy(this.origin).addScaledVector(this.direction,e),ms.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){of.copy(t).add(e).multiplyScalar(.5),kl.copy(e).sub(t).normalize(),Vl.copy(this.origin).sub(of);let r=t.distanceTo(e)*.5,o=-this.direction.dot(kl),a=Vl.dot(this.direction),l=-Vl.dot(kl),c=Vl.lengthSq(),u=Math.abs(1-o*o),d,h,f,m;if(u>0)if(d=o*l-a,h=o*a-l,m=r*u,d>=0)if(h>=-m)if(h<=m){let x=1/u;d*=x,h*=x,f=d*(d+o*h+2*a)+h*(o*d+h+2*l)+c}else h=r,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;else h<=-m?(d=Math.max(0,-(-o*r+a)),h=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c):h<=m?(d=0,h=Math.min(Math.max(-r,-l),r),f=h*(h+2*l)+c):(d=Math.max(0,-(o*r+a)),h=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c);else h=o>0?-r:r,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(of).addScaledVector(kl,h),f}intersectSphere(t,e){if(t.radius<0)return null;ms.subVectors(t.center,this.origin);let n=ms.dot(this.direction),s=ms.dot(ms)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(n=(t.min.x-h.x)*c,s=(t.max.x-h.x)*c):(n=(t.max.x-h.x)*c,s=(t.min.x-h.x)*c),u>=0?(r=(t.min.y-h.y)*u,o=(t.max.y-h.y)*u):(r=(t.max.y-h.y)*u,o=(t.min.y-h.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-h.z)*d,l=(t.max.z-h.z)*d):(a=(t.max.z-h.z)*d,l=(t.min.z-h.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ms)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,d=t.x-o.x,h=t.y-o.y,f=t.z-o.z,m=e.x-o.x,x=e.y-o.y,p=e.z-o.z,g=n.x-o.x,y=n.y-o.y,M=n.z-o.z,v=Math.abs(l),b=Math.abs(c),T=Math.abs(u),_,S,P,E,L,C,F,I,k,q,Y,rt;if(v>=b&&v>=T?(P=l,C=d,k=m,rt=g,l>=0?(_=c,S=u,E=h,L=f,F=x,I=p,q=y,Y=M):(_=u,S=c,E=f,L=h,F=p,I=x,q=M,Y=y)):b>=T?(P=c,C=h,k=x,rt=y,c>=0?(_=u,S=l,E=f,L=d,F=p,I=m,q=M,Y=g):(_=l,S=u,E=d,L=f,F=m,I=p,q=g,Y=M)):(P=u,C=f,k=p,rt=M,u>=0?(_=l,S=c,E=d,L=h,F=m,I=x,q=g,Y=y):(_=c,S=l,E=h,L=d,F=x,I=m,q=y,Y=g)),P===0)return null;let Z=_/P,K=S/P,Q=1/P,Rt=E-Z*C,Zt=L-K*C,et=F-Z*k,vt=I-K*k,Mt=q-Z*rt,Vt=Y-K*rt,At=Mt*vt-Vt*et,Kt=Rt*Vt-Zt*Mt,Ne=et*Zt-vt*Rt;if(s){if(At<0||Kt<0||Ne<0)return null}else if((At<0||Kt<0||Ne<0)&&(At>0||Kt>0||Ne>0))return null;let Ot=At+Kt+Ne;if(Ot===0)return null;let he=Q*(At*C+Kt*k+Ne*rt);return(Ot>0?he<0:he>0)?null:this.at(he/Ot,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Mc=class extends Ji{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _s,this.combine=Nf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Ap=new jt,fr=new ys,Gl=new ti,Ep=new N,Hl=new N,Wl=new N,Xl=new N,af=new N,ql=new N,Cp=new N,Yl=new N,Ie=class extends bn{constructor(t=new Qe,e=new Mc){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){ql.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],d=r[l];u!==0&&(af.fromBufferAttribute(d,t),o?ql.addScaledVector(af,u):ql.addScaledVector(af.sub(e),u))}e.add(ql)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Gl.copy(n.boundingSphere),Gl.applyMatrix4(r),fr.copy(t.ray).recast(t.near),!(Gl.containsPoint(fr.origin)===!1&&(fr.intersectSphere(Gl,Ep)===null||fr.origin.distanceToSquared(Ep)>(t.far-t.near)**2))&&(Ap.copy(r).invert(),fr.copy(t.ray).applyMatrix4(Ap),!(n.boundingBox!==null&&fr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,fr)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=h.length;m<x;m++){let p=h[m],g=o[p.materialIndex],y=Math.max(p.start,f.start),M=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let v=y,b=M;v<b;v+=3){let T=a.getX(v),_=a.getX(v+1),S=a.getX(v+2);s=Zl(this,g,t,n,c,u,d,T,_,S),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let p=m,g=x;p<g;p+=3){let y=a.getX(p),M=a.getX(p+1),v=a.getX(p+2);s=Zl(this,o,t,n,c,u,d,y,M,v),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,x=h.length;m<x;m++){let p=h[m],g=o[p.materialIndex],y=Math.max(p.start,f.start),M=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let v=y,b=M;v<b;v+=3){let T=v,_=v+1,S=v+2;s=Zl(this,g,t,n,c,u,d,T,_,S),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let p=m,g=x;p<g;p+=3){let y=p,M=p+1,v=p+2;s=Zl(this,o,t,n,c,u,d,y,M,v),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function Sx(i,t,e,n,s,r,o,a){let l;if(t.side===Cn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Pi,a),l===null)return null;Yl.copy(a),Yl.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Yl);return c<e.near||c>e.far?null:{distance:c,point:Yl.clone(),object:i}}function Zl(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,Hl),i.getVertexPosition(l,Wl),i.getVertexPosition(c,Xl);let u=Sx(i,t,e,n,Hl,Wl,Xl,Cp);if(u){let d=new N;On.getBarycoord(Cp,Hl,Wl,Xl,d),s&&(u.uv=On.getInterpolatedAttribute(s,a,l,c,d,new Et)),r&&(u.uv1=On.getInterpolatedAttribute(r,a,l,c,d,new Et)),o&&(u.normal=On.getInterpolatedAttribute(o,a,l,c,d,new N),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:l,c,normal:new N,materialIndex:0};On.getNormal(Hl,Wl,Xl,h.normal),u.face=h,u.barycoord=d}return u}var gr=class extends mn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=Sn,u=Sn,d,h){super(null,o,a,l,c,u,s,r,d,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var dr=new ti,bx=new Et(.5,.5),Jl=new N,vs=class{constructor(t=new Xn,e=new Xn,n=new Xn,s=new Xn,r=new Xn,o=new Xn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=pi,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],d=r[5],h=r[6],f=r[7],m=r[8],x=r[9],p=r[10],g=r[11],y=r[12],M=r[13],v=r[14],b=r[15];if(s[0].setComponents(c-o,f-u,g-m,b-y).normalize(),s[1].setComponents(c+o,f+u,g+m,b+y).normalize(),s[2].setComponents(c+a,f+d,g+x,b+M).normalize(),s[3].setComponents(c-a,f-d,g-x,b-M).normalize(),n)s[4].setComponents(l,h,p,v).normalize(),s[5].setComponents(c-l,f-h,g-p,b-v).normalize();else if(s[4].setComponents(c-l,f-h,g-p,b-v).normalize(),e===pi)s[5].setComponents(c+l,f+h,g+p,b+v).normalize();else if(e===to)s[5].setComponents(l,h,p,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),dr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),dr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(dr)}intersectsSprite(t){dr.center.set(0,0,0);let e=bx.distanceTo(t.center);return dr.radius=.7071067811865476+e,dr.applyMatrix4(t.matrixWorld),this.intersectsSphere(dr)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Jl.x=s.normal.x>0?t.max.x:t.min.x,Jl.y=s.normal.y>0?t.max.y:t.min.y,Jl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Jl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Rp=new jt,ha=class i{constructor(){this.coordinateSystem=pi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Rp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new vs),n[s].setFromProjectionMatrix(Rp,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new vs),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};function lf(i,t){return i-t}function Tx(i,t){return i.z-t.z}function wx(i,t){return t.z-i.z}var Mf=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(t,e,n,s){let r=this.pool,o=this.list;this.index>=r.length&&r.push({start:-1,count:-1,z:-1,index:-1});let a=r[this.index];o.push(a),this.index++,a.start=t,a.count=e,a.z=n,a.index=s}reset(){this.list.length=0,this.index=0}},Qn=new jt,Ax=new ee(1,1,1),Ex=new vs,Cx=new ha,$l=new Ce,pr=new ti,cf=new N,Pp=new N,Ip=new N,Rx=new N,uf=new Mf,Bn=new Ie,Kl=[];function Px(i,t,e=0){let n=t.itemSize;if(i.isInterleavedBufferAttribute||i.array.constructor!==t.array.constructor){let s=i.count;for(let r=0;r<s;r++)for(let o=0;o<n;o++)t.setComponent(r+e,o,i.getComponent(r,o))}else t.array.set(i.array,e*n);t.needsUpdate=!0}function Wi(i,t){if(i.constructor!==t.constructor){let e=Math.min(i.length,t.length);for(let n=0;n<e;n++)t[n]=i[n]}else{let e=Math.min(i.length,t.length);t.set(new i.constructor(i.buffer,0,e))}}var fa=class extends Ie{constructor(t,e,n=e*2,s){super(new Qe,s),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=t,this._maxVertexCount=e,this._maxIndexCount=n,this._multiDrawCounts=new Int32Array(t),this._multiDrawStarts=new Int32Array(t),this._multiDrawCount=0,this._multiDrawBytesPerElement=1,this._mergedDrawCounts=new Int32Array(t),this._mergedDrawStarts=new Int32Array(t),this._mergedDrawInstanceCounts=new Int32Array(t),this._mergedDrawCount=0,this._matricesTexture=null,this._indirectTexture=null,this._colorsTexture=null,this._previousMatricesTexture=null,this._initMatricesTexture(),this._initIndirectTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_initMatricesTexture(){let t=Math.sqrt(this._maxInstanceCount*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4),n=new gr(e,t,t,li,ai);this._matricesTexture=n}_initIndirectTexture(){let t=Math.sqrt(this._maxInstanceCount);t=Math.ceil(t);let e=new Uint32Array(t*t),n=new gr(e,t,t,Ra,xi);this._indirectTexture=n}_initColorsTexture(){let t=Math.sqrt(this._maxInstanceCount);t=Math.ceil(t);let e=new Float32Array(t*t*4).fill(1),n=new gr(e,t,t,li,ai);n.colorSpace=fe.workingColorSpace,this._colorsTexture=n}_initializeGeometry(t){let e=this.geometry,n=this._maxVertexCount,s=this._maxIndexCount;if(this._geometryInitialized===!1){for(let r in t.attributes){let o=t.getAttribute(r),{array:a,itemSize:l,normalized:c}=o,u=new a.constructor(n*l),d=new Ke(u,l,c);e.setAttribute(r,d)}if(t.getIndex()!==null){let r=n>65535?new Uint32Array(s):new Uint16Array(s);e.setIndex(new Ke(r,1))}this._geometryInitialized=!0}}_validateGeometry(t){let e=this.geometry;if(!!t.getIndex()!=!!e.getIndex())throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(let n in e.attributes){if(!t.hasAttribute(n))throw new Error(`THREE.BatchedMesh: Added geometry missing "${n}". All geometries must have consistent attributes.`);let s=t.getAttribute(n),r=e.getAttribute(n);if(s.itemSize!==r.itemSize||s.normalized!==r.normalized)throw new Error(`THREE.BatchedMesh: Added geometry attribute "${n}" has an inconsistent itemSize or normalized value.`)}}validateInstanceId(t){let e=this._instanceInfo;if(t<0||t>=e.length||e[t].active===!1)throw new Error(`THREE.BatchedMesh: Invalid instanceId ${t}. Instance is either out of range or has been deleted.`)}validateGeometryId(t){let e=this._geometryInfo;if(t<0||t>=e.length||e[t].active===!1)throw new Error(`THREE.BatchedMesh: Invalid geometryId ${t}. Geometry is either out of range or has been deleted.`)}setCustomSort(t){return this.customSort=t,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ce);let t=this.boundingBox,e=this._instanceInfo;t.makeEmpty();for(let n=0,s=e.length;n<s;n++){if(e[n].active===!1)continue;let r=e[n].geometryIndex;this.getMatrixAt(n,Qn),this.getBoundingBoxAt(r,$l).applyMatrix4(Qn),t.union($l)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ti);let t=this.boundingSphere,e=this._instanceInfo;t.makeEmpty();for(let n=0,s=e.length;n<s;n++){if(e[n].active===!1)continue;let r=e[n].geometryIndex;this.getMatrixAt(n,Qn),this.getBoundingSphereAt(r,pr).applyMatrix4(Qn),t.union(pr)}}addInstance(t){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("THREE.BatchedMesh: Maximum item count reached.");let n={visible:!0,active:!0,geometryIndex:t},s=null;this._availableInstanceIds.length>0?(this._availableInstanceIds.sort(lf),s=this._availableInstanceIds.shift(),this._instanceInfo[s]=n):(s=this._instanceInfo.length,this._instanceInfo.push(n));let r=this._matricesTexture;Qn.identity().toArray(r.image.data,s*16),r.needsUpdate=!0;let o=this._colorsTexture;return o&&(Ax.toArray(o.image.data,s*4),o.needsUpdate=!0),this._visibilityChanged=!0,s}addGeometry(t,e=-1,n=-1){this._initializeGeometry(t),this._validateGeometry(t);let s={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},r=this._geometryInfo;s.vertexStart=this._nextVertexStart,s.reservedVertexCount=e===-1?t.getAttribute("position").count:e;let o=t.getIndex();if(o!==null&&(s.indexStart=this._nextIndexStart,s.reservedIndexCount=n===-1?o.count:n),s.indexStart!==-1&&s.indexStart+s.reservedIndexCount>this._maxIndexCount||s.vertexStart+s.reservedVertexCount>this._maxVertexCount)throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let l;return this._availableGeometryIds.length>0?(this._availableGeometryIds.sort(lf),l=this._availableGeometryIds.shift(),r[l]=s):(l=this._geometryCount,this._geometryCount++,r.push(s)),this.setGeometryAt(l,t),this._nextIndexStart=s.indexStart+s.reservedIndexCount,this._nextVertexStart=s.vertexStart+s.reservedVertexCount,l}setGeometryAt(t,e){if(t>=this._geometryCount)throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(e);let n=this.geometry,s=n.getIndex()!==null,r=n.getIndex(),o=e.getIndex(),a=this._geometryInfo[t];if(s&&o.count>a.reservedIndexCount||e.attributes.position.count>a.reservedVertexCount)throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");let l=a.vertexStart,c=a.reservedVertexCount;a.vertexCount=e.getAttribute("position").count;for(let u in n.attributes){let d=e.getAttribute(u),h=n.getAttribute(u);Px(d,h,l);let f=d.itemSize;for(let m=d.count,x=c;m<x;m++){let p=l+m;for(let g=0;g<f;g++)h.setComponent(p,g,0)}h.needsUpdate=!0,h.addUpdateRange(l*f,c*f)}if(s){let u=a.indexStart,d=a.reservedIndexCount;a.indexCount=e.getIndex().count;for(let h=0;h<o.count;h++)r.setX(u+h,l+o.getX(h));for(let h=o.count,f=d;h<f;h++)r.setX(u+h,l);r.needsUpdate=!0,r.addUpdateRange(u,a.reservedIndexCount)}return a.start=s?a.indexStart:a.vertexStart,a.count=s?a.indexCount:a.vertexCount,a.boundingBox=null,e.boundingBox!==null&&(a.boundingBox=e.boundingBox.clone()),a.boundingSphere=null,e.boundingSphere!==null&&(a.boundingSphere=e.boundingSphere.clone()),this._visibilityChanged=!0,t}deleteGeometry(t){let e=this._geometryInfo;if(t>=e.length||e[t].active===!1)return this;let n=this._instanceInfo;for(let s=0,r=n.length;s<r;s++)n[s].active&&n[s].geometryIndex===t&&this.deleteInstance(s);return e[t].active=!1,this._availableGeometryIds.push(t),this._visibilityChanged=!0,this}deleteInstance(t){return this.validateInstanceId(t),this._instanceInfo[t].active=!1,this._availableInstanceIds.push(t),this._visibilityChanged=!0,this}optimize(){let t=0,e=0,n=this._geometryInfo,s=n.map((o,a)=>a).sort((o,a)=>n[o].vertexStart-n[a].vertexStart),r=this.geometry;for(let o=0,a=n.length;o<a;o++){let l=s[o],c=n[l];if(c.active!==!1){if(r.index!==null){if(c.indexStart!==e){let{indexStart:u,vertexStart:d,reservedIndexCount:h}=c,f=r.index,m=f.array,x=t-d;for(let p=u;p<u+h;p++)m[p]=m[p]+x;f.array.copyWithin(e,u,u+h),f.addUpdateRange(e,h),f.needsUpdate=!0,c.indexStart=e}e+=c.reservedIndexCount}if(c.vertexStart!==t){let{vertexStart:u,reservedVertexCount:d}=c,h=r.attributes;for(let f in h){let m=h[f],{array:x,itemSize:p}=m;x.copyWithin(t*p,u*p,(u+d)*p),m.addUpdateRange(t*p,d*p),m.needsUpdate=!0}c.vertexStart=t}t+=c.reservedVertexCount,c.start=r.index?c.indexStart:c.vertexStart}}return this._nextIndexStart=e,this._nextVertexStart=t,this._visibilityChanged=!0,this}getBoundingBoxAt(t,e){if(t>=this._geometryCount)return null;let n=this.geometry,s=this._geometryInfo[t];if(s.boundingBox===null){let r=new Ce,o=n.index,a=n.attributes.position;for(let l=s.start,c=s.start+s.count;l<c;l++){let u=l;o&&(u=o.getX(u)),r.expandByPoint(cf.fromBufferAttribute(a,u))}s.boundingBox=r}return e.copy(s.boundingBox),e}getBoundingSphereAt(t,e){if(t>=this._geometryCount)return null;let n=this.geometry,s=this._geometryInfo[t];if(s.boundingSphere===null){let r=new ti;this.getBoundingBoxAt(t,$l),$l.getCenter(r.center);let o=n.index,a=n.attributes.position,l=0;for(let c=s.start,u=s.start+s.count;c<u;c++){let d=c;o&&(d=o.getX(d)),cf.fromBufferAttribute(a,d),l=Math.max(l,r.center.distanceToSquared(cf))}r.radius=Math.sqrt(l),s.boundingSphere=r}return e.copy(s.boundingSphere),e}setMatrixAt(t,e){this.validateInstanceId(t);let n=this._matricesTexture,s=this._matricesTexture.image.data;return e.toArray(s,t*16),n.needsUpdate=!0,this}getMatrixAt(t,e){return this.validateInstanceId(t),e.fromArray(this._matricesTexture.image.data,t*16)}setColorAt(t,e){return this.validateInstanceId(t),this._colorsTexture===null&&this._initColorsTexture(),e.toArray(this._colorsTexture.image.data,t*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(t,e){return this.validateInstanceId(t),this._colorsTexture===null?e.isVector4?e.set(1,1,1,1):e.setRGB(1,1,1):e.fromArray(this._colorsTexture.image.data,t*4)}setVisibleAt(t,e){return this.validateInstanceId(t),this._instanceInfo[t].visible===e?this:(this._instanceInfo[t].visible=e,this._visibilityChanged=!0,this)}getVisibleAt(t){return this.validateInstanceId(t),this._instanceInfo[t].visible}setGeometryIdAt(t,e){return this.validateInstanceId(t),this.validateGeometryId(e),this._instanceInfo[t].geometryIndex=e,this._visibilityChanged=!0,this}getGeometryIdAt(t){return this.validateInstanceId(t),this._instanceInfo[t].geometryIndex}getGeometryRangeAt(t,e={}){this.validateGeometryId(t);let n=this._geometryInfo[t];return e.vertexStart=n.vertexStart,e.vertexCount=n.vertexCount,e.reservedVertexCount=n.reservedVertexCount,e.indexStart=n.indexStart,e.indexCount=n.indexCount,e.reservedIndexCount=n.reservedIndexCount,e.start=n.start,e.count=n.count,e}setInstanceCount(t){let e=this._availableInstanceIds,n=this._instanceInfo;for(e.sort(lf);e[e.length-1]===n.length-1;)n.pop(),e.pop();if(t<n.length)throw new Error(`THREE.BatchedMesh: Instance ids outside the range ${t} are being used. Cannot shrink instance count.`);let s=new Int32Array(t),r=new Int32Array(t);Wi(this._multiDrawCounts,s),Wi(this._multiDrawStarts,r),this._multiDrawCounts=s,this._multiDrawStarts=r;let o=new Int32Array(t),a=new Int32Array(t),l=new Int32Array(t);Wi(this._mergedDrawCounts,o),Wi(this._mergedDrawStarts,a),Wi(this._mergedDrawInstanceCounts,l),this._mergedDrawCounts=o,this._mergedDrawStarts=a,this._mergedDrawInstanceCounts=l,this._maxInstanceCount=t;let c=this._indirectTexture,u=this._matricesTexture,d=this._colorsTexture;c.dispose(),this._initIndirectTexture(),Wi(c.image.data,this._indirectTexture.image.data),u.dispose(),this._initMatricesTexture(),Wi(u.image.data,this._matricesTexture.image.data),d&&(d.dispose(),this._initColorsTexture(),Wi(d.image.data,this._colorsTexture.image.data)),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null)}setGeometrySize(t,e){let n=[...this._geometryInfo].filter(a=>a.active);if(Math.max(...n.map(a=>a.vertexStart+a.reservedVertexCount))>t)throw new Error(`THREE.BatchedMesh: Geometry vertex values are being used outside the range ${t}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...n.map(l=>l.indexStart+l.reservedIndexCount))>e)throw new Error(`THREE.BatchedMesh: Geometry index values are being used outside the range ${e}. Cannot shrink further.`);let r=this.geometry;r.dispose(),this._maxVertexCount=t,this._maxIndexCount=e,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new Qe,this._initializeGeometry(r));let o=this.geometry;r.index&&Wi(r.index.array,o.index.array);for(let a in r.attributes)Wi(r.attributes[a].array,o.attributes[a].array);this._visibilityChanged=!0}raycast(t,e){let n=this._instanceInfo,s=this._geometryInfo,r=this.matrixWorld,o=this.geometry;Bn.material=this.material,Bn.geometry.index=o.index,Bn.geometry.attributes=o.attributes,Bn.geometry.boundingBox===null&&(Bn.geometry.boundingBox=new Ce),Bn.geometry.boundingSphere===null&&(Bn.geometry.boundingSphere=new ti);for(let a=0,l=n.length;a<l;a++){if(!n[a].visible||!n[a].active)continue;let c=n[a].geometryIndex,u=s[c];Bn.geometry.setDrawRange(u.start,u.count),this.getMatrixAt(a,Bn.matrixWorld).premultiply(r),this.getBoundingBoxAt(c,Bn.geometry.boundingBox),this.getBoundingSphereAt(c,Bn.geometry.boundingSphere),Bn.raycast(t,Kl);for(let d=0,h=Kl.length;d<h;d++){let f=Kl[d];f.object=this,f.batchId=a,e.push(f)}Kl.length=0}Bn.material=null,Bn.geometry.index=null,Bn.geometry.attributes={},Bn.geometry.setDrawRange(0,1/0)}copy(t){return super.copy(t),this.geometry=t.geometry.clone(),this.perObjectFrustumCulled=t.perObjectFrustumCulled,this.sortObjects=t.sortObjects,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this._geometryInfo=t._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox!==null?e.boundingBox.clone():null,boundingSphere:e.boundingSphere!==null?e.boundingSphere.clone():null})),this._instanceInfo=t._instanceInfo.map(e=>({...e})),this._availableInstanceIds=t._availableInstanceIds.slice(),this._availableGeometryIds=t._availableGeometryIds.slice(),this._nextIndexStart=t._nextIndexStart,this._nextVertexStart=t._nextVertexStart,this._geometryCount=t._geometryCount,this._maxInstanceCount=t._maxInstanceCount,this._maxVertexCount=t._maxVertexCount,this._maxIndexCount=t._maxIndexCount,this._geometryInitialized=t._geometryInitialized,this._multiDrawCounts=t._multiDrawCounts.slice(),this._multiDrawStarts=t._multiDrawStarts.slice(),this._multiDrawBytesPerElement=t._multiDrawBytesPerElement,this._mergedDrawCounts=t._mergedDrawCounts.slice(),this._mergedDrawStarts=t._mergedDrawStarts.slice(),this._mergedDrawInstanceCounts=t._mergedDrawInstanceCounts.slice(),this._indirectTexture=t._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=t._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),t._colorsTexture!==null?(this._colorsTexture=t._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()):this._colorsTexture=null,this}dispose(){super.dispose(),this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null)}_updateDrawParameters(t,e,n,s="multiDraw"){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let r=e.getIndex(),o=r===null?1:r.array.BYTES_PER_ELEMENT,a=1;n.wireframe&&(a=2,o=e.attributes.position.count>65535?4:2);let l=this._instanceInfo,c=this._multiDrawStarts,u=this._multiDrawCounts,d=this._mergedDrawStarts,h=this._mergedDrawCounts,f=this._mergedDrawInstanceCounts,m=this._geometryInfo,x=this.perObjectFrustumCulled,p=this._indirectTexture,g=p.image.data,y=t.isArrayCamera?Cx:Ex;x&&(t.isArrayCamera?y.setFromArrayCamera(t):(Qn.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse).multiply(this.matrixWorld),y.setFromProjectionMatrix(Qn,t.coordinateSystem,t.reversedDepth)));let M=0,v=0;if(this.sortObjects){Qn.copy(this.matrixWorld).invert(),Pp.setFromMatrixPosition(t.matrixWorld).applyMatrix4(Qn),Ip.set(0,0,-1).transformDirection(t.matrixWorld).transformDirection(Qn);for(let _=0,S=l.length;_<S;_++)if(l[_].visible&&l[_].active){let P=l[_].geometryIndex;this.getMatrixAt(_,Qn),this.getBoundingSphereAt(P,pr).applyMatrix4(Qn);let E=!1;if(x&&(E=!y.intersectsSphere(pr)),!E){let L=m[P],C=Rx.subVectors(pr.center,Pp).dot(Ip);uf.push(L.start,L.count,C,_)}}let b=uf.list,T=this.customSort;T===null?b.sort(n.transparent?wx:Tx):T.call(this,b,t);for(let _=0,S=b.length;_<S;_++){let P=b[_],E=P.start*o*a,L=P.count*a;s==="merged"?v>0&&d[v-1]===E&&h[v-1]===L?f[v-1]++:(d[v]=E,h[v]=L,f[v]=1,v++):(c[M]=E,u[M]=L),g[M]=P.index,M++}uf.reset()}else for(let b=0,T=l.length;b<T;b++)if(l[b].visible&&l[b].active){let _=l[b].geometryIndex,S=!1;if(x&&(this.getMatrixAt(b,Qn),this.getBoundingSphereAt(_,pr).applyMatrix4(Qn),S=!y.intersectsSphere(pr)),!S){let P=m[_],E=P.start*o*a,L=P.count*a;s==="merged"?v>0&&d[v-1]===E&&h[v-1]===L?f[v-1]++:(d[v]=E,h[v]=L,f[v]=1,v++):(c[M]=E,u[M]=L),g[M]=b,M++}}p.needsUpdate=!0,this._multiDrawCount=M,this._mergedDrawCount=v,this._multiDrawBytesPerElement=o,this._visibilityChanged=!1}onBeforeRender(t,e,n,s,r){t.isWebGPURenderer===!0?(this._visibilityChanged||this.perObjectFrustumCulled||this.sortObjects)&&(this._indirectTexture.needsUpdate=!0):this._updateDrawParameters(n,s,r)}onBeforeShadow(t,e,n,s,r,o){t.isWebGPURenderer!==!0&&this._updateDrawParameters(s,r,o)}},Sc=class extends Ji{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ee(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},bc=new N,Tc=new N,Lp=new jt,ea=new ys,jl=new ti,hf=new N,Np=new N,Vs=class extends bn{constructor(t=new Qe,e=new Sc){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)bc.fromBufferAttribute(e,s-1),Tc.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=bc.distanceTo(Tc);t.setAttribute("lineDistance",new Ee(n,1))}else Ht("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),jl.copy(n.boundingSphere),jl.applyMatrix4(s),jl.radius+=r,t.ray.intersectsSphere(jl)===!1)return;Lp.copy(s).invert(),ea.copy(t.ray).applyMatrix4(Lp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){let f=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let x=f,p=m-1;x<p;x+=c){let g=u.getX(x),y=u.getX(x+1),M=Ql(this,t,ea,l,g,y,x);M&&e.push(M)}if(this.isLineLoop){let x=u.getX(m-1),p=u.getX(f),g=Ql(this,t,ea,l,x,p,m-1);g&&e.push(g)}}else{let f=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let x=f,p=m-1;x<p;x+=c){let g=Ql(this,t,ea,l,x,x+1,x);g&&e.push(g)}if(this.isLineLoop){let x=Ql(this,t,ea,l,m-1,f,m-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ql(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(bc.fromBufferAttribute(a,s),Tc.fromBufferAttribute(a,r),e.distanceSqToSegment(bc,Tc,hf,Np)>n)return;hf.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(hf);if(!(c<t.near||c>t.far))return{distance:c,point:Np.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Dp=new N,Up=new N,ro=class extends Vs{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Dp.fromBufferAttribute(e,s),Up.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Dp.distanceTo(Up);t.setAttribute("lineDistance",new Ee(n,1))}else Ht("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},oo=class extends Vs{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},wc=class extends Ji{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ee(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Fp=new jt,Sf=new ys,tc=new ti,ec=new N,ao=class extends bn{constructor(t=new Qe,e=new wc){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),tc.copy(n.boundingSphere),tc.applyMatrix4(s),tc.radius+=r,t.ray.intersectsSphere(tc)===!1)return;Fp.copy(s).invert(),Sf.copy(t.ray).applyMatrix4(Fp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,d=n.attributes.position;if(c!==null){let h=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let m=h,x=f;m<x;m++){let p=c.getX(m);ec.fromBufferAttribute(d,p),Bp(ec,p,l,s,t,e,this)}}else{let h=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let m=h,x=f;m<x;m++)ec.fromBufferAttribute(d,m),Bp(ec,m,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Bp(i,t,e,n,s,r,o){let a=Sf.distanceSqToPoint(i);if(a<e){let l=new N;Sf.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var da=class extends mn{constructor(t=[],e=Sr,n,s,r,o,a,l,c,u){super(t,e,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},pa=class extends mn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ri=class extends mn{constructor(t,e,n=xi,s,r,o,a=Sn,l=Sn,c,u=xs,d=1){if(u!==xs&&u!==Ts)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:d};super(h,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new no(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ma=class extends Ri{constructor(t,e=xi,n=Sr,s,r,o=Sn,a=Sn,l,c=xs){let u={width:t,height:t,depth:1},d=[u,u,u,u,u,u];super(t,t,e,n,s,r,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ga=class extends mn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},$i=class i extends Qe{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],d=[],h=0,f=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,s,o,2),m("x","z","y",1,-1,t,n,-e,s,o,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ee(c,3)),this.setAttribute("normal",new Ee(u,3)),this.setAttribute("uv",new Ee(d,2));function m(x,p,g,y,M,v,b,T,_,S,P){let E=v/_,L=b/S,C=v/2,F=b/2,I=T/2,k=_+1,q=S+1,Y=0,rt=0,Z=new N;for(let K=0;K<q;K++){let Q=K*L-F;for(let Rt=0;Rt<k;Rt++){let Zt=Rt*E-C;Z[x]=Zt*y,Z[p]=Q*M,Z[g]=I,c.push(Z.x,Z.y,Z.z),Z[x]=0,Z[p]=0,Z[g]=T>0?1:-1,u.push(Z.x,Z.y,Z.z),d.push(Rt/_),d.push(1-K/S),Y+=1}}for(let K=0;K<S;K++)for(let Q=0;Q<_;Q++){let Rt=h+Q+k*K,Zt=h+Q+k*(K+1),et=h+(Q+1)+k*(K+1),vt=h+(Q+1)+k*K;l.push(Rt,Zt,vt),l.push(Zt,et,vt),rt+=6}a.addGroup(f,rt,P),f+=rt,h+=Y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var _r=class i extends Qe{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],d=[],h=[],f=[],m=0,x=[],p=n/2,g=0;y(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new Ee(d,3)),this.setAttribute("normal",new Ee(h,3)),this.setAttribute("uv",new Ee(f,2));function y(){let v=new N,b=new N,T=0,_=(e-t)/n;for(let S=0;S<=r;S++){let P=[],E=S/r,L=E*(e-t)+t;for(let C=0;C<=s;C++){let F=C/s,I=F*l+a,k=Math.sin(I),q=Math.cos(I);b.x=L*k,b.y=-E*n+p,b.z=L*q,d.push(b.x,b.y,b.z),v.set(k,_,q).normalize(),h.push(v.x,v.y,v.z),f.push(F,1-E),P.push(m++)}x.push(P)}for(let S=0;S<s;S++)for(let P=0;P<r;P++){let E=x[P][S],L=x[P+1][S],C=x[P+1][S+1],F=x[P][S+1];(t>0||P!==0)&&(u.push(E,L,F),T+=3),(e>0||P!==r-1)&&(u.push(L,C,F),T+=3)}c.addGroup(g,T,0),g+=T}function M(v){let b=m,T=new Et,_=new N,S=0,P=v===!0?t:e,E=v===!0?1:-1;for(let C=1;C<=s;C++)d.push(0,p*E,0),h.push(0,E,0),f.push(.5,.5),m++;let L=m;for(let C=0;C<=s;C++){let I=C/s*l+a,k=Math.cos(I),q=Math.sin(I);_.x=P*q,_.y=p*E,_.z=P*k,d.push(_.x,_.y,_.z),h.push(0,E,0),T.x=k*.5+.5,T.y=q*.5*E+.5,f.push(T.x,T.y),m++}for(let C=0;C<s;C++){let F=b+C,I=L+C;v===!0?u.push(I,I+1,F):u.push(I+1,I,F),S+=3}c.addGroup(g,S,v===!0?1:2),g+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var gi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ht("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let u=n[s],h=n[s+1]-u,f=(o-u)/h;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Et:new N);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new N,s=[],r=[],o=[],a=new N,l=new jt;for(let f=0;f<=t;f++){let m=f/t;s[f]=this.getTangentAt(m,new N)}r[0]=new N,o[0]=new N;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),d=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),h<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(te(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,m))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(te(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],f*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},xa=class extends gi{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Et){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),h=l-this.aX,f=c-this.aY;l=h*u-f*d+this.aX,c=h*d+f*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ac=class extends xa{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function nd(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,d){let h=(o-r)/c-(a-r)/(c+u)+(a-o)/u,f=(a-o)/u-(l-o)/(u+d)+(l-a)/d;h*=u,f*=u,s(o,a,h,f)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Op=new N,zp=new N,ff=new nd,df=new nd,pf=new nd,lo=class extends gi{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new N){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(zp.subVectors(s[0],s[1]).add(s[0]),c=zp);let d=s[a%r],h=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Op.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Op),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(h),f),p=Math.pow(h.distanceToSquared(u),f);x<1e-4&&(x=1),m<1e-4&&(m=x),p<1e-4&&(p=x),ff.initNonuniformCatmullRom(c.x,d.x,h.x,u.x,m,x,p),df.initNonuniformCatmullRom(c.y,d.y,h.y,u.y,m,x,p),pf.initNonuniformCatmullRom(c.z,d.z,h.z,u.z,m,x,p)}else this.curveType==="catmullrom"&&(ff.initCatmullRom(c.x,d.x,h.x,u.x,this.tension),df.initCatmullRom(c.y,d.y,h.y,u.y,this.tension),pf.initCatmullRom(c.z,d.z,h.z,u.z,this.tension));return n.set(ff.calc(l),df.calc(l),pf.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new N().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function kp(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function Ix(i,t){let e=1-i;return e*e*t}function Lx(i,t){return 2*(1-i)*i*t}function Nx(i,t){return i*i*t}function na(i,t,e,n){return Ix(i,t)+Lx(i,e)+Nx(i,n)}function Dx(i,t){let e=1-i;return e*e*e*t}function Ux(i,t){let e=1-i;return 3*e*e*i*t}function Fx(i,t){return 3*(1-i)*i*i*t}function Bx(i,t){return i*i*i*t}function ia(i,t,e,n,s){return Dx(i,t)+Ux(i,e)+Fx(i,n)+Bx(i,s)}var Ec=class extends gi{constructor(t=new Et,e=new Et,n=new Et,s=new Et){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Et){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ia(t,s.x,r.x,o.x,a.x),ia(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Cc=class extends gi{constructor(t=new N,e=new N,n=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new N){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ia(t,s.x,r.x,o.x,a.x),ia(t,s.y,r.y,o.y,a.y),ia(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Rc=class extends gi{constructor(t=new Et,e=new Et){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Et){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Et){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Pc=class extends gi{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ic=class extends gi{constructor(t=new Et,e=new Et,n=new Et){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Et){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(na(t,s.x,r.x,o.x),na(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},_a=class extends gi{constructor(t=new N,e=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new N){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(na(t,s.x,r.x,o.x),na(t,s.y,r.y,o.y),na(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Lc=class extends gi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Et){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(kp(a,l.x,c.x,u.x,d.x),kp(a,l.y,c.y,u.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Et().fromArray(s))}return this}},Ox=Object.freeze({__proto__:null,ArcCurve:Ac,CatmullRomCurve3:lo,CubicBezierCurve:Ec,CubicBezierCurve3:Cc,EllipseCurve:xa,LineCurve:Rc,LineCurve3:Pc,QuadraticBezierCurve:Ic,QuadraticBezierCurve3:_a,SplineCurve:Lc});var ya=class i extends Qe{constructor(t=[new Et(0,-.5),new Et(.5,0),new Et(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=te(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],u=1/e,d=new N,h=new Et,f=new N,m=new N,x=new N,p=0,g=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:p=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,f.x=g*1,f.y=-p,f.z=g*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:p=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,f.x=g*1,f.y=-p,f.z=g*0,m.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(m)}for(let y=0;y<=e;y++){let M=n+y*u*s,v=Math.sin(M),b=Math.cos(M);for(let T=0;T<=t.length-1;T++){d.x=t[T].x*v,d.y=t[T].y,d.z=t[T].x*b,o.push(d.x,d.y,d.z),h.x=y/e,h.y=T/(t.length-1),a.push(h.x,h.y);let _=l[3*T+0]*v,S=l[3*T+1],P=l[3*T+0]*b;c.push(_,S,P)}}for(let y=0;y<e;y++)for(let M=0;M<t.length-1;M++){let v=M+y*t.length,b=v,T=v+t.length,_=v+t.length+1,S=v+1;r.push(b,T,S),r.push(_,S,T)}this.setIndex(r),this.setAttribute("position",new Ee(o,3)),this.setAttribute("uv",new Ee(a,2)),this.setAttribute("normal",new Ee(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Ms=class i extends Qe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,d=t/a,h=e/l,f=[],m=[],x=[],p=[];for(let g=0;g<u;g++){let y=g*h-o;for(let M=0;M<c;M++){let v=M*d-r;m.push(v,-y,0),x.push(0,0,1),p.push(M/a),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<a;y++){let M=y+c*g,v=y+c*(g+1),b=y+1+c*(g+1),T=y+1+c*g;f.push(M,v,T),f.push(v,b,T)}this.setIndex(f),this.setAttribute("position",new Ee(m,3)),this.setAttribute("normal",new Ee(x,3)),this.setAttribute("uv",new Ee(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var yr=class i extends Qe{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],u=[],d=[],h=new N,f=new N,m=new N;for(let x=0;x<=n;x++){let p=o+x/n*a;for(let g=0;g<=s;g++){let y=g/s*r;f.x=(t+e*Math.cos(p))*Math.cos(y),f.y=(t+e*Math.cos(p))*Math.sin(y),f.z=e*Math.sin(p),c.push(f.x,f.y,f.z),h.x=t*Math.cos(y),h.y=t*Math.sin(y),m.subVectors(f,h).normalize(),u.push(m.x,m.y,m.z),d.push(g/s),d.push(x/n)}}for(let x=1;x<=n;x++)for(let p=1;p<=s;p++){let g=(s+1)*x+p-1,y=(s+1)*(x-1)+p-1,M=(s+1)*(x-1)+p,v=(s+1)*x+p;l.push(g,y,v),l.push(y,M,v)}this.setIndex(l),this.setAttribute("position",new Ee(c,3)),this.setAttribute("normal",new Ee(u,3)),this.setAttribute("uv",new Ee(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var va=class i extends Qe{constructor(t=new _a(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new N,l=new N,c=new Et,u=new N,d=[],h=[],f=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new Ee(d,3)),this.setAttribute("normal",new Ee(h,3)),this.setAttribute("uv",new Ee(f,2));function x(){for(let M=0;M<e;M++)p(M);p(r===!1?e:0),y(),g()}function p(M){u=t.getPointAt(M/e,u);let v=o.normals[M],b=o.binormals[M];for(let T=0;T<=s;T++){let _=T/s*Math.PI*2,S=Math.sin(_),P=-Math.cos(_);l.x=P*v.x+S*b.x,l.y=P*v.y+S*b.y,l.z=P*v.z+S*b.z,l.normalize(),h.push(l.x,l.y,l.z),a.x=u.x+n*l.x,a.y=u.y+n*l.y,a.z=u.z+n*l.z,d.push(a.x,a.y,a.z)}}function g(){for(let M=1;M<=e;M++)for(let v=1;v<=s;v++){let b=(s+1)*(M-1)+(v-1),T=(s+1)*M+(v-1),_=(s+1)*M+v,S=(s+1)*(M-1)+v;m.push(b,T,S),m.push(T,_,S)}}function y(){for(let M=0;M<=e;M++)for(let v=0;v<=s;v++)c.x=M/e,c.y=v/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Ox[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Tr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Vp(s))s.isRenderTargetTexture?(Ht("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Vp(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function kn(i){let t={};for(let e=0;e<i.length;e++){let n=Tr(i[e]);for(let s in n)t[s]=n[s]}return t}function Vp(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function zx(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function id(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:fe.workingColorSpace}var Fm={clone:Tr,merge:kn},kx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Vx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ei=class extends Ji{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=kx,this.fragmentShader=Vx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Tr(t.uniforms),this.uniformsGroups=zx(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new ee().setHex(s.value);break;case"v2":this.uniforms[n].value=new Et().fromArray(s.value);break;case"v3":this.uniforms[n].value=new N().fromArray(s.value);break;case"v4":this.uniforms[n].value=new qe().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Qt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new jt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Nc=class extends ei{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},co=class extends Ji{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ee(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Iu,this.normalScale=new Et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _s,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Gs=class extends co{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Et(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return te(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ee(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ee(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ee(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return mr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){mr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Dc=class extends Ji{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Mm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Uc=class extends Ji{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Yr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function nc(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Hs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];t:{e:{let o;n:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break e}o=e.length;break n}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break e}o=n,n=0;break n}break t}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Fc=class extends Hs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:_f,endingEnd:_f}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case yf:r=t,a=2*e-n;break;case vf:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case yf:o=t,l=2*n-e;break;case vf:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,m=(n-e)/(s-e),x=m*m,p=x*m,g=-h*p+2*h*x-h*m,y=(1+h)*p+(-1.5-2*h)*x+(-.5+h)*m+1,M=(-1-f)*p+(1.5+f)*x+.5*m,v=f*p-f*x;for(let b=0;b!==a;++b)r[b]=g*o[u+b]+y*o[c+b]+M*o[l+b]+v*o[d+b];return r}},Bc=class extends Hs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=(n-e)/(s-e),d=1-u;for(let h=0;h!==a;++h)r[h]=o[c+h]*d+o[l+h]*u;return r}},Oc=class extends Hs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},zc=class extends Hs{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this.inTangents,d=this.outTangents;if(!u||!d){let m=(n-e)/(s-e),x=1-m;for(let p=0;p!==a;++p)r[p]=o[c+p]*x+o[l+p]*m;return r}let h=a*2,f=t-1;for(let m=0;m!==a;++m){let x=o[c+m],p=o[l+m],g=f*h+m*2,y=d[g],M=d[g+1],v=t*h+m*2,b=u[v],T=u[v+1],_=Hx(n,e,y,b,s);r[m]=Bm(_,x,M,T,p)}return r}};function Bm(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Gx(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Hx(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=Bm(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=Gx(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var ci=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Yr(e,this.TimeBufferType),this.values=Yr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Yr(t.times,Array),values:Yr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),nc(t.settings)&&(n.settings={inTangents:Yr(t.settings.inTangents,Array),outTangents:Yr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Oc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Bc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Fc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new zc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case sa:e=this.InterpolantFactoryMethodDiscrete;break;case xc:e=this.InterpolantFactoryMethodLinear;break;case oc:e=this.InterpolantFactoryMethodSmooth;break;case xf:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ht("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return sa;case this.InterpolantFactoryMethodLinear:return xc;case this.InterpolantFactoryMethodSmooth:return oc;case this.InterpolantFactoryMethodBezier:return xf}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;nc(this.settings)&&(Gp(this.settings.inTangents,t),Gp(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;nc(this.settings)&&(Hp(this.settings.inTangents,t),Hp(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&($t("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&($t("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){$t("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){$t("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&nx(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){$t("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===oc,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],u=t[a+1];if(c!==u&&(a!==1||c!==t[0]))if(s)l=!0;else{let d=a*n,h=d-n,f=d+n;for(let m=0;m!==n;++m){let x=e[d+m];if(x!==e[h+m]||x!==e[f+m]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let d=a*n,h=o*n;for(let f=0;f!==n;++f)e[h+f]=e[d+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,nc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Gp(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Hp(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}ci.prototype.ValueTypeName="";ci.prototype.TimeBufferType=Float32Array;ci.prototype.ValueBufferType=Float32Array;ci.prototype.DefaultInterpolation=xc;var Ws=class extends ci{constructor(t,e,n){super(t,e,n)}};Ws.prototype.ValueTypeName="bool";Ws.prototype.ValueBufferType=Array;Ws.prototype.DefaultInterpolation=sa;Ws.prototype.InterpolantFactoryMethodLinear=void 0;Ws.prototype.InterpolantFactoryMethodSmooth=void 0;var kc=class extends ci{constructor(t,e,n,s){super(t,e,n,s)}};kc.prototype.ValueTypeName="color";var Vc=class extends ci{constructor(t,e,n,s){super(t,e,n,s)}};Vc.prototype.ValueTypeName="number";var Gc=class extends Hs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let u=c+a;c!==u;c+=4)mi.slerpFlat(r,0,o,c-a,o,c,l);return r}},Ma=class extends ci{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Gc(this.times,this.values,this.getValueSize(),t)}};Ma.prototype.ValueTypeName="quaternion";Ma.prototype.InterpolantFactoryMethodSmooth=void 0;var Xs=class extends ci{constructor(t,e,n){super(t,e,n)}};Xs.prototype.ValueTypeName="string";Xs.prototype.ValueBufferType=Array;Xs.prototype.DefaultInterpolation=sa;Xs.prototype.InterpolantFactoryMethodLinear=void 0;Xs.prototype.InterpolantFactoryMethodSmooth=void 0;var Hc=class extends ci{constructor(t,e,n,s){super(t,e,n,s)}};Hc.prototype.ValueTypeName="vector";var Wc=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){let f=c[d],m=c[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Om=new Wc,Xc=class{constructor(t){this.manager=t!==void 0?t:Om,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Xc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Sa=class extends bn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ee(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},ba=class extends Sa{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(bn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ee(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},mf=new jt,Wp=new N,Xp=new N,qc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Et(512,512),this.mapType=zn,this.map=null,this.mapPass=null,this.matrix=new jt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new vs,this._frameExtents=new Et(1,1),this._viewportCount=1,this._viewports=[new qe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Wp.setFromMatrixPosition(t.matrixWorld),e.position.copy(Wp),Xp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Xp),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){mf.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(mf,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===to||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(mf)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ic=new N,sc=new mi,Xi=new N,Ta=class extends bn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new jt,this.projectionMatrix=new jt,this.projectionMatrixInverse=new jt,this.coordinateSystem=pi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ic,sc,Xi),Xi.x===1&&Xi.y===1&&Xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ic,sc,Xi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(ic,sc,Xi),Xi.x===1&&Xi.y===1&&Xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ic,sc,Xi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ks=new N,qp=new Et,Yp=new Et,Mn=class extends Ta{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=_c*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(kh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return _c*2*Math.atan(Math.tan(kh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ks.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ks.x,ks.y).multiplyScalar(-t/ks.z),ks.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ks.x,ks.y).multiplyScalar(-t/ks.z)}getViewSize(t,e){return this.getViewBounds(t,qp,Yp),e.subVectors(Yp,qp)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(kh*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Ss=class extends Ta{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},bf=class extends qc{constructor(){super(new Ss(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},wa=class extends Sa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(bn.DEFAULT_UP),this.updateMatrix(),this.target=new bn,this.shadow=new bf}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Zr=-90,Jr=1,uo=class extends bn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Mn(Zr,Jr,t,e);s.layers=this.layers,this.add(s);let r=new Mn(Zr,Jr,t,e);r.layers=this.layers,this.add(r);let o=new Mn(Zr,Jr,t,e);o.layers=this.layers,this.add(o);let a=new Mn(Zr,Jr,t,e);a.layers=this.layers,this.add(a);let l=new Mn(Zr,Jr,t,e);l.layers=this.layers,this.add(l);let c=new Mn(Zr,Jr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===pi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===to)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,d=t.getRenderTarget(),h=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(d,h,f),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Yc=class extends Mn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var sd="\\[\\]\\.:\\/",Wx=new RegExp("["+sd+"]","g"),rd="[^"+sd+"]",Xx="[^"+sd.replace("\\.","")+"]",qx=/((?:WC+[\/:])*)/.source.replace("WC",rd),Yx=/(WCOD+)?/.source.replace("WCOD",Xx),Zx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",rd),Jx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",rd),$x=new RegExp("^"+qx+Yx+Zx+Jx+"$"),Kx=["material","materials","bones","map"],Tf=class{constructor(t,e,n){let s=n||Ge.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ge=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Wx,"")}static parseTrackName(t){let e=$x.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Kx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ht("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){$t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){$t("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){$t("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){$t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){$t("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){$t("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){$t("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;$t("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){$t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){$t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ge.Composite=Tf;Ge.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ge.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ge.prototype.GetterByBindingType=[Ge.prototype._getValue_direct,Ge.prototype._getValue_array,Ge.prototype._getValue_arrayElement,Ge.prototype._getValue_toArray];Ge.prototype.SetterByBindingTypeAndVersioning=[[Ge.prototype._setValue_direct,Ge.prototype._setValue_direct_setNeedsUpdate,Ge.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_array,Ge.prototype._setValue_array_setNeedsUpdate,Ge.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_arrayElement,Ge.prototype._setValue_arrayElement_setNeedsUpdate,Ge.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_fromArray,Ge.prototype._setValue_fromArray_setNeedsUpdate,Ge.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var HS=new Float32Array(1);var Zp=new jt,Aa=class{constructor(t,e,n=0,s=1/0){this.ray=new ys(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new io,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):$t("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Zp.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Zp),this}intersectObject(t,e=!0,n=[]){return wf(t,this,n,e),n.sort(Jp),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)wf(t[s],this,n,e);return n.sort(Jp),n}};function Jp(i,t){return i.distance-t.distance}function wf(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)wf(r[o],t,e,!0)}}var Af=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};var $p=new N,rc=new N,$r=new N,Kr=new N,gf=new N,jx=new N,Qx=new N,qn=class{constructor(t=new N,e=new N){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){$p.subVectors(t,this.start),rc.subVectors(this.end,this.start);let n=rc.dot(rc);if(n===0)return 0;let r=rc.dot($p)/n;return e&&(r=te(r,0,1)),r}closestPointToPoint(t,e,n){let s=this.closestPointToPointParameter(t,e);return this.delta(n).multiplyScalar(s).add(this.start)}distanceSqToLine3(t,e=jx,n=Qx){let s=10000000000000001e-32,r,o,a=this.start,l=t.start,c=this.end,u=t.end;$r.subVectors(c,a),Kr.subVectors(u,l),gf.subVectors(a,l);let d=$r.dot($r),h=Kr.dot(Kr),f=Kr.dot(gf);if(d<=s&&h<=s)return e.copy(a),n.copy(l),e.distanceToSquared(n);if(d<=s)r=0,o=f/h,o=te(o,0,1);else{let m=$r.dot(gf);if(h<=s)o=0,r=te(-m/d,0,1);else{let x=$r.dot(Kr),p=d*h-x*x;p!==0?r=te((x*f-m*h)/p,0,1):r=0,o=(x*r+f)/h,o<0?(o=0,r=te(-m/d,0,1)):o>1&&(o=1,r=te((x-m)/d,0,1))}}return e.copy(a).addScaledVector($r,r),n.copy(l).addScaledVector(Kr,o),e.distanceToSquared(n)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};function od(i,t,e,n){let s=t_(n);switch(e){case qf:return i*t;case Zf:return i*t/s.components*s.byteLength;case Ra:return i*t/s.components*s.byteLength;case qs:return i*t*2/s.components*s.byteLength;case Qc:return i*t*2/s.components*s.byteLength;case Yf:return i*t*3/s.components*s.byteLength;case li:return i*t*4/s.components*s.byteLength;case tu:return i*t*4/s.components*s.byteLength;case Pa:case Ia:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case La:case Na:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case nu:case su:return Math.max(i,16)*Math.max(t,8)/4;case eu:case iu:return Math.max(i,8)*Math.max(t,8)/2;case ru:case ou:case lu:case cu:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case au:case Da:case uu:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case hu:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case fu:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case du:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case pu:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case mu:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case gu:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case xu:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case _u:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case yu:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case vu:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Mu:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Su:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case bu:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Tu:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case wu:case Au:case Eu:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Cu:case Ru:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ua:case Pu:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function t_(i){switch(i){case zn:case Gf:return{byteLength:1,components:1};case go:case Hf:case Ii:return{byteLength:2,components:1};case Kc:case jc:return{byteLength:2,components:4};case xi:case $c:case ai:return{byteLength:4,components:1};case Wf:case Xf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ht("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function o0(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function l_(i){let t=new WeakMap;function e(a,l){let c=a.array,u=a.usage,d=c.byteLength,h=i.createBuffer();i.bindBuffer(l,h),i.bufferData(l,c,u),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){let u=l.array,d=l.updateRanges;if(i.bindBuffer(c,a),d.length===0)i.bufferSubData(c,0,u);else{d.sort((f,m)=>f.start-m.start);let h=0;for(let f=1;f<d.length;f++){let m=d[h],x=d[f];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++h,d[h]=x)}d.length=h+1;for(let f=0,m=d.length;f<m;f++){let x=d[f];i.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var c_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,u_=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,h_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,f_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,d_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,p_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,m_=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,g_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,x_=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,__=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,y_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,v_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,M_=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,S_=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,b_=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,T_=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,w_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,A_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,E_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,C_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,R_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,P_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,I_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,L_=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,N_=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,D_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,U_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,F_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,B_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,O_="gl_FragColor = linearToOutputTexel( gl_FragColor );",z_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,k_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,V_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,G_=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,H_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,W_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,X_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,q_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Y_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Z_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,J_=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,$_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,K_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,j_=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Q_=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,ty=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,ey=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ny=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,iy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,sy=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ry=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,oy=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,ay=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,ly=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,cy=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,uy=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,hy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,fy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,py=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,my=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,gy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,xy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,_y=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,yy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,vy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,My=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Sy=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,by=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ty=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,wy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ay=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Ey=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Cy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ry=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Py=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Iy=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Ly=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ny=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Dy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Uy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Fy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,By=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Oy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,zy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ky=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Vy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Gy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Hy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Wy=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Xy=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,qy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Yy=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Zy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Jy=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,$y=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ky=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,jy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Qy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ev=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,nv=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,iv=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,sv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,rv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,ov=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,av=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,lv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,cv=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,uv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hv=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pv=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,mv=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,gv=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,xv=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,_v=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,yv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vv=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Mv=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Sv=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,bv=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Tv=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,wv=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Av=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Ev=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Cv=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Rv=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Pv=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Iv=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Lv=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Nv=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Dv=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Uv=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Fv=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Bv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Ov=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,zv=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,kv=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Vv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ce={alphahash_fragment:c_,alphahash_pars_fragment:u_,alphamap_fragment:h_,alphamap_pars_fragment:f_,alphatest_fragment:d_,alphatest_pars_fragment:p_,aomap_fragment:m_,aomap_pars_fragment:g_,batching_pars_vertex:x_,batching_vertex:__,begin_vertex:y_,beginnormal_vertex:v_,bsdfs:M_,iridescence_fragment:S_,bumpmap_pars_fragment:b_,clipping_planes_fragment:T_,clipping_planes_pars_fragment:w_,clipping_planes_pars_vertex:A_,clipping_planes_vertex:E_,color_fragment:C_,color_pars_fragment:R_,color_pars_vertex:P_,color_vertex:I_,common:L_,defaultnormal_vertex:N_,displacementmap_pars_vertex:D_,displacementmap_vertex:U_,emissivemap_fragment:F_,emissivemap_pars_fragment:B_,colorspace_fragment:O_,colorspace_pars_fragment:z_,envmap_fragment:k_,envmap_common_pars_fragment:V_,envmap_pars_fragment:G_,envmap_pars_vertex:H_,envmap_physical_pars_fragment:ty,envmap_vertex:W_,fog_vertex:X_,fog_pars_vertex:q_,fog_fragment:Y_,fog_pars_fragment:Z_,gradientmap_pars_fragment:J_,lightmap_pars_fragment:$_,lights_lambert_fragment:K_,lights_lambert_pars_fragment:j_,lights_pars_begin:Q_,lights_toon_fragment:ey,lights_toon_pars_fragment:ny,lights_phong_fragment:iy,lights_phong_pars_fragment:sy,lights_physical_fragment:ry,lights_physical_pars_fragment:oy,lights_fragment_begin:ay,lights_fragment_maps:ly,lights_fragment_end:cy,lightprobes_pars_fragment:uy,logdepthbuf_fragment:hy,logdepthbuf_pars_fragment:fy,logdepthbuf_pars_vertex:dy,logdepthbuf_vertex:py,map_fragment:my,map_pars_fragment:gy,map_particle_fragment:xy,map_particle_pars_fragment:_y,metalnessmap_fragment:yy,metalnessmap_pars_fragment:vy,morphinstance_vertex:My,morphcolor_vertex:Sy,morphnormal_vertex:by,morphtarget_pars_vertex:Ty,morphtarget_vertex:wy,normal_fragment_begin:Ay,normal_fragment_maps:Ey,normal_pars_fragment:Cy,normal_pars_vertex:Ry,normal_vertex:Py,normalmap_pars_fragment:Iy,clearcoat_normal_fragment_begin:Ly,clearcoat_normal_fragment_maps:Ny,clearcoat_pars_fragment:Dy,iridescence_pars_fragment:Uy,opaque_fragment:Fy,packing:By,premultiplied_alpha_fragment:Oy,project_vertex:zy,dithering_fragment:ky,dithering_pars_fragment:Vy,roughnessmap_fragment:Gy,roughnessmap_pars_fragment:Hy,shadowmap_pars_fragment:Wy,shadowmap_pars_vertex:Xy,shadowmap_vertex:qy,shadowmask_pars_fragment:Yy,skinbase_vertex:Zy,skinning_pars_vertex:Jy,skinning_vertex:$y,skinnormal_vertex:Ky,specularmap_fragment:jy,specularmap_pars_fragment:Qy,tonemapping_fragment:tv,tonemapping_pars_fragment:ev,transmission_fragment:nv,transmission_pars_fragment:iv,uv_pars_fragment:sv,uv_pars_vertex:rv,uv_vertex:ov,worldpos_vertex:av,background_vert:lv,background_frag:cv,backgroundCube_vert:uv,backgroundCube_frag:hv,cube_vert:fv,cube_frag:dv,depth_vert:pv,depth_frag:mv,distance_vert:gv,distance_frag:xv,equirect_vert:_v,equirect_frag:yv,linedashed_vert:vv,linedashed_frag:Mv,meshbasic_vert:Sv,meshbasic_frag:bv,meshlambert_vert:Tv,meshlambert_frag:wv,meshmatcap_vert:Av,meshmatcap_frag:Ev,meshnormal_vert:Cv,meshnormal_frag:Rv,meshphong_vert:Pv,meshphong_frag:Iv,meshphysical_vert:Lv,meshphysical_frag:Nv,meshtoon_vert:Dv,meshtoon_frag:Uv,points_vert:Fv,points_frag:Bv,shadow_vert:Ov,shadow_frag:zv,sprite_vert:kv,sprite_frag:Vv},Ct={common:{diffuse:{value:new ee(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qt}},envmap:{envMap:{value:null},envMapRotation:{value:new Qt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qt},normalScale:{value:new Et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ee(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ee(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0},uvTransform:{value:new Qt}},sprite:{diffuse:{value:new ee(16777215)},opacity:{value:1},center:{value:new Et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}}},Qi={basic:{uniforms:kn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.fog]),vertexShader:ce.meshbasic_vert,fragmentShader:ce.meshbasic_frag},lambert:{uniforms:kn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new ee(0)},envMapIntensity:{value:1}}]),vertexShader:ce.meshlambert_vert,fragmentShader:ce.meshlambert_frag},phong:{uniforms:kn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new ee(0)},specular:{value:new ee(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ce.meshphong_vert,fragmentShader:ce.meshphong_frag},standard:{uniforms:kn([Ct.common,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.roughnessmap,Ct.metalnessmap,Ct.fog,Ct.lights,{emissive:{value:new ee(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag},toon:{uniforms:kn([Ct.common,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.gradientmap,Ct.fog,Ct.lights,{emissive:{value:new ee(0)}}]),vertexShader:ce.meshtoon_vert,fragmentShader:ce.meshtoon_frag},matcap:{uniforms:kn([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,{matcap:{value:null}}]),vertexShader:ce.meshmatcap_vert,fragmentShader:ce.meshmatcap_frag},points:{uniforms:kn([Ct.points,Ct.fog]),vertexShader:ce.points_vert,fragmentShader:ce.points_frag},dashed:{uniforms:kn([Ct.common,Ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ce.linedashed_vert,fragmentShader:ce.linedashed_frag},depth:{uniforms:kn([Ct.common,Ct.displacementmap]),vertexShader:ce.depth_vert,fragmentShader:ce.depth_frag},normal:{uniforms:kn([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,{opacity:{value:1}}]),vertexShader:ce.meshnormal_vert,fragmentShader:ce.meshnormal_frag},sprite:{uniforms:kn([Ct.sprite,Ct.fog]),vertexShader:ce.sprite_vert,fragmentShader:ce.sprite_frag},background:{uniforms:{uvTransform:{value:new Qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ce.background_vert,fragmentShader:ce.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qt}},vertexShader:ce.backgroundCube_vert,fragmentShader:ce.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ce.cube_vert,fragmentShader:ce.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ce.equirect_vert,fragmentShader:ce.equirect_frag},distance:{uniforms:kn([Ct.common,Ct.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ce.distance_vert,fragmentShader:ce.distance_frag},shadow:{uniforms:kn([Ct.lights,Ct.fog,{color:{value:new ee(0)},opacity:{value:1}}]),vertexShader:ce.shadow_vert,fragmentShader:ce.shadow_frag}};Qi.physical={uniforms:kn([Qi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qt},clearcoatNormalScale:{value:new Et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Qt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qt},sheen:{value:0},sheenColor:{value:new ee(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qt},transmissionSamplerSize:{value:new Et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qt},attenuationDistance:{value:0},attenuationColor:{value:new ee(0)},specularColor:{value:new ee(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qt},anisotropyVector:{value:new Et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qt}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag};var Lu={r:0,b:0,g:0},Gv=new jt,a0=new Qt;a0.set(-1,0,0,0,1,0,0,0,1);function Hv(i,t,e,n,s,r){let o=new ee(0),a=s===!0?0:1,l,c,u=null,d=0,h=null;function f(y){let M=y.isScene===!0?y.background:null;if(M&&M.isTexture){let v=y.backgroundBlurriness>0;M=t.get(M,v)}return M}function m(y){let M=!1,v=f(y);v===null?p(o,a):v&&v.isColor&&(p(v,1),M=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(y,M){let v=f(M);v&&v.isCubeTexture?(c===void 0&&(c=new Ie(new $i(1,1,1),new ei({name:"BackgroundCubeMaterial",uniforms:Tr(Qi.backgroundCube.uniforms),vertexShader:Qi.backgroundCube.vertexShader,fragmentShader:Qi.backgroundCube.fragmentShader,side:Cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,T,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Gv.makeRotationFromEuler(M.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(a0),c.material.toneMapped=fe.getTransfer(v.colorSpace)!==Te,(u!==v||d!==v.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=v,d=v.version,h=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Ie(new Ms(2,2),new ei({name:"BackgroundMaterial",uniforms:Tr(Qi.background.uniforms),vertexShader:Qi.background.vertexShader,fragmentShader:Qi.background.fragmentShader,side:Pi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=fe.getTransfer(v.colorSpace)!==Te,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||d!==v.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=v,d=v.version,h=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,M){y.getRGB(Lu,id(i)),e.buffers.color.setClear(Lu.r,Lu.g,Lu.b,M,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,M=1){o.set(y),a=M,p(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,p(o,a)},render:m,addToRenderList:x,dispose:g}}function Wv(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,o=!1;function a(L,C,F,I,k){let q=!1,Y=d(L,I,F,C);r!==Y&&(r=Y,c(r.object)),q=f(L,I,F,k),q&&m(L,I,F,k),k!==null&&t.update(k,i.ELEMENT_ARRAY_BUFFER),(q||o)&&(o=!1,v(L,C,F,I),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function l(){return i.createVertexArray()}function c(L){return i.bindVertexArray(L)}function u(L){return i.deleteVertexArray(L)}function d(L,C,F,I){let k=I.wireframe===!0,q=n[C.id];q===void 0&&(q={},n[C.id]=q);let Y=L.isInstancedMesh===!0?L.id:0,rt=q[Y];rt===void 0&&(rt={},q[Y]=rt);let Z=rt[F.id];Z===void 0&&(Z={},rt[F.id]=Z);let K=Z[k];return K===void 0&&(K=h(l()),Z[k]=K),K}function h(L){let C=[],F=[],I=[];for(let k=0;k<e;k++)C[k]=0,F[k]=0,I[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:F,attributeDivisors:I,object:L,attributes:{},index:null}}function f(L,C,F,I){let k=r.attributes,q=C.attributes,Y=0,rt=F.getAttributes();for(let Z in rt)if(rt[Z].location>=0){let Q=k[Z],Rt=q[Z];if(Rt===void 0&&(Z==="instanceMatrix"&&L.instanceMatrix&&(Rt=L.instanceMatrix),Z==="instanceColor"&&L.instanceColor&&(Rt=L.instanceColor)),Q===void 0||Q.attribute!==Rt||Rt&&Q.data!==Rt.data)return!0;Y++}return r.attributesNum!==Y||r.index!==I}function m(L,C,F,I){let k={},q=C.attributes,Y=0,rt=F.getAttributes();for(let Z in rt)if(rt[Z].location>=0){let Q=q[Z];Q===void 0&&(Z==="instanceMatrix"&&L.instanceMatrix&&(Q=L.instanceMatrix),Z==="instanceColor"&&L.instanceColor&&(Q=L.instanceColor));let Rt={};Rt.attribute=Q,Q&&Q.data&&(Rt.data=Q.data),k[Z]=Rt,Y++}r.attributes=k,r.attributesNum=Y,r.index=I}function x(){let L=r.newAttributes;for(let C=0,F=L.length;C<F;C++)L[C]=0}function p(L){g(L,0)}function g(L,C){let F=r.newAttributes,I=r.enabledAttributes,k=r.attributeDivisors;F[L]=1,I[L]===0&&(i.enableVertexAttribArray(L),I[L]=1),k[L]!==C&&(i.vertexAttribDivisor(L,C),k[L]=C)}function y(){let L=r.newAttributes,C=r.enabledAttributes;for(let F=0,I=C.length;F<I;F++)C[F]!==L[F]&&(i.disableVertexAttribArray(F),C[F]=0)}function M(L,C,F,I,k,q,Y){Y===!0?i.vertexAttribIPointer(L,C,F,k,q):i.vertexAttribPointer(L,C,F,I,k,q)}function v(L,C,F,I){x();let k=I.attributes,q=F.getAttributes(),Y=C.defaultAttributeValues;for(let rt in q){let Z=q[rt];if(Z.location>=0){let K=k[rt];if(K===void 0&&(rt==="instanceMatrix"&&L.instanceMatrix&&(K=L.instanceMatrix),rt==="instanceColor"&&L.instanceColor&&(K=L.instanceColor)),K!==void 0){let Q=K.normalized,Rt=K.itemSize,Zt=t.get(K);if(Zt===void 0)continue;let et=Zt.buffer,vt=Zt.type,Mt=Zt.bytesPerElement,Vt=vt===i.INT||vt===i.UNSIGNED_INT||K.gpuType===$c;if(K.isInterleavedBufferAttribute){let At=K.data,Kt=At.isInterleavedBuffer===!0?At.stride:At.itemSize,Ne=K.offset;if(At.isInstancedInterleavedBuffer||At.isInstancedBufferAttribute){for(let Ot=0;Ot<Z.locationSize;Ot++)g(Z.location+Ot,At.meshPerAttribute);L.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=At.meshPerAttribute*At.count)}else for(let Ot=0;Ot<Z.locationSize;Ot++)p(Z.location+Ot);i.bindBuffer(i.ARRAY_BUFFER,et);for(let Ot=0;Ot<Z.locationSize;Ot++)M(Z.location+Ot,Rt/Z.locationSize,vt,Q,Kt*Mt,(Ne+Rt/Z.locationSize*Ot)*Mt,Vt)}else{if(K.isInstancedBufferAttribute){for(let At=0;At<Z.locationSize;At++)g(Z.location+At,K.meshPerAttribute);L.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let At=0;At<Z.locationSize;At++)p(Z.location+At);i.bindBuffer(i.ARRAY_BUFFER,et);for(let At=0;At<Z.locationSize;At++)M(Z.location+At,Rt/Z.locationSize,vt,Q,Rt*Mt,Rt/Z.locationSize*At*Mt,Vt)}}else if(Y!==void 0){let Q=Y[rt];if(Q!==void 0)switch(Q.length){case 2:i.vertexAttrib2fv(Z.location,Q);break;case 3:i.vertexAttrib3fv(Z.location,Q);break;case 4:i.vertexAttrib4fv(Z.location,Q);break;default:i.vertexAttrib1fv(Z.location,Q)}}}}y()}function b(){P();for(let L in n){let C=n[L];for(let F in C){let I=C[F];for(let k in I){let q=I[k];for(let Y in q)u(q[Y].object),delete q[Y];delete I[k]}}delete n[L]}}function T(L){if(n[L.id]===void 0)return;let C=n[L.id];for(let F in C){let I=C[F];for(let k in I){let q=I[k];for(let Y in q)u(q[Y].object),delete q[Y];delete I[k]}}delete n[L.id]}function _(L){for(let C in n){let F=n[C];for(let I in F){let k=F[I];if(k[L.id]===void 0)continue;let q=k[L.id];for(let Y in q)u(q[Y].object),delete q[Y];delete k[L.id]}}}function S(L){for(let C in n){let F=n[C],I=L.isInstancedMesh===!0?L.id:0,k=F[I];if(k!==void 0){for(let q in k){let Y=k[q];for(let rt in Y)u(Y[rt].object),delete Y[rt];delete k[q]}delete F[I],Object.keys(F).length===0&&delete n[C]}}}function P(){E(),o=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:E,dispose:b,releaseStatesOfGeometry:T,releaseStatesOfObject:S,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:p,disableUnusedAttributes:y}}function Xv(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),e.update(c,n,u))}function a(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let f=0;f<u;f++)h+=c[f];e.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function qv(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(_){return!(_!==li&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let S=_===Ii&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==zn&&_!==ai&&!S&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(Ht("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Ht("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Ht("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:v,maxSamples:b,samples:T}}function Yv(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Xn,a=new Qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let f=d.length!==0||h||n!==0||s;return s=h,n=d.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){e=u(d,h,0)},this.setState=function(d,h,f){let m=d.clippingPlanes,x=d.clipIntersection,p=d.clipShadows,g=i.get(d);if(!s||m===null||m.length===0||r&&!p)r?u(null):c();else{let y=r?0:n,M=y*4,v=g.clippingState||null;l.value=v,v=u(m,h,M,f);for(let b=0;b!==M;++b)v[b]=e[b];g.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(d,h,f,m){let x=d!==null?d.length:0,p=null;if(x!==0){if(p=l.value,m!==!0||p===null){let g=f+x*4,y=h.matrixWorldInverse;a.getNormalMatrix(y),(p===null||p.length<g)&&(p=new Float32Array(g));for(let M=0,v=f;M!==x;++M,v+=4)o.copy(d[M]).applyMatrix4(y,a),o.normal.toArray(p,v),p[v+3]=o.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}var za=class extends En{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new da(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new $i(5,5,5),r=new ei({name:"CubemapFromEquirect",uniforms:Tr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Cn,blending:vr});r.uniforms.tEquirect.value=e;let o=new Ie(s,r),a=e.minFilter;return e.minFilter===bs&&(e.minFilter=je),new uo(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},zm=256,Zv=3,Jv=20,l0=256,c0=16,$v=3,Kv=new N,jv=new ee,Du=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new uo(1,10,null),this._boxMesh=new Ie(new $i(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Kv}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,h=l.autoClearColor,f=l.autoClearDepth,m=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(jv));let p=new uo(n,s,u);return p.position.copy(a),p.update(l,t),l.autoClear=d,l.autoClearColor=h,l.autoClearDepth=f,l.autoClearStencil=m,t.background=x,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Gm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Vm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(zm,Dm(t))}_fromTexture(t,e){t.mapping===Sr||t.mapping===po?this._setSize(t.image.length===0?zm:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=km(t,!1,!1),n=Math.log2(t)-Zv;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=km(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Sr||t.mapping===po?(this._cubemapMaterial===null&&(this._cubemapMaterial=Gm()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Vm()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Qv(),this._integrationMaterial=t1());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/c0);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-$v)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(l0*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=e1());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function km(i,t,e){return new za(i,{minFilter:bs,generateMipmaps:t,type:Ii,colorSpace:ra,depthBuffer:e})}function Va(i,t,e){return new ei({name:i,uniforms:t,vertexShader:ce.cube_vert,fragmentShader:e,side:Cn,blending:vr,depthTest:!1,depthWrite:!1})}function Qv(){return Va("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${l0}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function t1(){return Va("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:c0}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function e1(){return Va("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Jv}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Vm(){return Va("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Gm(){return Va("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function n1(i){let t=new WeakMap,e=new WeakMap,n=null;function s(h,f=!1){return h==null?null:f?o(h):r(h)}function r(h){if(h&&h.isTexture){let f=h.mapping;if(f===mo||f===Zc)if(t.has(h)){let m=t.get(h).texture;return a(m,h.mapping)}else{let m=h.image;if(m&&m.height>0){let x=new za(m.height);return x.fromEquirectangularTexture(i,h),t.set(h,x),h.addEventListener("dispose",c),a(x.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let f=h.mapping,m=f===mo||f===Zc,x=f===Sr||f===po;if(m||x){let p=e.get(h),g=p!==void 0?p.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==g)return n===null&&(n=new Du(i)),p=m?n.fromEquirectangular(h,p):n.fromCubemap(h,p),p.texture.pmremVersion=h.pmremVersion,e.set(h,p),p.texture;if(p!==void 0)return p.texture;{let y=h.image;return m&&y&&y.height>0||x&&y&&l(y)?(n===null&&(n=new Du(i)),p=m?n.fromEquirectangular(h):n.fromCubemap(h),p.texture.pmremVersion=h.pmremVersion,e.set(h,p),h.addEventListener("dispose",u),p.texture):null}}}return h}function a(h,f){return f===mo?h.mapping=Sr:f===Zc&&(h.mapping=po),h}function l(h){let f=0,m=6;for(let x=0;x<m;x++)h[x]!==void 0&&f++;return f===m}function c(h){let f=h.target;f.removeEventListener("dispose",c);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function u(h){let f=h.target;f.removeEventListener("dispose",u);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function i1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&mr("WebGLRenderer: "+n+" extension not supported."),s}}}function s1(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(m=>delete s[m]);function a(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let p in m.attributes)t.remove(m.attributes[p]);m.removeEventListener("dispose",a),delete s[m.id],o.unregister(m);let x=r.get(m);x&&(t.remove(x),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),e.memory.geometries++),x}function u(m){let x=m.attributes;for(let p in x)t.update(x[p],i.ARRAY_BUFFER)}function d(m){let x=m.index,p=m.attributes.position,g=0;if(p===void 0)return;let y=x!==null?x.array.length:p.array.length/3-1,M=p.count>=65535?ua:ca,v=new M(Math.ceil(y/3)*6,1),b=v.array;if(x!==null){let _=x.array;g=x.version;for(let S=0,P=0;S<y;S+=3){let E=_[S+0],L=_[S+1],C=_[S+2];b[P++]=E,b[P++]=L,b[P++]=L,b[P++]=C,b[P++]=C,b[P++]=E}}else{g=p.version;for(let _=0,S=0;_<y;_+=3){let P=_+0,E=_+1,L=_+2;b[S++]=P,b[S++]=E,b[S++]=E,b[S++]=L,b[S++]=L,b[S++]=P}}v.version=g;let T=r.get(m);T&&t.remove(T),r.set(m,v)}function h(m){let x=r.get(m);if(x){let p=m.index;p!==null&&x.version<p.version&&d(m)}else d(m);return r.get(m)}function f(){for(let m in s){let x=s[m].deref();x!==void 0&&l(x)}}return{get:c,update:u,getWireframeAttribute:h,dispose:f}}function r1(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,h){i.drawElements(n,h,r,d*o),e.update(h,n,1)}function c(d,h,f){f!==0&&(i.drawElementsInstanced(n,h,r,d*o,f),e.update(h,n,f))}function u(d,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,d,0,f);let x=0;for(let p=0;p<f;p++)x+=h[p];e.update(x,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function o1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:$t("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function a1(i,t,e){let n=new WeakMap,s=new qe;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0,h=n.get(a);if(h===void 0||h.count!==d){let P=function(){_.dispose(),n.delete(a),a.removeEventListener("dispose",P)};h!==void 0&&h.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],M=0;f===!0&&(M=1),m===!0&&(M=2),x===!0&&(M=3);let v=a.attributes.position.count*M,b=1;v>t.maxTextureSize&&(b=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let T=new Float32Array(v*b*4*d),_=new la(T,v,b,d);_.type=ai,_.needsUpdate=!0;let S=M*4;for(let E=0;E<d;E++){let L=p[E],C=g[E],F=y[E],I=v*b*4*E;for(let k=0;k<L.count;k++){let q=k*S;f===!0&&(s.fromBufferAttribute(L,k),T[I+q+0]=s.x,T[I+q+1]=s.y,T[I+q+2]=s.z,T[I+q+3]=0),m===!0&&(s.fromBufferAttribute(C,k),T[I+q+4]=s.x,T[I+q+5]=s.y,T[I+q+6]=s.z,T[I+q+7]=0),x===!0&&(s.fromBufferAttribute(F,k),T[I+q+8]=s.x,T[I+q+9]=s.y,T[I+q+10]=s.z,T[I+q+11]=F.itemSize===4?s.w:1)}}h={count:d,texture:_,size:new Et(v,b)},n.set(a,h),a.addEventListener("dispose",P)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let m=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function l1(i,t,e,n,s){let r=new WeakMap;function o(c){let u=s.render.frame,d=c.geometry,h=t.get(c,d);if(r.get(h)!==u&&(t.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return h}function a(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:o,dispose:a}}var c1={[Df]:"LINEAR_TONE_MAPPING",[Uf]:"REINHARD_TONE_MAPPING",[Ff]:"CINEON_TONE_MAPPING",[Bf]:"ACES_FILMIC_TONE_MAPPING",[zf]:"AGX_TONE_MAPPING",[kf]:"NEUTRAL_TONE_MAPPING",[Of]:"CUSTOM_TONE_MAPPING"};function u1(i,t,e,n,s,r){let o=new En(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new Qe;u.setAttribute("position",new Ee([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Ee([0,2,0,0,2,0],2));let d=new Nc({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),h=new Ie(u,d),f=new Ss(-1,1,1,-1,0,1),m=null,x=null,p=!1,g,y=null,M=[],v=!1;this.setSize=function(b,T){o.setSize(b,T),a!==null&&a.setSize(b,T),l!==null&&l.setSize(b,T);for(let _=0;_<M.length;_++){let S=M[_];S.setSize&&S.setSize(b,T)}},this.setEffects=function(b){M=b,v=M.length>0&&M[0].isRenderPass===!0;let T=o.width,_=o.height;M.length>0&&a===null&&(a=new En(T,_,{type:Ii,depthBuffer:!1,stencilBuffer:!1}),l=new En(T,_,{type:Ii,depthBuffer:!1,stencilBuffer:!1}));let S=s===!0&&M.some(P=>P.needsDepthTexture===!0);S!==(o.depthTexture!==null)&&(S===!0&&c===null&&(c=new Ri(T,_),r===!0&&(c.format=Ts,c.type=br)),o.dispose(),o.depthTexture=S?c:null,o.resolveDepthBuffer=S,o.storeMultisampledDepthBuffer=S);for(let P=0;P<M.length;P++){let E=M[P];E.setSize&&E.setSize(T,_),S&&E.needsDepthTexture===!0&&E.setDepthTexture&&E.setDepthTexture(c)}},this.begin=function(b,T){if(p||b.toneMapping===Ki&&M.length===0)return!1;if(y=T,T!==null){let _=T.width,S=T.height;(o.width!==_||o.height!==S)&&this.setSize(_,S)}return v===!1&&b.setRenderTarget(o),g=b.toneMapping,b.toneMapping=Ki,!0},this.hasRenderPass=function(){return v},this.end=function(b,T){b.toneMapping=g,p=!0;let _=o,S=a;for(let P=0;P<M.length;P++){let E=M[P];E.enabled!==!1&&(E.render(b,S,_,T),E.needsSwap!==!1&&(_=S,S=S===a?l:a))}if(m!==b.outputColorSpace||x!==b.toneMapping){m=b.outputColorSpace,x=b.toneMapping,d.defines={},fe.getTransfer(m)===Te&&(d.defines.SRGB_TRANSFER="");let P=c1[x];P&&(d.defines[P]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=_.texture,b.setRenderTarget(y),b.render(h,f),y=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var u0=new mn,h0=new Ri(1,1),f0=new ma(1),d0=new la,p0=new xr,m0=new da,Hm=[],Wm=[],Xm=new Float32Array(16),qm=new Float32Array(9),Ym=new Float32Array(4);function yo(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Hm[s];if(r===void 0&&(r=new Float32Array(s),Hm[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function gn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function xn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Uu(i,t){let e=Wm[t];e===void 0&&(e=new Int32Array(t),Wm[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function h1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function f1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(gn(e,t))return;i.uniform2fv(this.addr,t),xn(e,t)}}function d1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(gn(e,t))return;i.uniform3fv(this.addr,t),xn(e,t)}}function p1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(gn(e,t))return;i.uniform4fv(this.addr,t),xn(e,t)}}function m1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(gn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),xn(e,t)}else{if(gn(e,n))return;Ym.set(n),i.uniformMatrix2fv(this.addr,!1,Ym),xn(e,n)}}function g1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(gn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),xn(e,t)}else{if(gn(e,n))return;qm.set(n),i.uniformMatrix3fv(this.addr,!1,qm),xn(e,n)}}function x1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(gn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),xn(e,t)}else{if(gn(e,n))return;Xm.set(n),i.uniformMatrix4fv(this.addr,!1,Xm),xn(e,n)}}function _1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function y1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(gn(e,t))return;i.uniform2iv(this.addr,t),xn(e,t)}}function v1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(gn(e,t))return;i.uniform3iv(this.addr,t),xn(e,t)}}function M1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(gn(e,t))return;i.uniform4iv(this.addr,t),xn(e,t)}}function S1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function b1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(gn(e,t))return;i.uniform2uiv(this.addr,t),xn(e,t)}}function T1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(gn(e,t))return;i.uniform3uiv(this.addr,t),xn(e,t)}}function w1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(gn(e,t))return;i.uniform4uiv(this.addr,t),xn(e,t)}}function Fu(i){return i.version===0&&(i.compareFunction=jf,i.needsUpdate=!0),i}function A1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Fu(h0):r=u0,e.setTexture2D(t||r,s)}function E1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||p0,s)}function C1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Fu(f0):r=m0,e.setTextureCube(t||r,s)}function R1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||d0,s)}function P1(i){switch(i){case 5126:return h1;case 35664:return f1;case 35665:return d1;case 35666:return p1;case 35674:return m1;case 35675:return g1;case 35676:return x1;case 5124:case 35670:return _1;case 35667:case 35671:return y1;case 35668:case 35672:return v1;case 35669:case 35673:return M1;case 5125:return S1;case 36294:return b1;case 36295:return T1;case 36296:return w1;case 35678:case 36198:case 36298:case 36306:case 35682:return A1;case 35679:case 36299:case 36307:return E1;case 35680:case 36300:case 36308:case 36293:return C1;case 36289:case 36303:case 36311:case 36292:return R1}}function I1(i,t){i.uniform1fv(this.addr,t)}function L1(i,t){let e=yo(t,this.size,2);i.uniform2fv(this.addr,e)}function N1(i,t){let e=yo(t,this.size,3);i.uniform3fv(this.addr,e)}function D1(i,t){let e=yo(t,this.size,4);i.uniform4fv(this.addr,e)}function U1(i,t){let e=yo(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function F1(i,t){let e=yo(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function B1(i,t){let e=yo(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function O1(i,t){i.uniform1iv(this.addr,t)}function z1(i,t){i.uniform2iv(this.addr,t)}function k1(i,t){i.uniform3iv(this.addr,t)}function V1(i,t){i.uniform4iv(this.addr,t)}function G1(i,t){i.uniform1uiv(this.addr,t)}function H1(i,t){i.uniform2uiv(this.addr,t)}function W1(i,t){i.uniform3uiv(this.addr,t)}function X1(i,t){i.uniform4uiv(this.addr,t)}function q1(i,t,e){let n=this.cache,s=t.length,r=Uu(e,s);gn(n,r)||(i.uniform1iv(this.addr,r),xn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Fu(h0):o=u0;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function Y1(i,t,e){let n=this.cache,s=t.length,r=Uu(e,s);gn(n,r)||(i.uniform1iv(this.addr,r),xn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||p0,r[o])}function Z1(i,t,e){let n=this.cache,s=t.length,r=Uu(e,s);gn(n,r)||(i.uniform1iv(this.addr,r),xn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Fu(f0):o=m0;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function J1(i,t,e){let n=this.cache,s=t.length,r=Uu(e,s);gn(n,r)||(i.uniform1iv(this.addr,r),xn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||d0,r[o])}function $1(i){switch(i){case 5126:return I1;case 35664:return L1;case 35665:return N1;case 35666:return D1;case 35674:return U1;case 35675:return F1;case 35676:return B1;case 5124:case 35670:return O1;case 35667:case 35671:return z1;case 35668:case 35672:return k1;case 35669:case 35673:return V1;case 5125:return G1;case 36294:return H1;case 36295:return W1;case 36296:return X1;case 35678:case 36198:case 36298:case 36306:case 35682:return q1;case 35679:case 36299:case 36307:return Y1;case 35680:case 36300:case 36308:case 36293:return Z1;case 36289:case 36303:case 36311:case 36292:return J1}}var cd=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=P1(e.type)}},ud=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=$1(e.type)}},hd=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},ad=/(\w+)(\])?(\[|\.)?/g;function Zm(i,t){i.seq.push(t),i.map[t.id]=t}function K1(i,t,e){let n=i.name,s=n.length;for(ad.lastIndex=0;;){let r=ad.exec(n),o=ad.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Zm(e,c===void 0?new cd(a,i,t):new ud(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new hd(a),Zm(e,d)),e=d}}}var xo=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);K1(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Jm(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var j1=37297,Q1=0;function tM(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var $m=new Qt;function eM(i){fe._getMatrix($m,fe.workingColorSpace,i);let t=`mat3( ${$m.elements.map(e=>e.toFixed(4))} )`;switch(fe.getTransfer(i)){case oa:return[t,"LinearTransferOETF"];case Te:return[t,"sRGBTransferOETF"];default:return Ht("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Km(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+tM(i.getShaderSource(t),a)}else return r}function nM(i,t){let e=eM(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var iM={[Df]:"Linear",[Uf]:"Reinhard",[Ff]:"Cineon",[Bf]:"ACESFilmic",[zf]:"AgX",[kf]:"Neutral",[Of]:"Custom"};function sM(i,t){let e=iM[t];return e===void 0?(Ht("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Nu=new N;function rM(){fe.getLuminanceCoefficients(Nu);let i=Nu.x.toFixed(4),t=Nu.y.toFixed(4),e=Nu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function oM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Oa).join(`
`)}function aM(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function lM(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Oa(i){return i!==""}function jm(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Qm(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var cM=/^[ \t]*#include +<([\w\d./]+)>/gm;function fd(i){return i.replace(cM,uM)}function uM(i,t){let e=ce[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return fd(e)}var hM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function t0(i){return i.replace(hM,fM)}function fM(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function e0(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var dM={[Ea]:"SHADOWMAP_TYPE_PCF",[ho]:"SHADOWMAP_TYPE_VSM"};function pM(i){return dM[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var mM={[po]:"ENVMAP_MODE_REFRACTION"};function gM(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":mM[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var xM={[Nf]:"ENVMAP_BLENDING_MULTIPLY",[_m]:"ENVMAP_BLENDING_MIX",[ym]:"ENVMAP_BLENDING_ADD"};function _M(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":xM[i.combine]||"ENVMAP_BLENDING_NONE"}function yM(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=pM(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=gM(e),d=_M(e),h=oM(e),f=aM(r),m=s.createProgram(),x,p,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Oa).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Oa).join(`
`),p.length>0&&(p+=`
`)):(x=[e0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Oa).join(`
`),p=[e0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ki?"#define TONE_MAPPING":"",e.toneMapping!==Ki?ce.tonemapping_pars_fragment:"",e.toneMapping!==Ki?sM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ce.colorspace_pars_fragment,nM("linearToOutputTexel",e.outputColorSpace),rM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Oa).join(`
`)),o=fd(o),o=jm(o,e),o=Qm(o,e),a=fd(a),a=jm(a,e),a=Qm(a,e),o=t0(o),a=t0(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",e.glslVersion===Qf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Qf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=g+x+o,M=g+p+a,v=Jm(s,s.VERTEX_SHADER,y),b=Jm(s,s.FRAGMENT_SHADER,M);s.attachShader(m,v),s.attachShader(m,b),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function T(E){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(m)||"",C=s.getShaderInfoLog(v)||"",F=s.getShaderInfoLog(b)||"",I=L.trim(),k=C.trim(),q=F.trim(),Y=!0,rt=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(Y=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,v,b);else{let Z=Km(s,v,"vertex"),K=Km(s,b,"fragment");$t("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+I+`
`+Z+`
`+K)}else I!==""?Ht("WebGLProgram: Program Info Log:",I):(k===""||q==="")&&(rt=!1);rt&&(E.diagnostics={runnable:Y,programLog:I,vertexShader:{log:k,prefix:x},fragmentShader:{log:q,prefix:p}})}s.deleteShader(v),s.deleteShader(b),_=new xo(s,m),S=lM(s,m)}let _;this.getUniforms=function(){return _===void 0&&T(this),_};let S;this.getAttributes=function(){return S===void 0&&T(this),S};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(m,j1)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Q1++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=v,this.fragmentShader=b,this}var vM=0,dd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new pd(t),e.set(t,n)),n}},pd=class{constructor(t){this.id=vM++,this.code=t,this.usedTimes=0}};function MM(i){return i===qs||i===Da||i===Ua}function SM(i,t,e,n,s,r){let o=new io,a=new dd,l=new Set,c=[],u=new Map,d=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return l.add(_),_===0?"uv":`uv${_}`}function m(_,S,P,E,L,C){let F=E.fog,I=L.geometry,k=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?E.environment:null,q=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,Y=t.get(_.envMap||k,q),rt=h[_.type],Z=n.precision;_.precision!==null&&(Z=n.getMaxPrecision(_.precision),Z!==_.precision&&Ht("WebGLProgram.getParameters:",_.precision,"not supported, using",Z,"instead."));let K=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,Q=K!==void 0?K.length:0,Rt=0;I.morphAttributes.position!==void 0&&(Rt=1),I.morphAttributes.normal!==void 0&&(Rt=2),I.morphAttributes.color!==void 0&&(Rt=3);let Zt,et,vt,Mt;if(rt){let St=Qi[rt];Zt=St.vertexShader,et=St.fragmentShader}else{Zt=_.vertexShader,et=_.fragmentShader;let St=a.getVertexShaderStage(_),le=a.getFragmentShaderStage(_);a.update(_,St,le),vt=St.id,Mt=le.id}let Vt=i.getRenderTarget(),At=i.state.buffers.depth.getReversed(),Kt=L.isInstancedMesh===!0,Ne=L.isBatchedMesh===!0,Ot=!!_.map,he=!!_.matcap,Ae=!!Y,Lt=Ae&&Y.isPMREMTexture===!0,ze=!!_.aoMap,ke=!!_.lightMap,ae=!!_.bumpMap&&_.wireframe===!1,ge=!!_.normalMap,Pt=!!_.displacementMap,Je=!!_.emissiveMap,$e=!!_.metalnessMap,ve=!!_.roughnessMap,Ln=_.anisotropy>0,H=_.clearcoat>0,jn=_.diffuseRoughness>0,De=_.dispersion>0,ye=_.retroreflectivity>0,yt=_.iridescence>0,Ue=_.sheen>0,It=_.transmission>0,Gt=Ln&&!!_.anisotropyMap,D=H&&!!_.clearcoatMap,A=H&&!!_.clearcoatNormalMap,G=H&&!!_.clearcoatRoughnessMap,ot=jn&&!!_.diffuseRoughnessMap,nt=yt&&!!_.iridescenceMap,lt=yt&&!!_.iridescenceThicknessMap,gt=Ue&&!!_.sheenColorMap,tt=Ue&&!!_.sheenRoughnessMap,J=!!_.specularMap,xt=!!_.specularColorMap,B=!!_.specularIntensityMap,j=It&&!!_.transmissionMap,$=It&&!!_.thicknessMap,pt=!!_.gradientMap,ct=!!_.alphaMap,mt=_.alphaTest>0,Ut=!!_.alphaHash,ie=!!_.extensions,ut=Ki;_.toneMapped&&(Vt===null||Vt.isXRRenderTarget===!0)&&(ut=i.toneMapping);let zt=Lt?Y.isCompressedCubeTexture?Y.image[0].mipmaps:Y.mipmaps:null,oe={shaderID:rt,shaderType:_.type,shaderName:_.name,vertexShader:Zt,fragmentShader:et,defines:_.defines,customVertexShaderID:vt,customFragmentShaderID:Mt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:Z,batching:Ne,batchingColor:Ne&&L._colorsTexture!==null,instancing:Kt,instancingColor:Kt&&L.instanceColor!==null,instancingMorph:Kt&&L.morphTexture!==null,outputColorSpace:Vt===null?i.outputColorSpace:Vt.isXRRenderTarget===!0?Vt.texture.colorSpace:fe.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Ot,matcap:he,envMap:Ae,envMapMode:Ae&&Y.mapping,envMapPMREM:Lt,envMapMaxLod:Lt?zt.length-1:null,envMapSize:Lt?zt[0].width:null,aoMap:ze,lightMap:ke,bumpMap:ae,normalMap:ge,displacementMap:Pt,emissiveMap:Je,normalMapObjectSpace:ge&&_.normalMapType===Sm,normalMapTangentSpace:ge&&_.normalMapType===Iu,packedNormalMap:ge&&_.normalMapType===Iu&&MM(_.normalMap.format),metalnessMap:$e,roughnessMap:ve,anisotropy:Ln,anisotropyMap:Gt,clearcoat:H,clearcoatMap:D,clearcoatNormalMap:A,clearcoatRoughnessMap:G,diffuseRoughness:jn,diffuseRoughnessMap:ot,dispersion:De,retroreflection:ye,iridescence:yt,iridescenceMap:nt,iridescenceThicknessMap:lt,sheen:Ue,sheenColorMap:gt,sheenRoughnessMap:tt,specularMap:J,specularColorMap:xt,specularIntensityMap:B,transmission:It,transmissionMap:j,thicknessMap:$,gradientMap:pt,opaque:_.transparent===!1&&_.blending===fo&&_.alphaToCoverage===!1,alphaMap:ct,alphaTest:mt,alphaHash:Ut,combine:_.combine,mapUv:Ot&&f(_.map.channel),aoMapUv:ze&&f(_.aoMap.channel),lightMapUv:ke&&f(_.lightMap.channel),bumpMapUv:ae&&f(_.bumpMap.channel),normalMapUv:ge&&f(_.normalMap.channel),displacementMapUv:Pt&&f(_.displacementMap.channel),emissiveMapUv:Je&&f(_.emissiveMap.channel),metalnessMapUv:$e&&f(_.metalnessMap.channel),roughnessMapUv:ve&&f(_.roughnessMap.channel),anisotropyMapUv:Gt&&f(_.anisotropyMap.channel),clearcoatMapUv:D&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:A&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ot&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:nt&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:gt&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:tt&&f(_.sheenRoughnessMap.channel),specularMapUv:J&&f(_.specularMap.channel),specularColorMapUv:xt&&f(_.specularColorMap.channel),specularIntensityMapUv:B&&f(_.specularIntensityMap.channel),transmissionMapUv:j&&f(_.transmissionMap.channel),thicknessMapUv:$&&f(_.thicknessMap.channel),alphaMapUv:ct&&f(_.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(ge||Ln),vertexNormals:!!I.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!I.attributes.uv&&(Ot||ct),fog:!!F,useFog:_.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||I.attributes.normal===void 0&&ge===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:At,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:Rt,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:C.filter(St=>St.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:ut,decodeVideoTexture:Ot&&_.map.isVideoTexture===!0&&fe.getTransfer(_.map.colorSpace)===Te,decodeVideoTextureEmissive:Je&&_.emissiveMap.isVideoTexture===!0&&fe.getTransfer(_.emissiveMap.colorSpace)===Te,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===ni,flipSided:_.side===Cn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:ie&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ie&&_.extensions.multiDraw===!0||Ne)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return oe.vertexUv1s=l.has(1),oe.vertexUv2s=l.has(2),oe.vertexUv3s=l.has(3),l.clear(),oe}function x(_){let S=[];if(_.shaderID?S.push(_.shaderID):(S.push(_.customVertexShaderID),S.push(_.customFragmentShaderID)),_.defines!==void 0)for(let P in _.defines)S.push(P),S.push(_.defines[P]);return _.isRawShaderMaterial===!1&&(p(S,_),g(S,_),S.push(i.outputColorSpace)),S.push(_.customProgramCacheKey),S.join()}function p(_,S){_.push(S.precision),_.push(S.outputColorSpace),_.push(S.envMapMode),_.push(S.envMapPMREM),_.push(S.envMapMaxLod),_.push(S.envMapSize),_.push(S.mapUv),_.push(S.alphaMapUv),_.push(S.lightMapUv),_.push(S.aoMapUv),_.push(S.bumpMapUv),_.push(S.normalMapUv),_.push(S.displacementMapUv),_.push(S.emissiveMapUv),_.push(S.metalnessMapUv),_.push(S.roughnessMapUv),_.push(S.anisotropyMapUv),_.push(S.clearcoatMapUv),_.push(S.clearcoatNormalMapUv),_.push(S.clearcoatRoughnessMapUv),_.push(S.diffuseRoughnessMapUv),_.push(S.iridescenceMapUv),_.push(S.iridescenceThicknessMapUv),_.push(S.sheenColorMapUv),_.push(S.sheenRoughnessMapUv),_.push(S.specularMapUv),_.push(S.specularColorMapUv),_.push(S.specularIntensityMapUv),_.push(S.transmissionMapUv),_.push(S.thicknessMapUv),_.push(S.combine),_.push(S.fogExp2),_.push(S.sizeAttenuation),_.push(S.morphTargetsCount),_.push(S.numSunLights),_.push(S.numDirLights),_.push(S.numPointLights),_.push(S.numSpotLights),_.push(S.numSpotLightMaps),_.push(S.numHemiLights),_.push(S.numRectAreaLights),_.push(S.numSunLightShadows),_.push(S.numDirLightShadows),_.push(S.numPointLightShadows),_.push(S.numSpotLightShadows),_.push(S.numSpotLightShadowsWithMaps),_.push(S.numLightProbes),_.push(S.numLightProbeGrids),_.push(S.shadowMapType),_.push(S.toneMapping),_.push(S.numClippingPlanes),_.push(S.numClipIntersection),_.push(S.depthPacking)}function g(_,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function y(_){let S=h[_.type],P;if(S){let E=Qi[S];P=Fm.clone(E.uniforms)}else P=_.uniforms;return P}function M(_,S){let P=u.get(S);return P!==void 0?++P.usedTimes:(P=new yM(i,S,_,s),c.push(P),u.set(S,P)),P}function v(_){if(--_.usedTimes===0){let S=c.indexOf(_);c[S]=c[c.length-1],c.pop(),u.delete(_.cacheKey),_.destroy()}}function b(_){a.remove(_)}function T(){a.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:y,acquireProgram:M,releaseProgram:v,releaseShaderCache:b,programs:c,dispose:T}}function bM(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function TM(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function n0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function i0(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function a(h,f,m,x,p,g){let y=i[t];return y===void 0?(y={id:h.id,object:h,geometry:f,material:m,materialVariant:o(h),groupOrder:x,renderOrder:h.renderOrder,z:p,group:g},i[t]=y):(y.id=h.id,y.object=h,y.geometry=f,y.material=m,y.materialVariant=o(h),y.groupOrder=x,y.renderOrder=h.renderOrder,y.z=p,y.group=g),t++,y}function l(h,f,m,x,p,g,y){y.reversedDepth===!0&&(p=-p);let M=a(h,f,m,x,p,g);m.transmission>0?n.push(M):m.transparent===!0?s.push(M):e.push(M)}function c(h,f,m,x,p,g){let y=a(h,f,m,x,p,g);m.transmission>0?n.unshift(y):m.transparent===!0?s.unshift(y):e.unshift(y)}function u(h,f){e.length>1&&e.sort(h||TM),n.length>1&&n.sort(f||n0),s.length>1&&s.sort(f||n0)}function d(){for(let h=t,f=i.length;h<f;h++){let m=i[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:u}}function wM(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new i0,i.set(n,[o])):s>=r.length?(o=new i0,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function AM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new N,color:new ee};break;case"SpotLight":e={position:new N,direction:new N,color:new ee,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new ee,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new ee,groundColor:new ee};break;case"RectAreaLight":e={color:new ee,position:new N,halfWidth:new N,halfHeight:new N};break}return i[t.id]=e,e}}}function EM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var CM=0;function RM(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function PM(i){let t=new AM,e=EM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new N);let s=new N,r=new jt,o=new jt;function a(c){let u=0,d=0,h=0;for(let C=0;C<9;C++)n.probe[C].set(0,0,0);let f=0,m=0,x=0,p=0,g=0,y=0,M=0,v=0,b=0,T=0,_=0,S=0,P=0,E=0;c.sort(RM);for(let C=0,F=c.length;C<F;C++){let I=c[C],k=I.color,q=I.intensity,Y=I.distance,rt=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===qs?rt=I.shadow.map.texture:rt=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)u+=k.r*q,d+=k.g*q,h+=k.b*q;else if(I.isLightProbe){for(let Z=0;Z<9;Z++)n.probe[Z].addScaledVector(I.sh.coefficients[Z],q);E++}else if(I.isSunLight){let Z=t.get(I);if(Z.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let K=I.shadow,Q=e.get(I);Q.shadowIntensity=K.intensity,Q.shadowBias=K.bias,Q.shadowNormalBias=K.normalBias,Q.shadowRadius=K.radius,Q.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),n.sunShadow[m]=Q,n.sunShadowMap[m]=rt;let Rt=K.getViewportCount();for(let Zt=0;Zt<Rt;Zt++)n.sunShadowMatrix[x+Zt]=K.getMatrix(Zt),n.sunShadowCascade[x+Zt]=K._cascadeData[Zt];x+=Rt,m++}n.sun[f]=Z,f++}else if(I.isDirectionalLight){let Z=t.get(I);if(Z.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let K=I.shadow,Q=e.get(I);Q.shadowIntensity=K.intensity,Q.shadowBias=K.bias,Q.shadowNormalBias=K.normalBias,Q.shadowRadius=K.radius,Q.shadowMapSize=K.mapSize,n.directionalShadow[p]=Q,n.directionalShadowMap[p]=rt,n.directionalShadowMatrix[p]=I.shadow.matrix,b++}n.directional[p]=Z,p++}else if(I.isSpotLight){let Z=t.get(I);Z.position.setFromMatrixPosition(I.matrixWorld),Z.color.copy(k).multiplyScalar(q),Z.distance=Y,Z.coneCos=Math.cos(I.angle),Z.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),Z.decay=I.decay,n.spot[y]=Z;let K=I.shadow;if(I.map&&(n.spotLightMap[S]=I.map,S++,K.updateMatrices(I),I.castShadow&&P++),n.spotLightMatrix[y]=K.matrix,I.castShadow){let Q=e.get(I);Q.shadowIntensity=K.intensity,Q.shadowBias=K.bias,Q.shadowNormalBias=K.normalBias,Q.shadowRadius=K.radius,Q.shadowMapSize=K.mapSize,n.spotShadow[y]=Q,n.spotShadowMap[y]=rt,_++}y++}else if(I.isRectAreaLight){let Z=t.get(I);Z.color.copy(k).multiplyScalar(q),Z.halfWidth.set(I.width*.5,0,0),Z.halfHeight.set(0,I.height*.5,0),n.rectArea[M]=Z,M++}else if(I.isPointLight){let Z=t.get(I);if(Z.color.copy(I.color).multiplyScalar(I.intensity),Z.distance=I.distance,Z.decay=I.decay,I.castShadow){let K=I.shadow,Q=e.get(I);Q.shadowIntensity=K.intensity,Q.shadowBias=K.bias,Q.shadowNormalBias=K.normalBias,Q.shadowRadius=K.radius,Q.shadowMapSize=K.mapSize,Q.shadowCameraNear=K.camera.near,Q.shadowCameraFar=K.camera.far,n.pointShadow[g]=Q,n.pointShadowMap[g]=rt,n.pointShadowMatrix[g]=I.shadow.matrix,T++}n.point[g]=Z,g++}else if(I.isHemisphereLight){let Z=t.get(I);Z.skyColor.copy(I.color).multiplyScalar(q),Z.groundColor.copy(I.groundColor).multiplyScalar(q),n.hemi[v]=Z,v++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ct.LTC_FLOAT_1,n.rectAreaLTC2=Ct.LTC_FLOAT_2):(n.rectAreaLTC1=Ct.LTC_HALF_1,n.rectAreaLTC2=Ct.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=h;let L=n.hash;(L.sunLength!==f||L.directionalLength!==p||L.pointLength!==g||L.spotLength!==y||L.rectAreaLength!==M||L.hemiLength!==v||L.numSunShadows!==m||L.numDirectionalShadows!==b||L.numPointShadows!==T||L.numSpotShadows!==_||L.numSpotMaps!==S||L.numLightProbes!==E)&&(n.sun.length=f,n.directional.length=p,n.spot.length=y,n.rectArea.length=M,n.point.length=g,n.hemi.length=v,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+S-P,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=P,n.numLightProbes=E,L.sunLength=f,L.directionalLength=p,L.pointLength=g,L.spotLength=y,L.rectAreaLength=M,L.hemiLength=v,L.numSunShadows=m,L.numDirectionalShadows=b,L.numPointShadows=T,L.numSpotShadows=_,L.numSpotMaps=S,L.numLightProbes=E,n.version=CM++)}function l(c,u){let d=0,h=0,f=0,m=0,x=0,p=0,g=u.matrixWorldInverse;for(let y=0,M=c.length;y<M;y++){let v=c[y];if(v.isSunLight){let b=n.sun[d];b.direction.setFromMatrixPosition(v.matrixWorld),b.direction.transformDirection(g),d++}else if(v.isDirectionalLight){let b=n.directional[h];b.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),h++}else if(v.isSpotLight){let b=n.spot[m];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(g),b.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),m++}else if(v.isRectAreaLight){let b=n.rectArea[x];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(g),o.identity(),r.copy(v.matrixWorld),r.premultiply(g),o.extractRotation(r),b.halfWidth.set(v.width*.5,0,0),b.halfHeight.set(0,v.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),x++}else if(v.isPointLight){let b=n.point[f];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(g),f++}else if(v.isHemisphereLight){let b=n.hemi[p];b.direction.setFromMatrixPosition(v.matrixWorld),b.direction.transformDirection(g),p++}}}return{setup:a,setupView:l,state:n}}function s0(i){let t=new PM(i),e=[],n=[],s=[];function r(d){u.camera=d,e.length=0,n.length=0,s.length=0}function o(d){d.isLightProbeGrid?s.push(d):e.push(d)}function a(d){n.push(d)}function l(){t.setup(e),s.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function c(d){t.setupView(e,d)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function IM(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new s0(i),t.set(s,[a])):r>=o.length?(a=new s0(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var LM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,NM=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,DM=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],UM=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],r0=new jt,Ba=new N,ld=new N;function FM(i,t,e){let n=new vs,s=new Et,r=new Et,o=new qe,a=new Dc,l=new Uc,c={},u=e.maxTextureSize,d={[Pi]:Cn,[Cn]:Pi,[ni]:ni},h=new ei({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Et},radius:{value:4}},vertexShader:LM,fragmentShader:NM}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let m=new Qe;m.setAttribute("position",new Ke(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ie(m,h),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ea;let g=this.type;this.render=function(T,_,S){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;this.type===Qp&&(Ht("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ea);let P=i.getRenderTarget(),E=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),C=i.state;C.setBlending(vr),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let F=g!==this.type;F&&_.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(k=>k.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,k=T.length;I<k;I++){let q=T[I],Y=q.shadow;if(Y===void 0){Ht("WebGLShadowMap:",q,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;s.copy(Y.mapSize);let rt=Y.getFrameExtents();s.multiply(rt),r.copy(Y.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/rt.x),s.x=r.x*rt.x,Y.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/rt.y),s.y=r.y*rt.y,Y.mapSize.y=r.y));let Z=i.state.buffers.depth.getReversed();if(Y.camera._reversedDepth=Z,Y.map===null||F===!0){if(Y.map!==null&&(Y.map.depthTexture!==null&&(Y.map.depthTexture.dispose(),Y.map.depthTexture=null),Y.map.dispose()),this.type===ho){if(q.isPointLight){Ht("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Y.map=new En(s.x,s.y,{format:qs,type:Ii,minFilter:je,magFilter:je,generateMipmaps:!1}),Y.map.texture.name=q.name+".shadowMap",Y.map.depthTexture=new Ri(s.x,s.y,ai),Y.map.depthTexture.name=q.name+".shadowMapDepth",Y.map.depthTexture.format=xs,Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=Sn,Y.map.depthTexture.magFilter=Sn}else q.isPointLight?(Y.map=new za(s.x),Y.map.depthTexture=new ma(s.x,xi)):(Y.map=new En(s.x,s.y),Y.map.depthTexture=new Ri(s.x,s.y,xi)),Y.map.depthTexture.name=q.name+".shadowMap",Y.map.depthTexture.format=xs,this.type===Ea?(Y.map.depthTexture.compareFunction=Z?Kf:$f,Y.map.depthTexture.minFilter=je,Y.map.depthTexture.magFilter=je):(Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=Sn,Y.map.depthTexture.magFilter=Sn);Y.camera.updateProjectionMatrix()}Y.map.isWebGLCubeRenderTarget!==!0&&(Y.map.width!==s.x||Y.map.height!==s.y)&&Y.map.setSize(s.x,s.y);let K=Y.map.isWebGLCubeRenderTarget?6:Y.getViewportCount();q.isPointLight!==!0&&Y.updateMatrices(q,S);let Q=(Y.camera.layers.mask&4294967294)!==0?Y.camera.layers:S.layers;for(let Rt=0;Rt<K;Rt++){let Zt=Y.getCamera(Rt);if(q.isPointLight){let et=Y.camera,vt=Y.matrix,Mt=q.distance||et.far;Mt!==et.far&&(et.far=Mt,et.updateProjectionMatrix()),Ba.setFromMatrixPosition(q.matrixWorld),et.position.copy(Ba),ld.copy(et.position),ld.add(DM[Rt]),et.up.copy(UM[Rt]),et.lookAt(ld),et.updateMatrixWorld(),vt.makeTranslation(-Ba.x,-Ba.y,-Ba.z),r0.multiplyMatrices(et.projectionMatrix,et.matrixWorldInverse),Y._frustum.setFromProjectionMatrix(r0,et.coordinateSystem,et.reversedDepth)}if(Y.map.isWebGLCubeRenderTarget)i.setRenderTarget(Y.map,Rt),i.clear();else{Rt===0&&(i.setRenderTarget(Y.map),i.clear());let et=Y.getViewport(Rt);o.set(r.x*et.x,r.y*et.y,r.x*et.z,r.y*et.w),C.viewport(o)}n=Y.getFrustum(Rt),v(_,S,Zt,q,Q,this.type)}Y.isPointLightShadow!==!0&&this.type===ho&&y(Y,S),Y.needsUpdate=!1}g=this.type,p.needsUpdate=!1,i.setRenderTarget(P,E,L)};function y(T,_){let S=t.update(x);h.defines.VSM_SAMPLES!==T.blurSamples&&(h.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null?T.mapPass=new En(s.x,s.y,{format:qs,type:Ii}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),h.uniforms.shadow_pass.value=T.map.depthTexture,h.uniforms.resolution.value.set(T.map.width,T.map.height),h.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(_,null,S,h,x,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(_,null,S,f,x,null)}function M(T,_,S,P){let E=null,L=S.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(L!==void 0)E=L;else if(E=S.isPointLight===!0?l:a,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let C=E.uuid,F=_.uuid,I=c[C];I===void 0&&(I={},c[C]=I);let k=I[F];k===void 0&&(k=E.clone(),I[F]=k,_.addEventListener("dispose",b)),E=k}if(E.visible=_.visible,E.wireframe=_.wireframe,P===ho?E.side=_.shadowSide!==null?_.shadowSide:_.side:E.side=_.shadowSide!==null?_.shadowSide:d[_.side],E.alphaMap=_.alphaMap,E.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,E.map=_.map,E.clipShadows=_.clipShadows,E.clippingPlanes=_.clippingPlanes,E.clipIntersection=_.clipIntersection,E.displacementMap=_.displacementMap,E.displacementScale=_.displacementScale,E.displacementBias=_.displacementBias,E.wireframeLinewidth=_.wireframeLinewidth,E.linewidth=_.linewidth,S.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let C=i.properties.get(E);C.light=S}return E}function v(T,_,S,P,E,L){if(T.visible===!1)return;if(T.layers.test(E)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&L===ho)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,T.matrixWorld);let I=t.update(T),k=T.material;if(Array.isArray(k)){let q=I.groups;for(let Y=0,rt=q.length;Y<rt;Y++){let Z=q[Y],K=k[Z.materialIndex];if(K&&K.visible){let Q=M(T,K,P,L);T.onBeforeShadow(i,T,_,S,I,Q,Z),i.renderBufferDirect(S,null,I,Q,T,Z),T.onAfterShadow(i,T,_,S,I,Q,Z)}}}else if(k.visible){let q=M(T,k,P,L);T.onBeforeShadow(i,T,_,S,I,q,null),i.renderBufferDirect(S,null,I,q,T,null),T.onAfterShadow(i,T,_,S,I,q,null)}}let F=T.children;for(let I=0,k=F.length;I<k;I++)v(F[I],_,S,P,E,L)}function b(T){T.target.removeEventListener("dispose",b);for(let S in c){let P=c[S],E=T.target.uuid;E in P&&(P[E].dispose(),delete P[E])}}}function BM(i,t){function e(){let B=!1,j=new qe,$=null,pt=new qe(0,0,0,0);return{setMask:function(ct){$!==ct&&!B&&(i.colorMask(ct,ct,ct,ct),$=ct)},setLocked:function(ct){B=ct},setClear:function(ct,mt,Ut,ie,ut){ut===!0&&(ct*=ie,mt*=ie,Ut*=ie),j.set(ct,mt,Ut,ie),pt.equals(j)===!1&&(i.clearColor(ct,mt,Ut,ie),pt.copy(j))},reset:function(){B=!1,$=null,pt.set(-1,0,0,0)}}}function n(){let B=!1,j=!1,$=null,pt=null,ct=null;return{setReversed:function(mt){if(j!==mt){let Ut=t.get("EXT_clip_control");mt?Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.ZERO_TO_ONE_EXT):Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.NEGATIVE_ONE_TO_ONE_EXT),j=mt;let ie=ct;ct=null,this.setClear(ie)}},getReversed:function(){return j},setTest:function(mt){mt?At(i.DEPTH_TEST):Kt(i.DEPTH_TEST)},setMask:function(mt){$!==mt&&!B&&(i.depthMask(mt),$=mt)},setFunc:function(mt){if(j&&(mt=Nm[mt]),pt!==mt){switch(mt){case lc:i.depthFunc(i.NEVER);break;case cc:i.depthFunc(i.ALWAYS);break;case uc:i.depthFunc(i.LESS);break;case Qr:i.depthFunc(i.LEQUAL);break;case hc:i.depthFunc(i.EQUAL);break;case fc:i.depthFunc(i.GEQUAL);break;case dc:i.depthFunc(i.GREATER);break;case pc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}pt=mt}},setLocked:function(mt){B=mt},setClear:function(mt){ct!==mt&&(ct=mt,j&&(mt=1-mt),i.clearDepth(mt))},reset:function(){B=!1,$=null,pt=null,ct=null,j=!1}}}function s(){let B=!1,j=null,$=null,pt=null,ct=null,mt=null,Ut=null,ie=null,ut=null;return{setTest:function(zt){B||(zt?At(i.STENCIL_TEST):Kt(i.STENCIL_TEST))},setMask:function(zt){j!==zt&&!B&&(i.stencilMask(zt),j=zt)},setFunc:function(zt,oe,St){($!==zt||pt!==oe||ct!==St)&&(i.stencilFunc(zt,oe,St),$=zt,pt=oe,ct=St)},setOp:function(zt,oe,St){(mt!==zt||Ut!==oe||ie!==St)&&(i.stencilOp(zt,oe,St),mt=zt,Ut=oe,ie=St)},setLocked:function(zt){B=zt},setClear:function(zt){ut!==zt&&(i.clearStencil(zt),ut=zt)},reset:function(){B=!1,j=null,$=null,pt=null,ct=null,mt=null,Ut=null,ie=null,ut=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,u={},d={},h={},f=new WeakMap,m=[],x=null,p=!1,g=null,y=null,M=null,v=null,b=null,T=null,_=null,S=new ee(0,0,0),P=0,E=!1,L=null,C=null,F=null,I=null,k=null,q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Y=!1,rt=0,Z=i.getParameter(i.VERSION);Z.indexOf("WebGL")!==-1?(rt=parseFloat(/^WebGL (\d)/.exec(Z)[1]),Y=rt>=1):Z.indexOf("OpenGL ES")!==-1&&(rt=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),Y=rt>=2);let K=null,Q={},Rt=i.getParameter(i.SCISSOR_BOX),Zt=i.getParameter(i.VIEWPORT),et=new qe().fromArray(Rt),vt=new qe().fromArray(Zt);function Mt(B,j,$,pt){let ct=new Uint8Array(4),mt=i.createTexture();i.bindTexture(B,mt),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ut=0;Ut<$;Ut++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(j,0,i.RGBA,1,1,pt,0,i.RGBA,i.UNSIGNED_BYTE,ct):i.texImage2D(j+Ut,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ct);return mt}let Vt={};Vt[i.TEXTURE_2D]=Mt(i.TEXTURE_2D,i.TEXTURE_2D,1),Vt[i.TEXTURE_CUBE_MAP]=Mt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Vt[i.TEXTURE_2D_ARRAY]=Mt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Vt[i.TEXTURE_3D]=Mt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),At(i.DEPTH_TEST),o.setFunc(Qr),ae(!1),ge(Ef),At(i.CULL_FACE),ze(vr);function At(B){u[B]!==!0&&(i.enable(B),u[B]=!0)}function Kt(B){u[B]!==!1&&(i.disable(B),u[B]=!1)}function Ne(B,j){return h[B]!==j?(i.bindFramebuffer(B,j),h[B]=j,B===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=j),B===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=j),!0):!1}function Ot(B,j){let $=m,pt=!1;if(B){$=f.get(j),$===void 0&&($=[],f.set(j,$));let ct=B.textures;if($.length!==ct.length||$[0]!==i.COLOR_ATTACHMENT0){for(let mt=0,Ut=ct.length;mt<Ut;mt++)$[mt]=i.COLOR_ATTACHMENT0+mt;$.length=ct.length,pt=!0}}else $[0]!==i.BACK&&($[0]=i.BACK,pt=!0);pt&&i.drawBuffers($)}function he(B){return x!==B?(i.useProgram(B),x=B,!0):!1}let Ae={[Mr]:i.FUNC_ADD,[em]:i.FUNC_SUBTRACT,[nm]:i.FUNC_REVERSE_SUBTRACT};Ae[im]=i.MIN,Ae[sm]=i.MAX;let Lt={[rm]:i.ZERO,[om]:i.ONE,[am]:i.SRC_COLOR,[If]:i.SRC_ALPHA,[dm]:i.SRC_ALPHA_SATURATE,[hm]:i.DST_COLOR,[cm]:i.DST_ALPHA,[lm]:i.ONE_MINUS_SRC_COLOR,[Lf]:i.ONE_MINUS_SRC_ALPHA,[fm]:i.ONE_MINUS_DST_COLOR,[um]:i.ONE_MINUS_DST_ALPHA,[pm]:i.CONSTANT_COLOR,[mm]:i.ONE_MINUS_CONSTANT_COLOR,[gm]:i.CONSTANT_ALPHA,[xm]:i.ONE_MINUS_CONSTANT_ALPHA};function ze(B,j,$,pt,ct,mt,Ut,ie,ut,zt){if(B===vr){p===!0&&(Kt(i.BLEND),p=!1);return}if(p===!1&&(At(i.BLEND),p=!0),B!==tm){if(B!==g||zt!==E){if((y!==Mr||b!==Mr)&&(i.blendEquation(i.FUNC_ADD),y=Mr,b=Mr),zt)switch(B){case fo:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Cf:i.blendFunc(i.ONE,i.ONE);break;case Rf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Pf:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:$t("WebGLState: Invalid blending: ",B);break}else switch(B){case fo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Cf:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Rf:$t("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Pf:$t("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:$t("WebGLState: Invalid blending: ",B);break}M=null,v=null,T=null,_=null,S.set(0,0,0),P=0,g=B,E=zt}return}ct=ct||j,mt=mt||$,Ut=Ut||pt,(j!==y||ct!==b)&&(i.blendEquationSeparate(Ae[j],Ae[ct]),y=j,b=ct),($!==M||pt!==v||mt!==T||Ut!==_)&&(i.blendFuncSeparate(Lt[$],Lt[pt],Lt[mt],Lt[Ut]),M=$,v=pt,T=mt,_=Ut),(ie.equals(S)===!1||ut!==P)&&(i.blendColor(ie.r,ie.g,ie.b,ut),S.copy(ie),P=ut),g=B,E=!1}function ke(B,j){B.side===ni?Kt(i.CULL_FACE):At(i.CULL_FACE);let $=B.side===Cn;j&&($=!$),ae($),B.blending===fo&&B.transparent===!1?ze(vr):ze(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),r.setMask(B.colorWrite);let pt=B.stencilWrite;a.setTest(pt),pt&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),Je(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?At(i.SAMPLE_ALPHA_TO_COVERAGE):Kt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ae(B){L!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),L=B)}function ge(B){B!==Kp?(At(i.CULL_FACE),B!==C&&(B===Ef?i.cullFace(i.BACK):B===jp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Kt(i.CULL_FACE),C=B}function Pt(B){B!==F&&(Y&&i.lineWidth(B),F=B)}function Je(B,j,$){B?(At(i.POLYGON_OFFSET_FILL),(I!==j||k!==$)&&(I=j,k=$,o.getReversed()&&(j=-j,$=-$),i.polygonOffset(j,$))):Kt(i.POLYGON_OFFSET_FILL)}function $e(B){B?At(i.SCISSOR_TEST):Kt(i.SCISSOR_TEST)}function ve(B){B===void 0&&(B=i.TEXTURE0+q-1),K!==B&&(i.activeTexture(B),K=B)}function Ln(B,j,$){$===void 0&&(K===null?$=i.TEXTURE0+q-1:$=K);let pt=Q[$];pt===void 0&&(pt={type:void 0,texture:void 0},Q[$]=pt),(pt.type!==B||pt.texture!==j)&&(K!==$&&(i.activeTexture($),K=$),i.bindTexture(B,j||Vt[B]),pt.type=B,pt.texture=j)}function H(){let B=Q[K];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function jn(){try{i.compressedTexImage2D(...arguments)}catch(B){$t("WebGLState:",B)}}function De(){try{i.compressedTexImage3D(...arguments)}catch(B){$t("WebGLState:",B)}}function ye(){try{i.texSubImage2D(...arguments)}catch(B){$t("WebGLState:",B)}}function yt(){try{i.texSubImage3D(...arguments)}catch(B){$t("WebGLState:",B)}}function Ue(){try{i.compressedTexSubImage2D(...arguments)}catch(B){$t("WebGLState:",B)}}function It(){try{i.compressedTexSubImage3D(...arguments)}catch(B){$t("WebGLState:",B)}}function Gt(){try{i.texStorage2D(...arguments)}catch(B){$t("WebGLState:",B)}}function D(){try{i.texStorage3D(...arguments)}catch(B){$t("WebGLState:",B)}}function A(){try{i.texImage2D(...arguments)}catch(B){$t("WebGLState:",B)}}function G(){try{i.texImage3D(...arguments)}catch(B){$t("WebGLState:",B)}}function ot(B){return d[B]!==void 0?d[B]:i.getParameter(B)}function nt(B,j){d[B]!==j&&(i.pixelStorei(B,j),d[B]=j)}function lt(B){et.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),et.copy(B))}function gt(B){vt.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),vt.copy(B))}function tt(B,j){let $=c.get(j);$===void 0&&($=new WeakMap,c.set(j,$));let pt=$.get(B);pt===void 0&&(pt=i.getUniformBlockIndex(j,B.name),i.uniformBlockBinding(j,pt,pt),$.set(B,pt))}function J(B,j,$){let ct=c.get(j).get(B);l[ct]!==$&&(i.bindBufferBase(i.UNIFORM_BUFFER,ct,$),l[ct]=$)}function xt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},d={},K=null,Q={},h={},l={},f=new WeakMap,m=[],x=null,p=!1,g=null,y=null,M=null,v=null,b=null,T=null,_=null,S=new ee(0,0,0),P=0,E=!1,L=null,C=null,F=null,I=null,k=null,et.set(0,0,i.canvas.width,i.canvas.height),vt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:At,disable:Kt,bindFramebuffer:Ne,drawBuffers:Ot,useProgram:he,setBlending:ze,setMaterial:ke,setFlipSided:ae,setCullFace:ge,setLineWidth:Pt,setPolygonOffset:Je,setScissorTest:$e,activeTexture:ve,bindTexture:Ln,unbindTexture:H,compressedTexImage2D:jn,compressedTexImage3D:De,texImage2D:A,texImage3D:G,pixelStorei:nt,getParameter:ot,updateUBOMapping:tt,uniformBlockBinding:J,texStorage2D:Gt,texStorage3D:D,texSubImage2D:ye,texSubImage3D:yt,compressedTexSubImage2D:Ue,compressedTexSubImage3D:It,scissor:lt,viewport:gt,reset:xt}}function OM(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Et,u=new WeakMap,d=new Set,h,f=new WeakMap,m=new Set,x=new FinalizationRegistry(D=>m.delete(D)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(D,A){return p?new OffscreenCanvas(D,A):aa("canvas")}function y(D,A,G){let ot=1,nt=Gt(D);if((nt.width>G||nt.height>G)&&(ot=G/Math.max(nt.width,nt.height)),ot<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let lt=Math.floor(ot*nt.width),gt=Math.floor(ot*nt.height);h===void 0&&(h=g(lt,gt));let tt=A?g(lt,gt):h;return tt.width=lt,tt.height=gt,tt.getContext("2d").drawImage(D,0,0,lt,gt),Ht("WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+lt+"x"+gt+")."),tt}else return"data"in D&&Ht("WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),D;return D}function M(D){return D.generateMipmaps}function v(D){i.generateMipmap(D)}function b(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(D,A,G,ot,nt,lt=!1){if(D!==null){if(i[D]!==void 0)return i[D];Ht("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let gt;ot&&(gt=t.get("EXT_texture_norm16"),gt||Ht("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let tt=A;if(A===i.RED&&(G===i.FLOAT&&(tt=i.R32F),G===i.HALF_FLOAT&&(tt=i.R16F),G===i.UNSIGNED_BYTE&&(tt=i.R8),G===i.UNSIGNED_SHORT&&gt&&(tt=gt.R16_EXT),G===i.SHORT&&gt&&(tt=gt.R16_SNORM_EXT)),A===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(tt=i.R8UI),G===i.UNSIGNED_SHORT&&(tt=i.R16UI),G===i.UNSIGNED_INT&&(tt=i.R32UI),G===i.BYTE&&(tt=i.R8I),G===i.SHORT&&(tt=i.R16I),G===i.INT&&(tt=i.R32I)),A===i.RG&&(G===i.FLOAT&&(tt=i.RG32F),G===i.HALF_FLOAT&&(tt=i.RG16F),G===i.UNSIGNED_BYTE&&(tt=i.RG8),G===i.UNSIGNED_SHORT&&gt&&(tt=gt.RG16_EXT),G===i.SHORT&&gt&&(tt=gt.RG16_SNORM_EXT)),A===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(tt=i.RG8UI),G===i.UNSIGNED_SHORT&&(tt=i.RG16UI),G===i.UNSIGNED_INT&&(tt=i.RG32UI),G===i.BYTE&&(tt=i.RG8I),G===i.SHORT&&(tt=i.RG16I),G===i.INT&&(tt=i.RG32I)),A===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(tt=i.RGB8UI),G===i.UNSIGNED_SHORT&&(tt=i.RGB16UI),G===i.UNSIGNED_INT&&(tt=i.RGB32UI),G===i.BYTE&&(tt=i.RGB8I),G===i.SHORT&&(tt=i.RGB16I),G===i.INT&&(tt=i.RGB32I)),A===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(tt=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(tt=i.RGBA16UI),G===i.UNSIGNED_INT&&(tt=i.RGBA32UI),G===i.BYTE&&(tt=i.RGBA8I),G===i.SHORT&&(tt=i.RGBA16I),G===i.INT&&(tt=i.RGBA32I)),A===i.RGB&&(G===i.UNSIGNED_SHORT&&gt&&(tt=gt.RGB16_EXT),G===i.SHORT&&gt&&(tt=gt.RGB16_SNORM_EXT),G===i.UNSIGNED_INT_5_9_9_9_REV&&(tt=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(tt=i.R11F_G11F_B10F)),A===i.RGBA){let J=lt?oa:fe.getTransfer(nt);G===i.FLOAT&&(tt=i.RGBA32F),G===i.HALF_FLOAT&&(tt=i.RGBA16F),G===i.UNSIGNED_BYTE&&(tt=J===Te?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT&&gt&&(tt=gt.RGBA16_EXT),G===i.SHORT&&gt&&(tt=gt.RGBA16_SNORM_EXT),G===i.UNSIGNED_SHORT_4_4_4_4&&(tt=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(tt=i.RGB5_A1)}return(tt===i.R16F||tt===i.R32F||tt===i.RG16F||tt===i.RG32F||tt===i.RGBA16F||tt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function _(D,A){let G;return D?A===null||A===xi||A===br?G=i.DEPTH24_STENCIL8:A===ai?G=i.DEPTH32F_STENCIL8:A===go&&(G=i.DEPTH24_STENCIL8,Ht("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===xi||A===br?G=i.DEPTH_COMPONENT24:A===ai?G=i.DEPTH_COMPONENT32F:A===go&&(G=i.DEPTH_COMPONENT16),G}function S(D,A){return M(D)===!0||D.isFramebufferTexture&&D.minFilter!==Sn&&D.minFilter!==je?Math.log2(Math.max(A.width,A.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?A.mipmaps.length:1}function P(D){let A=new WeakRef(D);n.get(D).__ref=A,m.add(A),x.register(D,A,A)}function E(D){let A=n.get(D).__ref;A!==void 0&&(m.delete(A),x.unregister(A))}function L(D){F(D.target)}function C(D){I(D.target)}function F(D){D.removeEventListener("dispose",L),E(D),q(D),D.isVideoTexture&&u.delete(D),D.isHTMLTexture&&d.delete(D)}function I(D){D.removeEventListener("dispose",C),E(D),rt(D)}function k(){for(let D of m){let A=D.deref();A!==void 0&&(A.isRenderTarget===!0?I(A):F(A))}m.clear(),d.clear()}function q(D){let A=n.get(D);if(A.__webglInit===void 0)return;let G=D.source,ot=f.get(G);if(ot){let nt=ot[A.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&Y(D),Object.keys(ot).length===0&&f.delete(G)}n.remove(D)}function Y(D){let A=n.get(D);i.deleteTexture(A.__webglTexture);let G=D.source,ot=f.get(G);delete ot[A.__cacheKey],o.memory.textures--}function rt(D){let A=n.get(D);A.__depthDisposeCallback&&A.__depthDisposeCallback();let G=D.depthTexture;if(G&&G.renderTarget===D&&F(G),D.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(A.__webglFramebuffer[nt]))for(let lt=0;lt<A.__webglFramebuffer[nt].length;lt++)i.deleteFramebuffer(A.__webglFramebuffer[nt][lt]);else i.deleteFramebuffer(A.__webglFramebuffer[nt]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[nt])}else{if(Array.isArray(A.__webglFramebuffer))for(let nt=0;nt<A.__webglFramebuffer.length;nt++)i.deleteFramebuffer(A.__webglFramebuffer[nt]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let nt=0;nt<A.__webglColorRenderbuffer.length;nt++)A.__webglColorRenderbuffer[nt]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[nt]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let ot=D.textures;for(let nt=0,lt=ot.length;nt<lt;nt++){let gt=n.get(ot[nt]);gt.__webglTexture&&(i.deleteTexture(gt.__webglTexture),o.memory.textures--),n.remove(ot[nt])}n.remove(D)}let Z=0;function K(){Z=0}function Q(){return Z}function Rt(D){Z=D}function Zt(){let D=Z;return D>=s.maxTextures&&Ht("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+s.maxTextures),Z+=1,D}function et(D){let A=[];return A.push(D.wrapS),A.push(D.wrapT),A.push(D.wrapR||0),A.push(D.magFilter),A.push(D.minFilter),A.push(D.anisotropy),A.push(D.internalFormat),A.push(D.format),A.push(D.type),A.push(D.generateMipmaps),A.push(D.mipmapsAutoUpdate),A.push(D.premultiplyAlpha),A.push(D.flipY),A.push(D.unpackAlignment),A.push(D.colorSpace),A.join()}function vt(D,A){let G=n.get(D);if(D.isVideoTexture&&Ue(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&G.__version!==D.version){let ot=D.image;if(ot===null)Ht("WebGLRenderer: Texture marked for update but no image data found.");else if(ot.complete===!1)Ht("WebGLRenderer: Texture marked for update but image is incomplete");else{ke(G,D,A);return}}else D.isExternalTexture&&(G.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+A)}function Mt(D,A){let G=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&G.__version!==D.version){ke(G,D,A);return}else D.isExternalTexture&&(G.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+A)}function Vt(D,A){let G=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&G.__version!==D.version){ke(G,D,A);return}e.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+A)}function At(D,A){let G=n.get(D);if(D.version>0&&G.__version!==D.version){ae(G,D,A);return}e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+A)}let Kt={[mc]:i.REPEAT,[qi]:i.CLAMP_TO_EDGE,[gc]:i.MIRRORED_REPEAT},Ne={[Sn]:i.NEAREST,[vm]:i.NEAREST_MIPMAP_NEAREST,[Ca]:i.NEAREST_MIPMAP_LINEAR,[je]:i.LINEAR,[Jc]:i.LINEAR_MIPMAP_NEAREST,[bs]:i.LINEAR_MIPMAP_LINEAR},Ot={[Tm]:i.NEVER,[jf]:i.ALWAYS,[wm]:i.LESS,[$f]:i.LEQUAL,[Am]:i.EQUAL,[Kf]:i.GEQUAL,[Em]:i.GREATER,[Cm]:i.NOTEQUAL};function he(D,A){if(A.type===ai&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===je||A.magFilter===Jc||A.magFilter===Ca||A.magFilter===bs||A.minFilter===je||A.minFilter===Jc||A.minFilter===Ca||A.minFilter===bs)&&Ht("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(D,i.TEXTURE_WRAP_S,Kt[A.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,Kt[A.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,Kt[A.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,Ne[A.magFilter]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,Ne[A.minFilter]),A.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,Ot[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Sn||A.minFilter!==Ca&&A.minFilter!==bs||A.type===ai&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let G=t.get("EXT_texture_filter_anisotropic");i.texParameterf(D,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function Ae(D,A){let G=!1;D.__webglInit===void 0&&(D.__webglInit=!0,A.addEventListener("dispose",L),P(A));let ot=A.source,nt=f.get(ot);nt===void 0&&(nt={},f.set(ot,nt));let lt=et(A);if(lt!==D.__cacheKey){nt[lt]===void 0&&(nt[lt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,G=!0),nt[lt].usedTimes++;let gt=nt[D.__cacheKey];gt!==void 0&&(nt[D.__cacheKey].usedTimes--,gt.usedTimes===0&&Y(A)),D.__cacheKey=lt,D.__webglTexture=nt[lt].texture}return G}function Lt(D,A,G){return Math.floor(Math.floor(D/G)/A)}function ze(D,A,G,ot){let lt=D.updateRanges;if(lt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,G,ot,A.data);else{lt.sort((B,j)=>B.start-j.start);let gt=0;for(let B=1;B<lt.length;B++){let j=lt[gt],$=lt[B],pt=j.start+j.count,ct=Lt($.start,A.width,4),mt=Lt(j.start,A.width,4);$.start<=pt+1&&ct===mt&&Lt($.start+$.count-1,A.width,4)===ct?j.count=Math.max(j.count,$.start+$.count-j.start):(++gt,lt[gt]=$)}lt.length=gt+1;let tt=e.getParameter(i.UNPACK_ROW_LENGTH),J=e.getParameter(i.UNPACK_SKIP_PIXELS),xt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let B=0,j=lt.length;B<j;B++){let $=lt[B],pt=Math.floor($.start/4),ct=Math.ceil($.count/4),mt=pt%A.width,Ut=Math.floor(pt/A.width),ie=ct,ut=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,mt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Ut),e.texSubImage2D(i.TEXTURE_2D,0,mt,Ut,ie,ut,G,ot,A.data)}D.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,tt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,J),e.pixelStorei(i.UNPACK_SKIP_ROWS,xt)}}function ke(D,A,G){let ot=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(ot=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(ot=i.TEXTURE_3D);let nt=Ae(D,A),lt=A.source;e.bindTexture(ot,D.__webglTexture,i.TEXTURE0+G);let gt=n.get(lt);if(lt.version!==gt.__version||nt===!0){if(e.activeTexture(i.TEXTURE0+G),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let ut=fe.getPrimaries(fe.workingColorSpace),zt=A.colorSpace===ws?null:fe.getPrimaries(A.colorSpace),oe=A.colorSpace===ws||ut===zt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe)}e.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment);let J=y(A.image,!1,s.maxTextureSize);J=It(A,J);let xt=r.convert(A.format,A.colorSpace),B=r.convert(A.type),j=T(A.internalFormat,xt,B,A.normalized,A.colorSpace,A.isVideoTexture);he(ot,A);let $,pt=A.mipmaps,ct=A.isVideoTexture!==!0,mt=gt.__version===void 0||nt===!0,Ut=lt.dataReady,ie=S(A,J);if(A.isDepthTexture)j=_(A.format===Ts,A.type),mt&&(ct?e.texStorage2D(i.TEXTURE_2D,1,j,J.width,J.height):e.texImage2D(i.TEXTURE_2D,0,j,J.width,J.height,0,xt,B,null));else if(A.isDataTexture)if(pt.length>0){ct&&mt&&e.texStorage2D(i.TEXTURE_2D,ie,j,pt[0].width,pt[0].height);for(let ut=0,zt=pt.length;ut<zt;ut++)$=pt[ut],ct?Ut&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,$.width,$.height,xt,B,$.data):e.texImage2D(i.TEXTURE_2D,ut,j,$.width,$.height,0,xt,B,$.data);A.generateMipmaps=!1}else ct?(mt&&e.texStorage2D(i.TEXTURE_2D,ie,j,J.width,J.height),Ut&&ze(A,J,xt,B)):e.texImage2D(i.TEXTURE_2D,0,j,J.width,J.height,0,xt,B,J.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){ct&&mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ie,j,pt[0].width,pt[0].height,J.depth);for(let ut=0,zt=pt.length;ut<zt;ut++)if($=pt[ut],A.format!==li)if(xt!==null)if(ct){if(Ut)if(A.layerUpdates.size>0){let oe=od($.width,$.height,A.format,A.type);for(let St of A.layerUpdates){let le=$.data.subarray(St*oe/$.data.BYTES_PER_ELEMENT,(St+1)*oe/$.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,St,$.width,$.height,1,xt,le)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,0,$.width,$.height,J.depth,xt,$.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ut,j,$.width,$.height,J.depth,0,$.data,0,0);else Ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ct?Ut&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,0,$.width,$.height,J.depth,xt,B,$.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ut,j,$.width,$.height,J.depth,0,xt,B,$.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{ct&&mt&&e.texStorage2D(i.TEXTURE_2D,ie,j,pt[0].width,pt[0].height);for(let ut=0,zt=pt.length;ut<zt;ut++)$=pt[ut],A.format!==li?xt!==null?ct?Ut&&e.compressedTexSubImage2D(i.TEXTURE_2D,ut,0,0,$.width,$.height,xt,$.data):e.compressedTexImage2D(i.TEXTURE_2D,ut,j,$.width,$.height,0,$.data):Ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ct?Ut&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,$.width,$.height,xt,B,$.data):e.texImage2D(i.TEXTURE_2D,ut,j,$.width,$.height,0,xt,B,$.data)}else if(A.isDataArrayTexture)if(ct){if(mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ie,j,J.width,J.height,J.depth),Ut)if(A.layerUpdates.size>0){let ut=od(J.width,J.height,A.format,A.type);for(let zt of A.layerUpdates){let oe=J.data.subarray(zt*ut/J.data.BYTES_PER_ELEMENT,(zt+1)*ut/J.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,zt,J.width,J.height,1,xt,B,oe)}A.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,xt,B,J.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,j,J.width,J.height,J.depth,0,xt,B,J.data);else if(A.isData3DTexture)ct?(mt&&e.texStorage3D(i.TEXTURE_3D,ie,j,J.width,J.height,J.depth),Ut&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,xt,B,J.data)):e.texImage3D(i.TEXTURE_3D,0,j,J.width,J.height,J.depth,0,xt,B,J.data);else if(A.isFramebufferTexture){if(mt)if(ct)e.texStorage2D(i.TEXTURE_2D,ie,j,J.width,J.height);else{let ut=J.width,zt=J.height;for(let oe=0;oe<ie;oe++)e.texImage2D(i.TEXTURE_2D,oe,j,ut,zt,0,xt,B,null),ut>>=1,zt>>=1}}else if(A.isHTMLTexture){if("texElementImage2D"in i){let ut=i.canvas;if(ut.hasAttribute("layoutsubtree")||ut.setAttribute("layoutsubtree","true"),J.parentNode!==ut){ut.appendChild(J),d.add(A),ut.onpaint=zt=>{let oe=zt.changedElements;for(let St of d)oe.includes(St.image)&&(St.needsUpdate=!0)},ut.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,J);else{let oe=i.RGBA,St=i.RGBA,le=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,oe,St,le,J)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(pt.length>0){if(ct&&mt){let ut=Gt(pt[0]);e.texStorage2D(i.TEXTURE_2D,ie,j,ut.width,ut.height)}for(let ut=0,zt=pt.length;ut<zt;ut++)$=pt[ut],ct?Ut&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,xt,B,$):e.texImage2D(i.TEXTURE_2D,ut,j,xt,B,$);A.generateMipmaps=!1}else if(ct){if(mt){let ut=Gt(J);e.texStorage2D(i.TEXTURE_2D,ie,j,ut.width,ut.height)}Ut&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,xt,B,J)}else e.texImage2D(i.TEXTURE_2D,0,j,xt,B,J);M(A)&&A.mipmapsAutoUpdate===!0&&v(ot),gt.__version=lt.version,A.onUpdate&&A.onUpdate(A)}D.__version=A.version}function ae(D,A,G){if(A.image.length!==6)return;let ot=Ae(D,A),nt=A.source;e.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+G);let lt=n.get(nt);if(nt.version!==lt.__version||ot===!0){e.activeTexture(i.TEXTURE0+G);let gt=fe.getPrimaries(fe.workingColorSpace),tt=A.colorSpace===ws?null:fe.getPrimaries(A.colorSpace),J=A.colorSpace===ws||gt===tt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let xt=A.isCompressedTexture||A.image[0].isCompressedTexture,B=A.image[0]&&A.image[0].isDataTexture,j=[];for(let St=0;St<6;St++)!xt&&!B?j[St]=y(A.image[St],!0,s.maxCubemapSize):j[St]=B?A.image[St].image:A.image[St],j[St]=It(A,j[St]);let $=j[0],pt=r.convert(A.format,A.colorSpace),ct=r.convert(A.type),mt=T(A.internalFormat,pt,ct,A.normalized,A.colorSpace),Ut=A.isVideoTexture!==!0,ie=lt.__version===void 0||ot===!0,ut=nt.dataReady,zt=S(A,$);he(i.TEXTURE_CUBE_MAP,A);let oe;if(A.isDepthTexture){if(mt=_(A.format===Ts,A.type),ie)if(Ut)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,mt,$.width,$.height);else for(let St=0;St<6;St++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,mt,$.width,$.height,0,pt,ct,null)}else if(xt){Ut&&ie&&e.texStorage2D(i.TEXTURE_CUBE_MAP,zt,mt,$.width,$.height);for(let St=0;St<6;St++){oe=j[St].mipmaps;for(let le=0;le<oe.length;le++){let Fe=oe[le];A.format!==li?pt!==null?Ut?ut&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,le,0,0,Fe.width,Fe.height,pt,Fe.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,le,mt,Fe.width,Fe.height,0,Fe.data):Ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ut?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,le,0,0,Fe.width,Fe.height,pt,ct,Fe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,le,mt,Fe.width,Fe.height,0,pt,ct,Fe.data)}}}else{if(oe=A.mipmaps,Ut&&ie){oe.length>0&&zt++;let St=Gt(j[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,zt,mt,St.width,St.height)}for(let St=0;St<6;St++)if(B){Ut?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,j[St].width,j[St].height,pt,ct,j[St].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,mt,j[St].width,j[St].height,0,pt,ct,j[St].data);for(let le=0;le<oe.length;le++){let se=oe[le].image[St].image;Ut?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,le+1,0,0,se.width,se.height,pt,ct,se.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,le+1,mt,se.width,se.height,0,pt,ct,se.data)}}else{Ut?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,pt,ct,j[St]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,mt,pt,ct,j[St]);for(let le=0;le<oe.length;le++){let Fe=oe[le];Ut?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,le+1,0,0,pt,ct,Fe.image[St]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,le+1,mt,pt,ct,Fe.image[St])}}}M(A)&&A.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),lt.__version=nt.version,A.onUpdate&&A.onUpdate(A)}D.__version=A.version}function ge(D,A,G,ot,nt,lt){let gt=r.convert(G.format,G.colorSpace),tt=r.convert(G.type),J=T(G.internalFormat,gt,tt,G.normalized,G.colorSpace),xt=n.get(A),B=n.get(G);if(B.__renderTarget=A,!xt.__hasExternalTextures){let j=Math.max(1,A.width>>lt),$=Math.max(1,A.height>>lt);nt===i.TEXTURE_3D||nt===i.TEXTURE_2D_ARRAY?e.texImage3D(nt,lt,J,j,$,A.depth,0,gt,tt,null):e.texImage2D(nt,lt,J,j,$,0,gt,tt,null)}e.bindFramebuffer(i.FRAMEBUFFER,D),yt(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ot,nt,B.__webglTexture,0,ye(A)):(nt===i.TEXTURE_2D||nt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ot,nt,B.__webglTexture,lt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Pt(D,A,G){if(i.bindRenderbuffer(i.RENDERBUFFER,D),A.depthBuffer){let ot=A.depthTexture,nt=ot&&ot.isDepthTexture?ot.type:null,lt=_(A.stencilBuffer,nt),gt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;yt(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ye(A),lt,A.width,A.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,ye(A),lt,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,lt,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,gt,i.RENDERBUFFER,D)}else{let ot=A.textures;for(let nt=0;nt<ot.length;nt++){let lt=ot[nt],gt=r.convert(lt.format,lt.colorSpace),tt=r.convert(lt.type),J=T(lt.internalFormat,gt,tt,lt.normalized,lt.colorSpace);yt(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ye(A),J,A.width,A.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,ye(A),J,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,J,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Je(D,A,G){let ot=A.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,D),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let nt=n.get(A.depthTexture);nt.__renderTarget=A;let lt=ot?A.depthTexture.image[0]:A.depthTexture.image;(!nt.__webglTexture||lt.width!==A.width||lt.height!==A.height)&&(lt.width=A.width,lt.height=A.height,A.depthTexture.needsUpdate=!0),ot?At(A.depthTexture,0):vt(A.depthTexture,0);let gt=nt.__webglTexture,tt=ye(A),J=ot?i.TEXTURE_CUBE_MAP_POSITIVE_X+G:i.TEXTURE_2D,xt=A.depthTexture.format===Ts?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(A.depthTexture.format===xs)yt(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xt,J,gt,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,xt,J,gt,0);else if(A.depthTexture.format===Ts)yt(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xt,J,gt,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,xt,J,gt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function $e(D){let A=n.get(D),G=D.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==D.depthTexture){let ot=D.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),ot){let nt=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,ot.removeEventListener("dispose",nt)};ot.addEventListener("dispose",nt),A.__depthDisposeCallback=nt}A.__boundDepthTexture=ot}if(D.depthTexture&&!A.__autoAllocateDepthBuffer)if(G)for(let ot=0;ot<6;ot++)Je(A.__webglFramebuffer[ot],D,ot);else D.texture.mipmaps.length>0?Je(A.__webglFramebuffer[0],D,0):Je(A.__webglFramebuffer,D,0);else if(G){A.__webglDepthbuffer=[];for(let ot=0;ot<6;ot++)if(e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[ot]),A.__webglDepthbuffer[ot]===void 0)A.__webglDepthbuffer[ot]=i.createRenderbuffer(),Pt(A.__webglDepthbuffer[ot],D,!1);else{let nt=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=A.__webglDepthbuffer[ot];i.bindRenderbuffer(i.RENDERBUFFER,lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,lt)}}else if(D.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),Pt(A.__webglDepthbuffer,D,!1);else{let nt=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,lt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ve(D,A,G){let ot=n.get(D);A!==void 0&&ge(ot.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&$e(D)}function Ln(D){let A=D.texture,G=n.get(D),ot=n.get(A);D.addEventListener("dispose",C),P(D);let nt=D.textures,lt=D.isWebGLCubeRenderTarget===!0,gt=nt.length>1;if(gt||(ot.__webglTexture===void 0&&(ot.__webglTexture=i.createTexture()),ot.__version=A.version,o.memory.textures++),lt){G.__webglFramebuffer=[];for(let tt=0;tt<6;tt++)if(A.mipmaps.length>0){G.__webglFramebuffer[tt]=[];for(let J=0;J<A.mipmaps.length;J++)G.__webglFramebuffer[tt][J]=i.createFramebuffer()}else G.__webglFramebuffer[tt]=i.createFramebuffer()}else{if(A.mipmaps.length>0){G.__webglFramebuffer=[];for(let tt=0;tt<A.mipmaps.length;tt++)G.__webglFramebuffer[tt]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(gt)for(let tt=0,J=nt.length;tt<J;tt++){let xt=n.get(nt[tt]);xt.__webglTexture===void 0&&(xt.__webglTexture=i.createTexture(),o.memory.textures++)}if(D.samples>0&&yt(D)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let tt=0;tt<nt.length;tt++){let J=nt[tt];G.__webglColorRenderbuffer[tt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[tt]);let xt=r.convert(J.format,J.colorSpace),B=r.convert(J.type),j=T(J.internalFormat,xt,B,J.normalized,J.colorSpace,D.isXRRenderTarget===!0),$=ye(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,$,j,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+tt,i.RENDERBUFFER,G.__webglColorRenderbuffer[tt])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),Pt(G.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(lt){e.bindTexture(i.TEXTURE_CUBE_MAP,ot.__webglTexture),he(i.TEXTURE_CUBE_MAP,A);for(let tt=0;tt<6;tt++)if(A.mipmaps.length>0)for(let J=0;J<A.mipmaps.length;J++)ge(G.__webglFramebuffer[tt][J],D,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,J);else ge(G.__webglFramebuffer[tt],D,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0);M(A)?v(i.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}else if(gt){for(let tt=0,J=nt.length;tt<J;tt++){let xt=nt[tt],B=n.get(xt),j=i.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(j=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(j,B.__webglTexture),he(j,xt),ge(G.__webglFramebuffer,D,xt,i.COLOR_ATTACHMENT0+tt,j,0),M(xt)&&v(j)}e.unbindTexture()}else{let tt=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(tt=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(tt,ot.__webglTexture),he(tt,A),A.mipmaps.length>0)for(let J=0;J<A.mipmaps.length;J++)ge(G.__webglFramebuffer[J],D,A,i.COLOR_ATTACHMENT0,tt,J);else ge(G.__webglFramebuffer,D,A,i.COLOR_ATTACHMENT0,tt,0);M(A)?v(tt):A.mipmaps.length>0&&i.texParameteri(tt,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}D.depthBuffer&&$e(D)}function H(D){let A=D.textures;for(let G=0,ot=A.length;G<ot;G++){let nt=A[G];if(M(nt)&&nt.mipmapsAutoUpdate===!0){let lt=b(D),gt=n.get(nt).__webglTexture;e.bindTexture(lt,gt),v(lt),e.unbindTexture()}}}let jn=[];function De(D){if(D.samples>0){if(yt(D)===!1){let A=D.textures,G=D.width,ot=D.height,nt=i.COLOR_BUFFER_BIT,lt=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=n.get(D),tt=A.length>1;if(tt)for(let xt=0;xt<A.length;xt++)e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,gt.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,gt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,gt.__webglFramebuffer);for(let xt=0;xt<A.length;xt++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(nt|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(nt|=i.STENCIL_BUFFER_BIT)),tt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,gt.__webglColorRenderbuffer[xt]);let B=n.get(A[xt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,B,0)}i.blitFramebuffer(0,0,G,ot,0,0,G,ot,nt,i.NEAREST),l===!0&&(jn.length=0,jn.push(i.COLOR_ATTACHMENT0+xt),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&jn.push(lt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,jn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),tt)for(let xt=0;xt<A.length;xt++){e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,gt.__webglColorRenderbuffer[xt]);let B=n.get(A[xt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,B,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,gt.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&l){let A=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function ye(D){return Math.min(s.maxSamples,D.samples)}function yt(D){let A=n.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Ue(D){let A=o.render.frame;u.get(D)!==A&&(u.set(D,A),D.update())}function It(D,A){let G=D.colorSpace,ot=D.format,nt=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||G!==ra&&G!==ws&&(fe.getTransfer(G)===Te?(ot!==li||nt!==zn)&&Ht("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):$t("WebGLTextures: Unsupported texture color space:",G)),A}function Gt(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=Zt,this.resetTextureUnits=K,this.getTextureUnits=Q,this.setTextureUnits=Rt,this.setTexture2D=vt,this.setTexture2DArray=Mt,this.setTexture3D=Vt,this.setTextureCube=At,this.rebindTextures=ve,this.setupRenderTarget=Ln,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=De,this.setupDepthRenderbuffer=$e,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=yt,this.dispose=k}function zM(i,t){function e(n,s=ws){let r,o=fe.getTransfer(s);if(n===zn)return i.UNSIGNED_BYTE;if(n===Kc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===jc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Wf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Xf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Gf)return i.BYTE;if(n===Hf)return i.SHORT;if(n===go)return i.UNSIGNED_SHORT;if(n===$c)return i.INT;if(n===xi)return i.UNSIGNED_INT;if(n===ai)return i.FLOAT;if(n===Ii)return i.HALF_FLOAT;if(n===qf)return i.ALPHA;if(n===Yf)return i.RGB;if(n===li)return i.RGBA;if(n===xs)return i.DEPTH_COMPONENT;if(n===Ts)return i.DEPTH_STENCIL;if(n===Zf)return i.RED;if(n===Ra)return i.RED_INTEGER;if(n===qs)return i.RG;if(n===Qc)return i.RG_INTEGER;if(n===tu)return i.RGBA_INTEGER;if(n===Pa||n===Ia||n===La||n===Na)if(o===Te)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Pa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===La)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Pa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ia)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===La)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Na)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===eu||n===nu||n===iu||n===su)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===eu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===nu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===iu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===su)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ru||n===ou||n===au||n===lu||n===cu||n===Da||n===uu)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ru||n===ou)return o===Te?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===au)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===lu)return r.COMPRESSED_R11_EAC;if(n===cu)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Da)return r.COMPRESSED_RG11_EAC;if(n===uu)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===hu||n===fu||n===du||n===pu||n===mu||n===gu||n===xu||n===_u||n===yu||n===vu||n===Mu||n===Su||n===bu||n===Tu)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===hu)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===fu)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===du)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===pu)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===mu)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===gu)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===xu)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===_u)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===yu)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===vu)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Mu)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Su)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===bu)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Tu)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===wu||n===Au||n===Eu)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===wu)return o===Te?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Au)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Eu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Cu||n===Ru||n===Ua||n===Pu)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Cu)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ru)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ua)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Pu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===br?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var kM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,VM=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,md=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ga(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ei({vertexShader:kM,fragmentShader:VM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ie(new Ms(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},gd=class extends Yi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,d=null,h=null,f=null,m=null,x=typeof XRWebGLBinding<"u",p=new md,g={},y=e.getContextAttributes(),M=null,v=null,b=[],T=[],_=new Et,S=null,P=null,E=new Mn;E.viewport=new qe;let L=new Mn;L.viewport=new qe;let C=[E,L],F=new Yc,I=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(et){let vt=b[et];return vt===void 0&&(vt=new so,b[et]=vt),vt.getTargetRaySpace()},this.getControllerGrip=function(et){let vt=b[et];return vt===void 0&&(vt=new so,b[et]=vt),vt.getGripSpace()},this.getHand=function(et){let vt=b[et];return vt===void 0&&(vt=new so,b[et]=vt),vt.getHandSpace()};function q(et){let vt=T.indexOf(et.inputSource);if(vt===-1)return;let Mt=b[vt];Mt!==void 0&&(Mt.update(et.inputSource,et.frame,c||o),Mt.dispatchEvent({type:et.type,data:et.inputSource}))}function Y(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",Y),s.removeEventListener("inputsourceschange",rt);for(let et=0;et<b.length;et++){let vt=T[et];vt!==null&&(T[et]=null,b[et].disconnect(vt))}I=null,k=null,p.reset();for(let et in g)delete g[et];if(t.setRenderTarget(M),f=null,h=null,d=null,s=null,v=null,Zt.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(_.width,_.height,!1),P!==null){let et=P.camera;et.fov=P.fov,et.zoom=P.zoom,et.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(et){r=et,n.isPresenting===!0&&Ht("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(et){a=et,n.isPresenting===!0&&Ht("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(et){c=et},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(et){if(s=et,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",Y),s.addEventListener("inputsourceschange",rt),y.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Mt=null,Vt=null,At=null;y.depth&&(At=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Mt=y.stencil?Ts:xs,Vt=y.stencil?br:xi);let Kt={colorFormat:e.RGBA8,depthFormat:At,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(Kt),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),v=new En(h.textureWidth,h.textureHeight,{format:li,type:zn,depthTexture:new Ri(h.textureWidth,h.textureHeight,Vt,void 0,void 0,void 0,void 0,void 0,void 0,Mt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let Mt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,Mt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new En(f.framebufferWidth,f.framebufferHeight,{format:li,type:zn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Zt.setContext(s),Zt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function rt(et){for(let vt=0;vt<et.removed.length;vt++){let Mt=et.removed[vt],Vt=T.indexOf(Mt);Vt>=0&&(T[Vt]=null,b[Vt].disconnect(Mt))}for(let vt=0;vt<et.added.length;vt++){let Mt=et.added[vt],Vt=T.indexOf(Mt);if(Vt===-1){for(let Kt=0;Kt<b.length;Kt++)if(Kt>=T.length){T.push(Mt),Vt=Kt;break}else if(T[Kt]===null){T[Kt]=Mt,Vt=Kt;break}if(Vt===-1)break}let At=b[Vt];At&&At.connect(Mt)}}function Z(et,vt){vt===null?et.matrixWorld.copy(et.matrix):et.matrixWorld.multiplyMatrices(vt.matrixWorld,et.matrix),et.matrixWorldInverse.copy(et.matrixWorld).invert()}this.updateCamera=function(et){if(s===null)return;let vt=et.near,Mt=et.far;p.texture!==null&&(p.depthNear>0&&(vt=p.depthNear),p.depthFar>0&&(Mt=p.depthFar)),F.near=L.near=E.near=vt,F.far=L.far=E.far=Mt,(I!==F.near||k!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),I=F.near,k=F.far),F.layers.mask=et.layers.mask|6,E.layers.mask=F.layers.mask&-5,L.layers.mask=F.layers.mask&-3;let Vt=et.parent,At=F.cameras;Z(F,Vt);for(let Kt=0;Kt<At.length;Kt++)Z(At[Kt],Vt);F.projectionMatrix.copy(E.projectionMatrix),F.projectionMatrixInverse.copy(E.projectionMatrixInverse),P===null&&et.isPerspectiveCamera&&(P={camera:et,fov:et.fov,zoom:et.zoom}),K(et,F,Vt)};function K(et,vt,Mt){Mt===null?et.matrix.copy(vt.matrixWorld):(et.matrix.copy(Mt.matrixWorld),et.matrix.invert(),et.matrix.multiply(vt.matrixWorld)),et.matrix.decompose(et.position,et.quaternion,et.scale),et.updateMatrixWorld(!0),et.projectionMatrix.copy(vt.projectionMatrix),et.projectionMatrixInverse.copy(vt.projectionMatrixInverse),et.isPerspectiveCamera&&(et.fov=_c*2*Math.atan(1/et.projectionMatrix.elements[5]),et.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(et){l=et,h!==null&&(h.fixedFoveation=et),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=et)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(F)},this.getCameraTexture=function(et){return g[et]};let Q=null;function Rt(et,vt){if(u=vt.getViewerPose(c||o),m=vt,u!==null){let Mt=u.views;f!==null&&(t.setRenderTargetFramebuffer(v,f.framebuffer),t.setRenderTarget(v));let Vt=!1;Mt.length!==F.cameras.length&&(F.cameras.length=0,Vt=!0);for(let Ot=0;Ot<Mt.length;Ot++){let he=Mt[Ot],Ae=null;if(f!==null)Ae=f.getViewport(he);else{let ze=d.getViewSubImage(h,he);Ae=ze.viewport,Ot===0&&(t.setRenderTargetTextures(v,ze.colorTexture,ze.depthStencilTexture),t.setRenderTarget(v))}let Lt=C[Ot];Lt===void 0&&(Lt=new Mn,Lt.layers.enable(Ot),Lt.viewport=new qe,C[Ot]=Lt),Lt.matrix.fromArray(he.transform.matrix),Lt.matrix.decompose(Lt.position,Lt.quaternion,Lt.scale),Lt.projectionMatrix.fromArray(he.projectionMatrix),Lt.projectionMatrixInverse.copy(Lt.projectionMatrix).invert(),Lt.viewport.set(Ae.x,Ae.y,Ae.width,Ae.height),Ot===0&&(F.matrix.copy(Lt.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Vt===!0&&F.cameras.push(Lt)}let At=s.enabledFeatures;if(At&&At.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){d=n.getBinding();let Ot=d.getDepthInformation(Mt[0]);Ot&&Ot.isValid&&Ot.texture&&p.init(Ot,s.renderState)}if(At&&At.includes("camera-access")&&x){t.state.unbindTexture(),d=n.getBinding();for(let Ot=0;Ot<Mt.length;Ot++){let he=Mt[Ot].camera;if(he){let Ae=g[he];Ae||(Ae=new ga,g[he]=Ae);let Lt=d.getCameraImage(he);Ae.sourceTexture=Lt}}}}for(let Mt=0;Mt<b.length;Mt++){let Vt=T[Mt],At=b[Mt];Vt!==null&&At!==void 0&&At.update(Vt,vt,c||o)}Q&&Q(et,vt),vt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:vt}),m=null}let Zt=new o0;Zt.setAnimationLoop(Rt),this.setAnimationLoop=function(et){Q=et},this.dispose=function(){}}},GM=new jt,g0=new Qt;g0.set(-1,0,0,0,1,0,0,0,1);function HM(i,t){function e(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,id(i)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,y,M,v){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),d(p,g)):g.isMeshPhongMaterial?(r(p,g),u(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),h(p,g),g.isMeshPhysicalMaterial&&f(p,g,v)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),x(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(o(p,g),g.isLineDashedMaterial&&a(p,g)):g.isPointsMaterial?l(p,g,y,M):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,e(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===Cn&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,e(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===Cn&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,e(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,e(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let y=t.get(g),M=y.envMap,v=y.envMapRotation;M&&(p.envMap.value=M,p.envMapRotation.value.setFromMatrix4(GM.makeRotationFromEuler(v)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(g0),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,p.aoMapTransform))}function o(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform))}function a(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,y,M){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*y,p.scale.value=M*.5,g.map&&(p.map.value=g.map,e(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function u(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function d(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function h(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function f(p,g,y){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Cn&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function x(p,g){let y=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function WM(i,t,e,n){let s={},r={};function o(y,M){let v=M.program;n.uniformBlockBinding(y,v,s[y.id])}function a(y,M){let v=s[y.id];v===void 0&&(m(y),v=l(y),s[y.id]=v,y.addEventListener("dispose",p));let b=M.program;n.updateUBOMapping(y,b);let T=t.render.frame;r[y.id]!==T&&(c(y),r[y.id]=T)}function l(y){let M=i.createBuffer(),v=y.__size,b=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,v,b),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function c(y){let M=s[y.id],v=y.uniforms,b=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let T=0,_=v.length;T<_;T++){let S=v[T];if(Array.isArray(S))for(let P=0,E=S.length;P<E;P++)u(S[P],T,P,b);else u(S,T,0,b)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(y,M,v,b){if(h(y,M,v,b)===!0){let T=y.__offset,_=y.value;if(Array.isArray(_)){let S=0;for(let P=0;P<_.length;P++){let E=_[P],L=x(E,!0);d(E,y.__data,S),S+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else d(_,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,y.__data)}}function d(y,M,v){typeof y=="number"||typeof y=="boolean"?M[v]=y:y.isMatrix3?(M[v]=y.elements[0],M[v+1]=y.elements[1],M[v+2]=y.elements[2],M[v+3]=0,M[v+4]=y.elements[3],M[v+5]=y.elements[4],M[v+6]=y.elements[5],M[v+7]=0,M[v+8]=y.elements[6],M[v+9]=y.elements[7],M[v+10]=y.elements[8],M[v+11]=0):ArrayBuffer.isView(y)?M.set(y.subarray(0,M.length-v),v):y.toArray(M,v)}function h(y,M,v,b){let T=y.value,_=M+"_"+v;if(Array.isArray(T)){b[_]===void 0&&(b[_]=[]);let S=b[_],P=!1;for(let E=0;E<T.length;E++)f(T[E],S,E)===!0&&(P=!0);return P}return f(T,b,_)}function f(y,M,v){if(M[v]===void 0)return typeof y=="number"||typeof y=="boolean"?M[v]=y:ArrayBuffer.isView(y)?M[v]=y.slice():M[v]=y.clone(),!0;{let b=M[v];if(typeof y=="number"||typeof y=="boolean"){if(b!==y)return M[v]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(b.equals(y)===!1)return b.copy(y),!0}}return!1}function m(y){let M=y.uniforms,v=0,b=16;for(let _=0,S=M.length;_<S;_++){let P=Array.isArray(M[_])?M[_]:[M[_]];for(let E=0,L=P.length;E<L;E++){let C=P[E],F=Array.isArray(C.value)?C.value:[C.value],I=Array.isArray(M[_])||Array.isArray(C.value),k=v;for(let Y=0,rt=F.length;Y<rt;Y++){let Z=F[Y],K=x(Z,I),Q=v%b,Rt=Q%K.boundary,Zt=Q+Rt;v+=Rt,Zt!==0&&b-Zt<K.storage&&(v+=b-Zt),Y===0&&(k=v),v+=K.storage}let q=C.type==="int"?Int32Array:C.type==="uint"?Uint32Array:Float32Array;C.__data=new q((v-k)/Float32Array.BYTES_PER_ELEMENT),C.__offset=k}}let T=v%b;return T>0&&(v+=b-T),y.__size=v,y.__cache={},this}function x(y,M){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=16,v.storage=48):y.isMatrix4?(v.boundary=16,v.storage=64):y.isTexture?Ht("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(v.boundary=16,v.storage=y.byteLength):Ht("WebGLRenderer: Unsupported uniform value type.",y),M===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function p(y){let M=y.target;M.removeEventListener("dispose",p),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function g(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:g}}var XM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ji=null;function qM(){return ji===null&&(ji=new gr(XM,16,16,qs,Ii),ji.name="DFG_LUT",ji.minFilter=je,ji.magFilter=je,ji.wrapS=qi,ji.wrapT=qi,ji.generateMipmaps=!1,ji.needsUpdate=!0),ji}var ka=class{constructor(t={}){let{canvas:e=Pm(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:f=zn}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let x=f,p=new Set([tu,Qc,Ra]),g=new Set([zn,xi,go,br,Kc,jc]),y=new Uint32Array(4),M=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},b=null,T=null,_=[],S=[],P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ki,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,L=!1,C=null,F=null,I=null,k=null;this._outputColorSpace=oi;let q=0,Y=0,rt=null,Z=-1,K=null,Q=new qe,Rt=new qe,Zt=null,et=new ee(0),vt=0,Mt=e.width,Vt=e.height,At=1,Kt=null,Ne=null,Ot=new qe(0,0,Mt,Vt),he=new qe(0,0,Mt,Vt),Ae=!1,Lt=new vs,ze=new ha,ke=!1,ae=!1,ge=new jt,Pt=new N,Je=new qe,$e={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ve=!1;function Ln(){return rt===null?At:1}let H=n;function jn(w,U){return e.getContext(w,U)}let De,ye,yt,Ue,It,Gt,D,A,G,ot,nt,lt,gt,tt,J,xt,B,j,$,pt,ct,mt,Ut;try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",zt,!1),e.addEventListener("webglcontextrestored",oe,!1),e.addEventListener("webglcontextcreationerror",St,!1),H===null){let U="webgl2";if(H=jn(U,w),H===null)throw jn(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ie()}catch(w){throw e.removeEventListener("webglcontextlost",zt,!1),e.removeEventListener("webglcontextrestored",oe,!1),e.removeEventListener("webglcontextcreationerror",St,!1),$t("WebGLRenderer: "+w.message),w}function ie(){De=new i1(H),De.init(),ct=new zM(H,De),ye=new qv(H,De,t,ct),yt=new BM(H,De),ye.reversedDepthBuffer&&h&&yt.buffers.depth.setReversed(!0),F=H.createFramebuffer(),I=H.createFramebuffer(),k=H.createFramebuffer(),Ue=new o1(H),It=new bM,Gt=new OM(H,De,yt,It,ye,ct,Ue),D=new n1(E),A=new l_(H),mt=new Wv(H,A),G=new s1(H,A,Ue,mt),ot=new l1(H,G,A,mt,Ue),j=new a1(H,ye,Gt),J=new Yv(It),nt=new SM(E,D,De,ye,mt,J),lt=new HM(E,It),gt=new wM,tt=new IM(De),B=new Hv(E,D,yt,ot,m,l),xt=new FM(E,ot,ye),Ut=new WM(H,Ue,ye,yt),$=new Xv(H,De,Ue),pt=new r1(H,De,Ue),Ue.programs=nt.programs,E.capabilities=ye,E.extensions=De,E.properties=It,E.renderLists=gt,E.shadowMap=xt,E.state=yt,E.info=Ue}x!==zn&&(P=new u1(x,e.width,e.height,a,s,r));let ut=new gd(E,H);this.xr=ut,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let w=De.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=De.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return At},this.setPixelRatio=function(w){w!==void 0&&(At=w,this.setSize(Mt,Vt,!1))},this.getSize=function(w){return w.set(Mt,Vt)},this.setSize=function(w,U,V=!0){if(ut.isPresenting){Ht("WebGLRenderer: Can't change size while VR device is presenting.");return}Mt=w,Vt=U,e.width=Math.floor(w*At),e.height=Math.floor(U*At),V===!0&&(e.style.width=w+"px",e.style.height=U+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,w,U)},this.getDrawingBufferSize=function(w){return w.set(Mt*At,Vt*At).floor()},this.setDrawingBufferSize=function(w,U,V){Mt=w,Vt=U,At=V,e.width=Math.floor(w*V),e.height=Math.floor(U*V),this.setViewport(0,0,w,U)},this.setEffects=function(w){if(x===zn){$t("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let U=0;U<w.length;U++)if(w[U].isOutputPass===!0){Ht("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(Q)},this.getViewport=function(w){return w.copy(Ot)},this.setViewport=function(w,U,V,z){w.isVector4?Ot.set(w.x,w.y,w.z,w.w):Ot.set(w,U,V,z),yt.viewport(Q.copy(Ot).multiplyScalar(Ln()).round())},this.getScissor=function(w){return w.copy(he)},this.setScissor=function(w,U,V,z){w.isVector4?he.set(w.x,w.y,w.z,w.w):he.set(w,U,V,z),yt.scissor(Rt.copy(he).multiplyScalar(Ln()).round())},this.getScissorTest=function(){return Ae},this.setScissorTest=function(w){yt.setScissorTest(Ae=w)},this.setOpaqueSort=function(w){Kt=w},this.setTransparentSort=function(w){Ne=w},this.getClearColor=function(w){return w.copy(B.getClearColor())},this.setClearColor=function(){B.setClearColor(...arguments)},this.getClearAlpha=function(){return B.getClearAlpha()},this.setClearAlpha=function(){B.setClearAlpha(...arguments)},this.clear=function(w=!0,U=!0,V=!0){let z=0;if(w){let X=!1;if(rt!==null){let at=rt.texture.format;X=p.has(at)}if(X){let at=rt.texture.type,bt=g.has(at),ht=B.getClearColor(),wt=B.getClearAlpha(),Dt=ht.r,Yt=ht.g,ue=ht.b;bt?(y[0]=Dt,y[1]=Yt,y[2]=ue,y[3]=wt,H.clearBufferuiv(H.COLOR,0,y)):(M[0]=Dt,M[1]=Yt,M[2]=ue,M[3]=wt,H.clearBufferiv(H.COLOR,0,M))}else z|=H.COLOR_BUFFER_BIT}U&&(z|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),V&&(z|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&H.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),C=w},this.dispose=function(){e.removeEventListener("webglcontextlost",zt,!1),e.removeEventListener("webglcontextrestored",oe,!1),e.removeEventListener("webglcontextcreationerror",St,!1),B.dispose(),gt.dispose(),tt.dispose(),Gt.dispose(),It.dispose(),D.dispose(),ot.dispose(),G.dispose(),mt.dispose(),Ut.dispose(),nt.dispose(),ut.dispose(),ut.removeEventListener("sessionstart",Il),ut.removeEventListener("sessionend",or),Hi.stop()};function zt(w){w.preventDefault(),td("WebGLRenderer: Context Lost."),L=!0}function oe(){td("WebGLRenderer: Context Restored."),L=!1;let w=Ue.autoReset,U=xt.enabled,V=xt.autoUpdate,z=xt.needsUpdate,X=xt.type;ie(),Ue.autoReset=w,xt.enabled=U,xt.autoUpdate=V,xt.needsUpdate=z,xt.type=X}function St(w){$t("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function le(w){let U=w.target;U.removeEventListener("dispose",le),Fe(U)}function Fe(w){se(w),It.remove(w)}function se(w){let U=It.get(w).programs;U!==void 0&&(U.forEach(function(V){nt.releaseProgram(V)}),w.isShaderMaterial&&nt.releaseShaderCache(w))}this.renderBufferDirect=function(w,U,V,z,X,at){U===null&&(U=$e);let bt=X.isMesh&&X.matrixWorld.determinantAffine()<0,ht=Tt(w,U,V,z,X);yt.setMaterial(z,bt);let wt=V.index,Dt=1;if(z.wireframe===!0){if(wt=G.getWireframeAttribute(V),wt===void 0)return;Dt=2}let Yt=V.drawRange,ue=V.attributes.position,Ft=Yt.start*Dt,me=(Yt.start+Yt.count)*Dt;at!==null&&(Ft=Math.max(Ft,at.start*Dt),me=Math.min(me,(at.start+at.count)*Dt)),wt!==null?(Ft=Math.max(Ft,0),me=Math.min(me,wt.count)):ue!=null&&(Ft=Math.max(Ft,0),me=Math.min(me,ue.count));let hn=me-Ft;if(hn<0||hn===1/0)return;mt.setup(X,z,ht,V,wt);let Be,Pe=$;if(wt!==null&&(Be=A.get(wt),Pe=pt,Pe.setIndex(Be)),X.isMesh)z.wireframe===!0?(yt.setLineWidth(z.wireframeLinewidth*Ln()),Pe.setMode(H.LINES)):Pe.setMode(H.TRIANGLES);else if(X.isLine){let Nn=z.linewidth;Nn===void 0&&(Nn=1),yt.setLineWidth(Nn*Ln()),X.isLineSegments?Pe.setMode(H.LINES):X.isLineLoop?Pe.setMode(H.LINE_LOOP):Pe.setMode(H.LINE_STRIP)}else X.isPoints?Pe.setMode(H.POINTS):X.isSprite&&Pe.setMode(H.TRIANGLES);if(X.isBatchedMesh)if(De.get("WEBGL_multi_draw"))Pe.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let Nn=X._multiDrawStarts,Bt=X._multiDrawCounts,Wn=X._multiDrawCount,Me=wt?A.get(wt).bytesPerElement:1,lr=It.get(z).currentProgram.getUniforms();for(let Dn=0;Dn<Wn;Dn++)lr.setValue(H,"_gl_DrawID",Dn),Pe.render(Nn[Dn]/Me,Bt[Dn])}else if(X.isInstancedMesh)Pe.renderInstances(Ft,hn,X.count);else if(V.isInstancedBufferGeometry){let Nn=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Bt=Math.min(V.instanceCount,Nn);Pe.renderInstances(Ft,hn,Bt)}else Pe.render(Ft,hn)};function Ve(w,U,V,z){C!==null&&w.isNodeMaterial&&C.setObject(z,w),ke===!0&&J.setState(w,V,!1),w.transparent===!0&&w.side===ni&&w.forceSinglePass===!1?(w.side=Cn,w.needsUpdate=!0,O(w,U,z),w.side=Pi,w.needsUpdate=!0,O(w,U,z),w.side=ni):O(w,U,z)}this.compile=function(w,U,V=null){V===null&&(V=w),C!==null&&C.renderStart(w,U,V),T=tt.get(V),T.init(U),S.push(T),V.traverseVisible(function(X){X.isLight&&X.layers.test(U.layers)&&(T.pushLight(X),X.castShadow&&T.pushShadow(X))}),w!==V&&w.traverseVisible(function(X){X.isLight&&X.layers.test(U.layers)&&(T.pushLight(X),X.castShadow&&T.pushShadow(X))}),T.setupLights(),C!==null&&C.updateLights(T.state.lightsArray),ae=this.localClippingEnabled,ke=J.init(this.clippingPlanes,ae),ke===!0&&J.setGlobalState(this.clippingPlanes,U),C!==null&&xt.render(T.state.shadowsArray,V,U);let z=new Set;return w.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let at=X.material;if(at)if(Array.isArray(at))for(let bt=0;bt<at.length;bt++){let ht=at[bt];Ve(ht,V,U,X),z.add(ht)}else Ve(at,V,U,X),z.add(at)}),T=S.pop(),C!==null&&C.renderEnd(),z},this.compileAsync=function(w,U,V=null){let z=this.compile(w,U,V);return new Promise(X=>{function at(){if(z.forEach(function(bt){let wt=It.get(bt).currentProgram;(wt===void 0||wt.isReady())&&z.delete(bt)}),z.size===0){X(w);return}setTimeout(at,10)}De.get("KHR_parallel_shader_compile")!==null?at():setTimeout(at,10)})};let Nr=null;function Dr(w){Nr&&Nr(w)}function Il(){Hi.stop()}function or(){Hi.start()}let Hi=new o0;Hi.setAnimationLoop(Dr),typeof self<"u"&&Hi.setContext(self),this.setAnimationLoop=function(w){Nr=w,ut.setAnimationLoop(w),w===null?Hi.stop():Hi.start()},ut.addEventListener("sessionstart",Il),ut.addEventListener("sessionend",or),this.render=function(w,U){if(U!==void 0&&U.isCamera!==!0){$t("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;C!==null&&C.renderStart(w,U);let V=ut.enabled===!0&&ut.isPresenting===!0,z=P!==null&&(rt===null||V)&&P.begin(E,rt);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),ut.enabled===!0&&ut.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(ut.cameraAutoUpdate===!0&&ut.updateCamera(U),U=ut.getCamera()),w.isScene===!0&&w.onBeforeRender(E,w,U,rt),T=tt.get(w,S.length),T.init(U),T.state.textureUnits=Gt.getTextureUnits(),S.push(T),ge.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?ze.setFromArrayCamera(U):Lt.setFromProjectionMatrix(ge,pi,U.reversedDepth),ae=this.localClippingEnabled,ke=J.init(this.clippingPlanes,ae),b=gt.get(w,_.length),b.init(),_.push(b),this.info.render.frame++,ut.enabled===!0&&ut.isPresenting===!0){let bt=E.xr.getDepthSensingMesh();bt!==null&&Jo(bt,U,-1/0,E.sortObjects)}Jo(w,U,0,E.sortObjects),b.finish(),C!==null&&C.updateLights(T.state.lightsArray),E.sortObjects===!0&&b.sort(Kt,Ne),ve=ut.enabled===!1||ut.isPresenting===!1||ut.hasDepthSensing()===!1,ve&&B.addToRenderList(b,w),this.info.autoReset===!0&&this.info.reset(),ke===!0&&J.beginShadows();let X=T.state.shadowsArray;if(xt.render(X,w,U),ke===!0&&J.endShadows(),(z&&P.hasRenderPass())===!1){let bt=b.opaque,ht=b.transmissive;if(T.setupLights(),U.isArrayCamera){let wt=U.cameras;if(ht.length>0)for(let Dt=0,Yt=wt.length;Dt<Yt;Dt++){let ue=wt[Dt];Fr(bt,ht,w,ue)}ve&&B.render(w);for(let Dt=0,Yt=wt.length;Dt<Yt;Dt++){let ue=wt[Dt];Ur(b,w,ue,ue.viewport)}}else ht.length>0&&Fr(bt,ht,w,U),ve&&B.render(w),Ur(b,w,U)}rt!==null&&Y===0&&(Gt.updateMultisampleRenderTarget(rt),Gt.updateRenderTargetMipmap(rt)),z&&P.end(E),w.isScene===!0&&w.onAfterRender(E,w,U),mt.resetDefaultState(),Z=-1,K=null,S.pop(),S.length>0?(T=S[S.length-1],Gt.setTextureUnits(T.state.textureUnits),ke===!0&&J.setGlobalState(E.clippingPlanes,T.state.camera)):T=null,_.pop(),_.length>0?b=_[_.length-1]:b=null,C!==null&&C.renderEnd()};function Jo(w,U,V,z){if(w.visible===!1)return;if(w.layers.test(U.layers)){if(w.isGroup)V=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(U);else if(w.isLight)T.pushLight(w),w.castShadow&&T.pushShadow(w);else if(w.isSprite){let bt=U.isArrayCamera?ze:Lt;if(!w.frustumCulled||w.intersectsFrustum(bt)){z&&Je.setFromMatrixPosition(w.matrixWorld).applyMatrix4(ge);let ht=ot.update(w),wt=w.material;wt.visible&&b.push(w,ht,wt,V,Je.z,null,U)}}else if(w.isMesh||w.isLine||w.isPoints){let bt=U.isArrayCamera?ze:Lt;if(!w.frustumCulled||w.intersectsFrustum(bt)){let ht=ot.update(w),wt=w.material;if(z&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Je.copy(w.boundingSphere.center)):(ht.boundingSphere===null&&ht.computeBoundingSphere(),Je.copy(ht.boundingSphere.center)),Je.applyMatrix4(w.matrixWorld).applyMatrix4(ge)),Array.isArray(wt)){let Dt=ht.groups;for(let Yt=0,ue=Dt.length;Yt<ue;Yt++){let Ft=Dt[Yt],me=wt[Ft.materialIndex];me&&me.visible&&b.push(w,ht,me,V,Je.z,Ft,U)}}else wt.visible&&b.push(w,ht,wt,V,Je.z,null,U)}}}let at=w.children;for(let bt=0,ht=at.length;bt<ht;bt++)Jo(at[bt],U,V,z)}function Ur(w,U,V,z){let{opaque:X,transmissive:at,transparent:bt}=w;T.setupLightsView(V),ke===!0&&J.setGlobalState(E.clippingPlanes,V),z&&yt.viewport(Q.copy(z)),X.length>0&&ar(X,U,V),at.length>0&&ar(at,U,V),bt.length>0&&ar(bt,U,V),yt.buffers.depth.setTest(!0),yt.buffers.depth.setMask(!0),yt.buffers.color.setMask(!0),yt.setPolygonOffset(!1)}function Fr(w,U,V,z){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[z.id]===void 0){let Ft=De.has("EXT_color_buffer_half_float")||De.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[z.id]=new En(1,1,{generateMipmaps:!0,type:Ft?Ii:zn,minFilter:bs,samples:Math.max(4,ye.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:fe.workingColorSpace})}let at=T.state.transmissionRenderTarget[z.id],bt=z.viewport||Q;at.setSize(bt.z*E.transmissionResolutionScale,bt.w*E.transmissionResolutionScale);let ht=E.getRenderTarget(),wt=E.getActiveCubeFace(),Dt=E.getActiveMipmapLevel();E.setRenderTarget(at),E.getClearColor(et),vt=E.getClearAlpha(),vt<1&&E.setClearColor(16777215,.5),E.clear(),ve&&B.render(V);let Yt=E.toneMapping;E.toneMapping=Ki;let ue=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),T.setupLightsView(z),ke===!0&&J.setGlobalState(E.clippingPlanes,z),ar(w,V,z),Gt.updateMultisampleRenderTarget(at),Gt.updateRenderTargetMipmap(at),De.has("WEBGL_multisampled_render_to_texture")===!1){let Ft=!1;for(let me=0,hn=U.length;me<hn;me++){let Be=U[me],{object:Pe,geometry:Nn,material:Bt,group:Wn}=Be;if(Bt.side===ni&&Pe.layers.test(z.layers)){let Me=Bt.side;Bt.side=Cn,Bt.needsUpdate=!0,$o(Pe,V,z,Nn,Bt,Wn),Bt.side=Me,Bt.needsUpdate=!0,Ft=!0}}Ft===!0&&(Gt.updateMultisampleRenderTarget(at),Gt.updateRenderTargetMipmap(at))}E.setRenderTarget(ht,wt,Dt),E.setClearColor(et,vt),ue!==void 0&&(z.viewport=ue),E.toneMapping=Yt}function ar(w,U,V){let z=U.isScene===!0?U.overrideMaterial:null;for(let X=0,at=w.length;X<at;X++){let bt=w[X],{object:ht,geometry:wt,group:Dt}=bt,Yt=bt.material;Yt.allowOverride===!0&&z!==null&&(Yt=z),ht.layers.test(V.layers)&&$o(ht,U,V,wt,Yt,Dt)}}function $o(w,U,V,z,X,at){C!==null&&X.isNodeMaterial&&C.setObject(w,X),w.onBeforeRender(E,U,V,z,X,at),w.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),X.onBeforeRender(E,U,V,z,w,at),X.transparent===!0&&X.side===ni&&X.forceSinglePass===!1?(X.side=Cn,X.needsUpdate=!0,E.renderBufferDirect(V,U,z,X,w,at),X.side=Pi,X.needsUpdate=!0,E.renderBufferDirect(V,U,z,X,w,at),X.side=ni):E.renderBufferDirect(V,U,z,X,w,at),w.onAfterRender(E,U,V,z,X,at)}function R(w){let U=0;for(let V of w)V.texture!==null&&U++;return U}function O(w,U,V){U.isScene!==!0&&(U=$e);let z=It.get(w),X=T.state.lights,at=T.state.shadowsArray,bt=X.state.version,ht=nt.getParameters(w,X.state,at,U,V,T.state.lightProbeGridArray),wt=nt.getProgramCacheKey(ht),Dt=z.programs;z.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?U.environment:null,z.fog=U.fog;let Yt=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;z.envMap=D.get(w.envMap||z.environment,Yt),z.envMapRotation=z.environment!==null&&w.envMap===null?U.environmentRotation:w.envMapRotation,Dt===void 0&&(w.addEventListener("dispose",le),Dt=new Map,z.programs=Dt,z.programVariants=new Map);let ue=Dt.get(wt);if(ue!==void 0){if(z.currentProgram===ue&&z.lightsStateVersion===bt)return _t(w,ht),ue}else ht.uniforms=nt.getUniforms(w),C!==null&&w.isNodeMaterial&&C.build(w,V,ht),w.onBeforeCompile(ht,E),ue=nt.acquireProgram(ht,wt),Dt.set(wt,ue),z.uniforms=ht.uniforms;let Ft=z.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ft.clippingPlanes=J.uniform),_t(w,ht),z.needsLights=Nt(w),z.lightsStateVersion=bt,z.needsLights&&(Ft.ambientLightColor.value=X.state.ambient,Ft.lightProbe.value=X.state.probe,Ft.sunLights.value=X.state.sun,Ft.sunLightShadows.value=X.state.sunShadow,Ft.directionalLights.value=X.state.directional,Ft.directionalLightShadows.value=X.state.directionalShadow,Ft.spotLights.value=X.state.spot,Ft.spotLightShadows.value=X.state.spotShadow,Ft.rectAreaLights.value=X.state.rectArea,Ft.ltc_1.value=X.state.rectAreaLTC1,Ft.ltc_2.value=X.state.rectAreaLTC2,Ft.pointLights.value=X.state.point,Ft.pointLightShadows.value=X.state.pointShadow,Ft.hemisphereLights.value=X.state.hemi,Ft.sunShadowMatrix.value=X.state.sunShadowMatrix,Ft.sunShadowCascade.value=X.state.sunShadowCascade,Ft.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Ft.spotLightMatrix.value=X.state.spotLightMatrix,Ft.spotLightMap.value=X.state.spotLightMap,Ft.pointShadowMatrix.value=X.state.pointShadowMatrix),z.numLightProbeGrids=R(T.state.lightProbeGridArray),z.currentProgram=ue,z.uniformsList=null,ue}function W(w,U,V,z,X){let at=It.get(w),bt=at.currentProgram.id+","+z+","+X,ht=at.programVariants.get(bt);return ht===void 0?(ht=O(w,U,V),at.programVariants.set(bt,ht)):(at.currentProgram=ht,at.uniformsList=null,at.outputColorSpace=z,at.toneMapping=X),ht}function it(w){if(w.uniformsList===null){let U=w.currentProgram.getUniforms();w.uniformsList=xo.seqWithValue(U.seq,w.uniforms)}return w.uniformsList}function _t(w,U){let V=It.get(w);V.outputColorSpace=U.outputColorSpace,V.batching=U.batching,V.batchingColor=U.batchingColor,V.instancing=U.instancing,V.instancingColor=U.instancingColor,V.instancingMorph=U.instancingMorph,V.skinning=U.skinning,V.morphTargets=U.morphTargets,V.morphNormals=U.morphNormals,V.morphColors=U.morphColors,V.morphTargetsCount=U.morphTargetsCount,V.numClippingPlanes=U.numClippingPlanes,V.numIntersection=U.numClipIntersection,V.vertexAlphas=U.vertexAlphas,V.vertexTangents=U.vertexTangents,V.toneMapping=U.toneMapping}function Tt(w,U,V,z,X){U.isScene!==!0&&(U=$e),Gt.resetTextureUnits();let at=U.fog,bt=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?U.environment:null,ht=rt===null?E.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:fe.workingColorSpace,wt=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,Dt=D.get(z.envMap||bt,wt),Yt=z.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,ue=!!V.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Ft=!!V.morphAttributes.position,me=!!V.morphAttributes.normal,hn=!!V.morphAttributes.color,Be=Ki;z.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(Be=E.toneMapping);let Pe=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Nn=Pe!==void 0?Pe.length:0,Bt=It.get(z),Wn=T.state.lights;if(ke===!0&&(ae===!0||w!==K)){let Ye=w===K&&z.id===Z;J.setState(z,w,Ye)}let Me=!1,lr=!1;z.version===Bt.__version?Bt.needsLights&&Bt.lightsStateVersion!==Wn.state.version||X.isBatchedMesh&&Bt.batching===!1||!X.isBatchedMesh&&Bt.batching===!0||X.isBatchedMesh&&Bt.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Bt.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Bt.instancing===!1||!X.isInstancedMesh&&Bt.instancing===!0||X.isSkinnedMesh&&Bt.skinning===!1||!X.isSkinnedMesh&&Bt.skinning===!0||X.isInstancedMesh&&Bt.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Bt.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Bt.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Bt.instancingMorph===!1&&X.morphTexture!==null||Bt.envMap!==Dt||z.fog===!0&&Bt.fog!==at||Bt.numClippingPlanes!==void 0&&(Bt.numClippingPlanes!==J.numPlanes||Bt.numIntersection!==J.numIntersection)||Bt.vertexAlphas!==Yt||Bt.vertexTangents!==ue||Bt.morphTargets!==Ft||Bt.morphNormals!==me||Bt.morphColors!==hn||Bt.morphTargetsCount!==Nn||Bt.numLightProbeGrids!==R(T.state.lightProbeGridArray)?Me=!0:(Bt.outputColorSpace!==ht||Bt.toneMapping!==Be)&&(lr=!0):(Me=!0,Bt.__version=z.version);let Dn=Bt.currentProgram;(Me===!0||lr===!0)&&(Dn=lr===!0?W(z,U,X,ht,Be):O(z,U,X),C&&z.isNodeMaterial&&C.onUpdateProgram(z,Dn,Bt));let Ll=!1,Us=!1,cr=!1,_e=Dn.getUniforms(),An=Bt.uniforms;if(yt.useProgram(Dn.program)&&(Ll=!0,Us=!0,cr=!0),z.id!==Z&&(Z=z.id,Us=!0),Ll||K!==w){yt.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),_e.setValue(H,"projectionMatrix",w.projectionMatrix),_e.setValue(H,"viewMatrix",w.matrixWorldInverse);let yn=_e.map.cameraPosition;yn!==void 0&&yn.setValue(H,Pt.setFromMatrixPosition(w.matrixWorld)),ye.logarithmicDepthBuffer&&_e.setValue(H,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&_e.setValue(H,"isOrthographic",w.isOrthographicCamera===!0),K!==w&&(K=w,Us=!0,cr=!0)}if(Bt.needsLights&&(Wn.state.sunShadowMap.length>0&&_e.setValue(H,"sunShadowMap",Wn.state.sunShadowMap,Gt),Wn.state.directionalShadowMap.length>0&&_e.setValue(H,"directionalShadowMap",Wn.state.directionalShadowMap,Gt),Wn.state.spotShadowMap.length>0&&_e.setValue(H,"spotShadowMap",Wn.state.spotShadowMap,Gt),Wn.state.pointShadowMap.length>0&&_e.setValue(H,"pointShadowMap",Wn.state.pointShadowMap,Gt)),X.isSkinnedMesh){_e.setOptional(H,X,"bindMatrix"),_e.setOptional(H,X,"bindMatrixInverse");let Ye=X.skeleton;Ye&&(Ye.boneTexture===null&&Ye.computeBoneTexture(),_e.setValue(H,"boneTexture",Ye.boneTexture,Gt))}X.isBatchedMesh&&(_e.setOptional(H,X,"batchingTexture"),_e.setValue(H,"batchingTexture",X._matricesTexture,Gt),_e.setOptional(H,X,"batchingIdTexture"),_e.setValue(H,"batchingIdTexture",X._indirectTexture,Gt),_e.setOptional(H,X,"batchingColorTexture"),X._colorsTexture!==null&&_e.setValue(H,"batchingColorTexture",X._colorsTexture,Gt));let Ti=V.morphAttributes;if((Ti.position!==void 0||Ti.normal!==void 0||Ti.color!==void 0)&&j.update(X,V,Dn),(Us||Bt.receiveShadow!==X.receiveShadow)&&(Bt.receiveShadow=X.receiveShadow,_e.setValue(H,"receiveShadow",X.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&U.environment!==null&&(An.envMapIntensity.value=U.environmentIntensity),An.dfgLUT!==void 0&&(An.dfgLUT.value=qM()),Us){if(_e.setValue(H,"toneMappingExposure",E.toneMappingExposure),Bt.needsLights&&dt(An,cr),at&&z.fog===!0&&lt.refreshFogUniforms(An,at),lt.refreshMaterialUniforms(An,z,At,Vt,T.state.transmissionRenderTarget[w.id]),Bt.needsLights&&Bt.numLightProbeGrids>0){let Ye=v,yn=0;for(let us of T.state.lightProbeGridArray)us.texture!==null&&(Ye.textures[yn]=us.texture,Ye.min[yn]=us.boundingBox.min,Ye.max[yn]=us.boundingBox.max,Ye.resolution[yn]=us.resolution,yn++);for(let us in Ye)Ye[us].length=yn;An.probesSH.value=Ye.textures,An.probesMin.value=Ye.min,An.probesMax.value=Ye.max,An.probesResolution.value=Ye.resolution}xo.upload(H,it(Bt),An,Gt)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(xo.upload(H,it(Bt),An,Gt),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&_e.setValue(H,"center",X.center),_e.setValue(H,"modelViewMatrix",X.modelViewMatrix),_e.setValue(H,"normalMatrix",X.normalMatrix),_e.setValue(H,"modelMatrix",X.matrixWorld),z.uniformsGroups!==void 0){let Ye=z.uniformsGroups;for(let yn=0,us=Ye.length;yn<us;yn++){let dp=Ye[yn];Ut.update(dp,Dn),Ut.bind(dp,Dn)}}return Dn}function dt(w,U){w.ambientLightColor.needsUpdate=U,w.lightProbe.needsUpdate=U,w.sunLights.needsUpdate=U,w.sunLightShadows.needsUpdate=U,w.directionalLights.needsUpdate=U,w.directionalLightShadows.needsUpdate=U,w.pointLights.needsUpdate=U,w.pointLightShadows.needsUpdate=U,w.spotLights.needsUpdate=U,w.spotLightShadows.needsUpdate=U,w.rectAreaLights.needsUpdate=U,w.hemisphereLights.needsUpdate=U}function Nt(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return Y},this.getRenderTarget=function(){return rt},this.setRenderTargetTextures=function(w,U,V){let z=It.get(w);z.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),It.get(w.texture).__webglTexture=U,It.get(w.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:V,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,U){let V=It.get(w);V.__webglFramebuffer=U,V.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(w,U=0,V=0){rt=w,q=U,Y=V;let z=null,X=!1,at=!1;if(w){let ht=It.get(w);if(ht.__useDefaultFramebuffer!==void 0){yt.bindFramebuffer(H.FRAMEBUFFER,ht.__webglFramebuffer),Q.copy(w.viewport),Rt.copy(w.scissor),Zt=w.scissorTest,yt.viewport(Q),yt.scissor(Rt),yt.setScissorTest(Zt),Z=-1;return}else if(ht.__webglFramebuffer===void 0)Gt.setupRenderTarget(w);else if(ht.__hasExternalTextures)Gt.rebindTextures(w,It.get(w.texture).__webglTexture,It.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Yt=w.depthTexture;if(ht.__boundDepthTexture!==Yt){if(Yt!==null&&It.has(Yt)&&(w.width!==Yt.image.width||w.height!==Yt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Gt.setupDepthRenderbuffer(w)}}let wt=w.texture;(wt.isData3DTexture||wt.isDataArrayTexture||wt.isCompressedArrayTexture)&&(at=!0);let Dt=It.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Dt[U])?z=Dt[U][V]:z=Dt[U],X=!0):w.samples>0&&Gt.useMultisampledRTT(w)===!1?z=It.get(w).__webglMultisampledFramebuffer:Array.isArray(Dt)?z=Dt[V]:z=Dt,Q.copy(w.viewport),Rt.copy(w.scissor),Zt=w.scissorTest}else Q.copy(Ot).multiplyScalar(At).floor(),Rt.copy(he).multiplyScalar(At).floor(),Zt=Ae;if(V!==0&&(z=F),yt.bindFramebuffer(H.FRAMEBUFFER,z)&&yt.drawBuffers(w,z),yt.viewport(Q),yt.scissor(Rt),yt.setScissorTest(Zt),X){let ht=It.get(w.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+U,ht.__webglTexture,V)}else if(at){let ht=U;for(let wt=0;wt<w.textures.length;wt++){let Dt=It.get(w.textures[wt]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+wt,Dt.__webglTexture,V,ht)}}else if(w!==null&&V!==0){let ht=It.get(w.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,ht.__webglTexture,V)}Z=-1};function qt(w){let U=It.get(w);return(U.__readFormat!==w.format||U.__readType!==w.type)&&(U.__readFormat=w.format,U.__readType=w.type,U.__formatReadable=ye.textureFormatReadable(w.format),U.__typeReadable=ye.textureTypeReadable(w.type)),U}this.readRenderTargetPixels=function(w,U,V,z,X,at,bt,ht=0){if(!(w&&w.isWebGLRenderTarget)){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let wt=It.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&bt!==void 0&&(wt=wt[bt],Array.isArray(wt)&&(wt=wt[0])),wt){yt.bindFramebuffer(H.FRAMEBUFFER,wt);try{let Dt=w.textures[ht],Yt=Dt.format,ue=Dt.type;w.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+ht);let Ft=qt(Dt);if(Ft.__formatReadable===!1){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ft.__typeReadable===!1){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=w.width-z&&V>=0&&V<=w.height-X&&H.readPixels(U,V,z,X,ct.convert(Yt),ct.convert(ue),at)}finally{let Dt=rt!==null?It.get(rt).__webglFramebuffer:null;yt.bindFramebuffer(H.FRAMEBUFFER,Dt)}}},this.readRenderTargetPixelsAsync=async function(w,U,V,z,X,at,bt,ht=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let wt=It.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&bt!==void 0&&(wt=wt[bt],Array.isArray(wt)&&(wt=wt[0])),wt)if(U>=0&&U<=w.width-z&&V>=0&&V<=w.height-X){yt.bindFramebuffer(H.FRAMEBUFFER,wt);let Dt=w.textures[ht],Yt=Dt.format,ue=Dt.type;w.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+ht);let Ft=qt(Dt);if(Ft.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ft.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let me=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,me),H.bufferData(H.PIXEL_PACK_BUFFER,at.byteLength,H.STREAM_READ),H.readPixels(U,V,z,X,ct.convert(Yt),ct.convert(ue),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null);let hn=rt!==null?It.get(rt).__webglFramebuffer:null;yt.bindFramebuffer(H.FRAMEBUFFER,hn);let Be=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await Lm(H,Be,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,me),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,at),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(me),H.deleteSync(Be),at}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,U=null,V=0){let z=Math.pow(2,-V),X=Math.floor(w.image.width*z),at=Math.floor(w.image.height*z),bt=U!==null?U.x:0,ht=U!==null?U.y:0;Gt.setTexture2D(w,0),H.copyTexSubImage2D(H.TEXTURE_2D,V,0,0,bt,ht,X,at),yt.unbindTexture()},this.copyTextureToTexture=function(w,U,V=null,z=null,X=0,at=0){let bt,ht,wt,Dt,Yt,ue,Ft,me,hn,Be=w.isCompressedTexture?w.mipmaps[at]:w.image;if(V!==null)bt=V.max.x-V.min.x,ht=V.max.y-V.min.y,wt=V.isBox3?V.max.z-V.min.z:1,Dt=V.min.x,Yt=V.min.y,ue=V.isBox3?V.min.z:0;else{let _e=Math.pow(2,-X);bt=Math.floor(Be.width*_e),ht=Math.floor(Be.height*_e),w.isDataArrayTexture?wt=Be.depth:w.isData3DTexture?wt=Math.floor(Be.depth*_e):wt=1,Dt=0,Yt=0,ue=0}z!==null?(Ft=z.x,me=z.y,hn=z.z):(Ft=0,me=0,hn=0);let Pe=ct.convert(U.format),Nn=ct.convert(U.type),Bt;U.isData3DTexture?(Gt.setTexture3D(U,0),Bt=H.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Gt.setTexture2DArray(U,0),Bt=H.TEXTURE_2D_ARRAY):(Gt.setTexture2D(U,0),Bt=H.TEXTURE_2D),yt.activeTexture(H.TEXTURE0),yt.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,U.flipY),yt.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),yt.pixelStorei(H.UNPACK_ALIGNMENT,U.unpackAlignment);let Wn=yt.getParameter(H.UNPACK_ROW_LENGTH),Me=yt.getParameter(H.UNPACK_IMAGE_HEIGHT),lr=yt.getParameter(H.UNPACK_SKIP_PIXELS),Dn=yt.getParameter(H.UNPACK_SKIP_ROWS),Ll=yt.getParameter(H.UNPACK_SKIP_IMAGES);yt.pixelStorei(H.UNPACK_ROW_LENGTH,Be.width),yt.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Be.height),yt.pixelStorei(H.UNPACK_SKIP_PIXELS,Dt),yt.pixelStorei(H.UNPACK_SKIP_ROWS,Yt),yt.pixelStorei(H.UNPACK_SKIP_IMAGES,ue);let Us=w.isDataArrayTexture||w.isData3DTexture,cr=U.isDataArrayTexture||U.isData3DTexture;if(w.isDepthTexture){let _e=It.get(w),An=It.get(U),Ti=It.get(_e.__renderTarget),Ye=It.get(An.__renderTarget);yt.bindFramebuffer(H.READ_FRAMEBUFFER,Ti.__webglFramebuffer),yt.bindFramebuffer(H.DRAW_FRAMEBUFFER,Ye.__webglFramebuffer);for(let yn=0;yn<wt;yn++)Us&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,It.get(w).__webglTexture,X,ue+yn),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,It.get(U).__webglTexture,at,hn+yn)),H.blitFramebuffer(Dt,Yt,Dt+bt,Yt+ht,Ft,me,Ft+bt,me+ht,H.DEPTH_BUFFER_BIT,H.NEAREST);yt.bindFramebuffer(H.READ_FRAMEBUFFER,null),yt.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(X!==0||w.isRenderTargetTexture||It.has(w)){let _e=It.get(w),An=It.get(U);yt.bindFramebuffer(H.READ_FRAMEBUFFER,I),yt.bindFramebuffer(H.DRAW_FRAMEBUFFER,k);for(let Ti=0;Ti<wt;Ti++)Us?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,_e.__webglTexture,X,ue+Ti):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,_e.__webglTexture,X),cr?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,An.__webglTexture,at,hn+Ti):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,An.__webglTexture,at),X!==0?H.blitFramebuffer(Dt,Yt,Dt+bt,Yt+ht,Ft,me,Ft+bt,me+ht,H.COLOR_BUFFER_BIT,H.NEAREST):cr?H.copyTexSubImage3D(Bt,at,Ft,me,hn+Ti,Dt,Yt,bt,ht):H.copyTexSubImage2D(Bt,at,Ft,me,Dt,Yt,bt,ht);yt.bindFramebuffer(H.READ_FRAMEBUFFER,null),yt.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else cr?w.isDataTexture||w.isData3DTexture?H.texSubImage3D(Bt,at,Ft,me,hn,bt,ht,wt,Pe,Nn,Be.data):U.isCompressedArrayTexture?H.compressedTexSubImage3D(Bt,at,Ft,me,hn,bt,ht,wt,Pe,Be.data):H.texSubImage3D(Bt,at,Ft,me,hn,bt,ht,wt,Pe,Nn,Be):w.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,at,Ft,me,bt,ht,Pe,Nn,Be.data):w.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,at,Ft,me,Be.width,Be.height,Pe,Be.data):H.texSubImage2D(H.TEXTURE_2D,at,Ft,me,bt,ht,Pe,Nn,Be);yt.pixelStorei(H.UNPACK_ROW_LENGTH,Wn),yt.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Me),yt.pixelStorei(H.UNPACK_SKIP_PIXELS,lr),yt.pixelStorei(H.UNPACK_SKIP_ROWS,Dn),yt.pixelStorei(H.UNPACK_SKIP_IMAGES,Ll),at===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&H.generateMipmap(Bt),yt.unbindTexture()},this.initRenderTarget=function(w){It.get(w).__webglFramebuffer===void 0&&Gt.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Gt.setTextureCube(w,0):w.isData3DTexture?Gt.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Gt.setTexture2DArray(w,0):Gt.setTexture2D(w,0),yt.unbindTexture()},this.resetState=function(){q=0,Y=0,rt=null,yt.reset(),mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=fe._getDrawingBufferColorSpace(t),e.unpackColorSpace=fe._getUnpackColorSpace()}};function x0(i,t,e,n){let s=new Zi,r=new Ss(-1,1,1,-1,0,2),o=new mn(t);o.minFilter=je,o.generateMipmaps=!1;let a=new En(1,1),l=new Mn,c={landscape:{value:o},site:{value:0},walls:{value:o},refl:{value:a.texture},world:{value:n.matrixWorld},proj:{value:n.projectionMatrixInverse},axle:{value:new Et},extent:{value:new Et},size:{value:1},base:{value:0}},u=new ei({uniforms:c,vertexShader:"varying vec2 v; void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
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
 }`});s.add(new Ie(new Ms(2,2),u));let d=document.createElement("canvas"),h=d.getContext("2d"),f="";return(m,x,p,g,y,M)=>{if(!t.naturalWidth)return null;c.site.value=y,c.landscape.value=M||o;let v=[y,...n.position,m.id,x,p,g.id,g.userData.version,M?.version].join(",");if(f===v)return d;f||(o.needsUpdate=!0),f=v,d.width=x,d.height=p;let{axles:b,L:T,width:_}=m;return c.axle.value.set(...b),c.extent.value.set(_,T),c.size.value=_*.91,l.copy(n),l.position.y*=-1,l.lookAt(0,-m.center,0),a.setSize(Math.floor(x*.28),Math.floor(p*.28)),i.setRenderTarget(a),i.render(e,l),i.setRenderTarget(null),i.render(s,r),h.drawImage(i.domElement,0,0),d}}var YM=[["\u5B9D\u9A6C 3\u7CFB","sedan","bmw",4.79,1.83,1.45,2.85,2388418],["\u5927\u4F17 \u6717\u9038","sedan","vw",4.68,1.81,1.47,2.69,15855588],["\u6BD4\u4E9A\u8FEA \u79E6PLUS","fast","qin",4.76,1.84,1.5,2.72,5479086],["\u65E5\u4EA7 \u8F69\u9038","sedan","nissan",4.65,1.82,1.45,2.71,15194557],["\u4E30\u7530 \u5361\u7F57\u62C9","sedan","toyota",4.64,1.78,1.44,2.7,12793136],["\u4E30\u7530 \u51EF\u7F8E\u745E","sedan","camry",4.91,1.84,1.46,2.83,3424340],["\u672C\u7530 \u96C5\u9601","fast","honda",4.98,1.86,1.45,2.83,4279136],["\u672C\u7530 \u601D\u57DF","fast","honda",4.67,1.8,1.42,2.74,14766129],["\u5927\u4F17 \u5E15\u8428\u7279","sedan","vw",4.95,1.84,1.46,2.87,2238770],["\u5965\u8FEA A6L","sedan","audi",5.05,1.88,1.48,3.02,3159101],["\u5954\u9A70 C\u7EA7","sedan","benz",4.88,1.82,1.46,2.95,12503244],["\u7279\u65AF\u62C9 Model 3","fast","tesla",4.72,1.85,1.44,2.88,11346481],["\u6BD4\u4E9A\u8FEA \u6C49EV","fast","han",4.99,1.91,1.5,2.92,6502482],["\u5C0F\u7C73 SU7","fast","su7",5,1.96,1.45,3,4831690],["\u5927\u4F17 \u9AD8\u5C14\u592B","hatch","vw",4.3,1.79,1.47,2.64,15119662],["\u672C\u7530 \u98DE\u5EA6","hatch","fit",4.11,1.7,1.53,2.53,16545314],["\u6BD4\u4E9A\u8FEA \u6D77\u8C5A","hatch","han",4.15,1.77,1.57,2.7,6473136],["\u6BD4\u4E9A\u8FEA \u6D77\u9E25","hatch","seagull",3.78,1.72,1.54,2.5,10800968],["\u4E94\u83F1 \u5B8F\u5149MINIEV","mini","wuling",2.92,1.5,1.63,1.94,10737092],["MINI Cooper","mini","mini",3.85,1.73,1.42,2.5,1593926],["\u7279\u65AF\u62C9 Model Y","crossover","tesla",4.75,1.92,1.62,2.89,15527924],["\u6BD4\u4E9A\u8FEA \u5B8BPLUS","suv","qin",4.77,1.89,1.68,2.76,6520209],["\u6BD4\u4E9A\u8FEA \u5143PLUS","crossover","han",4.46,1.88,1.62,2.72,6859485],["\u4E30\u7530 RAV4\u8363\u653E","suv","rav",4.6,1.86,1.68,2.69,9278592],["\u672C\u7530 CR-V","suv","honda",4.7,1.87,1.69,2.7,12040112],["\u5927\u4F17 \u9014\u89C2L","suv","vw",4.73,1.84,1.67,2.79,2576497],["\u54C8\u5F17 H6","suv","haval",4.66,1.89,1.73,2.74,9582651],["\u5409\u5229 \u661F\u8D8AL","suv","geely",4.77,1.9,1.69,2.85,2645605],["\u7406\u60F3 L9","suv","li",5.22,2,1.8,3.1,4343370],["\u95EE\u754C M9","suv","m9",5.23,2,1.8,3.11,2570318],["\u5B9D\u9A6C X5","suv","bmw",4.94,2,1.77,2.98,7569806],["\u4E30\u7530 \u6C49\u5170\u8FBE","suv","toyota",4.96,1.93,1.75,2.85,8992565],["\u5766\u514B 300","box","tank",4.76,1.93,1.93,2.75,16742695],["Jeep \u7267\u9A6C\u4EBA","box","jeep",4.88,1.89,1.84,3.01,11479333],["\u5954\u9A70 G\u7EA7","box","g",4.87,1.93,1.97,2.89,3356730],["\u8DEF\u864E \u536B\u58EB110","box","rover",5.02,2,1.97,3.02,8095865],["\u957F\u57CE \u70AE","truck","pao",5.41,1.93,1.89,3.23,14103844],["\u798F\u7279 F-150","truck","ford",5.73,2.02,1.95,3.69,2316940],["\u4E30\u7530 Hilux","truck","toyota",5.33,1.86,1.82,3.09,14869986],["\u65E5\u4EA7 \u7EB3\u74E6\u62C9","truck","nissan",5.26,1.85,1.81,3.15,11636063],["\u522B\u514B GL8","mpv","buick",5.23,1.88,1.8,3.09,3687256],["\u4E30\u7530 \u57C3\u5C14\u6CD5","mpv","alphard",5,1.85,1.95,3,15921639],["\u4E94\u83F1 \u5B8F\u5149S","mpv","wuling",4.42,1.69,1.75,2.72,11906203],["\u6CD5\u62C9\u5229 458 Spider","gt","gt",4.53,1.94,1.24,2.65,14754074],["\u4E30\u7530 \u7687\u51A0\u51FA\u79DF\u8F66","sedan","crown",4.7,1.7,1.52,2.78,12787232,"taxi"],["\u4E0A\u6C7D\u5927\u901A V80 \u6551\u62A4\u8F66","van","maxus",5.7,2,2.52,3.85,15922156,"ambulance"],["\u798F\u7279 \u5168\u987A\u53A2\u8D27","van","ford",5.34,2,2.38,3.3,15248420,"cargo"],["\u798F\u7279 Ranger \u6551\u63F4\u8F66","truck","ford",5.37,1.92,1.89,3.27,15951386,"rescue"]],ts=YM.map(([i,t,e,n,s,r,o,a,l],c)=>{let u=n/2,d=t==="gt"?0:1+["sedan","fast","hatch","mini","suv","crossover","box","truck","mpv","van"].indexOf(t),h=["hatch","suv","mini","mpv"].includes(t)?-.034:.094,f=t==="mini"?.275:t==="box"?.41:["suv","truck","van","crossover"].includes(t)?.371:.331;return{id:c,name:i,shape:t,grille:e,L:u,width:s/2,roof:r,body:d,kit:c%4,color:a,equipment:l,center:r*.51,radius:f,axles:d?[o/2+h,-o/2+h]:[1.155,-1.495]}});function Ha(i,t){let e=ts[i],n=[["\u96E8\u540E\u6D6E\u6CE5","\u6C99\u6EE9\u7EC6\u7802","\u6797\u95F4\u5C18\u571F"],["\u8F6E\u62F1\u6CB9\u6CE5","\u516C\u8DEF\u866B\u6E0D","\u6811\u4E0B\u4E45\u505C"],["\u8D8A\u91CE\u5F52\u6765","\u957F\u9014\u7A7F\u8D8A","\u6CE5\u5730\u6311\u6218"]][t][Math.floor(Math.random()*3)];return{...e,level:t,scenario:n,special:t===1?n==="\u8F6E\u62F1\u6CB9\u6CE5"?1:2:0,price:[160,320,510][t]+Math.round((e.L*e.roof-2.7)*4)*10}}function Wa(i,t=-1){let e=new Set,n=[];for(let s=0;s<3;s++){let r=ts.filter(c=>c.id!==t&&!e.has(c.body)),o=r.filter(c=>!i.includes(c.id)),a=o.length?o:r,l=a[Math.floor(Math.random()*a.length)];e.add(l.body),n.push(Ha(l.id,s))}return n}function _0(i){let t=[],e=0,n=0,s=0,r=0,o=0,a=new N,l=new N,c=new N,u=new N,d=new N,h=new jt,f=new N,m=new N,x=T=>Math.floor(T.x*4)+64*Math.floor(T.y*4)+4096*Math.floor(T.z*4);function p(T){t=T,e=n=s=r=o=0;let _=new Map;for(let S of T){let P=x(S.p);_.has(P)||_.set(P,[]),_.get(P).push(S),S.slope=new N(0,-1,0).projectOnPlane(S.normal),Math.abs(S.normal.y)<.16&&S.slope.set(0,-1,0),S.wind=new N,S.shift=new N,S.next=[],S.transfer=0,S.phase=Math.random(),S.rate=.46+Math.random()*1.19,S.size=.59+.68*Math.random(),S.below=null}for(let S of T){let P=x(S.p),E=.55;for(let L=-1;L<=1;L++)for(let C=-1;C<=1;C++)for(let F=-1;F<=1;F++){let I=_.get(P+L+64*C+4096*F);if(I)for(let k of I){if(k===S||S.normal.dot(k.normal)<.33)continue;a.subVectors(k.p,S.p);let q=a.length();if(q>.219||q<.024||Math.abs(a.dot(S.normal))>.055)continue;a.divideScalar(q),S.next.push({b:k,dir:a.clone(),d:q});let Y=a.dot(S.slope)-.6*q;Y>E&&k.p.y<S.p.y-.026&&(S.below=k,E=Y)}}}}function g(T){for(let _ of t){if(_.wet<=.54)continue;let S=(_.wet-.54)*T*(.028+.115*_.slope.length());_.wet-=S,o+=S,_.below&&_.below.wet>.18&&(_.below.transfer+=S*.62)}y()}function y(){for(let T of t)T.transfer&&(T.wet=Math.min(1,T.wet+T.transfer),T.transfer=0)}function M(T,_,S,P){l.set(-Math.cos(S),Math.sin(S),0).applyQuaternion(i.quaternion);let E=!1,L=1-Math.exp(-P*22);for(let C of t){if(C.wet<.015||C.normal.dot(d.subVectors(i.position,C.p))<=0)continue;a.subVectors(C.p,T);let F=a.dot(l);if(F<-_||F>2.28*_)continue;let k=1-(a.lengthSq()-.8*F*F)/(_*_*1.24)-Math.max(0,-F/_)*.75;if(k<=0||(c.copy(l).projectOnPlane(C.normal),c.lengthSq()<.028))continue;c.normalize(),C.wind.lerp(u.copy(c).multiplyScalar(k*1.46),L);let q=null,Y=.39;for(let Z of C.next){let K=c.dot(Z.dir)-Z.d*.64;K>Y&&(q=Z.b,Y=K)}let rt=Math.min(C.wet,C.wet*k*P*4.6);C.wet-=rt,E=!0,q&&(q.transfer+=rt*.82,r+=rt*.82)}return y(),E}function v(T,_,S,P){e++,n=s=0,h.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse);let E=Math.exp(-_*7.2),L=!1;T.save(),T.lineCap="round";for(let C of t){if(C.wet<.028){C.wind.set(0,0,0),C.shift.set(0,0,0);continue}L=!0;let F=C.wind.lengthSq()>.0025;F&&s++,C.shift.addScaledVector(C.wind,_).clampLength(0,.164),C.wind.multiplyScalar(E),C.phase+=_*C.rate*(.46+.54*C.wet),C.phase>=1&&(C.phase-=1,F||C.shift.set(0,0,0));let I=C.phase;if(!F&&(I>.82||C.rate<1.04)||C.foam>.49||C.normal.dot(d.subVectors(i.position,C.p))<.1||C.dir.dot(i.position)<-.02)continue;let k=F?1:Math.min(1,I*7,(.82-I)*6),q=C.slope,Y=q.lengthSq(),rt=(I*I-.27)*.287;if(f.copy(C.p).addScaledVector(q,rt).add(C.shift),m.copy(f).addScaledVector(q,-.131*I).addScaledVector(C.wind,-.081),f.applyMatrix4(h),m.applyMatrix4(h),Math.abs(f.x)>1||Math.abs(f.y)>1)continue;let Z=(1+f.x)*S*.5,K=(1-f.y)*P*.5,Q=Math.min(2.4,Math.max(.56,P*1.8/d.length()*.0095))*C.size,Rt=k*Math.min(1,C.wet*1.45)*(1-C.foam)*(F?1:.88);(F||Y>.022)&&(T.globalAlpha=Rt*(F?.62:.42),T.strokeStyle="#dcf4ff",T.lineWidth=Q*1.25,T.beginPath(),T.moveTo((1+m.x)*S*.5,(1-m.y)*P*.5),T.lineTo(Z,K),T.stroke()),T.globalAlpha=Rt*.68,T.fillStyle="#103347",T.beginPath(),T.ellipse(Z,K+Q*.36,Q,Q*(Y>.02?.14+1:1),0,0,6.29),T.fill(),T.globalAlpha=Rt*.95,T.fillStyle="#eaf9ff",T.beginPath(),T.ellipse(Z-Q*.16,K-Q*.24,Q*.68,Q*.58,0,0,6.29),T.fill(),n++}return T.restore(),L}function b(){return{tick:e,visible:n,airCount:s,moved:r,drained:o}}return{reset:p,drain:g,blow:M,paint:v,stats:b}}var As=new Image;As.src="care.webp";var qa=["#ecf7ff","#63d5ff","#77ef9e","#ffa6ce","#cf94ff","#b7fffb","#ffe077"],Bu=new Image;Bu.src="hands.webp";var vo=Math.random,_d=[],y0=0,v0=-1,xd=[],Ou=()=>_d.length===2,zu=()=>Ou()&&As.complete,yd=()=>{if(zu())for(;xd.length;)xd.shift()()},M0=i=>{zu()?i():xd.push(i)};As.onload=As.onerror=yd;Bu.onerror=yd;Bu.onload=()=>{for(let[i,t]of[[0,720],[723,728]]){let e=document.createElement("canvas");e.width=t,e.height=724;let n=e.getContext("2d");n.drawImage(Bu,i,0,t,724,0,0,t,724);let s=n.getImageData(0,0,t,724),r=s.data;for(let o=3;o<r.length;o+=4)r[o]=Math.max(0,Math.min(255,(r[o]-156)*2.86));n.putImageData(s,0,0),_d.push(e)}yd()};var Xa=Array.from({length:168},()=>({phase:vo(),lane:vo()+vo()-1,rate:.74+vo()*.53,size:.35+.65*vo()}));function ZM(i,t,e,n,s,r,o,a,l,c){let u=Math.hypot(n-t,s-e);if(u<3)return;let d=o?0:l,h=d===1||d===2,f=Math.min(u*.35,r*(o?.74:h?.22:d===3?.86:.62)),m=qa[c.hue]||qa[0];i.save(),i.translate(t,e),i.rotate(Math.atan2(s-e,n-t)),i.globalCompositeOperation="lighter";let x=i.createLinearGradient(0,0,u,0);x.addColorStop(0,"#d2ecffb3"),x.addColorStop(.48,o?m+"bd":"#c2e1fa86"),x.addColorStop(1,"#def7ff21"),i.strokeStyle=x;let p=d===2?Math.sin(a*.028)*.73:0;for(let y=0;y<4;y++){i.globalAlpha=.16+y*.032,i.lineWidth=(o?3.3:1.42)+y*.43,i.beginPath();for(let M=y;M<48;M+=4){let v=Xa[M],b=Math.sin(a*.011*v.rate+v.phase*6.28)*.057,T=(d===2?p+v.lane*.25:d===3?(M%5-2)*.385+v.lane*.1:v.lane+b)*f;i.moveTo(-2,v.lane*4),i.quadraticCurveTo(u*.54,T*.32-3,u,T)}i.stroke()}if(!o){let y=Math.sqrt(c.strength||1)*(h?1.15:.88)*(c.charge?1.38:1);i.lineCap="round";for(let M=0;M<6;M++)i.strokeStyle=c.charge?"#8ffaff":"#eefaff",i.globalAlpha=.108+M*.06,i.lineWidth=(8-M*1.32)*y,i.beginPath(),i.moveTo(0,0),i.lineTo(u,p*f+Math.sin(M+a*.012)*1.4),i.stroke();i.globalAlpha=.75,i.lineWidth=2.2,i.strokeStyle="#e8fcff",i.beginPath();for(let M=0;M<19;M++){let v=Xa[M],b=(v.phase+a*.004*v.rate)%1,T=(v.lane*.57+p)*f;i.moveTo(u*b,T*b),i.lineTo(u*(b+.036),T*(b+.036))}i.stroke()}i.fillStyle=o?m:"#e8f8ff";for(let y=0;y<4;y++){i.globalAlpha=.19+.12*y,i.beginPath();for(let M=y;M<Xa.length;M+=4){let v=Xa[M],b=(v.phase+a*(o?.0017:.0029)*v.rate)%1,T=(v.lane+p)*f*b*Math.sqrt(b),_=v.size*(o?3.6:1.43)*b+.28,S=u*b,P=_*(o?1.36:3.15);i.moveTo(S+P,T),i.ellipse(S,T,P,_,0,0,6.2832)}i.fill()}if(i.restore(),!c.hit)return;if(!o){f=Math.max(f,Math.min(76,r*.72)),i.strokeStyle="#e5f7ff";for(let y=0;y<3;y++){i.globalAlpha=.15+y*.104,i.lineWidth=.67+y*.62,i.beginPath();for(let M=y;M<48;M+=3){let v=Xa[M],b=v.phase*6.283,T=(.16+(v.rate+a*.004*v.size)%1)*f;i.moveTo(n+Math.cos(b)*T*.67,s+Math.sin(b)*T*.56),i.lineTo(n+Math.cos(b)*T,s+Math.sin(b)*T*.73)}i.stroke()}i.globalAlpha=1}let g=i.createRadialGradient(n,s,1,n,s,f*1.28+2);g.addColorStop(0,o?m+"bd":"#dcf2ff82"),g.addColorStop(.55,"#d4eaff35"),g.addColorStop(1,"#a1cdff00"),i.fillStyle=g,i.fillRect(n-f*1.4,s-f*1.4,f*2.8,f*2.8)}var S0=(i,t)=>Math.min(i*(i<t?.35:.222),t*.324,290);function b0(i,t,e,n){let s=S0(e,n),r=Math.max(s*.28,e-s*.89-i),o=Math.max(s*.157,n-s*.96-(e<n?n*.097:0)-t);return[r,o]}function vd(i,t,e,n){let[s,r]=b0(i,t,e,n);return Math.min(1.14,Math.atan2(r,s))}function JM(i,t,e,n,s,r,o,a){let l=r?.radius||Math.min(t,e)*.082,c=S0(t,e);r||(n=t-c*.97,s=e-c*.98-(t<e?e*.12:0)+a*c*.5);let u=r?vd(n,s,t,e):.46,d=r?Math.max(c*.48,Math.hypot(...b0(n,s,t,e))):0;if(i.save(),i.translate(n,s),i.rotate(u),r)for(let f=0;f<23;f++){let m=(f*.382+o*.0022)%1,x=Math.min(1,m+.16),p=Math.sin(f*7.3+o*.002)*l*.7;i.strokeStyle="rgba(210,240,255,"+(.055+.13*m)+")",i.lineWidth=.45+vo()*.66,i.beginPath(),i.moveTo(d*(1-m),p*m),i.lineTo(d*(1-x),p*x),i.stroke()}i.translate(d,0),i.rotate(-.36),i.save(),i.translate(c*.716,c*.636),i.rotate(.659);let h=i.createLinearGradient(0,-c*.166,0,c*.166);h.addColorStop(0,"#0e171d"),h.addColorStop(.18,"#394147"),h.addColorStop(.38,"#252c33"),h.addColorStop(.87,"#0d1116"),h.addColorStop(1,"#080f12"),i.fillStyle=h,i.beginPath(),i.moveTo(0,-c*.116),i.lineTo(c*.45,-c*.167),i.lineTo(t+e,-c*.231),i.lineTo(t+e,c*.242),i.lineTo(0,c*.117),i.fill(),i.fillStyle="#13191ff5",i.fillRect(.093*c,-.136*c,.055*c,.272*c),i.restore(),i.drawImage(As,0,0,724,724,-c*55/724,-c*59/724,c,c),i.restore()}function T0(i,t,e,n,s,r,o,a){if(!Ou()||n===2||s?.turn)return;let l=performance.now(),c=s?.x??r.x??t*.46,u=s?.y??r.y??e*.48;v0!==n&&(v0=n,y0=l);let d=Math.max(0,1-(l-y0)/240)**2;if(n>=3){if(As.src||(As.src="care.webp"),!As.naturalWidth)return;let g=(s?.radius||Math.min(t,e)*.061)*2.12;if(s||(c=t*.81,u=e*.704+d*e*.2),n===3)return JM(i,t,e,c,u,s,l,d);i.save(),i.translate(c,u),i.rotate(-.25+Math.sin(l*.012)*.07),i.drawImage(As,724,0,724,724,-g*.5,-g*.49,g,g),i.restore();return}let h=n===1,f=Math.min(t*.31,e*.43,440)*(h?.95:1);t<e&&(f=Math.min(t*.42,e*.29));let m=Math.max(c+t*.055,t-f*(.802-.25*(c/t-.5))),x=Math.max(u+f*.22,e-f*(.743-.21*(u/e-.5)-.45*d))+1.4*Math.sin(l*.002);if(t<e&&(x=Math.max(u+f*.16,x-Math.min(e*.115,100)),m=Math.max(c+40,t-f*.79)),!s&&t>e&&(m=Math.min(m,t-.52*f),x=Math.min(x,e-f*(.62-d*.4))),s){let g=(h?.27:s.charge?1.4:1)*(Math.exp(-s.age*12)*14+2.9+.87*Math.sin(l*.04));m+=g,x+=g*.7+Math.sin(l*.06)*1.3,ZM(i,m,x,c,u,s.radius||50,h,l,h?a:o,s)}i.save(),i.translate(m,x);let p=Math.atan2(x-u,m-c);if(i.rotate(Math.min(.37,Math.max(-.44,(p-(h?.405:.597))*.92))),t<e){i.save(),i.rotate(.82);let g=i.createLinearGradient(0,-f*.19,0,f*.19);g.addColorStop(0,"#404650"),g.addColorStop(.6,"#292c35"),g.addColorStop(1,"#121621"),i.fillStyle=g,i.fillRect(f*.92,-f*.19,t*2,.38*f),i.restore()}i.strokeStyle="#161a1c",i.lineWidth=f*.089,i.beginPath(),i.moveTo(f*.554,f*.81),i.quadraticCurveTo(f*.57,f*.92,f*.81,f*1.68),i.stroke(),i.drawImage(_d[n],-f*(h?.024:.05),-f*(h?.086:.057),f,f),i.restore()}var Ya,w0=0,Es=[1,1,1,.35],de,wr,Md,Za,ku,Vu,Sd,Mo,bd,A0=!1,_i=(i,t,e=.04)=>i.gain.setTargetAtTime(t,de.currentTime,e);function E0(){de=new AudioContext,wr=de.createGain(),wr.gain.value=A0?0:.67,wr.connect(de.destination),Mo=de.createStereoPanner(),Mo.connect(wr);let i=de.createDelay();i.delayTime.value=.09;let t=de.createGain();t.gain.value=.14,Mo.connect(i).connect(t).connect(wr);let e=de.createBuffer(1,de.sampleRate*4,de.sampleRate),n=e.getChannelData(0);for(let r=0;r<n.length;r++)n[r]=Math.random()*2-1;function s(r,o,a=!1){let l=a?de.createOscillator():de.createBufferSource(),c=de.createBiquadFilter(),u=de.createGain();return u.gain.value=0,a?(l.type="triangle",l.frequency.value=r):(l.buffer=e,l.loop=!0),c.type="bandpass",c.frequency.value=r,c.Q.value=o,l.connect(c).connect(u).connect(Mo),l.start(0,a?0:Math.random()*2),{src:l,f:c,g:u}}Ya=s(740,.51),$a(w0,Es),Za=s(4e3,.56),ku=s(770,1.17),Vu=s(210,1.28),bd=s(890,1.5),Md=s(92,.3,!0),Sd=s(310,.38,!0)}function Ja(i,t,e){if(!i&&!de)return;de||E0(),i&&de.resume();let n=i&&t<2;if(_i(Md.g,n?(e?.088:.062)*Es[t]:0,.092),_i(Sd.g,n?.012*Es[t]:0,.068),Md.src.frequency.setTargetAtTime(n?e?123:98:45,de.currentTime,.08),Sd.src.frequency.setTargetAtTime(n?t?217:366:110,de.currentTime,.096),_i(Za.g,n?(t?.135:e?.32:.27)*Es[t]:0,.029),Za.f.frequency.setTargetAtTime(t?1430:e?5830:3850,de.currentTime,.05),_i(ku.g,0,.09),_i(Vu.g,0),_i(bd.g,0),i&&t>=3){_i(Za.g,t===3?.26*Es[0]:0),Za.f.frequency.setTargetAtTime(t===3?1330:530,de.currentTime,.035);return}if(n&&Es[t]>0){let s=de.createOscillator(),r=de.createGain(),o=de.currentTime;s.frequency.setValueAtTime(177,o),s.frequency.exponentialRampToValueAtTime(55,o+.105),r.gain.setValueAtTime(t?.029:.119,o),r.gain.exponentialRampToValueAtTime(1e-4,o+.139),s.connect(r).connect(Mo),s.start(),s.stop(o+.145)}}function Td(i,t,e,n,s,r){if(!de)return;let o=de.currentTime;Mo.pan.setTargetAtTime((t-.5)*1.2,o,.05);let a=Math.min(1,e/30);_i(ku.g,i<2&&n?((i?.12:.22)+(r?.13:0)+Math.random()*.09)*Es[i]:0),ku.f.frequency.setTargetAtTime((i?440:s?620:850)+Math.random()*190,o,.028);let l=i===4&&n&&a>.035?a*Es[2]*.45:0;_i(Vu.g,l*(.165+.036*Math.sin(o*19)),.044),_i(bd.g,l*.066,.074),Vu.f.frequency.setTargetAtTime(162+a*107+23*Math.sin(o*31),o,.079)}function C0(i){A0=i,de&&_i(wr,i?0:.67)}function Ar(i,t=.093,e=.47){if(!de)return;let n=de.createOscillator(),s=de.createGain();n.frequency.value=i,n.connect(s).connect(wr),s.gain.setValueAtTime(t,de.currentTime),s.gain.exponentialRampToValueAtTime(1e-4,de.currentTime+e),n.start(),n.stop(de.currentTime+e)}function $a(i,t,e=!1){if(w0=i,Es=t,e&&!de&&E0(),!de)return;e&&de.resume();let n=de.currentTime;Ya.f.frequency.setTargetAtTime([120,310,160,510,1760][i],n,.25),Ya.g.gain.cancelScheduledValues(n);let s=t[3]*[.016,.043,.018,.082,.033][i];if(_i(Ya.g,s,.24),i===3)for(let r=1;r<=45;r++)Ya.g.gain.setTargetAtTime(s*(r%2?.45:1.54),n+2*r,.82)}var Ka=40,ja=44,Wu=94,es=new Uint8Array(Ka*ja*Wu*4),Gu=new xr(es,Ka,ja,Wu);Gu.minFilter=Gu.magFilter=je;var So=new Uint8Array(es.length),Hu=new xr(So,Ka,ja,Wu);Hu.minFilter=Hu.magFilter=je;function R0(i){for(let t of i){let{x:e,y:n,z:s}=t.p,r=e*14+19.5,o=n*14+1.5,a=s*14+46.5,l=[],c=[];for(let u=Math.max(0,Math.ceil(r-3));u<=Math.min(Ka-1,r+3);u++)for(let d=Math.max(0,Math.ceil(o-3));d<=Math.min(ja-1,o+3);d++)for(let h=Math.max(0,Math.ceil(a-3));h<=Math.min(Wu-1,a+3);h++){let f=(u-r)**2+(d-o)**2+(h-a)**2;f<5.76&&(l.push(4*(u+Ka*(d+ja*h))),c.push(Math.round(255*(1-f/5.76))))}t.ids=new Uint32Array(l),t.weights=new Uint8Array(c)}}var Ad=!1,wd=!0;function P0(i,t,e=!1){Ad=!1;let n=!1;es.fill(0),wd&&So.fill(0);for(let s of i){let{ids:r,weights:o}=s,a=e?0:s.wet,l=e||t?0:s.foam,c=e?1:t?0:s.left/s.mass,u=s.kind*120,d=e?s.initial:s.crust;if(!(!a&&!l&&!c&&!d)){l>.001&&(Ad=!0),(l>.001||(!t||e)&&d>.001)&&(n=!0);for(let h=0;h<r.length;h++){let f=r[h],m=o[h],x=m*c;x>es[f]&&(es[f]=x,es[f+1]=u),m*l>es[f+2]&&(es[f+2]=m*l,So[f]=(s.hue||0)*40,So[f+1]=Math.min(255,(s.react||0)*255)),(!t||e)&&(So[f+3]=Math.max(So[f+3],d*m)),m*a>es[f+3]&&(es[f+3]=m*a)}}}Gu.needsUpdate=!0,(n||wd)&&(Hu.needsUpdate=!0,wd=n)}function I0(i,t,e){let n=new En(1,1,{depthTexture:new Ri(1,1),type:zn}),s=new Zi,r=new Ss(-1,1,1,-1,0,2),o={hasFoam:{value:!1},layersMap:{value:Hu},mystery:{value:0},base:{value:n.texture},depthMap:{value:n.depthTexture},fluid:{value:Gu},proj:{value:e.projectionMatrixInverse},world:{value:e.matrixWorld},time:{value:0},variant:{value:0},tint:{value:new ee}};s.add(new Ie(new Ms(2,2),new ei({uniforms:o,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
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
 }`})));let a="",l={\u6C99\u6EE9\u7EC6\u7802:13740913,\u96E8\u540E\u6D6E\u6CE5:9593924,\u6797\u95F4\u5C18\u571F:7561795,\u8F6E\u62F1\u6CB9\u6CE5:7951931,\u516C\u8DEF\u866B\u6E0D:10847065,\u6811\u4E0B\u4E45\u505C:7688760,\u8D8A\u91CE\u5F52\u6765:8405536,\u957F\u9014\u7A7F\u8D8A:9660744,\u6CE5\u5730\u6311\u6218:6832680};return(c,u,d,h=!1)=>{o.hasFoam.value=Ad,o.mystery.value=h?1:0,o.tint.value.set(l[d]);let{width:f,height:m}=i.domElement,x=[t.children.at(-1).id,t.children.at(-1).userData.version,f,m,...e.position,c,t.environment.version].join(",");a!==x&&(n.setSize(f,m),i.setRenderTarget(n),i.render(t,e),i.setRenderTarget(null),a=x),o.time.value=u/1e3,o.variant.value=c*.5,i.render(s,r)}}var bo=Math.pow(2,-24),Qa=Symbol("SKIP_GENERATION"),Xu={strategy:0,maxDepth:40,targetLeafSize:10,useSharedArrayBuffer:!1,setBoundingBox:!0,onProgress:null,indirect:!1,verbose:!0,range:null,[Qa]:!1};function Le(i,t,e){return e.min.x=t[i],e.min.y=t[i+1],e.min.z=t[i+2],e.max.x=t[i+3],e.max.y=t[i+4],e.max.z=t[i+5],e}function tl(i){let t=-1,e=-1/0;for(let n=0;n<3;n++){let s=i[n+3]-i[n];s>e&&(e=s,t=n)}return t}function Ed(i,t,e){for(let n=0;n<3;n++){let s=t[i+2*n],r=t[i+2*n+1],o=s-r,a=s+r;o<e[n]&&(e[n]=o),a>e[n+3]&&(e[n+3]=a)}}function qu(i){let t=i[3]-i[0],e=i[4]-i[1],n=i[5]-i[2];return 2*(t*e+e*n+n*t)}function xe(i,t){return t[i+15]===65535}function we(i,t){return t[i+6]}function Re(i,t){return t[i+14]}function Se(i){return i+8}function be(i,t){let e=t[i+6];return i+e*8}function To(i,t){return t[i+7]}function Yu(i,t,e,n,s){let r=1/0,o=1/0,a=1/0,l=-1/0,c=-1/0,u=-1/0,d=1/0,h=1/0,f=1/0,m=-1/0,x=-1/0,p=-1/0,g=i.offset||0;for(let y=(t-g)*6,M=(t+e-g)*6;y<M;y+=6){let v=i[y+0],b=i[y+1],T=v-b,_=v+b;T<r&&(r=T),_>l&&(l=_),v<d&&(d=v),v>m&&(m=v);let S=i[y+2],P=i[y+3],E=S-P,L=S+P;E<o&&(o=E),L>c&&(c=L),S<h&&(h=S),S>x&&(x=S);let C=i[y+4],F=i[y+5],I=C-F,k=C+F;I<a&&(a=I),k>u&&(u=k),C<f&&(f=C),C>p&&(p=C)}n[0]=r,n[1]=o,n[2]=a,n[3]=l,n[4]=c,n[5]=u,s[0]=d,s[1]=h,s[2]=f,s[3]=m,s[4]=x,s[5]=p}var is=8,Rd=8,Cd=new Int32Array(is),ns=new Float32Array(is*6),wo=new Float32Array(is*6),Li=new Float32Array(6),Zu=new Float32Array(6),Ys=new Int32Array(Rd),N0=new Float32Array(Rd*6);function jM(i,t,e,n){for(let s=0;s<3;s++){let r=t[i+2*s],o=t[i+2*s+1],a=r-o,l=r+o;a<e[n+s]&&(e[n+s]=a),l>e[n+s+3]&&(e[n+s+3]=l)}}function D0(i,t){let e=i[t+3]-i[t],n=i[t+4]-i[t+1],s=i[t+5]-i[t+2];return 2*(e*n+n*s+s*e)}function U0(i,t,e,n,s,r){let o=-1,a=0;if(r===0)o=tl(t),o!==-1&&(a=(t[o]+t[o+3])/2);else if(r===1)o=tl(i),o!==-1&&(a=QM(e,n,s,o));else if(r===2){let l=qu(i),c=1.25*s,u=e.offset||0,d=(n-u)*6,h=(n+s-u)*6;for(let f=0;f<3;f++){let m=t[f],g=(t[f+3]-m)/is;if(s<Rd){for(let y=0;y<s;y++){let M=d+y*6,v=e[M+2*f],b=y;for(;b>0&&e[Ys[b-1]+2*f]>v;)Ys[b]=Ys[b-1],b--;Ys[b]=M}for(let y=0;y<3;y++)Li[y]=1/0,Li[y+3]=-1/0,Zu[y]=1/0,Zu[y+3]=-1/0;for(let y=s-1;y>=0;y--)Ed(Ys[y],e,Zu),N0.set(Zu,y*6);for(let y=0;y<s-1;y++){Ed(Ys[y],e,Li);let M=e[Ys[y+1]+2*f];if(e[Ys[y]+2*f]===M)continue;let v=y+1,b=s-v,T=qu(Li)/l,_=D0(N0,v*6)/l,S=1+1.25*(T*v+_*b);S<c&&(o=f,c=S,a=M)}}else{for(let v=0;v<is;v++){Cd[v]=0;for(let b=0;b<3;b++)ns[v*6+b]=1/0,ns[v*6+b+3]=-1/0}for(let v=d;v<h;v+=6){let _=~~((e[v+2*f]-m)/g);_>=is&&(_=is-1),Cd[_]++,jM(v,e,ns,_*6)}let y=(is-1)*6;for(let v=0;v<6;v++)wo[y+v]=ns[y+v];for(let v=is-2;v>=0;v--){let b=v*6,T=b+6;for(let _=0;_<3;_++)wo[b+_]=Math.min(ns[b+_],wo[T+_]),wo[b+_+3]=Math.max(ns[b+_+3],wo[T+_+3])}let M=0;for(let v=0;v<is-1;v++){let b=v*6,T=Cd[v];if(T!==0)for(let L=0;L<3;L++)M===0?(Li[L]=ns[b+L],Li[L+3]=ns[b+L+3]):(Li[L]=Math.min(Li[L],ns[b+L]),Li[L+3]=Math.max(Li[L+3],ns[b+L+3]));M+=T;let _=0,S=0;M!==0&&(_=qu(Li)/l);let P=s-M;P!==0&&(S=D0(wo,b+6)/l);let E=1+1.25*(_*M+S*P);E<c&&(o=f,c=E,a=m+g+v*g)}}}}else typeof r=="function"?{axis:o,pos:a}=r(i,t,e,n,s,e.offset):console.warn(`BVH: Invalid build strategy value ${r} used.`);return{axis:o,pos:a}}function QM(i,t,e,n){let s=0,r=i.offset;for(let o=t,a=t+e;o<a;o++)s+=i[(o-r)*6+n*2];return s/e}function F0(i,t,e,n,s,r){let o=n,a=n+s-1,l=r.pos,c=r.axis*2,u=e.offset||0;for(;;){for(;o<=a&&e[(o-u)*6+c]<l;)o++;for(;o<=a&&e[(a-u)*6+c]>=l;)a--;if(o<a){for(let d=0;d<t;d++){let h=i[o*t+d];i[o*t+d]=i[a*t+d],i[a*t+d]=h}for(let d=0;d<6;d++){let h=o-u,f=a-u,m=e[h*6+d];e[h*6+d]=e[f*6+d],e[f*6+d]=m}o++,a--}else return o}}var tS=Math.pow(2,32),Ao=new Float32Array(6),Ju=new Float32Array(6);function eS(i,t,e,n,s,r){let{maxDepth:o,verbose:a,targetLeafSize:l,_strictLeafSize:c=1/0,strategy:u,onProgress:d,useSharedArrayBuffer:h=!1}=s,f=i.primitiveBuffer,m=i.primitiveBufferStride,x=h?SharedArrayBuffer:ArrayBuffer,p=new x(32*Math.max(1,2*Math.ceil(n)-1)),g=new Float32Array(p),y=new Uint32Array(p),M=new Uint16Array(p),v=0,b=!1;return Yu(t,e,n,Ao,Ju),S(e,n,0),p.slice(0,v*32);function T(P){d&&d((P-r.offset)/r.count)}function _(P,E,L){let C=P*2;y[P+6]=E,M[C+14]=L,M[C+15]=65535,T(E+L)}function S(P,E,L){let C=v++,F=C*8;g.set(Ao,F),!b&&L>=o&&(b=!0,a&&console.warn(`BVH: Max depth of ${o} reached when generating BVH. Consider increasing maxDepth.`));let I=E>c;if(E<=l&&!I||L>=o){_(F,P,E);return}let k=U0(Ao,Ju,t,P,E,u),q=k.axis===-1?-1:F0(f,m,t,P,E,k);if(k.axis===-1||q===P||q===P+E){if(!I){_(F,P,E);return}k.axis=Math.max(0,tl(Ao)),q=P+Math.max(1,Math.floor(E/2))}y[F+7]=k.axis;let Y=q-P;Yu(t,P,Y,Ao,Ju),S(P,Y,L+1);let rt=v-C;if(rt>tS)throw new Error("MeshBVH: Cannot store relative child node offset greater than 32 bits.");y[F+6]=rt;let Z=E-Y;Yu(t,q,Z,Ao,Ju),S(q,Z,L+1)}}function B0(i,t){let e=i.getRootRanges(t.range),n=e[0],s=e[e.length-1],r={offset:n.offset,count:s.offset+s.count-n.offset},o=new Float32Array(6*r.count);o.offset=r.offset,i.computePrimitiveBounds(r.offset,r.count,o),i._roots=e.map(a=>eS(i,o,a.offset,a.count,t,r))}var Zs=class{constructor(t){this._getNewPrimitive=t,this._primitives=[]}getPrimitive(){let t=this._primitives;return t.length===0?this._getNewPrimitive():t.pop()}releasePrimitive(t){this._primitives.push(t)}};var Pd=class{constructor(){this.float32Array=null,this.uint16Array=null,this.uint32Array=null;let t=[],e=null;this.setBuffer=n=>{e&&t.push(e),e=n,this.float32Array=new Float32Array(n),this.uint16Array=new Uint16Array(n),this.uint32Array=new Uint32Array(n)},this.clearBuffer=()=>{e=null,this.float32Array=null,this.uint16Array=null,this.uint32Array=null,t.length!==0&&this.setBuffer(t.pop())}}},pe=new Pd;var Js,Co,Eo=[],$u=new Zs(()=>new Ce);function O0(i,t,e,n,s,r){Js=$u.getPrimitive(),Co=$u.getPrimitive(),Eo.push(Js,Co),pe.setBuffer(i._roots[t]);let o=Id(0,i.geometry,e,n,s,r);pe.clearBuffer(),$u.releasePrimitive(Js),$u.releasePrimitive(Co),Eo.pop(),Eo.pop();let a=Eo.length;return a>0&&(Co=Eo[a-1],Js=Eo[a-2]),o}function Id(i,t,e,n,s=null,r=0,o=0){let{float32Array:a,uint16Array:l,uint32Array:c}=pe,u=i*2;if(xe(u,l)){let h=we(i,c),f=Re(u,l);return Le(i,a,Js),n(h,f,!1,o,r+i/8,Js)}else{let E=function(C){let{uint16Array:F,uint32Array:I}=pe,k=C*2;for(;!xe(k,F);)C=Se(C),k=C*2;return we(C,I)},L=function(C){let{uint16Array:F,uint32Array:I}=pe,k=C*2;for(;!xe(k,F);)C=be(C,I),k=C*2;return we(C,I)+Re(k,F)},h=Se(i),f=be(i,c),m=h,x=f,p,g,y,M;if(s&&(y=Js,M=Co,Le(m,a,y),Le(x,a,M),p=s(y),g=s(M),g<p)){m=f,x=h;let C=p;p=g,g=C,y=M}y||(y=Js,Le(m,a,y));let v=xe(m*2,l),b=e(y,v,p,o+1,r+m/8),T;if(b===2){let C=E(m),I=L(m)-C;T=n(C,I,!0,o+1,r+m/8,y)}else T=b&&Id(m,t,e,n,s,r,o+1);if(T)return!0;M=Co,Le(x,a,M);let _=xe(x*2,l),S=e(M,_,g,o+1,r+x/8),P;if(S===2){let C=E(x),I=L(x)-C;P=n(C,I,!0,o+1,r+x/8,M)}else P=S&&Id(x,t,e,n,s,r,o+1);return!!P}}var el=new pe.constructor,Ku=new pe.constructor,$s=new Zs(()=>new Ce),Ro=new Ce,Po=new Ce,Nd=new Ce,Dd=new Ce,Ud=!1;function z0(i,t,e,n){if(Ud)throw new Error("MeshBVH: Recursive calls to bvhcast not supported.");Ud=!0;let s=i._roots,r=t._roots,o,a=0,l=0,c=new jt().copy(e).invert();for(let u=0,d=s.length;u<d;u++){el.setBuffer(s[u]),l=0;let h=$s.getPrimitive();Le(0,el.float32Array,h),h.applyMatrix4(c);for(let f=0,m=r.length;f<m&&(Ku.setBuffer(r[f]),o=Ni(0,0,e,c,n,a,l,0,0,h),Ku.clearBuffer(),l+=r[f].byteLength/32,!o);f++);if($s.releasePrimitive(h),el.clearBuffer(),a+=s[u].byteLength/32,o)break}return Ud=!1,o}function Ni(i,t,e,n,s,r=0,o=0,a=0,l=0,c=null,u=!1){let d,h;u?(d=Ku,h=el):(d=el,h=Ku);let f=d.float32Array,m=d.uint32Array,x=d.uint16Array,p=h.float32Array,g=h.uint32Array,y=h.uint16Array,M=i*2,v=t*2,b=xe(M,x),T=xe(v,y),_=!1;if(T&&b)u?_=s(we(t,g),Re(t*2,y),we(i,m),Re(i*2,x),l,o+t/8,a,r+i/8):_=s(we(i,m),Re(i*2,x),we(t,g),Re(t*2,y),a,r+i/8,l,o+t/8);else if(T){let S=$s.getPrimitive();Le(t,p,S),S.applyMatrix4(e);let P=Se(i),E=be(i,m);Le(P,f,Ro),Le(E,f,Po);let L=S.intersectsBox(Ro),C=S.intersectsBox(Po);_=L&&Ni(t,P,n,e,s,o,r,l,a+1,S,!u)||C&&Ni(t,E,n,e,s,o,r,l,a+1,S,!u),$s.releasePrimitive(S)}else{let S=Se(t),P=be(t,g);Le(S,p,Nd),Le(P,p,Dd);let E=c.intersectsBox(Nd),L=c.intersectsBox(Dd);if(E&&L)_=Ni(i,S,e,n,s,r,o,a,l+1,c,u)||Ni(i,P,e,n,s,r,o,a,l+1,c,u);else if(E)if(b)_=Ni(i,S,e,n,s,r,o,a,l+1,c,u);else{let C=$s.getPrimitive();C.copy(Nd).applyMatrix4(e);let F=Se(i),I=be(i,m);Le(F,f,Ro),Le(I,f,Po);let k=C.intersectsBox(Ro),q=C.intersectsBox(Po);_=k&&Ni(S,F,n,e,s,o,r,l,a+1,C,!u)||q&&Ni(S,I,n,e,s,o,r,l,a+1,C,!u),$s.releasePrimitive(C)}else if(L)if(b)_=Ni(i,P,e,n,s,r,o,a,l+1,c,u);else{let C=$s.getPrimitive();C.copy(Dd).applyMatrix4(e);let F=Se(i),I=be(i,m);Le(F,f,Ro),Le(I,f,Po);let k=C.intersectsBox(Ro),q=C.intersectsBox(Po);_=k&&Ni(P,F,n,e,s,o,r,l,a+1,C,!u)||q&&Ni(P,I,n,e,s,o,r,l,a+1,C,!u),$s.releasePrimitive(C)}}return _}var ju=new class{constructor(){let i=null,t=null,e=null,n=!1;this.root=null,this.buffer=null,this.uint32Array=null,this.uint16Array=null,this.setBVH=(r,o)=>{if(n)throw new Error("BVHTraversalHelper: cannot call setBVH during an active traversal.");this.root=o,this.buffer=i=r._roots[o],this.uint16Array=e=new Uint16Array(i),this.uint32Array=t=new Uint32Array(i)},this.reset=()=>{this.root=null,this.buffer=i=null,this.uint16Array=e=null,this.uint32Array=t=null},this.getRangeStart=r=>{let o=r*2;for(;!xe(o,e);)r=Se(r),o=r*2;return we(r,t)},this.getRangeEnd=r=>{let o=r*2;for(;!xe(o,e);)r=be(r,t),o=r*2;return we(r,t)+Re(o,e)};let s=(r,o,a)=>{let l=o*2,c=xe(l,e);if(!r(a,c,o)&&!c){let d=Se(o),h=be(o,t);s(r,d,a+1),s(r,h,a+1)}};this.traverseBuffer=r=>{if(n)throw new Error("BVHTraversalHelper: cannot start a traversal during an active traversal.");n=!0;try{s(r,0,0)}finally{n=!1}},this.traverse=r=>{this.traverseBuffer((o,a,l)=>{if(a){let c=l*2,u=t[l+6],d=e[c+14];return r(o,a,new Float32Array(i,l*4,6),u,d)}else{let c=To(l,t);return r(o,a,new Float32Array(i,l*4,6),c)}})}}};var k0="0.10.1";var V0=new Ce,Io=new Float32Array(6);typeof window<"u"&&(window.__THREE_MESH_BVH__?console.warn("three-mesh-bvh: Multiple instances of three-mesh-bvh being imported."):window.__THREE_MESH_BVH__=k0);var Qu=class{constructor(){this._roots=null,this.primitiveBuffer=null,this.primitiveBufferStride=null}init(t){t={...Xu,...t},B0(this,t)}getRootRanges(){throw new Error("BVH: getRootRanges() not implemented")}writePrimitiveBounds(){throw new Error("BVH: writePrimitiveBounds() not implemented")}writePrimitiveRangeBounds(t,e,n,s){let r=1/0,o=1/0,a=1/0,l=-1/0,c=-1/0,u=-1/0;for(let d=t,h=t+e;d<h;d++){this.writePrimitiveBounds(d,Io,0);let[f,m,x,p,g,y]=Io;f<r&&(r=f),p>l&&(l=p),m<o&&(o=m),g>c&&(c=g),x<a&&(a=x),y>u&&(u=y)}return n[s+0]=r,n[s+1]=o,n[s+2]=a,n[s+3]=l,n[s+4]=c,n[s+5]=u,n}computePrimitiveBounds(t,e,n){let s=n.offset||0;for(let r=t,o=t+e;r<o;r++){this.writePrimitiveBounds(r,Io,0);let[a,l,c,u,d,h]=Io,f=(a+u)/2,m=(l+d)/2,x=(c+h)/2,p=(u-a)/2,g=(d-l)/2,y=(h-c)/2,M=(r-s)*6;n[M+0]=f,n[M+1]=p+(Math.abs(f)+p)*bo,n[M+2]=m,n[M+3]=g+(Math.abs(m)+g)*bo,n[M+4]=x,n[M+5]=y+(Math.abs(x)+y)*bo}return n}shiftPrimitiveOffsets(t){let e=this._indirectBuffer;if(e){if(e.BYTES_PER_ELEMENT===2&&e.some(n=>n+t>=2**16)){let n=e.buffer.constructor;e=new Uint32Array(new n(4*e.length)),e.set(this._indirectBuffer),this._indirectBuffer=e}for(let n=0,s=e.length;n<s;n++)e[n]+=t}else{let n=this._roots;for(let s=0;s<n.length;s++){let r=n[s],o=new Uint32Array(r),a=new Uint16Array(r),l=r.byteLength/32;for(let c=0;c<l;c++){let u=8*c,d=2*u;xe(d,a)&&(o[u+6]+=t)}}}}traverse(t,e=0){ju.setBVH(this,e),ju.traverse(t),ju.reset()}refit(){let t=this._roots;for(let e=0,n=t.length;e<n;e++){let s=t[e],r=new Uint32Array(s),o=new Uint16Array(s),a=new Float32Array(s),l=s.byteLength/32;for(let c=l-1;c>=0;c--){let u=c*8,d=u*2;if(xe(d,o)){let f=we(u,r),m=Re(d,o);this.writePrimitiveRangeBounds(f,m,Io,0),a.set(Io,u)}else{let f=Se(u),m=be(u,r);for(let x=0;x<3;x++){let p=a[f+x],g=a[f+x+3],y=a[m+x],M=a[m+x+3];a[u+x]=p<y?p:y,a[u+x+3]=g>M?g:M}}}}}getBoundingBox(t){return t.makeEmpty(),this._roots.forEach(n=>{Le(0,new Float32Array(n),V0),t.union(V0)}),t}shapecast(t){let{boundsTraverseOrder:e,intersectsBounds:n,intersectsRange:s,intersectsPrimitive:r,scratchPrimitive:o,iterate:a}=t;if(s&&r){let d=s;s=(h,f,m,x,p)=>d(h,f,m,x,p)?!0:a(h,f,this,r,m,x,o)}else s||(r?s=(d,h,f,m)=>a(d,h,this,r,f,m,o):s=(d,h,f)=>f);let l=!1,c=0,u=this._roots;for(let d=0,h=u.length;d<h;d++){let f=u[d];if(l=O0(this,d,n,s,e,c),l)break;c+=f.byteLength/32}return l}bvhcast(t,e,n){let{intersectsRanges:s}=n;return z0(this,t,e,s)}};function G0(){return typeof SharedArrayBuffer<"u"}function Fd(i){return i.index?i.index.count:i.attributes.position.count}function Ks(i){return Fd(i)/3}function iS(i,t=ArrayBuffer){return i>65535?new Uint32Array(new t(4*i)):new Uint16Array(new t(2*i))}function H0(i,t){if(!i.index){let e=i.attributes.position.count,n=t.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer,s=iS(e,n);i.setIndex(new Ke(s,1));for(let r=0;r<e;r++)s[r]=r}}function sS(i,t,e){let n=Fd(i)/e,s=t||i.drawRange,r=s.start/e,o=(s.start+s.count)/e,a=Math.max(0,r),l=Math.min(n,o)-a;return{offset:Math.floor(a),count:Math.floor(l)}}function rS(i,t){return i.groups.map(e=>({offset:e.start/t,count:e.count/t}))}function Bd(i,t,e){let n=sS(i,t,e),s=rS(i,e);if(!s.length)return[n];let r=[],o=n.offset,a=n.offset+n.count,l=Fd(i)/e,c=[];for(let h of s){let{offset:f,count:m}=h,x=f,p=isFinite(m)?m:l-f,g=f+p;x<a&&g>o&&(c.push({pos:Math.max(o,x),isStart:!0}),c.push({pos:Math.min(a,g),isStart:!1}))}c.sort((h,f)=>h.pos!==f.pos?h.pos-f.pos:h.type==="end"?-1:1);let u=0,d=null;for(let h of c){let f=h.pos;u!==0&&f!==d&&r.push({offset:d,count:f-d}),u+=h.isStart?1:-1,d=f}return r}function oS(i,t){let e=i[i.length-1],n=e.offset+e.count>2**16,s=i.reduce((c,u)=>c+u.count,0),r=n?4:2,o=t?new SharedArrayBuffer(s*r):new ArrayBuffer(s*r),a=n?new Uint32Array(o):new Uint16Array(o),l=0;for(let c=0;c<i.length;c++){let{offset:u,count:d}=i[c];for(let h=0;h<d;h++)a[l+h]=u+h;l+=d}return a}var th=class extends Qu{get indirect(){return!!this._indirectBuffer}get primitiveStride(){return null}get primitiveBufferStride(){return this.indirect?1:this.primitiveStride}set primitiveBufferStride(t){}get primitiveBuffer(){return this.indirect?this._indirectBuffer:this.geometry.index.array}set primitiveBuffer(t){}constructor(t,e={}){if(t.isBufferGeometry){if(t.index&&t.index.isInterleavedBufferAttribute)throw new Error("BVH: InterleavedBufferAttribute is not supported for the index attribute.")}else throw new Error("BVH: Only BufferGeometries are supported.");if(e.useSharedArrayBuffer&&!G0())throw new Error("BVH: SharedArrayBuffer is not available.");super(),this.geometry=t,this.resolvePrimitiveIndex=e.indirect?n=>this._indirectBuffer[n]:n=>n,this.primitiveBuffer=null,this.primitiveBufferStride=null,this._indirectBuffer=null,e={...Xu,...e},e[Qa]||this.init(e)}init(t){let{geometry:e,primitiveStride:n}=this;if(t.indirect){let s=Bd(e,t.range,n),r=oS(s,t.useSharedArrayBuffer);this._indirectBuffer=r}else H0(e,t);super.init(t),!e.boundingBox&&t.setBoundingBox&&(e.boundingBox=this.getBoundingBox(new Ce))}getRootRanges(t){return this.indirect?[{offset:0,count:this._indirectBuffer.length}]:Bd(this.geometry,t,this.primitiveStride)}raycastObject3D(){throw new Error("BVH: raycastObject3D() not implemented")}};var hi=class{constructor(){this.min=1/0,this.max=-1/0}setFromPointsField(t,e){let n=1/0,s=-1/0;for(let r=0,o=t.length;r<o;r++){let l=t[r][e];n=l<n?l:n,s=l>s?l:s}this.min=n,this.max=s}setFromPoints(t,e){let n=1/0,s=-1/0;for(let r=0,o=e.length;r<o;r++){let a=e[r],l=t.dot(a);n=l<n?l:n,s=l>s?l:s}this.min=n,this.max=s}isSeparated(t){return this.min>t.max||t.min>this.max}};hi.prototype.setFromBox=(function(){let i=new N;return function(e,n){let s=n.min,r=n.max,o=1/0,a=-1/0;for(let l=0;l<=1;l++)for(let c=0;c<=1;c++)for(let u=0;u<=1;u++){i.x=s.x*l+r.x*(1-l),i.y=s.y*c+r.y*(1-c),i.z=s.z*u+r.z*(1-u);let d=e.dot(i);o=Math.min(d,o),a=Math.max(d,a)}this.min=o,this.max=a}})();var aS=(function(){let i=new N,t=new N,e=new N;return function(s,r,o){let a=s.start,l=i,c=r.start,u=t;e.subVectors(a,c),i.subVectors(s.end,s.start),t.subVectors(r.end,r.start);let d=e.dot(u),h=u.dot(l),f=u.dot(u),m=e.dot(l),p=l.dot(l)*f-h*h,g,y;p!==0?g=(d*h-m*f)/p:g=0,y=(d+g*h)/f,o.x=g,o.y=y}})(),nl=(function(){let i=new Et,t=new N,e=new N;return function(s,r,o,a){aS(s,r,i);let l=i.x,c=i.y;if(l>=0&&l<=1&&c>=0&&c<=1){s.at(l,o),r.at(c,a);return}else if(l>=0&&l<=1){c<0?r.at(0,a):r.at(1,a),s.closestPointToPoint(a,!0,o);return}else if(c>=0&&c<=1){l<0?s.at(0,o):s.at(1,o),r.closestPointToPoint(o,!0,a);return}else{let u;l<0?u=s.start:u=s.end;let d;c<0?d=r.start:d=r.end;let h=t,f=e;if(s.closestPointToPoint(d,!0,t),r.closestPointToPoint(u,!0,e),h.distanceToSquared(d)<=f.distanceToSquared(u)){o.copy(h),a.copy(d);return}else{o.copy(u),a.copy(f);return}}}})(),W0=(function(){let i=new N,t=new N,e=new Xn,n=new qn;return function(r,o){let{radius:a,center:l}=r,{a:c,b:u,c:d}=o;if(n.start=c,n.end=u,n.closestPointToPoint(l,!0,i).distanceTo(l)<=a||(n.start=c,n.end=d,n.closestPointToPoint(l,!0,i).distanceTo(l)<=a)||(n.start=u,n.end=d,n.closestPointToPoint(l,!0,i).distanceTo(l)<=a))return!0;let x=o.getPlane(e);if(Math.abs(x.distanceToPoint(l))<=a){let g=x.projectPoint(l,t);if(o.containsPoint(g))return!0}return!1}})();var lS=["x","y","z"],Cs=1e-15,X0=Cs*Cs;function yi(i){return Math.abs(i)<Cs}var Rn=class extends On{constructor(...t){super(...t),this.isExtendedTriangle=!0,this.satAxes=new Array(4).fill().map(()=>new N),this.satBounds=new Array(4).fill().map(()=>new hi),this.points=[this.a,this.b,this.c],this.plane=new Xn,this.isDegenerateIntoSegment=!1,this.isDegenerateIntoPoint=!1,this.degenerateSegment=new qn,this.needsUpdate=!0}intersectsSphere(t){return W0(t,this)}update(){let t=this.a,e=this.b,n=this.c,s=this.points,r=this.satAxes,o=this.satBounds,a=r[0],l=o[0];this.getNormal(a),l.setFromPoints(a,s);let c=r[1],u=o[1];c.subVectors(t,e),u.setFromPoints(c,s);let d=r[2],h=o[2];d.subVectors(e,n),h.setFromPoints(d,s);let f=r[3],m=o[3];f.subVectors(n,t),m.setFromPoints(f,s);let x=c.length(),p=d.length(),g=f.length();this.isDegenerateIntoPoint=!1,this.isDegenerateIntoSegment=!1,x<Cs?p<Cs||g<Cs?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(t),this.degenerateSegment.end.copy(n)):p<Cs?g<Cs?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(e),this.degenerateSegment.end.copy(t)):g<Cs&&(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(n),this.degenerateSegment.end.copy(e)),this.plane.setFromNormalAndCoplanarPoint(a,t),this.needsUpdate=!1}};Rn.prototype.closestPointToSegment=(function(){let i=new N,t=new N,e=new qn;return function(s,r=null,o=null){this.needsUpdate&&this.update();let{start:a,end:l}=s,c=this.points,u,d=1/0,h=this.plane.distanceToPoint(a),f=this.plane.distanceToPoint(l);if(h*f<0&&this.plane.intersectLine(s,i)!==null&&this.containsPoint(i))return r&&r.copy(i),o&&o.copy(i),0;for(let m=0;m<3;m++){let x=(m+1)%3;e.start.copy(c[m]),e.end.copy(c[x]),nl(e,s,i,t),u=i.distanceToSquared(t),u<d&&(d=u,r&&r.copy(i),o&&o.copy(t))}return this.closestPointToPoint(a,i),u=a.distanceToSquared(i),u<d&&(d=u,r&&r.copy(i),o&&o.copy(a)),this.closestPointToPoint(l,i),u=l.distanceToSquared(i),u<d&&(d=u,r&&r.copy(i),o&&o.copy(l)),Math.sqrt(d)}})();Rn.prototype.intersectsTriangle=(function(){let i=new Rn,t=new hi,e=new hi,n=new N,s=new N,r=new N,o=new N,a=new qn,l=new qn,c=new N,u=new Et,d=new Et;function h(M,v,b,T){let _=n;!M.isDegenerateIntoPoint&&!M.isDegenerateIntoSegment?_.copy(M.plane.normal):_.copy(v.plane.normal);let S=M.satBounds,P=M.satAxes;for(let C=1;C<4;C++){let F=S[C],I=P[C];if(t.setFromPoints(I,v.points),F.isSeparated(t)||(o.copy(_).cross(I),t.setFromPoints(o,M.points),e.setFromPoints(o,v.points),t.isSeparated(e)))return!1}let E=v.satBounds,L=v.satAxes;for(let C=1;C<4;C++){let F=E[C],I=L[C];if(t.setFromPoints(I,M.points),F.isSeparated(t)||(o.crossVectors(_,I),t.setFromPoints(o,M.points),e.setFromPoints(o,v.points),t.isSeparated(e)))return!1}return b&&(T||console.warn("ExtendedTriangle.intersectsTriangle: Triangles are coplanar which does not support an output edge. Setting edge to 0, 0, 0."),b.start.set(0,0,0),b.end.set(0,0,0)),!0}function f(M,v,b,T,_,S,P,E,L,C,F){let I=P/(P-E);C.x=T+(_-T)*I,F.start.subVectors(v,M).multiplyScalar(I).add(M),I=P/(P-L),C.y=T+(S-T)*I,F.end.subVectors(b,M).multiplyScalar(I).add(M)}function m(M,v,b,T,_,S,P,E,L,C,F){if(_>0)f(M.c,M.a,M.b,T,v,b,L,P,E,C,F);else if(S>0)f(M.b,M.a,M.c,b,v,T,E,P,L,C,F);else if(E*L>0||P!=0)f(M.a,M.b,M.c,v,b,T,P,E,L,C,F);else if(E!=0)f(M.b,M.a,M.c,b,v,T,E,P,L,C,F);else if(L!=0)f(M.c,M.a,M.b,T,v,b,L,P,E,C,F);else return!0;return!1}function x(M,v,b,T){let _=v.degenerateSegment,S=M.plane.distanceToPoint(_.start),P=M.plane.distanceToPoint(_.end);return yi(S)?yi(P)?h(M,v,b,T):(b&&(b.start.copy(_.start),b.end.copy(_.start)),M.containsPoint(_.start)):yi(P)?(b&&(b.start.copy(_.end),b.end.copy(_.end)),M.containsPoint(_.end)):M.plane.intersectLine(_,n)!=null?(b&&(b.start.copy(n),b.end.copy(n)),M.containsPoint(n)):!1}function p(M,v,b){let T=v.a;return yi(M.plane.distanceToPoint(T))&&M.containsPoint(T)?(b&&(b.start.copy(T),b.end.copy(T)),!0):!1}function g(M,v,b){let T=M.degenerateSegment,_=v.a;return T.closestPointToPoint(_,!0,n),_.distanceToSquared(n)<X0?(b&&(b.start.copy(_),b.end.copy(_)),!0):!1}function y(M,v,b,T){if(M.isDegenerateIntoSegment)if(v.isDegenerateIntoSegment){let _=M.degenerateSegment,S=v.degenerateSegment,P=s,E=r;_.delta(P),S.delta(E);let L=n.subVectors(S.start,_.start),C=P.x*E.y-P.y*E.x;if(yi(C))return!1;let F=(L.x*E.y-L.y*E.x)/C,I=-(P.x*L.y-P.y*L.x)/C;if(F<0||F>1||I<0||I>1)return!1;let k=_.start.z+P.z*F,q=S.start.z+E.z*I;return yi(k-q)?(b&&(b.start.copy(_.start).addScaledVector(P,F),b.end.copy(_.start).addScaledVector(P,F)),!0):!1}else return v.isDegenerateIntoPoint?g(M,v,b):x(v,M,b,T);else{if(M.isDegenerateIntoPoint)return v.isDegenerateIntoPoint?v.a.distanceToSquared(M.a)<X0?(b&&(b.start.copy(M.a),b.end.copy(M.a)),!0):!1:v.isDegenerateIntoSegment?g(v,M,b):p(v,M,b);if(v.isDegenerateIntoPoint)return p(M,v,b);if(v.isDegenerateIntoSegment)return x(M,v,b,T)}}return function(v,b=null,T=!1){this.needsUpdate&&this.update(),v.isExtendedTriangle?v.needsUpdate&&v.update():(i.copy(v),i.update(),v=i);let _=y(this,v,b,T);if(_!==void 0)return _;let S=this.plane,P=v.plane,E=P.distanceToPoint(this.a),L=P.distanceToPoint(this.b),C=P.distanceToPoint(this.c);yi(E)&&(E=0),yi(L)&&(L=0),yi(C)&&(C=0);let F=E*L,I=E*C;if(F>0&&I>0)return!1;let k=S.distanceToPoint(v.a),q=S.distanceToPoint(v.b),Y=S.distanceToPoint(v.c);yi(k)&&(k=0),yi(q)&&(q=0),yi(Y)&&(Y=0);let rt=k*q,Z=k*Y;if(rt>0&&Z>0)return!1;s.copy(S.normal),r.copy(P.normal);let K=s.cross(r),Q=0,Rt=Math.abs(K.x),Zt=Math.abs(K.y);Zt>Rt&&(Rt=Zt,Q=1),Math.abs(K.z)>Rt&&(Q=2);let vt=lS[Q],Mt=this.a[vt],Vt=this.b[vt],At=this.c[vt],Kt=v.a[vt],Ne=v.b[vt],Ot=v.c[vt];if(m(this,Mt,Vt,At,F,I,E,L,C,u,a))return h(this,v,b,T);if(m(v,Kt,Ne,Ot,rt,Z,k,q,Y,d,l))return h(this,v,b,T);if(u.y<u.x){let he=u.y;u.y=u.x,u.x=he,c.copy(a.start),a.start.copy(a.end),a.end.copy(c)}if(d.y<d.x){let he=d.y;d.y=d.x,d.x=he,c.copy(l.start),l.start.copy(l.end),l.end.copy(c)}return u.y<d.x||d.y<u.x?!1:(b&&(d.x>u.x?b.start.copy(l.start):b.start.copy(a.start),d.y<u.y?b.end.copy(l.end):b.end.copy(a.end)),!0)}})();Rn.prototype.distanceToPoint=(function(){let i=new N;return function(e){return this.closestPointToPoint(e,i),e.distanceTo(i)}})();Rn.prototype.distanceToTriangle=(function(){let i=new N,t=new N,e=["a","b","c"],n=new qn,s=new qn;return function(o,a=null,l=null){let c=a||l?n:null;if(this.intersectsTriangle(o,c,!0))return(a||l)&&(a&&c.getCenter(a),l&&c.getCenter(l)),0;let u=1/0;for(let d=0;d<3;d++){let h,f=e[d],m=o[f];this.closestPointToPoint(m,i),h=m.distanceToSquared(i),h<u&&(u=h,a&&a.copy(i),l&&l.copy(m));let x=this[f];o.closestPointToPoint(x,i),h=x.distanceToSquared(i),h<u&&(u=h,a&&a.copy(x),l&&l.copy(i))}for(let d=0;d<3;d++){let h=e[d],f=e[(d+1)%3];n.set(this[h],this[f]);for(let m=0;m<3;m++){let x=e[m],p=e[(m+1)%3];s.set(o[x],o[p]),nl(n,s,i,t);let g=i.distanceToSquared(t);g<u&&(u=g,a&&a.copy(i),l&&l.copy(t))}}return Math.sqrt(u)}})();var tn=class{constructor(t,e,n){this.isOrientedBox=!0,this.min=new N,this.max=new N,this.matrix=new jt,this.invMatrix=new jt,this.points=new Array(8).fill().map(()=>new N),this.satAxes=new Array(3).fill().map(()=>new N),this.satBounds=new Array(3).fill().map(()=>new hi),this.alignedSatBounds=new Array(3).fill().map(()=>new hi),this.needsUpdate=!1,t&&this.min.copy(t),e&&this.max.copy(e),n&&this.matrix.copy(n)}set(t,e,n){this.min.copy(t),this.max.copy(e),this.matrix.copy(n),this.needsUpdate=!0}copy(t){this.min.copy(t.min),this.max.copy(t.max),this.matrix.copy(t.matrix),this.needsUpdate=!0}};tn.prototype.update=(function(){return function(){let t=this.matrix,e=this.min,n=this.max,s=this.points;for(let c=0;c<=1;c++)for(let u=0;u<=1;u++)for(let d=0;d<=1;d++){let h=1*c|2*u|4*d,f=s[h];f.x=c?n.x:e.x,f.y=u?n.y:e.y,f.z=d?n.z:e.z,f.applyMatrix4(t)}let r=this.satBounds,o=this.satAxes,a=s[0];for(let c=0;c<3;c++){let u=o[c],d=r[c],h=1<<c,f=s[h];u.subVectors(a,f),d.setFromPoints(u,s)}let l=this.alignedSatBounds;l[0].setFromPointsField(s,"x"),l[1].setFromPointsField(s,"y"),l[2].setFromPointsField(s,"z"),this.invMatrix.copy(this.matrix).invert(),this.needsUpdate=!1}})();tn.prototype.intersectsBox=(function(){let i=new hi;return function(e){this.needsUpdate&&this.update();let n=e.min,s=e.max,r=this.satBounds,o=this.satAxes,a=this.alignedSatBounds;if(i.min=n.x,i.max=s.x,a[0].isSeparated(i)||(i.min=n.y,i.max=s.y,a[1].isSeparated(i))||(i.min=n.z,i.max=s.z,a[2].isSeparated(i)))return!1;for(let l=0;l<3;l++){let c=o[l],u=r[l];if(i.setFromBox(c,e),u.isSeparated(i))return!1}return!0}})();tn.prototype.intersectsTriangle=(function(){let i=new Rn,t=new Array(3),e=new hi,n=new hi,s=new N;return function(o){this.needsUpdate&&this.update(),o.isExtendedTriangle?o.needsUpdate&&o.update():(i.copy(o),i.update(),o=i);let a=this.satBounds,l=this.satAxes;t[0]=o.a,t[1]=o.b,t[2]=o.c;for(let h=0;h<3;h++){let f=a[h],m=l[h];if(e.setFromPoints(m,t),f.isSeparated(e))return!1}let c=o.satBounds,u=o.satAxes,d=this.points;for(let h=0;h<3;h++){let f=c[h],m=u[h];if(e.setFromPoints(m,d),f.isSeparated(e))return!1}for(let h=0;h<3;h++){let f=l[h];for(let m=0;m<4;m++){let x=u[m];if(s.crossVectors(f,x),e.setFromPoints(s,t),n.setFromPoints(s,d),e.isSeparated(n))return!1}}return!0}})();tn.prototype.closestPointToPoint=(function(){return function(t,e){return this.needsUpdate&&this.update(),e.copy(t).applyMatrix4(this.invMatrix).clamp(this.min,this.max).applyMatrix4(this.matrix),e}})();tn.prototype.distanceToPoint=(function(){let i=new N;return function(e){return this.closestPointToPoint(e,i),e.distanceTo(i)}})();tn.prototype.distanceToBox=(function(){let i=["x","y","z"],t=new Array(12).fill().map(()=>new qn),e=new Array(12).fill().map(()=>new qn),n=new N,s=new N;return function(o,a=0,l=null,c=null){if(this.needsUpdate&&this.update(),this.intersectsBox(o))return(l||c)&&(o.getCenter(s),this.closestPointToPoint(s,n),o.clampPoint(n,s),l&&l.copy(n),c&&c.copy(s)),0;let u=a*a,d=o.min,h=o.max,f=this.points,m=1/0;for(let p=0;p<8;p++){let g=f[p];s.copy(g).clamp(d,h);let y=g.distanceToSquared(s);if(y<m&&(m=y,l&&l.copy(g),c&&c.copy(s),y<u))return Math.sqrt(y)}let x=0;for(let p=0;p<3;p++)for(let g=0;g<=1;g++)for(let y=0;y<=1;y++){let M=(p+1)%3,v=(p+2)%3,b=g<<M|y<<v,T=1<<p|g<<M|y<<v,_=f[b],S=f[T];t[x].set(_,S);let E=i[p],L=i[M],C=i[v],F=e[x],I=F.start,k=F.end;I[E]=d[E],I[L]=g?d[L]:h[L],I[C]=y?d[C]:h[C],k[E]=h[E],k[L]=g?d[L]:h[L],k[C]=y?d[C]:h[C],x++}for(let p=0;p<=1;p++)for(let g=0;g<=1;g++)for(let y=0;y<=1;y++){s.x=p?h.x:d.x,s.y=g?h.y:d.y,s.z=y?h.z:d.z,this.closestPointToPoint(s,n);let M=s.distanceToSquared(n);if(M<m&&(m=M,l&&l.copy(n),c&&c.copy(s),M<u))return Math.sqrt(M)}for(let p=0;p<12;p++){let g=t[p];for(let y=0;y<12;y++){let M=e[y];nl(g,M,n,s);let v=n.distanceToSquared(s);if(v<m&&(m=v,l&&l.copy(n),c&&c.copy(s),v<u))return Math.sqrt(v)}}return Math.sqrt(m)}})();var Od=class extends Zs{constructor(){super(()=>new Rn)}},Yn=new Od;var il=new N,zd=new N;function q0(i,t,e={},n=0,s=1/0){let r=n*n,o=s*s,a=1/0,l=null;if(i.shapecast({boundsTraverseOrder:u=>(il.copy(t).clamp(u.min,u.max),il.distanceToSquared(t)),intersectsBounds:(u,d,h)=>h<a&&h<o,intersectsTriangle:(u,d)=>{u.closestPointToPoint(t,il);let h=t.distanceToSquared(il);return h<a&&(zd.copy(il),a=h,l=d),h<r}}),a===1/0)return null;let c=Math.sqrt(a);return e.point?e.point.copy(zd):e.point=zd.clone(),e.distance=c,e.faceIndex=l,e}var eh=parseInt("187")>=169,cS=parseInt("187")<=161,Er=new N,Cr=new N,Rr=new N,nh=new Et,ih=new Et,sh=new Et,Y0=new N,Z0=new N,J0=new N,sl=new N;function uS(i,t,e,n,s,r,o,a){let l;if(r===Cn?l=i.intersectTriangle(n,e,t,!0,s):l=i.intersectTriangle(t,e,n,r!==ni,s),l===null)return null;let c=i.origin.distanceTo(s);return c<o||c>a?null:{distance:c,point:s.clone()}}function $0(i,t,e,n,s,r,o,a,l,c,u){Er.fromBufferAttribute(t,r),Cr.fromBufferAttribute(t,o),Rr.fromBufferAttribute(t,a);let d=uS(i,Er,Cr,Rr,sl,l,c,u);if(d){if(n){nh.fromBufferAttribute(n,r),ih.fromBufferAttribute(n,o),sh.fromBufferAttribute(n,a),d.uv=new Et;let f=On.getInterpolation(sl,Er,Cr,Rr,nh,ih,sh,d.uv);eh||(d.uv=f)}if(s){nh.fromBufferAttribute(s,r),ih.fromBufferAttribute(s,o),sh.fromBufferAttribute(s,a),d.uv1=new Et;let f=On.getInterpolation(sl,Er,Cr,Rr,nh,ih,sh,d.uv1);eh||(d.uv1=f),cS&&(d.uv2=d.uv1)}if(e){Y0.fromBufferAttribute(e,r),Z0.fromBufferAttribute(e,o),J0.fromBufferAttribute(e,a),d.normal=new N;let f=On.getInterpolation(sl,Er,Cr,Rr,Y0,Z0,J0,d.normal);d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1),eh||(d.normal=f)}let h={a:r,b:o,c:a,normal:new N,materialIndex:0};if(On.getNormal(Er,Cr,Rr,h.normal),d.face=h,d.faceIndex=r,eh){let f=new N;On.getBarycoord(sl,Er,Cr,Rr,f),d.barycoord=f}}return d}function K0(i){return i&&i.isMaterial?i.side:i}function Lo(i,t,e,n,s,r,o){let a=n*3,l=a+0,c=a+1,u=a+2,{index:d,groups:h}=i;i.index&&(l=d.getX(l),c=d.getX(c),u=d.getX(u));let{position:f,normal:m,uv:x,uv1:p}=i.attributes;if(Array.isArray(t)){let g=n*3;for(let y=0,M=h.length;y<M;y++){let{start:v,count:b,materialIndex:T}=h[y];if(g>=v&&g<v+b){let _=K0(t[T]),S=$0(e,f,m,x,p,l,c,u,_,r,o);if(S)if(S.faceIndex=n,S.face.materialIndex=T,s)s.push(S);else return S}}}else{let g=K0(t),y=$0(e,f,m,x,p,l,c,u,g,r,o);if(y)if(y.faceIndex=n,y.face.materialIndex=0,s)s.push(y);else return y}return null}function He(i,t,e,n){let s=i.a,r=i.b,o=i.c,a=t,l=t+1,c=t+2;e&&(a=e.getX(a),l=e.getX(l),c=e.getX(c)),s.x=n.getX(a),s.y=n.getY(a),s.z=n.getZ(a),r.x=n.getX(l),r.y=n.getY(l),r.z=n.getZ(l),o.x=n.getX(c),o.y=n.getY(c),o.z=n.getZ(c)}function j0(i,t,e,n,s,r,o,a){let{geometry:l,_indirectBuffer:c}=i;for(let u=n,d=n+s;u<d;u++)Lo(l,t,e,u,r,o,a)}function Q0(i,t,e,n,s,r,o){let{geometry:a,_indirectBuffer:l}=i,c=1/0,u=null;for(let d=n,h=n+s;d<h;d++){let f;f=Lo(a,t,e,d,null,r,o),f&&f.distance<c&&(u=f,c=f.distance)}return u}function tg(i,t,e,n,s,r,o){let{geometry:a}=e,{index:l}=a,c=a.attributes.position;for(let u=i,d=t+i;u<d;u++){let h;if(h=u,He(o,h*3,l,c),o.needsUpdate=!0,n(o,h,s,r))return!0}return!1}function eg(i,t=null){t&&Array.isArray(t)&&(t=new Set(t));let e=i.geometry,n=e.index?e.index.array:null,s=e.attributes.position,r,o,a,l,c=0,u=i._roots;for(let h=0,f=u.length;h<f;h++)r=u[h],o=new Uint32Array(r),a=new Uint16Array(r),l=new Float32Array(r),d(0,c),c+=r.byteLength;function d(h,f,m=!1){let x=h*2;if(xe(x,a)){let p=we(h,o),g=Re(x,a),y=1/0,M=1/0,v=1/0,b=-1/0,T=-1/0,_=-1/0;for(let S=3*p,P=3*(p+g);S<P;S++){let E=n[S],L=s.getX(E),C=s.getY(E),F=s.getZ(E);L<y&&(y=L),L>b&&(b=L),C<M&&(M=C),C>T&&(T=C),F<v&&(v=F),F>_&&(_=F)}return l[h+0]!==y||l[h+1]!==M||l[h+2]!==v||l[h+3]!==b||l[h+4]!==T||l[h+5]!==_?(l[h+0]=y,l[h+1]=M,l[h+2]=v,l[h+3]=b,l[h+4]=T,l[h+5]=_,!0):!1}else{let p=Se(h),g=be(h,o),y=m,M=!1,v=!1;if(t){if(!y){let E=p/8+f/32,L=g/8+f/32;M=t.has(E),v=t.has(L),y=!M&&!v}}else M=!0,v=!0;let b=y||M,T=y||v,_=!1;b&&(_=d(p,f,y));let S=!1;T&&(S=d(g,f,y));let P=_||S;if(P)for(let E=0;E<3;E++){let L=p+E,C=g+E,F=l[L],I=l[L+3],k=l[C],q=l[C+3];l[h+E]=F<k?F:k,l[h+E+3]=I>q?I:q}return P}}}function Vn(i,t,e,n,s){let r,o,a,l,c,u,d=1/e.direction.x,h=1/e.direction.y,f=1/e.direction.z,m=e.origin.x,x=e.origin.y,p=e.origin.z,g=t[i],y=t[i+3],M=t[i+1],v=t[i+3+1],b=t[i+2],T=t[i+3+2];return d>=0?(r=(g-m)*d,o=(y-m)*d):(r=(y-m)*d,o=(g-m)*d),h>=0?(a=(M-x)*h,l=(v-x)*h):(a=(v-x)*h,l=(M-x)*h),r>l||a>o||((a>r||isNaN(r))&&(r=a),(l<o||isNaN(o))&&(o=l),f>=0?(c=(b-p)*f,u=(T-p)*f):(c=(T-p)*f,u=(b-p)*f),r>u||c>o)?!1:((c>r||r!==r)&&(r=c),(u<o||o!==o)&&(o=u),r<=s&&o>=n)}function ng(i,t,e,n,s,r,o,a){let{geometry:l,_indirectBuffer:c}=i;for(let u=n,d=n+s;u<d;u++){let h=c?c[u]:u;Lo(l,t,e,h,r,o,a)}}function ig(i,t,e,n,s,r,o){let{geometry:a,_indirectBuffer:l}=i,c=1/0,u=null;for(let d=n,h=n+s;d<h;d++){let f;f=Lo(a,t,e,l?l[d]:d,null,r,o),f&&f.distance<c&&(u=f,c=f.distance)}return u}function sg(i,t,e,n,s,r,o){let{geometry:a}=e,{index:l}=a,c=a.attributes.position;for(let u=i,d=t+i;u<d;u++){let h;if(h=e.resolveTriangleIndex(u),He(o,h*3,l,c),o.needsUpdate=!0,n(o,h,s,r))return!0}return!1}function rg(i,t,e,n,s,r,o){pe.setBuffer(i._roots[t]),Vn(0,pe.float32Array,n,r,o)&&kd(0,i,e,n,s,r,o),pe.clearBuffer()}function kd(i,t,e,n,s,r,o){let{float32Array:a,uint16Array:l,uint32Array:c}=pe,u=i*2;if(xe(u,l)){let h=we(i,c),f=Re(u,l);j0(t,e,n,h,f,s,r,o)}else{let h=Se(i);Vn(h,a,n,r,o)&&kd(h,t,e,n,s,r,o);let f=be(i,c);Vn(f,a,n,r,o)&&kd(f,t,e,n,s,r,o)}}var hS=["x","y","z"];function og(i,t,e,n,s,r){pe.setBuffer(i._roots[t]);let o=null;return Vn(0,pe.float32Array,n,s,r)&&(o=Vd(0,i,e,n,s,r)),pe.clearBuffer(),o}function Vd(i,t,e,n,s,r){let{float32Array:o,uint16Array:a,uint32Array:l}=pe,c=i*2;if(xe(c,a)){let d=we(i,l),h=Re(c,a);return Q0(t,e,n,d,h,s,r)}else{let d=To(i,l),h=hS[d],m=n.direction[h]>=0,x,p;m?(x=Se(i),p=be(i,l)):(x=be(i,l),p=Se(i));let y=Vn(x,o,n,s,r)?Vd(x,t,e,n,s,r):null;if(y){let b=y.point[h];if(m?b<=o[p+d]:b>=o[p+d+3])return y}let v=Vn(p,o,n,s,r)?Vd(p,t,e,n,s,r):null;return y&&v?y.distance<=v.distance?y:v:y||v||null}}var rh=new Ce,No=new Rn,Do=new Rn,rl=new jt,ag=new tn,oh=new tn;function lg(i,t,e,n){pe.setBuffer(i._roots[t]);let s=Gd(0,i,e,n);return pe.clearBuffer(),s}function Gd(i,t,e,n,s=null){let{float32Array:r,uint16Array:o,uint32Array:a}=pe,l=i*2;if(s===null&&(e.boundingBox||e.computeBoundingBox(),ag.set(e.boundingBox.min,e.boundingBox.max,n),s=ag),xe(l,o)){let u=t.geometry,d=u.index,h=u.attributes.position,f=e.index,m=e.attributes.position,x=we(i,a),p=Re(l,o);if(rl.copy(n).invert(),e.boundsTree)return Le(i,r,oh),oh.matrix.copy(rl),oh.needsUpdate=!0,e.boundsTree.shapecast({intersectsBounds:y=>oh.intersectsBox(y),intersectsTriangle:y=>{y.a.applyMatrix4(n),y.b.applyMatrix4(n),y.c.applyMatrix4(n),y.needsUpdate=!0;for(let M=x*3,v=(p+x)*3;M<v;M+=3)if(He(Do,M,d,h),Do.needsUpdate=!0,y.intersectsTriangle(Do))return!0;return!1}});{let g=Ks(e);for(let y=x*3,M=(p+x)*3;y<M;y+=3){He(No,y,d,h),No.a.applyMatrix4(rl),No.b.applyMatrix4(rl),No.c.applyMatrix4(rl),No.needsUpdate=!0;for(let v=0,b=g*3;v<b;v+=3)if(He(Do,v,f,m),Do.needsUpdate=!0,No.intersectsTriangle(Do))return!0}}}else{let u=Se(i),d=be(i,a);return Le(u,r,rh),!!(s.intersectsBox(rh)&&Gd(u,t,e,n,s)||(Le(d,r,rh),s.intersectsBox(rh)&&Gd(d,t,e,n,s)))}}var ah=new jt,Hd=new tn,ol=new tn,fS=new N,dS=new N,pS=new N,mS=new N;function cg(i,t,e,n={},s={},r=0,o=1/0){t.boundingBox||t.computeBoundingBox(),Hd.set(t.boundingBox.min,t.boundingBox.max,e),Hd.needsUpdate=!0;let a=i.geometry,l=a.attributes.position,c=a.index,u=t.attributes.position,d=t.index,h=Yn.getPrimitive(),f=Yn.getPrimitive(),m=fS,x=dS,p=null,g=null;s&&(p=pS,g=mS);let y=1/0,M=null,v=null;return ah.copy(e).invert(),ol.matrix.copy(ah),i.shapecast({boundsTraverseOrder:b=>Hd.distanceToBox(b),intersectsBounds:(b,T,_)=>_<y&&_<o?(T&&(ol.min.copy(b.min),ol.max.copy(b.max),ol.needsUpdate=!0),!0):!1,intersectsRange:(b,T)=>{if(t.boundsTree)return t.boundsTree.shapecast({boundsTraverseOrder:S=>ol.distanceToBox(S),intersectsBounds:(S,P,E)=>E<y&&E<o,intersectsRange:(S,P)=>{for(let E=S,L=S+P;E<L;E++){He(f,3*E,d,u),f.a.applyMatrix4(e),f.b.applyMatrix4(e),f.c.applyMatrix4(e),f.needsUpdate=!0;for(let C=b,F=b+T;C<F;C++){He(h,3*C,c,l),h.needsUpdate=!0;let I=h.distanceToTriangle(f,m,p);if(I<y&&(x.copy(m),g&&g.copy(p),y=I,M=C,v=E),I<r)return!0}}}});{let _=Ks(t);for(let S=0,P=_;S<P;S++){He(f,3*S,d,u),f.a.applyMatrix4(e),f.b.applyMatrix4(e),f.c.applyMatrix4(e),f.needsUpdate=!0;for(let E=b,L=b+T;E<L;E++){He(h,3*E,c,l),h.needsUpdate=!0;let C=h.distanceToTriangle(f,m,p);if(C<y&&(x.copy(m),g&&g.copy(p),y=C,M=E,v=S),C<r)return!0}}}}}),Yn.releasePrimitive(h),Yn.releasePrimitive(f),y===1/0?null:(n.point?n.point.copy(x):n.point=x.clone(),n.distance=y,n.faceIndex=M,s&&(s.point?s.point.copy(g):s.point=g.clone(),s.point.applyMatrix4(ah),x.applyMatrix4(ah),s.distance=x.sub(s.point).length(),s.faceIndex=v),n)}function ug(i,t=null){t&&Array.isArray(t)&&(t=new Set(t));let e=i.geometry,n=e.index?e.index.array:null,s=e.attributes.position,r,o,a,l,c=0,u=i._roots;for(let h=0,f=u.length;h<f;h++)r=u[h],o=new Uint32Array(r),a=new Uint16Array(r),l=new Float32Array(r),d(0,c),c+=r.byteLength;function d(h,f,m=!1){let x=h*2;if(xe(x,a)){let p=we(h,o),g=Re(x,a),y=1/0,M=1/0,v=1/0,b=-1/0,T=-1/0,_=-1/0;for(let S=p,P=p+g;S<P;S++){let E=3*i.resolveTriangleIndex(S);for(let L=0;L<3;L++){let C=E+L;C=n?n[C]:C;let F=s.getX(C),I=s.getY(C),k=s.getZ(C);F<y&&(y=F),F>b&&(b=F),I<M&&(M=I),I>T&&(T=I),k<v&&(v=k),k>_&&(_=k)}}return l[h+0]!==y||l[h+1]!==M||l[h+2]!==v||l[h+3]!==b||l[h+4]!==T||l[h+5]!==_?(l[h+0]=y,l[h+1]=M,l[h+2]=v,l[h+3]=b,l[h+4]=T,l[h+5]=_,!0):!1}else{let p=Se(h),g=be(h,o),y=m,M=!1,v=!1;if(t){if(!y){let E=p/8+f/32,L=g/8+f/32;M=t.has(E),v=t.has(L),y=!M&&!v}}else M=!0,v=!0;let b=y||M,T=y||v,_=!1;b&&(_=d(p,f,y));let S=!1;T&&(S=d(g,f,y));let P=_||S;if(P)for(let E=0;E<3;E++){let L=p+E,C=g+E,F=l[L],I=l[L+3],k=l[C],q=l[C+3];l[h+E]=F<k?F:k,l[h+E+3]=I>q?I:q}return P}}}function hg(i,t,e,n,s,r,o){pe.setBuffer(i._roots[t]),Vn(0,pe.float32Array,n,r,o)&&Wd(0,i,e,n,s,r,o),pe.clearBuffer()}function Wd(i,t,e,n,s,r,o){let{float32Array:a,uint16Array:l,uint32Array:c}=pe,u=i*2;if(xe(u,l)){let h=we(i,c),f=Re(u,l);ng(t,e,n,h,f,s,r,o)}else{let h=Se(i);Vn(h,a,n,r,o)&&Wd(h,t,e,n,s,r,o);let f=be(i,c);Vn(f,a,n,r,o)&&Wd(f,t,e,n,s,r,o)}}var gS=["x","y","z"];function fg(i,t,e,n,s,r){pe.setBuffer(i._roots[t]);let o=null;return Vn(0,pe.float32Array,n,s,r)&&(o=Xd(0,i,e,n,s,r)),pe.clearBuffer(),o}function Xd(i,t,e,n,s,r){let{float32Array:o,uint16Array:a,uint32Array:l}=pe,c=i*2;if(xe(c,a)){let d=we(i,l),h=Re(c,a);return ig(t,e,n,d,h,s,r)}else{let d=To(i,l),h=gS[d],m=n.direction[h]>=0,x,p;m?(x=Se(i),p=be(i,l)):(x=be(i,l),p=Se(i));let y=Vn(x,o,n,s,r)?Xd(x,t,e,n,s,r):null;if(y){let b=y.point[h];if(m?b<=o[p+d]:b>=o[p+d+3])return y}let v=Vn(p,o,n,s,r)?Xd(p,t,e,n,s,r):null;return y&&v?y.distance<=v.distance?y:v:y||v||null}}var lh=new Ce,Uo=new Rn,Fo=new Rn,al=new jt,dg=new tn,ch=new tn;function pg(i,t,e,n){pe.setBuffer(i._roots[t]);let s=qd(0,i,e,n);return pe.clearBuffer(),s}function qd(i,t,e,n,s=null){let{float32Array:r,uint16Array:o,uint32Array:a}=pe,l=i*2;if(s===null&&(e.boundingBox||e.computeBoundingBox(),dg.set(e.boundingBox.min,e.boundingBox.max,n),s=dg),xe(l,o)){let u=t.geometry,d=u.index,h=u.attributes.position,f=e.index,m=e.attributes.position,x=we(i,a),p=Re(l,o);if(al.copy(n).invert(),e.boundsTree)return Le(i,r,ch),ch.matrix.copy(al),ch.needsUpdate=!0,e.boundsTree.shapecast({intersectsBounds:y=>ch.intersectsBox(y),intersectsTriangle:y=>{y.a.applyMatrix4(n),y.b.applyMatrix4(n),y.c.applyMatrix4(n),y.needsUpdate=!0;for(let M=x,v=p+x;M<v;M++)if(He(Fo,3*t.resolveTriangleIndex(M),d,h),Fo.needsUpdate=!0,y.intersectsTriangle(Fo))return!0;return!1}});{let g=Ks(e);for(let y=x,M=p+x;y<M;y++){let v=t.resolveTriangleIndex(y);He(Uo,3*v,d,h),Uo.a.applyMatrix4(al),Uo.b.applyMatrix4(al),Uo.c.applyMatrix4(al),Uo.needsUpdate=!0;for(let b=0,T=g*3;b<T;b+=3)if(He(Fo,b,f,m),Fo.needsUpdate=!0,Uo.intersectsTriangle(Fo))return!0}}}else{let u=Se(i),d=be(i,a);return Le(u,r,lh),!!(s.intersectsBox(lh)&&qd(u,t,e,n,s)||(Le(d,r,lh),s.intersectsBox(lh)&&qd(d,t,e,n,s)))}}var uh=new jt,Yd=new tn,ll=new tn,xS=new N,_S=new N,yS=new N,vS=new N;function mg(i,t,e,n={},s={},r=0,o=1/0){t.boundingBox||t.computeBoundingBox(),Yd.set(t.boundingBox.min,t.boundingBox.max,e),Yd.needsUpdate=!0;let a=i.geometry,l=a.attributes.position,c=a.index,u=t.attributes.position,d=t.index,h=Yn.getPrimitive(),f=Yn.getPrimitive(),m=xS,x=_S,p=null,g=null;s&&(p=yS,g=vS);let y=1/0,M=null,v=null;return uh.copy(e).invert(),ll.matrix.copy(uh),i.shapecast({boundsTraverseOrder:b=>Yd.distanceToBox(b),intersectsBounds:(b,T,_)=>_<y&&_<o?(T&&(ll.min.copy(b.min),ll.max.copy(b.max),ll.needsUpdate=!0),!0):!1,intersectsRange:(b,T)=>{if(t.boundsTree){let _=t.boundsTree;return _.shapecast({boundsTraverseOrder:S=>ll.distanceToBox(S),intersectsBounds:(S,P,E)=>E<y&&E<o,intersectsRange:(S,P)=>{for(let E=S,L=S+P;E<L;E++){let C=_.resolveTriangleIndex(E);He(f,3*C,d,u),f.a.applyMatrix4(e),f.b.applyMatrix4(e),f.c.applyMatrix4(e),f.needsUpdate=!0;for(let F=b,I=b+T;F<I;F++){let k=i.resolveTriangleIndex(F);He(h,3*k,c,l),h.needsUpdate=!0;let q=h.distanceToTriangle(f,m,p);if(q<y&&(x.copy(m),g&&g.copy(p),y=q,M=F,v=E),q<r)return!0}}}})}else{let _=Ks(t);for(let S=0,P=_;S<P;S++){He(f,3*S,d,u),f.a.applyMatrix4(e),f.b.applyMatrix4(e),f.c.applyMatrix4(e),f.needsUpdate=!0;for(let E=b,L=b+T;E<L;E++){let C=i.resolveTriangleIndex(E);He(h,3*C,c,l),h.needsUpdate=!0;let F=h.distanceToTriangle(f,m,p);if(F<y&&(x.copy(m),g&&g.copy(p),y=F,M=E,v=S),F<r)return!0}}}}}),Yn.releasePrimitive(h),Yn.releasePrimitive(f),y===1/0?null:(n.point?n.point.copy(x):n.point=x.clone(),n.distance=y,n.faceIndex=M,s&&(s.point?s.point.copy(g):s.point=g.clone(),s.point.applyMatrix4(uh),x.applyMatrix4(uh),s.distance=x.sub(s.point).length(),s.faceIndex=v),n)}function Zd(i,t,e){return i===null?null:(i.point.applyMatrix4(t.matrixWorld),i.distance=i.point.distanceTo(e.ray.origin),i.object=t,i)}var hh=new tn,fh=new ys,gg=new N,xg=new jt,_g=new N,Jd=["getX","getY","getZ"],dh=class i extends th{static serialize(t,e={}){e={cloneBuffers:!0,...e};let n=t.geometry,s=t._roots,r=t._indirectBuffer,o=n.getIndex(),a={version:1,roots:null,index:null,indirectBuffer:null};return e.cloneBuffers?(a.roots=s.map(l=>l.slice()),a.index=o?o.array.slice():null,a.indirectBuffer=r?r.slice():null):(a.roots=s,a.index=o?o.array:null,a.indirectBuffer=r),a}static deserialize(t,e,n={}){n={setIndex:!0,indirect:!!t.indirectBuffer,...n};let{index:s,roots:r,indirectBuffer:o}=t;t.version||(console.warn("MeshBVH.deserialize: Serialization format has been changed and will be fixed up. It is recommended to regenerate any stored serialized data."),l(r));let a=new i(e,{...n,[Qa]:!0});if(a._roots=r,a._indirectBuffer=o||null,n.setIndex){let c=e.getIndex();if(c===null){let u=new Ke(t.index,1,!1);e.setIndex(u)}else c.array!==s&&(c.array.set(s),c.needsUpdate=!0)}return a;function l(c){for(let u=0;u<c.length;u++){let d=c[u],h=new Uint32Array(d),f=new Uint16Array(d);for(let m=0,x=d.byteLength/32;m<x;m++){let p=8*m,g=2*p;xe(g,f)||(h[p+6]=h[p+6]/8-m)}}}}get primitiveStride(){return 3}get resolveTriangleIndex(){return this.resolvePrimitiveIndex}shiftTriangleOffsets(t){return super.shiftPrimitiveOffsets(t)}writePrimitiveBounds(t,e,n){let s=this.geometry,r=this._indirectBuffer,o=s.attributes.position,a=s.index?s.index.array:null,c=(r?r[t]:t)*3,u=c+0,d=c+1,h=c+2;a&&(u=a[u],d=a[d],h=a[h]);for(let f=0;f<3;f++){let m=o[Jd[f]](u),x=o[Jd[f]](d),p=o[Jd[f]](h),g=m;x<g&&(g=x),p<g&&(g=p);let y=m;x>y&&(y=x),p>y&&(y=p),e[n+f]=g,e[n+f+3]=y}return e}computePrimitiveBounds(t,e,n){let s=this.geometry,r=this._indirectBuffer,o=s.attributes.position,a=s.index?s.index.array:null,l=o.normalized;if(t<0||e+t-n.offset>n.length/6)throw new Error("MeshBVH: compute triangle bounds range is invalid.");let c=o.array,u=o.offset||0,d=3;o.isInterleavedBufferAttribute&&(d=o.data.stride);let h=["getX","getY","getZ"],f=n.offset;for(let m=t,x=t+e;m<x;m++){let g=(r?r[m]:m)*3,y=(m-f)*6,M=g+0,v=g+1,b=g+2;a&&(M=a[M],v=a[v],b=a[b]),l||(M=M*d+u,v=v*d+u,b=b*d+u);for(let T=0;T<3;T++){let _,S,P;l?(_=o[h[T]](M),S=o[h[T]](v),P=o[h[T]](b)):(_=c[M+T],S=c[v+T],P=c[b+T]);let E=_;S<E&&(E=S),P<E&&(E=P);let L=_;S>L&&(L=S),P>L&&(L=P);let C=(L-E)/2,F=T*2;n[y+F+0]=E+C,n[y+F+1]=C+(Math.abs(E)+C)*bo}}return n}raycastObject3D(t,e,n=[]){let{material:s}=t;if(s===void 0)return;xg.copy(t.matrixWorld).invert(),fh.copy(e.ray).applyMatrix4(xg),_g.setFromMatrixScale(t.matrixWorld),gg.copy(fh.direction).multiply(_g);let r=gg.length(),o=e.near/r,a=e.far/r;if(e.firstHitOnly===!0){let l=this.raycastFirst(fh,s,o,a);l=Zd(l,t,e),l&&n.push(l)}else{let l=this.raycast(fh,s,o,a);for(let c=0,u=l.length;c<u;c++){let d=Zd(l[c],t,e);d&&n.push(d)}}return n}refit(t=null){return(this.indirect?ug:eg)(this,t)}raycast(t,e=Pi,n=0,s=1/0){let r=this._roots,o=[],a=this.indirect?hg:rg;for(let l=0,c=r.length;l<c;l++)a(this,l,e,t,o,n,s);return o}raycastFirst(t,e=Pi,n=0,s=1/0){let r=this._roots,o=null,a=this.indirect?fg:og;for(let l=0,c=r.length;l<c;l++){let u=a(this,l,e,t,n,s);u!=null&&(o==null||u.distance<o.distance)&&(o=u)}return o}intersectsGeometry(t,e){let n=!1,s=this._roots,r=this.indirect?pg:lg;for(let o=0,a=s.length;o<a&&(n=r(this,o,t,e),!n);o++);return n}shapecast(t){let e=Yn.getPrimitive(),n=super.shapecast({...t,intersectsPrimitive:t.intersectsTriangle,scratchPrimitive:e,iterate:this.indirect?sg:tg});return Yn.releasePrimitive(e),n}bvhcast(t,e,n){let{intersectsRanges:s,intersectsTriangles:r}=n,o=Yn.getPrimitive(),a=this.geometry.index,l=this.geometry.attributes.position,c=Yn.getPrimitive(),u=t.geometry.index,d=t.geometry.attributes.position;if(r){if(!(t instanceof i))throw new Error('MeshBVH: "intersectsTriangles" callback can only be used with another MeshBVH.');let h=(f,m,x,p,g,y,M,v)=>{for(let b=x,T=x+p;b<T;b++){let _=t.resolveTriangleIndex(b);He(c,_*3,u,d),c.a.applyMatrix4(e),c.b.applyMatrix4(e),c.c.applyMatrix4(e),c.needsUpdate=!0;for(let S=f,P=f+m;S<P;S++){let E=this.resolveTriangleIndex(S);if(He(o,E*3,a,l),o.needsUpdate=!0,r(o,c,E,_,g,y,M,v))return!0}}return!1};if(s){let f=s;s=function(m,x,p,g,y,M,v,b){return f(m,x,p,g,y,M,v,b)?!0:h(m,x,p,g,y,M,v,b)}}else s=h}return super.bvhcast(t,e,{intersectsRanges:s})}intersectsBox(t,e){return hh.set(t.min,t.max,e),hh.needsUpdate=!0,this.shapecast({intersectsBounds:n=>hh.intersectsBox(n),intersectsTriangle:n=>hh.intersectsTriangle(n)})}intersectsSphere(t){return this.shapecast({intersectsBounds:e=>t.intersectsBox(e),intersectsTriangle:e=>e.intersectsSphere(t)})}closestPointToGeometry(t,e,n={},s={},r=0,o=1/0){return(this.indirect?mg:cg)(this,t,e,n,s,r,o)}closestPointToPoint(t,e={},n=0,s=1/0){return q0(this,t,e,n,s)}};var j2=parseInt("187")>=166,Bo={Mesh:Ie.prototype.raycast,Line:Vs.prototype.raycast,LineSegments:ro.prototype.raycast,LineLoop:oo.prototype.raycast,Points:ao.prototype.raycast,BatchedMesh:fa.prototype.raycast},Pn=new Ie,ph=[];function yg(i,t){if(this.isBatchedMesh)MS.call(this,i,t);else{let{geometry:e}=this;if(e.boundsTree)e.boundsTree.raycastObject3D(this,i,t);else{let n;if(this instanceof Ie)n=Bo.Mesh;else if(this instanceof ro)n=Bo.LineSegments;else if(this instanceof oo)n=Bo.LineLoop;else if(this instanceof Vs)n=Bo.Line;else if(this instanceof ao)n=Bo.Points;else throw new Error("BVH: Fallback raycast function not found.");n.call(this,i,t)}}}function MS(i,t){if(this.boundsTrees){let e=this.boundsTrees,n=this._drawInfo||this._instanceInfo,s=this._drawRanges||this._geometryInfo,r=this.matrixWorld;Pn.material=this.material,Pn.geometry=this.geometry;let o=Pn.geometry.boundsTree,a=Pn.geometry.drawRange;Pn.geometry.boundingSphere===null&&(Pn.geometry.boundingSphere=new ti);for(let l=0,c=n.length;l<c;l++){if(!this.getVisibleAt(l))continue;let u=n[l].geometryIndex;if(Pn.geometry.boundsTree=e[u],this.getMatrixAt(l,Pn.matrixWorld).premultiply(r),!Pn.geometry.boundsTree){this.getBoundingBoxAt(u,Pn.geometry.boundingBox),this.getBoundingSphereAt(u,Pn.geometry.boundingSphere);let d=s[u];Pn.geometry.setDrawRange(d.start,d.count)}Pn.raycast(i,ph);for(let d=0,h=ph.length;d<h;d++){let f=ph[d];f.object=this,f.batchId=l,t.push(f)}ph.length=0}Pn.geometry.boundsTree=o,Pn.geometry.drawRange=a,Pn.material=null,Pn.geometry=null}else Bo.BatchedMesh.call(this,i,t)}function vg(i={}){let{type:t=dh}=i;return this.boundsTree=new t(this,i),this.boundsTree}var Mg=[[.388,.045,-.394,-.733,.941,.193,.763,.043,.242],[.443,.089,-.387,-.715,.929,.168,.79,.046,.21],[.476,.088,-.302,-.809,.953,.218,.75,.078,.274],[.478,.112,-.378,-.763,.93,.21,.76,.057,.26],[.475,.108,-.363,-.735,.912,.212,.742,.067,.286],[.436,.07,-.339,-.798,.933,.23,.73,.092,.309],[.442,.054,-.314,-.839,.949,.2,.743,.078,.285],[.469,.103,-.338,-.79,.915,.192,.736,.051,.255],[.404,.061,-.419,-.752,.968,.175,.783,.047,.216],[.396,.039,-.395,-.782,.958,.197,.765,.037,.254],[.365,.023,-.378,-.731,.935,.181,.751,.04,.265],[.5,.036,-.268,-.818,.936,.273,.713,.087,.339],[.44,.029,-.353,-.817,.961,.209,.73,.055,.28],[.404,.005,-.223,-.858,.896,.264,.7,.091,.354],[.469,.084,-.649,-.887,.965,.197,.804,.047,.218],[.606,.116,-.591,-.855,.981,.269,.746,.093,.277],[.586,.112,-.512,-.859,.99,.225,.747,.098,.246],[.596,.153,-.554,-.864,1.019,.26,.782,.096,.237],[.672,.377,-.759,-.915,.991,.138,.89,.022,.149],[.41,.136,-.731,-.913,.91,.126,.847,.019,.173],[.516,.052,-.305,-.844,1.034,.287,.718,.121,.347],[.456,.094,-.564,-.872,1.062,.179,.793,.098,.24],[.467,.087,-.483,-.873,1.056,.19,.756,.122,.255],[.445,.122,-.634,-.887,1.078,.126,.786,.073,.192],[.46,.101,-.631,-.909,1.068,.177,.789,.083,.21],[.432,.086,-.665,-.89,1.061,.153,.825,.061,.211],[.462,.147,-.589,-.872,1.092,.156,.802,.082,.226],[.404,.113,-.71,-.908,1.103,.138,.829,.032,.194],[.434,.11,-.694,-.928,1.122,.156,.818,.031,.256],[.453,.102,-.637,-.9,1.105,.187,.792,.063,.29],[.386,.086,-.606,-.897,1.143,.133,.811,.059,.21],[.437,.133,-.666,-.906,1.103,.166,.797,.072,.227],[.346,.222,-.818,-.91,1.171,.062,.909,.009,.125],[.316,.201,-.843,-.912,1.185,.045,.89,0,.096],[.327,.258,-.866,-.936,1.161,.027,.915,.002,.073],[.371,.209,-.793,-.925,1.186,.081,.874,.017,.142],[.419,.168,-.335,-.378,1.189,.122,.846,.035,.19],[.386,.171,-.318,-.357,1.242,.084,.873,.027,.161],[.415,.157,-.297,-.369,1.158,.131,.821,.066,.193],[.438,.176,-.323,-.398,1.149,.151,.82,.072,.205],[.594,.195,-.768,-.932,1.073,.178,.836,.059,.22],[.639,.273,-.813,-.93,1.118,.146,.846,.039,.187],[.55,.267,-.812,-.918,1.069,.129,.867,.031,.17],null,[.384,.089,-.479,-.72,.961,.132,.816,.026,.188],[.827,.592,-.91,-.951,1.197,.149,.916,.013,.12],[.796,.558,-.907,-.956,1.236,.222,.9,.011,.108],[.424,.172,-.346,-.391,1.183,.117,.848,.056,.178]];var cl=new N;function vi(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;cl.copy(t),cl[n]=0,cl.normalize();let c=.5*o/(o+a),u=1-cl.angleTo(i)/l;return Math.sign(cl[e])===1?u*c:a/(o+a)+c+c*(1-u)}var ul=class i extends $i{constructor(t=1,e=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new N,c=new N,u=new N(t,e,n).divideScalar(2).subScalar(r),d=this.attributes.position.array,h=this.attributes.normal.array,f=this.attributes.uv.array,m=d.length/6,x=new N,p=.5/o;for(let g=0,y=0;g<d.length;g+=3,y+=2)switch(l.fromArray(d,g),c.copy(l),c.x-=Math.sign(c.x)*p,c.y-=Math.sign(c.y)*p,c.z-=Math.sign(c.z)*p,c.normalize(),d[g+0]=u.x*Math.sign(l.x)+c.x*r,d[g+1]=u.y*Math.sign(l.y)+c.y*r,d[g+2]=u.z*Math.sign(l.z)+c.z*r,h[g+0]=c.x,h[g+1]=c.y,h[g+2]=c.z,Math.floor(g/m)){case 0:x.set(1,0,0),f[y+0]=vi(x,c,"z","y",r,n),f[y+1]=1-vi(x,c,"y","z",r,e);break;case 1:x.set(-1,0,0),f[y+0]=1-vi(x,c,"z","y",r,n),f[y+1]=1-vi(x,c,"y","z",r,e);break;case 2:x.set(0,1,0),f[y+0]=1-vi(x,c,"x","z",r,t),f[y+1]=vi(x,c,"z","x",r,n);break;case 3:x.set(0,-1,0),f[y+0]=1-vi(x,c,"x","z",r,t),f[y+1]=1-vi(x,c,"z","x",r,n);break;case 4:x.set(0,0,1),f[y+0]=1-vi(x,c,"x","y",r,t),f[y+1]=1-vi(x,c,"y","x",r,e);break;case 5:x.set(0,0,-1),f[y+0]=vi(x,c,"x","y",r,t),f[y+1]=1-vi(x,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};function bg(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Qe;l.morphTargetsRelative=a;let c=0;for(let u=0;u<i.length;++u){let d=i[u],h=0,f=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in d.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(d.attributes[m]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in d.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[m].length!==i[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;o[m]===void 0&&(o[m]=[]),o[m].push(d.morphAttributes[m]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(t){let m;if(e)m=d.index.count;else if(d.attributes.position!==void 0)m=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,u),c+=m}}if(e){let u=0,d=[];for(let h=0;h<i.length;++h){let f=i[h].index;for(let m=0;m<f.count;++m)d.push(f.getX(m)+u);u+=i[h].attributes.position.count}l.setIndex(d)}for(let u in r){let d=Sg(r[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,d)}for(let u in o){let d=o[u][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let h=0;h<d;++h){let f=[];for(let x=0;x<o[u].length;++x)f.push(o[u][x][h]);let m=Sg(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(m)}}}return l}function Sg(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let u=i[c];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}let o=new t(r),a=new Ke(o,e,n),l=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute){let d=l/e;for(let h=0,f=u.count;h<f;h++)for(let m=0;m<e;m++){let x=u.getComponent(h,m);a.setComponent(h+d,m,x)}}else o.set(u.array,l);l+=u.count*e}return s!==void 0&&(a.gpuType=s),a}var Oo=typeof window<"u"?window.__GT_DATA__:null,mh=null,hl=[],gh=()=>!!Oo;function fl(i){if(i&&hl.push(i),Oo){for(;hl.length;)hl.shift()();return Promise.resolve(Oo)}return mh||(mh=fetch("gt.json").then(t=>t.json()).then(t=>{for(Oo=t;hl.length;)hl.shift()();return t}).catch(()=>{mh=null})),mh}var Tg=i=>{let t=atob(i),e=new Uint8Array(t.length);for(let n=0;n<e.length;n++)e[n]=t.charCodeAt(n);return e.buffer},SS={body:[16756230,.42,.216],tire:[1513496,.02,.78],glass:[1056552,.72,.112],chrome:[12240586,.94,.15],lights:[13035519,.65,.16,10738687],lights_red:[11601154,.4,.2,5242880],leds:[15925247,.26,.15,15597567],rim:[10660273,.94,.22],wheel:[3487288,.72,.28],centre:[16032512,.35,.23],brake:[7369841,.8,.34],brakes:[13570053,.28,.29],metal:[8685709,.75,.29],yellow_trim:[16764416,.5,.22],nuts:[8488586,.9,.24]};function wg(i){let t=i.body,e=new Ci;if(!Oo)return fl(),e;for(let[n,s,r,o]of Oo){let a=n.split("_")[0]==="rim"?"rim":n;if(t&&!["wheel","tire","centre","nuts","rim","brake"].includes(a))continue;let l=Tg(r),c=new Float32Array(new Int16Array(l,0,s*3)),u=new Int8Array(l,s*6,s*3);for(let y=0;y<c.length;y+=3)if(c[y]/=1e4,c[y+1]/=1e4,c[y+2]/=1e4,t){let M=Math.sign(c[y]),v=c[y+2]>0;c[y]=M*.91*i.width+(c[y]-M*(v?.835:.823))*i.radius/.36,c[y+1]*=i.radius/.36,c[y+2]=(c[y+2]-(v?1.155:-1.495))*i.radius/.36+i.axles[v?0:1]}let d=new Qe;d.setAttribute("position",new Ke(c,3)),d.setAttribute("normal",new Ke(u,3,!0)),d.setIndex(new Ke(new(s>65535?Uint32Array:Uint16Array)(Tg(o)),1));let[h,f,m,x=0]=SS[a]||[1316634,.27,.43],p=new Gs({color:h,metalness:f,roughness:m,emissive:x,envMapIntensity:1.35});if(n==="body"&&(p.metalness=.62,p.roughness=.19,p.clearcoat=1,p.clearcoatRoughness=.045,p.envMapIntensity=1.55,p.color.set(i.color)),a==="rim"&&(p.metalness=.88,p.roughness=.16,p.clearcoat=.65,p.clearcoatRoughness=.08,p.color.set([12501967,3751233,11111256,14869996][i.kit])),a==="chrome"&&(p.metalness=.95,p.roughness=.11,p.clearcoat=.4,p.envMapIntensity=1.5),a==="tire"&&(p.color.set(1447964),p.metalness=.02,p.roughness=.86,p.envMapIntensity=.7),a==="brake"&&(p.metalness=.88,p.roughness=.26),n==="glass"){p.clearcoat=1,p.clearcoatRoughness=.04,p.roughness=.06,p.metalness=.12,p.envMapIntensity=1.8;let y=d.index.array,M=[],v=[];for(let T=0;T<y.length;T+=3){let _=y[T]*3;(c[_+2]>1.28&&c[_+1]<.86?v:M).push(y[T],y[T+1],y[T+2])}let b=d.clone();b.setIndex(v),d.setIndex(M),e.add(new Ie(b,new Gs({color:9087172,roughness:.06,metalness:.1,clearcoat:1,clearcoatRoughness:.04,transparent:!0,opacity:.26,depthWrite:!1,envMapIntensity:1.8})))}let g=new Ie(d,p);g.name=n,e.add(g)}return e}function xh(i){let{shape:t,grille:e,L:n,width:s,roof:r,radius:o,color:a,equipment:l}=i,c=t==="gt"?wg(i):new Ci,u=new Map;if(t==="gt")return c;function d(R,O=.4,W=.23,it=0){return new co({color:R,metalness:O,roughness:W,emissive:it,envMapIntensity:1.25})}function h(R,O=.5,W=.2,it=0,_t=.06,Tt=0){return new Gs({color:R,metalness:O,roughness:W,clearcoat:it,clearcoatRoughness:_t,emissive:Tt,envMapIntensity:1.45})}let f=h(a,.58,.205,1,.045),m=d(1053720,.28,.46),x=h(726559,.22,.055,1,.035),p=d(13818590,.94,.12),g=d(13900314,.42,.18,8651266),y=d(16121599,.12,.12,13037311),M=d(16753704,.3,.2,9062400),v=d(1337064,.18,.2,1527739),b=d(16758040,.42,.22);function T(R,O,W=0,it=0,_t=0,Tt=0,dt=0,Nt=0){R.deleteAttribute("uv"),R.rotateX(Tt),R.rotateY(dt),R.rotateZ(Nt),R.translate(W,it,_t),u.has(O)||u.set(O,[]),u.get(O).push(R.index?R.toNonIndexed():R)}function _(R,O,W,it,_t,Tt,dt,Nt=.009,...qt){T(Nt?new ul(_t,Tt,dt,1,Nt):new $i(_t,Tt,dt),R,O,W,it,...qt)}function S(R,O,W,it){let _t=new N(...O),Tt=new N(...W),dt=new ul(it,_t.distanceTo(Tt)+.014,it,1,it*.42);dt.applyQuaternion(new mi().setFromUnitVectors(new N(0,1,0),Tt.clone().sub(_t).normalize())),T(dt,R,..._t.lerp(Tt,.5).toArray())}function P(R,O,W,it,_t,Tt=.022){T(new _r(_t,_t,Tt,30),R,O,W,it,Math.PI/2)}function E(R,O,W,it,_t,Tt=.022,dt=28){T(new _r(_t,_t,Tt,dt),R,O,W,it,0,0,Math.PI/2)}function L(R,O,W,it,_t,Tt,dt=.06,Nt=18){T(new _r(_t,Tt,dt,Nt),R,O,W,it,Math.PI/2)}function C(R,O,W,it,_t,Tt,dt=1){T(new yr(_t,Tt,6,30).scale(1,dt,1),R,O,W,it)}let F=t==="box",I=t==="truck",k=t==="van",q=t==="suv"||t==="crossover",Y=t==="mini",rt=t==="mpv",Z=F||k||I,K=Z||q||rt,Q=["tesla","su7","han","li","m9","seagull"].includes(e),[Rt,Zt,et,vt,Mt,Vt,At,Kt,Ne]=Mg[i.id],Ot=F||k||q||t==="hatch"||Y||rt,he=F&&e!=="rover",Ae=-n+Ne*.79,Lt=Rt*n,ze=Zt*n,ke=et*n,ae=Ot?Math.min(ke-.044,Ae+.028):vt*n,ge=F?.28:I?.259:q?.197:k?.206:.143,Pt=(R,O,W)=>R+(O-R)*W,Je=R=>Math.max(0,Math.min(1,R)),$e=R=>(R=Je(R),R*R*(3-2*R)),ve=R=>R*R,Ln=d(1447964,.02,.86),H=d(2632754,.65,.34),jn=d(9805222,.9,.24),De=d(t==="fast"||e==="bmw"||e==="audi"?13901599:4936542,.45,.28),ye=d([13949664,4804697,10858684,9017246][i.kit],.88,.17),yt=d(527119,.08,.52),Ue=d(593428,.22,.28),It=d(2239028,.72,.22),Gt=d(10270928,.2,.06);Gt.transparent=!0,Gt.opacity=.42,Gt.depthWrite=!1;let D=d(11454684,.96,.04);function A(R,O,W,it,_t){let Tt=[],dt=[];for(let bt=0;bt<=W;bt++)for(let ht=0;ht<=O;ht++)Tt.push(...it(ht/O,bt/W));let Nt=new N,qt=new N,w=new N,U=new N(..._t),V=(bt,ht)=>bt.fromArray(Tt,3*ht),z=Math.floor(W/2)*(O+1)+Math.floor(O/2),X=V(qt,z+1).sub(V(Nt,z)).cross(V(w,z+O+1).sub(Nt)).dot(U)<0;for(let bt=0;bt<W;bt++)for(let ht=0;ht<O;ht++){let wt=bt*(O+1)+ht,Dt=wt+1,Yt=wt+O+1,ue=Yt+1;X?dt.push(wt,Yt,Dt,Yt,ue,Dt):dt.push(wt,Dt,Yt,Yt,Dt,ue)}let at=new Qe;at.setAttribute("position",new Ee(Tt,3)),at.setIndex(dt),at.computeVertexNormals(),T(at,R)}function G(R,O,W=.009,it=16){let _t=Array.from({length:it+1},(Tt,dt)=>new N(...O(dt/it)));T(new va(new lo(_t),it,W/2,6,!1),R)}let ot=R=>R>=0?n-Ne:-n+Ne*.79,nt=R=>Math.min(...i.axles.map(O=>Math.abs(R-O))),lt=o+(F?.055:K?.047:.034),gt=o*.99,tt=R=>s*(.972+.031*Math.exp(-ve(nt(R)/.46))-(Z?.021:.062)*Math.pow(Math.abs(R)/n,6)),J=R=>Mt+Kt*$e((Lt-R)/(Lt-ae))-(R>Lt?Vt*Math.pow(Je((R-Lt)/(n-Lt)),1.58):R<ae?(Ot?.015:I?.018:t==="fast"?.04:.055)*$e((ae-R)/(n+ae)):0),xt=R=>nt(R)<lt?gt+Math.sqrt(Math.max(0,lt*lt-ve(nt(R)))):ge,B=(R,O)=>{let W=Je((O-ge)/(J(R)-ge));return tt(R)+.029*Math.sin(W*3.11)-.043*Math.exp(-ve(W*7))-.035*Math.pow(W,9)+.02*Math.exp(-ve((W-.82)*22))-.021*Math.exp(-ve((W-.25)*14))},j=(R,O,W,it=0)=>[R*(B(O,W)+it),W,O],$=R=>Math.pow(Math.abs(R),Z?5.2:3.1),pt=(R,O)=>R*n+(ot(R)-R*n)*$(O),ct=(R,O)=>{let W=$e((ae+.34-O)/.34),it=Math.pow(Math.max(0,(Math.abs(R)-.86)/.14),1.7)*.012,_t=(1-W)*(.012*Math.exp(-ve((Math.abs(R)-.68)*12))+(t==="fast"||e==="bmw"||e==="su7"?.009*Math.exp(-ve(R*4)):0)),Tt=Pt(.042+.022*$e((O-Lt)*3),Ot?.018:.026,W);return[B(O,J(O))*R,J(O)+Tt*(1-R**4)+_t-it,O]};for(let R of[-1,1])A(f,38,18,(O,W)=>(O=2*O-1,ct(O,Pt(R===1?Lt:ae,pt(R,O),W))),[0,1,0]);for(let R of[-1,1])A(f,5,26,(O,W)=>ct(R*(.935+.065*O),Pt(ae,Lt,W)),[0,1,0]);_(m,0,ge+.011,0,s*1.58,.048,2*n-.36,.019);for(let R of[-1,1]){let O=[ot(-1),ot(1)];for(let dt of i.axles){O.push(dt-lt-1e-4,dt+lt+1e-4);for(let U=0;U<=34;U++)O.push(dt-lt*Math.cos(Math.PI*U/34));E(m,R*s*.68,gt,dt,lt+.004,.16,36),A(m,32,2,(U,V)=>{let z=dt+lt*Math.cos(U*Math.PI),X=gt+lt*Math.sin(U*Math.PI);return[R*Pt(s*.66,B(z,X)+.004,V),X,z]},[0,-1,0]);let Nt=Z||q?m:f,qt=F?.052:K?.038:.022,w=F?.024:K?.016:.011;A(Nt,34,2,(U,V)=>{let z=U*Math.PI,X=Pt(lt-.002,lt+qt,V),at=dt+X*Math.cos(z),bt=gt+X*Math.sin(z),ht=Math.sin(V*Math.PI)*w+(1-V)*.004;return j(R,at,bt,ht)},[R,0,0]);for(let U of[-1,1])A(K?m:f,2,4,(V,z)=>{let X=dt+U*(lt+V*qt*.82),at=Pt(ge,gt,z);return j(R,X,at,Math.sin(V*Math.PI)*w*.85+.003)},[R,0,0])}for(let dt=1;dt<49;dt++){let Nt=Pt(ot(-1),ot(1),dt/49);nt(Nt)>lt+.001&&O.push(Nt)}O.sort((dt,Nt)=>dt-Nt),A(f,O.length-1,22,(dt,Nt)=>{let qt=O[Math.round(dt*(O.length-1))];return j(R,qt,Pt(xt(qt),J(qt),Nt))},[R,0,0]);let[W,it]=i.axles,_t=it+lt+.008,Tt=W-lt-.008;A(K?m:It,20,3,(dt,Nt)=>{let qt=Pt(_t,Tt,dt),w=ge+Nt*.072;return j(R,qt,w,.008+.016*Math.sin(Nt*Math.PI))},[R,0,0]),G(K?p:f,dt=>j(R,Pt(_t,Tt,dt),ge+.096,.013),.012),(F||I)&&_(m,R*s,ge+.006,(_t+Tt)*.5,.142,.072,Tt-_t,.024);for(let dt of[-1,1]){let Nt=i.axles[dt>0?0:1]+dt*lt;A(m,8,2,(qt,w)=>j(R,Pt(Nt,ot(dt),qt),ge+w*.055,.006+.012*w),[R,0,0])}Lt<ot(1)-.08&&G(Ue,dt=>ct(R*(.828-.132*dt),Pt(Lt+.015,ot(1)-.014,dt)),.007)}let mt=F?6:k?8:I?6:Q?10:[5,7,5,6,9,5,8][i.id%7];for(let R of[-1,1])for(let O of i.axles){let W=o*(Z?.625:K?.704:Y?.655:Q?.777:.742),it=s*.983,_t=o*.585,Tt=[[W-.014,0],[W,.011],[o*.82,.016],[o*.92,.012],[o*.97,-.018],[o,-.052],[o,-_t*.36],[o-.007,-_t*.38],[o,-_t*.4],[o,-_t*.64],[o-.007,-_t*.66],[o,-_t*.68],[o,-.92*_t],[o*.968,-_t],[W-.023,-_t],[W-.014,0]],dt=new ya(Tt.map(([w,U])=>new Et(w,U*R)),44);Ln.side=ni,T(dt,Ln,R*it,o,O,0,0,-Math.PI/2);let Nt=(w,U,V,z)=>T(new yr(U,V,6,36),w,R*(it+z),o,O,0,Math.PI/2),qt=(w,U,V,z)=>E(w,R*(it+z),o,O,U,V,32);if(Nt(ye,W-.008,.011,.008),Nt(m,o*.86,.003,.014),Nt(m,o*.895,.002,.01),qt(m,W*.96,.042,-.068),qt(jn,W*.78,.016,-.036),Nt(It,W*.71,.0025,-.027),Nt(It,W*.58,.003,-.026),qt(H,W*.42,.024,-.028),!k&&!Y){let w=O>0?-.55:.55;_(De,R*(it-.024),o+Math.sin(w)*W*.58,O+Math.cos(w)*W*.58,.034,.118,.068,.014)}qt(ye,W*.27,.034,.009),qt(m,W*.145,.038,.016),Nt(p,W*.145,.005,.028),qt(p,W*.085,.018,.031);for(let w=0;w<mt;w++){let U=w*2*Math.PI/mt,V=(z,X=0)=>{let at=U+R*((Q?.19:.048)*z+X),bt=(.206+.774*z)*W;return[R*(it+.012-.026*Math.sin(Math.PI*z)),o+bt*Math.cos(at),O+bt*Math.sin(at)]};G(ye,z=>V(z),Z?.054:Q?.042:.029,6),!Z&&!Q&&mt<=7&&G(ye,z=>V(z,-z*.19),.018,6),Q&&G(ye,z=>V(z,-.125*z),.022,6)}for(let w=0;w<5;w++){let U=w*2*Math.PI/5;E(p,R*(it+.028),o+Math.sin(U)*W*.21,O+Math.cos(U)*W*.21,.0085,.014,6)}}let Ut=h(991276,.18,.045,1,.025);Ut.transparent=!0,Ut.opacity=.72,Ut.depthWrite=!0;let ie=d(2367267,.03,.68),ut=d(1448222,.02,.88);_(ut,0,Mt-.102,(Lt+ae)/2,1.808*s,.219,Lt-ae,.058),A(ut,2,18,(R,O)=>{let W=Pt(ae,Lt,O);return[(2*R-1)*B(W,J(W))*.95,J(W)-.022,W]},[0,1,0]),_(m,0,Mt+.028,Lt-.238,1.66*s,.112,.44,.038),_(m,s*.43,Mt+.082,Lt-.29,.27,.082,.14,.025),_(m,0,r-.088,ze-.06,.19,.052,.034,.01),_(It,0,Mt+.078,Lt-.42,.31,.165,.024,.012,-.18),_(v,0,Mt+.078,Lt-.431,.28,.138,.006,.003,-.18),_(ie,0,Mt-.03,(Lt+ae)*.52,.26,.16,(Lt-ae)*.56,.03);for(let R of[-1,1])for(let O of[0,1]){if((Y||k)&&O)continue;let W=O?Pt(ae,Lt,.306):Pt(ae,Lt,.586),it=Mt+(r-Mt)*.26;_(ie,R*s*.429,it,W,.432,(r-Mt)*.66,.145,.062,-.116),_(ie,R*s*.429,Mt+(r-Mt)*(O?.511:.59),W-.06,.212,Math.min(.175,(r-Mt)*.208),.134,.058)}T(new yr(.158,.017,8,30),m,s*.43,Mt+.11,Lt-.44,-.58);let zt=Q?x:e==="mini"||l==="taxi"?p:f,oe=Z?.021:Math.min(.074,.052*(ze-ke+.25)),St=(R,O)=>{let W=(1-R*R)*(Z?.018:.076);return[s*R*(At+.016*Math.sin(O*Math.PI)),r-(Z?.022:.062)*R*R-oe*Math.pow(2*O-1,2),Pt(ke-W,ze+W,O)]},le=(R,O,W)=>{let it=Pt(ae,ke,W),_t=Pt(Lt,ze,W),Tt=Pt(it,_t,O),dt=Pt(ae,Lt,O),Nt=St(R,O),qt=Pt(B(dt,J(dt))-.022,Nt[0]*R,W)+Math.sin(W*Math.PI)*(Z?.014:.036);return[R*qt,Pt(J(dt)+.01,Nt[1],W)+Math.sin(W*Math.PI)*(Z?.016:.048),Tt]},Fe=(R,O,W)=>{let it=R===1?1:0,_t=R===1?Lt:ae,Tt=le(1,it,W),dt=(1-O*O)*(Z?.018:.076);if(R<0){let Nt=Ot?Pt(ae,pt(-1,O),.875):ae-dt*.69,qt=ct(O,Nt),w=St(O,0),U=Math.sin(Math.PI*W);return[Pt(qt[0],w[0],W)+O*U*(Z?.012:.026),Pt(qt[1],w[1],W)+U*(Z?.01:.032),Pt(Nt,w[2],W)-U*(1-O*O)*.016]}return[Tt[0]*O,Tt[1]+(1-O*O)*Pt(.045,Z?.022:.062,W)+.011*Math.sin(W*Math.PI),Tt[2]+R*dt*(1+.26*Math.sin(W*Math.PI))]};A(zt,24,18,(R,O)=>St(2*R-1,O),[0,1,0]);for(let R of[-1,1]){let O=k&&R<0?f:Ut;A(O,28,16,(W,it)=>Fe(R,2*W-1,it),[0,0,R]),G(yt,W=>Fe(R,2*W-1,R<0?.008:.02),.016,20),G(yt,W=>Fe(R,2*W-1,.99),.013,20);for(let W of[-1,1]){let it=R<0?.056:.068;A(f,4,14,(_t,Tt)=>{let dt=Fe(R,W*(1-it+it*_t),Tt),Nt=le(W,R===1?1:0,Tt);if(_t>.7){let qt=(_t-.7)/.3;dt[0]=Pt(dt[0],Nt[0],qt),dt[1]=Pt(dt[1],Nt[1],qt),dt[2]=Pt(dt[2],Nt[2],qt)}return dt[0]+=W*.004*Math.sin(_t*Math.PI),dt[2]+=R*.003*Math.sin(_t*Math.PI),dt},[W,0,R]),R<0&&A(f,4,14,(_t,Tt)=>{let dt=le(W,.038,Tt),Nt=Fe(R,W*(1-it),Tt);return[Pt(dt[0],Nt[0],_t)+W*.005,Pt(dt[1],Nt[1],_t),Pt(dt[2],Nt[2],_t)-.003]},[W,0,-1]),G(yt,_t=>Fe(R,W*(1-it-.008),_t),.012,14)}}for(let R of[-1,1])G(m,O=>Fe(1,R*.41-.33+O*.61,.052+O*.024),.014,10);for(let R of[-1,1]){let O=k?.64:I?.064:F?.085:rt?.073:Y?.096:q?.135:.123,W=Y?.33:I?.465:k?.643:rt?.574:.529,it=V=>O+(K?.022:.048)*V,_t=V=>.982-V*.014;A(Ut,28,12,(V,z)=>le(R,V,z),[R,0,0]),A(f,6,12,(V,z)=>{let X=le(R,V*it(z),z);return X[0]+=R*.008,X},[R,0,0]),A(f,18,2,(V,z)=>{let X=le(R,V,.94),at=St(R*(1-.04*(1-z)),V);return[Pt(X[0],at[0],z)+R*.005*Math.sin(z*Math.PI),Pt(X[1],at[1],z)+.004*Math.sin(z*Math.PI),Pt(X[2],at[2],z)]},[R,1,0]),G(Q?yt:p,V=>le(R,V,.018),.015,28),G(Q?m:p,V=>le(R,Pt(it(1),.97,V),.945),.011,24),G(m,V=>le(R,it(V),V),.014,14),G(m,V=>le(R,_t(V),V),.018,14);for(let V of q||F||rt?[W,.253]:[W])V<O||A(m,3,14,(z,X)=>{let at=le(R,V+(.5-z)*.092/Pt(Lt-ae,ze-ke,X),X);return at[0]+=R*.006,at},[R,0,0]);(q||rt||e==="rover")&&G(e==="li"||e==="m9"?p:m,V=>{let z=St(.85*R,.09+.82*V);return z[1]+=.024,z},.028,24);let Tt=Pt(ae,Lt,W),dt=Lt-.079,Nt=k?ae+.24:Math.max(ae+.23,i.axles[1]-.033),qt=Y?[dt,Nt]:[dt,Tt,Nt];for(let V of qt)J(V)-xt(V)<.049||G(Ue,X=>{let at=V-.03*Math.sin(X*Math.PI);return j(R,at,Pt(J(at),xt(at)+.024,X),.002)},.006,24);for(let V of Y?[Nt+.2]:[Tt+.175,Nt+.209]){let z=J(V)-.116;_(m,R*(B(V,z)+.004),z,V,.022,.038,.172,.011),_(Q?f:p,R*(B(V,z)+.014),z+.002,V,.018,.024,.156,.009)}let w=Lt-.195,U=J(w)+.102;S(m,[R*s*.93,U-.085,w+.04],[R*(s+.072),U-.018,w],.036),_(m,R*(s+.074),U-.006,w,.225,.082,.152,.038),_(f,R*(s+.072),U+.024,w+.01,.228,.072,.148,.034),_(y,R*(s+.085),U+.004,w+.076,.14,.012,.012,.004),_(D,R*(s+.073),U+.006,w-.074,.175,.07,.014,.006),k&&(_(f,R*(s-.057),1.65,-.55,.031,.632,2.22,.015),l==="ambulance"&&(_(v,R*(s-.03),1.66,-.67,.026,.118,.49),_(v,R*(s-.03),1.66,-.67,.026,.49,.118))),(l==="ambulance"||l==="rescue")&&A(l==="ambulance"?g:b,100,3,(V,z)=>{let X=Pt(ot(-1),ot(1),V);return j(R,X,Mt-.212+.096*z,.006)},[R,0,0])}if(!k&&!F&&!Y&&l!=="taxi"){let R=St(0,.14);_(m,0,R[1]+.026,R[2],.024,.054,.125,.01,-.22)}if((t==="fast"||e==="su7"||e==="bmw")&&A(It,24,4,(R,O)=>{let W=ct(Pt(-.74,.74,R),Pt(ae+.04,ae-.045,O));return W[1]+=.024*O*(1-.3*ve(2*R-1)),W},[0,1,0]),I){let R=(O,W,it)=>{let _t=ct(O,Pt(ae-.04,pt(-1,O)+.048,W));return _t[1]+=it,_t};A(m,32,24,(O,W)=>R(1.78*O-.89,W,.006),[0,1,0]);for(let O=-6;O<=6;O++)G(It,W=>R(O*.125,W,.013),.012,18);for(let O of[-1,1])G(m,W=>R(O*.89,W,.012),.022,28);G(m,O=>R(O*1.78-.89,1,.012),.015,28)}let se=(R,O,W,it=0)=>{let _t=pt(R,O),Tt=ot(R),dt=Pt(ge,ct(O,_t)[1],W),Nt=O*Pt(B(Tt,dt),B(_t,J(_t)),W**9),qt=R===1?.031*Math.sin(W*Math.PI*2)+.049*(1-$e(W*6)):.039*(1-$e(W*7))+.014*$e((W-.26)/.16)*(1-$e((W-.57)/.17))-.009*Math.sin(W*Math.PI);return[Nt,dt,_t+R*(it-(1-$(O))*qt)]},Ve=(R,O,W,it,_t,Tt,dt=.008,Nt=20)=>{A(R,Nt,4,(qt,w)=>se(O,Pt(W,it,qt),Pt(_t(qt),Tt(qt),w),dt),[0,0,O])};for(let R of[-1,1])A(f,48,22,(O,W)=>se(R,2*O-1,W),[0,0,R]),Ve(m,R,-1,1,O=>0,O=>K?.098:.076,.012),G(It,O=>se(R,O*1.93-.965,K?.098:.078,.016),.016,28);K||A(It,24,2,(R,O)=>se(1,2*R-1,.018,.012+.032*O),[0,1,0]);let Nr=["mini","g","tank","jeep"].includes(e),Dr=["li","seagull","m9","wuling"].includes(e),Il=["li","han","m9","qin","seagull"].includes(e),or=["su7","tesla","camry","toyota","honda","nissan"].includes(e),Hi=Dr?.56:I?.648:Nr?.695:Q?.756:.713;Il&&Ve(y,1,-.89,.89,R=>.824-.044*ve(R*2-1),R=>.848-.044*ve(R*2-1),.018);let Jo=Q||e==="qin"||e==="m9"||e==="audi"||e==="pao"||e==="rover",Ur=d(5376016,.35,.15,2228228),Fr=d(16066592,.24,.12,12191489);Jo&&(Ve(Ur,-1,-.91,.91,R=>.718,R=>.792,.005),Ve(Fr,-1,-.89,.89,R=>.748,R=>.774,.009),Ve(Gt,-1,-.91,.91,R=>.722,R=>.788,.012));let ar=k?.872:I?.711:Ot?.762:.701,$o=I?.224:Ot?.26:.33;for(let R of[-1,1])G(Ue,O=>se(-1,R*(ar-.046*(1-$e(O*6))),Pt($o,.985,O),.003),.006,30),G(Ue,O=>se(-1,O*R*(ar-.046),$o-.014*(1-O*O),.004),.007);if(k&&G(Ue,R=>se(-1,0,.27+.73*R,.004),.008),Ve(It,-1,-.94,.94,R=>.035,R=>.162+.035*ve(2*R-1),.006,52),G(Ue,R=>se(-1,1.88*R-.94,.198+.039*ve(2*R-1),.005),.009,55),!k&&!F)for(let R of[-.34,-.17,0,.17,.34])G(m,O=>se(-1,R,Pt(.045,.155,O),.013),.012,6);!he&&!k&&G(p,R=>se(-1,.41*(R-.5),.628+.005*Math.sin(Math.PI*R),.009),.009);for(let R of[-1,1]){if(Nr){let[O,W,it]=se(1,R*.716,Hi);P(m,O,W,it-.008,.154,.042),C(p,O,W,it+.012,.142,.008),C(y,O,W,it+.015,.112,.01),P(It,O,W,it+.01,.068),P(y,O,W,it+.014,.04,.01),P(Gt,O,W,it+.02,.136,.008)}else{let O=I||k?.245:Dr?.142:or?.118:.145,W=R*(Dr?.598:I?.606:e==="bmw"?.448:or?.476:.456),it=Tt=>Hi-O*.58+(or?.096:.024)*Tt*Tt+.022*Math.pow(Tt,5),_t=Tt=>Math.min(.932,it(Tt)+O*(.7+.3*Math.sin(Tt*Math.PI))+.02);Ve(m,1,W,R*.955,it,_t,.006),Ve(It,1,W+R*.012,R*.945,Tt=>it(Tt)+.012,Tt=>_t(Tt)-.01,.009);for(let Tt of[.62,.79]){let dt=se(1,R*Tt,Pt(it(.5),_t(.5),.45),.012);P(p,...dt,.036,.01),P(y,dt[0],dt[1],dt[2]+.005,.023,.007),C(y,dt[0],dt[1],dt[2]+.006,.031,.0032)}G(y,Tt=>se(1,Pt(W,R*.948,Tt),_t(Tt)-.022,.014),I?.018:.012,23),(or||e==="vw"||I)&&G(y,Tt=>se(1,Pt(W,R*.942,Tt),it(Tt)+.014,.014),.009),(I||Dr)&&G(y,Tt=>se(1,R*.868,Pt(it(.78),_t(.78),Tt),.015),.014),(e==="su7"||e==="audi"||e==="bmw")&&G(M,Tt=>se(1,Pt(W+R*.02,R*.92,Tt),it(Tt)+.012,.014),.007),Ve(Gt,1,W,R*.955,it,_t,.018)}if((!Z||I)&&(Ve(m,1,R*.53,R*.912,O=>.159+.022*O,O=>.306+.038*O-.05*Math.pow(O,7),.012),G(It,O=>se(1,R*(.576+.29*O),.213+.02*O,.02),.014),Q||G(p,O=>se(1,R*(.628+.155*O),.265+.02*O,.022),.015)),F||I||k){Ve(Ur,-1,R*.736,R*.935,O=>.37+.04*ve(2*O-1),O=>.844-.04*ve(2*O-1),.007),Ve(g,-1,R*.76,R*.91,O=>.407,O=>.798,.011);for(let O of[.464,.673,.727])G(Fr,W=>se(-1,R*(.77+.126*W),O,.014),.019);G(y,O=>se(-1,R*(.771+.124*O),.564,.016),.016),Ve(Gt,-1,R*.736,R*.935,O=>.37+.04*ve(2*O-1),O=>.844-.04*ve(2*O-1),.018)}else{let O=it=>.639+.045*it+.029*Math.pow(1-it,3),W=it=>.755+.074*it+.02*Math.sin(Math.PI*it);Ve(Ur,-1,R*.364,R*.974,O,W,.006),Ve(g,-1,R*.391,R*.95,it=>O(it)+.016,it=>W(it)-.013,.01),G(Fr,it=>se(-1,R*(.401+.53*it),W(it)-.035,.014),.017),G(y,it=>se(-1,R*(.495+.26*it),.698+.018*it,.014),.01),Ve(Gt,-1,R*.364,R*.974,O,W,.017)}if(G(g,O=>se(-1,R*(.693+.176*O),.237+.012*O,.009),.018),!Q&&!Y&&!k){Ve(It,-1,R*.512,R*.772,W=>.05+.016*ve(W*2-1),W=>.146-.012*ve(W*2-1),.01);let O=se(-1,R*.64,.095,.012);if(L(p,O[0],O[1],O[2]-.015,.042,.042,.055,20),L(m,O[0],O[1],O[2]-.022,.033,.033,.052,20),t==="fast"||e==="bmw"||e==="audi"){let W=se(-1,R*.54,.095,.012);L(p,W[0],W[1],W[2]-.015,.036,.036,.055,20),L(m,W[0],W[1],W[2]-.022,.028,.028,.052,20)}}}if(e==="bmw"){for(let R of[-1,1]){let O=q?.34:.27,W=it=>Math.pow(Math.abs(it*2-1),5)*.046;Ve(p,1,R*.012,R*.444,it=>.688-O*.6+W(it),it=>.688+O*.38-W(it),.014),Ve(m,1,R*.028,R*.426,it=>.704-O*.6+W(it),it=>.674+O*.38-W(it),.018);for(let it=0;it<8;it++)G(p,_t=>se(1,R*(.064+.046*it),.688+O*(_t*.78-.5),.022),.0065,9)}P(v,...se(1,0,.884,.011),.031,.01),C(p,...se(1,0,.884,.016),.031,.004)}else if(e==="jeep")for(let R=-3;R<=3;R++){let O=se(1,.118*R,.61,.008);_(m,...O,.074,.31,.036,.024)}else if(!Q){let R=I||k||e==="alphard"||e==="audi"||e==="pao"||e==="qin",O=R?.565:e==="benz"?.525:.468,W=e==="alphard"?.135:R?.23:e==="vw"?.611:e==="camry"?.275:.476,it=e==="vw"?.803:e==="qin"?.786:.832,_t=w=>Math.pow(Math.abs(w*2-1),6)*(R?.12:.06);if(Ve(p,1,-O,O,w=>W+_t(w),w=>it-_t(w),.012),Ve(yt,1,-O+.018,O-.018,w=>W+.016+_t(w),w=>it-.016-_t(w),.016),["geely","buick","alphard","pao"].includes(e))for(let w=-9;w<=9;w++)G(p,U=>se(1,O*w*.095,Pt(W+.042,it-.036,U),.022),.01,16);else for(let w=1;w<=(R?6:3);w++){let U=Pt(W,it,w/(R?7:4)),V=O*(w===1?.8:.9);G(e==="vw"||e==="g"||e==="ford"||e==="tank"?p:It,z=>se(1,V*(2*z-1),U,.022),.013,36)}let dt=(it+W)*.5,Nt=se(1,0,dt,.034)[2],qt=se(1,0,dt)[1];if(e==="benz"||e==="g"){C(p,0,qt,Nt,.098,.01);for(let w=0;w<3;w++)S(p,[0,qt,Nt],[.092*Math.sin(w*2.094),qt+.092*Math.cos(w*2.094),Nt],.012)}else if(e==="audi")for(let w=0;w<4;w++)C(p,(w-1.5)*.066,qt,Nt,.042,.0065);else if(e==="vw"){C(p,0,qt,Nt,.06,.0075);for(let w of[-1,1])S(p,[0,qt-.029,Nt],[w*.038,qt+.039,Nt],.0085)}else e==="ford"||e==="haval"?_(p,0,qt,Nt,.205,.068,.014,.01):C(p,0,qt,Nt,.07,.0075,.65)}if(!I&&e!=="alphard"&&e!=="qin"&&e!=="audi"){Ve(m,1,-.505,.505,R=>.142,R=>.324-.105*Math.pow(Math.abs(2*R-1),4),.012);for(let R=0;R<2;R++)G(It,O=>se(1,.82*(O-.5),.178+.048*R,.018),.01,24)}if(he){let R=Mt+.004;if(P(Ln,0,R,-n-.083,.338,.18),C(m,0,R,-n-.165,.293,.035),P(e==="g"?f:H,0,R,-n-.177,.244,.025),C(p,0,R,-n-.19,.231,.009),e!=="g"){P(m,0,R,-n-.191,.213,.009);for(let O=0;O<6;O++)S(ye,[0,R,-n-.2],[.207*Math.sin(O*Math.PI/3),R+.207*Math.cos(O*Math.PI/3),-n-.2],.042);P(H,0,R,-n-.211,.065,.026)}}for(let R of[-1,1]){let O=R===1?.331:he?.314:.471,[,W,it]=se(R,0,O,R===1?.026:.008);_(p,0,W,it,.412,.124,.014,.005),_(Q?d(2071648,.1,.35):v,0,W,it+R*.008,.388,.102,.006,.003),_(y,0,W,it+R*.011,.31,.014,.002,0)}if(l==="taxi"&&(_(b,0,r+.062,.02,.391,.151,.199,.037),_(m,0,r+.081,.125,.253,.059,.01)),l==="ambulance"||l==="rescue"){_(m,0,r+.019,ze-.212,1.12,.062,.24);for(let R of[-1,1])_(l==="ambulance"?v:b,.284*R,r+.092,ze-.212,.533,.102,.202,.041)}for(let[R,O]of u){let W=new Ie(bg(O),R);W.name=R===f?"body":R===y?"leds":R===ye?"rim":"",c.add(W),O.forEach(it=>it.dispose())}return c}var op=!1,Rs=0,rs=[],vh=0,Ui=0,nr=0,Oi=!1,jd=0,Fi=0,Go=0,Tl=0,zo=!1,Lg=["\u8F66\u5934","\u5DE6\u4FA7","\u8F66\u5C3E","\u53F3\u4FA7","\u8F66\u9876"],Jt,en,Is=0,kt={seen:[],jobs:0,up:[0,0,0],badges:[],earned:0};try{Object.assign(kt,JSON.parse(localStorage.bayProfile||"{}"))}catch{}en=Wa(kt.seen);!kt.jobs&&!en.slice(1).some(i=>i.body===1)&&(en[0]=Ha(0,0));var Ls={},Mh=!1,Ih=0,In=1;Ie.prototype.raycast=yg;var st=i=>document.getElementById(i),sn=st("game"),re=sn.getContext("2d"),_l=document.querySelector("nav"),js=N,We=Math.random,an=i=>Math.max(0,Math.min(1,i)),Si=navigator.maxTouchPoints>0||matchMedia("(pointer:coarse)").matches,Lh=new ka({stencil:!0,alpha:!0,antialias:!0,preserveDrawingBuffer:!0}),_n=new Zi,cn=new Mn(31,1,.1,55),yl=new Aa;yl.firstHitOnly=!0;var qo=new Image;qo.src="room.webp";var Nh=document.createElement("canvas");Nh.width=1024;Nh.height=512;var Gn=Nh.getContext("2d");function Ng(i=1){Gn.save(),Gn.globalAlpha=i;for(let[e,n,s,r]of[[120,38,240,56],[410,32,210,60],[680,38,230,56]]){let o=Gn.createRadialGradient(e+s/2,n+r/2,4,e+s/2,n+r/2,s*.62);o.addColorStop(0,"rgba(255,255,255,.95)"),o.addColorStop(.55,"rgba(225,245,255,.48)"),o.addColorStop(1,"rgba(200,235,255,0)"),Gn.fillStyle=o,Gn.fillRect(e-s*.2,n-r*.3,s*1.4,r*1.6)}let t=Gn.createLinearGradient(0,115,0,225);t.addColorStop(0,"rgba(210,242,255,0)"),t.addColorStop(.45,"rgba(235,248,255,.52)"),t.addColorStop(.55,"rgba(255,255,255,.65)"),t.addColorStop(1,"rgba(170,215,240,0)"),Gn.fillStyle=t,Gn.fillRect(0,115,1024,110),Gn.restore()}Gn.fillStyle="#243444";Gn.fillRect(0,0,1024,512);Gn.fillStyle="#5c768a";Gn.fillRect(0,0,1024,215);Ng(.92);_n.environment=new pa(Nh);_n.environment.mapping=mo;_n.environmentIntensity=1.24;_n.add(new ba(16317695,11128040,.88));for(let[i,t,e,n]of[[3.5,6.5,5.2,1.72],[-3.4,3.6,-2.8,2.08]]){let s=new wa(16777215,n);s.position.set(i,t,e),_n.add(s)}var bS=x0(Lh,qo,_n,cn),TS=I0(Lh,_n,cn),wl=_0(cn),Th=document.createElement("canvas"),_h=Th.getContext("2d"),Ho=!1,Ag=0,Eg=0,as=!1,vl=0,wh=performance.now();function Qd(){Ho=!0,as=!0,wh=performance.now()}function Dg(){let i=performance.now();i-Eg>80&&(Eg=i,Kn())}var Zn=null,nn,Xe,dl,ln,Oe,$n,pn,er,Di,Wt=0,ls=0,cs=0,zi=0,ss=0,ft=null,ii=!0,ki=[],os=0,rn=!1,Jn=0;try{os=Number(localStorage.washCash)||0}catch{}var ap=["\u901F\u6D17","\u7CBE\u6D17","\u6DF1\u6D17"],Ug=["\u6CE5\u6C99","\u6CB9\u6C61","\u866B\u6E0D"],lp=["\u4E2D\u6027\u6D17\u8F66\u6DB2","\u5F3A\u529B\u9664\u6CB9\u5242","\u866B\u6E0D\u8F6F\u5316\u5242"];var wS=["\u5E7F\u89D2\u6CE1\u6CAB\u67AA","\u6D53\u6CE1\u55B7\u58F6"];function Vi(){let i=Math.max((Jt.L*(nn<Xe?3.48:4.32)+(nn<Xe?.62:.84))/cn.aspect,8.1+(Jt.roof-1.2)*1.82+Math.max(0,pn-.32)*5.6+(Xe<520?1.35:0))/In,t=new js(0,Jt.center,0);cn.position.set(Math.sin($n)*Math.cos(pn),Math.sin(pn),Math.cos($n)*Math.cos(pn)).multiplyScalar(i).add(t),cn.lookAt(t),cn.updateMatrixWorld(),ii=!0,wh=performance.now(),Oe?.some(e=>e.wet>=.028)&&(as=!0)}function Fg(){Ls={},un(),nn=innerWidth,Xe=innerHeight,dl=Math.min(devicePixelRatio,Si?1.75:1.65,Math.sqrt((Si?145e4:16e5)/(nn*Xe))),sn.width=Th.width=nn*dl,sn.height=Th.height=Xe*dl,re.setTransform(dl,0,0,dl,0,0),Lh.setSize(sn.width,sn.height),cn.aspect=nn/Xe,cn.updateProjectionMatrix(),Vi()}window.onresize=Fg;function Wo(i,t){return yl.setFromCamera({x:i/nn*2-1,y:1-t/Xe*2},cn),yl.intersectObjects(ln.children,!1)[0]?.point}function Ds(i){if(Ze=bl=!1,Xo=0,VS(),document.body.classList.remove("caring"),Mi=Xt==="mystery",Cl(),ep="",st("beauty").textContent="\u5439\u5E72 +80",st("next").textContent=Mi?"\u4E0B\u8F86\u795E\u79D8\u8F66 \u2192":"\u4E0B\u6279\u8BA2\u5355 \u2192",rs=Lg.map(e=>({name:e,total:0,left:0,done:!1})),op=!1,Rs=vh=Ui=jd=nr=Fi=Tl=0,Oi=!1,zo=!1,Ls={},st("finish").hidden=!0,st("toast").hidden=!0,document.body.classList.remove("complete"),In=1,Zn=null,un(),wn(),Is=i,Jt=en[i],ss=Jt.level,rn=!1,$n=.84,pn=.222,Wt=zi=0,ki=[],Di=er=0,Oe=[],Jn=0,ln){_n.remove(ln);for(let e of ln.children)e.geometry.dispose(),e.material.dispose()}ln=xh(Jt),Bh(),_n.add(ln);for(let e of ln.children)Object.assign(e.material,{stencilWrite:!0,stencilRef:1,stencilZPass:Jf}),vg.call(e.geometry);Jt.shape==="gt"&&!gh()&&(Ps("\u6B63\u5728\u52A0\u8F7D\u8D85\u8DD1\u9AD8\u7CBE\u5EA6\u6A21\u578B\u2026"),fl(()=>{Jt.shape==="gt"&&Xt!=="vault"&&Ds(Is)})),Fg();let t=We()*5;for(let e of[new js(1,0,0),new js(-1,0,0),new js(0,0,1),new js(0,0,-1),new js(0,1,0)]){let n=e.y,s=e.z,r=s?1.22:3.07,o=n?1.22:Jt.roof+.3;for(let a=-r;a<r;a+=.094)for(let l=n?-o:.05;l<o;l+=.094){let c=a+We()*.09,u=l+We()*.09;yl.set(new js(s?c:n?u:0,n?0:u,s?0:c).addScaledVector(e,4),e.clone().negate());let d=yl.intersectObjects(ln.children,!1)[0];if(!d||d.face.normal.dot(e)<.37)continue;let h=d.point,f=[.46,.66,.84][ss]*(n?.47:h.y>.91?.61:1);if(!Mi&&We()>f+.18)continue;let m=n?4:e.z>0?0:e.z<0?2:e.x>0?1:3,x=Math.sin(h.z*4+h.y*6+t)+.44*Math.sin(h.x*4+t),p=h.y<.84&&(x>.46||h.z<-2.06),g=h.z>Jt.L*.46&&h.y>.54&&h.y<1.55&&h.y>.2*x,y=ss===0?0:ss===1?Jt.special===1?p?1:0:g?2:0:g?2:p?1:0,M=(Mi?1.27:Xt==="zen"?Eh:1)*(.76+.48*We())*(1+.17*ss)*(y?1.11:1),v=ss===2&&y!==0&&(x>.77&&Math.abs(h.z)>Jt.L*.57||h.z>Jt.L-.31),b=.69+.18*Math.sin(t+h.z*3+h.y*7)+.08*Math.cos(9*h.x-h.y)+.18*We(),T=Mi?1:an((.44+ss*.12+.2*We())*b*(n?.41:h.y>.94?.56:1)*(Xt==="zen"?Eh:1));Oe.push({dir:e,p:h,normal:d.face.normal.clone(),kind:y,initial:T,crust:T,react:0,hue:0,mass:M,left:M,wet:0,foam:0,soft:0,need:v?.94:.68,zone:m}),rs[m].total+=M,er+=M}}for(let e of rs)e.left=e.total;as=!1,vl=0,wl.reset(Oe),R0(Oe),Rl(0,!0),Kn(),st("brief").textContent=Jt.scenario+" \xB7 "+["\u6E05\u6C34\u51B2\u51C0",Jt.special===1?"\u9664\u6CB9\u6CE1\u6CAB\uFF0B\u51B2\u6D17":"\u866B\u6E0D\u6CE1\u6CAB\uFF0B\u51B2\u6D17","\u5206\u533A\u6D78\u6DA6\uFF0C\u518D\u51B2\u51C0"][ss],st("assist").hidden=!0,Ih=performance.now()+530}var Bg=0;function cp(){let i=0;for(let t of Oe)i+=t.wet;Xo=1-i/Oe.length}function AS(i){if(rn&&!ne&&!Oi&&Xt!=="vault"&&!Ze&&(wl.drain(i),cp()),ne||rn||Xt==="vault"||ft||!Rs||performance.now()>vl)return;let t=0;for(let e of Oe){let n=e.below;if(!n||e.foam<.28||n.foam>.94)continue;let s=Math.min(e.foam-.27,i*.088*e.foam*(1-n.foam),1-n.foam);n.foam<s*2&&(n.hue=e.hue),n.wet=an(n.wet+s),n.foam+=s,e.foam-=s,t+=s*(n.mass-e.mass)}Rs=an(Rs+t/er)}function ko(i){return i&&i.kind&&i.left>.01&&i.soft<i.need?1:0}function tp(i){Fi=ko(i),Go=i?.kind||0,st("assist").textContent="\u6362\u7528"+(Fi===0?"\u6C34\u67AA":lp[Go]),st("assist").hidden=Wt===Fi&&(Fi!==1||zi===Go)||rn}function Og(i){let t=[[.318,.165,.238,.417][ls],cs?.305:.39,0,.295,.19][Wt]*(1+.035*(kt.up[Wt>=3?2:Wt]||0)),e=ft.lastContact;ft.lastContact=i;let n=i?-i.clone().applyMatrix4(cn.matrixWorldInverse).z:cn.position.length();ft.radius=t*Xe*cn.projectionMatrix.elements[5]/(2*n),ft.meters=t;let s=i&&e?e.clone().sub(i):null,r=s?.lengthSq()||0,o=r>1e-4&&r<.36,a=new js,l=o?Math.min(1,1.65*t/Math.sqrt(r)):1;return{radius:t,fraction:l,distance(c){return!i||(a.subVectors(c.p,i),o&&a.addScaledVector(s,-an(a.dot(s)/r)),c.dir.dot(cn.position)<-.04&&a.lengthSq()>.013)?1/0:a.length()}}}function up(i){let{x:t,y:e}=ft,n=Wo(t,e);if(Wt>=3){kS(i,n);return}ft.hue=bi;let s=Xt==="zen"?np:1,r=Wt===0&&ls===1,o=Og(n),a=o.radius;ft.amount=null,ft.hit=!!n,ft.charge=Ui>0,ft.age=(ft.age||0)+i,ft.strength=s;let l=!1,c=0,u=0,d=0,h=null,f=99,m=0;for(let x of rs)x.left=0;for(let x of Oe){let p=o.distance(x);if(p<a){let y=p/a,M=i*o.fraction*(1-.95*y*y*y)*(1+.105*kt.up[Wt]),v=zi===x.kind,b=x.left;if(Wt===0){let _=x.wet,S=x.foam,P=x.crust;x.wet=an(x.wet+M*3.35),x.foam=an(x.foam-M*(r?5.4:3.35));let E=x.kind?(x.need>.9?.78:.66)*(1-an(x.soft/x.need)):0,L=[2.14,3.95,2.93,1.59][ls]*(Ui>0?1.32:1)*s,C=x.crust;x.crust=Math.max(0,x.crust-M*L*(.18+1.22*x.wet+.33*x.soft)),c+=C-x.crust,x.foam<.01&&(x.react=0),x.left=Math.min(b,Math.max(E*x.mass,b-M*L*(.24+.76*x.wet)*(.99-.36*x.crust))),l||=x.left!==b||x.wet!==_||S!==x.foam||P!==x.crust}else Wt===1&&(l||=x.foam<1||x.wet<1||x.hue!==bi||x.crust>0||v&&x.soft<1||!v&&x.react>0,x.hue=bi,x.wet=an(x.wet+M*.84),x.foam=an(x.foam+M*(cs?2.83:2.12)),v&&(x.soft=an(x.soft+M*(cs?3.45:2.69)*(.83+.17*x.wet)*x.foam)),x.react=v?an(x.soft*x.foam*(x.kind?1.38:.51)):0,x.crust=Math.max(0,x.crust-M*(v?.53:.17)*x.foam));x.crust=Math.min(x.crust,x.left/x.mass),m+=b-x.left;let T=p+(x.left>.02&&x.kind?-.16:0)+(ko(x)===Wt?-.065:0);(x.left>.006||x.foam>.05)&&T<f&&(f=T,h=x)}let g=x.left;d+=x.foam*x.mass,u+=g,rs[x.zone].left+=g}if(ft.motion*=Math.exp(-i*11),n){tp(h);let x=h,p="\u8FD9\u7247\u5DF2\u6D17\u51C0";x&&(ft.amount=Wt===1?x.soft:x.wet,p=Ug[x.kind]+" \xB7 "+(Fi===1?Wt===1&&zi===x.kind?"\u6D78\u6DA6 "+Math.round(100*an(x.soft/x.need))+"%":"\u4F7F\u7528"+lp[x.kind]:Wt===0?"\u9AD8\u538B\u51B2\u6D17\u4E2D":"\u6E05\u6C34\u51B2\u51C0")),st("hint").textContent=p,Jn=performance.now()+1600}if(Td(Wt,t/nn,ft.motion,!!n,r,m>0),l&&Qd(),Wt===1&&n&&(vl=performance.now()+6200),rn){n&&Cg(i,t,e,0,0,s,r);return}Rs=d/er,op=u/er<=.036,Di=Math.max(Di,an((1-u/er)/.964)),Di>=1&&(!n||d/er>.033||Wt!==0)&&(Di=.9999,Fi=0,st("hint").textContent="\u6700\u540E\u4E00\u6B65 \xB7 \u51B2\u51C0\u5269\u4F59\u6CE1\u6CAB",Jn=performance.now()+1900,Wt!==0&&tp(null)),Rl(i),Mi&&Di>=.45&&(Mi=!1,Ps("\u63ED\u6653 \xB7 "+Jt.name+"  \xB7 \u4EA4\u8F66\u52A0 \xA5120"),Ar(957)),Wt===0&&(Ui=Math.max(0,Ui-i)),Wt===0&&m>1e-4&&(vh+=m/er),Xt!=="zen"&&Wt===0&&vh>=.18&&!Ui&&Di<.95&&(vh=0,Ui=4,Ps("\u5F3A\u538B\u52A0\u901F \xB7 4 \u79D2"),Ar(740,.05));for(let x of rs)!x.done&&x.total&&x.left/x.total<.034&&(x.done=!0,Xt!=="zen"&&!Mi&&(Ps(x.name+"\u6D17\u51C0  \u2713"),Ar(560+rs.filter(p=>p.done).length*94,.059)));if(Xt!=="zen"&&Di>=1&&!rn&&n){RS();return}Dg(),n&&Cg(i,t,e,m,c,s,r)}function Cg(i,t,e,n,s,r,o){if(Wt===0&&s>.15)for(let u=0;u<Math.min(12,s*1.4);u++){let d=We()*6.28,h=We()*186;ki.push({x:t+Math.cos(d)*ft.radius*.57,y:e+Math.sin(d)*ft.radius*.54,vx:Math.cos(d)*h,vy:-68+Math.sin(d)*h,life:.22+We()*.31,r:1+We()*3,mud:!0,chip:!0})}let a=Wt===0?r*(o?1.34:1)*(Ui?1.3:1):.54,l=Si?30:48,c=Si?Wt?140:420:Wt?200:680;for(let u=0;u<Math.min(l,i*c);u++){let d=We()*Math.PI*2,h=(60+We()*325)*a,f=We()*ft.radius*.37;ki.push({x:t+Math.cos(d)*f,y:e+Math.sin(d)*f,vx:Math.cos(d)*h,vy:Math.sin(d)*h*.68-114,life:.1+We()*.35,r:We()*(Wt?3.4:1.4)+.42,b:Wt,hue:bi,mud:n>.001&&We()<.19})}}function ES(){for(let[i,t]of rs.entries()){let e=st("zones").children[i],n=t.done||rn?100:Math.round(100*an(1-t.left/(t.total||1)));e.dataset.progress!==String(n)&&(e.dataset.progress=n,e.classList.toggle("done",n===100),e.style.setProperty("--p",n+"%"),e.title=t.name+" "+n+"%",e.setAttribute("aria-label",t.name+" "+n+"%"))}}function Ns(){try{localStorage.washCash=os,localStorage.bayProfile=JSON.stringify(kt)}catch{}}var Rg;function Ps(i){let t=st("toast");t.hidden=!1,t.textContent=i,clearTimeout(Rg),Rg=setTimeout(()=>t.hidden=!0,1500)}function CS(i){let t=(i-Bg)*.001;if(pn>.72||Oi||ne||Xt==="vault")return;let e=n=>{let s=n.clone().project(cn);return[nn*(1+s.x)/2,Xe*(1-s.y)/2]};re.save();for(let n=0;n<Oe.length;n+=3){let s=Oe[n],r=s.p;if(s.wet<.45||r.y<.105||r.y>.38||s.below||s.dir.dot(cn.position)<1.9||s.zone===4)continue;let o=1.54+n%13*.233,a=(t+n*.173%o)%o,l=Math.sqrt(2*r.y/9.81);if(a>l+.38)continue;let c=r.clone().addScaledVector(s.dir,.039);c.y=Math.max(.005,r.y-4.905*a*a);let[u,d]=e(c),h=Xe*1.8/c.distanceTo(cn.position),f=an((s.wet-.4)*(1.05+.5*Math.exp(-t/10)));if(a<l)re.fillStyle="rgba(211,242,255,"+f+")",re.beginPath(),re.ellipse(u,d,Math.max(.57,h*.005),Math.max(1,h*(.01+.109*a)),0,0,7),re.fill();else{let m=(a-l)/.38,x=h*(.015+.116*m);re.lineWidth=.89,re.strokeStyle="rgba(188,233,252,"+f*.79*(1-m)+")",re.beginPath(),re.ellipse(u,d,x,x*(.088+.91*Math.sin(pn)),0,0,7),re.stroke()}}re.restore()}function RS(){rn=!0,Jn=Ui=0,Zn=null,ii=!0,ft?.latched&&un(),Bg=performance.now(),as=!0,Tl=0,zo=!kt.seen.includes(Jt.id),zo&&kt.seen.push(Jt.id),kt.jobs++,nr=Jt.price+(Xt==="mystery"?120:0)+(zo?40:0)+(kt.jobs%3===0?100:0),kt.earned+=nr,os+=nr;for(let t of rs)t.done=!0;Ns(),[523,659,784,1047].forEach((t,e)=>setTimeout(()=>Ar(t),105*e)),st("toast").hidden=!0,st("assist").hidden=!0;for(let t of Oe)t.left=t.crust=t.foam=t.react=0;Rs=0,cp(),Rl(0,!0),st("award").textContent="\u6D17\u51C0\u4EA4\u8F66  + \xA5"+nr;let i=zo&&[12,24,36,48].includes(kt.seen.length);st("summary").textContent=(Xt==="mystery"?Jt.name+" \u795E\u79D8\u5956\u52B1 +120 \xB7 ":"")+(i?"\u664B\u5347"+["","\u719F\u7EC3\u6280\u5E08","\u7CBE\u6D17\u8FBE\u4EBA","\u91D1\u724C\u5E97\u957F","\u6536\u85CF\u5927\u5E08"][kt.seen.length/12]+" \xB7 ":"")+(zo?"\u65B0\u8F66\u5165\u518C +40  \xB7  ":"")+(kt.jobs%3===0?"\u4E09\u5355\u5956\u52B1 +100  \xB7  ":"")+"\u6536\u85CF "+kt.seen.length+"/48",st("finish").hidden=!1,document.body.classList.add("complete"),Kn()}function Al(i){(i||!ft?.age)&&ft&&!ft.turn&&up(i||.016);let t=performance.now();if(ii||Ho&&(!i||t-Ag>=Qg)){let e=bS(Jt,sn.width,sn.height,ln,Tn,Uh),n=Xt==="vault"?[]:ne?ne.copy:Oe;P0(n,!ne&&(rn||Xt==="vault"),Oi),TS(ss,t,Jt.scenario,Xt==="vault"?!1:ne?ne.secret:Oi?Xt==="mystery":Mi),e&&e.width?_h.drawImage(e,0,0):(_h.fillStyle="#081624",_h.fillRect(0,0,sn.width,sn.height)),_h.drawImage(Lh.domElement,0,0),Ag=t,ii=Ho=!1,e&&e.width&&rr(!0)}if(re.clearRect(0,0,nn,Xe),re.drawImage(Th,0,0,nn,Xe),rn&&as&&CS(t),as&&!Oi&&!ne&&Xt!=="vault"&&(as=wl.paint(re,i,nn,Xe)),Zn&&(!rn||Ze)&&Xt!=="vault"){let e=Zn.p.clone().project(cn);re.beginPath(),re.arc(nn*(1+e.x)/2,Xe*(1-e.y)/2,19+3*Math.sin(performance.now()*.006),0,7),re.lineWidth=4,re.strokeStyle="#002338",re.stroke(),re.lineWidth=2,re.strokeStyle="#69faff",re.stroke()}if((!rn||Ze||ft&&!ft.turn)&&Xt!=="vault"&&T0(re,nn,Xe,Wt,ft,Ls,ls,cs),ki=ki.filter(e=>(e.x+=e.vx*i,e.vy+=930*i,e.y+=e.vy*i,e.life-=i,re.fillStyle=e.mud?e.chip?"#56351d":"#785337":e.b?qa[e.hue||0]:"#e2f7ff",re.globalAlpha=an(e.life*3),re.beginPath(),re.ellipse(e.x,e.y,e.r,e.b?e.r:e.r+Math.hypot(e.vx,e.vy)*.009,Math.atan2(-e.vx,e.vy),0,7),re.fill(),e.life>0)),re.globalAlpha=1,ft?.latched){let{x:e,y:n,hit:s}=ft;re.save(),re.translate(e,n),re.beginPath(),re.arc(0,0,13,0,Math.PI*2);for(let r=0;r<4;r++)re.moveTo(0,9),re.lineTo(0,19),re.rotate(Math.PI/2);re.lineWidth=4,re.strokeStyle="#001321cb",re.stroke(),re.lineWidth=2,re.strokeStyle=s?"#83ffff":"#ffbd62",re.stroke(),re.restore()}}var Bi=new Map,Qs=st("trigger"),Pr=0,fi=null;document.body.classList.toggle("touch",Si);var PS=["\u55B7\u6C34","\u55B7\u6CE1\u6CAB","","\u5439\u5E72","\u64E6\u62ED"];function Ml(){let i=!!ft?.latched,t=!Si||Wt===2||Xt==="vault"||rn&&!Ze;if(Qs.hidden!==t&&(Qs.hidden=t),t)return;let e=i?"\u505C\u6B62":PS[Wt];Qs.getAttribute("aria-pressed")!==String(i)&&Qs.setAttribute("aria-pressed",String(i)),Qs.lastChild.textContent!==e&&(Qs.lastChild.textContent=e)}function un(){Bi.clear(),Pr=0,fi=null,ii=!0,ft?.latched&&(Jn=1),ft=null,Ja(!1),Ml()}function IS(){let{x:i,y:t}=Ls;if(Zn){let e=Zn.p.clone().project(cn);i=nn*(1+e.x)/2,t=Xe*(1-e.y)/2}if(!Number.isFinite(i)||!Wo(i,t)){i=nn/2,t=Xe/2;for(let e of[0,.05,-.05,.1,-.1])if(Wo(i,Xe*(.5+e))){t=Xe*(.5+e);break}}Zn=null,Ls={x:i,y:t},Jn=0,ft={latched:!0,x:i,y:t,turn:!1,motion:0,age:0},Ja(!0,Wt,Wt?cs:ls),Ml()}Qs.onclick=()=>{Qs.hidden||ne||(wn(),ft||Pr?un():IS(),Kn())};for(let i of["selectstart","contextmenu","dragstart"])document.addEventListener(i,t=>{t.target.closest?.("a,input,textarea")||t.preventDefault()},!0);for(let i of["touchstart","touchmove"])sn.addEventListener(i,t=>{t.cancelable&&t.preventDefault()},{passive:!1});sn.onpointerdown=i=>{if(ne)return;if(!ft&&Hn.style.display==="block"){wn();return}let t=i.clientX,e=i.clientY,n=i.pointerId;if(i.pointerType==="touch"){if(i.preventDefault(),Si||(Si=!0,document.body.classList.add("touch"),Ml()),Bi.set(n,[t,e]),Bi.size===2){sn.setPointerCapture(n);let[s,r]=Bi.values();Pr=Math.hypot(s[0]-r[0],s[1]-r[1])||1,Ja(!1),ft=null,fi=null,Jn=0,Ml(),Kn();return}if(Bi.size>2)return}if(ft?.latched){sn.setPointerCapture(n),fi={id:n,x:t,y:e,distance:0,time:i.timeStamp};return}ft||(Zn=null,wn(),sn.setPointerCapture(n),ft={id:n,x:t,y:e,turn:Xt==="vault"||rn&&!Ze||Wt===2||!Wo(t,e)||i.button===2,motion:0},ft.turn||(Ls={x:t,y:e},Ja(!0,Wt,Wt?cs:ls),ft.age=0,i.pointerType==="touch"&&navigator.vibrate&&Wt===0&&navigator.vibrate(12)))};sn.onwheel=i=>{ne||(i.preventDefault(),In=Math.max(.85,Math.min(1.65,In*Math.exp(-i.deltaY*.001))),Vi())};sn.onpointermove=i=>{if(Bi.has(i.pointerId)&&Bi.set(i.pointerId,[i.clientX,i.clientY]),Pr&&Bi.has(i.pointerId)){let[n,s]=Bi.values(),r=Math.hypot(n[0]-s[0],n[1]-s[1])||1;In=Math.max(.85,Math.min(1.65,In*r/Pr)),Pr=r,Vi();return}if(ft?.latched){if(fi?.id!==i.pointerId)return;let n=i.clientX-fi.x,s=i.clientY-fi.y;fi.x=i.clientX,fi.y=i.clientY,fi.distance+=Math.hypot(n,s);let r=Math.max(10,Math.min(nn-10,ft.x+n)),o=Math.max(10,Math.min(Xe-10,ft.y+s));ft.dx=r-ft.x,ft.motion+=Math.hypot(r-ft.x,o-ft.y),ft.x=r,ft.y=o,Ls={x:r,y:o};return}if(Ls={x:i.clientX,y:i.clientY},Ih=performance.now()+50,ft?.id!==i.pointerId)return;let t=i.clientX-ft.x,e=i.clientY-ft.y;ft.turn&&($n-=t*5/nn,pn=Math.max(.055,Math.min(1.38,pn+e*4/Xe)),Vi()),ft.dx=t,ft.motion+=Math.hypot(t,e),ft.x=i.clientX,ft.y=i.clientY};sn.onlostpointercapture=sn.onpointerup=sn.onpointercancel=i=>{let t=i.type==="pointerup";if(fi?.id===i.pointerId){if(!t){un();return}let e=i.clientX,n=i.clientY;fi.distance<6&&i.timeStamp-fi.time<270&&Wo(e,n)&&(ft.x=e,ft.y=n,ft.lastContact=null,ft.motion=0,Ls={x:e,y:n}),Bi.delete(i.pointerId),fi=null;return}ft?.id===i.pointerId&&!ft.turn&&ft.age===0&&t&&up(.048),(ft?.id===i.pointerId||Pr&&Bi.has(i.pointerId))&&un()};window.onblur=()=>{Oi=!1,un()};var LS=['<path d="M2 10h11v4H2z" fill="#63e6ff"/><path d="M13 7h12l3 4-4 2v11h-5l-2-11h-4z" fill="#e6f7ff"/><path d="M14 14v5h4" stroke="#1b3a4b"/>','<path d="M8 14h10v13H8z" fill="#ffe694"/><path d="M4 6h23v4H4z" fill="#70ebff"/><path d="M8 10v4l-3 3v10h13V17l-3-3v-4M22 10l3 10h4l-3-10M9 3v3" stroke="#d9f4ff"/>','<rect x="5" y="9" width="22" height="14" rx="4" fill="#a8d8ff" fill-opacity=".35"/><circle cx="16" cy="16" r="4" fill="#66ebff"/><path d="M5 9h5l2-3h8l2 3h5a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V11a2 2 0 0 1 2-2z"/>','<path d="M3 10h20l5 5H13l-1 10H7l1-10H3z" fill="#70dcff"/><path d="M2 19l-1 3m4-3-1 5" stroke="#bfefff"/>','<path d="M6 6h17l4 16H10z" fill="#5cf2c6"/><path d="M6 6 3 23l7 3h17" stroke="#c8fff0"/>'];_l.innerHTML=["\u6C34\u67AA","\u6CE1\u6CAB","\u89C6\u89D2","\u98CE\u5E72","\u64E6\u62ED"].map((i,t)=>'<button><svg viewBox="0 0 32 32">'+LS[t]+"</svg><span>"+i+"</span></button>").join("");function Ir(i){ne||Xt==="vault"||_l.children[i]?.hidden||(st("assist").hidden=!0,un(),wn(),Wt=i,Jn=0,Ih=performance.now()+350,Kn())}Array.from(_l.children).forEach((i,t)=>i.onclick=()=>Ir(t));var Sl=st("fleet"),Ah=st("orderModal");function zg(){un(),wn(),El(),fp(),Ah.classList.add("open")}function Lr(){Ah.classList.remove("open")}st("closeOrders").onclick=Lr;Ah.onclick=i=>{i.target===Ah&&Lr()};st("modalMode").onclick=()=>{Lr(),st("mode").click()};st("modalVault").onclick=()=>{Lr(),st("vault").click()};function El(){Sl.innerHTML=en.map(({name:i,price:t,scenario:e},n)=>'<button class="lv-'+n+'"><img alt="" style="visibility:hidden"><span class="info"><span class="tier">'+ap[n]+'</span><span class="carName">'+i+'</span><span class="scen">'+e+" \xB7 "+["\u6E05\u6C34\u51B2\u51C0","\u9664\u6CB9/\u866B\u6E0D","\u5206\u533A\u6DF1\u6D17"][n]+'</span></span><span class="cta"><span class="price">+\xA5'+t+'</span><span class="go">'+(n===Is?"\u6E05\u6D17\u4E2D":"\u5F00\u59CB")+"</span></span></button>").join(""),Array.from(Sl.children).forEach((i,t)=>i.onclick=()=>NS(t))}function Dh(i){Xt!=="zen"&&!rn&&(Di>0||Oe.some(t=>t.foam>0))?(Gi("\u79BB\u5F00\u4F1A\u91CD\u7F6E\u8FD9\u8F86\u8F66\u7684\u6E05\u6D17\u8FDB\u5EA6"),dn("\u7EE7\u7EED\u6E05\u6D17",!0,wn),dn("\u786E\u8BA4\u79BB\u5F00",!1,i)):i()}function NS(i){Lr(),!(Is===i&&!rn)&&Dh(()=>Ds(i))}function kg(){if(Xt==="mystery")return Lr(),qg();Dh(()=>{let i=Jt.id;en=Wa(kt.seen,i),El(),Ds(0),setTimeout(zh,40)})}st("shuffle").onclick=kg;st("next").onclick=kg;st("before").onpointerdown=i=>{i.currentTarget.setPointerCapture(i.pointerId),Oi=!0,ii=!0};st("before").onlostpointercapture=st("before").onpointercancel=st("before").onpointerup=()=>{Oi=!1,ii=!0};st("zones").innerHTML=Lg.map(i=>'<button aria-label="'+i+'" title="'+i+'"></button>').join("");var pl=0;function Vg(i){pl=i%5,un(),Zn=null,In=1,$n=pl*Math.PI/2,pn=pl===4?1.38:.161,Vi(),Array.from(st("zones").children).forEach((t,e)=>t.classList.toggle("viewing",e===pl))}Array.from(st("zones").children).forEach((i,t)=>i.onclick=()=>Vg(t));st("camNext").onclick=()=>Vg(pl+1);st("assist").onclick=()=>{zi=Go,Ir(Fi),st("assist").hidden=!0};function Gg(){st("auto").classList.toggle("active",!!kt.helper),st("auto").lastElementChild.textContent=kt.helper?"\u5DF2\u5F00\u542F":"\u81EA\u52A8"}st("auto").onclick=()=>{kt.helper=!kt.helper,Gg(),Ns(),Ps(kt.helper?"\u70B9\u300C\u627E\u6C61\u6E0D\u300D\u81EA\u52A8\u5339\u914D\u5DE5\u5177":"\u5DF2\u5207\u56DE\u624B\u52A8\u9009\u62E9")};Gg();function Hg(){Gi("\u6D17\u8F66\u624B\u518C  \xB7  "+kt.seen.length+" / 48");let i=["\u65B0\u624B\u5B66\u5F92","\u719F\u7EC3\u6280\u5E08","\u7CBE\u6D17\u8FBE\u4EBA","\u91D1\u724C\u5E97\u957F","\u6536\u85CF\u5927\u5E08"][Math.min(4,Math.floor(kt.seen.length/12))];Hn.insertAdjacentHTML("beforeend","<p>"+i+"\u3000\u4EA4\u8F66 "+kt.jobs+" \u8F86\u3000\u4F59\u989D \xA5"+os+"</p><p>\u65B0\u8F66\u578B\u5956\u52B1 \xA540\uFF0C\u6BCF\u4EA4\u4ED8\u4E09\u5355\u518D\u5956 \xA5100\u3002</p>"),["\u6C34\u6CF5\u589E\u538B","\u6CE1\u6CAB\u52A0\u6D53","\u5E72\u71E5\u63D0\u901F"].forEach((t,e)=>{let n=kt.up[e],s=[200,480,900][n];dn(t+"\u3000Lv."+n+(s?"\u3000\u5347\u7EA7 \xA5"+s:"\u3000\u5DF2\u6EE1\u7EA7"),!1,()=>{if(s){if(os<s){Ps("\u8FD8\u5DEE \xA5"+(s-os));return}os-=s,kt.up[e]++,Ns(),Kn(),Hg(),Ar(880)}})}),Hn.insertAdjacentHTML("beforeend",'<p>\u6BCF\u7EA7\u6269\u5927 3.5% \u8303\u56F4\uFF0C\u63D0\u5347 10.5% \u6548\u7387</p><p>\u70B9\u8F66\u578B\u81EA\u9009\u96BE\u5EA6 \xB7 \u6BCF\u6536\u96C6 12 \u8F86\u664B\u5347\u4E00\u7EA7</p><div id="album"></div>');for(let t of ts){let e=kt.seen.includes(t.id),n=document.createElement("button");n.textContent=(e?"\u2713 ":"")+t.name,n.classList.toggle("collected",e),n.onclick=()=>{Gi(t.name+" \xB7 \u9009\u62E9\u96BE\u5EA6"),ap.forEach((s,r)=>dn(s,!1,()=>Dh(()=>{Xt="career",en=Wa(kt.seen,t.id),en[r]=Ha(t.id,r),El(),Ds(r),setTimeout(zh,60)})))},st("album").append(n)}}st("cash").onclick=st("book").onclick=Hg;var DS=['<svg viewBox="0 0 20 20"><path d="M2 10h5l10-5v10L7 10z" fill="currentColor" fill-opacity=".28"/><path d="M2 10h5l9-5M7 10l9 5"/></svg>','<svg viewBox="0 0 20 20"><path d="M2 10h16M14 7l4 3-4 3"/></svg>','<svg viewBox="0 0 20 20"><path d="M3 10c4-4 6 4 10 0s4-2 5 0"/><circle cx="10" cy="10" r="6" stroke-dasharray="3 3"/></svg>','<svg viewBox="0 0 20 20"><path d="M2 10h4L17 3v14L6 10z" fill="currentColor" fill-opacity=".24"/><path d="M2 10h4l11-7M6 10l11 7"/></svg>'],US=['<svg viewBox="0 0 20 20"><path d="M3 10h4l10-5v10L7 10z" fill="currentColor" fill-opacity=".25"/><circle cx="15" cy="8" r="1.4" fill="currentColor"/><circle cx="16" cy="12" r="1.2" fill="currentColor"/></svg>','<svg viewBox="0 0 20 20"><circle cx="7" cy="11" r="4" fill="currentColor" fill-opacity=".28"/><circle cx="13" cy="8" r="3" fill="currentColor" fill-opacity=".28"/><circle cx="13" cy="14" r="2.2" fill="currentColor" fill-opacity=".28"/></svg>'],FS=['<svg viewBox="0 0 20 20"><path d="M10 3c3.5 4.2 5 7 5 9.5a5 5 0 1 1-10 0C5 10 6.5 7.2 10 3Z" fill="#5ce8ff" fill-opacity=".35"/></svg>','<svg viewBox="0 0 20 20"><path d="M4 13h10l3-3v5H4z" fill="#c285ff" fill-opacity=".35"/><circle cx="15" cy="7" r="2" fill="#e2bdff"/></svg>','<svg viewBox="0 0 20 20"><ellipse cx="10" cy="11" rx="4" ry="5" fill="#ffb84d" fill-opacity=".35"/><path d="M6 9 3 7M14 9l3-2M6 13l-3 2M14 13l3 2M8 6 7 3M12 6l1-3"/></svg>'],$d=st("opts"),ep="";function BS(){let i=[Wt,zi,ls,cs,bi,Ze,Xt].join();if(i===ep)return;ep=i,$d.innerHTML="";function t(e,n,s,r="",o=""){let a=document.createElement("button");a.innerHTML=e,r&&(a.className=r),o&&(a.title=o),n&&a.classList.add("active"),a.onclick=()=>{un(),s(),Zn=null,Jn=0,Kn(),ii=!0},$d.append(a)}Wt===0&&["25\xB0 \u6247\u5F62","0\xB0 \u805A\u675F","\u65CB\u8F6C","40\xB0 \u5BBD\u5E45"].forEach((e,n)=>t(DS[n]+"<span>"+e.split(" ")[0]+"</span>",n===ls,()=>ls=n,"chip",e)),Wt===1&&(wS.forEach((e,n)=>t(US[n],cs===n,()=>cs=n,"iconChip",e)),["\u4E2D\u6027 \xB7 \u6CE5\u6C99","\u9664\u6CB9 \xB7 \u6CB9\u6C61","\u8F6F\u5316 \xB7 \u866B\u6E0D"].forEach((e,n)=>t(FS[n]+"<span>"+e.slice(0,2)+"</span>",zi===n,()=>zi=n,"chip",e)),t("",!1,Zg,"swatchDot",Rh[bi]+"\u6CE1\u6CAB"),$d.lastChild.style.background=qa[bi]),Ze&&t("\u8FD4\u56DE\u4EA4\u8F66",!1,()=>jg(!1))}function Kn(){if(Ml(),Xt==="vault")return;ES(),Array.from(_l.children).forEach((n,s)=>n.hidden=s>2?!Ze&&Xt!=="zen":Ze&&s<2),st("locate").lastElementChild.textContent=Ze?"\u627E\u5F85\u5E72":"\u5B9A\u4F4D",st("book").textContent=kt.seen.length+"/48",st("stage").textContent=Ui>0&&Wt===0?"\u5F3A\u538B\u52A0\u901F "+Math.ceil(Ui)+"s":Mi?"\u795E\u79D8\u8F66\u8F86":Jt.name,st("briefTag").textContent=Ze?"\u5E72\u71E5 88%":Jt.scenario;let i=Math.floor(Ze?an(Xo)*100:Di*100);st("percent").textContent=i+"%",st("bar").style.width=i+"%";let t=st("stars")?.children;t&&(t[0].classList.toggle("lit",i>=33),t[1].classList.toggle("lit",i>=66),t[2].classList.toggle("lit",i>=100)),BS(),Array.from(Sl.children).forEach((n,s)=>n.classList.toggle("active",s===Is));let e=st("orders");e&&(e.lastChild.textContent="\u8BA2\u5355 "+(Is+1)+"/3",tr.has(Jt.id)&&(e.firstChild.src=tr.get(Jt.id),e.firstChild.style.visibility="visible")),st("cash").textContent="\xA5 "+os,Array.from(_l.children).forEach((n,s)=>n.classList.toggle("active",s===Wt)),rn&&!Ze&&(st("stage").textContent="\u5DF2\u6D17\u51C0"),Ze&&(st("stage").textContent="\u5E72\u71E5\u5EA6"),st("tip").hidden=!(performance.now()<Jn)}var Hn=st("menu");function wn(){Hn.style.display="none"}function Gi(i){un(),Lr(),Hn.style.display="block",Hn.scrollTop=0,Hn.innerHTML="<strong>"+i+'</strong><button class="close">\xD7</button>',Hn.lastChild.onclick=wn}function dn(i,t,e){let n=document.createElement("button");n.textContent=i,n.className=t?"active":"",n.onclick=e,Hn.append(n)}function OS(){zg()}st("orders").onclick=zg;st("restart").onclick=()=>Xt==="vault"?Jg():Ds(Is);st("locate").onclick=()=>{if(wn(),un(),In=1,rn&&!Ze)return OS();let i,t=op&&Rs>.002,e=r=>{if(Ze)return r.wet;let o=t?r.foam:r.left/r.mass;if(o<.01)return 0;let a=t?0:ko(r),l=Wt===a&&(a!==1||zi===r.kind);return o+(l?1.18:0)+(r.zone===jd?.22:0)},n=Oe.map(r=>({s:r,w:e(r)})).filter(r=>r.w>0).sort((r,o)=>o.w-r.w),s=n.slice(0,120);for(let r of s){let o=0;for(let a of n)a.s.zone!==r.s.zone||ko(r.s)!==ko(a.s)||ko(r.s)===1&&a.s.kind!==r.s.kind||r.s.p.distanceToSquared(a.s.p)<.074&&o++;r.w+=Math.min(.65,o*.009)}s.sort((r,o)=>o.w-r.w);t:for(let{s:r}of s){let{p:o,dir:a}=r,l=a.y?Math.atan2(o.x,o.z):Math.atan2(a.x,a.z);for(let c of[0,.38,-.38,.84,-.84,1.57,-1.57]){$n=l+c,pn=a.y?1.28:.13,Vi();let u=o.clone().project(cn),d=nn*(1+u.x)/2,h=Xe*(1-u.y)/2;if([0,3,-3].every(f=>(Wo(d+f,h)?.distanceTo(o)??10)<.098)){i=r;break t}}}if(Zn=i||null,!i){st("hint").textContent="\u8C03\u6574\u89C6\u89D2\uFF0C\u51B2\u51C0\u6700\u540E\u7684\u6CE1\u6CAB",Jn=performance.now()+2400,st("tip").hidden=!1;return}if(Ze){Ir(Wt===4?4:3);return}jd=i.zone,tp(t?null:i),kt.helper&&(zi=Go,Ir(Fi)),st("hint").textContent="\u6B64\u4FA7\u6709"+Ug[i.kind]+" \xB7 "+(Fi===0?"\u7528\u6C34\u67AA\u51B2\u51C0":lp[i.kind]),Jn=performance.now()+2400,st("tip").hidden=!1};function Wg(){st("audioBtn").innerHTML='<svg viewBox="0 0 24 24"><path d="M3 9H7L12 5V19L7 15H3Z '+(Mh?"M16 9L22 15M22 9L16 15":"M16 8Q20 12 16 16M19 5Q26 12 19 19")+'"/></svg>'}st("audioBtn").onclick=()=>{Mh=!Mh,Wg(),C0(Mh)};onkeydown=i=>{i.key==="Escape"&&(un(),wn()),!ne&&(/^[1-5]$/.test(i.key)&&Ir(+i.key-1),i.key==="f"&&(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.()))};window.render_game_to_text=()=>JSON.stringify({latched:!!ft?.latched,radius:ft?.meters,hit:ft?.hit,draining:as&&!Oi&&!ne&&Xt!=="vault",flow:wl.stats(),mode:Xt,site:Tn,hiddenCar:Mi,rewarded:bl,dry:Xo,caring:Ze,hue:bi,frames:ir.length,replay:!!ne,style:kt.style[Jt.id],reactions:[1,2].map(i=>Oe.filter(t=>t.kind===i&&t.react>.1).length),reacting:Oe.filter(i=>i.react>.1).length,crust:Oe.reduce((i,t)=>i+t.crust,0)/Oe.length,marker:Zn?(i=>[nn*(1+i.x)/2,Xe*(1-i.y)/2])(Zn.p.clone().project(cn)):null,car:Jt.name,vehicle:Jt.id,level:ss,price:Jt.price,recommended:Fi,agent:Go,offers:en.map(i=>i.id),collection:kt.seen.length,paid:nr,foamLeft:Rs,helper:!!kt.helper,upgrades:kt.up,areas:rs.map(i=>i.done?1:1-i.left/i.total),progress:Di,angle:$n,pitch:pn,zoom:In,gun:ls,soap:zi,foam:cs,tool:Wt,money:os,won:rn,spots:Oe.length,remaining:rn?0:Oe.filter(i=>i.left>.01).length,action:ft?.turn?"rotate":ft?"wash":"idle",coordinates:"screen px from top left, x right y down",target:ft&&[ft.x,ft.y]});window.advanceTime=(i,t=!0)=>{for(let e=0;e<i&&ft&&!ft.turn;e+=50)up(Math.min(50,i-e)/1e3);ki=ki.slice(-130),t&&Al(0)};var Xt="career",Tn=kt.site||0,bi=kt.hue||0,Eh=1,np=1,Mi=!1,Vo=kt.mix||[1,1,1,.37],Ze=!1,bl=!1,Xo=0,Ch=null;kt.style??={};var Xg=["\u5BA4\u5185\u7CBE\u6D17\u623F","\u5C71\u8C37\u843D\u65E5","\u9713\u8679\u591C\u573A","\u6D77\u8FB9\u6674\u65E5","\u6797\u95F4\u96E8\u96FE"],Rh=["\u96EA\u767D","\u51B0\u84DD","\u8584\u8377","\u6A31\u7C89","\u7D2B\u85E4","\u5F69\u8679","\u9999\u69DF"],Yo=new Image,Uh=new mn(Yo);Uh.minFilter=je;Uh.generateMipmaps=!1;Yo.onload=()=>{Uh.needsUpdate=!0,Fh(),rr()};Yo.onerror=()=>rr();Yo.src="scenery.webp";function Fh(){let i=Tn?Yo:qo;if(!i.naturalWidth)return;let t=Tn-1,e=i.width/(Tn?2:1),n=i.height/(Tn?2:1);Gn.fillStyle="#223242",Gn.fillRect(0,0,1024,512),Gn.drawImage(i,Tn?t%2*e:0,Tn?Math.floor(t/2)*n:0,e,n,0,0,1024,512),Ng(Tn?.55:.88),_n.children[1].color.set([16777215,16761227,12430847,16775644,13100287][Tn]),_n.children[2].color.set(Tn===2?16669615:14478335),_n.environmentIntensity=[1.12,.96,1.02,1.22,.88][Tn],_n.environment.needsUpdate=!0,ii=!0}$a(Tn,Vo);st("place").onclick=()=>{Gi("\u6D17\u8F66\u573A\u666F"),Xg.forEach((i,t)=>dn(i,Tn===t,()=>{kt.site=Tn=t,Fh(),$a(Tn,Vo,!0),Ns(),wn()}))};function Cl(){document.body.dataset.mode=Xt,st("mode").textContent={career:"\u804C\u4E1A",mystery:"\u795E\u79D8",zen:"ASMR",vault:"\u8F66\u5E93"}[Xt],st("vault").hidden=Xt==="vault",st("book").hidden=Xt==="mystery"||Ze}function gl(i,t,e){Dh(()=>{Xt=e,en=Wa(kt.seen,i),en[t]=Ha(i,t),El(),Ds(t),zh()})}function qg(){let i=ts.filter(n=>n.id!==Jt.id),t=i.filter(n=>!kt.seen.includes(n.id)),e=t.length?t:i;gl(e[Math.floor(We()*e.length)].id,We()<.54?1:2,"mystery")}function hp(i,t,e){Gi(i);let n=document.createElement("div");n.className="grid",Hn.append(n),t.forEach(s=>{let r=document.createElement("button");r.textContent=s.name,r.onclick=()=>e(s),n.append(r)})}function zS(){hp("\u81EA\u7531\u6E05\u6D17 \xB7 \u9009\u62E9\u8F66\u8F86",ts,i=>{Gi(i.name),ap.forEach((t,e)=>dn(t,!1,()=>gl(i.id,e,"zen")))})}st("mode").onclick=()=>{if(Xt==="vault"){$g();return}Gi("\u73A9\u6CD5"),dn("\u804C\u4E1A\u8BA2\u5355 \xB7 \u6E05\u6D17\u8D5A\u94B1\uFF0C\u5347\u7EA7\u8BBE\u5907",Xt==="career",()=>Xt==="career"?wn():gl(Jt.id,0,"career")),dn("\u795E\u79D8\u91CD\u6CE5\u8F66 \xB7 \u63ED\u6653\u8F66\u578B\uFF0C\u989D\u5916 \xA5120",Xt==="mystery",qg),dn("ASMR \u81EA\u7531\u6D17 \xB7 \u65E0\u7ED3\u7B97\uFF0C\u65E0\u8BA1\u65F6",Xt==="zen",()=>Xt==="zen"?wn():gl(Jt.id,0,"zen")),dn("\u7279\u6B8A\u8BA2\u5355 \xB7 \u51FA\u79DF / \u6551\u62A4 / \u8D27\u8FD0 / \u6551\u63F4",!1,()=>hp("\u7279\u6B8A\u8BA2\u5355 \xB7 \u6DF1\u5EA6\u6E05\u6D17",ts.slice(44),i=>gl(i.id,2,"career"))),dn("\u58F0\u97F3\u8BBE\u7F6E",!1,Yg),innerWidth<=640&&(dn("\u6D17\u8F66\u573A\u666F \xB7 "+Xg[Tn],!1,()=>st("place").click()),dn("\u79C1\u4EBA\u8F66\u5E93",!1,()=>st("vault").click())),dn("\u64CD\u4F5C\u4E0E\u7D20\u6750\u8BF4\u660E",!1,()=>{Gi("\u64CD\u4F5C\u4E0E\u7D20\u6750\u8BF4\u660E"),Hn.insertAdjacentHTML("beforeend",'<p>\u6E05\u6C34\u5265\u79BB\u6CE5\u6C99\u3002\u6CB9\u6C61\u4E0E\u866B\u6E0D\u8981\u7528\u5BF9\u5E94\u836F\u5242\u6D78\u6DA6\uFF0C\u6DF1\u6D17\u987D\u6E0D\u9700\u591A\u6D78\u6DA6\u4E00\u4F1A\u513F\uFF0C\u6700\u540E\u7528\u6E05\u6C34\u51B2\u51C0\u3002\u70B9\u51FB\u300C\u627E\u6C61\u6E0D\u300D\u5B9A\u4F4D\uFF0C\u5F00\u542F\u300C\u8F85\u52A9\u6362\u67AA\u300D\u4F1A\u4E00\u5E76\u5207\u6362\u5DE5\u5177\u3002</p><p>\u7ED3\u7B97\u540E\u53EF\u9009\u62E9\u7CBE\u62A4\u3002\u5439\u6C34\u6216\u7528\u5438\u6C34\u5DFE\u6765\u56DE\u64E6\u5E72\uFF0C\u5E72\u71E5\u5EA6\u8FBE 88% \u53EF\u5F97 \xA580\u3002</p><p>\u8F66\u8EAB\u6309\u73B0\u5B9E\u8F66\u578B\u7B80\u5316\u5EFA\u6A21\u3002\u8DD1\u8F66\u6A21\u578B\u6539\u7F16\u81EA <a href="https://threejs.org/examples/webgl_materials_car.html" target="_blank">vicent091036 \u7684 Ferrari 458 Italia</a>\uFF0C\u5DF2\u8C03\u6574\u51E0\u4F55\u4E0E\u6750\u8D28\uFF0C\u4F7F\u7528 <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank">CC BY 4.0</a> \u8BB8\u53EF\u3002</p>')}),Hn.insertAdjacentHTML("beforeend","<p>\u624B\u673A\u70B9\u300C\u8FDE\u7EED\u55B7\u300D\u540E\uFF0C\u53EF\u5728\u753B\u9762\u4EFB\u610F\u4F4D\u7F6E\u6ED1\u52A8\u63A7\u5236\u51C6\u661F\uFF0C\u8F7B\u70B9\u8F66\u8EAB\u53EF\u6362\u76EE\u6807\u3002\u70B9\u300C\u505C\u6B62\u300D\u540E\uFF0C\u62D6\u52A8\u7A7A\u767D\u5904\u73AF\u89C6\u3002\u4E5F\u53EF\u4EE5\u76F4\u63A5\u6309\u4F4F\u8F66\u8EAB\u6E05\u6D17\u3002\u53CC\u6307\u6216\u6EDA\u8F6E\u7F29\u653E\u3002\u804C\u4E1A\u4EA4\u8F66\u540E\u53EF\u7CBE\u62A4\u3001\u56DE\u653E\uFF0C\u5DF2\u6D17\u8F66\u8F86\u53EF\u5728\u79C1\u4EBA\u8F66\u5E93\u6539\u88C5\u3002</p>")};function Kd(i,t,e,n=100,s=0){let r=document.createElement("label"),o=document.createElement("input");o.type="range",o.min=s,o.max=n,o.value=Math.round(t*100);let a=document.createElement("span"),l=()=>a.textContent=i+" "+o.value+"%";o.oninput=()=>{l(),e(o.value/100)},l(),r.append(a,o),Hn.append(r)}function Yg(){Gi(Xt==="zen"?"ASMR \xB7 \u81EA\u7531\u8C03\u8282":"\u58F0\u97F3\u8BBE\u7F6E"),["\u6C34\u6D41","\u6CE1\u6CAB","\u6469\u64E6","\u73AF\u5883"].forEach((i,t)=>Kd(i,Vo[t],e=>{Vo[t]=e,kt.mix=Vo,Ns(),$a(Tn,Vo,!0)})),Xt==="zen"&&(Kd("\u6C34\u538B",np,i=>np=i,175,30),Kd("\u6CE5\u91CF",Eh,i=>Eh=i,180,50),dn("\u6309\u5F53\u524D\u6CE5\u91CF\u91CD\u65B0\u4E0A\u6CE5",!1,()=>Ds(Is)),dn("\u6CE1\u6CAB\u989C\u8272 \xB7 "+Rh[bi],!1,Zg)),dn("\u5B8C\u6210",!0,wn)}function Zg(){Gi("\u6CE1\u6CAB\u989C\u8272 \xB7 "+Rh[bi]),Rh.forEach((i,t)=>dn(i,t===bi,()=>{kt.hue=bi=t,Ns(),wn(),Kn()})),Hn.insertAdjacentHTML("beforeend","<p>\u9664\u6CB9\u5242\u9047\u6CB9\u6C61\u53D8\u7D2B\uFF0C\u8F6F\u5316\u5242\u9047\u866B\u6E0D\u53D8\u7425\u73C0\u8272\u3002\u6CE1\u6CAB\u4F1A\u5E26\u8D70\u677E\u52A8\u7684\u6CE5\u571F\u3002</p>")}st("zenPick").onclick=zS;st("zenMix").onclick=Yg;st("zenReset").onclick=()=>{let i=Wt;Ds(Is),Ir(i)};st("hideAll").onclick=()=>{un(),document.body.classList.add("blind")};st("return").onclick=()=>document.body.classList.remove("blind");function Bh(){let i=kt.style[Jt.id]||{};for(let t of ln.children){let e=t.material;t.name==="body"&&e.color.set(i.paint??Jt.color),t.name.startsWith("rim")&&i.wheel!=null&&e.color.set(i.wheel),t.name==="leds"&&i.lamp!=null&&(e.emissive.set(i.lamp),e.color.set(i.lamp))}ln.userData.version=(ln.userData.version||0)+1,ii=!0}function Jg(){$n=.84,pn=.222,In=1,Vi()}function Oh(i){un(),wn(),_n.remove(ln),Ch?ln.children.forEach(t=>{t.geometry.dispose(),t.material.dispose()}):Ch={car:ln,angle:$n,pitch:pn,zoom:In,vehicle:Jt,mode:Xt},Jt=i,ln=xh(i),Bh(),_n.add(ln),Xt="vault",Cl(),Jg(),i.shape==="gt"&&!gh()&&(Ps("\u6B63\u5728\u52A0\u8F7D\u8D85\u8DD1\u9AD8\u7CBE\u5EA6\u6A21\u578B\u2026"),fl(()=>{Xt==="vault"&&Jt.shape==="gt"&&Oh(i)})),st("garageName").textContent=(kt.seen.includes(i.id)?"\u5DF2\u6536\u85CF \xB7 ":"\u9884\u89C8 \xB7 ")+i.name+"\u3000"+kt.seen.length+"/48"}function $g(){un(),wn(),_n.remove(ln),ln.children.forEach(i=>{i.geometry.dispose(),i.material.dispose()}),{car:ln,angle:$n,pitch:pn,zoom:In,vehicle:Jt,mode:Xt}=Ch,Ch=null,_n.add(ln),Bh(),Cl(),Vi(),Kn()}st("vault").onclick=()=>Oh(ts[kt.seen.includes(Jt.id)?Jt.id:kt.seen.at(-1)??0]);st("leaveVault").onclick=$g;st("library").onclick=()=>hp("\u79C1\u4EBA\u8F66\u5E93 \xB7 \u5DF2\u6536\u85CF\u4F18\u5148",ts.map(i=>({...i,name:(kt.seen.includes(i.id)?"\u2713 ":"")+i.name})).sort((i,t)=>+kt.seen.includes(t.id)-+kt.seen.includes(i.id)),i=>Oh(ts[i.id]));st("decorate").onclick=function i(){if(!kt.seen.includes(Jt.id)){Ps("\u5728\u804C\u4E1A\u8BA2\u5355\u4E2D\u6D17\u51C0\u8FD9\u8F86\u8F66\u540E\uFF0C\u53EF\u6539\u88C5");return}Gi("\u79C1\u4EBA\u5B9A\u5236 \xB7 "+Jt.name);let t=kt.style[Jt.id]??={};for(let[e,n,s]of[["paint","\u8F66\u8EAB\u6F06\u8272",[Jt.color,1461127,29793,7229345,14031650,15968809,14541551,1184792]],["wheel","\u8F6E\u6BC2\u6D82\u88C5",[12501710,3224378,12097364,12928560,5720972]],["lamp","\u8F66\u706F\u8272\u6E29",[15269119,16759913,7126271,8454106,16749277]]]){let r=document.createElement("div");r.className="chips",Hn.insertAdjacentHTML("beforeend","<p>"+n+"</p>"),Hn.append(r),s.forEach((o,a)=>{let l=document.createElement("button");l.className="swatch"+(o===t[e]?" active":""),l.setAttribute("aria-label",n+(a+1)),l.style.background="#"+o.toString(16).padStart(6,"0"),l.onclick=()=>{t[e]=o,Bh(),Ns(),i()},r.append(l)})}dn("\u6062\u590D\u539F\u5382\u914D\u8272",!1,()=>{delete kt.style[Jt.id],Oh(Jt),Ns()}),dn("\u5B8C\u6210",!0,wn)};function Kg(i,t){if(!i)return Ps("\u4FDD\u5B58\u5931\u8D25\uFF0C\u8BF7\u5C1D\u8BD5\u622A\u56FE");let e=document.createElement("a");e.href=URL.createObjectURL(i),e.download=Jt.name+"-"+t,e.click(),setTimeout(()=>URL.revokeObjectURL(e.href),6e4)}st("snap").onclick=st("picture").onclick=()=>{Tl=0,ii=!0,Al(0),sn.toBlob(i=>Kg(i,"\u6D17\u8F66\u7167.png"))};st("beauty").onclick=()=>{un(),cp(),Ze=!0,Tl=0,Cl(),document.body.classList.remove("complete"),document.body.classList.add("caring"),st("finish").hidden=!0,Kn(),Ir(Wt===4?4:3)};function jg(i){un(),Zn=null,Ze=!1,Cl(),i&&!bl&&(bl=!0,nr+=80,os+=80,kt.earned+=80,Ns(),Ar(1047),st("award").textContent="\u7CBE\u62A4\u5B8C\u6210  + \xA5"+nr,st("beauty").textContent="\u5439\u5E72\u5B8C\u6210",Rl(0,!0)),document.body.classList.remove("caring"),document.body.classList.add("complete"),st("finish").hidden=!1,Kn()}function kS(i,t){let e=Og(t),n=e.radius;ft.age+=i,ft.hit=!!t;let s=0,r=0,o=vd(ft.x,ft.y,nn,Xe);t&&Wt===3&&wl.blow(t,n,o,i)&&Qd();for(let a of Oe){let l=e.distance(a);if(l<n){let c=i*e.fraction*(1-.91*(l/n)**3)*(1+.105*kt.up[2]);r+=a.wet,Wt===3&&(a.wet=an(a.wet-c*1.82)),Wt===4&&(a.wet=an(a.wet-c*4.4*an(ft.motion/6)))}s+=a.wet}if(t&&r>.3&&Wt===3)for(let a=0;a<Math.min(13,r*1.7);a++){let l=o+(We()-.5)*1.54,c=(2.7+We()*4)*ft.radius;ki.push({x:ft.x+(We()-.5)*ft.radius,y:ft.y+(We()-.5)*ft.radius,vx:-c*Math.cos(l),vy:-c*Math.sin(l),life:.16+We()*.22,r:.45+We()*1.1})}Xo=1-s/Oe.length,Td(Wt,ft.x/nn,ft.motion,!!t,!1,!1),ft.motion*=Math.exp(-i*12),t&&r>0&&Qd(),Rl(i),Dg(),Ze&&!bl&&Xo>=.88&&jg(!0)}var ir=[],ne=null,ip=.24,Sh=0,sr=null;function VS(){ir=[],Sh=0,ip=.24}function Rl(i,t=!1){if(Xt==="zen"||Xt==="vault"||ne||(Sh+=i,!t&&Sh<ip))return;ir.length>=128&&(ir=ir.filter((s,r)=>r%2===0),ip*=2),Sh=0;let e=new Uint8Array(Oe.length*6),n=0;for(let s of Oe)e[n++]=s.left/s.mass*255,e[n++]=s.wet*255,e[n++]=s.foam*255,e[n++]=s.crust*255,e[n++]=s.react*255,e[n++]=s.hue;ir.push({angle:$n,pitch:pn,zoom:In,frame:e,secret:Mi})}var xl=!0;st("orbit").onclick=()=>{xl=!xl,st("orbit").textContent=xl?"\u539F\u89C6\u89D2":"\u73AF\u62CD",ne.index=-1,Zo(ne.t)};function Zo(i){ne.t=an(i),st("seek").value=ne.t*1e3;let t=Math.round(ne.t*(ir.length-1));if(xl&&($n=.84+ne.t*Math.PI*2,pn=.222+.31*Math.sin(ne.t*Math.PI)**2,In=1,Vi()),ne.index===t)return;ne.index=t;let e=ir[t];xl||($n=e.angle,pn=e.pitch,In=e.zoom),ne.secret=e.secret;let n=0,s=e.frame;for(let r of ne.copy)r.left=s[n++]/255*r.mass,r.wet=s[n++]/255,r.foam=s[n++]/255,r.crust=s[n++]/255,r.react=s[n++]/255,r.hue=s[n++];Vi()}function Pl(i){ne.paused=i,ne.last=performance.now(),st("playPause").textContent=i?ne.t===1?"\u91CD\u64AD":"\u7EE7\u7EED":"\u6682\u505C"}function GS(i){ne.paused||i-ne.last<32||(Zo(ne.t+Math.max(0,i-ne.last)/1e4),ne.last=i,ne.t>=1&&(Pl(!0),sr&&(Al(0),sr.stop())))}st("film").onclick=()=>{un(),Tl=0,document.body.classList.add("playing"),ne={copy:Oe.map(i=>({...i})),angle:$n,pitch:pn,zoom:In},Zo(0),Pl(!1)};st("seek").oninput=()=>{Zo(+st("seek").value/1e3),Pl(!0)};st("playPause").onclick=()=>{ne.t===1&&Zo(0),Pl(!ne.paused)};st("exitReplay").onclick=()=>{if(sr?.state==="recording"){sr.stop();return}({angle:$n,pitch:pn,zoom:In}=ne),ne=null,document.body.classList.remove("playing"),Vi()};st("exportFilm").hidden=!(sn.captureStream&&window.MediaRecorder);st("exportFilm").onclick=()=>{if(sr)return;let i=sn.captureStream(30),t=[];try{let e=sr=new MediaRecorder(i);e.ondataavailable=n=>{n.data.size&&t.push(n.data)},e.onstop=()=>{i.getTracks().forEach(s=>s.stop());let n=new Blob(t,{type:e.mimeType});sr=null,st("orbit").disabled=st("playPause").disabled=st("seek").disabled=!1,st("exportFilm").textContent="\u5B58\u89C6\u9891",st("exitReplay").textContent="\u9000\u51FA",n.size&&Kg(n,e.mimeType.includes("mp4")?"\u56DE\u653E.mp4":"\u56DE\u653E.webm")},Zo(0),Al(0),e.start(),Pl(!1),st("orbit").disabled=st("playPause").disabled=st("seek").disabled=!0,st("exportFilm").textContent="\u5F55\u5236\u4E2D\u2026",st("exitReplay").textContent="\u505C\u6B62\u4FDD\u5B58"}catch{sr=null,i.getTracks().forEach(e=>e.stop()),st("exportFilm").textContent="\u6682\u4E0D\u652F\u6301\u5F55\u5236"}};var tr=new Map,Pg,sp=!1,Ig=!1,Ph=!1;function rr(i=!1){if(i&&(Ig=!0),Ph)return;let t=[qo.complete,Yo.complete,zu(),sp,Ig],e=Math.min(100,15+Math.round(t.filter(Boolean).length/t.length*85)),n=st("bootFill"),s=st("bootMeta");if(n&&(n.style.width=e+"%"),s&&(s.textContent=e>=100?"\u52A0\u8F7D\u5B8C\u6210\uFF0C\u51C6\u5907\u8FDB\u5165\u6D17\u8F66\u623F\u2026":"\u6B63\u5728\u52A0\u8F7D\u6D17\u8F66\u623F\u4E0E\u7CBE\u6D17\u5DE5\u5177 "+e+"%"),t.every(Boolean)){Ph=!0;let r=st("boot");r&&(r.classList.add("done"),setTimeout(()=>r.remove(),320))}}M0(()=>rr());setTimeout(()=>{if(!Ph){Ph=!0;let i=st("boot");i&&(i.classList.add("done"),setTimeout(()=>i.remove(),320))}},8e3);El();Wg();Ds(0);function zh(){clearTimeout(Pg),Pg=setTimeout(fp,20)}function fp(){for(let n=0;n<3;n++){let s=Sl.children[n]?.querySelector("img");s&&(s.onload=()=>s.style.visibility="visible",tr.has(en[n].id)&&(s.src=tr.get(en[n].id)))}if(en.every(n=>tr.has(n.id))){sp=!0,Kn(),rr();return}let i=new ka({alpha:!0,antialias:!0});i.setSize(224,126);let t=new Mn(29,224/126,.1,25);t.position.set(4.55,2.1,3.55),t.lookAt(0,.79,0);let e=new Zi;e.environment=_n.environment,_n.children.filter(n=>n.isLight).forEach(n=>e.add(n.clone()));for(let n=0;n<3;n++){if(tr.has(en[n].id))continue;if(en[n].shape==="gt"&&!gh()){fl(()=>{tr.delete(en[n].id),zh()});continue}let s=xh(en[n]);t.position.set(4.55,2.1,3.55).multiplyScalar(Math.max(1,en[n].L/2.42,en[n].roof/1.73)),t.lookAt(0,en[n].center,0),e.add(s),i.render(e,t);let r=i.domElement.toDataURL();tr.set(en[n].id,r);let o=Sl.children[n]?.querySelector("img");o&&(o.src=r),e.remove(s),s.children.forEach(a=>{a.geometry.dispose(),a.material.dispose()})}i.dispose(),i.forceContextLoss(),sp=!0,Kn(),rr()}fp();var bh=0,rp=performance.now(),ml=0,Qg=Si?44:30,yh=16.67;qo.onload=()=>{Fh(),rr()};qo.onerror=()=>rr();Fh();document.addEventListener("visibilitychange",()=>{rp=bh=ml=performance.now(),document.hidden?un():ii=!0});function tx(i){let t=Math.max(0,i-rp);rp=i,ne&&GS(i),i>Jn&&Jn&&(Jn=0,Kn()),t<100&&ft&&!ft.turn&&(yh+=.08*(t-yh),Qg=yh>28?68:yh>21?52:Si?44:30),(ft||ki.length)&&(wh=i);let e=as&&!Oi&&!ne&&Xt!=="vault";e&&!rn&&!ft&&!ki.length&&i-wh>8e3&&i>vl&&(as=!1),e&&i-bh>110&&(AS(Math.min(.2,(i-bh)*.001)),bh=i,!rn&&Rs>0&&i<vl&&(Ho=!0));let n=!!(ft||ki.length||ne||i<Ih),s=n?Si?21:0:Si?48:32;if((ii||Ho||n||e||Zn||!Ou())&&(ii||Ho||i-ml>=s)){let r=ml?Math.min(.09,(i-ml)*.001):Math.min(.09,t*.001);ml=i,Al(r)}requestAnimationFrame(tx)}requestAnimationFrame(tx);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
