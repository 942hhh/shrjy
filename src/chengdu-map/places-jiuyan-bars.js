 // Small, individually repairable premises face the walk on Siguan Road.
 // The ground floor is open to visitors, including the corner music bar.
 const fronts=[
   [963,-11077.68,.31,17,13,'望江茶铺',0],
   [988,-11071,.19,23,14,'河边坐坐',1],
   [1011,-11066,.285,18,13,'白鹭',2],
   [1034,-11060,.285,20,12,'锦江小院',0],
   [1056,-11053,.285,18,11,'夜航',3],
   [1077,-11047,.35,19,12,'弦外',1],
   [1098.7,-11039,.437,20,12,'江风酒馆',4],
   [1120,-11028,.477,18,12,'桥头老店',0],
   [1139,-11016,.575,18,11,'两岸',2],
   [1157,-11004,.694,19,12,'晚八点',3],
   [1172,-10988,.795,17,10,'听雨',1],
   [1187,-10972,.795,17,11,'慢慢来',0]
 ];
 const bottleInk=[0x378168,0xe59c40,0x845749,0x7d98b8,0xa14736];
 function bottles(x,z,w,y,n,seed){
   for(let i=0;i<n;i++){
     const u=x+w*((i+.5)/n-.5),h=y+.17+.098*sin(i*7+seed),tint=bottleInk[(i+seed)%5];
     box(u,z,.093,.093,y,h,tint,bronze);
     box(u,z,.046,.046,h,h+.093,tint);
     box(u,z-.052,.085,.015,y+.023,h-.019,cream)
   }
 }
 function counter(w,d,served){
   const z=d/2-1.01,c=served?0x72442b:0x443632;
   const size=served?7.52:w*.54;
   block(0,z,size+.88,.57,.12,3.34,c);
   block(0,z-2.45,size,.67,.08,1.12,0x714634);
   box(0,z-2.45,size+.18,.94,1.12,1.226,0xc99763);
   box(0,z-2.807,size-.29,.05,.842,.892,amber,light);
   for(let i=0;i<3;i++){
     const y=1.15+i*.69;
     box(0,z-.42,size,.33,y-.067,y,0x382520);
     box(0,z-.605,size,.037,y-.076,y-.036,0xffbd75,light);
     fine(()=>bottles(0,z-.46,size-.36,y,served?27:11,i))
   }
   for(const f of [-1,1]){
     const u=(size*.5+.19)*f;
     box(u,z-.29,.234,.52,.13,3.36,umber);
     if(served){
       for(let j=0;j<2;j++){
         const x=(1.88+j*1.06)*f;
         drum(x,z-3.41,.12,.84,.089,.065,steel,bronze,7);
         drum(x,z-3.41,.815,.938,.28,.281,0x8b3932,0,9);
         diskHit(x,z-3.41,.263,.08,.94)
       }
       box(u*.68,z-2.59,.097,.14,1.22,1.9,0xac7b36,bronze);
       for(let j=-1;j<=1;j++)rod([u*.68,1.77,z-2.59],[u*.68+j*.156,1.64,z-2.84],.037,gold,bronze)
     }
   }
   if(served){
     box(0,z-.38,4.04,.27,2.85,3.69,0x281e22);
     sign('江风酒馆',0,3.26,z-.532,3.45,.686,amber,PI);
     box(2.02,z-2.51,1.21,.067,1.231,1.824,0x211c18);
     sign('青梅酒 12',2.02,1.538,z-2.553,1.093,.28,0xffe5aa,PI);
     for(const u of [-2.86,-1.41,1.41,2.86]){
       rod([u,3.93,z-2.48],[u,2.87,z-2.48],.026,steel);
       drum(u,z-2.48,2.86,3.18,.31,.054,0xac692b,bronze,10);
       drum(u,z-2.48,2.755,2.856,.164,.215,0xffdd8c,whiteLight,8)
     }
   }
 }
 function tableSet(x,z,canopy,chairs=true){
   diskHit(x,z,.53,.081,.84);
   drum(x,z,.12,.75,.126,.091,0x5d4c41,bronze,6);
   drum(x,z,.74,.842,.64,.64,0x956547,0,9);
   if(chairs)for(const f of [-1,1]){
     const u=x+1.04*f;
     block(u,z,.53,.51,.13,.54,0x704232);
     box(u+f*.246,z,.082,.51,.54,.93,umber)
   }
   fine(()=>{
     drum(x+.28,z,.845,1.05,.065,.079,0xffbe73,light,6);
     box(x-.24,z,.13,.13,.845,1.06,edges)
   });
   if(!canopy)return;
   drum(x,z,.83,2.97,.046,.046,0x70513a,0,5);
   for(let i=0;i<8;i++){
     const a=i*PI/4,b=a+PI/4;
     const u=pt(x,z,1.93,2.45,a),v=pt(x,z,1.93,2.45,b);
     quad([x,3.08,z],u,v,null,i%2?0xeee1c4:0xe5cc9e);
     fine(()=>rod([x,3.012,z],u,.037,umber))
   }
 }
 function diceTable(){
   const x=-6.36,z=-3.1;
   diskHit(x,z,.783,.11,.864);
   drum(x,z,.117,.758,.28,.19,umber,0,10);
   drum(x,z,.719,.856,.836,.836,0x623426,0,18);
   drum(x,z,.856,.861,.777,.777,gold,bronze,18);
   drum(x,z,.861,.867,.757,.757,0x116657,0,18);
   for(let i=0;i<3;i++){
     const a=i*2*PI/3+.18,xx=sin(a),zz=cos(a),u=x+1.13*xx,v=z+1.13*zz;
     diskHit(u,v,.247,.11,.568);
     drum(u,v,.106,.486,.168,.128,umber,0,8);
     drum(u,v,.469,.568,.279,.279,0x843329,0,10);
     const X=x+xx*.47,Z=z+zz*.47;
     drum(X,Z,.867,.897,.118,.118,gold,bronze,10);
     drum(X,Z,.897,1.122,.116,.08,[0x9f3d23,0x134566,0x165348][i],0,10);
     drum(X,Z,1.122,1.14,.081,.081,amber,bronze,10)
   }
   rod([x,2.57,z],[x,3.89,z],.03,steel,bronze);
   drum(x,z,2.41,2.64,.233,.092,0x963c32,0,10);
   drum(x,z,2.308,2.407,.117,.163,0xffdd84,whiteLight,10);
   box(-9.375,z,.083,2.83,1.371,2.119,0x182f30);
   for(const s of [-1,1])box(-9.37,z,.089,2.86,1.729+s*.374,1.76+s*.374,gold,bronze);
   sign('吹牛骰',-9.318,1.747,z,2.55,.59,amber,-PI*.5)
 }
 // The Jiangfeng booths face the street, leaving the main axis and the
 // staircase landing clear. Decorations belong to the same repair unit.
 function lounge(){
   const wall=0x33242a,leather=0x763136;
   for(const f of [-1,1]){
     const u=f*6.21;
     block(u,5.23,3.26,1.03,.12,.59,leather);
     block(u,5.65,3.26,.24,.59,1.26,leather);
     block(u,3.77,2.25,.83,.65,.74,0x976341);
     for(const s of [-1,1])block(u+s*.83,3.77,.15,.42,.11,.66,wall);
     box(u,5.79,3.99,.068,1.46,3.42,wall);
     sign(f>0?'锦 江 夜 色':'江 风 入 盏',u,2.46,5.68,3.06,.63,0xffd883,PI);
     fine(()=>{
       for(const y of [1.55,3.31])box(u,5.704,3.8,.054,y,y+.035,gold,bronze);
       for(let j=-2;j<=2;j++){
         box(u+.61*j,5.51,.057,.12,.644,1.232,0x9f4f42);
         box(u+.61*j,5.11,.61,.882,.591,.634,j%2?0xb05544:0x9f483a)
       }
       bottles(u,3.82,1.32,.748,4,1);
       for(const s of [-1,1]){
         const X=u+s*1.1;
         rod([X,3.83,4.12],[X,2.34,4.12],.018,steel);
         drum(X,4.12,2.08,2.36,.224,.13,0xe34321,light,9);
         drum(X,4.12,2.04,2.087,.177,.197,0xffcf7a,whiteLight,9)
       }
       // Shallow coffers and brass reveals break up the ceiling and walls.
       for(let j=-2;j<3;j++){
         const x=2.15*j,z=f*2.93;
         box(x,z,.226,5.87,3.53,3.781,0x4a3025);
         box(x,z,.066,5.31,3.516,3.534,0xc37a4d,bronze)
       }
       for(let j=-4;j<=4;j++){
         const z=1.17*j;
         box(f*9.626,z,.087,.137,.18,3.78,0x34272b);
         box(f*9.568,z,.053,.078,.73,3.27,0xaa7643,bronze)
       }
       for(const h of [.34,1.02,3.44]){
         box(f*9.607,0,.138,11.49,h,h+.103,0x42272a);
         box(f*9.533,0,.027,11.44,h+.083,h+.112,h>3?0xffb363:0xb6864c,h>3?light:bronze)
       }
     })
   }
   box(-9.565,-3.07,.157,3.86,.23,3.47,0x213943);
   for(const y of [.4,3.27])box(-9.437,-3.07,.105,3.77,y,y+.065,0xe1a663,light);
   fine(()=>{
     for(let j=-8;j<=8;j++){
       const z=-3.07+j*.193;
       const h=1.05+.142*sin(2.11*j)+.112*cos(j*7);
       box(-9.434,z,.014,.133,.45,h,0x4c8899);
       box(-9.407,z,.038,.087,h,h+.044,0xffc068,light)
     }
     for(let j=-6;j<=6;j++){
       const z=j*.84;
       box(0,z,19.34,.022,.111,.133,0x98634a)
     }
   })
 }
 function guitar(x,z,y,size,tint){
   const p=(u,v)=>[x+size*u,y+size*v,z];
   for(const [u,h,r] of [[-.12,-.13,.25],[.046,.12,.189]]){
     const ring=i=>p(u+cos(i*PI/6)*r,h+sin(i*PI/6)*r);
     for(let i=0;i<12;i++)quad(p(u,h),ring(i),ring(i+1),null,tint,light)
   }
   rod(p(.03,.11),p(.52,.896),.056*size,tint,light);
   rod(p(.48,.85),p(.59,1.03),.093*size,tint,light);
   for(let i=-1;i<=1;i++)rod(p(.412+i*.05,.93+i*.08),p(.61+i*.05,.8+i*.08),.024*size,tint,light)
 }
 function musicSign(x,z){
   // Free headroom below the two-sided guitar sign at the entrance.
   for(const s of [-1,1]){
     block(x+s*5.03,z,.48,.48,0,4.5,steel,bronze);
     block(x+s*5.03,z,.72,.72,0,.55,0x756158);
     block(x+s*4.24,z,1.68,.28,3.66,4.11,steel,bronze);
     rod([x+s*5.03,4.36,z],[x,5.18,z],.09,neon,light)
   }
   block(x,z,7.16,.22,2.98,4.52,0x2b2541);
   for(const t of [-1,1]){
     rod([x+t*3.57,4.52,z],[x,5.86,z],.143,0xe9982e,light);
     rod([x+t*2.64,4.56,z],[x,5.51,z],.081,neon,light)
   }
   for(const f of [-1,1]){
     const v=z+f*.138;
     sign('九眼桥酒吧街',x-f*.48,3.73,v,5.52,.93,neon,f<0?PI:0);
     guitar(x+f*2.91,v,3.68,1.37,0x39bfff);
     for(let j=-15;j<=15;j++)for(const y of [3.095,4.423])
       box(x+j*.222,v,.106,.058,y,y+.069,[0xff575a,0xffc559,0x62ffe0,0xfa6bc6][(j+15)>>3],whiteLight)
   }
 }
 function bus(x,z){
   // The red double-decker is a booth. Leave a street-facing stair opening.
   block(x,z,11.58,2.9,.38,.68,0xc34232);
   block(x,z,11.6,2.87,2.79,3,0xe35040);
   block(x,z,11.64,2.97,4.91,5.16,0xb32d30);
   for(const s of [-1,1]){
     block(x+s*5.73,z,.18,2.88,.66,4.93,0x902935);
     for(const v of [-1,1]){
       const u=x+s*3.62,Z=z+v*1.46;
       for(let i=0;i<12;i++){
         const p=k=>[u+cos(k*PI/6)*.52,.607+sin(k*PI/6)*.52,Z];
         quad(p(i),p(i+1),[u,.607,Z],null,0x2d2c2e)
       }
     }
     for(let j=0;j<8;j++){
       const u=x+(j-3.5)*1.41,v=z+s*1.39;
       for(const y of [.68,3]){
         if(y<1&&s<0&&j===5)continue;
         block(u,v,1.41,.179,y,y+.72,0xc1342d);
         block(u,v,1.4,.14,y+.72,y+1.89,0x663759,15);
         box(u,v,1.413,.164,y+1.89,y+2.105,0xd84832);
         box(u+.66,v,.094,.213,y+.69,y+1.91,0xe7493b);
         fine(()=>box(u,v+s*.083,.93,.04,y+.91,y+.986,j%2?0xfc5385:0x937cff,light))
       }
     }
   }
   block(x+2.095,z-1.69,1.43,.59,.05,.366,steel);
   sign('音乐大篷车',x-1.44,3.36,z-1.511,4.08,.538,cream,PI);
   for(let i=0;i<18;i++)box(x+(i-8.5)*.64,z-1.66,.64,.61,5.05,5.257,i%2?0xc43833:cream)
 }
 // Close-up relief belongs to the exact same slice as the plate glass.
 // Five frontages share dimensions but have different canopies and rails.
 function shopfront(w,v,k,glow){
   const u=w*.5,span=u-1.97,played=k===4,wood=0x633420,ink=0x292629,brass=0xbb8350;
   const color=[0xa34334,0x854744,0x235a59,0x383b5b,0x873b2b][k];
   const z=-v-.24,lip=-v-2.405;
   // Dark rails against warm transom glass. Leave the entrance and
   // exposed upper doorway empty, even with the detail mesh loaded.
   for(const s of [-1,1]){
     const x=s*(1.97+span*.5);
     for(const y of [.93,2.782,3.39]){
       box(x,z,span,.13,y,y+.089,ink);
       if(played)box(x,z-.083,span,.053,y+.022,y+.045,brass,bronze)
     }
     for(let j=0;j<3;j++){
       const a=s*(1.97+span*(j+.5)/3),bay=span/3;
       box(a,z,.072,.12,.99,3.385,ink);
       if(k===2||k===3)continue;
       for(const f of [-1,1]){
         box(a+f*bay*.261,z,.078,.12,2.81,3.383,wood);
         box(a+f*bay*.124,z-.02,bay*.265,.105,3.089,3.145,wood)
       }
       if(k===0||played){
         box(a,z,bay-.32,.129,.244,.776,wood);
         box(a,z-.087,bay-.49,.07,.313,.705,color)
       }
     }
     if(k!==3){
       const b=(u-1.47)*.5,c=(b+1.47)*s;
       box(c,z,b*2,.13,6.941,7.054,ink);
       for(let i=1;i<=5;i++)box(s*(1.47+2*b*i/6),z,.102,.16,5.21,7.65,wood);
       const n=played?5:4;
       for(let i=0;i<n;i++){
         const a=(i+.5)*s*u/n,l=u/n;
         box(a,lip,l-.096,.104,4.388,5.136,k===2?0x1f4344:wood);
         box(a,lip-.064,l-.23,.053,4.481,5.032,ink);
         const j=(played||k===0)?.193:.122;
         for(const f of [-1,1]){
           const U=a+f*l*.301;
           rod([U,4.55,lip-.109],[U+f*.17,4.755,lip-.109],.038,brass,bronze);
           rod([U+f*.17,4.755,lip-.109],[U,4.96,lip-.109],.038,brass,bronze);
           box(a,lip-.115,l*.598,.051,4.753+f*j,4.791+f*j,brass,bronze)
         }
         box(a,lip-.141,.098,.083,4.652,4.847,glow,light)
       }
       if(s===1){
         box(0,lip+.105,w+.18,.346,5.237,5.337,brass,bronze);
         box(0,lip+.105,w+.21,.415,5.332,5.418,ink);
         box(0,lip-.094,w+.21,.061,4.297,4.367,brass,bronze)
       }
     }
     if(k===1||k===2){
       const f=s;
       const step=span/10;
       for(let j=0;j<10;j++){
         const a=f*(1.97+j*step),b=a+f*step,c=j%2?color:0xe6d5a6;
         quad([a,3.805,-v-3.263],[a,3.434,-v-3.985],[b,3.434,-v-3.985],[b,3.805,-v-3.263],c);
         box((a+b)*.5,-v-3.985,step,.036,3.211,3.437,c)
       }
     }
     const post=s*(u-1.08);
     box(post,-v-1.7,.664,.683,.138,.459,ink);
     box(post,-v-1.7,.591,.608,.458,.559,brass,bronze);
     box(post,-v-1.7,.629,.624,3.312,3.584,wood);
     box(post,-v-1.7,.79,.692,3.582,3.71,brass,bronze);
     if(k===0||played){
       const off=s*(u-2.28),Z=-v-2.165;
       for(let i=0;i<6;i++)box(off+i*.275*s,Z,.093,.124,5.429,7.55,0x763c25);
       box(off+.682*s,Z,1.71,.158,7.42,7.54,glow,light)
     }
   }
   if(played){
     // Price and the location of the free table are readable from the walk.
     for(const s of [-1,1]){
       const x=3.41*s,c=cos(.66),b=s*sin(.66),Z=-v-1.1;
       const edge=(W,D,lo,hi,y,z,tint,m=0)=>box(x+c*y-b*z,Z+b*y+c*z,W,D,lo,hi,tint,m,s*.66);
       for(const h of [1.245,2.164])edge(.325,1.694,h,h+.066,0,0,brass,bronze);
       for(let j=-3;j<=3;j++)edge(.321,.028,1.29,2.18,0,j*.236,wood);
       edge(.109,.092,.938,1.462,-.24*s,-.83,gold,bronze);
       for(const y of [1,1.38])edge(.246,.082,y,y+.064,-.155*s,-.83,gold,bronze);
       const u=s*4.722,p=-v-.428;
       box(u,p,1.68,.181,1.196,2.611,0x312329);
       for(const f of [-1,1]){
         box(u+f*.815,p-.119,.054,.092,1.21,2.58,brass,bronze);
         box(u,p-.114,1.637,.091,1.863+f*.641,1.926+f*.641,brass,bronze)
       }
       sign(s<0?'吹牛骰':'青梅酒',u,2.135,p-.112,1.185,.37,glow,PI);
       sign(s<0?'三人桌':'12 / 杯',u,1.657,p-.113,1.036,.285,cream,PI)
     }
     for(const f of [-1,1]){
       const x=f*4.512,p=-v-2.703;
       box(x,p,.678,.086,6.217,6.895,0xf6d099,light);
       for(let j=-1;j<=1;j++)for(const d of (f<0?[-1,1]:[-1,0,1])){
         if(f<0&&!j||f>0&&abs(d)!==abs(j))continue;
         box(x+j*.181,p-.069,.087,.087,6.509+.182*d,6.601+.182*d,d?0x6a2119:0xbf3823)
       }
     }
   }
 }
 // Project the name towards a walker coming from either bridge. The
 // main sign above the entrance stays legible from across the street.
 function blade(u,v,k,id,glow,title){
   const x=(id%2?1:-1)*(u-.94),y=k===3?4.506:6.046,z=-v-4.16;
   const caption=[title,'BAR',title,'LIVE','青梅酒'][k];
   box(x,z,.238,2.213,y-.568,y+.568,ironwork);
   for(const s of [-1,1]){
     box(x,z+1.729,.098,2.53,y+.363*s,y+.363*s+.071,umber);
     box(x,z,.275,2.289,y+.539*s-.04,y+.539*s+.04,glow,light);
     sign(caption,x+s*.145,y,z,1.688,.633,glow,-s*half);
     fine(()=>{
       box(x,z+s*1.084,.268,.061,y-.498,y+.498,glow,light);
       for(let i=-3;i<=3;i++)box(x+s*.147,z+i*.295,.043,.072,y-.467,y-.424,amber,light)
     })
   }
 }
 function tavern(w,d,k,title,id){
   const u=w*.5,v=d*.5,top=k===3?4.74:8.05,served=k===4;
   const paint=[0xb99672,0x934836,0xc6baa0,0x523f49,0x633b2d][k];
   const glow=[amber,0xfd7160,neon,0xf369ab,0xffbf59][k];
   const steelBlue=0x3d444b;
   for(const side of [-1,0,1])frontLight(side*w*.32,-v-4.15,9.4,side?.54:.67);
   // 32 cm wall leaves a reveal on both sides of a small breach.
   block(0,0,w,d,-.18,.122,served?0x986b4e:0xc6b39a,paver);
   for(const s of [-1,1]){
     block(s*(u-.16),0,.32,d,.12,top,paint);
     block(s*(u-.33),v-1.3,.64,.64,.12,top,umber);
     box(s*(u+.022),0,.249,d,.22,.68,0x67625d);
     for(const y of [3.62,top-.36]){
       box(s*(u+.042),0,.3,d+.09,y,y+.25,umber);
       box(s*(u+.207),0,.055,d+.09,y+.06,y+.136,glow,light)
     }
     for(const j of [-1,0,1]){
       const Z=j*(d-.77)/3;
       box(s*(u+.027),Z,.126,d/3-1.14,1.01,3.11,0x33474a,15);
       if(k!==3)box(s*(u+.027),Z,.126,d/3-1.14,4.91,7.21,0x3b5355,15);
       fine(()=>box(s*(u+.105),Z,.076,.107,.88,top-.44,umber))
     }
     const span=u-1.97;
     block(s*(1.97+span*.5),-v,span,.32,.1,.95,paint);
     block(s*(1.97+span*.5),-v,span,.32,.95,3.51,0x40616b,15);
     for(let i=0;i<=3;i++){
       const x=s*(1.97+span*i/3);
       block(x,-v,.25,.41,.12,3.68,umber);
       fine(()=>box(x,-v-.229,.103,.066,1.06,3.49,0xb68151,bronze))
     }
     block(s*(u-1.08),-v-1.7,.52,.52,0,top-.18,umber);
     const patio=s*(u-3.23);
     tableSet(patio,-v-1.94,k===2||k===4);
     for(const f of [-1,1])tavernSeat(id,patio+f*1.04,-v-1.94,-f*half,title+' · 门前小坐',.073);
     if(served&&s<0)diceTable();
     else tableSet(s*(u-(s>0&&k!==3?4.34:3.28)),-v+2.66,false);
     const hedge=s*(u-3.58);
     block(hedge,-v-3.87,3.87,.686,.081,.49,0xada389);
     box(hedge,-v-3.87,3.92,.721,.49,.575,edges);
     fine(()=>{
       for(let j=-2;j<=2;j++){
         const a=hedge+j*.71;
         drum(a,-v-3.87,.57,1.103+.17*sin(a),.327,.402,j%2?0x426a45:0x357653,0,6);
         for(const f of [-1,1]){
           const y=1.23+.12*sin(2.7*j+u);
           quad([a-.16,.63,-v-3.93],[a+f*.41,1.16,-v-4.13],[a+f*.56,y+.23,-v-3.95],[a+.12,.86,-v-3.77],0x67944c);
           if(j%2)box(a+f*.154,-v-4,.16,.14,y-.11,y+.05,k%2?0xffbb68:0xe45a65)
         }
       }
     })
   }
   block(0,v-.16,w,.32,.12,top,paint);
   box(0,v+.024,w+.14,.17,3.61,4.04,umber);
   if(k!==3)for(let j=-2;j<=2;j++){
     box(j*(w-.73)/5,v+.046,w*.16,.107,4.87,7.03,0x40535d,15);
     fine(()=>box(j*(w-.73)/5,v+.136,.085,.122,4.85,7.12,umber))
   }
   block(0,-v,w,.54,3.51,4.02,umber);
   const floor=k===3?4.46:4.11;
   if(k===3)block(0,0,w,d,floor-.3,floor,0x987150);
   else{
     const left=u-2.71,right=u-.32,lane=(right+left)*.5;
     const start=2.21-v,end=v-2.42,len=end-start,count=17;
     block((left-u)*.5,0,left+u,d,floor-.3,floor,0x987150);
     block(lane,-v+1.105,right-left,2.21,floor-.3,floor,0x987150);
     block(lane,v-1.21,right-left,2.42,floor-.3,floor,0x987150);
     for(let i=0;i<count;i++){
       const y=.122+(floor-.122)*(i+1)/count;
       block(lane,start+len*(i+.5)/count,right-left,len/count+.006,y-.28,y,0x945d3b);
       fine(()=>box(lane,start+len*i/count,right-left,.043,y-.053,y+.005,amber,light))
     }
     block(left-.07,(start+end)*.5,.15,len,floor,floor+1.06,umber);
     block(lane,start-.043,right-left,.13,floor,floor+1.06,umber);
     rod([left-.07,floor+1.1,start],[left-.07,floor+1.1,end],.074,gold,bronze);
     for(const n of [-1,1]){
       const x=n*(u-6.07);
       block(x,v-1.18,2.91,1.34,floor,floor+.44,0x743e39);
       block(x,v-.58,2.91,.31,floor+.44,floor+.98,0x884738);
       block(x,v-2.72,2.31,.91,floor,floor+.55,umber);
       fine(()=>bottles(x,v-2.71,1.73,floor+.55,5,1))
     }
   }
   box(0,-v-1.52,w+.15,3.38,3.74,3.988,k===3?steelBlue:umber);
   box(0,-v-3.234,w,.121,3.83,3.924,glow,light);
   if(k!==3){
     for(const s of [-1,1])block(s*(u+1.43)*.5,-v,u-1.43,.32,4.11,7.72,0x4a5965,15);
     block(0,-v,2.86,.32,6.91,7.72,umber);
     block(0,-v-1.05,w,2.53,3.984,4.275,0x553629);
     block(0,-v-2.28,w,.174,4.26,5.26,0x563e34);
     block(0,0,w,d,top-.31,top,paint);
     for(let j=-3;j<=3;j++){
       if(!j)continue;
       const x=j*(w-.68)/6;
       block(x,-v-.24,.26,.38,4.11,top,umber);
       if(j%2===0)box(x,-v-1.7,.31,.32,4.21,7.61,0x9f4930)
     }
     if(k===0||k===4) eave(0,0,d+3.25,w+1.31,top,2.02,half);
     else{
       box(0,0,w+.78,d+.88,top,top+.39,steelBlue);
       box(0,-v-1.41,w+.59,2.99,7.73,8.07,steelBlue);
       if(k===2)for(let i=-3;i<=3;i++)box(i*w/7,0,1.16,2.16,top+.4,top+1.19,stone)
     }
   }
   const y=k===3?4.32:6.56,Z=-v-(k===3?3.32:2.46);
   if(k!==3)for(const s of [-1,1]){
     box(s*4.07,Z,.136,.17,5.08,7.71,umber);
     box(s*4.07,Z+.47,.136,1.1,7.5,7.65,umber)
   }
   box(0,Z,min(11,w-.65),.21,y-.83,y+.85,0x2d2527);
   sign(title,0,y,Z-.13,title.length*1.36,1.24,glow,PI);
   blade(u,v,k,id,glow,title);
   for(const s of [-1,1])box(0,Z-.151,9,.055,y+.74*s,y+.74*s+.057,glow,light);
   for(let i=0;i<9;i++){
     const x=(i-4)*(w-1.42)/8;
     const y=3.008+.076*cos(i*2);
     if(k===0||k===4||k===1){
       const l=-v-2.86;
       drum(x,l,y-.203,y+.177,.242,.254,0xf3461e,light,8);
       fine(()=>{
         box(x,l,.028,.028,y+.32,3.756,steel);
         drum(x,l,y+.177,y+.311,.254,.121,0xff7542,light,8,1,false);
         drum(x,l,y-.316,y-.203,.114,.242,0xd63e23,light,8,1,false);
         for(const f of [-1,1]){
           drum(x,l,y+.306*f-.03,y+.306*f+.03,.132,.132,gold,bronze,8);
           drum(x,l,y+.172*f-.011,y+.172*f+.011,.265,.265,0xa63826,bronze,8,1,false)
         }
         drum(x,l,y-.538,y-.327,.044,.026,0xf8ac3a,light,5)
       })
     }else box(x,-v-3.24,.286,.228,3.39,3.72,glow,whiteLight)
   }
   fine(()=>shopfront(w,v,k,glow));
   counter(w,d,served);
   if(served){
     lounge();
     for(const s of [-1,1]){
       const x=s*3.41;
       block(x,-v-1.1,.24,2.23,.12,2.52,0x925f38,0,s*.66);
       box(x,-v-1.12,.258,1.51,1.31,2.18,0x394752,15,s*.66)
     }
   }
 }
 function* bars(){
   for(let i=0;i<fronts.length;i++){
     const [x,z,a,w,d,title,k]=fronts[i];
     site(k===4?194:260+i,k===4?'九眼桥酒吧街 · 江风酒馆':title,x,z,w+1.57,d+12,a,11,183,980);
     model.paved=true;
     patch(0,-1.92,w+1.32,d+6.17,.073,0xae9a82,paver);
     if(k===4)mark(194,model.name,'九眼桥酒吧街','进门靠窗玩吹牛骰，吧台有青梅酒。',6.5,0,-10.86,[-11.59,-22.15,4,-1.99,3.35,-3.81,56],.071,.057);
     unit(31+i,()=>tavern(w,d,k,title,31+i),rect(0,0,w,d));
     yield
   }
   site(272,'丝管路 · 酒吧街牌楼',1197.72,-10984.24,12.4,3.4,-.7756,6.4,157,875);
   model.shortPanels=true;
   unit(52,()=>musicSign(0,0),rect(0,0,10.5,.5));
   yield;
   site(273,'丝管路 · 音乐大篷车',1059,-11085,16,9,.32,6,157,875);
   unit(53,()=>bus(0,0),rect(0,0,11.6,2.9));
   yield
 }
