// The two 1930s halls flank Yuzhang North Road. A deep transom, paired
// stone piers and the different ridge lines distinguish them from the pond.
function heritage(x,z,chem){
 const {wall,bar,face,label,pos}=frame(x,z);
 const L=chem?36.24:38.4,D=chem?10.74:8.46,H=chem?12.87:14.42;
 const red=0x963e36,base=chem?0x4a534e:0xac5f4e,body=chem?0xd9d7c6:0xe8dfcc,flank=chem?5.24:10.32;
 const [u,v]=at(x,z);
 wall(0,0,2*L-.64,2*D-.64,-.093,.127,0xc3b79c,paver);
 wall(0,0,2*L-.21,2*D-.21,4.112,4.408,0xddd3bb);
 wall(0,0,2*L+.22,2*D+.23,H-.274,H,body);
 for(const s of [-1,1]){
   wall(s*(L-.17),0,.347,2*D,.013,H-.275,body);
   wall(0,s*(D-.171),2*L-.68,.344,4.114,H-.274,body);
   for(const q of [-1,1]){
     wall(q*(L/2+1.28),s*(D-.172),L-3.246,.344,0,4.118,base);
     bar(q*(L/2+1.29),s*(D+.035),L-3.234,.31,.013,1.07,red)
   }
   bar(0,s*(D+.127),2*L+.811,.522,4.05,4.377,red);
   bar(0,s*(D+.148),2*L+.279,.49,H-.659,H-.223,red);
   const w=L-flank-1.41;
   for(const f of [-1,1]){
     for(let i=0;i<3;i++)glazing(u+f*(flank+w/2),v+s*(D+.033),s<0?PI:0,w,
       1.27+i*(chem?3.93:4.41),i===0?2.37:chem?2.827:3.09,chem?7:6,chem?0x454944:0x405862,3);
     for(let i=0;i<7;i++)bar(f*(flank+w*i/6),s*(D+.067),.203,.268,4.391,H-.7,chem?0xccc4ae:ivory)
   }
   for(let j=0;j<3;j++)glazing(u+s*(L+.079),v,-s*half,2*D-1.12,1.29+4.17*j,2.42,4)
 }
 // The threshold, gallery boards and floor all belong to this wing.
 for(const f of [-1,1]){
   wall(f*3.64,0,.348,2*D-.82,.12,4.115,0xdacfb8);
   for(const t of [-1,1]){
     bar(f*3.417,t*3.96,.175,5.828,.82,3.32,0x694831);
     bar(f*3.324,t*3.96,.05,5.451,.971,3.173,0xecd9a9);
     for(let j=-2;j<=2;j++)bar(f*3.291,t*3.96+j*.915,.039,.793,1.361,2.37,j%2?0x7c5140:0x52695d);
     bar(f*3.291,t*3.96,.04,4.64,2.56,2.759,brick)
   }
   for(const t of [-1,1])wall(f*3.22,t*(D+.044),.386,.911,.092,4.3,red);
   bar(f*2.94,D+.401,.166,.176,.106,4.347,iron)
 }
 bar(0,0,.796,2*D-.82,4.011,4.106,0xfff5cf,whiteLight);
 if(chem){
   for(const f of [-1,1]){
     wall(f*4.65,D+1.8,2.775,3.819,.03,4.31,base);
     bar(f*4.65,D+3.731,1.549,.131,1.16,3.98,red);
     face(f*4.65,D+3.802,1.137,1.377,3.738,ivory);
     for(let j=0;j<4;j++)bar(f*4.65,D+3.834,.351,.033,1.669+j*.52,1.873+j*.52,ink)
   }
   wall(0,D+1.64,13.25,4.78,4.181,4.692,red);
   bar(0,D+3.91,4.817,.383,3.129,4.361,0xd8c6aa);
   label('化学馆',0,D+4.137,3.43,3.746,1.014,0x5a2722);
   for(let i=0;i<2;i++)glazing(u,v+D+.046,0,10.84,5.29+i*3.861,2.709,3);
   tiled(u,v,H+.118,2*L+3.41,2*D+3.11,7.41,54.17,0,.637);
   // The stepped dormers interrupt both long eaves.
   for(const f of [-1,1])for(const s of [-1,1])for(const a of [13,20,27]){
     const X=u+f*a,Z=v+s*8.1;
     box(X,Z,3.48,4.99,H+.74,H+4.913,0xcdcbbd);
     trim(X,Z+s*2.532,2.43,H+2.71,1.84,ink,mirrorGlass);
     for(const q of [-1,1]){
       const top=[X,H+6.391,Z+s*2.72],edge=[X+q*2.25,H+4.527,Z+s*2.72];
       quad(top,edge,[edge[0],edge[1],Z-s*3.91],[X,H+6.391,Z-s*3.91],shale,shingle);
       quad(top,edge,[X,H+4.56,Z+s*2.72],null,red)
     }
   }
   tiled(u,v+.244,H+.18,25.1,14.37,7.611,20.31,half,.692)
 }else{
   wall(0,D+1.62,21.61,3.721,4.394,H+2.062,body);
   for(const f of [-1,1]){
     wall(f*7.78,D+5.089,1.649,1.714,.024,4.578,0xb48d66);
     wall(f*3.619,D+5.089,.697,1.714,.024,4.578,0xb48d66);
     bar(f*8.091,D+5.151,1.733,2.119,.012,.663,0xb77053)
   }
   wall(0,D+2.843,20.55,6.713,4.367,5.07,red);
   bar(0,D+6.07,21.032,.588,4.61,5.466,red);
   bar(0,D+5.914,6.631,.442,3.317,4.47,0x412821);
   label('校史展览馆',0,D+6.149,5.67,3.957,.853,0xf7d576);
   for(let j=0;j<2;j++)glazing(u,v+D+3.522,0,18.7,6.18+j*4.376,3.084,5,0x324e5a,3);
   for(let j=-2;j<=2;j++)bar(j*3.739,D+3.624,.454,.339,5.452,H+1.474,red);
   for(const s of [-1,1])for(let j=0;j<4;j++)bar(s*(j*2.729+.07),D+5.837,.19,.171,5.014,5.99,red);
   bar(0,D+5.837,20.48,.176,5.906,6.053,red);
   bar(0,0,2*L+1.91,2*D+1.33,H-.214,H+.177,red);
   tiled(u,v,H+.21,2*L+2.51,2*D+1.91,1.878,2*L-6.81,0,.177);
   bar(0,.559,22.424,2*D+5.74,H+1.863,H+2.401,red);
   tiled(u,v+.571,H+2.421,23.781,2*D+6.447,1.791,18.24,0,.58,0xa38354)
 }
}
function bellPavilion(x,z){
 const [u,v]=at(x,z),{wall,bar,label}=frame(x,z);
 wall(0,0,11.42,11.42,-.18,.178,pale);
 wall(0,0,10.31,10.31,.176,.349,paper);
 for(const a of [-1,1])for(const b of [-1,1]){
   wall(3.981*a,3.981*b,.827,.827,.34,.912,grey);
   drum(u+3.981*a,v+3.981*b,.91,5.87,.334,.273,verm,0,6);
   diskHit(u+3.981*a,v+3.981*b,.334,.91,5.87);
   bar(3.981*a,3.981*b,1.243,1.243,5.459,5.919,wood)
 }
 for(const a of [-1,1]){
   wall(a*3.981,0,.488,9.453,5.07,6.26,verm);
   wall(0,a*3.981,9.453,.488,5.07,6.26,verm);
   for(const b of [-1,1])bar(a*3.981,2.48*b,.513,2.659,.34,.731,wood)
 }
 bar(0,4.279,3.136,.183,4.641,5.847,0x3e372b);
 label('钟亭',0,4.381,2.247,5.217,.887,0xffde8f);
 tiled(u,v,6.251,12.61,12.61,3.557,.024,0,.903);
 drum(u,v,9.814,10.471,.383,.136,gold,bronze,8);
 wall(0,0,.31,.31,4.118,5.989,wood);
 drum(u,v,2.464,4.13,1.19,.695,0xb78447,bronze,14);
 drum(u,v,2.467,2.717,1.299,1.29,gold,bronze,14);
 diskHit(u,v,1.23,2.461,4.136)
}
function* lotusGarden(){
 district('听荷池',east,498,-96,232,194);
 pool(1);
 for(const [x,z] of [[411,-62],[585,-59]]){
   lawn(x,z,38,95);
   row(x-13,-99,x-13,-27,10.53,15,0);
   row(x+14,-99,x+14,-29,10.17,16,3)
 }
 for(const f of [-1,1]){
   walk(433,-60+f*46,565,-60+f*46,4.51);
   walk(499+f*62,-108,499+f*62,-12,3.58);
   for(let j=0;j<6;j++){
     const x=448+20.41*j;
     if(j!==3)bench(x,-60+f*49,-f>0?0:PI);
     lamp(x+4.71,-60+f*49.72)
   }
   for(const z of [-95,-78,-49,-28])bench(499+f*65.47,z,f*half)
 }
 walk(389,-62,436,-62,3.77);
 walk(562,-59,609,-59,3.94);
 walk(493,-11,493,-5,5.07);
 walk(434,-115,434,-106,6.68);
 walk(577,-114,577,-90,4.17);
 walk(566,-106,609,-106,3.15);
 walk(390,-106,433,-106,3.15);
 ribbon(411,-107,411,-10,3.06);
 ribbon(584,-97,585,-13,3.01);
 ribbon(392,-7.47,608,-7.53,2.73);
 stripe(434,-118.87,6.17,6.41);
 stripe(577,-118.43,5.74,6.41);
 for(const x of [448,466,518,545]){
   plant(x,-111.78,14.3,x===518?3:1)
 }
 for(const x of [403,433,517,545,582])plant(x,-9.13,13,0);
 for(const z of [-80,-43]){
   shrubs(402,z,410,z,5);
   shrubs(589,z,597,z,5)
 }
 bikes(402,-100.7,.12,7);
 directory(414,-18.8,0,'校史展览馆');
 directory(585,-19.5,0,'化学馆');
 unit(61,()=>bellPavilion(412,-62));
 stop(144,'听荷池','听荷池','钟亭 · 校史展览馆 · 化学馆',489,-13.5,499,-64,2,
   [476,52,49,505,-77,5,61],['川大荷花池','川大化学馆','川大校史展览馆','川大钟亭','Lotus Pond','Chemistry Hall']);
 // Low formal gardens continue the axis down to the paved water edge.
 for(const x of [434,577]){
   for(const t of [-1,1]){
     bed(x+t*18,-127,9.9,1.77,0,0xcc5050);
     plant(x+t*11,-126.54,18,x===577?3:0)
   }
   walk(x,-131,x,-123,6.67)
 }
 unit(62,()=>{
   heritage(434,-145.37,false);
   hall(433,-167.04,22.11,13.4,3,half,4)
 });
 yield;
 unit(63,()=>heritage(577,-145.78,true));
 for(const x of [392,498,516,619]){
   row(x,-177,x,-139,11.73,15,x===498||x===516?3:1)
 }
 row(443,-186,481,-181,9.73,14,0);
 row(529,-181,602,-181,9.81,16,1);
 row(575,-103,600,-103,9.8,17,1);
 row(399,-103,424,-103,8.94,13,0);
 link('听荷西路',[1281.7,-10182.3],[[394,-106],[437,-106],[437,-62],[437,-14],[392,-14]],[1235.3,-10072.3]);
 link('听荷东路',[1496.6,-10096.1],[[606,-106],[561,-106],[561,-59],[561,-14],[606,-14]],[1452.6,-9985.7]);
 link('听荷池北岸',null,[[437,-106],[505,-106],[561,-106]]);
 link('听荷池南岸',[1342.6,-10029.5],[[498,-14],[437,-14]]);
 link('听荷池南岸',null,[[498,-14],[561,-14]]);
 yield
}
