 // The two north-gate pools have one continuous dry causeway. The third
 // pool is on a different axis, opposite the history gallery. Their two
 // enclosing rectangles do not overlap in Z on the downtown terrain.
 const wangjiangWater=(()=>{
   const pair=(name,X,Z,angle,z,d,profiles)=>{
     const c=Math.cos(angle*Math.PI/180),s=Math.sin(angle*Math.PI/180);
     const v=[],wet=[],dry=[],banks=[];
     const point=(x,z)=>{
       v.push(X+c*x-s*z,Z+s*x+c*z);
       return v.length/2-1
     };
     const x=i=>v[2*i],y=i=>v[2*i+1];
     const face=(out,a,b,c)=>{
       if((x(b)-x(a))*(y(c)-y(a))>(y(b)-y(a))*(x(c)-x(a)))out.push(a,c,b);
       else out.push(a,b,c)
     };
     const rect=(out,a,b,c,d)=>{face(out,a,b,c);face(out,c,d,a)};
     for(const [u,w] of profiles){
       const a=point(u-w/2,z-d/2),b=point(u+w/2,z-d/2),m=point(u+w/2,z+d/2),n=point(u-w/2,z+d/2);
       if(banks.length)rect(dry,banks.at(-1)[1],a,n,banks.at(-1)[2]);
       banks.push([a,b,m,n]);rect(wet,a,b,m,n)
     }
     const corners=[0,banks.at(-1)[1],banks.at(-1)[2],3];
     const box=[Math.min(...corners.map(x)),Math.min(...corners.map(y)),Math.max(...corners.map(x)),Math.max(...corners.map(y))];
     // Each rotated bank touches one extreme of its axis-aligned box.
     // Fill just the outer triangle along each edge, including the pair.
     for(let i=0;i<4;i++){
       const a=corners[i],b=corners[(i+1)%4],u=x(a)===box[0]||x(a)===box[2];
       v.push(x(u?a:b),y(u?b:a));face(dry,a,b,v.length/2-1)
     }
     return [name,box,v,banks,wet,dry,{z,d,profiles}]
   };
   return [pair('双荷池',294.8,-10116.9,-27.5,-166,46,[[-40,44],[24,46]]),
           pair('听荷池',880.3,-10213.9,21.72,-60,84,[[499,116]])]
 })();
