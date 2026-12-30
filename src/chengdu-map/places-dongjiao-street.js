// A sign or a planter can break without taking the building behind it.
// Only the crown is soft. The base still catches a wheel.
function planter(u,v,f){
 const [x,z]=at(u,v),first=target.i.length;
 const tint=f?0x744638:0x4d575a;
 drum(x,z,.038,.643,.376,.514,tint,0,8);
 drum(x,z,.593,.693,.566,.567,0xc3ac83,0,8);
 drum(x,z,.685,.92,.552,.466,0x3b7535,0,8);
 for(let j=0;j<7;j++){
   const [X,Y,Z]=pt(x,z,j===6?0:.347,j===6?1:.933,j*PI/3+x);
   drum(X,Z,Y-.048,Y+.109,.135,.101,j%2?0xffb857:f?0xed584e:0xf0e8cc,0,5,1,false)
 }
 if(typeof CityProps==='undefined')return diskHit(x,z,.51,0,.74);
 const [X,Z]=world(x,z);
 CityProps.tag(target,first,'pillar',X,0,Z,.99,.73,tint,CityProps.body(X,.87,Z,1.05,.389,1.05,0x599045))
}
function directions(u,v,face,l,r){
 const a=-face*half;
 const [x,z]=at(u,v),first=target.i.length;
 drum(x,z,.015,.45,.245,.211,iron,0,7);
 drum(x,z,.443,4.08,.097,.086,iron,0,7);
 drum(x,z,3.87,4.08,.123,.127,warm,light,6);
 for(const s of [-1,1]){
   const X=x+.79*s*cos(a),Z=z+.79*s*sin(a),h=2.92+s*.353;
   const F=facade(X,Z,0,0,a===0?0:1);
   F.piece(0,0,2.46,.12,h-.305,h+.299,0x294c48);
   for(const f of [-1,1]){
     const [i,j]=F.point(-.18*s,f*.08);
     sign(s<0?l:r,i,h,j,1.732,.447,cream,F.a+(f>0?0:PI));
     const [A,B]=F.point(1.068*s,f*.081),[C,D]=F.point(.831*s,f*.081);
     quad([A,h,B],[C,h-.17,D],[C,h+.17,D],null,lemon)
   }
 }
 if(typeof CityProps==='undefined')return diskHit(x,z,.177,0,4.08);
 const [X,Z]=world(x,z);
 CityProps.tag(target,first,'sign',X,0,Z,.263,4.08,iron,CityProps.body(X,2.94,Z,4.02,1.33,.17,0x294c48,-model.angle-a))
}
function exhibition(id,u,v,a,title,j){
 unit(id,u,v,0,0,(x,z)=>{
   const F=facade(x,z,0,0,a);
   F.piece(0,0,2.26,.4,.05,2.78,iron,0,true);
   F.piece(0,0,2.45,.61,.04,.236,smoke);
   for(const f of [-1,1]){
     const y=f*.241,b=F.point(0,f*.274);
     F.line(0,y,2.03,.322,2.331,j?0x883e31:0x176663);
     sign(title,b[0],2.29,b[1],1.787,.491,lemon,F.a+(f>0?0:PI));
     for(let i=0;i<7;i++){
       const h=.217+.94*abs(sin(i*1.83+j)),c=j?0xfe9638:0x70bfce;
       F.line(i*.244-.74,y+f*.043,.174,.546,h,i%2?c:cream);
       F.line(i*.244-.74,y+f*.041,.154,.603+h,.064,lemon,light)
     }
   }
 })
}
// Single-storey coffee booths and their sidewalk tables. The service side
// faces the lane. The front counter is lower than the barista's window.
function kiosk(id,u,v,face,title,color){
 unit(id,u,v,0,0,(x,z)=>{
   const F=facade(x,z,0,0,face);
   F.piece(0,-.98,6,.24,.042,3.05,0x9e5941,masonry,true);
   for(const s of [-1,1]){
     F.piece(s*2.89,0,.22,2.05,.045,3.03,color,0,true);
     for(let i=0;i<5;i++)F.piece(s*2.894,i*.356-.73,.27,.109,.238,2.98,0x8c5634)
   }
   F.piece(0,.9,5.78,.43,.042,.984,color,0,true);
   F.piece(0,.93,5.92,.65,.975,1.108,0xd3ac77);
   F.piece(0,0,6.46,3.07,3.01,3.29,color,0,true);
   F.piece(0,1.34,6.19,.24,2.47,3.32,color);
   F.piece(0,1.49,6.17,.109,2.47,2.58,warm,light);
   stencil(F,0,1.51,2.934,3.83,.49,lemon,title.length);
   for(let j=-4;j<=4;j++){
     F.piece(j*.69,1.85,.679,.82,2.384,2.52,j%2?cream:color);
     F.piece(j*.69,2.231,.68,.081,2.207,2.38,j%2?cream:color)
   }
   F.piece(1.66,.804,1.28,.44,1.11,1.69,smoke);
   F.piece(1.66,1.065,1.05,.097,1.24,1.51,iron);
   F.piece(0,-.765,5.24,.209,.873,.948,0xba8550);
   F.piece(0,-.765,5.24,.209,1.722,1.798,0xba8550);
   fine(()=>{
     for(let j=0;j<12;j++){
       const [X,Z]=F.point(-2.214+j*.391,-.62);
       drum(X,Z,.948,1.23+j%4*.101,.102,.106,j%2?0x368475:0xe1be75,0,6);
       drum(X,Z,1.799,2.149,.138,.108,j%3?clay:0x304b4a,0,6)
     }
     for(let j=0;j<7;j++){
       const [X,Z]=F.point(-2.014+j*.392,1.014);
       drum(X,Z,1.108,1.319,.08,.134,cream,0,6);
       drum(X,Z,1.32,1.34,.136,.136,0x683923,0,6)
     }
   });
   streetTables(...F.point(-2.12,4.43),face,2)
 })
}
function boulevard(){
 trees([[-211,57,8.5],[-54,52,9.6],[-35,74,8.6],[-4,53,9.7],[-76,72,9.2],[-110,72,10.1],
   [-150,75,8.1],[-19,73,8.3],[59,52,9.4,3.2],[81,74,9.3],[106,79.6,8.4,3.6]]);
 for(const u of [-334,-329,-305,-276,-153,-132,-104,-96,-41,48,72,97])planter(u,57.03,u%2);
 directions(-325,72.8,0,'西大门','成 都 舞 台');
 directions(-187,72.7,0,'3 号 仓','成 都 舞 台');
 directions(-116,56,0,'3 号 仓','红光南街');
 exhibition(64,-137,48,0,'东区超级音乐现场',1);
 exhibition(65,-102,48,0,'东区超级音乐现场',0);
 kiosk(66,-223,48,0,'小馆子',0x9e4132);
 kiosk(67,-61,48,0,'唱片行',0x38584f)
}
function foundry(){
 trees([[-132,84,10.7,2.65],[-132,101,10.1],[-118,108,8.9,3.12],
   [-132,122,10.1,2.51],[-132,138,9.6],[-118,128,9.1,3.1],
   [-133,164,9.8,3.72],[-146,172,10.7],[-149,154,9.9,3.33],[-143,145,8.9],
   [-133,170,9.7,3.28],[-143,172,8.4],[-98,110,8.3],[-91,113.4,8.9],
   [-103,121.8,8.7,3.28],[-75,121.9,8.1,2.47],[-53,113,8.2,3.71],
   [-44,107,9.5],[-16,111,9.8],[-19,109,8.6],[-6,106,8.5],[-4,145,8.3]]);
 for(const [x,z] of [[-129,178],[-135,178],[-142,178],[-120,161],[-128,161],[-118,133],
   [-129,131],[-131,114],[-113,115],[-94,122],[-89,122],[-66,112],[-52,122],[-18,122],[-12,101]])planter(x,z,x%2);
 directions(-130,174,0,'3 号 仓','光 影 街');
 directions(-111,121.7,1,'南 大 门','工业横街');
 directions(-58,113,0,'光 影 街','车站咖啡');
 exhibition(68,-138,172,0,'炉剧场',1);
 exhibition(69,-130,91,1,'工业横街',0);
 exhibition(70,-90,105,0,'炉剧场',1);
 kiosk(71,-105,104,0,'小馆子',0x316662);
 kiosk(72,-142,162,1,'车站咖啡',0x90452c)
}
function stationSide(){
 trees([[4,161.8,8.9],[28,161,9.6],[48,161.3,9.3,3.4],[61,161.8,9.8],
   [94,167,8.8,3.3],[120,164,9.2],[106,180,7.9],[87,166,8],[72,121,8.7]]);
 for(const x of [7,15,21,33,46,52,65])planter(x,161.73,x%2);
 directions(77,162.21,0,'车站咖啡','红光南街');
 exhibition(73,20,161,0,'车站咖啡',0);
 kiosk(74,28,135,2,'车站咖啡',0x24574b)
}
