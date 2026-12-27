 // Winter woodland forms its own bounded meshes. A ground-level view
 // does not queue the entire campus for every sun and mirror pass.
 const forestPalette=[
   [0x394d39,0x4d693e,0x66834b,0x7b9859],
   [0x334d3d,0x41684f,0x507957,0x709461],
   [0x29463c,0x3e6453,0x526f57,0x69896a],
   [0x9d6722,0xd69723,0xf0bc28,0xffda53],
   [0xb38230,0xdca629,0xe7be3f,0xffdb79],
   [0x885030,0xb36635,0xcd8344,0xd79d5d]
 ];
 // Store only occupied grid cells, clearance offsets and grove class.
 // Coordinate seeds keep crowns identical across clients, seasons and LOD.
 // Paths and destructible trunk addresses do not depend on the canopy.
 function* campusTrees(){
   const alphabet='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
   let cell=-1,at=0,bits=0,word=0;
   // Decode as we plant, without keeping a second copy of the plan.
   function byte(){
     while(bits<8){word=(word<<6)|alphabet.indexOf(grovePlan[at++]);bits+=6}
     bits-=8;return (word>>>bits)&255
   }
   while(at<grovePlan.length&&grovePlan[at]!=='='){
     let gap=0,shift=0,part;
     do{part=byte();gap|=(part&127)<<shift;shift+=7}while(part>=128);
     cell+=gap+1;
     const tile=byte(),jitter=tile%49;
     const x=cell%197*8-650+jitter%7,z=Math.floor(cell/197)*8-1398+Math.floor(jitter/7);
     let seed=Math.imul(x+768,73856093)^Math.imul(z+1450,19349663)^317531;
     seed=Math.imul(seed^(seed>>>16),0x7feb352d);
     seed=Math.imul(seed^(seed>>>15),0x846ca68b);
     seed=(seed^(seed>>>16))>>>0;
     const tall=tile>=49&&(seed&255)<54,h=(tall?23:10)+(seed>>>8)%11;
     const near=Math.abs(x-26)<172&&z> -480&&z<316;
     const kind=(seed>>>17)%(near?101:72);
     let species=kind<19?0:kind<40?1:kind<49?2:kind<(near?78:58)?3:kind<(near?94:65)?4:5;
     if(tall&&species>3)species=2;
     yield (x+768)|((z+1450)<<11)|((h-6)<<22)|(species<<27)
   }
 }
 function* qForest(){
   const cells=new Map(),groves=model.uestc.groves=[];
   for(const [i,row] of campusWalks.entries()){
     const line=[];
     for(let j=1;j<row.length;j+=2)line.push([row[j]*.25,row[j+1]*.25]);
     const w=row[0]?6.46:2.58;
     for(const segment of dryWalks[i]||[line]){
       inkWalk(segment,w);
       ribbonWalk(segment,w+.47,0xd3c6ae,row[0]?.063:.049,0,0);
       ribbonWalk(segment,w,row[0]?0x888881:0xbaa780,row[0]?.071:.057,0,0)
     }
     if(i%68===67)yield
   }
   for(const b of campusTrees()){
     const x=(b&2047)-768,z=(b>>11&2047)-1450,key=(x>>8)*16+(z>>8);
    // Keep the paved approach to the north court and the hospital clear.
    const u=(x-51.81+z+750.44)*.70710678-59.574,v=(z+750.44-x+51.81)*.70710678;
    if(abs(u)<25&&v>9&&v<74||abs(u)<14&&v>=74&&v<99||
       abs(x+559)<23&&z>-871&&z< -819||westClear(x,z))continue;
     if(!cells.has(key))cells.set(key,[]);
     cells.get(key).push(b)
   }
   const buf=target;
   for(const trees of cells.values()){
     target=arrays();
     for(let i=0;i<trees.length;i++){
       const b=trees[i];
       forestTree((b&2047)-768,(b>>11&2047)-1450,6+(b>>22&31),b>>27);
       if(i%55===54){const prev=target;target=buf;yield;target=prev}
     }
     groves.push(seal(target));
     target=buf;yield
   }
 }
 function forestTree(x,z,h,kind,foliage){
   const start=target.i.length,t=.5+.5*sin(x*2.114+z*.548),p=foliage||forestPalette[kind],pine=kind===2;
   const r=.105+h*.0102,d=pine?3.05+t*1.8:3.22+.177*h+t*1.21,bottom=pine?.221:.364;
   const bark=kind===5?0x816248:0x644b38;
   drum(x,z,0,h*.56,r*1.22,r*.644,bark,0,4,1,false,t);
   if(h>=18&&!pine)for(const f of [-1,1])rod([x,h*.276,z],[x+f*d*.52,h*.499,z+f*(t-.51)*d],.132,bark,0,3);
   const offset=target.i.length-start;
   const u=x+(t-.5)*1.54,v=z+t-.45,n=6,apex=[u+.72-t,h,v];
   // Irregular low, middle and high rings. Two different shoulder
   // heights stop a grove from looking like a row of aligned cones.
   const point=(i,j)=>{
     const a=i*twice/n+5.12*t,f=sin(3*a+i*1.84+t*5.11),q=cos(i*3.01+x);
     const k=(j===0?pine?.71:.336:j===1?1:pine?.58:.79)*d;
     const H=j===0?bottom:j===1?pine?.413:.531:pine?.693:.789;
     return [u+cos(a)*k*(1+.16*f),h*(H+.056*q),v+sin(a)*k*(.97-.14*q)]
   };
   for(let i=0;i<n;i++){
     const j=(i+1)%n,A=point(i,0),B=point(j,0),C=point(i,1),D=point(j,1),E=point(i,2),F=point(j,2);
     quad(A,B,[x,h*(bottom-.038),z],null,p[0],250);
     quad(A,C,D,B,p[i%2],250);
     quad(C,E,F,D,p[1+(i%2)],250);
     quad(E,apex,F,null,p[i%3===1?2:3],250)
   }
   if(typeof CityProps==='undefined')return diskHit(x,z,r,0,h*.56);
   const [X,Z]=world(x,z);
   CityProps.tag(target,start,'tree',X,0,Z,2*r,h*.56,bark,
     CityProps.crown(X,h*(.5+bottom*.5),Z,d,h*(1-bottom),p[2],86+kind,offset))
 }
