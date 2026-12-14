let ambience,roomSound=0,masterLevel=[1,1,1,.35],ctx,master,pump,flow,impact,rub,whine,pan,swish,muted=false
const fade=(g,x,s=.04)=>g.gain.setTargetAtTime(x,ctx.currentTime,s)
function init(){
 ctx=new AudioContext()
 master=ctx.createGain();master.gain.value=muted?0:.67;master.connect(ctx.destination)
 pan=ctx.createStereoPanner();pan.connect(master)
 let echo=ctx.createDelay();echo.delayTime.value=.09;const room=ctx.createGain();room.gain.value=.14;pan.connect(echo).connect(room).connect(master)
 const buf=ctx.createBuffer(1,ctx.sampleRate*4,ctx.sampleRate),a=buf.getChannelData(0)
 for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1
 function voice(freq,Q,osc=false){
 let src=osc?ctx.createOscillator():ctx.createBufferSource(),f=ctx.createBiquadFilter(),g=ctx.createGain();g.gain.value=0
 if(osc){src.type='triangle';src.frequency.value=freq}else{src.buffer=buf;src.loop=true}
 f.type='bandpass';f.frequency.value=freq;f.Q.value=Q
 src.connect(f).connect(g).connect(pan);src.start(0,osc?0:Math.random()*2)
 return {src,f,g}
 }
 ambience=voice(740,.51);setAudio(roomSound,masterLevel)
 flow=voice(4000,.56);impact=voice(770,1.17);rub=voice(210,1.28);swish=voice(890,1.5);pump=voice(92,.3,true);whine=voice(310,.38,true)
}
export function sound(on,tool,focused){
 if(!on&&!ctx)return
 if(!ctx)init()
 if(on)ctx.resume()
 let water=on&&tool<2
 fade(pump.g,water?(focused?.088:.062)*masterLevel[tool]:0,.092);fade(whine.g,water?.012*masterLevel[tool]:0,.068)
 pump.src.frequency.setTargetAtTime(water?focused?123:98:45,ctx.currentTime,.08)
 whine.src.frequency.setTargetAtTime(water?tool?217:366:110,ctx.currentTime,.096)
 fade(flow.g,water?(tool?.135:focused?.32:.27)*masterLevel[tool]:0,.029)
 flow.f.frequency.setTargetAtTime(tool?1430:focused?5830:3850,ctx.currentTime,.05)
 fade(impact.g,0,.09);fade(rub.g,0);fade(swish.g,0)
 if(on&&tool>=3){
 fade(flow.g,tool===3?.26*masterLevel[0]:0)
 flow.f.frequency.setTargetAtTime(tool===3?1330:530,ctx.currentTime,.035)
 return
 }
 if(water&&masterLevel[tool]>0){
 const snap=ctx.createOscillator(),gain=ctx.createGain(),now=ctx.currentTime
 snap.frequency.setValueAtTime(177,now);snap.frequency.exponentialRampToValueAtTime(55,now+.105)
 gain.gain.setValueAtTime(tool?.029:.119,now);gain.gain.exponentialRampToValueAtTime(.0001,now+.139)
 snap.connect(gain).connect(pan);snap.start();snap.stop(now+.145)
 }
}
export function contact(tool,x,speed,hit,focus,lifting){
 if(!ctx)return
 const now=ctx.currentTime
 pan.pan.setTargetAtTime((x-.5)*1.2,now,.05)
 const s=Math.min(1,speed/30)
 fade(impact.g,tool<2&&hit?((tool?.12:.22)+(lifting?.13:0)+Math.random()*.09)*masterLevel[tool]:0)
 impact.f.frequency.setTargetAtTime((tool?440:focus?620:850)+Math.random()*190,now,.028)
 const swipe=tool===4&&hit&&s>.035?s*masterLevel[2]*.45:0
 fade(rub.g,swipe*(.165+.036*Math.sin(now*19)),.044)
 fade(swish.g,swipe*.066,.074)
 rub.f.frequency.setTargetAtTime(162+s*107+23*Math.sin(now*31),now,.079)
}
export function silence(mute){muted=mute;if(ctx)fade(master,mute?0:.67)}
export function tone(freq,volume=.093,dur=.47){
 if(!ctx)return
 let o=ctx.createOscillator(),g=ctx.createGain();o.frequency.value=freq;o.connect(g).connect(master)
 g.gain.setValueAtTime(volume,ctx.currentTime);g.gain.exponentialRampToValueAtTime(.0001,ctx.currentTime+dur);o.start();o.stop(ctx.currentTime+dur)
}

export function setAudio(id,levels,enable=false){
 roomSound=id;masterLevel=levels
 if(enable&&!ctx)init()
 if(!ctx)return
 if(enable)ctx.resume()
 const now=ctx.currentTime
 ambience.f.frequency.setTargetAtTime([120,310,160,510,1760][id],now,.25)
 ambience.g.gain.cancelScheduledValues(now)
 const amp=levels[3]*[.016,.043,.018,.082,.033][id]
 fade(ambience.g,amp,.24)
 if(id===3)for(let i=1;i<=45;i++)ambience.g.gain.setTargetAtTime(amp*(i%2?.45:1.54),now+2*i,.82)
}
