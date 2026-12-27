// Riverside galleries and the stepped research building. The north
// pedestrian bridge spans the old access lane, clear below 5.7 metres.
function researchTower(x,z){
 const {wall,bar,face}=frame(x,z);
 const H=87.4,slateBlue=0x5a6a72;
 for(const f of [-1,1]){
   wall(f*15.28,0,.361,28.8,0,H-1.1,slateBlue,office);
   wall(0,f*14.21,30.21,.368,5.629,H-1.121,0x647582,office);
   for(const s of [-1,1]){
     wall(f*9.664,s*14.21,10.96,.371,0,5.633,grey);
     bar(f*14.603,s*13.63,1.79,1.85,0,H-.132,0x747d7b)
   }
   for(let i=-2;i<=2;i++){
     const q=i*4.411;
     bar(q,f*14.448,.317,.513,5.4,H-.751,0x394f55);
     bar(f*15.495,q,.434,.421,.119,H-.711,0x394f55)
   }
 }
 wall(0,0,30.37,28.27,5.54,5.942,0x858585);
 wall(0,0,31.283,29.658,H-1.36,H,shale);
 wall(0,0,30.52,28.34,-.04,.158,slab,paver);
 for(let i=0;i<10;i++){
   const y=6.12+i*8.83;
   bar(0,0,33.128,30.924,y-.437,y-.161,0x9a362a);
   bar(0,0,33.371,31.121,y-.171,y+.42,0x495359);
   bar(0,0,32.496,30.363,y+.32,y+1.02,0x6f7a7c);
   for(const f of [-1,1])face(0,f*15.421,31.76,y+.022,y+.182,0x2f3f49,0,f<0?PI:0)
 }
}
function museumHall(x,z,w,d,a,name){
 const {wall,bar,face,label,pos}=frame(x,z,a),W=w/2,D=d/2;
 const shell=0x777d7e,side=0x535f62;
 wall(0,0,w-.48,d-.42,-.17,.148,0xc5bfb2,paver);
 wall(0,0,w+.19,d+.16,5.429,5.779,0xd9d3bf);
 wall(0,0,w+.61,d+.74,21.177,21.5,shell);
 for(const s of [-1,1]){
   wall(s*(W-.183),0,.371,d,0,21.238,side,marble);
   wall(0,s*(D-.183),w-.74,.366,5.51,21.22,s<0?0x4d7781:shell,s<0?pane:marble);
   for(const f of [-1,1]){
     wall(f*(W/2+2.06),s*(D-.184),W-4.89,.366,.013,5.54,0x5e7377,pane);
     bar(f*(W-.583),s*(D-.479),1.38,1.121,0,21.707,0x596464)
   }
   bar(0,s*(D+.537),w+1.67,2.383,20.472,21.416,brick);
   bar(s*(W+.239),0,1.925,d+1.2,20.503,21.482,brick);
   wall(s*4.71,D+1.65,.663,3.27,.116,5.12,shell);
   // The lobby has a low mechanical ceiling and a pair of exhibit cases.
   wall(s*6.42,-.681,.341,d-2,.125,5.47,0x9c8f73);
   bar(s*6.15,0,.347,d-3,.64,4.43,0x37434a);
   for(let i=-2;i<=2;i++){
     bar(s*5.87,i*3.57,.221,2.611,.68,3.95,0x634535);
     bar(s*5.54,i*3.57,.717,2.284,.13,.834,0x96866c);
     const [X,Z]=pos(s*5.5,i*3.57);
     drum(X,Z,.864,1.677,.334,.65,i%2?gold:0x578680,bronze,9);
     drum(X,Z,1.676,2.184,.65,.279,i%2?gold:0x578680,bronze,9);
     bar(s*5.312,i*3.57,.617,1.586,5.369,5.426,0xffe7b9,whiteLight)
   }
 }
 for(let i=1,n=round(w/3.42);i<n;i++){
   const u=(i/n-.5)*w;
   bar(u,-D-.237,.248,.588,5.52,20.639,0xadbbbd);
   bar(u,D+.55,.499,1.217,6.7,20.57,0x484f54);
   fine(()=>{
     for(let j=0;j<8;j++){
       bar(u+.49*(j%2),D+1.162,1.41,.184,7.411+j*1.57,7.89+j*1.57,0x91938e)
     }
   })
 }
 wall(0,D+2.321,22.48,5.424,4.891,5.436,0x66554b);
 bar(0,D+2.37,22.94,5.516,5.358,5.911,brick);
 bar(0,D+5.123,18.94,.547,4.32,6.155,0x433534);
 label(name,0,D+5.421,14.73,5.281,1.391,0xffdaa4);
 tiled(...at(x,z),21.467,w+4.51,d+4.432,7.624,w-8.78,a,.244,0x55616a)
}
function* riverMuseum(){
 district('四川大学博物馆',east,446,-463,169,226,91);
 unit(70,()=>researchTower(378,-515));
 unit(71,()=>museumHall(425,-504,54.43,39.78,0,'四川大学博物馆'));
 unit(72,()=>museumHall(467,-451,45.31,26.84,-half,'自然博物馆'));
 unit(73,()=>{
   const {wall,bar}=frame(433,-478.13,-.003);
   wall(0,0,59.02,6.52,6.64,6.99,0x8f8b80);
   wall(0,0,59.67,6.62,10.98,11.35,0x74746c);
   for(const f of [-1,1]){
     wall(0,3.17*f,58.76,.239,6.994,10.97,0x607786,pane);
     wall(24.26*f,0,1.41,4.57,.021,6.67,sand);
     for(let j=-6;j<=6;j++)bar(j*4.15,f*3.116,.283,.721,6.879,11.16,ink)
   }
 });
 unit(74,()=>gate(506.46,-443.1,PI,'四川大学 · 东门',11.26));
 surface(432,-476,35.8,14.76,.079,0xc4b69d);
 row(374,-538,426,-537,9.04,17,1);
 row(355,-512,356,-425,10.42,15,0);
 row(456,-517,470,-498,8.43,13,3);
 row(447,-458,448,-438,8.01,13);
 row(454,-423,485,-423,9.38,12,1);
 walk(488,-451,502.98,-451,4.83);
 walk(486,-422,486,-435,5.62);
 walk(423,-472,439,-470,3.6);
 surface(479,-480,40,5.61,.067,0xab9d8d);
 ribbon(427,-423,427,-470,3.47);
 ribbon(499,-424,499,-463,3.49);
 bikes(461,-425,0,6);
 directory(497,-440,-half,'四川大学博物馆');
 for(const t of [-1,1]){
   lamp(489,-451+t*10);
   bed(489,-451+t*14,7.24,2.12,half)
 }
 stop(145,'四川大学博物馆','川大博物馆','东门 · 锦江岸',491.2,-452,467,-451,18,
   [552,-534,65,436,-469,21,58],['川大博物馆','四川大学博物馆','川大东门','自然博物馆','SCU Museum']);
 yield;
 district('玉章北路',east,494,-302,238,228,39);
 // Keep the public book frontage and its doors. The reading room and
 // terrazzo canopy flank the old footprint instead of occupying its interior.
 unit(75,()=>{
   hall(398.34,-253.11,41.56,8.3,4,half,4,'阅览室',true);
   hall(424.1,-304.55,40.76,11.42,3,0,1)
 });
 unit(76,()=>{
   const {wall,bar,label}=frame(482,-258,-half);
   wall(0,0,39.91,10.49,6.33,6.833,0x8b8c87);
   bar(0,0,40.26,10.77,6.874,7.224,red);
   for(const f of [-1,1])for(const t of [-2,-1,1,2]){
     wall(t*8.41,3.68*f,.825,.827,.017,6.5,grey)
   }
   bar(0,5.228,14.82,.775,5.24,7.21,0x85392e);
   label('文理图书馆',0,5.641,11,6.197,1.435,0xf5dd8f)
 });
 directory(531,-285,half,'文科楼');
 directory(516,-362,half,'滨江楼');
 walk(529,-314,529,-224,3.01);
 ribbon(508,-332,581,-332,3.12);
 bikes(536,-326,0,6);
 boulevard(505.9,-407,505.4,-332,7.31,9.76,18,3);
 boulevard(506,-310,505.22,-209,7.27,9.73,18,3);
 row(452,-332,485,-332,11.63,16,0);
 row(397,-187,408,-187,9.42,13);
 row(526,-305,526,-244,9.4,16,1);
 row(573,-390,588,-352,8.7,16,0);
 row(548,-216,597,-216,10.23,18,1);
 for(let j=0;j<9;j++)lamp(511.41,-190-j*22.25);
 walk(484,-260,501,-260,3.91);
 walk(510,-276,537,-276,3.71);
 bed(522,-266,11,2,half);
 bed(522,-287,11,2,half);
 yield
}
