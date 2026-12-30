// Retained survey blocks use the same footprint, damage address and
// ground floor as before. Their upper floors and roof are emitted into
// the original mesh, between the original b.begin / b.end markers.
const wangjiangWing=(()=>{
 const residence=new Set([
   'l13.-295.2y','l12.-292.2v','l13.-294.70','l13.-293.1y','l29.-306.1e',
   'l30.-307.6g','l30.-298.0a','l30.-308.32','l31.-299.4c','l31.-301.4w',
   'l31.-300.12','l31.-302.0j','l23.-298.2x','l24.-299.73','l24.-300.1x',
   'l25.-297.2w','l26.-298.72','l26.-299.2l','l19.-324.0q','l22.-326.24',
   'l27.-313.53'
 ]),academic=new Set([
   'l47.-321.5e','l48.-322.41','l47.-324.2c','l44.-323.20','l37.-313.2f',
   'l37.-313.4w','l37.-313.5i','l46.-311.4r','l45.-308.4l','l6.-304.35',
   'l-225.-66.2t','l-209.-72.0i','l-208.-73.35','l-207.-73.6f','l-207.-72.2l',
   'l-236.-49.6r','l-218.-64.19','l-213.-68.3n'
 ]),westGarden=new Set([
   'l-249.-40.6i','l-249.-42.4z','l-249.-39.3g','l-247.-41.0z','l-246.-40.28',
   'l-244.-41.51','l-244.-41.5i','l-241.-42.5k','l-241.-41.19','l-252.-53.58',
   'l-252.-52.16','l-252.-51.3t','l-251.-49.0v','l-250.-48.66','l-249.-43.0y',
   'l-246.-43.11','l-244.-44.6k','l-243.-54.59','l-243.-53.0u','l-241.-43.56',
   'l-241.-44.3z','l-254.-61.5c','l-254.-60.2e','l-254.-59.4z','l-254.-57.11',
   'l-253.-55.6n','l-253.-54.3d'
 ]),eastGarden=new Set([
   'l-218.-73.69','l-217.-72.27','l-216.-72.5z','l-214.-78.6j'
 ]);
 const warm={paint:0xbb8568,band:0x894b37,edge:0xe8d4b7,shade:0x905644,dorm:true,draw};
 const sand={paint:0xd9ac81,band:0xa75a46,edge:0xf0dfbf,shade:0x8f614e,dorm:true,draw};
 const school={paint:0xe2d9c7,band:0xa04a3b,edge:0xe8e0cf,shade:0x795f57,draw};
 const peach={paint:0xe1b38d,band:0xa96246,edge:0xe8d5bf,shade:0x8b6753,dorm:true,ac:true,draw};
 const light={paint:0xe5dacc,band:0xb66139,edge:0xf5e9d6,shade:0x906e5f,dorm:true,ac:true,draw};
 function draw(g,b,loop,lod){
   const {dorm,band,edge,shade}=b.wangjiang;
   const {levels,h,seed}=b,rise=h/levels;
   const near=lod===3;
   for(let j=0;j<loop.length;j++){
     const [x,z]=loop[j],[X,Z]=loop[(j+1)%loop.length],L=hypot(X-x,Z-z);
     if(L<1.9)continue;
     const c=(X-x)/L,s=(Z-z)/L;
     // Positive offset faces the street. All raised details are above
     // the first storey, including narrow returns beside a shop door.
     const p=(u,y,t)=>[x+u*c+t*s,y,z+u*s-t*c];
     function banding(l,r,y,Y,d,col,t=.014){
       g.quad(p(r,y,d),p(l,y,d),p(l,Y,d),p(r,Y,d),col);
       g.quad(p(r,Y,d),p(l,Y,d),p(l,Y,t),p(r,Y,t),col);
       if(near){
         g.quad(p(r,y,t),p(l,y,t),p(l,y,d),p(r,y,d),shade);
         for(const u of [l,r])g.quad(p(u,y,t),p(u,y,d),p(u,Y,d),p(u,Y,t),col)
       }
     }
     // Double cap and short parapet retain the flat walkable roof.
     banding(.018,L-.018,h-.42,h-.105,.17,band);
     banding(.011,L-.011,h-.106,h+.098,.226,edge,-.29);
     if(lod===1||h<6.2||L<4.2)continue;
     const n=max(1,round(L/3.35)),w=L/n;
     if(L>9){
       for(let k=0;k<=n;k+=dorm?4:3){
         const u=k*w;
         banding(max(.009,u-.205),min(L-.009,u+.205),max(3.33,rise+.12),h-.47,.288,band)
       }
     }
     if(L<11.7)continue;
     for(let k=1;k<levels;k++){
       const y=k*rise;
       if(y<2.76||y+.95>=h-.41)continue;
       banding(.25,L-.25,y-.083,y+.097,dorm?.744:.394,edge);
       if(!dorm||!near)continue;
       // Recessed blue balcony panels, metal rails and alternating
       // drying racks break the uniform window shader at eye height.
       banding(.31,L-.31,y+.17,y+.664,.673,0x738083,.592);
       banding(.26,L-.26,y+.739,y+.814,.734,0x404e53,.601);
       for(let i=1;i<n;i++){
         const u=i*w;
         banding(u-.062,u+.062,y+.09,y+.81,.721,0x3e4949,.525);
         if(b.wangjiang.ac&&i%3===1&&y+1.66<h-.45){
           banding(u+.14,u+.968,y+.863,y+1.503,.667,0xc9c2ad,.108);
           banding(u+.237,u+.759,y+.947,y+1.417,.696,0x857e74,.668);
           if(i%2)banding(u-.157,u-.073,y,y+min(3.8,rise),.603,0xd9cbb5,.242)
         }
         if((i*5+seed+k)%8!==1)continue;
         banding(u+.16,u+min(w-.1,1.78),y+2.096,y+2.138,.673,0x5e615e,.572);
         for(const f of [0,1]){
           const x=u+.22+f*.708;
           banding(x,x+.604,y+1.123+f*.121,y+2.097,.69,(i+k+f)%2?0x719198:0xf2dcb8,.635)
         }
       }
     }
     // Keep roof vents within the original irregular outline including
     // narrow L-shaped return wings. No raised collision slab is added.
     if(L<19)continue;
     for(let k=1;k<L/17;k++){
       const u=k*17-5.5,l=u-1.69,r=u+1.69;
       if(r>L-.68)continue;
       const near=-1.47,far=-2.64;
       if([l,r].some(x=>[near,far].some(t=>{const [X,,Z]=p(x,h,t);return b.distance(X,Z)>.001})))continue;
       banding(l,r,h+.017,h+.197,near,0x7a827e,far);
       g.quad(p(l,h+.21,near-.09),p(l,h+.21,far+.09),p(r,h+.21,far+.09),p(r,h+.21,near-.09),0x3e6472)
     }
   }
 }
 return b=>residence.has(b.key)?(b.seed%3?warm:sand):academic.has(b.key)?school:
   westGarden.has(b.key)?peach:eastGarden.has(b.key)?light:null
})();
