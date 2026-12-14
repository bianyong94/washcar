const care=new Image();care.src='care.webp'
export const dyes=['#ecf7ff','#63d5ff','#77ef9e','#ffa6ce','#cf94ff','#b7fffb','#ffe077']
const hands=new Image()
hands.src='hands.webp'
const rand=Math.random
let sprites=[],start=0,lastTool=-1,waiters=[]
export const ready=()=>sprites.length===2
export const assetsReady=()=>ready()&&care.complete
const notify=()=>{if(assetsReady())while(waiters.length)waiters.shift()()}
export const onToolsReady=fn=>{if(assetsReady())fn();else waiters.push(fn)}
care.onload=care.onerror=notify
hands.onerror=notify
hands.onload=()=>{
 for(const [x,w] of [[0,720],[723,728]]){
 const tile=document.createElement('canvas');tile.width=w;tile.height=724
 const ctx=tile.getContext('2d');ctx.drawImage(hands,x,0,w,724,0,0,w,724)
 const img=ctx.getImageData(0,0,w,724),d=img.data
 for(let k=3;k<d.length;k+=4)d[k]=Math.max(0,Math.min(255,(d[k]-156)*2.86))
 ctx.putImageData(img,0,0);sprites.push(tile)
 }
 notify()
}
// Keep individual filaments and particles coherent across frames. Sampling
// by elapsed time keeps the jet speed constant on 60/90/120 Hz displays.
const strands=Array.from({length:168},()=>({phase:rand(),lane:rand()+rand()-1,rate:.74+rand()*.53,size:.35+.65*rand()}))
function jet(c,sx,sy,x,y,r,foam,t,focused,down){
 const len=Math.hypot(x-sx,y-sy)
 if(len<3)return
 const pattern=foam?0:focused
 const column=pattern===1||pattern===2
 let spread=Math.min(len*.35,r*(foam?.74:column?.22:pattern===3?.86:.62))
 const color=dyes[down.hue]||dyes[0]
 c.save();c.translate(sx,sy);c.rotate(Math.atan2(y-sy,x-sx))
 c.globalCompositeOperation='lighter'
 let g=c.createLinearGradient(0,0,len,0)
 g.addColorStop(0,'#d2ecffb3');g.addColorStop(.48,foam?color+'bd':'#c2e1fa86');g.addColorStop(1,'#def7ff21')
 c.strokeStyle=g
 const sweep=pattern===2?Math.sin(t*.028)*.73:0
 for(let band=0;band<4;band++){
 c.globalAlpha=.16+band*.032;c.lineWidth=(foam?3.3:1.42)+band*.43
 c.beginPath()
 for(let i=band;i<48;i+=4){
 const f=strands[i],wave=Math.sin(t*.011*f.rate+f.phase*6.28)*.057
 const v=(pattern===2?sweep+f.lane*.25:pattern===3?(i%5-2)*.385+f.lane*.1:f.lane+wave)*spread
 c.moveTo(-2,f.lane*4);c.quadraticCurveTo(len*.54,v*.32-3,len,v)
 }
 c.stroke()
 }
 if(!foam){
 const power=Math.sqrt(down.strength||1)*(column?1.15:.88)*(down.charge?1.38:1)
 c.lineCap='round'
 for(let i=0;i<6;i++){
 c.strokeStyle=down.charge?'#8ffaff':'#eefaff';c.globalAlpha=.108+i*.06
 c.lineWidth=(8-i*1.32)*power
 c.beginPath();c.moveTo(0,0);c.lineTo(len,sweep*spread+Math.sin(i+t*.012)*1.4);c.stroke()
 }
 c.globalAlpha=.75;c.lineWidth=2.2;c.strokeStyle='#e8fcff'
 c.beginPath()
 for(let j=0;j<19;j++){
 const f=strands[j],a=(f.phase+t*.004*f.rate)%1,dy=(f.lane*.57+sweep)*spread
 c.moveTo(len*a,dy*a);c.lineTo(len*(a+.036),dy*(a+.036))
 }
 c.stroke()
 }
 c.fillStyle=foam?color:'#e8f8ff'
 for(let band=0;band<4;band++){
 c.globalAlpha=.19+.12*band;c.beginPath()
 for(let i=band;i<strands.length;i+=4){
 const f=strands[i],a=(f.phase+t*(foam?.0017:.0029)*f.rate)%1
 const y=(f.lane+sweep)*spread*a*Math.sqrt(a),size=f.size*(foam?3.6:1.43)*a+.28
 const x=len*a,rx=size*(foam?1.36:3.15)
 c.moveTo(x+rx,y);c.ellipse(x,y,rx,size,0,0,6.2832)
 }
 c.fill()
 }
 c.restore()
 if(!down.hit)return
 if(!foam){
 spread=Math.max(spread,Math.min(76,r*.72))
 c.strokeStyle='#e5f7ff'
 for(let i=0;i<3;i++){
 c.globalAlpha=.15+i*.104;c.lineWidth=.67+i*.62;c.beginPath()
 for(let j=i;j<48;j+=3){
 const f=strands[j],a=f.phase*6.283,k=(.16+((f.rate+t*.004*f.size)%1))*spread
 c.moveTo(x+Math.cos(a)*k*.67,y+Math.sin(a)*k*.56)
 c.lineTo(x+Math.cos(a)*k,y+Math.sin(a)*k*.73)
 }
 c.stroke()
 }
 c.globalAlpha=1
 }
 let mist=c.createRadialGradient(x,y,1,x,y,spread*1.28+2)
 mist.addColorStop(0,foam?color+'bd':'#dcf2ff82');mist.addColorStop(.55,'#d4eaff35');mist.addColorStop(1,'#a1cdff00')
 c.fillStyle=mist;c.fillRect(x-spread*1.4,y-spread*1.4,spread*2.8,spread*2.8)
}
const blowerSize=(W,H)=>Math.min(W*(W<H?.35:.222),H*.324,290)
function airVector(x,y,W,H){
 const size=blowerSize(W,H)
 const dx=Math.max(size*.28,W-size*.89-x)
 const dy=Math.max(size*.157,H-size*.96-(W<H?H*.097:0)-y)
 return [dx,dy]
}
export function blowerAngle(x,y,W,H){
 const [dx,dy]=airVector(x,y,W,H)
 return Math.min(1.14,Math.atan2(dy,dx))
}
function blower(c,W,H,x,y,down,t,lift){
 const r=down?.radius||Math.min(W,H)*.082
 const w=blowerSize(W,H)
 if(!down){x=W-w*.97;y=H-w*.98-(W<H?H*.12:0)+lift*w*.5}
 const a=down?blowerAngle(x,y,W,H):.46
 const d=down?Math.max(w*.48,Math.hypot(...airVector(x,y,W,H))):0
 c.save();c.translate(x,y);c.rotate(a)
 if(down){
 // All airflow originates exactly at the mouth and follows the nozzle axis.
 for(let i=0;i<23;i++){
 const pos=((i*.382+t*.0022)%1),u=Math.min(1,pos+.16)
 const side=Math.sin(i*7.3+t*.002)*r*.7
 c.strokeStyle='rgba(210,240,255,'+(.055+.13*pos)+')';c.lineWidth=.45+rand()*.66
 c.beginPath();c.moveTo(d*(1-pos),side*pos);c.lineTo(d*(1-u),side*u);c.stroke()
 }}
 c.translate(d,0);c.rotate(-.36)
 // The cuff runs out of the frame from under the glove.
 c.save();c.translate(w*.716,w*.636);c.rotate(.659)
 const cuff=c.createLinearGradient(0,-w*.166,0,w*.166)
 cuff.addColorStop(0,'#0e171d');cuff.addColorStop(.18,'#394147');cuff.addColorStop(.38,'#252c33');cuff.addColorStop(.87,'#0d1116');cuff.addColorStop(1,'#080f12')
 c.fillStyle=cuff;c.beginPath();c.moveTo(0,-w*.116);c.lineTo(w*.45,-w*.167);c.lineTo(W+H,-w*.231);c.lineTo(W+H,w*.242);c.lineTo(0,w*.117);c.fill()
 c.fillStyle='#13191ff5';c.fillRect(.093*w,-.136*w,.055*w,.272*w);c.restore()
 // Nozzle centre is (55,59) in the first 724px sprite.
 c.drawImage(care,0,0,724,724,-w*55/724,-w*59/724,w,w)
 c.restore()
}
export function hand(c,W,H,tool,down,aim,gun,foam){
 if(!ready()||tool===2||down?.turn)return
 let t=performance.now(),x=down?.x??aim.x??W*.46,y=down?.y??aim.y??H*.48
 if(lastTool!==tool){lastTool=tool;start=t}
 let lift=Math.max(0,1-(t-start)/240)**2
 if(tool>=3){
 if(!care.src)care.src='care.webp'
 if(!care.naturalWidth)return
 const w=(down?.radius||Math.min(W,H)*.061)*2.12
 if(!down){x=W*.81;y=H*.704+lift*H*.2}
 if(tool===3)return blower(c,W,H,x,y,down,t,lift)
 c.save();c.translate(x,y);c.rotate(-.25+Math.sin(t*.012)*.07)
 c.drawImage(care,724,0,724,724,-w*.5,-w*.49,w,w);c.restore();return
 }
 let F=tool===1
 let size=Math.min(W*.31,H*.43,440)*(F?.95:1)
 if(W<H)size=Math.min(W*.42,H*.29)
 let sx=Math.max(x+W*.055,W-size*(.802-.25*(x/W-.5))),sy=Math.max(y+size*.22,H-size*(.743-.21*(y/H-.5)-.45*lift))+1.4*Math.sin(t*.002)
 if(W<H){sy=Math.max(y+size*.16,sy-Math.min(H*.115,100));sx=Math.max(x+40,W-size*.79)}
 if(!down&&W>H){sx=Math.min(sx,W-.52*size);sy=Math.min(sy,H-size*(.62-lift*.4))}
 if(down){
 const kick=(F?.27:down.charge?1.4:1)*(Math.exp(-down.age*12)*14+2.9+.87*Math.sin(t*.04))
 sx+=kick;sy+=kick*.7+Math.sin(t*.06)*1.3
 jet(c,sx,sy,x,y,down.radius||50,F,t,F?foam:gun,down)}
 c.save();c.translate(sx,sy)
 const a=Math.atan2(sy-y,sx-x)
 c.rotate(Math.min(.37,Math.max(-.44,(a-(F?.405:.597))*.92)))
 if(W<H){
 c.save();c.rotate(.82);const sleeve=c.createLinearGradient(0,-size*.19,0,size*.19);sleeve.addColorStop(0,'#404650');sleeve.addColorStop(.6,'#292c35');sleeve.addColorStop(1,'#121621');c.fillStyle=sleeve;c.fillRect(size*.92,-size*.19,W*2,.38*size);c.restore()
 }
 c.strokeStyle='#161a1c';c.lineWidth=size*.089;c.beginPath();c.moveTo(size*.554,size*.81);c.quadraticCurveTo(size*.57,size*.92,size*.81,size*1.68);c.stroke()
 c.drawImage(sprites[tool],-size*(F?.024:.05),-size*(F?.086:.057),size,size)
 c.restore()
}
