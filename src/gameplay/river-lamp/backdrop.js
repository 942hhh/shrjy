// Two eras of the same promenade. The screen is a fictional open-air set.
// Its narrow buildings, bamboo chairs and riverside arches carry no signage.
function quaySet(brush,era){
 const {box,bar,ring,tree,lit,halo,point,free}=brush;
 const old=era>1,warm=era>2,amber=0xffca68,pearl=0xffefb4,steel=0x243849,wood=0x7a4537;
 const slate=old?0x394f57:0x30576c,base=old?0x758588:0x7d9fa8,trim=old?0xa2856b:0x9cc1c9;
 const flag=[0xdf7b49,0x59b39e,0xc59b56,0x5886a4,0xd9695e];
 const ink=[0x778e76,0x426b65,0x768e6e,0x598c73];
 const shadow=(x,y,d,w,l)=>halo(x,y,d,w,l,1,0x071423,0,-PI/2);
 function lantern(x,y,d,k=1){
   box(x,y+.33*k,d,.59*k,.09*k,.54*k,steel);
   lit(x,y,d,.48*k,.58*k,.46*k,amber);
   lit(x,y,d,.36*k,.48*k,.49*k,pearl);
   box(x,y-.34*k,d,.49*k,.1*k,.45*k,steel);
   box(x,y-.51*k,d,.052*k,.29*k,.053*k,0xb85435);
   halo(x,y,d,2.46*k,2.46*k,1,amber)
 }
 function willow(x,d,i){
   const k=.79+.23*abs(sin(i*5.67));
   point(x,0,d,sin(i*3.4)*1.24);
   bar(0,2*k,0,.32,4.12*k,.4,0x634d46,0,0,.084);
   for(let j=0;j<3;j++){
     const a=2.095*j;
     box(.79*sin(a),3.5*k,.72*cos(a),.16,2.44*k,.16,0x655044,a,-.79);
     tree(1.29*sin(a),4.52*k,1.19*cos(a),3.47,2.43*k,3.57,ink[(i+j)%4]);
     const x=1.97*sin(a),d=2.02*cos(a);
     for(let l=0;l<3;l++)tree(x+.42*l,3.04*k+.57*cos(i+l),d+.17*l,.59,2.63*k,.48,ink[(i+l)%4],0,.15,.11)
   }
   free()
 }
 box(0,-.625,100,20.8,1.25,259,base);
 box(-10.31,-1,100,.38,1.91,259,slate);
 box(38,-.32,100,55.2,.62,259,0x425d65);
 box(-68,-.78,100,18,1.55,275,slate);
 for(const i of [-1,1]){
   box(i*8.67,.012,100,.23,.022,259,slate);
   box(i*8.32,.014,100,.052,.035,259,trim)
 }
 for(let j=0;j<73;j++){
   const d=-16+j*3.25;
   box(0,.006,d,20.6,.012,.024,slate);
   for(let k=-3;k<=3;k++)box(2.6*k+(j%2?.38:-.38),.007,d+1.62,.022,.012,3.2,slate);
   box(-10.14,.53,d,.22,1.12,.21,trim);
   box(-10.14,1.11,d,.31,.092,.29,steel);
   if(j%2)lit(-10.14,1.17,d,.18,.05,.14,warm?amber:0xa8e2ec)
 }
 for(const y of [.38,1.01])box(-10.14,y,100,.072,.075,245,steel);
 for(const b of R.beds){
   box(b.x,.36,b.d,b.w*2,.72,b.h*2,slate);
   box(b.x,.713,b.d,b.w*2+.06,.135,b.h*2+.07,trim);
   box(b.x,.778,b.d,b.w*2-.35,.063,b.h*2-.29,0x374b40);
   for(let j=-2;j<=2;j++){
     tree(b.x,.94,b.d+j*.8,2.39,.78,1.32,ink[j+2&3]);
     lit(b.x+sin(j*2.15),1.19,b.d+j*.64,.186,.18,.22,flag[j+2])
   }
   for(const k of [-1,1])lit(b.x,.49,b.d+k*(b.h+.02),1.45,.07,.036,amber);
   shadow(b.x,.039,b.d,6.9,8.31)
 }
 for(let i=0;i<19;i++){
   const d=13*i-9.5;
   for(const k of [-1,1]){
     const x=k*10.04;
     box(x,1.99,d,.113,4,.122,steel);
     box(x,.2,d,.28,.42,.29,steel);
     box(x-.45*k,3.92,d,1.09,.131,.126,steel);
     if(old){
       box(x-.4*k,3.68,d,.089,.7,.1,wood,0,0,-k*.92);
       lantern(x-.83*k,3.38,d,.89)
     }else{
       lit(x-.46*k,3.81,d,.85,.12,.34,0xc3fcf9);
       lit(x,2.1,d,.16,.31,.16,amber);
       halo(x-.46*k,3.72,d,1.9,1.9,1,0x9bdedb)
     }
     halo(x-1.1*k,.05,d,4.7,6.8,1,old?amber:0x9bdedb,0,-PI/2)
   }
   if(i%2===0)willow(-11.04,d+6.5,i);
   if(i%3===0)willow(10.84,d+6.5,i+1);
   // The far bank stays comparatively quiet so the five amber frames
   // and the turquoise origami birds stand out against it.
   const farH=old?6+3*abs(sin(i*2.75)):21+19*abs(cos(i*1.5));
   box(-64,farH/2,d,9,farH,12.39,0x345266);
   for(let k=1;k<farH-1;k+=3.4)
     lit(-59.43,k+.42,d,.099,.63,9.4,k%3>.7?0x90bdca:0xffcc85);
   box(-59,.47,d,.378,.9,13,trim)
 }
 // A row of low timber shop fronts replaces the glass arcade on the reel.
 for(let i=0;i<24;i++){
   const d=-17+i*10.07,h=old?6.27+.3*(i%3):12+(i%5)*1.75;
   const wall=old?[0xc9b599,0xb59b81,0x95a29c][i%3]:0x618495;
   box(15.88,h/2,d,8.42,h,9.93,wall);
   box(11.553,1.56,d,.228,3.12,9.96,slate);
   for(let j=-2;j<=2;j++){
     const z=d+j*1.875;
     box(11.315,1.7,z,.24,3.27,.143,old?wood:steel);
     box(11.392,1.63,z+.794,.14,2.24,1.37,0x274356);
     if(j<2)lit(11.31,1.71,z+.805,.082,1.79,1.21,(j+i)%3?0xbc9662:0x527783)
   }
   if(old){
     box(11.65,3.29,d,2.31,.24,9.93,slate,0,0,.26);
     box(10.5,3.03,d,.18,.2,10.02,wood);
     for(const side of [-1,1]){
       box(11.54,4.73,d+side*2.31,.44,1.76,3.08,wood);
       for(let j=-1;j<=1;j++)
         lit(11.29,4.72,d+side*2.31+j*.925,.064,1.41,.78,j===i%2?0xeabc78:0x588481);
       box(11.52,4.75,d+side*3.98,.31,2.78,.28,wood);
       box(15.5+side*2.42,h+.44,d,5.5,.34,10.04,slate,0,0,-side*.39)
     }
     box(15.51,h+1.49,d,.46,.46,10.26,steel);
     box(10.38,h-.55,d,.218,.18,10.03,steel);
     lantern(10.85,2.4,d-3.6,.85);
     if(i%2){
       box(10.77,2.01,d+3.37,.12,1.64,.85,flag[i%5]);
       lit(10.698,2.01,d+3.37,.04,.19,.49,pearl)
     }
   }else{
     box(11.33,3.54,d,2.29,.32,10.03,steel);
     lit(10.16,3.506,d,.105,.13,10.02,i%2?0x62c3d2:amber);
     for(let j=4.3;j<h;j+=2.74){
       box(11.51,j,d,.34,1.82,9.82,0x264c64);
       for(let k=-2;k<=2;k++)
         lit(11.26,j,d+k*1.875,.167,1.57,1.61,(i+k+j)%4<.97?0xe5bd85:0x568399)
     }
     box(15.88,h,d,8.81,.51,10.02,trim)
   }
 }
 // One raised crossing, a covered gallery and nine stone eyes over water.
 const mid=113.8;
 for(let i=0;i<9;i++){
   const x=-57.42+i*5.52;
   box(x,2.9,mid,.89,8.41,4.08,0x6d7371);
   for(let j=0;j<9;j++){
     const a=(j+.5)*PI/9,dx=2.76*cos(a),dy=2.76*sin(a);
     box(x+2.76+dx,3.79+dy,mid,1.052,.619,4.19,trim,0,0,a+PI/2);
     for(const k of [-1,1])lit(x+2.76+dx,3.78+dy,mid+k*2.126,.85,.085,.079,amber,0,0,a+PI/2)
   }
 }
 box(-22,7.74,mid,83,1.98,4.56,slate);
 for(const k of [-1,1]){
   lit(-22,7.61,mid+k*2.31,83,.165,.09,amber);
   box(-22,11.62,mid+k*1.6,83,.25,4.15,steel,0,-k*.37);
   box(-22,10.83,mid+k*3.31,83,.22,.33,wood);
   for(let i=0;i<20;i++){
     const x=-60+i*4;
     box(x,9.75,mid+k*1.937,.23,2.95,.23,wood);
     box(x,9.29,mid+k*2.07,3.87,.099,.12,wood);
     if(i%2)lantern(x+1.98,10.08,mid+k*2.28,.84)
   }
 }
 // Both cuts use the exact same brass gate and film spools.
 point(0,0,R.gate.d);
 for(const k of [-1,1]){
   box(k*3.11,2.37,0,.43,4.74,.58,wood);
   box(k*3.11,.32,0,.95,.64,.93,steel);
   lit(k*2.877,2.57,0,.087,3.88,.38,pearl);
   ring(k*3.12,5.05,0,1.58,1.58,1.58,amber);
   for(let j=0;j<3;j++)box(k*3.12,5.05,0,.092,1.39,.19,amber,0,0,j*PI/3);
   lantern(k*2.19,3.91,0,.96);
   lit(0,.047,k*.69,5.77,.05,.128,amber)
 }
 box(0,4.71,0,8.91,.42,1.24,steel);
 box(0,5.09,0,6.05,.48,.52,wood);
 lit(0,4.88,-.652,8.82,.116,.14,amber);
 free()
}
