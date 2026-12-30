// Place numbers in this range are local to the retail addresses. The
// live site identifiers use a separate range to avoid riverfront sites.
for(const key of [
 'l-644.-492.4i','l-642.-494.33','l-94.-36.3x','l-91.-37.65','l-91.-35.4m',
 'l-101.-37.3l','l-98.-34.0n','l-517.-858.4t','l-5.-753.02','l208.-176.2z',
 'l209.-178.6c','l-767.-458.12','l107.-328.07','l1.-270.2h','l147.-437.51',
 'l148.-438.10','l150.-439.4y','l338.-147.2t','l-55.-458.6u','l-55.-459.0b',
 'l-54.-458.2o','l147.-431.1c'
])retired.add(key);
catalogue.push(
 [260,'温江合生汇','成都合生汇','光华大道三段 · 弧形玻璃和石材水庭',
  -20220,-15984,30.6,206,339,42,'hopson',0xf0e5d9,0xcc792e,0x395f7e,
  ['合生汇','成都珠江广场','温江珠江广场','光华大道三段1588号','Chengdu Hopson One'],
  [[0,6,113,189,5,0,54]],54],
 [261,'成都世豪广场','世豪广场','天府二街 · 玻璃圆角与伊藤双馆',
  -2934,-1092,0,233,269,44,'shine',0xf1e4c3,0xa52538,0x50737d,
  ['世豪广场成都','高新伊藤','伊藤洋华堂高新店','剑南大道中段998号','Chengdu Shine City'],
  [[47,2,77,126,5,2,34,0,58],[-62,-43,74,79,5,2,22]],34],
 [262,'建发 · 鹭洲里','鹭洲里','天府二街 · 树下外摆与林间商业街',
  -3219,-1087,0,275,260,29,'forest',0xdab791,0x477950,0x566562,
  ['建发鹭洲里','大源鹭洲里','荣华南路','Luzhouli'],
  [[0,-79,164,34,3,2,16,0,105],[111,3,36,138,3,1,16]],19],
 [263,'龙湖蜀新天街','蜀新天街','蜀新大道 · 银白条带与扇形广场',
  -16525,-27447,30,343,270,38,'park',0xd5d9db,0x696b70,0x425a71,
  ['龙湖成都蜀新天街','蜀新天街购物广场','郫都天街','Shuxin Paradise Walk'],
  [[62,-23,64,101,5,1,43],[-56,-23,128,45,4,2,24,-20]],47],
 [264,'龙湖锦宸天街','锦宸天街','大天路 · 灰色花岗石和三座玻璃橱窗',
  -147,-24112,0,325,321,39,'moon',0x8f9492,0xd6a973,0x445664,
  ['龙湖成都锦宸天街','大丰天街','大天路天街','Jinchen Paradise Walk'],
  [[-8,74,173,52,4,0,31],[58,-17,49,103,5,1,16]],43],
 [265,'华熙 LIVE · 528','华熙528','锦江区 · 艺术长廊、灯阵与露天街',
  6688,-5702,33,240,320,38,'stage',0x98694e,0xd54e39,0x324957,
  ['华熙LIVE528','华熙国际影城','华熙528艺术村','成都时代美术馆','Huaxi Live 528'],
  [[31,-8,73,55,3,2,34],[-52,-43,49,122,3,3,19],[28,81,76,45,3,0,12]],47],
 [266,'城南优品道广场','城南优品道','白衣上街 · 园林广场和中庭环形灯屏',
  -15490,-6183,0,366,311,39,'circle',0xdfcdba,0x98745d,0x506e87,
  ['双流优品道','成都城南优品道广场','白衣上街177号','Youpindao South'],
  [[2,90,267,72,4,1,32]],39],
 [267,'成都温江旭辉 Cmall','温江旭辉','万盛站 · 香槟金灯箱和镜面雕塑',
  -24560,-14707,-26,273,240,41,'lanterns',0xe8d6bc,0xd7b27a,0x546f7c,
  ['成都温江旭辉Cmall','温江旭辉中心','温江Cmall','学府路南段8号','Wenjiang Cmall'],
  [[45,33,65,136,5,1,33],[-44,-41,100,36,4,2,17]],42],
 [268,'成都光环购物公园','成都光环','东大路站 · 上三层穿过玻璃连廊',
  3420,-10442,-43.7,196,323,98,'peak',0xc3bcab,0x74614c,0x53788b,
  ['光环购物公园','成都光环购物中心','东大路333号','The Ring Chengdu'],
  [[26,-56,93,124,5,3,26],[26,80,93,82,4,3,26]],37],
 [269,'王府井购物中心 · 科华店','科华王府井','二环路南三段 · 铜色格栅和灯光门厅',
  42,-8633,0.3,192,253,35,'kehua',0xbfa78e,0xb14935,0x384350,
  ['王府井科华店','王府井购物中心科华店','科华中路2号','Wangfujing Kehua'],
  [[-3,-6,108,169,5,1,22,0,138]],30],
 [270,'成都万科天荟广场','天荟万科广场','东郊记忆路 · 红砖、钢架和斜挑屋檐',
  4757,-13965,-21,235,132,26,'brick',0xab6651,0x413f3e,0x617f89,
  ['万科天荟','天荟广场','天荟万科','Vanke Tianhui Plaza'],
  [[58,-35,33,28,3,0,16],[-12,-26,81,27,3,0,16]],20],
 [271,'成都世茂广场','世茂广场','龙泉驿 · 木格曲墙、屋顶草坡与长拱廊',
  10814,-4635,26,462,234,38,'timber',0xb8a590,0x87684b,0x5c7580,
  ['龙泉世茂广场','龙泉驿世茂','金枫路833号','天鹅西湖南路6号','Shimao Plaza Chengdu'],
  [[-59,-4,165,103,4,2,56],[90,-35,111,62,4,2,44]],59],
 [272,'成都新城市广场','新城市广场','西大街 · 绿玻璃转角和层叠外廊',
  -1732,-14654,31,205,196,47,'square',0xeae3d5,0x387f7d,0x518780,
  ['青羊新城市广场','西大街1号','八宝街新城市广场','Chengdu New City Plaza'],
  [[10,7,95,68,7,1,25]],34],
 [273,'成都九龙广场','九龙广场','青年路 · 走进服装市场看层叠橱窗',
  -271,-12858,29.7,143,120,48,'fashion',0xe3d7ba,0xa2463c,0x427987,
  ['九龙服装城','九龙服装批发市场','青年路九龙广场','Kowloon Plaza Chengdu'],
  [[-2,0,89,52,8,0,18]],23],
 [274,'龙湖滨江天街','滨江天街','杉板桥路 · 蓝色弧幕和流动灯带',
  4741,-13768,-29.4,455,144,41,'brook',0xe3dbca,0xaa8b67,0x2e4c69,
  ['龙湖成都滨江天街','杉板桥天街','杉板桥路266号','Binjiang Paradise Walk'],
  [[-20,4,174,66,4,2,25,0,74]],38]
);
// Keep the original neighbourhood buildings, uses and addresses.
// These arrivals face the pass-through and the south doorway.
function localShopping(){
 function entrance(id,name,short,hint,x,z,a,b,h,shot,aliases){
   marks.push({id:81000000+id,local:true,infill:true,cityLandmark:true,
     name,short,hint,x,z,a,b,h,shot,aliases,feet:.046,pitch:.17,yaw:atan2(x-a,b-z)})
 }
 entrance(275,'成都红唐购物中心','红唐购物中心','天府五街 · 铜红双馆之间的穿楼门廊',
   -911.2,467.16,-900.96,451.08,15,[-875,416,12,-914,468,11,64],
   ['高新万达','高新万达广场','成都高新万达广场','红唐','Hong Tang Mall']);
 entrance(276,'成都悠方购物中心','成都悠方','交子大道 · 东塔旁的沿街商铺',
   -1654.57,-4751.46,-1653.58,-4699.24,10,[-1644,-4648,20,-1654,-4752,13,65],
   ['合景悠方','悠方购物中心','交子大道300号','Ufun Chengdu'])
}

// Link spans stay attached to the two adjacent halls. Removing either
// leaves only the portion supported by the other one.
function retailLinks(h){
 if(h.id===268)return [{side:h.j?2:0,gap:8.64,decks:2}];
 if(h.id===271&&!h.j)return [{side:h.side,gap:7.2}];
 return []
}
function crystalSpan(h,f){
 const {step,j}=h,{panel,point}=f;
 // The halls end at +6 and +39, and each bears half the clear span.
 const len=16.5,w=4.71,top=4*step;
 for(let i=2;i<=4;i++){
   const y=i*step;
   panel(0,len/2,2*w+.48,len,y-.34,y,i===4?0x527283:0xd6c9b8,i===4?mirrorGlass:paver,true);
   for(const q of [-1,1]){
     panel(q*w,len/2,.38,len,y-.61,y-.38,h.accent);
     panel(q*(w+.185),len/2,.094,len,y-.38,y-.22,0xffdc9f,whiteLight)
   }
 }
 for(const q of [-1,1]){
   const u=q*w;
   panel(u,len/2,.16,len,step*2,top-.34,h.tint,mirrorGlass,true);
   for(let k=0;k<5;k++){
     const a=k*len/5,b=a+len/5;
     const rib=(v,t)=>point(u+q*.142,t,v);
     const y=step*(k%2?2:4);
     rod(rib(a,y),rib(b,6*step-y),.115,ivory);
     fine(()=>rod(rib(a,2*step),rib(a,top),.066,metal))
   }
 }
 // A sloping crystal ridge alternates clear glass and patinated metal.
 for(let k=0;k<4;k++){
   const ridge=(i,q)=>point(q*w,top+.054+(q?0:1.45+.81*sin((j?8-i:i)*1.21)),len*i/4);
   for(const q of [-1,1]){
     const a=ridge(k,q),b=ridge(k,0),c=ridge(k+1,0),d=ridge(k+1,q);
     quad(a,b,c,null,k%2?0x7799ab:0xabc5ce,mirrorGlass);
     quad(d,a,c,null,0x7c9393,bronze);
     rod(a,b,.09,ivory)
   }
 }
}
function greenRoof(h,e){
 const {H,step}=h,{at,panel,line,point}=e;
 const v=11.82,n=27,width=3.8;
 // Four consecutive flights run along the long frontage. The second
 // landing meets L3, the fourth turns back through a gap in the parapet.
 function rail(u,z,U,Z,y){
   const a=point(u,y,z),b=point(U,y,Z),A=point(u,y+1.03,z),B=point(U,y+1.03,Z);
   quad(a,b,B,A,0x77949a,mirrorGlass);
   hit((a[0]+b[0])/2,(a[2]+b[2])/2,hypot(U-u,Z-z),.15,y,y+1.12,atan2(b[2]-a[2],b[0]-a[0]));
   rod(A,B,.092,burnished)
 }
 for(let i=0;i<4;i++){
   const start=-57.5+i*31,Y=step*(i+1),L=start+22,R=L+9;
   for(let k=0;k<n;k++){
     const u=start+(k+.5)*22/n,y=step*(i+(k+1)/n);
     panel(u,v,22/n+.014,width,y-step/n-.14,y,0xc9b29b,0,true);
     fine(()=>line(u-.32,v,.106,width-.14,y+.021,k%9?ivory:0xf9be81))
   }
   panel(L+4.5,v,9,width,Y-.326,Y,0xe8dbbf,0,true);
   for(const q of [-1,1]){
     const z=v+q*width/2;
     const a=point(start,i*step,z),b=point(L,Y,z),c=point(L,Y+1.03,z),d=point(start,i*step+1.03,z);
     quad(a,b,c,d,0x537473,mirrorGlass);rod(d,c,.093,h.accent);
     for(let k=0;k<11;k++)
       hit(...at(start+2*k+1,z),2,.14,i*step+k*step/11-.06,i*step+(k+1)*step/11+1.14,e.a);
     if(q>0||i%2===0)rail(L,z,R,z,Y)
   }
   if(i%2===1){
     const z=v-width/2;
     panel(L+4.5,z/2,9,z+.055,Y-.324,Y,h.wall,0,true);
     for(const u of [L,R])rail(u,.06,u,z,Y);
     if(i===3)rail(R,z,R,v+width/2,Y)
   }else{
     for(const u of [L+1,R-1])panel(u,v-width/2-.22,.47,.47,.04,Y-.23,metal,0,true)
   }
 }
 for(let i=0;i<4;i++){
   const f=edge(h,i),l=f.l;
   const lengths=i===h.side?[[-l/2,57.5],[66.5,l/2]]:[[-l/2,l/2]];
   for(const [a,b] of lengths){
     f.panel((a+b)/2,-.17,b-a,.28,H,H+1.11,0x53777a,mirrorGlass,true);
     f.panel((a+b)/2,-.17,b-a,.35,H+1.11,H+1.18,h.accent)
   }
 }
 // The sunny lawn is on the load-bearing roof. Keep a clear path
 // around the skylight and along the stone ledge.
 line(0,-24,151,30,H+.044,0x829e5b,grass);
 line(0,-77,151,30,H+.044,0x709551,grass);
 for(const u of [-61,-23,15,53])for(const z of [-24,-77]){
   const [x,t]=at(u,z);
   drum(x,t,H+.055,H+.46,4.86,4.72,0xbfa788,0,13,.64);
   ring(x,t,H+.477,0,4.21,0x52723b,grass,13,.63);
   diskHit(x,t,.2,H,H+2.81);
   drum(x,t,H+.45,H+2.85,.21,.13,0x734c32,0,6);
   drum(x,t,H+1.93,H+4.33,2.01,2.92,0x446c41,0,7);
   drum(x,t,H+4.33,H+5.62,2.92,.86,0x7c9e55,0,7);
   for(const q of [-1,1])panel(u+q*6.27,z,.75,5.21,H+.097,H+.41,0x9c7753,0,true)
 }
}
function stepsOrBridge(h,room){
 if(h.id===268){
   if(!h.j){
     reserve(26,22.5,13.67,33);
     schools.patch(26,22.5,13.66,32.98,.039,0xb8ad9d,paver)
   }
   crystalSpan(h,edge(h,h.j?2:0))
 }else if(h.id===271&&!h.j)greenRoof(h,edge(h));
 else if(h.style==='circle'){
   const y=h.H-2.14,[x,z]=room.pos(room.voidW*.214,0);
   drum(x,z,6.68,y,2.53,2.53,0x24647d,mirrorGlass,22);
   for(let j=0;j<4;j++){
     const v=6.68+(y-6.68)*j/4;
     drum(x,z,v,v+.163,2.62,2.62,j%2?0xf7d993:0x99dfe9,whiteLight,22)
   }
   rod([x,y,z],[x,h.H-.24,z],.18,metal)
 }
}

// A projecting bay with real returns, light reveals and recessed glazing.
// For curved fronts keep the outer edge of each strip on the same arc.
function moreFront(h,f){
 const {id,j,H,wall,accent,tint,step}=h;
 const {l,point,panel,face}=f;
 const bay=(u,w,b,t,r,col,glass=false)=>{
   panel(u,r*.5,w,r,b,t,col,glass?mirrorGlass:0);
   panel(u,r+.055,w,.168,t-.21,t,glass?ivory:accent);
   face(u,r+.146,w-.15,b,.113,0xffdfaf,whiteLight);
   fine(()=>{
     const count=max(2,round(w/(glass?3.77:4.87)));
     for(let k=1;k<count;k++)face(u+w*(k/count-.5),r+.028,.114,b,t-b-.22,glass?metal:accent)
   })
 };
 const arc=(u,w,b,t,r,c,m)=>band(f,u,w,14,v=>[b,.42+r*(1-v*v),t-b],c,m);
 const glow=(u,w,y,r)=>arc(u,w,y,y+.166,r+.125,0xffdda3,whiteLight);
 const end=l*.486;
 switch(id){
 case 260:{
   // A shallow scallop on either side of the curving atrium.
   for(const q of [-1,1]){
     const u=l*q*.314;
     bay(u,l*.346,step+.062,H+1.18,1.06,wall);
     bay(u,l*.273,step+1.127,H-3.37,1.44,q>0?accent:tint,true);
     for(let k=-3;k<4;k++)panel(u+k*4.46,1.72,.258,.622,step+.36,H-.36,ivory)
   }
   arc(0,39,step,H,3.71,tint,mirrorGlass);
   for(let i=1;i<=5;i++)glow(0,39,i*step-.191,3.71);
   for(let k=0;k<13;k++){
     const p=t=>point(12.4*cos(t),H+.67+3.08*sin(t),1.1);
     rod(p(k*PI/13),p((k+1)*PI/13),.25,accent,bronze)
   }
   break
 }
 case 261:
   if(!j){
     for(const q of [-1,1]){
       const u=q*l*.295,W=l*.342;
       arc(u,W,step,H+1.59,4.74,tint,mirrorGlass);
       for(let i=1;i<=5;i++){
         arc(u,W,i*step-.54,i*step+.19,4.93,wall,0);
         glow(u,W,i*step+.11,4.96)
       }
     }
     bay(0,l*.243,step+.29,H-1.02,1.21,wall)
   }else{
     bay(0,l-.68,step,H+1.12,.92,wall);
     for(const q of [-1,1]){
       bay(q*l*.287,l*.263,step+2.1,H-3.21,1.28,0x49545b,true);
       panel(q*7.73,1.24,1.16,.53,step,H+1.19,accent)
     }
   }
   break;
 case 262:{
   const n=round(l/18),W=l/n;
   for(let k=0;k<n;k++){
     const u=W*(k+.5-n/2),v=1.3+.72*sin(k*2+j);
     bay(u,W-.34,step+.069,H+.53,v,k%3?wall:tint,k%3===0);
     panel(u,v+.183,W-.45,.395,H*.722,H*.722+.42,metal);
     for(let t=-1;t<=1;t++){
       const h=H-.92-(1+t%2);
       panel(u+t*W*.273,v+.46,.27,.68,step-.135,H+1.21,metal);
       fine(()=>{
         for(let m=-2;m<=2;m++){
           const x=u+t*W*.28+m*.744;
           panel(x,v+.74,.702,.356,h-1.86-1.71*cos(x),H-.28,m%2?0x728951:accent)
         }
       })
     }
   }
   break
 }
 case 263:{
   const w=l*.634;
   bay(-l*.164,w,step,H+.14,1.39,wall);
   bay(-l*.164,w*.86,H-5.5,H-2.11,1.64,0x414951,true);
   for(let n=0;n<12;n++){
     const b=step+(H-step)*n/12;
     arc(l*.314,l*.337,b,b+.52,2.27,n%2?accent:silver,bronze)
   }
   for(let k=0;k<3;k++)panel(-l*.164,1.84,w,.29,step+.728*k,step+.728*k+.128,accent);
   break
 }
 case 264:{
   const W=l*.185;
   for(const q of [-1,1]){
     bay(q*l*.321,l*.346,step,H-.23,.734,wall);
     bay(q*l*.237,W,step*1.97,H+1.29,2.54,q===1?0x69adba:0xc29b68,true)
   }
   bay(0,W*1.11,step*1.94,H+3.15,4.19,0x71b9d0,true);
   for(let k=-7;k<=7;k++)panel(k*W/14,2.59,.17,.308,step,H*.473,0xfde3b8,bronze);
   break
 }
 case 265:{
   const wallTone=j?0xae7156:0x22292f;
   for(let i=0;i<6;i++){
     const u=l*(i-2.5)/6,r=.99+.57*(i%2);
     bay(u,l/6-.279,step+.25,H+1.21*(i%2),r,wallTone);
     fine(()=>{
       for(let k=-1;k<=1;k++){
         const t=u+k*l/28;
         face(t,r+.056,.36,step+1.08,2.5+(H-step-4.4)*(.5+.5*cos(t*.773)),i%3?accent:0xf9b86c,light)
       }
     })
   }
   bay(0,23.6,step+1,H-.24,2.49,tint,true);
   for(let k=0;k<5;k++){
     const u=(k-2)*3.84;
     rod(point(u-1.49,step+1.29,2.72),point(u+1.56,H-.43,2.72),.39,k%2?ivory:accent,light)
   }
   break
 }
 case 266:{
   for(let i=1;i<=4;i++){
     const y=i*step;
     arc(0,l-.62,y-.62,y+.18,1.26+i*.714,wall,0);
     glow(0,l-.62,y-.72,1.26+i*.714)
   }
   for(const q of [-1,1])bay(l*q*.338,l*.23,step+.46,H+1.07,2.68,accent);
   break
 }
 case 267:{
   const V=step+(H-step)*.437;
   for(const q of [-1,1]){
     const u=q*l*.267,w=l*.454;
     const r=q>0?3.12:1.82;
     arc(u,w,step-.17,V,r,wall,bronze);glow(u,w,step-.22,r);
     arc(u,w,V+.32,H+.58,4.93-r,wall,bronze);glow(u,w,H+.41,4.93-r);
     fine(()=>{
       for(let k=-14;k<=14;k++){
         const t=k/15,x=u+w*t/2,c=.436+(1-t*t)*r;
         face(x,c+.071,.178,step+.04,V-step-.16,0xb19777);
         face(x,.521+(1-t*t)*(4.93-r),.178,V+.41,H-V-.18,0xb19777)
       }
     })
   }
   bay(0,l*.223,step*2-.82,step*3+.54,4.67,tint,true);break
 }
 case 268:
   for(let k=-2;k<=2;k++){
     const u=l*k*.197;
     bay(u,l*.196,step+.94,H+.48-(k%2?1.86:.18),k%2?1.37:2.42,k%2?tint:wall,!!(k%2));
     if(k%2===0)for(let i=-3;i<=3;i++)panel(u+i*l*.022,2.63,.15,.52,step+1.42,H-.23,accent)
   }
   for(let k=0;k<3;k++){
     const y=step+.074*k;
     panel(0,2.87+k*.49,l,.311,y-.51,y-.23,0xfed9a4,light)
   }
   break;
 case 269:{
   const N=8,W=l/N;
   for(let i=0;i<N;i++){
     const u=(i-3.5)*W,c=[accent,wall,0x916c51,0xb88f75][i%4];
     bay(u,W-.34,step+.48,H+.24,1.29,c);
     if(i%3===1)bay(u,W*.81,step+2.84,H-.84,1.67,tint,true);
     panel(u-W*.477,1.41,.556,.8,step,H+1.34,0xe7d1a5,bronze)
   }
   const y=step+1.33;
   bay(0,30.67,y,H+2.38,2.16,0x4d4040,true);
   fine(()=>{
     for(let k=-6;k<=6;k++){
       const v=y+1.37+3.37*(.5+.5*sin(k*.616));
       face(k*2.17,2.27,1.69,v,H-v+.38,k%2?0xe2a74e:0xb04433,light)
     }
   });
   break
 }
 case 270:{
   const N=max(2,round(l/18));
   for(let k=0;k<N;k++){
     const u=(k+.5-N/2)*l/N,w=l/N,r=1.07;
     bay(u,w-.3,step,H+.41,r,k%2?wall:tint,!(k%2));
     for(let t=-2;t<=2;t++)panel(u+t*w/5,1.242,.2,.391,step,H+.61,accent);
     fine(()=>{
       if(k%2)for(let j=0;j<8;j++)face(u,1.126,w-.36,step+.5+j*1.18,.061,0x76534a)
     })
   }
   const roof=(u,v)=>point(u,H+.52+u*3.3/l,v);
   quad(roof(-end,.04),roof(-end,3.57),roof(end,3.57),roof(end,.04),metal);
   rod(roof(-end,3.57),roof(end,3.57),.23,metal);break
 }
 case 271:{
   for(const q of [-1,1]){
     const w=l*.388,u=l*.293*q;
     for(let k=0;k<=13;k++){
       const b=step+(H-step)*k/14;
       band(f,u,w,11,t=>[b,.94+(1-t*t)*(2.6+1.12*sin(t*2.11+k*.13)),.47],k%3?accent:0xa6865e)
     }
   }
   if(j)for(let i=0;i<6;i++){
     const p=k=>point(14*cos(PI*k/12),.14+8.27*sin(PI*k/12),4.8+i*1.57);
     for(let k=0;k<12;k++)rod(p(k),p(k+1),.14,k%2?wall:accent,bronze)
   }
   break
 }
 case 272:
   for(let i=1;i<=7;i++){
     const y=step*i;
     panel(0,.454,l,1.02,y-.826,y+.16,wall);
     for(const q of [-1,1])arc(q*l*.322,l*.331,y-.849,y+.25,2.59,ivory,0)
   }
   for(const q of [-1,1])for(let k=0;k<4;k++)
     panel(q*(8+k*.711),1.29,.446,2.46,step,H+1.13,k%2?wall:accent);
   break;
 case 273:{
   arc(0,32,step,H,2.95,tint,mirrorGlass);
   for(let i=1;i<=8;i++){
     arc(0,32,step*i-.57,step*i+.108,3.09,ivory,0);
     for(const q of [-1,1]){
       const u=q*l*.334;
       panel(u,.45,l*.309,.853,step*i-.98,step*i+.261,i===8?accent:wall);
       for(let n=-1;n<=1;n++)panel(u+n*7.43,.846,.744,.61,step*i,H<step*(i+1)?H+.241:step*(i+1),wall)
     }
   }
   break
 }
 case 274:
   arc(0,l-.316,step,H,4.07,tint,mirrorGlass);
   for(let i=1;i<=4;i++){
     const y=i*step;
     const height=t=>y-.77+min(.97,(i-1)*.54)*cos(5.69*t+i*.41);
     band(f,0,l,24,t=>[height(t),1.38+4.29*(1-t*t),.94],wall);
     band(f,0,l,24,t=>[height(t)+.23,1.48+4.29*(1-t*t),.161],0xffdda1,whiteLight)
   }
   fine(()=>{
     for(let k=-34;k<=34;k++){
       const v=k/35,b=step+.481+.47*(k%4+4);
       panel(l*v/2,.595+4.07*(1-v*v),.119,.199,b,H-b*.277,k%3?0x5486bc:0x92c9ee,light)
     }
   });
   break
 }
}

function moreInterior(h,room){
 const {id,H,accent}=h,{pos,shop,run,voidW,angle}=room;
 if(id===266||id===271&&!h.j)return;
 fine(()=>{
   const anchor=(u,v,y)=>{const [x,z]=pos(u,v);return [x,y,z]};
   // The stair occupies the opposite half of the void. The suspended
   // fixtures neither cross a shop threshold nor hang over its headroom.
   for(let k=-2;k<=2;k++){
     const u=voidW*.207,v=k*run*.146,y=H-3.68-1.42*cos(k*.81+id);
     const [x,z]=pos(u,v);
     rod([x,H-.27,z],[x,y+.28,z],.048,metal);
     if(id===265||id===268){
       const a=[x,y-.64,z],b=[x,y+.44,z];
       for(let q=0;q<4;q++){
         const p=pt(x,z,.693,y,q*half),r=pt(x,z,.693,y,(q+1)*half);
         quad(p,b,r,null,q%2?0xd29c77:0xd5eaf4,light);
         quad(p,a,r,null,0x76b7cb,mirrorGlass)
       }
     }else if(id===262||id===267||id===274){
       drum(x,z,y-.22,y+.19,.771,.912,k%2?accent:ivory,bronze,8);
       drum(x,z,y-.25,y-.19,.704,.704,0xffdfb2,whiteLight,8)
     }else{
       box(x,z,.67,1.14,y-.61,y+.43,k%2?accent:0xf9d683,bronze,angle+.43*k);
       box(x,z,.683,1.16,y-.551,y-.43,0xffefc8,whiteLight,angle+.43*k)
     }
   }
   if(id!==273&&id!==265)return;
   for(const q of [-1,1])for(const s of [-1,1]){
     const u=q*(shop-.361),v=s*(run*.5+.31);
     if(id===273){
       // Clothing rails face inwards from the glass display bays.
       rod(anchor(u,v-2.11,2.48),anchor(u,v+2.11,2.48),.056,burnished);
       for(let j=-2;j<=2;j++){
         const p=v+j*.761,w=.317;
         const pt=(t,y)=>anchor(u,p+t,y);
         rod(pt(0,2.48),pt(w,2.232),.033,ivory);
         rod(pt(0,2.48),pt(-w,2.232),.033,ivory);
         quad(pt(-w,2.19),pt(w,2.19),pt(w*.832,.69),pt(-w*.832,.69),
           [0x2a485c,0xabc4cb,0xf4ce9d,0x8f473b,0xba954d][j+2])
       }
     }else{
       box(...pos(u,v),.164,2.11,.8,3.42,0xe3d4c0,0,angle);
       for(let j=-3;j<=3;j++){
         const t=v+.23*j,y=1.45+.35*sin(j*.91+s);
         box(...pos(u-q*.111,t),.061,.204,y,y+.841,j%2?accent:0x235d81,0,angle)
       }
     }
   }
 })
}
function moreElevation(h,room,links){
 const {id,j,H,side,wall,accent,step,tint}=h;
 for(let i=0;i<4;i++){
   const f=edge(h,i),{panel,face,l}=f;
   const open=links.some(o=>o.side===i);
   if(!open)panel(0,-.132,l,.376,step,H,tint,mirrorGlass);
   if(id!==271||j||i!==side)panel(0,.167,l+.379,.604,H-.247,H+.372,wall);
   if(i===side){
     windowRow(h,f);
     moreFront(h,f);
     portico(h,f)
   }else if(!open){
     // Secondary fronts continue the principal cladding around corners.
     // The cut lines remain outside the pedestrian door and its lintel.
     const count=max(3,round(l/14)),span=l/count;
     for(let k=0;k<count;k++){
       const u=(k-(count-1)/2)*span;
       if((k+i+id)%4===0){
         panel(u,.23,span-.26,.38,H-1.85,H+.32,accent);
         continue
       }
       panel(u,.282,span*.84,.49,step+.02,H-.29,wall);
       if(k%2||id===270||id===264)
         panel(u,.576,span*.641,.19,step+.782,H-1.85,k%3===1?tint:accent,k%3===1?mirrorGlass:bronze)
     }
     fine(()=>{
       for(let k=1;k<h.n;k++)face(0,.722,l-.21,k*step-.26,.222,id%2?wall:metal)
     })
   }
   fine(()=>{
     for(let k=1;k<l/5.21;k++){
       const u=k*5.21-l/2;
       if(!open||abs(u)>5.14)panel(u,.167,.131,.179,step,H-.354,metal)
     }
     face(0,.521,l-.19,H-.214,.126,0xffd7a6,whiteLight)
   })
 }
 stepsOrBridge(h,room);
 if(id===268&&!j){
   // The office volume sits on the same public entrance and is removed
   // with its podium, including the support surface and roof.
   tower(h,21,-32,33,36,95,0x435770)
 }else if(id===271&&j){
   const f=edge(h);
   f.line(0,-h.d/2,h.w-8,h.d-8,H+.064,0x718e53,grass)
 }else if(id!==271)rooftop(h);
 moreInterior(h,room)
}

// Plazas have their own footprint, separate from the repairable shell.
function moreCourt(h,f,span=f.l-4){
 const {id,j,depth,accent}=h,{at,point,panel,line}=f;
 reserve(...at(0,depth/2),span,depth,f.a);
 const ochre=[261,262,265,270,271].includes(id),dark=[264,268,269,274].includes(id);
 const tone=ochre?0xc8b79f:dark?0x979799:0xc7c6bd;
 line(0,depth/2,span-.052,depth-.061,.041,tone,paver);
 if([260,266,271,274].includes(id)){
   for(const q of [-1,1]){
     const r=min(8.6,depth*.25,span*.082);
     for(let i=0;i<3;i++)
       ring(...at(q*span*.293,depth*.51),.064,.84*r+i*.21*r,.912*r+i*.21*r,i%2?ivory:0x8f7966,0,22)
   }
 }else{
   const count=max(3,ceil(span/10.4));
   for(let i=1;i<count;i++)line(span*(i/count-.5),depth/2,.253,depth-.23,.061,dark?0xcfbbb0:0x898881);
   for(const q of [-1,1])line(0,depth*(.5+q*.313),span-.26,.216,.078,ochre?0xe4d5b6:0xf5edd3)
 }
 if(id===271){
   for(const q of [-1,1]){
     island(...at(q*span*.303,depth*.644),depth*.164);
     bench(f,q*span*.303,depth*.418);
     tables(f,q*span*.128,depth*.54,0xae7552)
   }
   return
 }
 if(id===267&&!j){
   const [x,z]=at(-19,depth*.55);
   drum(x,z,.066,.431,2.6,2.53,0xdbcab1,0,15);
   drum(x,z,.431,2.12,1.273,2.26,0x759090,mirrorGlass,9);
   drum(x,z,2.12,3.77,2.26,.78,0xe4e1d9,bronze,9);
   drum(x,z,3.73,4.62,1.16,2.87,0xb6bdb7,mirrorGlass,10);
   drum(x,z,4.62,5.56,2.87,2.86,0xe7e2d7,bronze,10);
   diskHit(x,z,1.86,.04,3.88)
 }
 if(id===265&&!j){
   // A freestanding, open stage with a clear passage down its side.
   const u=17,v=19;
   panel(u,v,13.7,5.81,.071,.241,0x514d47,0,true);
   for(const q of [-1,1]){
     panel(u+q*6,v+1.94,.48,.48,.23,5.12,metal,0,true);
     rod(point(u+q*6,5.12,v+1.94),point(u+q*6,5.12,v-3),.106,metal)
   }
   panel(u,v+.35,13,5.82,5.12,5.32,0x323238,0,true);
   for(let k=-3;k<=3;k++)panel(u+k*1.62,v-2.114,.737,.552,4.81,5.12,k%2?accent:0xfed785,light)
 }
 if(id===260){
   pool(...at(-22,23),10.51,.594);
   island(...at(22,25),8.46)
 }
 if(id===261&&!j)pool(...at(13,15.65),6.45,.463);
 if(id===266)pool(...at(-11.7,depth*.54),5.58,.54);
 // Market trees, continuous planters or stone seating along the edges.
 for(const q of [-1,1]){
   const u=q*span*.373,v=depth*.64;
   if(id===262||id===270){
     bed(f,u,v,min(18,span*.203),2.35,0x688749);
     if(span>55){
       for(let j=0;j<2;j++)tables(f,q*(9+j*7.16),6.86,j%2?0xb2704a:0x3e705b);
       if(id===262)for(let k=-2;k<=2;k++){
         const p=point(u+k*3.15,4.43+.49*cos(k),v-2.46);
         if(k<2)rod(p,point(u+(k+1)*3.15,4.43+.49*cos(k+1),v-2.46),.036,metal);
           drum(p[0],p[2],p[1]-.53,p[1]-.11,.256,.136,0xffcf87,light,7)
       }
     }
   }else if(id===263||id===264||id===268){
     island(...at(u,v),min(5.11,depth*.219));
     bench(f,u,v-min(5.2,depth*.31));
     if(span>106)bed(f,q*span*.207,v,9.74,2.67)
   }else{
     bed(f,u,v,min(15,span*.2),min(4.5,depth*.18));
     if(span>42)bench(f,u,v-min(3.37,depth*.246))
   }
   if(span>42)lampPost(...at(q*span*.264,depth*.824),5.31)
 }
 if(!j&&depth>26)bollards(f,18,depth-2.26)
}
