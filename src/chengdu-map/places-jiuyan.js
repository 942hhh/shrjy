 // Reservation after decoding preserves both the survey slots and the
 // random sequence of all other legacy buildings in a street tile.
 const prior=new Set([
   'l27.-357.31','l27.-357.58','l27.-358.5z','l28.-355.0a','l28.-356.59','l28.-357.17',
   'l28.-358.1t','l28.-358.6a','l28.-359.2g','l29.-356.4w','l29.-357.6z','l29.-358.2y',
   'l29.-358.70','l29.-359.38','l30.-354.3r','l30.-358.12','l31.-346.0l','l31.-346.1l',
   'l31.-346.2p','l32.-346.4v','l32.-346.5u','l32.-346.72','l32.-352.37','l33.-340.10',
   'l33.-345.35','l33.-346.13','l33.-346.1w','l33.-346.2l','l33.-346.5n','l33.-352.3m',
   'l34.-345.21','l34.-345.2t','l34.-345.6r','l34.-345.6s','l35.-344.2q','l35.-345.0z',
   'l36.-344.0h','l36.-344.3r','l37.-334.3w','l38.-335.3a','l39.-334.0q','l39.-338.4g',
   'l40.-337.3v','l41.-335.0t','l41.-355.5u','l42.-334.5j','l42.-356.1w','l43.-354.51',
   'l46.-354.5w','l47.-348.6p'
 ]);
 const quays=[],outlines=[],{shadeTree,patch}=schools;
 const edges=0xeadfcb,steel=0x2d414b,umber=0x60402f,neon=0x61ddd8,amber=0xffaf53;
 const precinct=[];
 function replaced(key){return prior.has(key)}
 function site(id,name,x,z,w,d,a,h,near=300,far=2300){
   place(id,name,x,z,w,d,a,h,near,far);
   const s=model;
   s.infill=s.jiuyan=true;
   s.detailReserve=(X,Z,r)=>{
     const dx=X-x,dz=Z-z;
     return abs(dx*s.c+dz*s.t)<=w*.5+r&&abs(dz*s.c-dx*s.t)<=d*.5+r
   };
   precinct.push(s)
 }
 // Attach the glow to the same parcel as the bulbs, including repairs.
 function frontLight(u,v,r,power){
   const [x,z]=world(u,v);
   (model.frontLights??=[]).push({x,z,r,power,index:model.plots.length})
 }
 function unit(id,draw,outline){
   const key='a'+(15700+id);
   segment(key,draw);
   const lot=plots.get(key).lots[0];
   // The guitar, parked bus and arcade sign keep their own map ink.
   if(outline)outlines.push([lot,outline.map(([x,z])=>world(x,z)),id!==52&&id!==53&&id!==68]);
   return lot
 }
 function rect(x,z,w,d){
   return [[x-w/2,z-d/2],[x+w/2,z-d/2],[x+w/2,z+d/2],[x-w/2,z+d/2]]
 }
 function rayBetween(a,b,w,lo,hi,tint,finish=0,solid=false){
   const u=b[0]-a[0],v=b[1]-a[1];
   box((a[0]+b[0])*.5,(a[1]+b[1])*.5,hypot(u,v),w,lo,hi,tint,finish,atan2(v,u),solid)
 }
 function path(name,points){
   const line=points.map(([x,z,y=0])=>[x,z,y]);
   line.name=name;quays.push(line)
 }
 function walkLinks(){return quays}
 function drawMap(g,x,z,rx,rz,alpha,shellTone){
   if(!precinct.length||alpha<=0||x+rx<700||x-rx>1680||z+rz< -11550||z-rz> -9350)return;
   g.save();g.globalAlpha*=alpha;
   g.lineWidth=4.35;g.strokeStyle='#d3b992';
   for(const line of quays){
     g.beginPath();
     for(const [u,v] of line)g.lineTo(u,v);
     g.stroke()
   }
   for(const [lot,points,building] of outlines)if(!lot.down){
     g.fillStyle=building&&shellTone||(lot.h>30?'#b0a79f':'#c8986e');
     g.beginPath();for(const p of points)g.lineTo(...p);
     g.closePath();g.fill()
   }
   g.restore()
 }
 function* sections(){
   jiuyanBridge();yield;
   stoneCrossing();yield;
   yield* towers();
   yield* waterfront();
   yield* bars();
   yield* courtyards();
   yield* terraces()
 }
