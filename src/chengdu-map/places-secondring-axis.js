 // These are infill pieces. The existing b1208–1212 shopping block and
 // b1225–1232 towers keep their shop, destruction and vehicle addresses.
 function* financialPlaza(){
   zone(88,'交子金融广场 · 交子公园南岸',-550,-4389,219,198,-.018,194,482,3090);
   entry('交子金融广场','天府大道东侧，沿铜色门廊穿过四塔中央的花园街。',-96,0,[-237,-199,139,0,56,0,58],.18,['JFC','交子公园南岸','Jiaozi Financial Plaza']);
   pad(0,0,209,176,0xb5b4aa);
   pad(0,0,205,14,0xe5dac9,paver,.064);
   pad(0,0,21,171,0xd5cbb9,paver,.074);
   // Narrow shops flank the east–west crossing, clear of all four towers.
   for(const side of [-1,1]){
     const x=side*52;
     section(()=>{
       for(const q of [-1,1]){
         const z=11.9*q;
         block(x,z,61,9.6,.04,7.18,0x586f74,mirrorGlass);
         block(x,z,64,11.1,7.18,8.02,0xbe9767,bronze);
         fine(()=>{
           for(let i=-8;i<=8;i++){
             const u=x+i*3.58;
             box(u,z-4.92*q,.32,.33,.05,7.19,0xc2ae7e,bronze);
             box(u,z-4.89*q,2.96,.18,5.34,5.72,i%3?0x974f36:carbon)
           }
         })
       }
       const signX=x+side*31.71;
       block(x,0,63,33.88,8.02,12.63,0x436477,lattice);
       box(x,0,63.64,34.06,12.17,12.49,0xefc897,light);
       cap(x,0,64,34.62,12.63,0x9b8b73);
       screen('~lozenge',signX,10.42,0,18,2.21,-side*half,0x573c2a);
       for(const s of [-1,1]){
         const u=x+s*31.06;
         for(const k of [-1,1])block(u,k*6.4,.68,.68,.04,8.08,copper,bronze);
         fine(()=>{for(let j=0;j<4;j++)
           rod([u,4.66,6.41],[u,7.95,5.92-j*2.11],.12,0xd7b476,bronze)})
       }
     });
     for(const sign of [-1,1]){
       lineTrees(side*89,19*sign,side*89,82*sign,7,8.8);
       pad(side*89,49*sign,4,57,0x73965b,grass,.093);
       lampPost(side*91,21*sign);
     }
     yield
   }
   for(const side of [-1,1]){
     pad(0,42*side,11,44,0x397a79,water,.114);
     for(const k of [-1,1]){
       lineTrees(k*13,side*23,k*13,side*78,7,8);
       for(let i=0;i<5;i++)drum(0,side*(25+i*8),.132,.67+.25*sin(i),.2,.055,0x92d0db,jet,6);
     }
   }
   ring(0,0,.1,9.35,10.22,copper,bronze,26);
   ring(0,0,.101,9.21,9.33,0xffcc74,light,26)
 }
 function* fintech(){
   zone(89,'交子金融科技中心 · 天府大道北段',-525,-4097,242,301,-.018,73.1,517,2450);
   model.paved=true;
   entry('交子金融科技中心','天府大道东侧，三座玻璃坡楼错落排开。穿过水庭，沿橙色旋梯走到二楼连廊。',-94,9,
     [-228,-108,103,-11,24,-7,62],.19,['交子金融梦工场','交子金融梦工厂','三明治楼','三角楼','三角形建筑',
       '交子国际酒店','Jiaozi Fintech Centre','Jiaozi Fintech Center','Jiaozi International Hotel'],{z:9});
   yield* fintechWings()
 }
 function* exchangeHall(){
   zone(90,'成都交易所大厦 · 交子公园北岸',-341,-4824,134,104,.012,160,525,3300);
   entry('成都交易所大厦','从交子公园北岸看银色方塔，走进通高门厅，或沿西侧树行绕到北院。',-22,49,[-171,194,110,-10,65,0,54],.15,['成都证券大厦','交易所大厦','Chengdu Exchange Tower'],{x:-22,z:7});
   pad(2,1,119,98);
   // 160 m main wing, 30 m annex and a public 15 m lobby facing south.
   section(()=>{
     const x=-22,z=1,w=54,d=61;
     block(x,z-8,w,45,.07,15,0x496373,mirrorGlass);
     for(const k of [-1,1]){
       block(x+k*25.66,z+22,2.68,16,0,15,silver);
       for(let i=1;i<=3;i++)block(x+i*k*7.15,z+28,1.04,1.13,0,15,0xc1ae90,bronze);
       block(x+k*12,z+16.8,9,1.35,.04,1.25,stone,marble);
     }
     frontDoor(x,z+30.3,w-4.8,15,0,11.7,0x728d99);
     block(x,z,w,d,15,153,0x56758a,office);
     block(x,z,w,d,153,159.51,0x3e556b,mirrorGlass);
     for(const k of [-1,1]){
       box(x+k*26.8,z,1.62,d+.81,14.72,159.9,ice);
       box(x,z+k*30,7.65,1.46,14.9,159.81,0x3a596c,mirrorGlass);
       box(x,z+k*30.91,1.66,.19,15.1,159.58,0xb8d2dc,whiteLight)
     }
     for(const y of [15.25,59.8,104.3,152.6])box(x,z,54.93,61.91,y-.44,y+.19,silver,bronze);
     cap(x,z,55.18,61.8,159.51,ice);
     porch(x,35,29,0,6.68,0,7);
     screen('~weave',x,10.9,31.68,19.45,2.42,0,0x344854,silver);
     fine(()=>fins(x,z,54.28,61.19,15,159.72,14,ice,.34))
   });yield;
   section(()=>{
     block(34,-5,44,54,.02,28.9,0x6c8789,lattice);
     for(let i=0;i<5;i++)box(34,-5,44.5,54.59,i*5.7+5,i*5.7+5.55,pale);
     block(34,-5,45.5,55.23,28.9,30,toneStone);
     porch(34,24,27,0,5.32);
     for(let i=-2;i<=2;i++)block(34+i*8,26,.46,.59,0,27,ice);
     block(34,24.48,44.6,5.75,27,29.99,pale,marble)
   });
   for(const k of [-1,1])lineTrees(k>0?13:-56,-37,k>0?57:-56,k>0?-37:36,k>0?6:9,9);
   for(let j=0;j<4;j++)pocket(10+j*13,39,3.2,7.1,j)
 }
 function* wanDa(){
   zone(91,'锦城万达广场 · 原奥克斯广场',-1273,-3998,356,161,-.018,114,571,2470);
   entry('锦城万达广场','金融城中街分隔东西两馆，从北门走进浅金色中庭，可沿楼梯上楼。',-47,-72,[26,-149,125,11,8,-24,64],.11,['奥克斯广场','成都锦城万达','万达广场成都锦城店','Jincheng Wanda Plaza'],{x:-47,z:-39});
   model.paved=true;
   for(const s of [-1,1]){
     const x=s<0?-47:101,z=-46,w=s<0?94:102,d=34;
     pad(x,z,w+8,d+26,0xd3c9b9);
     patch(x,-69.46,16.89,12.88,.069,0x948d83,paver);
     for(const q of [-1,1]){
       patch(x+8.31*q,-69.46,.191,12.86,.078,0x695e51);
       mallCourts.post(x+6.47*q,-74.24);
       for(let i=0;i<4;i++){
         const u=x+q*(14+(w/2-17)*(i+.5)/4);
         mallCourts.island(u,-70,1.46,6.36+.71*sin(i*7+x),i+1);
         if(i%2===0)mallCourts.seatSlats(u,-72.28,0,3.18)
       }
     }
     fine(()=>{
       for(let i=1;i<=6;i++){
         const v=-63.88-i*1.78;
         patch(x,v,w-1.25,.102,.082,0xe9dfcd);
         for(const q of [-1,1])patch(x+7.16*q,v,.36,.36,.088,0xffdc8d,light)
       }
     });
     section(()=>{
       mallInteriors.space(x,z,w,d,{levels:s<0?4:3,step:5.18,doors:[0,2],portal:10.7,tint:0x687483,trim:0xdac39f});
       const H=s<0?20.72:15.54;
       for(const q of [-1,1]){
         const u=x+q*(w/4+6),span=w/2-12;
         box(u,z-17.4,span,.78,5.31,H,0x967552,bronze);
         fine(()=>{
           const cols=10,rows=s<0?6:4,dx=span/cols,dy=(H-5.31)/rows;
           for(let i=0;i<cols;i++)for(let j=0;j<rows;j++){
             const c=[0xe1c99d,0xb89368,0xc9a470,0xead2a1][(i+2*j)%4];
             trim(u+dx*(i+.5-cols/2),z-17.83,dx-.047,5.33+dy*j,dy-.045,c,bronze)
           }
         });
         if(q===s){
           box(u,z-18.06,14.42,.39,7.24,H-1.71,0x344856);
           for(let i=-7;i<=7;i++){
             const h=(H-9.35)*(.53+.377*cos(i*.48));
             trim(u+i*.89,z-18.292,.824,7.475,h,i%2?0x556f9a:0x88acb8,ribbon)
           }
         }
       }
       // A shallow suspended canopy hangs below the glazed entrance.
       block(x,-66.12,21,6.09,5.049,5.263,0x668291,mirrorGlass);
       box(x,-69.178,21.16,.112,4.981,5.28,0xc7ccc8,bronze);
       box(x,-69.18,21.04,.079,4.91,4.976,0xffe4a7,light);
       for(let i=-4;i<=4;i++){
         const u=x+i*2.43;
         box(u,-66.12,.13,6.21,4.89,5.059,0x46535e);
         if(i%2===0)rod([u,5.26,-68.51],[u,8.94,-63.15],.069,silver,bronze)
       }
       for(const q of [-1,1])block(x+q*11.91,-63.36,.74,.58,.02,H,0xceb583,bronze);
       fine(()=>{for(const q of [-1,1])for(let j=1;j<6;j++)
         box(x+q*j*2.15,-63.29,.14,.22,5.03,H-1.31,silver)})
     });
     yield
   }
 }
