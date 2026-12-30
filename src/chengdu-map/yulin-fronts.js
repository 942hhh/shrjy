// Resident doors and shops are selected from the untouched footprint.
// Bands, frames and grilles join its original mesh and destruction span.
const facades=new Map();
function style(keys,paint,edge,rim,kind){
 const skin={paint,edge,rim,kind,draw:drawWing};
 for(const key of keys)facades.set(key,skin)
}
style(['l-72.-291.05','l-71.-290.0n','l-70.-292.3l','l-69.-293.2h',
       'l-68.-293.2s','l-67.-291.5q','l-67.-292.6q'],0xb05c49,0xc8806d,0xefe4cd,1);
style(['l-46.-306.5r','l-46.-302.2h','l-45.-304.39','l-45.-306.4c','l-44.-306.3m'],
       0xcd5d47,0xb13f2e,0x555962,2);
style(['l-87.-271.1w','l-87.-267.64','l-87.-271.2p','l-87.-269.2u',
       'l-86.-270.6o','l-86.-270.1a','l-86.-270.0x'],0xe8e6df,0xb18a6d,0xf3f1e9,3);
style(['l-49.-307.53','l-48.-307.25','l-46.-307.5f','l-45.-307.2a','l-43.-307.5g',
       'l-42.-307.0u','l-41.-307.17','l-47.-303.04','l-47.-302.42','l-46.-301.0b',
       'l-45.-302.53','l-42.-302.0u','l-49.-301.4n'],0xb37860,0x7d5144,0xe1c9a9,4);
style(['l-73.-289.3p','l-71.-289.32','l-71.-288.4x','l-69.-287.0e','l-68.-287.03',
       'l-67.-287.1d','l-66.-288.4g','l-66.-290.1i','l-66.-290.3w','l-65.-291.3a',
       'l-89.-268.22','l-89.-270.2b','l-89.-268.6h','l-88.-270.5h'],0xd3beac,0x967467,0xe9ddc3,5);
const retained=new Set(facades.keys());
function wing(b){return facades.get(b.key)}
function drawWing(g,b,loop,lod){
 const {paint,edge,rim,kind}=b.yulin,home=kind>3,h=b.h;
 const floors=max(1,b.levels),rise=h/floors,high=lod===3;
 for(let i=0;i<loop.length;i++){
   const [x,z]=loop[i],[X,Z]=loop[(i+1)%loop.length],d=hypot(X-x,Z-z);
   if(d<1.64)continue;
   const c=(X-x)/d,t=(Z-z)/d;
   const p=(u,y,a)=>[x+c*u+t*a,y,z+t*u-c*a];
   const face=(l,r,y,H,a,col)=>{
     if(l<r&&H>y)g.quad(p(r,y,a),p(l,y,a),p(l,H,a),p(r,H,a),col)
   };
   function beam(l,r,y,H,a,col,e=.008,full=high){
     if(r-l<.009||H<=y)return;
     face(l,r,y,H,a,col);
     g.quad(p(r,H,a),p(l,H,a),p(l,H,e),p(r,H,e),col);
     if(full){
       g.quad(p(l,y,a),p(r,y,a),p(r,y,e),p(l,y,e),0x645c55);
       for(const u of [l,r])g.quad(p(u,y,e),p(u,y,a),p(u,H,a),p(u,H,e),col)
     }
   }
   if(h<3.8){beam(.05,d-.05,h-.13,h+.04,.16,rim);continue}
   const dorm=kind===5||kind===4&&b.seed%2===1;
   const rail=home?(dorm?.504:.279):kind===3?.511:.626;
   beam(.022,d-.022,h-.459,h-.111,.119,edge);
   beam(.012,d-.012,h-.106,h+.081,rail,rim,-.138);
   if(lod===1||d<3.9)continue;
   const n=max(1,round(d/(home?3.02:3.52))),w=d/n;
   if(!home){
     // Full-height pilasters divide the solid returns from the recessed
     // glazed bays. The lower opening remains completely clear.
     for(let j=0;j<=n;j+=kind===3?3:2){
       const u=w*j;
       beam(max(.025,u-.274),min(d-.028,u+.274),max(3.26,rise+.087),h-.411,rail+.086,edge)
     }
   }
   for(let k=1;k<floors;k++){
     const y=k*rise;
     if(y<2.7||y+1.86>h)continue;
     if(!home){
       beam(.035,d-.035,y-.146,y+.088,rail,rim);
       if(d<5.4)continue;
       if(kind===3){
         beam(.041,d-.041,y+.094,y+.763,rail-.042,0xf1eee5);
         face(.25,d-.25,y+.771,y+.949,rail-.041,0x605249)
       }else{
         beam(.044,d-.044,y+.112,y+.274,rail-.012,edge,.062,false);
         face(.066,d-.066,y+.312,y+.824,.062,0x4f5962);
         beam(.061,d-.061,y+.861,y+.925,rail-.014,0x3e484d,rail-.101,false)
       }
       if(!high)continue;
       for(let j=0;j<n;j++){
         const u=(j+.5)*w;
         face(u-w*.378,u+w*.378,y+.956,min(h-.48,y+2.618),.054,kind===3?0x697e83:0x506670);
         face(u-w*.372,u+w*.372,y+1.001,min(h-.5,y+1.174),.099,0x7f9096);
         face(u-.043,u+.043,y+.973,min(h-.479,y+2.62),.109,rim);
         if(kind!==3)for(let q=-2;q<=2;q++){
           const m=u+w*q*.201;
           face(m-.028,m+.028,y+.223,y+.881,rail-.064,0xb1b8b9)
         }
       }
     }else{
       if(d<5.2)continue;
       beam(.075,d-.075,y-.084,y+.092,.204,rim);
       if(!high)continue;
       for(let j=0;j<n;j++){
         const u=(j+.5)*w;
         if((j+k+b.seed)%7===0){
           beam(u-.512,u+.512,y+.621,y+1.26,.517,0xc8c6b7);
           face(u-.429,u+.104,y+.688,y+1.195,.526,0x77766d);
           continue
         }
         const d1=dorm?.389:.304,L=w*(dorm?.416:.308);
         beam(u-L,u+L,y+.033,y+.181,d1,rim);
         if(!dorm&&j%2)continue;
         face(u-L,u+L,y+.683,y+.755,d1,0x364048);
         for(let m=-2;m<=2;m++){
           const v=u+m*L*.492;
           face(v-.034,v+.034,y+.16,y+.685,d1-.014,0x364048)
         }
         if(dorm&&(j*7+k*3+b.seed)%9===1){
           face(u-.596,u+.132,y+.363,y+.823,d1+.012,0x5d8287);
           face(u+.198,u+.586,y+.369,y+.823,d1+.014,0xe9d5bb)
         }
       }
     }
   }
 }
}
