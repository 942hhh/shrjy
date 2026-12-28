 // Split each confluence into wedges, one per incoming reach. Adjacent
 // wedges share a radial edge, including when streamed at different LODs.
 const RiverMouths=(()=>{
   function* join(){
     const nodes=new Map();
     let work=0;
     for(const s of segments){
       if((++work&8191)===0)yield;
       if(s.k!==-1||s.shore)continue;
       for(const end of [0,1]){
         const p=end?s.b:s.a,key=p[0]+','+p[1];
         let list=nodes.get(key);
         if(!list)nodes.set(key,list=[]);
         list.push({s,end})
       }
     }
     const mouths=new Set();
     for(const list of nodes.values()){
       if(list.length<3)continue;
       for(const e of list){
         const {s,end}=e,k=end?-1:1;
         e.angle=atan2(k*s.si,k*s.co);
         if(!s.mouth){
           s.mouth=[[],[]];
           mouths.add(s)
         }
       }
       list.sort((a,b)=>a.angle-b.angle);
       for(let i=0;i<list.length;i++){
         const a=list[i],b=list[(i+1)%list.length];
         const half=(b.angle-a.angle+(i+1===list.length?TAU:0))*.5;
         const theta=a.angle+half,p=a.end?a.s.b:a.s.a;
         // Limit acute mitres so a short arm cannot fold back over its
         // next section. Use one shared corner even for unequal widths.
         const w=(a.s.half+b.s.half)*.5;
         const reach=min(a.s.len,b.s.len);
         const limit=w>reach*.68?.36:.86;
         const r=min(w/max(.15,sin(half)),limit*reach/max(.01,abs(cos(half))),1.45*min(a.s.half,b.s.half)+3);
         const corner=[p[0]+cos(theta)*r,roadWet.h,p[1]+sin(theta)*r];
         a.s.mouth[a.end][1-a.end]=b.s.mouth[b.end][b.end]=corner
       }
     }
     for(const s of mouths){
       const {mouth:m}=s;
       for(const end of [0,1])if(!m[end].length){
         const next=end?s.next:s.prev;
         const w=next?.mouth?(s.half+next.half)*.5:next?.half??s.half;
         m[end]=[-1,1].map(side=>strip(s,end*s.len,side*w,roadWet.h))
       }
       const a=[s.a[0],roadWet.h,s.a[1]],b=[s.b[0],roadWet.h,s.b[1]];
       m.ring=[m[0][0],m[1][0],b,m[1][1],m[0][1],a];
       m.sheets=[0,1].map(i=>{
         // Near a sharp fork the shoreline can be concave. Pick the
         // interior diagonal and wind both halves the same way.
         const u=m[0][i],v=m[1][i];
         const q=i?[b,v,u,a]:[a,u,v,b];
         if(min(cross(q[0],q[1],q[2][0],q[2][2]),cross(q[0],q[2],q[3][0],q[3][2]))<0)q.push(q.shift());
         return q
       });
       m.banks=[0,1].map(i=>{
         const u=m[0][i],v=m[1][i],dx=v[0]-u[0],dz=v[2]-u[2];
         const len=hypot(dx,dz)||1,k=(i?1:-1)/len;
         return {u,v,dx,dz,len,nx:-dz*k,nz:dx*k,side:i?1:-1}
       })
     }
   }
   function cross(a,b,x,z){return (b[0]-a[0])*(z-a[2])-(b[2]-a[2])*(x-a[0])}
   function contains(m,x,z){
     for(const [a,b,c,d] of m.sheets){
       if(cross(a,c,x,z)<=0?
         cross(a,b,x,z)>=-1e-7&&cross(b,c,x,z)>=-1e-7:
         cross(c,d,x,z)>=-1e-7&&cross(d,a,x,z)>=-1e-7)return true
     }
     return false
   }
   function edge(e,t,w,y=.17){
     return [e.u[0]+e.dx*t+e.nx*w,y,e.u[2]+e.dz*t+e.nz*w]
   }
   function coping(m,x,z){
     for(const e of m.banks){
       const u=x-e.u[0],v=z-e.u[2],t=u*e.dx+v*e.dz,w=u*e.nx+v*e.nz;
       if(t>=0&&t<=e.len*e.len&&w>=0&&w<=2.1)return true
     }
     return false
   }
   function draw(g,s,lod){
     for(const sheet of s.mouth.sheets)g.plane(...sheet,s.half,-4,s.off,s.len);
     if(lod<2)return;
     for(const e of s.mouth.banks){
       const a=edge(e,0,0),b=edge(e,1,0);
       g.quad(edge(e,0,0,-2.3),edge(e,1,0,-2.3),b,a,0x968e7d);
       g.quad(a,b,edge(e,1,2.1),edge(e,0,2.1),0xc6bcaa)
     }
     JinjiangBanks.survey(g,s,lod)
   }
   return {join,contains,edge,coping,draw}
 })();
