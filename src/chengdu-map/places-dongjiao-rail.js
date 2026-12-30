// The retired 1519 and the two green coaches have separate repair
// addresses. Narrow-gauge visual detail is confined to the close mesh.
function faceDisk(x,y,z,r,tint,a=0,segments=12){
 const C=cos(a),S=sin(a);
 const p=b=>[x+r*C*cos(b),y+r*sin(b),z+r*S*cos(b)];
 for(let j=0;j<segments;j++)quad([x,y,z],p(twice*j/segments),p(twice*(j+1)/segments),null,tint)
}
function wheels(x,z,axles,powered=false){
 for(const [u,r] of axles){
   const h=.213+r;
   for(const s of [-1,1]){
     const v=z+s*1.093;
     rod([x+u,h,v],[x+u,h,v+s*.239],r,iron,0,12);
     faceDisk(x+u,h,v+s*.241,r,0xb7ae95);
     faceDisk(x+u,h,v+s*.263,r*.893,powered?0xb43729:0x424647);
     fine(()=>{
       const Z=v+s*.287;
       if(powered)for(let j=0;j<6;j++){
         const a=j*PI/6,D=r*.853*cos(a),H=r*.853*sin(a);
         rod([x+u-D,h-H,Z],[x+u+D,h+H,Z],.048,0x5d2422)
       }
       faceDisk(x+u,h,Z+s*.036,r*.281,powered?0xe04129:0x858381,0,8)
     })
   }
 }
}
function engine(x,z){
 const vermilion=0xc53322,enamel=0x202d30;
 block(x,z,17.92,2.82,.39,1.46,0x192327);
 block(x-6.32,z,3.49,3.24,1.46,3.91,enamel);
 block(x-14.04,z,6.88,2.92,.65,3.35,enamel);
 box(x-14.17,z,6.42,2.68,3.33,3.58,0x161e1d);
 block(x-9.72,z,2.04,2.57,.57,1.21,iron);
 block(x-17.74,z,.685,.42,.82,1.09,iron);
 for(const f of [-1,1]){
   box(x-14.08,z+f*1.48,6.68,.075,1.221,1.302,cream);
   for(let j=-3;j<=3;j++)box(x-14.08+j*.929,z+f*1.5,.109,.108,1.421,3.344,0x263939)
 }
 box(x-6.14,z,4.16,3.6,3.91,4.15,0x111b20);
 rod([x-4.73,2.56,z],[x+8.39,2.56,z],1.23,enamel,0,20);
 hit(x+1.88,z,12.98,2.28,1.42,3.71);
 faceDisk(x+8.41,2.56,z,1.23,0x111819,-half,20);
 faceDisk(x+8.465,2.56,z,1.056,0x263538,-half,20);
 for(const j of [-2.22,1.93,4.88,7.18]){
   const r=j>6?.369:.515,h=j>6?4.46:4.06;
   drum(x+j,z,3.46,h,r,r+.106,0x1b262a,0,10);
   drum(x+j,z,h-.121,h,r+.167,r+.167,0x485047,0,10)
 }
 for(const s of [-1,1]){
   const v=z+s*1.41;
   box(x-6.19,z+s*1.64,2.73,.095,2.46,3.63,0x405a66,mirrorGlass);
   box(x-6.22,z+s*1.71,.095,.12,2.46,3.63,iron);
   box(x-6.19,z+s*1.645,2.16,.09,1.76,2.38,vermilion);
   sign('1519',x-6.19,2.068,z+s*1.7,1.59,.483,lemon,s>0?0:PI);
   box(x+1.39,v,14.15,.438,1.41,1.63,0x333839);
   box(x+1.48,v+s*.219,14.32,.071,1.399,1.494,cream);
   rod([x-4.8,2.44,v],[x+6.15,2.44,v],.121,smoke,0,8);
   rod([x-3.87,1.05,v+s*.19],[x+4.15,1.05,v+s*.19],.086,0xb98b60);
   rod([x+.09,1.05,v+s*.178],[x+5.81,1.64,v+s*.178],.12,0xcbbea4);
   block(x+6.03,v,.61,.35,.68,1.76,enamel);
   // Flared side deflectors and handrails around the lamps.
   box(x+6.9,v,3.31,.109,1.6,3.85,0x202d34);
   fine(()=>{
     for(let i=0;i<6;i++)box(x+6.94,v+s*.068,3.16,.044,1.72+i*.35,1.78+i*.35,0x475154);
     for(let i=0;i<7;i++){
       const u=x-4.1+1.54*i;
       rod([u,2.32,v],[u,1.65,v],.043,smoke);
       rod([u,2.44,v],[u,3.23,z+s*1.014],.041,smoke)
     }
   })
 }
 wheels(x,z,[[-16.64,.419],[-15.53,.419],[-12.34,.419],[-11.25,.419]]);
 wheels(x,z,[[-8.71,.45],[-6.52,.47],[-4.05,.79],[-2.28,.79],[-.51,.79],[1.26,.79],[3.03,.79],[5.32,.47],[7.52,.45]],true);
 for(let j=0;j<12;j++){
   const edge=k=>{
     const a=(k/12-.5)*1.36;
     return [x+8.5,2.61+1.562*cos(a),z+1.562*sin(a)]
   };
   rod(edge(j),edge(j+1),.176,vermilion)
 }
 sign('东方红',x+8.71,4.032,z,1.56,.43,0xffcc53,-half);
 for(const y of [2.72,3.54]){
   rod([x+8.41,y,z],[x+8.81,y,z],.239,smoke,0,10);
   faceDisk(x+8.839,y,z,.241,0xbab298,-half,12);
   faceDisk(x+8.845,y,z,.168,lemon,-half,12);
   faceDisk(x+8.849,y+.041,z-.045,.073,0xfffee0,-half,8)
 }
 box(x+8.625,z,.39,1.15,2.09,2.489,vermilion);
 sign('1519',x+8.84,2.298,z,.956,.342,cream,-half);
 block(x+8.9,z,.27,3.58,.81,1.19,vermilion);
 box(x+8.81,z,.2,2.12,1.18,1.963,vermilion);
 const crest=a=>[x+8.932,1.605+.253*sin(a),z+.253*cos(a)];
 for(let i=0;i<12;i++)rod(crest(-.82+i*.39),crest(-.82+(i+1)*.39),.042,cream,0,5);
 for(const f of [-1,1]){
   box(x+8.946,z,.044,.259,1.523+f*.131,1.57+f*.131,cream);
   rod([x+8.627,1.536,z+1.378*f],[x+8.522,2.638,z+1.378*f],.035,stonework);
   rod([x+8.522,2.638,z+1.378*f],[x+8.491,2.914,z+.823*f],.035,stonework);
   faceDisk(x+9.052,1.02,z+f*1.322,.139,stonework,-half,8)
 }
 box(x+8.955,z,.054,.074,1.41,1.69,cream);
 box(x+9.07,z,.34,.39,.76,1.13,iron);
 fine(()=>{
   for(let j=-7;j<=7;j++){
     const v=z+j*.178;
     rod([x+8.79,.934,v],[x+9.41,.29,v*1.12-z*.12],.062,vermilion)
   }
 });
 box(x+9.32,z,.1,3.1,.21,.32,vermilion)
}
function coach(x,z,f){
 const bottle=0x35543f,lining=0xd59f35,gunmetal=0x1d3026;
 const door=x+f*8.55;
 block(x,z,21.66,2.89,.72,1.35,gunmetal);
 box(x,z,21.49,2.83,1.35,1.386,0x99663f);
 block(x,z,21.8,3.08,3.85,4.11,0xb8b9aa);
 for(const s of [-1,1]){
   const u=x+s*10.64;
   block(u,z,.22,3.06,1.346,3.86,bottle);
   box(u+s*.174,z,.187,1.01,1.39,3.46,iron);
   box(u+s*.271,z,.044,.8,2.18,3.15,glass,pane);
   const v=z+s*1.43;
   const split=s<0?1.14:0;
   for(const k of [-1,1]){
     const end=x+k*10.7,len=abs(end-door)-split;
     if(len<.05)continue;
     const a=(end+door+k*split)*.5;
     block(a,v,len,.19,1.35,3.86,bottle);
     for(const y of [1.75,3.43])box(a,v+s*.11,len,.056,y,y+.088,lining)
   }
   if(s<0)block(door,v,split*2,.197,3.6,3.87,bottle);
   for(let i=-4;i<=4;i++){
     const a=x+i*1.661;
     box(a,v+s*.123,1.324,.073,2.06,3.245,0xa99a77);
     box(a,v+s*.183,1.199,.063,2.124,3.183,0x3d5355,15);
     box(a,v-s*.121,1.214,.064,2.123,3.179,0x405a61,pane);
     fine(()=>{
       box(a,v+s*.219,1.214,.032,2.759,2.806,0x777975);
       box(a-.49,v+s*.234,.15,.033,2.146,3.16,0xcabf9f)
     })
   }
   for(let i=0;i<4;i++)box(x+(i-1.5)*4.93,z+s*.87,1.13,.371,4.1,4.246,0x746f63);
 }
 for(let j=-3;j<=3;j++){
   const a=x+j*2.11;
   block(a,z+1.02,.94,.601,1.36,2.08,0x79533a);
   box(a,z+1.02,.995,.671,2.08,2.14,0xc68952);
   drum(a+.19,z+.86,2.14,2.35,.095,.124,lemon,0,6);
   box(a,z,.561,.164,3.74,3.85,warm,whiteLight)
 }
 coachCafe(x,z,f);
 wheels(x,z,[[-9,.432],[-7.57,.432],[7.57,.432],[9,.432]]);
 // Facing stairways and a separate landing per coach prevent a broken
 // carriage from stranding a visitor on an invisible shared staircase.
 const a=x+f*9.34,V=z-2.44;
 block(a,V,3.12,1.79,1.076,1.35,bottle);
 for(let i=0;i<7;i++){
   const h=1.35-.178*i,u=a-f*(1.739+i*.39);
   block(u,V,.393,1.658,h-.196,h,bottle);
   box(u-f*.157,V,.057,1.66,h,h+.017,lemon)
 }
 for(const s of [-1,1]){
   const v=V+s*.801;
   rod([a-f*1.57,2.23,v],[a-f*4.33,.96,v],.052,gunmetal);
   for(let i=0;i<4;i++)box(a-f*(1.67+i*.817),v,.073,.073,1.28-i*.362,2.192-i*.37,gunmetal)
 }
 box(a,V-.803,3.14,.109,2.174,2.267,bottle)
}
function platform(x,z){
 for(let i=-16;i<=16;i++){
   const u=x+14.4+i*2.36;
   if(abs(i)%4===0)block(u,z,.429,2.41,-.06,.179,0x5f4a37);
   else box(u,z,.34,2.37,.04,.149,0x5f4a37);
   fine(()=>box(u+1.18,z,.28,2.37,.04,.15,0x574232))
 }
 for(const f of [-1,1]){
   box(x+14.4,z+f*.74,78,.147,.139,.217,0x6e6259,bronze);
   box(x+f*1.21,z-4.56,.13,.126,.057,2.65,cream);
   hit(x+f*1.21,z-4.56,.13,.126,0,2.65)
 }
 block(x,z-4.56,2.59,.111,.71,2.76,cream);
 for(const s of [-1,1]){
   const v=z-4.56+s*.079,a=s>0?0:PI;
   faceDisk(x,2.248,v,.315,0xb03826,a);
   trim(x,v+s*.022,.94,2.178,.123,cream);
   sign('1519',x,1.534,v,1.02,.254,iron,a);
   quad([x-1.298,2.76,v],[x,3.12,v],[x+1.298,2.76,v],null,cream)
 }
}
function outdoor(x,z){
 for(let i=0;i<4;i++){
   const r=17+i*1.45,y=.314+i*.237;
   for(let k=-10;k<10;k++){
     const a=k*.201,b=a+.201;
     quad(pt(x,z,r,y,a),pt(x,z,r,y,b),pt(x,z,r+1.45,y,b),pt(x,z,r+1.45,y,a),i%2?iron:0x6f5545);
     quad(pt(x,z,r,.05,a),pt(x,z,r,y,a),pt(x,z,r,y,b),pt(x,z,r,.05,b),0x957658);
     const m=(a+b)*.5;
     hit(x+(r+.724)*cos(m),z+(r+.724)*sin(m),1.47,(r+.71)*.202,.043,y,m);
     if(i===3){
       quad(pt(x,z,r+1.45,.08,a),pt(x,z,r+1.45,.08,b),pt(x,z,r+1.45,y,b),pt(x,z,r+1.45,y,a),0x745d4c);
       if(k%4===0){
         const u=x+(r+.65)*cos(m),v=z+(r+.65)*sin(m);
         block(u,v,.33,.33,y,5.53,iron);
         box(u,v,.48,.48,5.41,5.89,lemon,light)
       }
     }
   }
 }
 for(let j=0;j<4;j++)ring(x,z,.088,5+j*2.2,5.21+j*2.2,j%2?0xa68355:cream,0,36)
}
function* locomotiveSquare(){
 zone(150,'火车头广场',104,120,244,145,22);
 destination(150,'火车头广场','看东方红 1519 号，沿站牌两侧的楼梯上绿皮车。',
   80,165,70,174,3,
   [81,164,2.49,66,2.13,174,51],.074);
 hall(50,36,90,62,17,15.1,'office',[2,0],'红光南街','flat');
 hall(51,58,118,18,36,15.11,'brick',[1,3],'32 号楼','flat');
 hall(52,36,149,62,18,15.17,'office',[0,2],'车站咖啡','flat');
 hall(53,41,131,10,10,10.15,'shop',[2],'','gable');
 hall(54,95,72,15,6.7,8.7,'shop',[2],'创意市集','flat');
 hall(55,95,144,16,32,11.87,'shop',[3,0],'','flat');
 yield;
 hall(56,133,72,27,6.7,8.61,'shop',[2],'东山','gable');
 hall(57,181,98,9,23,9.73,'brick',[1],'','flat');
 hall(58,141,136,41,20,11.27,'works',[0,1],'东山艺术馆','vault');
 unit(59,153,63.5,2.5,25,(x,z)=>entry(x,z,-half));
 unit(60,190,136,44,44,outdoor,'#917559');
 paving(189,136,52,53,.058,0xa29485);
 yield;
 unit(15310,61,174,26.5,3.17,(x,z)=>engine(x+4.5,z),'#3c484d');
 unit(61,14.21,174,21.66,3.04,(x,z)=>coach(x,z,1),'#547862');
 unit(62,36.55,174,21.66,3.04,(x,z)=>coach(x,z,-1),'#547862');
 unit(63,25.38,174,0,0,platform);
 trees([[11,161.9,8],[40,161.7,8.7],[-3,161,9.7],[16,109,9.2],[41,108,8.6],[36,121,7.8],
   [76,84,8.6,3],[72,102,9.7],[73,136,8.5],[75,151,8.7],[108,97,10],[108,135,11],
   [120,154,10.4],[137,153,8.1,4.3],[159,168,8.5],[181,173,9.5],[205,164,7.2],[212,93,8.9],
   [192,85,9.8],[175,90,8.1],[143,78,8.4],[126,77,8.8],[90,176,10.1],[106,170,10.3],[116,177,9.9]]);
 stationSide();
 yield;
 marketStreet();
 yield
}
