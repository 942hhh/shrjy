// Keep measured homes and all shop fronts, including secondary entrances.
// Only these six shells have neither stair cores nor active shop units.
const cleared=new Set([
 'l134.-443.0y','l136.-443.50','l137.-441.1d',
 'l138.-438.2s','l147.-440.48','l149.-441.3h'
]);
const {patch,trim,shadeTree,roofShape}=schools;
const masonry=237,rust=0xa75033,clay=0xb66447,stonework=0xb8ac98,iron=0x2d3439,
      smoke=0x535253,copper=0xae613e,warm=0xffbe70,lemon=0xf8e3b6,teal=0x57dccc;
const routes=[],plan=[];
let depot,cx=0,cz=0;
function replaced(key){return cleared.has(key)}
function at(x,z){return [x-cx,z-cz]}
function city(x,z){return [depot.x+x*depot.c-z*depot.t,depot.z+x*depot.t+z*depot.c]}
function zone(id,name,u,v,w,d,h,range=230){
 cx=u;cz=v;
 place(id,'东郊记忆 · '+name,...city(u,v),w,d,depot.angle,h,range,h>35?2380:1660);
 const s=model;
 s.infill=s.paved=true;
 s.detailReserve=(x,z,r)=>{
   const a=x-s.x,b=z-s.z;
   return abs(a*s.c+b*s.t)<=s.w+r&&abs(b*s.c-a*s.t)<=s.d+r
 };
}
function unit(id,x,z,w,d,draw,tint='#bc8069',building=false){
 const key='a'+(id>=10000?id:15800+id);
 segment(key,()=>draw(...at(x,z)));
 if(w&&d)plan.push([plots.get(key).lots[0],x,z,w,d,tint,building])
}
function destination(id,label,hint,u,v,x,z,h,frame,pitch){
 const [a,b,y,tx,ty,tz,fov]=frame;
 mark(id,'东郊记忆 · '+label,label,hint,h,...at(u,v),[...at(a,b),y,tx-cx,ty,tz-cz,fov],pitch,.027,...at(x,z))
}
function lane(name,...points){
 const row=points.map(([x,z])=>[...city(x,z),0]);
 row.name=name;row.searchable=row.slice();routes.push(row)
}
function walkLinks(){return routes}
function walks(){
 // Intersections coincide with the existing pedestrian roads and the
 // north and south street nodes. Reuse those names on the shared runs.
 lane('中央大道',[-357.02,66.27],[-334,66],[-286,66],[-261.36,65.75],[-203,65.4],[-178,65.3],
   [-125,65],[-48,64.5],[-11,64.3],[1,64.2],[32,64],[83,63.7],[113,63.6],[173,63.2],[199.69,63.07]);
 lane('北街',[-261.17,-53.15],[-203,-53.15],[-178,-53.15],[-48,-53.15],[-11,-53.15],[47,-53.15],[83,-53.15],[127.09,-53.16]);
 lane('天籁北街',[-286,66],[-286,-42],[-261.17,-53.15]);
 lane('展演大道',[-178,65.3],[-178,0],[-182.5,-19],[-182.5,-48],[-178,-53.15],[-178,-95],[-134.46,-102.61]);
 lane('舞台后街',[-48,64.5],[-48,-20],[-48,-53.15],[-48,-94],[-134.46,-102.61]);
 lane('北二门',[-48,-94],[-41,-94],[-41,-59],[-11,-59],[-11,-53.15]);
 lane('成都舞台',[-11,64.3],[-11,56],[-11,0],[34,0],[34,-20],[47,-20],[50,-24],[50,-53.15],[47,-53.15]);
 lane('红光北街',[83,63.7],[83,6],[83,-53.15]);
 lane('记忆长廊',[-203,65.4],[-203,126],[-203,188],[-284.36,198.3]);
 lane('天籁南街',[-286,66],[-286,183],[-284.36,198.3]);
 lane('光影街',[-125,65],[-125,118],[-125,165],[-125,190],[-117,190],[-16.21,193.82]);
 lane('工业横街',[-125,118],[-50,118],[-16,118],[-14,105],[1,105],[27,105],[32,118],[83,118]);
 lane('工业街',[1,64.2],[1,105],[-14,105],[-16,118],[-13,135],[1,135],[1,165],[1,188],[-16.21,193.82]);
 lane('红光南街',[83,63.7],[83,76],[83,118],[83,174],[83.93,191.83]);
 lane('火车头广场',[1,165],[37,165],[55,165],[80,165],[83,174]);
 lane('东山广场',[83,76],[113,76],[113,118],[113,161],[172,161],[173,129],[173,63.2])
}
function drawMap(g,x,z,rx,rz,alpha,shellTone){
 if(!depot||alpha<=0||abs(x-depot.x)>rx+383||abs(z-depot.z)>rz+332)return;
 g.save();g.globalAlpha*=alpha;
 g.strokeStyle='#d8b38b';g.lineWidth=4.6;
 for(const row of routes){
   g.beginPath();for(const [X,Z] of row)g.lineTo(X,Z);
   g.stroke()
 }
 g.translate(depot.x,depot.z);g.rotate(depot.angle);
 for(const [lot,u,v,w,d,col,building] of plan)if(!lot.down){
   g.fillStyle=building&&shellTone||col;g.fillRect(u-w*.5,v-d*.5,w,d)
 }
 g.restore()
}
function paving(x,z,w,d,y=.067,tint=0xaaa69c,m=paver){patch(...at(x,z),w,d,y,tint,m)}
function avenue(){
 // Place the pedestrian paving below doors and leave all four vehicle
 // approaches at street level. The narrow strips follow the old drains.
 paving(-111,41,480,268,.045,0x9a978e);
 paving(4,179,250,12,.051,0xa8a298);
 paving(-122,180,455,13,.047,0x9a978e);
 paving(-126,186,62,9,.063,0xada493);
 paving(-257,187,183,9,.053,0x918d84);
 paving(154,124,49,105,.046,0xa39d92);
 paving(107,43,39,74,.054,0xb3ada3);
 paving(-111,65,476,19,.059,0xb6ab98);
 paving(144,63.8,64,17,.058,0xb6ab98);
 paving(-111,65,476,11,.071,0x9f998f);
 for(const v of [59.2,70.8]){
   paving(-111,v,476,.36,.078,0x7e786d);
   paving(-111,v+.36,476,.29,.079,0xc3b8a0)
 }
 for(const [x,z,w,d] of [[-178,24,7,90],[-182.5,-38.5,4.5,31],[-178,-72,7,42],[-48,3,10,108],[-125,131,11,117],[-203,132,10,118],
     [1,87,7,35],[1,162,7,52],[-14.85,118.75,4.54,33],[-286,66,6,228],[83,66,9,238],[113,122,7,102]]){
   paving(x,z,w,d,.068,0xaf9e8a);
   for(const s of [-1,1])paving(x+s*w*.47,z,.23,d,.074,0xbeb4a1)
 }
 paving(-79,-53,355,8,.072,0xa3978a);
 paving(-69,118,106,6,.076,0xa79480);
 paving(57.5,118,51,6,.076,0xa79480);
 paving(6.5,105,46,5,.076,0xa79480);
 paving(-6.5,135,17,4,.076,0xa79480);
 paving(37,166,81,7,.077,0xbda88e);
 // Change of pace at the drive-in court. Keep the full 29 m drift circle.
 ring(...at(84.47,6.3),.076,28.86,29,0xc9b99a,0,48);
 ring(...at(84.47,6.3),.079,9.2,9.37,0xc9b99a,0,32)
}
function trees(row){
 for(const [u,v,h=9,lampAt=0] of row){
   const [x,z]=at(u,v);
   shadeTree(x,z,h);
   ring(x,z,.094,.43,1.09,iron,bronze,9);
   if(lampAt)lampPost(x+lampAt,z,5.42)
 }
}
function* sections(){
 if(!depot)return;
 yield* western();
 yield* northStreet();
 yield* warehouse();
 yield* boilerLane();
 yield* locomotiveSquare();
 walks()
}
