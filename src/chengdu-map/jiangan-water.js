// The lake, its islands and two eastward waterways are cuts in the plain.
// Keep dry crossings for the campus ring and the lab courtyard walkway.
const jianganWater=(()=>{
 const west=[-7400,-1684,-14],east=[-7093.6,-1822.4,-36.8];
 function pool(name,[x,z,angle],profiles){
   const c=Math.cos(angle*Math.PI/180),s=Math.sin(angle*Math.PI/180);
   const v=[],rings=[],wet=[],dry=[],edges=[],rows=new Set(),nodes=new Map();
   function node(X,Z){
     const k=X+','+Z;
     if(nodes.has(k))return nodes.get(k);
     v.push(X,Z);const i=v.length/2-1;
     nodes.set(k,i);return i
   }
   let left=Infinity,right=-Infinity;
   for(const vertices of profiles){
     const ring=vertices.map(([u,t])=>{
       const X=Math.round((x+c*u-s*t)*100)/100,Z=Math.round((z+s*u+c*t)*100)/100;
       left=Math.min(left,X);right=Math.max(right,X);rows.add(Z);
       return node(X,Z)
     });
     let i=ring.at(-1);
     for(const j of ring){
       if(v[2*i+1]!==v[2*j+1])edges.push([v[2*i],v[2*i+1],v[2*j],v[2*j+1]]);
       i=j
     }
     rings.push(ring)
   }
   // Sweep the same edges used for swimming. Each consecutive pair of
   // crossings encloses water, every other strip is ground, even on islands.
   const levels=[...rows].sort((a,b)=>a-b);
   const cross=([a,b,A,B],t)=>t===b?a:t===B?A:a+(A-a)*(t-b)/(B-b);
   for(let i=1;i<levels.length;i++){
     const lo=levels[i-1],hi=levels[i],mid=(lo+hi)/2;
     const line=edges.filter(([,a,,b])=>(a<mid)!==(b<mid)).sort((a,b)=>cross(a,mid)-cross(b,mid));
     let l=node(left,lo),L=node(left,hi);
     for(let j=0;j<=line.length;j++){
       const edge=line[j],r=node(edge?cross(edge,lo):right,lo),R=node(edge?cross(edge,hi):right,hi);
       const out=j%2?wet:dry;
       if(L!==R)out.push(l,L,R);
       if(l!==r)out.push(R,r,l);
       l=r;L=R
     }
   }
   return [name,[left,levels[0],right,levels.at(-1)],v,rings,wet,dry]
 }
 const lake=pool('明远湖',west,[
   [[-81,-313],[-70,-360],[-42,-398],[4,-418],[55,-414],[108,-386],[156,-359],
    [189,-363],[217,-378],[238,-368],[238,-337],[213,-296],[203,-272],[217,-247],
    [228,-228],[221,-210],[189,-197],[160,-184],[149,-158],[145,-130],[150,-93],
    [169,-66],[188,-49],[214,-39],[219,-27],[210,-20],[191,-20],[166,-23],
    [155,-19],[144,7],[129,22],[139,44],[129,55],[110,60],[94,35],[77,46],[57,66],[23,79],
    [-13,74],[-38,59],[-60,35],[-78,20],[-83,-2],[-89,-42],[-96,-105],
    [-82,-137],[-61,-169],[-61,-200],[-72,-232],[-91,-274]],
   [[-42,-75],[-29,-61],[-11,-31],[1,-17],[14,0],[26,6],[31,21],[21,28],
    [1,18],[-13,0],[-21,-17],[-31,-34],[-40,-56]],
   [[60,-343],[80,-351],[104,-344],[127,-331],[133,-314],[116,-306],
    [107,-321],[87,-333],[61,-335]]
 ]);
 // Each pair is in its own north/south column, leaving the other pair
 // and the lake disjoint even in the unrotated terrain mesh.
 const canal=(a,b,stream)=>pool('景观水道',east,[[[a,-9],[b,-9],[b,9],[a,9]],stream]);
 return [lake,canal(68,306,[[58,186],[79,181],[92,172],[118,169],[141,174],[196,174],
    [196,185],[144,185],[121,181],[94,183],[75,192],[57,194]]),
   canal(368,713,[[228,174],[317,174],[344,165],[351,170],[320,185],[228,185]])]
})();
