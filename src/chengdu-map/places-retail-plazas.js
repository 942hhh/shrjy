// Courtyards belong to the public street. Repairing a hall must leave
// their trees, paving and street furniture in place.
function bed(f,u,v,w,d,shade=0x729151){
 const {panel,line,at}=f;
 panel(u,v,w,d,.025,.172,0xd5cfc2);
 line(u,v,w-.32,d-.32,.196,shade,grass);
 const n=max(1,round(w/7.8));
 for(let i=0;i<n;i++){
   const q=u+w*((i+.5)/n-.5),[x,z]=at(q,v);
   tree(x,z,5.8+.92*cos(u+i));
   fine(()=>{
     for(let j=-1;j<=1;j++)drum(...at(q+j*1.34,v+.39*sin(u+j)),.19,.65+.13*sin(q+j),
       .857,.69,j?0x597744:0x7d9a50,0,7)
   })
 }
}
function bench(f,u,v){
 f.panel(u,v,3.32,.737,.17,.428,0x7a7269,0,true);
 fine(()=>{
   for(let j=-1;j<=1;j++)f.panel(u,v+j*.227,3.54,.204,.428,.51,0xb6895d);
   for(const q of [-1,1])f.panel(u+q*1.17,v,.24,.59,.04,.176,metal)
 })
}
function tables(f,u,v,hue){
 const [x,z]=f.at(u,v);
 diskHit(x,z,.69,.088,1);
 drum(x,z,0,.74,.186,.118,0x575857,0,7);
 drum(x,z,.74,.84,.827,.827,ivory,0,10);
 fine(()=>{
   for(const q of [-1,1]){
     f.panel(u+q*1.08,v,.452,.554,.08,.44,0xb47a50);
     f.panel(u+q*1.29,v,.094,.53,.44,.83,0x90714c)
   }
   rod([x,.84,z],[x,2.88,z],.073,metal);
   for(let i=0;i<8;i++)quad(pt(x,z,2.08,2.47,i*PI/4),[x,3.02,z],
     pt(x,z,2.08,2.47,(i+1)*PI/4),null,i%2?hue:ivory)
 })
}
function bollards(f,width,v){
 for(const q of [-1,1])for(let j=0;j<4;j++){
   const [x,z]=f.at(q*(3.77+j*width*.15),v);
   drum(x,z,.05,.685,.168,.135,metal,0,8);
   drum(x,z,.685,.817,.137,.141,0xffdc92,light,8);
   diskHit(x,z,.164,.04,.818)
 }
}
function jewelHouse(){
 const x=-32,z=48,key='a20004',n=10,unit=twice/n;
 const pos=(i,y,r)=>pt(x,z,r,y,unit*i);
 reserve(x,z,25,25);
 segment(key,()=>{
   ring(x,z,.093,0,9.31,0xb0a38e,paver,24);
   for(let i=0;i<n;i++){
     const a=pos(i,.095,7.72),b=pos(i,3.86,7.72),c=pos(i+1,3.86,7.72),d=pos(i+1,.095,7.72);
     const m=pos(i+.5,10.41,12.03),p=pos(i-.5,10.41,12.03);
     const r=pos(i-.5,13.47,7.63),s=pos(i+.5,13.47,7.63);
     if(i%2){
       quad(a,b,c,d,0x354c54,mirrorGlass);
       hit((a[0]+d[0])/2,(a[2]+d[2])/2,hypot(d[0]-a[0],d[2]-a[2]),.32,0,3.86,unit*(i+.5)+half)
     }
     rod(a,b,.183,metal,0,6);diskHit(a[0],a[2],.181,0,3.86);
     rod(b,c,.168,0xf6d2a9,light);
     quad(b,p,m,c,i%3?0x4687a1:0x72a5b8,mirrorGlass);
     quad(p,r,s,m,i%2?0x609bb3:0x3b7194,mirrorGlass);
     quad(r,[x,14.52,z],s,null,0x5695a7,mirrorGlass);
     for(const v of [b,c,p,s])rod(v,m,.163,ivory);
     rod(p,r,.12,ivory);
     fine(()=>{rod(b,r,.102,metal);rod(b,c,.059,0xe0ab63,whiteLight)})
   }
   diskHit(x,z,7.74,3.86,13.88);
   diskHit(x,z,11.69,9.83,10.41);
   diskHit(x,z,2.01,.09,1.04);
   drum(x,z,.093,.943,1.73,1.96,0x997656,0,12);
   drum(x,z,.943,1.03,2.03,2.03,0xf6dfc5,0,12);
   fine(()=>{
     for(let i=0;i<5;i++){
       const p=pos(i*2,1.51,1.55);
       drum(p[0],p[2],1.03,1.48,.19,.14,0x935533,0,7);
       rod(pos(i*2,2.51,2.93),pos(i*2,6.05,2.93),.046,metal);
       const [u,,v]=pos(i*2,2.51,2.93);
       drum(u,v,2.32,2.68,.407,.145,0xffe3b6,whiteLight,8)
     }
   })
 });
 model.retail.push({x,z,w:16.1,d:16.1,a:.31,key})
}
function pool(x,z,r,scale){
 const ringed=(i,j)=>{
   const a=twice*i/29,R=r*(1+.104*cos(a*3)+.14*sin(2*a))-.54*j;
   return pt(x,z,R,.125-j*.015,a,scale)
 };
 for(let i=0;i<29;i++){
   const p=ringed(i,1),q=ringed(i+1,1);
   quad(p,ringed(i,0),ringed(i+1,0),q,0xd5cabc);
   quad(p,q,[x,.11,z],null,0x438c9e,water)
 }
 for(let j=-1;j<=1;j++){
   const u=x+r*j*.49,v=z+r*j*.13;
   drum(u,v,.11,.242,.65,.61,metal,0,8);
   fine(()=>{
     const h=j?.67:1.12;
     drum(u,v,.24,h,.071,.046,0xe0f2f6,jet,6);
     ring(u,v,.133,.87,.951,0x82c5ce,water,12)
   })
 }
}
// Raised islands use a continuous curved kerb and keep hard paving
// under the two walking axes. Small lamps stay below the tree crowns.
function island(x,z,r){
 drum(x,z,.043,.253,r,r-.12,0xcfc6ae,0,21,.738);
 ring(x,z,.266,0,r-.29,0x6b9046,grass,21,.736);
 schools.shadeTree(x+.13*r,z-.073*r,6.66+.12*r);
 for(let i=0;i<9;i++){
   const a=i*twice/9,b=.64*r;
   const X=x+b*cos(a),Z=z+.72*b*sin(a),c=i%3?0x416f37:0x6d914b;
   drum(X,Z,.279,.67+.13*cos(i),.991,.753,c,0,7);
   if(i%3===1){
     drum(X,Z,.56,1.07,.048,.04,metal,0,6);
     drum(X,Z,1.07,1.32,.17,.274,0xf9e8bd,whiteLight,7);
     drum(X,Z,1.32,1.51,.274,.116,0xf9e8bd,whiteLight,7)
   }
   fine(()=>{
     for(let k=-1;k<=1;k++){
       const u=X+.56*sin(i+k),v=Z+.391*cos(i+k);
       drum(u,v,.62,.86+.11*sin(i+k),.21,.29,k?0xae6a5d:0xdfae75,0,6)
     }
   })
 }
}
function planters(h,f){
 const {id,style,depth}=h;
 if([215,216].includes(id)||depth<13.1)return;
 const {at,point,panel}=f;
 const broad=depth>22;
 for(const q of [-1,1]){
   if(id===209&&q>0)continue;
   const u=q*(id===210?11.2:13.4),v=broad?9.63:6.61;
   const [x,z]=at(u,v);
   if(id===203||id===208||id===210||id===212||id===214||id===218){
     drum(x,z,.038,.47,1.37,1.31,0xc8b8a7,0,12);
     drum(x,z,.47,.54,1.34,1.34,0x9b7357,0,12);
     diskHit(x,z,1.35,0,.54);
     tree(x,z,id===212?4.52:5.24,true);
     fine(()=>{
       for(let j=0;j<7;j++){
         const a=j*.898;
         drum(x+.657*cos(a),z+.657*sin(a),.54,.97,.417,.361,j%2?0x849355:0x577749,0,6)
       }
     })
   }else if(id===204||id===205||id===211||id===217){
     panel(u,v,2.3,1.34,.05,.511,0x867f76,0,true);
     panel(u,v,2.46,1.47,.51,.61,0xd4bf95);
     fine(()=>{
       for(let k=0;k<5;k++){
         const a=u+(k-2)*.417;
         const p=t=>point(a+.457*q*sin(t*PI),.58+(k%2?1.77:2.67)*t,v+.28*(k%2?-1:1)*cos(t*PI));
         for(let j=0;j<4;j++)rod(p(j/4),p((j+1)/4),.108,k%2?h.accent:0xbe8d52,bronze,5)
       }
     })
   }else{
     bench(f,u,v);
     if(id===206||id===207)lampPost(...at(u+q*2.31,v),3.28)
   }
 }
}
function joyCourt(h,f){
 const w=169.91,d=89.8;
 reserve(0,26.4,w,d);
 schools.patch(0,26.4,w,d,.038,0xd3be9d,paver);
 for(const q of [-1,1]){
   schools.patch(q*120.99,-13.24,71.99,10.38,.038,0xc5b299,paver);
   reserve(q*120.99,-13.24,71.99,10.37);
   schools.patch(q*79.91,31.5,8.46,76.54,.061,0x908474,paver);
   schools.patch(q*43,34.91,83.76,7.66,.066,0xddd1b7,paver);
   for(let j=0;j<3;j++){
     const x=q*(5.43+j*2.83);
     schools.patch(x,25.63,.36,87.81,.077,0x7d7165)
   }
   bed(f,q*62,31.1,23.6,6.6);
   bed(f,q*63,73.1,17.3,8.4);
   for(let j=0;j<3;j++){
     tables(f,q*(19.29+11.87*j),9.02,j%2?0x4e866a:0xc98149);
     tables(f,q*52.66,59.75+j*6.09,0xa47351)
   }
   for(const v of [36.19,68.12]){
     bench(f,q*56.11,v);bench(f,q*64.92,v)
   }
   for(const v of [23.81,83.41])lampPost(...f.at(q*47.16,v),5.26)
 }
 for(let i=0;i<4;i++)
   ring(0,32.38,.081,16.08+i*1.61,16.61+i*1.61,i%2?0x81796c:0xebe0c4,0,46,.81);
 pool(-30,8,14.38,.691);pool(29,13,13.33,.872);pool(35,52,15,.618);
 for(const [x,z,r] of [[-45.9,23.6,7.32],[46.6,24.1,6.13],[-15.6,58.4,4.77],
    [14.1,60.3,4.15],[-59.1,.48,5.47],[67.13,62.72,4.76]])island(x,z,r);
 // Pierced bronze arcs above the low pool, clear of both crosswalks.
 for(let j=0;j<3;j++){
   const yy=3.7+j*.64;
   const p=t=>[35+cos(t)*(3.8+j),yy+sin(t)*(3.6+j*.61),52+j-1+.86*cos(t+.33*j)];
   for(let i=0;i<18;i++)rod(p(i*twice/18),p((i+1)*twice/18),.28,0xc58b48,bronze,6)
 }
 diskHit(35,52,1.75,.11,7.66);
 bollards(f,24,85.8)
}
function carCourt(h,f){
 if(h.id===201){
   reserve(11,-78.5,40,76);
   schools.patch(11,-78.5,39.96,75.94,.038,0x919494,paver);
   reserve(-73,19,21,84);
   schools.patch(-73,19,20.94,83.94,.038,0xbdbaae,paver);
   schools.patch(-81.73,34,2.38,53,.114,0x76925c,grass);
   for(let i=0;i<6;i++){
     const z=11+i*8.87;
     box(-81.68,z,1.68,8.36,.13,.79,0x406d33);
     if(i%2===0)tree(-81.68,z,5.83)
   }
   for(let j=0;j<13;j++){
     const z=-65-j*3.24;
     schools.patch(20,z,6.13,.144,.06,0xede6d3);
     if(j%4===0)lampPost(29.98,z,5.14)
   }
   for(let j=-3;j<=4;j++)schools.patch(j*.88,-95,.48,6.3,.064,ivory);
   for(const q of [-1,1]){
     box(q*6.3,-62,.43,.53,.05,1.43,0xfbc03a);
     box(q*6.3,-62,.46,.59,.82,1.13,metal)
   }
 }else{
   reserve(...f.at(0,11),167,22,f.a);
   f.line(0,11,166.96,21.94,.038,0xabaeae,paver);
   f.line(0,6.1,157,2.77,.058,0xe1daca,paver);
   for(let j=0;j<6;j++){
     const u=(j-2.5)*5.32+38.61;
     const [x,z]=f.at(u,18.84);
     drum(x,z,0,10.41,.103,.071,0xc7c9c8,0,7);diskHit(x,z,.15,0,10.41);
     const col=[0x1e65ae,0xe5bc24,0xad3732][j%3];
     quad(f.point(u,6.72,18.84),f.point(u,10.26,18.84),f.point(u+1.74,10.01,19.15),
       f.point(u+1.77,6.43,19.14),col)
   }
   for(const q of [-1,1]){
     bed(f,q*66,15.74,17.4,5.38);
     bench(f,q*19,8.42)
   }
   for(let j=0;j<8;j++)f.line(-48+j*3.72,13,.167,6.11,.073,ivory)
 }
 homeStreet(h,f)
}
function bouquet(f,u,v){
 const [x,z]=f.at(u,v);
 diskHit(x,z,4.46,.05,.87);
 drum(x,z,.04,.48,5.14,4.93,0x93715e,0,18);
 drum(x,z,.48,.87,4.93,4.43,0x956632,0,18);
 for(let i=0;i<6;i++){
   const a=i*twice/6,c=cos(a),s=sin(a);
   const p=t=>{
     const w=1.39*sin(t),r=2.6-2.16*cos(t),y=4.32-3.46*cos(t);
     return [x+r*c+w*s,y,z+r*s-w*c]
   };
   for(let j=0;j<11;j++)rod(p(j*twice/11),p((j+1)*twice/11),.198,0xe4a93d,bronze,5)
 }
 fine(()=>{
   for(let j=0;j<42;j++){
     const a=j*2.401,r=4.13*Math.sqrt(j/42);
     drum(x+cos(a)*r,z+sin(a)*r,.79,1.21,.76,.58,j%3?0xb5352c:0xf4b236,0,6)
   }
 })
}
function outletParking(){
 // Keep an east-west walking strip aligned with both exterior gates.
 // The gaps between the paired rows are two-way vehicle lanes.
 for(const q of [-1,1]){
   const x=q<0?-65:82;
   reserve(x,-9,46,191);
   schools.patch(x,-9,45.92,190.96,.037,0x8a8c89,paver);
   schools.patch(x,-11,45.62,6.59,.059,0xb6b1a6,paver);
   for(let j=-11;j<=11;j++)schools.patch(x+j*1.88,-11,.757,5.74,.073,0xeae5d9);
   for(const t of [-1,1])for(const p of [-1,1]){
     const X=x+t*11.53,Z=-11+p*46.22;
     for(const a of [-1,1]){
       const u=X+a*3.41;
       schools.patch(u,Z,5.71,70.59,.061,0x6b7273,paver);
       for(let i=0;i<=23;i++)schools.patch(u,Z+(i-11.5)*3.054,5.61,.127,.08,0xf3edde)
     }
     schools.patch(X,Z,1.12,69.99,.114,0x728952,grass);
     for(let j=-1;j<=1;j++)tree(X,Z+j*26.68,5.86,true);
     lampPost(X,Z+p*12.74,6.43)
   }
 }
 reserve(9,83.5,24,11);
 schools.patch(9,83.5,23.92,10.928,.041,0xb59d88,paver);
 reserve(8,98.75,87,19.5);
 schools.patch(8,98.75,86.96,19.42,.041,0xb59d88,paver);
 for(const q of [-1,1])island(8+q*26,98.63,5.37)
}
// Keep a straight departure to the street, away from both entrance axes.
function freightBay(f){
 const {at,line}=f;
 const u=-32,v=9.41,[x,z]=at(u,v),[a,b]=at(u+4.18,v+3.32);
 const [cx,cz]=at(u+5.72,v+7.33);
 mark(81000277-1600,'青白江货车停靠点','栏板轻卡','西馆北侧的装卸位。车还在时，靠近驾驶室就能上车。',
   2.51,a,b,[cx,cz,3.17,x,1.22,z,49],.12,0,x,z);
 const bay=marks[marks.length-1];
 bay.parkYaw=f.a+PI+atan2(model.t,model.c);
 bay.aliases=['青白江货车','青白江轻卡','栏板车','青白江卡车','青白江栏板货车','青江','青江货车','青江栏板轻卡','Qingjiang Dropside Truck','Qingbaijiang truck bay'];
 line(u,v,3.99,7.94,.085,0x737f87,paver);
 for(const q of [-1,1]){
   line(u+q*1.865,v,.116,7.78,.101,0xfaf3da);
   line(u+q*1.457,v+3.83,.738,.12,.103,0xffce5f)
 }
 line(u,v-3.792,3.654,.121,.104,0xf8eed3);
 fine(()=>{
   for(let j=0;j<7;j++)line(u+1.494-j*.495,v-3.482,.213,.334,.106,0xf3c23e);
   line(u,v+3.573,.934,.165,.108,0xf3cca5)
 })
}
function court(h,f){
 const {id,j,depth,style}=h;
 if(id===200)return joyCourt(h,f);
 if(id===201||id===202)return carCourt(h,f);
 const {l,line,at}=f;
 if(id===215){
   outletParking();
   reserve(...at(0,12),178,24,f.a);
   line(0,12,177.96,23.92,.041,0xb59d88,paver);
   for(const q of [-1,1]){
     const [x,z]=at(q*40,12);
     ring(x,z,.094,5.76,7.15,0xe3d7bb,paver,26);
     ring(x,z,.115,0,5.76,0x42888a,water,26);
     drum(x,z,.085,1.75,.42,.32,0xb69c79,0,10);
     drum(x,z,1.75,1.95,1.05,1.92,ivory,0,10);
     drum(x,z,1.95,3.12,.063,.041,0xd2f3ee,jet,7);
     diskHit(x,z,.54,0,1.92);
     for(const n of [-1,1])bench(f,q*40+n*8.66,12);
     bed(f,q*72,12,13,3.44)
   }
   return
 }
 if(id===216){
   reserve(...at(0,29.5),22,59,f.a);
   line(0,29.5,21.98,58.97,.044,0xd1b999,paver);
   for(const q of [-1,1]){
     line(q*5,29.5,.53,58.37,.063,0x91745b);
     for(let j=0;j<3;j++){
       tables(f,q*8.1,13+j*11.38,0x4a718e);
       lampPost(...at(q*8.1,18+j*11.38),4.9)
     }
   }
   return
 }
 if(id===213&&j){
   // The older row of narrow stalls remains between the two halls.
   // Run the dining street along its south side, not through the shops.
   reserve(...at(0,16.31),277,7.43,f.a);
   reserve(...at(0,6.27),15,12.54,f.a);
   line(0,16.31,276.83,7.38,.037,0xc5a687,paver);
   line(0,6.27,14.95,12.52,.037,0xc5a687,paver);
   line(0,19.17,276,.211,.058,0x785741);
   for(const q of [-1,1])for(let k=0;k<5;k++)
     tables(f,q*(17+24*k),15.5,k%2?0xa94836:0x43464a);
   return
 }
 const w=({203:107,204:252,205:253,206:122,207:l-5,208:104,209:52,210:j?20:111,
           211:128,212:94,213:281,214:109,217:72,218:178})[id],shift=id===209?-19:0;
 reserve(...at(shift,depth/2),w,depth,f.a);
 const pale=style==='wing'||style==='pearl'||style==='terrace',warm=id===206||id===213;
 line(shift,depth/2,w-.074,depth-.066,.037,pale?0xd8d4ca:warm?0xcdb39c:0xb4b1ac,paver);
 const x=shift,y=depth*.5;
 // A granite grid, a radial forecourt or paired dark bands follow
 // the street face, never the site's axis-aligned bounding rectangle.
 if(id===203||id===205)fine(()=>shoppingSquare(h,f,w));
 else if(style==='lightbox'){
   for(const k of [-1,1])for(let i=0;i<3;i++)
     ring(...at(k*9,y),.071+.009*(k+1),9+i*2.54,9.59+i*2.54,i%2?0xe7dbca:0x827a76,0,33,.92)
 }else if(style==='terrace'||style==='pearl'||style==='lantern'){
   for(let i=0;i<12;i++)line(x-w*.445+w*.079*i,y,w*.017,depth-1.87,.061,i%3?0xb8b2a7:0x625e59)
 }else{
   const n=ceil(w/10.6);
   for(let i=1;i<n;i++)line(x-w/2+w*i/n,y,.27,depth-.32,.059,0x837e79);
   for(const q of [-1,1])line(x,y+q*depth*.32,w-.63,.318,.078,0xeee5d4)
 }
 if(id===204)fine(()=>shoppingSquare(h,f,w));
 if(j&&id===210)return;
 planters(h,f);
 if(style==='terrace'){
   bed(f,-33,14.92,14,4.19);bench(f,-32,10.98);lampPost(...at(-12,21.22),5.72);
   return
 }
 if(style==='lightbox')bouquet(f,31,27);
 if(!j&&depth>=24)bollards(f,19.4,depth-3.37);
 for(const q of [-1,1]){
   const u=q*w*.388;
   if(style!=='pearl'&&!(style==='lightbox'&&q===1)){
     bed(f,u,depth*.67,min(16.28,w*.167),min(5.16,depth*.195));
     bench(f,u,depth*.67-min(4.2,depth*.282))
   }
   lampPost(...at(q*w*.266,depth*.74),5.03);
   if(w>=118){
     if(id===213)for(let k=0;k<5;k++)tables(f,q*(18+16*k),depth*.49,k%2?0x9e4736:0x464343);
     else{
       if(w>203)bed(f,q*w*.189,depth*.68,16.41,3.13);
       tables(f,q*18.3,6.68,warm?0xb55632:0x4d7664)
     }
   }
 }
}
