// The studio wing follows the cardinal street beside the river. Wide
// doors through the tiled facade lead to a pair of daylight galleries.
const art=[-7640,-1800,0];
function galleries(){
 const F=frame(0,-17),{wall,bar,pos}=F,stone=0xbab5a8,metal=0x3c5061;
 wall(0,0,52,68,0,.12,0xd2c9b7,paver);
 wall(0,-33.77,52,.46,0,12.24,stone);
 // A recessed gallery of narrow lights on the side facing White Bridge.
 for(let i=-6;i<=6;i++){
   const x=i*3.65;
   bar(x,-34.07,2.79,.21,2.02,9.68,0x557382,mirrorGlass);
   bar(x,-34.24,.15,.29,2.01,9.72,metal);
   for(const y of [2.03,5.66,9.63])bar(x,-34.31,3.14,.72,y,y+.14,ivory);
   bar(x+1.57,-34.22,.284,.58,1.51,10.12,i%3?stone:0x8e7059)
 }
 bar(0,-34.08,51.63,.47,10.35,10.68,metal);
 wall(25.78,0,.44,68,0,12.24,stone,lattice);
 for(const q of [-1,1]){
   wall(-25.78,q*19,.451,29.97,.033,6.91,0x7394a0,mirrorGlass);
   wall(q*14.62,33.78,21.87,.46,.034,6.91,0x6f8b98,mirrorGlass);
   wall(q*3.78,33.78,.394,.743,.052,7.41,metal);
   wall(-25.78,4.05*q,.72,.398,.025,7.4,metal)
 }
 wall(-25.78,0,.462,68,6.91,12.24,stone);
 wall(0,33.78,51.81,.455,6.91,12.24,stone);
 wall(-25.78,0,.453,8,4.18,6.91,paleBlue,mirrorGlass);
 wall(0,33.78,7.5,.458,4.18,6.91,paleBlue,mirrorGlass);
 wall(-27.55,0,4.91,11.67,3.86,4.18,ivory);
 wall(0,35,10.56,2.57,3.86,4.18,ivory);
 for(const q of [-1,1])for(let j=0;j<8;j++){
   const x=q*(4.08+j*3.03),z=q*(4.09+j*4.11);
   bar(-26.03,z,.187,.122,.11,6.94,metal);
   bar(x,34.03,.122,.184,.11,6.94,metal)
 }
 for(const y of [2.59,4.11,6.788]){
   for(const q of [-1,1]){
     bar(-26.03,q*19,.218,29.91,y,y+.17,metal);
     bar(q*14.62,34.05,21.91,.207,y,y+.17,metal)
   }
 }
 // A short green pitch with a clerestory. The higher eave is closed
 // with trapezoid walls instead of leaving a glimpse through the roof.
 const roof=roofShape(...pos(0,0),53,69,12.17,0);
 const point=(u,v,y)=>{const [x,z]=pos(u,v);return [x,y,z]};
 for(const s of [-1,1]){
   const x=26.5*s,A=point(x,-34.5,12.21),B=point(x,34.5,12.21);
   const C=point(0,34.5,17.86),D=point(0,-34.5,17.86);
   quad(A,B,C,D,s<0?0x789853:0x668747,grass);roof(A,B,C,D);
   for(const q of [-1,1]){
     const z=q*33.88;
     quad(point(x,z,12.21),point(0,z,12.21),point(0,z,17.86),null,0x868e89);
     for(let j=0;j<9;j++){
       const u=(j+.5)*x/9;
       hit(...pos(u,z),2.96,.351,12.19,17.86-5.65*j/9)
     }
   }
   for(const v of [-27,-14,0,14,27]){
     rod(point(x,v,12.11),point(0,v,17.59),.196,metal);
     bar(x*.5,v,13.86,.328,10.39,10.56,0xffedc8,whiteLight);
     bar(x*.5,v,.057,.069,10.56,14.99,steel)
   }
 }
 bar(0,0,1.45,69.36,17.74,18.17,paleBlue,mirrorGlass);
 // Wooden reliefs, framed colour studies and changing silhouettes on
 // both sides of the main aisle. Nothing blocks the route to the foyer.
 for(const q of [-1,1]){
   for(const t of [-1,1]){
     const x=12.7*q,z=20*t;
     wall(x,z,15.3,.53,.118,4.25,ivory);
     for(const k of [-1,0,1]){
       const u=x+k*4.75;
       bar(u,z,3.93,.624,.822,3.56,0x63483b);
       bar(u,z,3.73,.728,.961,3.41,0xd9cbaa);
       for(let j=0;j<5;j++){
         const top=2.19+.81*cos(2.36*j+k+q+t);
         bar(u+.63*(j-2),z,.594,.766,1.132,top,[0x376679,0xbd763a,0x994332,0x427065,0xdfab67][j])
       }
     }
   }
   for(const t of [-1,1]){
     const [x,z]=pos(12*q,9*t);
     block(x,z,2.42,2.42,.119,.857,0xbab5a8);
     diskHit(x,z,.727,.84,3.78);
     for(let j=0;j<6;j++){
       const y=.857+.427*j;
       box(x+.23*sin(j+q),z+.21*cos(2*j+t),1.18,.697,y,y+.431,j%2?0xa2693b:0x976331,bronze,j*.67)
     }
   }
 }
}
function* artQuarter(){
 district('艺术学院',art,1,31,157,236);
 plaza(-1,-15,75,91,0,0xb4aa99);
 // Butt up to the gallery court at z=30.5. The far side stops just
 // before the angled edge of Youth Square, leaving room for its paving.
 plaza(30,75,52,89,0,0xb8b3a6);
 unit(60,galleries);
 yield;
 schoolBlock(61,9,38,41,27,3,2);
 schoolBlock(62,43,67,111,15,4,2,half);
 link('艺术楼西门',art,[-7692.9,-1779.8,0],[-44,-17],[-25,-17],[0,-17],[0,22],[9,22],[9,57],[0,65],[-7675.4,-1749.1,0]);
 link('艺术楼临河廊',art,[9,57],[31,67],[43,67],[58,67]);
 trail(4.55,[[-42,-17],[-25,-17],[0,-17],[0,22],[9,22],[9,57],[0,65],[-31,52]]);
 trail(4.02,[[9,57],[31,67],[43,67],[58,67]],0xb9aa94,.097);
 row(-36,-46,-36,-24,7,13,3);row(-32,-7,-31,31,9,14);
 row(33,-21,31,-3,7,11,2,.15);
 row(23,74,23,119,8.5,13,2,.15);
 row(-28,-57,23,-57,9.4,11,1,.14);
 for(const z of [81,100,117])bench(30,z,half);
 yield
}
function stall(x,z,a,color){
 const done=schools.fixture(color),F=frame(x,z,a),{bar,wall}=F;
 const p=(u,v,y)=>{const [X,Z]=F.pos(u,v);return [X,y,Z]};
 for(const s of [-1,1]){
   for(const q of [-1,1])wall(q*2.36,s*1.78,.083,.092,.023,2.61,paper);
   quad(p(-2.54,1.95*s,2.64),p(2.54,1.95*s,2.64),p(.884,0,3.62),p(-.884,0,3.62),color);
   quad(p(2.54*s,-1.95,2.64),p(2.54*s,1.95,2.64),p(.884*s,0,3.62),null,color);
   bar(0,s*1.91,5.08,.08,2.347,2.66,color);
   bar(s*2.51,0,.084,3.84,2.347,2.66,color)
 }
 wall(0,.973,3.44,.693,.099,.848,0xd6bca2);
 bar(0,.973,3.63,.816,.83,.914,0xd8d9d2);
 for(let k=0;k<4;k++)bar(k*.737-1.06,.96,.586,.422,.912,1.13,k%2?color:ivory);
 done()
}
// The dining hall's nose faces the bridge. The display above the paired
// doors is recessed into the drum, not painted on the plaza.
function lunchTable(F,x,z,y){
 const {wall,bar,pos}=F;
 wall(x,z,3.18,1.02,y+.062,y+.78,0xb48e65);
 bar(x,z,3.36,1.12,y+.78,y+.849,0xe5d4bc);
 for(const s of [-1,1])for(const q of [-1,1]){
   const u=x+.799*q,v=z+s*.96;
   wall(u,v,.513,.521,y+.127,y+.512,0x467575);
   bar(u,v,.567,.57,y+.48,y+.547,0x5d9d97);
   if((x*z<0?1:-1)!==s*q)continue;
   fine(()=>{
     const [X,Z]=pos(u-.237,z+s*.272);
     bar(u,z+s*.272,.786,.376,y+.849,y+.879,0xb0b9b8);
     drum(X,Z,y+.879,y+1.013,.078,.137,ivory,0,7);
     drum(X,Z,y+1.012,y+1.044,.129,.099,paper,0,7);
     for(const k of [-1,0,1])bar(u+.155+.126*k,z+s*.301,.117,.21,y+.878,y+.94,k===0?0xf7ac4e:k>0?0x648c45:0xbe5339)
   })
 }
}
function dining(){
 const F=frame(-344,-5,-half),{wall,bar,pos}=F,accent=0xb66d50,base=.12,h=4.41;
 wall(0,-3.5,77.8,51,0,base,0xd6cabc,paver);
 wall(0,-3.5,78.8,51.73,8.86,9.32,0xb6a89b);
 wall(0,-3.5,78.05,51.35,9.32,12.25,0xdab69d,lattice);
 for(const q of [-1,1]){
   wall(q*38.64,-3.43,.418,51.13,.04,8.86,0xd0b090,lattice);
   wall(q*29.01,21.78,19.58,.432,.038,8.86,0xe2b09a);
   for(const y of [1.07,5.49,10.01]){
     bar(q*29.07,22.054,18.12,.196,y,y+1.98,0x5c8290,mirrorGlass);
     bar(q*29.07,22.186,18.47,.51,y-.183,y+.016,0xe7d2bd);
     for(let i=0;i<9;i++)bar(q*(20.24+2.21*i),22.19,.188,.32,y,y+2.04,ivory)
   }
   for(const y of [4.31,8.96])bar(q*29.26,22.052,19.87,1.21,y,y+.29,accent);
   wall(q*21.58,-28.82,34.43,.414,.044,4.02,0xd19771,lattice);
   wall(q*38.71,-3.51,.761,51.58,12.21,12.98,accent);
   wall(0,-3.51+25.48*q,78.1,.826,12.21,12.98,accent);
   bar(0,-3.51+25.48*q,78.49,.963,12.94,13.18,paper);
   for(let j=0;j<9;j++)bar(q*38.83,-27+j*6.03,.481,.533,.08,8.92,ivory)
 }
 wall(0,-28.82,77.74,.42,4.02,8.86,0xbf8565,lattice);
 const step=(x,z,w,d)=>wall(x,z,w,d,h-.271,h,0xc7b697,paver);
 step(-34.41,-3.5,8.59,50.97);
 step(5.87,-3.5,65.83,50.97);
 step(-28.57,-11.52,3.14,34.94);
 step(-28.57,18.71,3.14,6.57);
 flight(F,-28.57,15.43,2.93,9.49,24,base,(h-base)/24);
 for(const x of [-30.09,-27.033]){
   wall(x,10.68,.177,9.53,h,h+1.01,steel);
   bar(x,10.68,.244,9.55,h+1.01,h+1.11,wood)
 }
 // A raised oval over the curved entrance. The apron below the doors is
 // paved continuously to the interior at a single step.
 const [cx,cz]=pos(0,21.95);
 ring(cx,cz,.115,0,10.04,0xcabca9,paver,20,1.941,-half,half);
 for(let j=-6;j<6;j++){
   const a=j*PI/12,b=(j+1)*PI/12;
   const x=19.31*sin(a),X=19.31*sin(b),z=22+10.05*cos(a),Z=22+10.05*cos(b);
   const c=atan2(Z-z,X-x),w=hypot(Z-z,X-x);
   const [u,v]=pos((x+X)/2,(z+Z)/2),g=campusFrame(u,v,c-half);
   if(j!==0&&j!==-1)g.wall(0,0,w+.03,.294,.05,4.188,0x4a6872,mirrorGlass);
   g.wall(0,0,w+.131,.561,4.188,13.15,accent);
   g.wall(0,.42,w+.21,1.78,3.881,4.235,ivory);
   g.bar(0,.477,w+.251,1.864,12.911,13.27,paper);
   if(j!==0)g.wall(-w*.5,.016,.201,.531,.025,4.17,steel);
   g.bar(-w*.5,.261,.166,.28,4.18,12.93,0xcb805f)
 }
 for(const y of [h,9.1,13.12]){
   ring(cx,cz,y,0,10.1,y===h?0xc7b697:0xbcad9e,paver,24,1.934,-half,half);
   for(let j=-5;j<=5;j++){
     const u=j*3.47,d=10.04*Math.sqrt(1-(min(19.14,abs(u)+1.735)/19.3)**2);
     hit(...pos(u,22+d*.5),3.47,d,y-.226,y,-half)
   }
 }
 wall(0,32.27,15.73,.687,5.14,12.46,0x534d4c);
 bar(0,32.665,15.06,.134,5.45,12.15,0x1d414e);
 for(let j=0;j<8;j++){
   const y=6.74+2.24*sin(j*.61);
   bar((j-3.5)*1.69,32.751,1.087,.1,5.91,max(6.19,y),j%2?0x559892:0x806f55)
 }
 for(const floor of [base,h]){
   for(const q of [-1,1]){
     for(const u of [9.19,18.32])for(const z of [-12.67,-6.95,-1.23,4.49,10.21,15.93])lunchTable(F,q*u,z,floor);
     wall(q*18.28,-20.86,25.93,1.43,floor,floor+1.02,0x916547);
     bar(q*18.28,-20.86,26.31,1.6,floor+1.016,floor+1.149,ivory);
     for(let j=0;j<8;j++){
       const u=q*(7.43+j*3.06);
       bar(u,-20.86,2.74,.371,floor+2.29,floor+2.87,j%3===1?0xe89855:0x863c2f);
       bar(u,-20.91,.072,.078,floor+1.041,floor+2.31,steel);
       fine(()=>{
         bar(u,-20.6,2.08,.52,floor+1.16,floor+1.394,0x759599);
         for(let k=-1;k<=1;k++)bar(u+k*.626,-20.61,.557,.486,floor+1.391,floor+1.448,
           k===0?0xa34b36:k<0?0x7b9345:0xe6c477)
       })
     }
     for(const x of [5.3,24.38])for(let j=0;j<4;j++)bar(x*q,-17+j*10.61,.27,7.21,floor+3.681,floor+3.843,0xffebb6,whiteLight)
   }
 }
 for(const q of [-1,1])for(const z of [-15.99,-4.43,7.11,18.67])
   wall(q*13.61,z,.65,.69,.045,8.89,0xe5d6bb)
}
function* plazaWest(){
 district('青春广场',west,-323,-4,300,153);
 plaza(-265,-3,107,92,0,0xc9aa98);
 slab(-269,-4,81.22,66.45,.077,0xd4b7a0,paver);
 for(let i=0;i<12;i++)slab(-309+i*8.13,-4,.52,79.62,.083,i%2?0xe5d4bc:0xb7927c);
 for(let i=0;i<8;i++)slab(-265,-32+i*8.11,98.4,.637,.092,i%2?0xe5d5c0:0xdbc8b0);
 trail(15.88,[[-314,-5],[-273,-5],[-241,0],[-210,1]],0xd5c0ab,.102);
 unit(50,dining);
 for(const s of [-1,1]){
   row(-304,41*s,-233,41*s,8.3,14);
   for(const x of [-295,-247,-229]){
     bed(x,s*34,12.89,2.63,0,s<0?0xe4ab58:0xf78383);
     bench(x,s*31.16,s>0?PI:0)
   }
   lamp(-305,s*17.5);lamp(-220,s*21.32)
 }
 for(let j=0;j<7;j++)stall(-298+j*6.18,-22,0,j===4?0xcf634b:j%2?0x347193:0x4599a4);
 for(let j=0;j<3;j++)stall(-266+j*6.19,23,PI,j%2?0x3b7e98:0xcc7849);
 stop(175,'青春广场','骑车过长桥看社团招新，穿过餐厅去西园。',-265,-5,-317,-5,7,
   [-209,14,7,-311,-3,6.4,59],['江安青春广场','川大江安一餐','学生一食堂','青广','西园','Youth Square']);
 link('青春广场',west,[-7597.3,-1633.8,0],[-241,0],[-265,-5],[-301,-5],[-344,-5],[-382,-5]);
 yield;
 // A lower arcade steps down to the diagonal student street.
 schoolBlock(51,-414,44,68,16,2,1,-19*deg);
 for(let j=0;j<5;j++){
   const F=frame(-414,44,-19*deg),u=j*13-26;
   F.bar(u,9.33,12.38,2.97,2.84,3.23,j%2?0xa55243:0x427d75);
   F.bar(u,10.63,12.31,.34,2.47,2.97,j%2?0x914534:0x346053)
 }
 trail(5.33,[[-382,-5],[-382,15],[-414,23],[-414,28]],0xbba991,.097);
 link('江安美食街',west,[-382,-5],[-382,15],[-414,23],[-414,28],[-414,44],[-407.5,62]);
 yield
}
// West Garden dormitories have a recessed common hall, orange parapet,
// blue windows and twin condenser banks. A full open stair serves all six
// corridors in the house facing the plaza.
function dorm(){
 const F=frame(-421,-34,-3*deg),{wall,bar}=F;
 const L=28,D=11,base=.12,H=3.34,roof=base+6*H,tone=0xe5bc94;
 wall(0,0,L*2,D*2,0,base,0xc8c0ad,paver);
 wall(0,0,L*2+.7,D*2+.75,roof-.229,roof+.119,0xb2b0a6);
 for(const s of [-1,1]){
   wall(s*(L-.19),0,.375,2*D,.016,roof-.211,tone,lattice);
   wall(0,s*(D-.17),2*L,.32,base+H,roof-.219,tone);
   wall(0,s*D,L*2+.71,.496,roof+.07,roof+1.04,0xa85c42);
   wall(L*s,0,.51,D*2+.31,roof+.07,roof+1.04,0xa85c42);
   for(const q of [-1,1]){
     wall(q*15.8,s*(D-.192),24.25,.389,.12,H+.12,tone);
     wall(q*3.78,s*D,.49,.608,.12,H+.12,0xb06b4b);
     bar(q*18.86,s*(D+.055),3.04,.245,.1,roof,0xcd9064)
   }
   wall(0,s*(D+.89),9.86,2.61,H-.41,H+.017,0xc16e4f);
   bar(0,s*(D+.79),8.81,.412,H-.47,H-.404,0xffe9b3,whiteLight)
 }
 for(let i=0;i<6;i++){
   const y=base+i*H;
   if(i){
     const deck=(u,v,w,d)=>wall(u,v,w,d,y-.219,y,0xcfc7b6,paver);
     deck(-11.82,0,31.7,21.28);
     deck(17.25,0,21,21.28);
     deck(5.39,-7.36,2.74,6.56);
     deck(5.39,7.36,2.74,6.56);
     for(const x of [4.04,6.75]){
       wall(x,0,.128,8.16,y,y+.932,steel);
       bar(x,0,.177,8.18,y+.932,y+1.009,wood)
     }
   }
   if(i<5)flight(F,5.39,4.08,2.617,8.16,19,y,H/19);
   for(const s of [-1,1]){
     wall(9.18,s*6.38,.298,8.35,y,y+H-.208,ivory);
     wall(-6.48,s*6.38,.295,8.35,y,y+H-.208,ivory);
     for(const q of [-1,1]){
       const x=q*18.22,z=s*6.75;
       wall(x,z,4.22,1.31,y,y+.6,0x836749);
       bar(x,z,4.33,1.382,y+.57,y+.82,q===s?0x739591:0x6c849c);
       bar(x-1.46,z,.843,1.092,y+.82,y+1.003,ivory)
     }
     bar(0,s*6.36,2.77,.34,y+2.96,y+3.079,0xffe8b7,whiteLight);
     bar(s*16,0,9.31,.27,y+2.97,y+3.068,0xffeed7,whiteLight);
     bar(0,s*(D+.073),2*L+.211,.437,y+H-.38,y+H-.095,0xf1d7bb);
     for(const x of [-22.87,-14.55,-10.13,-5.72,-1.32,3.08,7.53,12.13,22.8]){
       if(!i&&abs(x)<5.15)continue;
       bar(x,s*(D+.034),2.19,.112,y+.86,y+2.56,0x6892a7,mirrorGlass);
       fine(()=>{
         bar(x,s*(D+.133),.094,.104,y+.88,y+2.57,0xcad6d6);
         bar(x,s*(D+.19),2.36,.19,y+.771,y+.88,paper);
         bar(x+1.45,s*(D+.31),.837,.517,y+.58,y+1.2,0xc4b8a4);
         bar(x+1.45,s*(D+.571),.514,.032,y+.661,y+1.099,0x817c70)
       })
     }
   }
 }
 wall(5.14,.04,6.47,8.01,roof+.089,roof+2.02,0xc0b8a6)
}
function* westGarden(){
 district('学生西园',west,-499,-62,294,233);
 plaza(-424,-17,81,78,0,0xbdb0a4);
 unit(52,dorm);
 schoolBlock(53,-423,2,55,18,6,3,-3*deg);
 trail(5.49,[[-382,-5],[-383,-14.33],[-420,-14.33],[-421,-34],[-422,-58]]);
 link('西园宿舍',west,[-382,-5],[-383,-14.33],[-420,-14.33],[-421,-34],[-422,-58]);
 link('西园内街',west,[-420,-14.33],[-422,-7],[-423,2],[-424,16]);
 yield;
 schoolBlock(54,-524,-110,72,29,6,3,2*deg);
 schoolBlock(55,-522,-61,55,12,6,3);
 schoolBlock(56,-440,-116,55,19,6,3);
 schoolBlock(57,-525,8,59,20,6,3);
 schoolBlock(58,-508,35,63,20,6,3);
 trail(4.82,[[-383,-14.33],[-476,-14.33],[-525,-14],[-572,-14]],0xbfaa99,.078);
 trail(5.08,[[-476,42],[-476,-14.33],[-476,-77],[-476,-146]]);
 link('西园林荫道',west,[-420,-14.33],[-476,-14.33],[-476,-77],[-476,-146]);
 for(const x of [-568,-482])row(x,-131,x,-25,8,15);
 row(-551,-81,-502,-81,9,13,0);row(-456,-59,-433,-59,8,13,3);
 row(-463,16,-463,36,9,13);row(-568,8,-568,57,9,15,2);
 yield;
 district('西园北院',west,-457,-212,337,149);
 schoolBlock(59,-555,-241,70,32,6,3,2*deg);
 schoolBlock(63,-554,-195,58,13,6,3,2*deg);
 swimming(-446,-199,half);
 for(const x of [-376,-352,-328,-304]){
   slab(x,-191,19.87,35.48,.126,0x538278,0);
   const F=frame(x,-191),{bar,wall}=F;
   for(const s of [-1,1]){
     slab(x+5.48*s,-191,.123,23.77,.146,paper,0);
     slab(x,-191+11.85*s,10.98,.116,.149,paper,0);
     slab(x,-191+6.371*s,8.23,.116,.149,paper,0)
   }
   slab(x,-191,.137,12.8,.146,paper,0);
   const done=schools.fixture(0x534e40);
   for(const s of [-1,1])wall(s*6.4,0,.13,.163,.105,1.17,steel);
   wall(0,0,12.84,.068,.16,1.1,0x3d5556,mirrorGlass);
   bar(0,0,12.97,.096,1.087,1.16,paper);
   done()
 }
 row(-502,-228,-502,-170,9,15);row(-389,-225,-307,-225,9,16,2);
 row(-461,-258,-380,-258,9,13);row(-403,-158,-316,-157,8,12,3);
 trail(5.37,[[-476,-146],[-416,-146],[-291,-146],[-261,-163.8]]);
 link('西园运动区',west,[-476,-146],[-416,-146],[-291,-146],[-7692.9,-1779.8,0]);
 yield
}
function* westSport(){
 district('西区运动场',west,-158,193,344,239);
 field(-102,201,0,true,'江安西区足球场');
 row(-48,139,-48,247,8,15,2,.12);
 for(const s of [-1,1]){
   for(const x of [-151,-53])flood(x,201+s*55,half);
   row(-106+s*15,106,-106+s*11,112,8,13,2)
 }
 stop(176,'江安西区跑道','操场中圈有足球 · 对准球门起脚',-160,201,-102,201,3,
   [-204,124,21,-106,204,3,59],['江安西区运动场','江安西操场','西园运动场','Jiang’an West Track',
     '江安足球场','江安西区足球场','川大江安足球场','Jiang’an West Football']);
 link('江安西区跑道',west,[-7537.6,-1503.4,0],[-160,156],[-160,201],[-140,201],[-102,201]);
 trail(5.44,[[-174,141.9],[-160,156],[-160,201],[-151,201]]);
 for(const v of [163,187,224,242])bench(-152,v,-half);
 yield;
 hoops(-250,213,5,4);
 hoops(-17,241,3,2);
 row(-303,151,-303,261,9,14,3);
 row(-194,151,-194,261,9,14,2);
 for(const q of [-1,1]){
   row(-233+q*36,278,-240+q*40,279,8,12);
   bed(-243+q*28,126,21.55,2.12,0,0xdca358)
 }
 trail(5.61,[[-276,45],[-257,89],[-244,126],[-210,140],[-182,142]]);
 link('青春广场到球场',west,[-265,-5],[-276,14],[-276,45],[-257,89],[-244,126],[-210,140],[-7537.6,-1503.4,0]);
 link('西区球场',west,[-244,126],[-241.64,152],[-241.64,282],[-290.85,288],[-290.85,309],[-7619.2,-1283.8,0]);
 yield
}
function* western(){
 yield* artQuarter();yield* plazaWest();yield* westGarden();yield* westSport()
}
