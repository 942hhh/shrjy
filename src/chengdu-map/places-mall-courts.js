// Furnish only the pedestrian side of each frontage. Ground inlays
// stay on the site, while raised walks belong to the adjoining halls.
const mallCourts=(()=>{
 const enamel=0xece7da,metal=0x394852,wood=0xb37e50,bulb=0xffe5b1;
 function frame(x,z,a,along){
   const c=cos(a),s=sin(a);
   return {a,along,at:(u,v)=>[x+u*c-v*s,z+u*s+v*c]}
 }
 function seatSlats(x,z,a,width=3.52){
   const {at}=frame(x,z,a);
   block(x,z,width,.64,.322,.477,wood,0,a);
   for(const s of [-1,1])box(...at(s*(width*.5-.493),0),.16,.58,.048,.338,metal,0,a);
   fine(()=>{
     for(const s of [-1,1])schools.patch(...at(0,.106*s),width-.018,.026,.484,0x674731,0,a);
     box(...at(0,.273),width-.13,.078,.261,.303,bulb,light,a)
   })
 }
 function palm(x,z,h){
   const first=target.i.length;
   drum(x,z,.08,h,.212,.113,0x806346,0,7,1,false);
   const tip=[x,h,z];
   for(let i=0;i<11;i++){
     const a=i*2.4,s=i%2?2.29:2.83,r=i%2?1.38:.76;
     const bend=pt(x,z,s*.49,h+r,a),end=pt(x,z,s,h+r-.96,a);
     for(const q of [-1,1]){
       const flank=pt(x,z,s*.61,h+r-.15,a+.24*q);
       quad(tip,bend,end,flank,q>0?0x478144:0x649152)
     }
   }
   for(let j=0;j<7;j++)drum(x,z,h-1.26+j*.17,h-1.19+j*.17,.159,.174,0x5f4d37,0,6,1,false);
   if(typeof CityProps==='undefined')return diskHit(x,z,.192,.07,h);
   const [X,Z]=world(x,z);
   CityProps.tag(target,first,'tree',X,.08,Z,.384,h-.08,0x478144,CityProps.crown(X,h+.51,Z,2.37,1.69,0x478144))
 }
 function island(x,z,r,h,seed=0,tropical=false){
   drum(x,z,.039,.36,r*.82,r-.04,0xc7c0b2,0,12,1,false);
   drum(x,z,.36,.47,r,r,enamel,0,12);
   ring(x,z,.48,0,r-.37,0x6a913f,grass,12);
   diskHit(x,z,r,.035,.47);
   if(tropical)palm(x,z,h);
   else if(h>0)(seed%3===0?schools.shadeTree:tree)(x,z,h);
   fine(()=>{
     drum(x,z,.301,.351,r-.04,r-.027,bulb,light,12,1,false);
     const n=r<2?4:7;
     for(let i=0;i<n;i++){
       const a=i*twice/n+seed,dx=x+cos(a)*r*.5,dz=z+sin(a)*r*.5;
       const H=.689+.161*sin(i*4+seed);
       drum(dx,dz,.467,H,.36,.45,i%2?0x437344:0x60904c,grass,5,1,false);
       drum(dx,dz,H,H+.19,.45,.217,i%3?0x83a954:0xefad87,0,5)
     }
   })
 }
 function shade(x,z,a,col,r=1.95){
   const {at}=frame(x,z,a);
   const tip=[x,3.15,z];
   for(let i=0;i<8;i++){
     const u=pt(x,z,r,2.55,PI*i/4),v=pt(x,z,r,2.55,PI*(i+1)/4);
     quad(tip,u,v,null,i%2?col:0xffefcb);
     quad(u,[u[0],2.409,u[2]],[v[0],2.409,v[2]],v,i%2?col:0xf4dcb8)
   }
   drum(x,z,.046,3.19,.073,.056,metal,0,6,1,false);
   diskHit(x,z,.532,.05,.816);
   diskHit(x,z,.068,.816,3.19);
   diskHit(x,z,r,2.516,2.653);
   fine(()=>{
     drum(x,z,.732,.817,.561,.561,wood,0,10);
     for(const q of [-1,1]){
       const [u,v]=at(q,0);
       block(u,v,.57,.56,.4,.47,col,0,a);
       box(u,v,.12,.12,.05,.4,metal,0,a);
       block(...at(q*1.23,0),.081,.546,.47,.92,col,0,a)
     }
   })
 }
 function post(x,z){
   drum(x,z,.04,.79,.13,.127,metal,0,6);
   drum(x,z,.671,.727,.139,.139,bulb,whiteLight,6,1,false);
   diskHit(x,z,.135,.043,.793)
 }
 // Distinguish the two sides of a street from its door axis. The
 // latter also carries warp arrivals, pedestrian routes and chess tables.
 function apron(front,n,portal,type,wing=0){
   const {a,at,along}=front,w=min(112,along*.677),span=w/2;
   const sea=type==='mix',warm=type==='north'||type==='gold'||type==='sun';
   const main=sea?0xb5c9c9:warm?0xd5cab6:type==='woven'?0xbdb8b1:0xc8c3b6;
   const stripe=sea?0x7699a7:warm?0xad9273:0x938e85;
   const slab=(u,v,l,d,h,c,m=0)=>schools.patch(...at(u,v),l,d,h,c,m,a);
   model.paved=true;
   slab(0,n/2,w,n-.08,.049,main,paver);
   slab(0,n/2,portal+3.91,n-.06,.056,stripe,paver);
   for(const q of [-1,1]){
     slab(q*(portal*.5+.34),n/2,.23,n-.06,.064,metal);
     slab(q*(span-.384),n/2,.6,n-.08,.057,stripe,paver)
   }
   fine(()=>{
     for(let v=1.2;v<n-.4;v+=2.7){
       slab(0,v,portal+.25,.146,.071,0xe7dfcd);
       for(const q of [-1,1]){
         slab(q*(portal*.5+1.38),v,.34,.34,.077,bulb,light);
         if(span>portal*.5+3){
           const l=span-portal*.5-2.87;
           slab(q*(span-.82-l/2),v,l,.063,.074,0x9d9484)
         }
       }
     }
     slab(0,1.07,portal+.44,1.12,.08,metal);
     for(let i=-2;i<=2;i++)slab(0,1.07+i*.19,portal+.394,.081,.093,0x758687)
   });
   if(n<7||span<12||sea&&wing)return;
   const v=n*.68,t=type==='woven',r=min(1.75,n*.14);
   for(const q of [-1,1]){
     const u=q*(span-2.28);
     if(t&&!wing&&q<0)continue;
     island(...at(u,v),r,5.88+.5*q,wing+q+2,t);
     if(span>18)seatSlats(...at(u-q*3.96,v),a);
     if(n>=11&&span>19)post(...at(q*(portal/2+2.87),n-1.126));
     if(span>27&&n>=11)lampPost(...at(q*(span-7.62),v),4.527)
   }
 }
 // Half of an elevated gallery belongs to each parcel. If a hall
 // falls, the half on that side goes with it. The other keeps its
 // supporting piers and a clear route back into the surviving hall.
 function bridge([x,z],[X,Z],y,paint=0x536975){
   const d=hypot(X-x,Z-z),a=atan2(Z-z,X-x),{at}=frame(x,z,a);
   const halfSpan=d/2,roof=y+4.082;
   const plate=(u,v,w,t,b,h,c,m=0,hard=false)=>box(...at(u,v),w,t,b,h,c,m,a,hard);
   const p=(u,v,h)=>{const [x,z]=at(u,v);return [x,h,z]};
   // Overlap the hall floor by one jamb depth, using its same stone
   // and material. The overlap accommodates skewed landings.
   plate(halfSpan*.5-.465,0,halfSpan+.93,6,y-.327,y,0xe4ded1,paver,true);
   plate(halfSpan*.5-.29,0,halfSpan+.58,6.18,roof,roof+.287,paint,bronze,true);
   const bays=max(3,round(halfSpan/4.81));
   for(const q of [-1,1]){
     const side=q*2.879;
     plate(halfSpan*.5,side,halfSpan,.135,y,y+1.128,0x47778b,mirrorGlass,true);
     plate(halfSpan*.5,side,halfSpan,.182,y+1.128,y+1.208,metal,bronze);
     plate(halfSpan*.5,side,halfSpan,.153,roof-.154,roof,bulb,light);
     const u=halfSpan*.66;
     plate(u,side*.81,.641,.56,.052,y-.32,0xaaa49a,0,true);
     for(let i=0;i<bays;i++){
       const j=(i+.5)/bays*halfSpan,h=halfSpan*.5/bays;
       plate(j,side,.162,.178,y,roof,paint,bronze);
       if(i%2)rod(p(j-h,side,y+1.2),p(j+h,side,roof),.114,paint);
       else rod(p(j+h,side,y+1.2),p(j-h,side,roof),.114,paint)
     }
     fine(()=>{
       plate(halfSpan*.5,q*2.47,halfSpan,.104,y+.009,y+.017,0xbe9b66,bronze);
       plate(halfSpan*.5,q*3.035,halfSpan,.108,y-.187,y-.083,bulb,light)
     })
   }
 }
 return {frame,island,seatSlats,shade,post,apron,bridge}
})();
