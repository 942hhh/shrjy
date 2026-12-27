// West entrance, surviving masonry sheds and the concert hall fly tower.
function entry(x,z,side,label){
 const C=cos(side),S=sin(side),p=(u,v)=>[x+u*C-v*S,z+v*C+u*S];
 for(const f of [-1,1]){
   block(...p(f*10.52,0),1.47,2.16,.03,8.65,clay,masonry,side);
   block(...p(f*12,0),.43,1.33,.04,7.46,iron,bronze,side);
   box(...p(f*10.52,0),1.7,2.39,8.64,8.93,smoke,0,side);
   box(...p(f*10.52,1.11),.136,.13,.37,7.43,warm,light,side);
   box(...p(f*12,0),.23,.25,7.43,10.3,iron,0,side)
 }
 block(...p(0,0),24.66,1.67,6.62,7.04,iron,0,side);
 box(...p(0,-.562),24.68,.453,9.99,10.27,iron,0,side);
 box(...p(0,.884),24.54,.13,6.66,6.79,warm,whiteLight,side);
 for(let i=-7;i<=7;i++){
   const u=i*1.61;
   box(...p(u,-.602),.143,.16,6.98,10.06,iron,0,side);
   const [X,Z]=p(u-.77,-.604),[A,B]=p(u+.77,-.604);
   rod([X,7.01,Z],[A,9.97,B],.107,iron)
 }
 const [U,V]=p(0,-1.1);
 for(let i=0;i<4;i++){
   const x=(i-1.5)*4.83;
   for(const s of [-1,1])box(...p(x+s*1.67,.51),.094,.11,6.91,10.97,iron,0,side);
   for(const h of [7.51,9.17,10.93])box(...p(x,.52),3.43,.14,h,h+.096,iron,0,side);
   for(let j=0;j<3;j++){
     const [X,Z]=p(x,.893+.065*j);
     sign('东郊记忆'[i],X,9.34,Z,3.86,3.996,j===2?0xfc4a2e:0x6a2423,side)
   }
 }

 box(...p(0,-.921),8.9,.28,7.335,9.351,0x372c22,0,side);
 sign(label,U,8.35,V,6.72,1.633,cream,side+PI)
}
function flyTower(x,z){
 const y=11.83;
 for(const f of [-1,1]){
   block(x,z+f*9.8,70,.36,y,26,0xe7d596);
   block(x+f*34.85,z,.36,19.4,y,26,0xe7d596);
   for(let j=-4;j<=4;j++){
     const u=x+j*7.63,v=z+f*10.11;
     box(u,v,.52,.58,y,26.13,0xc9b37d);
     if(j%2===0){
       box(u+1.83,v,1.53,.71,y,25.3,0x677983,pane);
       for(let k=0;k<5;k++)box(u+1.83,v,1.7,.81,13+k*2.57,13.18+k*2.57,smoke)
     }
   }
   for(let j=-2;j<=2;j++){
     const v=z+j*3.8,u=x+f*35.21;
     box(u,v,.66,.42,y,26,0xc9b27a);
     if(j!==2)box(u,v+1.9,.39,2.72,23.03,24.81,0x4c6067,pane)
   }
 }
 shedRoof(x,z,70.5,20.35,26,0x3485ae,'blue')
}
function* western(){
 zone(146,'西大门',-202,-10,309,176,29,236);
 avenue();
 destination(146,'西大门','从建设南支路进厂，顺中央大道走到成都舞台。',
   -348,66,-335,66,8,[-364,82,7,-335,6,66,61],.22);
 unit(5,-335,66,2.2,25,(x,z)=>entry(x,z,half,'西大门'));
 hall(10,-329,-8,7.6,90,16.4,'brick',[1,3],'红光电子管厂','vault',(x,z)=>{
   for(const f of [-1,1]){
     const wall=facade(x,z,7.6,90,f>0?1:3);
     for(let k=-4;k<=4;k++){
       if(!k)continue;
       const a=k*9.02;
       wall.piece(a,.24,1.48,.34,3.31,15.49,0x495664,pane);
       wall.line(a,.426,.165,3.44,11.84,0xe5b482,bronze)
     }
   }
 });
 yield;
 hall(11,-271,-74,38,22,19.1,'shop',[0],'照相馆','flat');
 hall(12,-215,-74,37,24,12.6,'office',[0],'北街茶社','flat');
 hall(13,-276,1,11,81,8.43,'shop',[1,3],'星光街','gable');
 hall(16,-217,0,64,89,12.48,'works',[0,1,2,3],'国际艺术展览中心','vault');
 yield;
 hall(17,-125,29,89,28,12.08,'works',[0,1,2,3],'东区超级音乐现场','flat',flyTower);
 hall(18,-62,-29,16,28,12.23,'shop',[1,0],'唱片行','flat');
 hall(19,-62,23,16,36,10.78,'shop',[1,0],'展演中心','gable');
 // Roofed avenue between exhibition halls. The copper drops stay out
 // of the central axis and break with their own bridge, not the halls.
 unit(20,-177,17,13,4,(x,z)=>{
   for(const s of [-1,1])block(x+s*5.6,z,.41,.64,.03,6.21,iron);
   block(x,z,13.68,3,6.19,6.59,iron);
   for(const f of [-1,1]){
     block(x,z+f*1.42,13.55,.18,6.59,9.32,0x496377,pane);
     for(let i=-4;i<=4;i++)box(x+i*1.45,z+f*1.53,.13,.19,6.59,9.37,iron);
     box(x,z+f*1.531,13.74,.15,6.25,6.38,warm,light)
   }
   block(x,z,13.81,3.23,9.27,9.58,smoke)
 });
 yield;
 trees([[-343,35,11],[-339,16,9,3],[-339,-6,12.1],[-341,-27,9.3,4],[-338,-48,12],[-337,-76,10.8],
    [-292,27,8],[-291,-11,8.8],[-268,-36,8],[-255,-24,9.3],[-254,20,8.7],[-254,40,9.1],[-183,29,8.7],[-183,-15,8.4],
    [-173,-21,8.1],[-77,16,9.6],[-75,31,8.8]]);
 for(let i=0;i<15;i++){
   const u=-289+15.53*i;
   if([-286,-261,-203,-178,-125].some(v=>abs(u-v)<5))continue;
   trees([[u,54+cos(i),8.9+1.35*cos(.72*i),i%2?0:3.8]])
 }
 yield;
 boulevard();
 yield
}
function streetTables(x,z,side,n){
 const F=facade(x,z,0,0,side);
 for(let j=0;j<n;j++){
   const a=j*4.24,[u,v]=F.point(a,0);
   diskHit(u,v,.63,.05,.86);
   drum(u,v,.072,.79,.134,.081,iron,0,6);
   drum(u,v,.78,.87,.59,.61,0x91603c,0,8);
   for(const f of [-1,1]){
     const [X,Z]=F.point(a+f*.98,0);
     block(X,Z,.54,.53,.071,.53,0x304741,0,F.a);
     box(...F.point(a+f*1.196,0),.12,.53,.51,.96,0x304741,0,F.a)
   }
   if(j%2)continue;
   drum(u,v,.86,2.8,.045,.042,iron,0,5);
   for(let i=0;i<8;i++){
     const p=pt(u,v,1.86,2.48,i*PI/4),q=pt(u,v,1.86,2.48,(i+1)*PI/4);
     quad([u,2.99,v],p,q,null,i%2?0xe9cb9e:cream);
     rod(p,[u,2.98,v],.027,iron)
   }
 }
}
function* northStreet(){
 zone(147,'北街',-17,-22,300,154,22);
 destination(147,'成都墙','北二门内，沿北街找白字红砖墙，旁边的旋梯能上二楼。',
   -11,-59,-11,-44,4.3,[-14,-60,2.86,-11,4.47,-44,59],.191);
 hall(14,-153,-73,29,15,8.41,'shop',[0],'红光小面','gable');
 hall(15,-84,-78,59,21,20.4,'office',[0,2],'北街','flat',(x,z)=>{
   // Restaurant signs, red shouldered lanterns and projecting awnings.
   for(const s of [-1,1]){
     const u=x+s*17,v=z+10.72;
     box(u,v,13.27,.28,3.56,4.96,s<0?0x752a26:0x355348);
     sign(s<0?'小馆子':'深夜食堂',u,4.24,v+.18,7.12,1.07,lemon);
     for(let j=-2;j<=2;j++){
       const k=u+2.43*j;
       drum(k,v+.44,2.72,3.42,.243,.273,0xd94228,light,8);
       box(k,v+.44,.065,.065,3.42,3.65,iron)
     }
     streetTables(u-3.4,v+3.2,0,3)
   }
 });
 hall(21,28,-81,122,22,12.87,'shop',[0,2],'红光里','flat',(x,z)=>{
   for(let i=0;i<8;i++){
     const u=x-52+14.43*i,v=z+11.37;
     box(u,v,11.7,.33,3.61,4.87,i%2?0x754734:0x374543);
     box(u,v+.2,11.28,.064,3.64,3.77,i%2?warm:teal,light);
     for(let j=-3;j<=3;j++){
       const k=u+j*1.54;
       box(k,v+.21,1.52,1.26,3.38,3.56,j%2?0xd7b080:0x9b462a)
     }
     if(i===7||i===1)streetTables(u-3,v+2.8,0,3)
   }
 });
 yield;
 hall(22,100,-38,24,17,8.46,'shop',[3,0],'小礼堂','vault');
 hall(23,58,-37,15,15,8.82,'shop',[3,0],'','flat');
 trees([[-164,-61,8.8],[-124,-62,11],[-82,-60,10.4],[-61,-61,9.4],[-35,-60,9.7],[9,-62,10.3],[32,-61,9.6],
   [64,-62,11.2],[89,-60,9.7],[104,-61,9.1],[113,-18,8.6],[117,8,9.9],[110,29,7.7],
   [77,44,8.8],[99,52,9.2,4],[122,49,8.6],[69,-37,10.2]]);
 yield
}
// Exhibit flags face visitors walking down Memory Lane. Each row of
// banners and display lights belongs to its own gallery, even though
// both halls are rendered together.
function galleryWindows(x,z,side){
 const wall=x-21*side;
 for(let j=-3;j<=3;j++){
   if(!j)continue;
   const u=wall-1.466*side,v=z+11.19*j,c=(j*side)%2===0?0x266457:0x99372a;
   const accent=c===0x266457?0x9ee1d9:0xffbc68;
   for(const y of [4.06,8.11]){
     box(u,v,3.13,.104,y,y+.126,iron);
     box(u-side*1.49,v,.14,.14,y-.133,y+.151,0xcda979,bronze)
   }
   rod([wall,9.17,v],[u-side*1.31,8.17,v],.061,iron,0,4);
   box(u,v,2.67,.081,4.177,8.11,c);
   for(const f of [-1,1]){
     const a=f>0?0:PI;
     sign(j%2?'3 号 仓':'创意市集',u,7.13,v+f*.068,2.18,j%2?.786:.572,cream,a);
     trim(u,v+f*.079,2.37,7.81,.069,accent);
     trim(u,v+f*.076,2.37,4.36,.092,accent);
     for(let k=-4;k<=4;k++){
       const H=.47+.54*(1+cos(.98*k+.49*j*side));
       trim(u+k*.241,v+f*.079,.172,4.648,H,k%2?lemon:accent)
     }
   }
 }
 const F=facade(x,z,42,80,side<0?1:3);
 for(let j=-7;j<=7;j++){
   if(abs(j)<2)continue;
   const a=j*80/15;
   F.piece(a,.36,4.36,.863,3.746,3.916,iron);
   F.line(a,.833,4.13,3.759,.094,warm,light);
   F.line(a,.122,3.77,1.21,.098,lemon,light);
   if(j%2)continue;
   F.piece(a,.17,1.743,.146,1.456,3.448,j<0?0x274e49:0x98402f);
   F.line(a,.258,1.531,1.685,.091,cream);
   F.line(a,.257,1.531,3.087,.09,cream);
   for(let k=-2;k<=2;k++)F.line(a+.253*k,.256,.147,1.948,.642+.297*cos(k*1.424+j),warm)
 }
 F.piece(0,.198,7.18,.438,4.093,5.776,iron);
 F.name(side<0?'3 号 仓':'国际艺术展览中心',0,.453,4.912,side<0?4.35:6.76,1.146,lemon)
}

// Upstairs in No. 3 shed. A central slot looks down into the market.
// The upper and lower ends have full landings, clear of the balustrade.
function gallery(x,z,side){
 fine(()=>galleryWindows(x,z,side));
 const H=4.41,a=x+side*13.82,y=H-.282;
 block(a,z,13.38,78.9,y,H,stonework);
 for(const f of [-1,1])block(x-side*6.71,z+f*34.46,27.7,9.98,y,H,stonework);
 block(x-side*15.39,z,10.31,58.97,y,H,stonework);
 const s=x+side*5.45;
 for(let i=0;i<22;i++){
   const top=.108+(H-.108)*(i+1)/22;
   block(s,z+12-(i+.5)*.43,3.47,.432,top-.31,top,0x75685c);
   box(s,z+12-i*.43,3.42,.048,top-.053,top,lemon)
 }
 block(s,z+1.37,3.47,2.383,y,H,stonework);
 const a0=s-side*1.69;
 rod([a0,1.06,z+12],[a0,H+1,z+2.54],.096,iron);
 for(let j=0;j<11;j++)box(a0,z+11.61-.86*j,.092,.1,.24+j*.391,1.225+j*.391,iron);
 for(const [u,v,l,r] of [[7.19,-14.69,.17,29.4],[7.19,16.11,.17,26.77],[-10.27,0,.17,59],[.5,-29.51,20.2,.17],[.5,29.51,20.2,.17]]){
   const U=x+u*side,V=z+v;
   block(U,V,l,r,H,H+.96,0x465462,mirrorGlass);
   box(U,V,l+.03,r+.03,H+.967,H+1.048,iron)
 }
 for(let j=-3;j<=3;j++){
   const u=x+side*13.22,v=z+j*9.43;
   for(const f of [-1,1]){
     block(x+f*14.4,v,.52,.52,.087,13.87,0xaaa596);
     box(x+f*14.4,v,.78,.78,.09,.77,iron)
   }
   if(j===0)continue;
   box(x,v,40.52,.34,13.7,14.12,iron);
   box(x,v,30.05,.167,11.78,12.03,iron);
   for(let k=-4;k<=4;k++){
     const m=x+k*3.17;
     rod([m-1.59,13.79,v],[m,11.87,v],.087,iron);
     rod([m,11.87,v],[m+1.59,13.79,v],.087,iron)
   }
   block(u,v-2.82,5.23,2.19,.1,1.21,0x976341);
   box(u,v-2.82,5.36,2.31,1.21,1.36,0x5d3827);
   box(u,v-2.82,5.78,2.47,3.27,3.51,j%2?0xce5e32:0x3a6868);
   for(const f of [-1,1])box(u+2.51*f,v-2.82,.102,.11,1.34,3.48,iron);
   box(x,v,5.71,.24,11.59,11.78,lemon,whiteLight);
   fine(()=>{
     for(let k=-4;k<=4;k++){
       const X=u+k*.52;
       const c=[0x274740,0xb06f52,cream,0x6d7b7b][(k+j+8)%4];
       box(X,v-2.82,.41,.69,1.35,1.56+.38*abs(cos(X)),c)
     }
     for(const f of [-1,1])box(u+f*2.21,v+3.11,.31,.41,H,H+2.43,iron);
     box(u,v+3.11,4.65,.33,H+1.52,H+2.31,j%2?0xd44929:0x345857)
   })
 }
}
function* warehouse(){
 zone(148,'3 号仓',-242,128,220,129,21,211);
 destination(148,'3号仓','沿记忆长廊进入两侧展厅，顺楼梯上二层。',
   -203,79,-203,126,9,[-202,66,4.6,-203,8.8,104,60],.121);
 hall(24,-324,128,8,48,13.5,'brick',[1,3],'7号创意集盒','flat');
 hall(25,-337,131,12.8,61,10.6,'shop',[1,2],'天籁南街','gable');
 hall(26,-270,90,17,18,9.42,'shop',[0,3],'唱片行','gable');
 hall(27,-271,118,16,25,11.2,'office',[3],'照相馆','flat');
 hall(28,-272,155,17,32,9.21,'shop',[3,0],'小馆子','vault');
 yield;
 for(const f of [-1,1]){
   const id=f<0?29:30;
   hall(id,-203+f*28,126,42,80,14.1,'gallery',[2,0,1,3],f<0?'3 号 仓':'国际艺术展览中心','vault',(x,z)=>gallery(x,z,f));
   yield
 }
 hall(31,-142.8,110,13,60,12.36,'works',[3,2],'2 号馆','saw');
 trees([[-338,88,10],[-323,98,8.3],[-326,91,10.3],[-323,153,8.9],[-335,171,10.1],[-289,92,8.1],[-292,119,8.7],
   [-291,153,8.8],[-254,100,9.4],[-256,156,8.5],[-233,176,9.1],[-177,176,9.2],[-162,175,8.6],[-142,169,9.8]]);
 for(const u of [-318,-294,-276,-257,-218,-186,-159])trees([[u,76.2,8.1+cos(u),3.42]]);
 yield
}
