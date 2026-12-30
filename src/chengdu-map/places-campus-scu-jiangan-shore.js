// An independent, smaller stone bridge closes the walking loop at the
// north end. The handrail, deck and route use the same sampled parabola.
function whiteBridge(){
 const x=-158,z=-288.55,a=-36*deg,H=2.6,e=31.5,D=3.84;
 const F=frame(x,z,a),pos=(u,v)=>[x+u*cos(a)-v*sin(a),z+u*sin(a)+v*cos(a)];
 const p=(u,v,y)=>{const [X,Z]=F.pos(u,v);return [X,y,Z]};
 const rise=u=>.095+H*(1-(u/e)**2);
 const route=[[-7702.8,-1874.7,0],[...point(west,-205,-260),0]];
 unit(1,()=>{
   const n=24;
   for(let j=0;j<=n;j++){
     const u=(j*2/n-1)*e,w=e*2/n,v=u+w,h=rise(u),t=rise(v);
     route.push([...point(west,...pos(u,0)),h]);
     for(const s of [-1,1]){
       const q=s*D;
       F.bar(u,q,.258,.29,h-.164,h+1.087,0xd4cfc0);
       F.bar(u,q,.366,.381,h+1.068,h+1.226,ivory);
       fine(()=>F.bar(u,q,.214,.232,h+1.222,h+1.357,paper));
       if(j===n)continue;
       hit(...F.pos((u+v)*.5,q),w+.02,.244,min(h,t)-.06,max(h,t)+1.04,a);
       for(const y of [.37,.918,1.021])rod(p(u,q,h+y),p(v,q,t+y),.088,ivory);
       for(let i=1;i<5;i++){
         const y=h+(t-h)*i/5;
         F.bar(u+i*w/5,q,.09,.145,y,y+.98,paper)
       }
       const underside=l=>rise(l)-.779-2.54*(l/e)**6;
       const A=p(u,q,underside(u)),B=p(v,q,underside(v));
       quad(A,p(u,q,h),p(v,q,t),B,0xcec5b5);
       rod(A,B,.166,ivory);
       if(s===1)quad(A,p(u,-q,underside(u)),p(v,-q,underside(v)),B,0x968d82)
     }
     if(j===n)continue;
     const A=p(u,-D,h),B=p(u,D,h),C=p(v,D,t),E=p(v,-D,t);
     quad(A,B,C,E,0xc7beb0,paver);
     roofShape(...F.pos((u+v)/2,0),w,D*2,min(t,h),a)(A,B,C,E)
   }
   for(const s of [-1,1]){
     const u=s*(e-4.8);
     F.wall(u,0,2.03,D*2,-3.61,-.55,0xb1afa4);
     F.wall(u,0,3.23,D*2+.39,-1.21,-.52,ivory)
   }
 },[pos(-e,-D),pos(e,-D),pos(e,D),pos(-e,D)]);
 const eastEnd=pos(e,0);
 trail(5.8,[[-234,-259],[-205,-260],pos(-e,0)]);
 for(const q of [-1,1]){
   // Turn on a stone apron so the diagonal trail has no grass notch.
   slab(...pos(q*(e+1.83),0),3.9,7.72,.083,0xbba992,paver,a);
   for(const t of [-1,1])bed(...pos(q*(e+4.93),t*6.51),5.16,1.54,a,0xe2b858)
 }
 route.name='江安白石桥';walks.push(route);
 return eastEnd
}
// A low grass hill. The same sloping facets take footsteps and sight
// lines, including the shallow saddle at the northern end.
function knoll(){
 const x=-111,z=-383,n=24,w=34,d=38;
 const [u,v]=at(x,z),cap=roofShape(u,v,2*w+3,2*d+3,0,0);
 const p=(i,t)=>{
   const a=i*twice/n,r=(.929+.065*sin(a*3))*(1-t);
   return [u+w*cos(a)*r,.046+7.17*t*(1.7-.7*t)+.697*t*(1-t)*sin(a*4),v+d*sin(a)*r]
 };
 for(let i=0;i<n;i++)for(let j=0;j<5;j++){
   const A=p(i,j/5),B=p(i+1,j/5),C=p(i+1,(j+1)/5),D=p(i,(j+1)/5);
   quad(A,B,C,j===4?null:D,j<2?0x688e45:0x7d9c51,grass);
   cap(A,B,C,D)
 }
 for(const [i,h] of [[1,9],[3,8],[4,11],[6,9],[8,8],[9,11],[14,9],[17,8],[19,10],[20,12]]){
   const [x,y,z]=p(i,.42+.12*cos(i));
   drum(x,z,y-.49,y+4.14,.24,.16,0x614737,0,5);
   diskHit(x,z,.21,y-.3,y+4.13);
   drum(x,z,y+2.42,y+h*.677,1.98,3.41,0x386035,0,6);
   drum(x,z,y+h*.676,y+h,3.39,.72,i%3?0x60913f:0x487039,0,6)
 }
}
function reeds(x,z,X,Z,n){
 for(let j=0;j<n;j++){
   const t=(j+.5)/n,[u,v]=at(x+(X-x)*t,z+(Z-z)*t);
   const r=.8+.37*cos(j*12.137),y=-.28+.62*sin(j*62.13);
   drum(u,v,-1.29,y,r,.267*r,j%3?0x779748:0x829b53,0,5,.93);
   fine(()=>{
     for(let i=0;i<5;i++){
       const a=4.63*i+7.31*j;
       const b=[u+r*cos(a),y+.6+.21*sin(i),v+r*sin(a)];
       quad([u-.144,-1.22,v],[u+.159,-1.22,v+.071],b,null,0x99a754)
     }
   })
 }
}
function stones(x,z,X,Z,n){
 // Vary both height and depth at the water line. Keep the top of the
 // low stones below the walking threshold and the clear bank open.
 for(let i=0;i<n;i++){
   const t=(i+.5)/n,d=.243*sin(i*7.92),h=.093+.141*cos(i*4.66);
   const [u,v]=at(x+(X-x)*t+d,z+(Z-z)*t-d*.62);
   const w=.581+.127*cos(i*6.55),c=[0xc1ae95,0x947e63,0xad9a83,0x928b77][i%4];
   drum(u,v,-1.31,h-.136,w*.91,w,c,0,6,.86);
   drum(u,v,h-.136,h,w,w*.739,c,0,6,.86);
   if(i%5<2)fine(()=>{
     for(let k=0;k<5;k++){
       const a=k*2.39+i;
       quad([u-.141,h-.13,v],[u+.14,h-.12,v+.075],
         [u+.517*cos(a),h+.381+.27*sin(i*2.98+k),v+.361*sin(a)],null,k%2?0x759447:0x667e36)
     }
   })
 }
}
function* shores(){
 district('白石桥与不高山',west,-42,-324,409,369,24);
 const eastEnd=whiteBridge();
 yield;
 knoll();
 const walk=[eastEnd,[-115,-333],[-81,-382],[-45,-414],[4,-434],[58,-428],[110,-401],[156,-374]];
 trail(4.72,walk);
 link('不高山南麓',west,...walk);
 trail(3.18,[[-45,-414],[-60,-440],[-68,-465]]);
 link('不高山北坡',west,[-45,-414],[-60,-440],[-7583.1,-2130.4,0]);
 row(-153,-398,-158,-346,8,15);row(-80,-413,-52,-453,9,17,2);
 row(-216,-269,-193,-291,8,14,2);row(-211,-243,-188,-226,8,13,1);
 row(-142,-327,-157,-352,8,13,1);
 row(-60,-464,14,-480,8.6,14);row(27,-468,122,-456,7.9,15,2);
 row(5,-441,60,-436,10,12);row(-15,-416,47,-421,8.45,16,2);
 row(64,-415,112,-391,7.6,14,2);row(73,-425,132,-394,8,13);
 row(-88,-346,-97,-306,8,11,0);row(-106,-273,-79,-219,9.1,16,2);
 row(-68,-211,-71,-168,8,13);row(-85,-182,-91,-143,8,15,2);
 row(-106,-117,-110,-44,8,17,2);row(-99,-81,-100,-24,9,11);
 row(-77,-360,-53,-395,8,15,2);
 row(-31,-56,-16,-30,7,10,1,.3);row(68,-340,99,-341,8.5,14,2,.3);
 row(103,-338,123,-319,8.65,12,1,.28);
 for(const [x,z,a] of [[-69,-389,-.7],[-11,-424,-.34],[38,-426,.08],[94,-405,.47]])bench(x,z,a);
 reeds(-25,-402,8,-413,19);reeds(-84,-278,-70,-240,22);reeds(-54,-166,-77,-135,15);
 for(let i=0;i<97;i++)lotus(41+21*sin(i*7.98),-392+8*cos(i*25.547),.5+.341*sin(7*i),i);
 yield;
 district('明远湖',west,198,-203,263,413,24);
 const bank=[[156,-374],[190,-377],[214,-390],[243,-382],[252,-340],[226,-292],
   [217,-272],[242,-231],[232,-202],[204,-190],[176,-176],[160,-151],[157,-130],
   [161,-99],[180,-75],[207,-54],[228,-43],[241.306,-23.223]];
 trail(5.02,bank);
 link('明远湖东岸',west,...bank.slice(0,-1),[-7171.48,-1764.91,0]);
 stop(171,'明远湖','沿水杉小径散步，过不高山和白石桥回西园。',157,-130,54,-120,3,
   [212,-191,36,47,-113,1,64],['江安明远湖','不高山','白石桥','Mingyuan Lake']);
 row(142,-450,219,-454,10,15);row(153,-405,212,-409,9,15,2);
 row(163,-369,189,-370,8.8,11,2,.16);
 row(239,-362,239,-340,7,14,2,.29);
 row(246,-307,230,-264,11,13,2);
 row(232,-251,252,-219,10,15);row(257,-281,285,-247,10,17);
 row(258,-181,280,-150,9,14);
 row(185,-174,229,-186,9,13);row(151,-151,153,-117,7.58,13,2,.3);
 row(158,-95,171,-76,7.7,11,2,.16);
 row(189,-75,207,-61,8,15);row(218,-56,238,-49,7.5,11,2);
 row(190,-52,212,-45,8,11,1,.11);
 for(const [x,z,a] of [[206,-390,-.5],[242,-309,2.02],[243,-215,1.84],
     [206,-186,2.68],[166,-155,2.08],[162,-123,1.54],[179,-82,.92],[199,-64,.51]]){
   bench(x,z,a);bench(x+3.11*cos(a),z+3.11*sin(a),a)
 }
 reeds(196,-269,218,-227,19);reeds(159,-76,184,-51,15);
 stones(149,-158,145,-130,32);stones(145,-130,150,-93,44);
 reeds(146,-146,145,-137,16);reeds(146,-121,149,-99,23);
 for(let i=0;i<58;i++)lotus(137+4.7*sin(i*7.58),-123+10*cos(i*3.912),.35+.226*sin(i*2.188),i);
 for(let i=0;i<125;i++)lotus(198+17*sin(i*8.76),-225+10*cos(i*4.629),.5+.327*sin(2*i),i);
 yield;
 district('第一教学楼',west,190,92,289,204);
 const front=[[226,5.77],[211,16],[187,31],[181.38,49.39],[187.067,62.781]];
 trail(7.36,front);link('江安一教北门',west,...front);
 const axis=[191.15,72.4,-23];
 const pt=(x,z)=>point(axis,x,z);
 const angle=-23*deg;
 plaza(...pt(2,-24),73,26,angle,0xc8bba8);
 for(const side of [-1,1]){
   for(const u of [10,22,32])bed(...pt(side*u,-12.7),8.32,1.34,angle,side<0?0xda6355:0xe9be6d);
   for(const u of [10,19,28]){
     if(side===1&&u!==19)continue;
     bench(...pt(side*u,-31.3),angle);
     const [x,z]=pt(side*u,-33.67);
     slab(x,z,3.51,3.54,.086,0x65864b,grass,angle);
     plant(x,z,10.75+1.8*sin(u),1)
   }
   for(const u of [6.54,16.53,26.57,36.58])slab(...pt(side*u,-23.8),.29,25.32,.074,0xa89881,0,angle);
   lamp(...pt(side*33,-29.43))
 }
 row(...pt(43,-25),...pt(72,-25),9,11,1,.37,[217]);
 row(208,23,223,24,8,12,2,.19);
 row(71,83,48,89,8,14,2,.19);
 stones(110,60,129,55,20);stones(129,55,139,44,16);
 const arc=[pt(-79,-17),pt(-60,-17),pt(0,-17),pt(71,-17),[268,18],[292,-11],[304,-31]];
 trail(5.31,arc,0xb4b3aa,.079);
 link('江安一教湖边',west,[181.38,49.39],pt(0,-17),...arc.slice(3,-1),[-7112.2,-1787.7,0]);
 const path=[front.at(-1),pt(0,0),pt(0,19.7),pt(0,44),pt(0,80)];
 link('一教风雨连廊',west,...path);trail(6,path.slice(1));
 trail(4.81,[pt(-82,19.7),pt(0,19.7),pt(82,19.7)],0xc7b29b,.079);
 for(const q of [-1,1]){
   const coords=[pt(0,19.7),pt(61*q,19.7),pt(61*q,44),pt(61*q,80)];
   link('一教连廊侧翼',west,...coords);
   trail(5.44,coords.slice(1));
   for(const t of [16.4,29.86]){
     row(...pt(q*10,t),...pt(q*51,t),9,10,1,.19);
     bed(...pt(q*37,t-.95),13.64,1,-23*deg,t<18?0xd1ad41:0xd54c2c)
   }
   for(const t of [18,45])bench(...pt(t*q,26.34),157*deg);
   lawn(...pt(q*30.2,23),44,22.75,-23*deg)
 }
 row(161,17,187,22,9,11,1,.24);row(268,39,293,77,9,15,2);
 row(89,68,114,85,9,13,1);row(87,95,102,140,8,18,2);
 row(174,165,195,156,8,13,0);row(182,168,216,151,9,15,2);
 row(236,144,293,119,9,14);
 for(let i=0;i<65;i++)lotus(32+14*sin(i*4.715),55+9*cos(i*12.409),.42+.264*cos(i*7.78),i);
 stop(172,'江安一教','穿过风雨连廊，沿中厅楼梯上六楼看长桥。',187,31,191.15,72.4,15,
   [122,-35,23,186,64,13,61],['江安第一教学楼','江安一教','川大一教','Jiang’an First Teaching Building'],.216);
 yield
}
