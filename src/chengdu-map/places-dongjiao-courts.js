// Enamel discs, sound grooves and perforated steel carry through the
// entrances and shopfronts. Keep the labels on the map and fingerposts.
function discPrint(F,u,v,y,r,tone,field){
 const disc=(off,R,c)=>{const [x,z]=F.point(u,v+off);faceDisk(x,y,z,R,c,F.a,16)};
 disc(0,r,tone);disc(.016,r*.73,field);disc(.032,r*.42,tone);
 disc(.048,r*.116,field)
}
function stencil(F,u,v,y,w,h,colour,style){
 const r=min(w*.153,h*.453),dir=style%2?1:-1;
 discPrint(F,u-dir*(w*.47-r),v,y,r,colour,iron);
 const left=-w*.46+r*2.41,step=(w*.47-left)/11;
 for(let j=0;j<11;j++){
   const height=h*(.21+.642*abs(cos(j*.61+style))**1.5);
   F.line(u+dir*(left+step*(j+.5)),v,step*.69,y-height*.5,height,j%4===0?warm:colour,j%4===0?light:0)
 }
}
function gateFascia(x,z,side){
 const F=facade(x,z,0,0,side>0?3:1);
 const ochre=side>0?0xffbe26:0x197478;
 F.piece(0,.59,23.81,.63,6.99,10.04,ochre,0,true);
 F.piece(0,.91,23.84,.14,6.95,7.14,iron);
 F.line(0,1.003,23.36,7.026,.073,lemon,whiteLight);
 // Cut-steel wave above the lintel, seen in silhouette from the street.
 for(let j=-20;j<=20;j++){
   const u=j*.45,h=.32+2.67*abs(cos(.34*j))*(1-abs(j)/25);
   F.piece(u,.23,.292,.35,9.97,10.04+h,0xbc291c);
   F.line(u,.425,.291,10+h,.113,0xff5731,light)
 }
 for(const f of [-1,1]){
   const G=facade(x,z,0,0,(side>0)===(f>0)?3:1),v=f>0?1.023:-.226;
   const palette=[0xe35438,0x245e80,0x398579,0x7f3b74,0xff7e42];
   for(let j=-2;j<=2;j++){
     const u=j*3.71,y=8.553+.192*cos(j*1.36);
     const tint=palette[j+2],r=j?1.036:1.253;
     const [a,b]=G.point(u,v);
     faceDisk(a,y,b,r,tint,G.a,18);
     const [A,B]=G.point(u-.3,v+.029);
     faceDisk(A,y-.32,B,.312,cream,G.a);
     G.line(u-.057,v+.029,.143,y-.322,1.016,cream);
     G.line(u+.123,v+.029,.38,y+.486,.207,cream)
   }
   for(const s of [-1,1])for(let i=0;i<4;i++)
     G.line((9.124+i*.649)*s,v,.316,7.551,.535+1.364*abs(cos(i*1.47)),palette[i])
 }
 fine(()=>{
   for(const f of [-1,1])for(let j=0;j<3;j++)
     cascade(F,(10.52-j*.87)*f,1.228,7.072-j*.073,2.68-j*.684,0xca4671)
 })
}
function cascade(F,u,v,y,length,colour){
 for(let i=0;i<6;i++){
   const [x,z]=F.point(u+(i-2.5)*.44,v+.12*cos(5*i)),d=length*(.79+.29*sin(i*4.248+u));
   drum(x,z,y-d,y+.19,.086,.429,i%2?0x355734:0x558243,0,5);
   const [a,b]=F.point(u+(i-2.5)*.44,v+.266);
   drum(a,b,y-d*.61,y+.163,.064,.226,i%2?colour:0xad4368,0,5)
 }
}
function canopy(F,u,w,y,c,reach=1.52){
 const outer=y-.37;
 F.piece(u,reach*.5,w,.095*reach,y-.086,y,iron);
 for(const s of [-1,1]){
   const [x,z]=F.point(u+s*(w*.5-.13),.12),[a,b]=F.point(u+s*(w*.5-.13),reach);
   rod([x,y-1.04,z],[a,outer,b],.058,iron);
   rod([x,y,z],[a,outer,b],.054,iron)
 }
 const n=round(w/.47);
 for(let j=0;j<n;j++){
   const tint=j%2?c:cream;
   const a=u-w*.5+w*j/n,b=u-w*.5+w*(j+1)/n;
   const Q=(i,d,h)=>{const [x,z]=F.point(i,d);return [x,h,z]};
   quad(Q(a,.08,y),Q(a,reach,outer),Q(b,reach,outer),Q(b,.08,y),tint);
   F.line((a+b)*.5,reach,w/n,outer-.219,.219,tint)
 }
 F.line(u,reach-.13,w-.27,outer-.112,.052,warm,light)
}
// Recessed shop windows around the stage. The front pane stays outside
// the projecting mullions. Doors, the upper landing and the path remain clear.
function musicWindows(id,x,z,w,d){
 if(![0,1,2,3,52].includes(id))return;
 const side=id===3?3:id===52||id===0?0:2;
 const F=facade(x,z,w,d,side),tone=[0x287576,0xae4130,0x316552,0x9c432a][id%4];
 const n=max(2,round(2*F.W/5.43)),step=2*F.W/n;
 fine(()=>{
   for(let i=0;i<n;i++){
     const u=(i+.5)*step-F.W;
     if(abs(u)<step*.5+2.46)continue;
     const L=step*.853;
     F.piece(u,.247,L,.417,.123,.67,0x584335);
     F.line(u,.236,L,.652,2.459,0x263a40);
     F.piece(u,.331,L-.147,.164,.666,.754,0xb57f54);
     F.line(u,.272,L-.28,2.838,.087,warm,light);
     if(i%3===1){
       discPrint(F,u,.292,1.879,.863,0xe4c277,iron);
       for(const s of [-1,1])F.line(u+s*1.21,.312,.12,1.23,1.137,0xcc7749)
     }else{
       for(let j=-2;j<=2;j++){
         const a=u+j*L*.162,h=1.367+.43*sin(i+j);
         const c=[0xb45f32,0x428785,0xecb639,0x9b4340,0x6a808b][j+2];
         F.piece(a,.338,L*.147,.128,.757,h,c);
         F.line(a,.424,L*.119,h-.182,.075,lemon);
         F.line(a,.357,.067,h,.516,0x9c8259);
         F.piece(a,.345,.36,.127,h+.41,h+.558,warm,light)
       }
     }
     F.line(u,.461,L,.812,.061,0x999380);
     if(i%2)canopy(F,u,L+.26,3.475,tone);
     else{
       F.piece(u,.552,L+.13,1.17,3.116,3.299,iron);
       F.line(u,1.15,L-.126,3.137,.068,warm,light);
       cascade(F,u+.27,1.144,3.39,.63,0xd04a70)
     }
   }
 })
}
function terraceSeats(){
 // North of the mural. The weighted umbrellas and garden belong to the
 // same parcel, separate from the masonry and from the public stair.
 unit(83,-23.9,-63.77,0,0,(x,z)=>{
   block(x,z,18.1,6.94,.036,.173,0x75665b,paver);
   for(const f of [-1,1]){
     const a=x+f*8.37;
     block(a,z,.84,6.89,.16,.817,0x515753);
     box(a,z,.73,6.79,.812,.878,0x568246,grass);
     fine(()=>{
       for(let j=-3;j<=3;j++){
         const v=z+j*.91;
         drum(a,v,.859,1.298,.388,.521,j%2?0x547c36:0x365a37,0,6);
         drum(a+.143,v,1.291,1.471,.234,.113,j%2?0xce4170:0xffac51,0,6)
       }
     })
   }
   for(let i=-1;i<=1;i++){
     const a=x+i*5.21;
     diskHit(a,z,.51,.12,3.27);
     drum(a,z,.169,.423,.46,.39,iron,0,8);
     drum(a,z,.412,3.328,.067,.061,0x865e42,0,6);
     for(let j=0;j<8;j++){
       const angle=j*PI/4,p=pt(a,z,2.579,2.631,angle),q=pt(a,z,2.579,2.631,angle+PI/4);
       quad([a,3.331,z],p,q,null,j%2?0xf4eee2:0xeadabe);
       rod([a,3.294,z],p,.042,0x7e6a52)
     }
     for(const side of [-1,1]){
       const v=z+side*1.256;
       drum(a,v,.16,.879,.128,.082,iron,0,6);
       drum(a,v,.866,.957,.671,.687,0xb38d6a,0,9);
       diskHit(a,v,.65,.16,.957);
       for(const s of [-1,1]){
         const u=a+1.062*s;
         block(u,v,.521,.532,.167,.606,0x855d3c);
         box(u+.226*s,v,.061,.532,.602,1.062,toneCafe);
         fine(()=>drum(a+s*.231,v,.966,1.182,.087,.123,s>0?cream:0x996836,0,6))
       }
     }
   }
   block(x,z-3.32,17.77,.32,.163,.97,toneCafe);
   for(const s of [-1,1]){
     const u=x+s*8.78;
     for(const f of [-1,1])block(u,z+f*3.258,.326,.322,.15,3.022,iron);
     box(u,z,.226,6.684,2.81,3.047,iron);
     fine(()=>cascade(facade(u,z,0,0,s<0?3:1),0,.193,3.173,1.13,0xc3426c))
   }
   box(x,z-3.29,17.85,.198,2.81,3.043,iron);
   fine(()=>{for(let i=-8;i<=8;i++)box(x+i,z-3.197,.37,.087,2.745,2.862,warm,whiteLight)})
 })
}
const toneCafe=0x24554c;
