 // Small tenants on the north terrace and a line of carts parked
 // beyond the south shoulder, each with a separate damage address.
 function* market(){
   const neighbours=[
     [-20.1,-.59,12.1,0x314f4b,'山泉茶铺','盖碗茶',0xe4daaf],
     [-35.8,-1.34,14.4,0x922d1d,'柴火豆花饭','豆花饭',0xc69b68],
     [-52.5,-.78,14.8,0x1c3c56,'驿路车行','骑行补给',0xecf0ed]
   ];
   for(const [i,v] of neighbours.entries()){
     const [x,z,w]=v;
     wing(i+1,()=>shopRow(...v,i),x,z-4.87,w,9.75);
     yield
   }
   wing(4,()=>{
     parapet(14,-6,10,true);
     parapet(9,-10.82,10,false);
     parasol(10.4,-4.9,3,0,0xc79159,0xffdd90);
     cafeTable(10.4,-4.9,0,.04);
     bench(8.07,-8.27,2.53,0);
     bench(10.8,-8.27,2.55,0)
   },10.36,-5.4,7.32,10.55);
   wing(5,()=>{
     for(let i=0;i<5;i++){
       const x=-33+i*11;
       solid(x,35.94,10.97,.16,-.25,2.17,i%2?0x427264:0x3d695a);
       trim(x,35.94,11.03,.22,2.159,2.261,0xcdd2c1);
       for(let j=-2;j<=2;j++)trim(x+j*2.2,35.91,.103,.34,0,2.19,0x345c50);
       fine(()=>{
         for(let j=-17;j<=17;j++)trim(x+j*.306,35.846,.072,.041,.121,2.143,0x477668)
       })
     }
   },-11,35.94,55,.19,'#467568');
   for(const [i,[x,z,label,c,m]] of [
      [-52.1,28.95,'烤红薯',0xd35532,0],[-43.1,30.75,'手打柠檬茶',0x388882,1],
      [-30.7,28.14,'龙泉水蜜桃',0xc0454b,2],[-23.25,29.15,'烤串',0xb43824,3],
      [-15.8,28.2,'冰粉',0x24547d,1],[-6.4,28.1,'烤苕皮',0xeb9c28,3],
      [4.25,29.46,'山野咖啡',0x355146,1],[13.3,28.05,'龙泉水蜜桃',0xab4d33,2]
   ].entries()){
     wing(6+i,()=>barrow(x,z,label,c,m,i),x,z+1.29,5.1,4.9,'#ddb974');
     guest(x+[1.26,-.42,.34,-.84,.23,.5,.86,-.15][i],z+1.27,PI,'a'+(18406+i));
     if(i%2)yield
   }
 }
 function cafeTable(x,z,y,a){
   tube(x,z,y,y+.057,.28,.28,iron);
   tube(x,z,y,y+.702,.072,.047,iron);
   tube(x,z,y+.685,y+.774,.59,.59,oak,234,12);
   diskHit(x,z,.57,datum+y,datum+y+.77);
   for(const s of [-1,1]){
     const u=x+cos(a)*.946*s,v=z+sin(a)*.946*s;
     solid(u,v,.473,.537,y+.361,y+.453,0x9a653c,234,a);
     trim(u+.188*s*cos(a),v+.188*s*sin(a),.057,.53,y+.437,y+.848,teak,234,a);
     fine(()=>{
       for(const j of [-1,1])for(const k of [-1,1]){
         trim(u+j*.18*cos(a)-k*.18*sin(a),v+k*.18*cos(a)+j*.18*sin(a),
           .057,.057,y,y+.38,iron,0,a)
       }
       tube(x+cos(a)*.36*s,z+sin(a)*.36*s,y+.771,y+.91,.06,.077,chalk,235)
     })
   }
 }
 function bench(x,z,w,y){
   solid(x,z,w,.62,y+.36,y+.497,oak,234);
   solid(x,z-.26,w,.11,y+.45,y+.98,teak,234);
   for(const s of [-1,1])trim(x+s*w*.4,z,.16,.58,y,y+.38,iron)
 }
 function parasol(x,z,r,y,c,tint){
   const h=y+2.87,n=10;
   tube(x,z,y,h+.14,.063,.038,teak);
   diskHit(x,z,.072,y+datum,h+datum);
   for(let i=0;i<n;i++){
     const dim=i%2?c:tint;
     const a=i*twice/n,b=(i+1)*twice/n;
     const u=x+r*cos(a),v=z+r*sin(a),p=x+r*cos(b),q=z+r*sin(b);
     tarp([x,h,z],[u,h-.49,v],[p,h-.49,q],null,dim,235);
     tarp([u,h-.49,v],[p,h-.49,q],[p,h-.633,q],[u,h-.633,v],dim);
     fine(()=>stick([x,h-.06,z],[u,h-.517,v],.027,teak))
   }
   tube(x,z,h-.83,h-.71,.11,.147,bulb,whiteLight)
 }
 function canopy(x,z,w,d,y,c){
   const h=y+2.37;
   for(const s of [-1,1]){
     const u=x+s*w*.5;
     for(const q of [-1,1]){
       const v=z+q*d*.5;
       solid(u,v,.088,.088,y,h+.1,teal);
       trim(u,v,.29,.29,y,y+.157,iron);
       fine(()=>stick([u,h-.476,v],[u-s*.453,h-.052,v],.039,teal))
     }
     tarp([x,h+.463,z-d*.5],[x,h+.463,z+d*.5],[u,h,z+d*.5],[u,h,z-d*.5],c,235);
     trim(u,z,.101,d,h-.173,h+.032,c);
     const v=z+s*d*.5;
     tarp([x-w*.5,h,v],[x+w*.5,h,v],[x,h+.463,v],null,c);
     trim(x,v,w,.095,h-.194,h+.012,c);
     trim(x,v-s*.08,w-.17,.068,h-.161,h-.092,bulb,light)
   }
 }
 function parapet(x,z,length,north){
   const w=north?.16:length,d=north?length:.16;
   trim(x,z,w+.054,d+.054,-.117,.221,0xbeaf92);
   hit(x,z,w,d,datum,datum+1.12);
   for(const h of [.327,.774])trim(x,z,w,d,h,h+.104,chalk);
   for(let i=0;i<=round(length/.36);i++){
     const p=i*length/round(length/.36)-length*.5;
     const u=x+(north?0:p),v=z+(north?p:0);
     trim(u,v,north?.096:.219,north?.219:.096,.012,1.01,chalk);
     trim(u,v,north?.117:.167,north?.167:.117,1.006,1.122,0xf4ebd8)
   }
 }
 function festoon(x,z,w,h){
   const n=ceil(w/.9);
   let previous;
   for(let j=0;j<=n;j++){
     const t=j/n,p=x+w*(t-.5),k=h-.33*4*t*(1-t);
     const current=[p,k,z];
     if(previous)stick(previous,current,.023,iron);
     trim(p,z,.059,.06,k-.16,k+.014,iron);
     tube(p,z,k-.246,k-.139,.062,.077,j%4===0?0xf47243:bulb,whiteLight,6);
     previous=current
   }
 }
 function shopRow(x,z,w,c,label,motto,wall,i){
   const h=[3.81,6.63,4.22][i],a=x-w*.5,b=x+w*.5;
   solid(x,z-4.84,w,9.72,-.27,.091,oak,234);
   solid(x,z-9.52,w,.38,.084,h,wall);
   for(const u of [a+.18,b-.18]){
     solid(u,z-4.79,.36,9.56,.09,h,wall);
     solid(u,z+1.71,.17,.17,.063,2.748,teak)
   }
   solid(x,z-4.85,w+.16,9.95,h-.22,h,teak);
   if(i===1){
     solid(x,z-4.85,w,9.63,3.15,3.39,oak,234);
     solid(x,z-.14,w,.34,3.37,h,wall);
     for(let j=-2;j<=2;j++){
       solid(x+j*2.69,z+.052,1.91,.148,4,5.84,0x527279,pane);
       trim(x+j*2.69,z+.11,2.16,.243,3.96,4.08,teak);
       trim(x+j*2.69,z+.16,.083,.076,4.063,5.87,teak)
     }
   }
   for(const s of [-1,1]){
     const y=h+.14,U=x+s*(w*.5+.4);
     const v=z-4.83+s*5.45;
     tarp([a-.4,h+.88,z-4.84],[b+.4,h+.88,z-4.84],[b+.4,h,v],[a-.4,h,v],i===2?0x36505d:0x45413c,shingle);
     tarp([U,h+.88,z-4.84],[U,h,z-10.28],[U,h,z+.61],null,wall);
     trim(x,v,w+.91,.21,h-.194,y,iron);
     const u=x+s*(w+2.28)*.25,span=(w-2.28)*.5;
     solid(u,z-.1,span,.34,.09,1.11,c);
     solid(u,z-.1,span,.319,1.08,2.63,0x334553,pane);
     for(let j=0;j<=4;j++)trim(u+span*(j*.25-.5),z,.1,.318,1.08,2.74,c);
     trim(u,z+.034,span,.196,1.679,1.76,c);
     trim(u,z+.051,span,.182,2.471,2.56,bulb,light);
     bench(x+s*(w*.323),z-5.2,2.31,.09);
     cafeTable(x+s*w*.277,z-3.25,.09,.12*s)
   }
   trim(x,z-4.84,w+.974,.41,h+.796,h+.973,0x37352e);
   solid(x,z-.09,w,.36,2.58,3.47,c);
   trim(x,z+.22,w+.27,.289,2.76,3.85,c);
   textAt(label,x,3.31,z+.385,4.2,.88,i===2?chalk:0xffe5af);
   for(const s of [-1,1]){
     trim(x+s*(w*.5-1.18),z+.359,1.636,.081,2.993,3.53,0xffe4ad,light);
     textAt(motto,x+s*(w*.5-1.18),3.27,z+.413,1.432,.437,c)
   }
   for(let j=0;j<14;j++){
     const u=a+j*w/14;
     tarp([u,2.76,z+.29],[u+w/14,2.76,z+.29],[u+w/14,2.39,z+1.97],[u,2.39,z+1.97],j%2?c:i===2?0x839aae:0xfce2ae);
     trim(u+w/28,z+1.966,w/14,.069,2.229,2.391,j%2?c:i===2?0x839aae:0xfce2ae)
   }
   festoon(x,z+1.653,w-.37,2.567);
   if(i!==2){
     for(const u of [a+.5,b-.5]){
       trim(u,z+1,.05,.05,2.25,2.578,iron);
       tube(u,z+1,1.724,2.316,.218,.241,0xe4381a,light,10);
       for(const h of [1.709,2.263])tube(u,z+1,h,h+.067,.219,.23,0xb58034)
     }
   }else for(let j=0;j<3;j++){
     tube(b-1.87,z+.773,.28*j,.28*j+.273,.481,.452,0x252729,0,16);
     tube(b-1.87,z+.773,.28*j+.105,.28*j+.124,.49,.49,0x525356,0,16)
   }
   solid(x,z-8.02,w-1.8,1.12,.09,1.218,teak,234);
   for(let j=-2;j<=2;j++){
     trim(x+2.16*j,z-7.97,1.21,.27,2.93,3.001,bulb,light);
     tube(x+2.16*j,z-8,1.2,1.62,.19,.24,i===2?paint:oak,bronze)
   }
 }
 function barrow(x,z,label,c,m,i){
   const w=i%2?4.32:3.65;
   solid(x,z,w,1.01,.22,1.083,c,235);
   trim(x,z,w+.18,1.18,1.078,1.155,0xe1d7be,235);
   for(const s of [-1,1]){
     const u=x+s*(w*.5-.16);
     trim(u,z,.168,.239,.024,.329,iron);
     trim(u,z,.227,.27,.035,.113,0x72736a);
     solid(u,z+.437,.118,.116,1.095,2.512,iron);
     trim(u,z-.45,.072,.092,1.108,2.171,teal)
   }
   solid(x,z-.49,w,.142,2.022,2.519,c,light);
   textAt(label,x,2.292,z-.579,min(w-.29,label.length*.581),.456,0xfff9d4,PI);
   textAt(label,x,.664,z-.533,min(w-.69,label.length*.64),.49,chalk,PI);
   trim(x,z-.53,w-.094,.08,1.012,1.085,bulb,whiteLight);
   if(i%3===0)parasol(x,z+1.22,2.782,0,c,0xecc28c);
   else canopy(x,z+.92,w+.57,3.251,.301,c);
   festoon(x,z+.258,w-.19,2.429);
   if(m===0){
     tube(x,z+.824,.1,1.364,.74,.593,0x322921,bronze,12);
     tube(x,z+.824,1.351,1.416,.62,.56,0xa54724,light,12);
     for(let j=-2;j<=2;j++)
       tube(x+.591*j,z,1.14,1.37,.278,.169,0xce7439,0,7)
   }else if(m===2){
     for(const j of [-1,0,1]){
       const u=x+j*1.092;
       trim(u,z,.99,.79,1.155,1.292,0xc88446,234);
       for(const side of [-1,1])trim(u,z+.37*side,1.011,.072,1.29,1.381,0xffddae);
       for(let k=0;k<3;k++)for(let l=-1;l<=1;l++){
         const a=u+(k-1)*.279,b=z+l*.203;
         tube(a,b,1.29,1.47,.126,.116,k%2?0xf09777:0xf5b875,235,6);
         tube(a,b,1.478,1.53,.087,.036,0xbd5d44,235,6)
       }
     }
   }else if(m===3){
     trim(x,z,2.53,.724,1.14,1.279,iron);
     trim(x,z,2.461,.65,1.27,1.31,0xeb5422,light);
     for(let j=-7;j<=7;j++){
       trim(x+j*.161,z,.029,.93,1.31,1.35,oak);
       for(let k=-1;k<=1;k++)trim(x+j*.161,z+k*.205,.116,.154,1.34,1.46,k?0x924220:0xd68945)
     }
   }else for(let j=-3;j<=3;j++){
     const u=x+j*.443;
     tube(u,z,1.15,1.554,.124,.147,j%2?0xf0d5a5:0xd28b46,235);
     tube(u,z,1.551,1.57,.161,.164,chalk);
     trim(u,z,.029,.029,1.562,1.738,c)
   }
   if(i<7&&i!==2&&i!==4){
     const X=x+[4.56,5.04,0,4.19,0,5.14,4.58][i],Z=z+(i%2?1.77:2.84);
     cafeTable(X,Z,0,.86+sin(i*8)*.59);
     if(i%2)parasol(X,Z,1.58,0,0xc59458,0xedceb0)
   }
 }
