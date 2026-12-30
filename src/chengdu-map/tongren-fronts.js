// Street finishes follow the two original road centrelines. The sampled
// lots keep their wall range, apertures, old shops, stairs and roofs.
const TongrenFronts=(()=>{
 const sky=[0xd5ded8,0xc5cfd0,0xd3d6cd,0xc5d5da,0xdbc6ac];
 const tile=[0xb8a797,0xc4b39a,0xd4cbb6,0xb5ada2,0xc2b09b];
 const districts=[
   {paints:sky,paving:0xb8b4a9,border:0x786f61,roof:0x77685b},
   {paints:tile,paving:0xb6ad9e,border:0x786e69,roof:0x736a61},
   {paints:[0xd8d2bc,0xd4d1b7,0xccbba3],paving:0xb3ac9d,border:0x636663,roof:0x575956},
   {paints:[0xe1e3d8],paving:0xbebfb3,border:0x6e817e,roof:0x789094,clinic:true},
   {paints:[0x9fa8ad],paving:0xc1beb4,border:0x73757b,roof:0x515659,studio:true}
 ];
 const pale=new Set(['l-69.-435.0w','l-68.-436.0l']);
 const bend=[[5,0],[-23.7,-91.7],[-53.3,-142.9],[-95.5,-204.3],[-139,-251.8],[-223,-349]];
 const C=cos(.498),S=sin(.498);
 function area(b){
   const X=b.x+2238.8,Z=b.z+13910;
   if(abs(X)>561||abs(Z)>509||b.yifu||b.linyin||b.wangjiang||b.hall)return;
   if(pale.has(b.key))return districts[3];
   if(b.key==='l-66.-434.5o')return districts[4];
   const u=X*C+Z*S,v=Z*C-X*S,r=min(49,hypot(b.w,b.d))*.57;
   if(u>-374-r&&u<420+r&&abs(v)<44+r)return districts[0];
   if(v> -345-r&&v<142+r&&u<69+r&&u> -245-r){
     for(let j=1;j<bend.length;j++){
       const [a,c]=bend[j-1],[e,f]=bend[j];
       if(v<c+58+r&&v>f-58-r&&abs((u-a)*(f-c)-(v-c)*(e-a))<(42+r)*hypot(f-c,e-a))return districts[1]
     }
     if(v>0&&abs(u-.313*v)<41+r)return districts[1]
   }
   if(u> -60-r&&u<208+r&&abs(v+143)<35+r)return districts[2]
 }
 function relief(g,b,lod,fronts,area){
   if(lod!==3||!fronts.length||b.h<3.78)return false;
   const {h,seed,levels}=b,{length:w,mx,mz,ux,uz}=fronts[0];
   const p=(u,y,v)=>[mx+u*ux+v*uz,y,mz+u*uz-v*ux],orient=atan2(uz,ux);
   const part=(u,v,l,d,y,H,color,m=0)=>{
     const [x,,z]=p(u,y,v);
     box(g,x,y,z,l,H-y,d,orient,color,m)
   };
   const n=max(1,round(w/3.35)),span=w/n;
   const lip=min(3.52,h-.27,max(2.94,h/levels*.94));
   if(area.studio||area.clinic){
     const rim=area.studio?0x41494f:0x688d9b;
     for(let i=1;i<=levels;i++){
       const top=h*i/levels;
       if(top<2.78)continue;
       part(0,.162,w+.047,.37,top-.318,top-.127,area.studio?0xdbd9d1:0x81a4b3);
       if(i===1)continue;
       for(let j=0;j<n;j++){
         const u=span*(j+.5)-w*.5;
         part(u,.111,span-.27,.168,top-2.26,top-.442,area.studio?0x526671:0x7399a8);
         part(u,.221,.072,.097,top-2.23,top-.452,0xb5bec0);
         if(area.studio&&(j+i*2)%4===0)for(let k=0;k<5;k++)
           part(u+.74+k*.123,.281,.073,.217,top-2.26,top-.44,0xc79b59)
       }
     }
     part(0,.63,w+.048,1.34,lip-.128,lip+.04,rim);
     part(0,1.294,w,.12,lip-.244,lip-.112,0xceb889);
     part(0,.923,w-.11,.103,lip-.201,lip-.13,0xffe6ad,-3);
     return true
   }
   if(b.h<7||b.variant>3||w<4.6)return false;
   const awnings=[0x854c39,0x547269,0x9f6046,0x6a7973,0x955236,0x63788a,0xb2884a];
   // Folded fabric, scalloped trim and slatted vents over the old doors.
   for(let i=0;i<n;i++){
     const u=-w*.5+span*(i+.5),l=u-span*.5+.047,r=u+span*.5-.047;
     const k=(seed+i*97)>>>0,tone=awnings[k%7];
     if(k%5===1){
       part(u,.101,r-l,.127,lip-.29,lip+.13,0x64696c);
       for(const t of [-1,0,1])part(u,.172,r-l-.143,.049,lip-.126+t*.108,lip-.088+t*.108,0x838485);
       continue
     }
     const d=k%3===1?.788:1.137;
     g.quad(p(l,lip+.122,.03),p(r,lip+.122,.03),p(r,lip-.214,d),p(l,lip-.214,d),tone,-41,r-l,d);
     g.quad(p(l,lip-.214,d),p(r,lip-.214,d),p(r,lip-.411,d),p(l,lip-.411,d),tone);
     part(u,d,r-l,.043,lip-.441,lip-.406,0xe2c099);
     if(k%2===0)part(u,.176,r-l-.33,.117,lip-.125,lip-.051,0xffd79b,-3)
   }
   part(0,.19,w+.13,.446,h-.26,h-.106,area.roof);
   if(area===districts[2]){
     // A shallow tiled return picks up the slope around Xiaotong Alley.
     g.quad(p(-w*.5,h-.16,.02),p(w*.5,h-.16,.02),p(w*.5,h-.77,.87),p(-w*.5,h-.77,.87),0x525450,-41,w,.92);
     part(0,.839,w,.13,h-.933,h-.748,0x654537)
   }
   return true
 }
 return {area,relief}
})();
