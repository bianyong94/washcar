// Design targets for the game meshes in metres, not factory specifications.
// name, silhouette, grille, length, width, height, wheelbase, paint, optional equipment
const models=[
['宝马 3系','sedan','bmw',4.79,1.83,1.45,2.85,0x2471c2],
['大众 朗逸','sedan','vw',4.68,1.81,1.47,2.69,0xf1efe4],
['比亚迪 秦PLUS','fast','qin',4.76,1.84,1.50,2.72,0x539aae],
['日产 轩逸','sedan','nissan',4.65,1.82,1.45,2.71,0xe7d9bd],
['丰田 卡罗拉','sedan','toyota',4.64,1.78,1.44,2.70,0xc33530],
['丰田 凯美瑞','sedan','camry',4.91,1.84,1.46,2.83,0x344054],
['本田 雅阁','fast','honda',4.98,1.86,1.45,2.83,0x414b60],
['本田 思域','fast','honda',4.67,1.80,1.42,2.74,0xe15031],
['大众 帕萨特','sedan','vw',4.95,1.84,1.46,2.87,0x222932],
['奥迪 A6L','sedan','audi',5.05,1.88,1.48,3.02,0x30343d],
['奔驰 C级','sedan','benz',4.88,1.82,1.46,2.95,0xbec8cc],
['特斯拉 Model 3','fast','tesla',4.72,1.85,1.44,2.88,0xad2231],
['比亚迪 汉EV','fast','han',4.99,1.91,1.50,2.92,0x633852],
['小米 SU7','fast','su7',5.0,1.96,1.45,3.0,0x49b9ca],
['大众 高尔夫','hatch','vw',4.30,1.79,1.47,2.64,0xe6b52e],
['本田 飞度','hatch','fit',4.11,1.70,1.53,2.53,0xfc7622],
['比亚迪 海豚','hatch','han',4.15,1.77,1.57,2.70,0x62c5b0],
['比亚迪 海鸥','hatch','seagull',3.78,1.72,1.54,2.50,0xa4cf48],
['五菱 宏光MINIEV','mini','wuling',2.92,1.50,1.63,1.94,0xa3d5c4],
['MINI Cooper','mini','mini',3.85,1.73,1.42,2.50,0x185246],
['特斯拉 Model Y','crossover','tesla',4.75,1.92,1.62,2.89,0xeceff4],
['比亚迪 宋PLUS','suv','qin',4.77,1.89,1.68,2.76,0x637d91],
['比亚迪 元PLUS','crossover','han',4.46,1.88,1.62,2.72,0x68aadd],
['丰田 RAV4荣放','suv','rav',4.60,1.86,1.68,2.69,0x8d9480],
['本田 CR-V','suv','honda',4.70,1.87,1.69,2.70,0xb7b7b0],
['大众 途观L','suv','vw',4.73,1.84,1.67,2.79,0x275071],
['哈弗 H6','suv','haval',4.66,1.89,1.73,2.74,0x92383b],
['吉利 星越L','suv','geely',4.77,1.90,1.69,2.85,0x285e65],
['理想 L9','suv','li',5.22,2,1.80,3.1,0x42464a],
['问界 M9','suv','m9',5.23,2,1.8,3.11,0x27384e],
['宝马 X5','suv','bmw',4.94,2,1.77,2.98,0x73818e],
['丰田 汉兰达','suv','toyota',4.96,1.93,1.75,2.85,0x893735],
['坦克 300','box','tank',4.76,1.93,1.93,2.75,0xff7927],
['Jeep 牧马人','box','jeep',4.88,1.89,1.84,3.01,0xaf2925],
['奔驰 G级','box','g',4.87,1.93,1.97,2.89,0x33383a],
['路虎 卫士110','box','rover',5.02,2,1.97,3.02,0x7b8879],
['长城 炮','truck','pao',5.41,1.93,1.89,3.23,0xd73524],
['福特 F-150','truck','ford',5.73,2.02,1.95,3.69,0x235a8c],
['丰田 Hilux','truck','toyota',5.33,1.86,1.82,3.09,0xe2e5e2],
['日产 纳瓦拉','truck','nissan',5.26,1.85,1.81,3.15,0xb18d5f],
['别克 GL8','mpv','buick',5.23,1.88,1.80,3.09,0x384358],
['丰田 埃尔法','mpv','alphard',5.0,1.85,1.95,3.0,0xf2f1e7],
['五菱 宏光S','mpv','wuling',4.42,1.69,1.75,2.72,0xb5ac9b],
['法拉利 458 Spider','gt','gt',4.53,1.94,1.24,2.65,0xe1211a],
['丰田 皇冠出租车','sedan','crown',4.70,1.70,1.52,2.78,0xc31e20,'taxi'],
['上汽大通 V80 救护车','van','maxus',5.7,2,2.52,3.85,0xf2f3ec,'ambulance'],
['福特 全顺厢货','van','ford',5.34,2,2.38,3.3,0xe8ac24,'cargo'],
['福特 Ranger 救援车','truck','ford',5.37,1.92,1.89,3.27,0xf3661a,'rescue']
]
export const catalog=models.map(([name,shape,grille,len,w,roof,wb,color,equipment],id)=>{
 const L=len/2,body=shape==='gt'?0:1+['sedan','fast','hatch','mini','suv','crossover','box','truck','mpv','van'].indexOf(shape)
 const delta=['hatch','suv','mini','mpv'].includes(shape)?-.034:.094
 const radius=shape==='mini'?.275:shape==='box'?.41:['suv','truck','van','crossover'].includes(shape)?.371:.331
 return {id,name,shape,grille,L,width:w/2,roof,body,kit:id%4,color,equipment,center:roof*.51,radius,axles:body?[wb/2+delta,-wb/2+delta]:[1.155,-1.495]}
})
export function order(id,level){
 const car=catalog[id]
 const scenario=[['雨后浮泥','沙滩细砂','林间尘土'],['轮拱油泥','公路虫渍','树下久停'],['越野归来','长途穿越','泥地挑战']][level][Math.floor(Math.random()*3)]
 const special=level===1?(scenario==='轮拱油泥'?1:2):0
 return {...car,level,scenario,special,price:[160,320,510][level]+Math.round((car.L*car.roof-2.7)*4)*10}
}
export function deals(seen,exclude=-1){
 const used=new Set(),list=[]
 for(let i=0;i<3;i++){
 const pool=catalog.filter(v=>v.id!==exclude&&!used.has(v.body))
 let fresh=pool.filter(v=>!seen.includes(v.id))
 const pick=fresh.length?fresh:pool,v=pick[Math.floor(Math.random()*pick.length)]
 used.add(v.body);list.push(order(v.id,i))
 }
 return list
}
