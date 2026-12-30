 // Survey coordinates already projected by tools/chengdu/south_extract.py.
 // The angle is measured from +X towards +Z. Individual parcels can be
 // breached and restored without losing the street, trees or other tenants.
 function place(i,name,x,z,w,d,a,h,near=630,far=2480){
   start(i,name,104.073+x/95540,30.5425-z/109600,0,0,w,d,a,h,1,near,far)
 }
 function pinSite(short,hint,u,v,frame,pitch=.16){
   // Local survey and atlas cameras both use (east, south, elevation).
   // The legacy stop helper takes its target in (east, elevation, south).
   const [ax,az,ay,bx,bz,by,angle]=frame;
   stop(short,hint,[ax,az,ay,bx,by,bz,angle],u,v,pitch)
 }
 // Four real circular fillets, shared between the mesh and the touch
 // shape. The dark reveal beneath the upper skin stays open at entrances.
 function fillet(x,z,w,d,r,a=0,n=3){
   const chain=[],co=cos(a),si=sin(a);
   for(let j=0;j<4;j++){
     const left=j===1||j===2,up=j<2;
     const bx=(w/2-r)*(left?-1:1),bz=(d/2-r)*(up?1:-1);
     for(let k=0;k<=n;k++){
       const f=half*(j+k/n),u=bx+r*cos(f),v=bz+r*sin(f);
       chain.push([x+u*co-v*si,z+v*co+u*si])
     }
   }
   return chain
 }
 function shell(poly,lo,hi,color,skin,cap=color,roof=0){
   let x=0,z=0;
   for(const [u,v] of poly){x+=u;z+=v}
   x/=poly.length;z/=poly.length;
   let [a,b]=poly.at(-1);
   for(const [u,v] of poly){
     quad([a,lo,b],[a,hi,b],[u,hi,v],[u,lo,v],color,skin);
     quad([a,hi,b],[x,hi,z],[u,hi,v],null,cap,roof);
     if(lo>.15)quad([a,lo,b],[u,lo,v],[x,lo,z],null,cap,roof);
     a=u;b=v
   }
 }
 function roundBlock(x,z,w,d,r,lo,hi,c,m=0,a=0,roof=cream){
   shell(fillet(x,z,w,d,r,a),lo,hi,c,m,roof);
   hit(x,z,w-2*r,d,lo,hi,a);hit(x,z,w,d-2*r,lo,hi,a);
   for(const l of [-1,1])for(const k of [-1,1]){
     const u=(w*.5-r)*l,v=(d*.5-r)*k;
     diskHit(x+u*cos(a)-v*sin(a),z+u*sin(a)+v*cos(a),r,lo,hi)
   }
 }
 function ribLine(p,q,n,height,w,col,m=0){
   for(let j=0;j<=n;j++){
     const t=j/n;
     box(p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t,w,w,0,height,col,m)
   }
 }
 function hedgeLine(x,z,X,Z,n,h=7,slim=false){
   for(let j=0;j<=n;j++)tree(x+(X-x)*j/n,z+(Z-z)*j/n,h*(.93+.12*sin(3.08*x+4*j)),slim)
 }
 function ledge(x,z,w,d,y,paint=cream,m=0,a=0){
   box(x,z,w,d,y,y+.42,paint,m,a)
 }
 function skyHome(x,z,w,d,h,a=0,col=0x889398){
   section(()=>{
     block(x,z,w,d,0,h,col,balcony,a);
     box(x,z,w*.46,d+.41,4,h+1.5,0xc2bcb1,marble,a);
     ledge(x,z,w+2,d+1.7,h,cream,0,a);
     block(x,z,w*.37,d*.59,h,h+3,0x9e9a95,0,a);
     fine(()=>{
       for(let y=4;y<h-1;y+=6.6)ledge(x,z,w+.78,d+.75,y,0xdad6c9,0,a);
       // Leave a structural centre band on each gable. The side bays
       // and their slab edges are visible from the avenue approaches.
       for(const side of [-1,1]){
         for(const k of [-1,1]){
           const t=side*(w/2+.45),b=k*d*.247,X=x+t*cos(a)-b*sin(a),Z=z+t*sin(a)+b*cos(a);
           box(X,Z,.86,d*.297,2.8,h-.15,0x5c7884,balcony,a);
           for(let y=4;y<h-1;y+=9.9)box(X,Z,1.62,d*.314,y,y+.51,cream,0,a)
         }
         const u=(w/2-.68)*side;
         box(x+u*cos(a),z+u*sin(a),1.55,d+1.03,.15,h+.52,0xd9d2c3,balcony,a)
       }
     })
   })
 }
 function screen(text,x,y,z,w,h,t=0,bg=0x153e53,fg=0xffedb8){
   box(x,z,w+1.25,.47,y-h*.67,y+h*.67,bg,0,t);
   sign(text,x-.391*sin(t),y,z+.391*cos(t),w,h,fg,t)
 }
 // The first rectangle owns a junction. Share every edge coordinate
 // before projection, including at T-joints far from the world origin.
 function tilePlaza(rows,y=.03,owner){
   const cells=rows.map(([x,z,w,d,ink=0xc6beb1,sod=0,part])=>({
     l:x-w/2,r:x+w/2,n:z-d/2,s:z+d/2,ink,sod,part,wide:w>=1.2&&d>=1.2
   }));
   const edges=(a,b)=>Array.from(new Set(cells.flatMap(q=>[q[a],q[b]]))).sort((a,b)=>a-b);
   const u=edges('l','r'),v=edges('n','s');
   for(let i=1;i<u.length;i++)for(let j=1;j<v.length;j++){
     const l=u[i-1],r=u[i],n=v[j-1],s=v[j],x=(l+r)/2,z=(n+s)/2;
     const cell=cells.find(q=>x>=q.l&&x<=q.r&&z>=q.n&&z<=q.s);
     if(!cell||cell.part!==owner||r-l<.0001||s-n<.0001)continue;
     const start=target===model.base&&cell.wide?target.i.length:-1;
     if(cell.sod)box(x,z,r-l,s-n,y-.005,cell.sod,cell.ink,grass);
     else quad([l,y,n],[l,y,s],[r,y,s],[r,y,n],cell.ink,paver);
     if(start>=0)pavingHeight.remember(model,target,start)
   }
 }
 // Join variable-length spans with mitred edges. Ground details share
 // the site's origin and disappear with the near/far visibility groups.
 function approach(points,w,color,y){
   ribbonWalk(points,w,color,y);
   reserveApproach(points,w)
 }
 function reserveApproach(points,w){
   let [x,z]=world(...points[0]);
   for(let i=1;i<points.length;i++){
     const [X,Z]=world(...points[i]),dx=X-x,dz=Z-z,r=w*.5+.6;
     if(dx*dx+dz*dz>.01)footpaths.push({x,z,dx,dz,r,len2:dx*dx+dz*dz,
       l:min(x,X)-r,h:max(x,X)+r,n:min(z,Z)-r,s:max(z,Z)+r});
     x=X;z=Z
   }
 }
 function ribbonWalk(points,w,color=0xd1b693,y=.062,edge=0xe8dac5,trim=.28,emit=quad){
   const rows=points.map(([x,z],i)=>{
     const a=points[max(i-1,0)],b=points[min(i+1,points.length-1)];
     const f=atan2(z-a[1],x-a[0]),g=atan2(b[1]-z,b[0]-x);
     const angle=i===0?g:i===points.length-1?f:atan2(sin(f)+sin(g),cos(f)+cos(g));
     const k=1/max(.65,cos(angle-(i===0?g:f)));
     return r=>[x-r*k*sin(angle),y,z+r*k*cos(angle)]
   });
   for(let i=0;i<rows.length-1;i++){
     const a=rows[i],b=rows[i+1],r=w*.5;
     emit(a(-r),a(r),b(r),b(-r),color,paver,i,0);
     if(trim)for(const s of [-1,1])emit(a(r*s),a((r+trim)*s),b((r+trim)*s),b(r*s),edge,paver,i,s)
   }
 }
 // A single adjoining path on its own level needs no clipping. Keep
 // its original diagonal, with both kerbs facing up for the receiver.
 function surfaceRibbon(points,w,color,y,edge,trim){
   ribbonWalk(points,w,color,y,edge,trim,(a,b,c,d,ink,m,j,s)=>{
     const p=points[j],q=points[j+1];
     const start=target===model.base&&w>=1.2&&hypot(p[0]-q[0],p[1]-q[1])>=1.2?target.i.length:-1;
     if(s<0)quad(a,d,c,b,ink,m);
     else quad(a,b,c,d,ink,m);
     if(start>=0)pavingHeight.remember(model,target,start)
   })
 }
 // Draw each junction once. The centres own crossings ahead of the
 // edging. Earlier centre lines continue through a gap in the later ones.
 function ribbonCrossings(paths,y=.062){
   const lanes=[],edges=[],mask=[],tiles=[];
   const side=(a,b,p)=>(p[0]-a[0])*(b[2]-a[2])-(p[2]-a[2])*(b[0]-a[0]);
   for(const [points,w,color,edge,trim] of paths){
     ribbonWalk(points,w,color,y,edge,trim,(a,b,c,d,ink,m,j,s)=>{
       const p=points[j],q=points[j+1];
       const corners=side(a,b,c)>0?[a,b,c,d]:[d,c,b,a];
       (s?edges:lanes).push({corners,ink,wide:w>=1.2&&hypot(p[0]-q[0],p[1]-q[1])>=1.2,
         l:min(a[0],b[0],c[0],d[0]),r:max(a[0],b[0],c[0],d[0]),
         n:min(a[2],b[2],c[2],d[2]),s:max(a[2],b[2],c[2],d[2])})
     })
   }
   // Subtract a convex strip a half-plane at a time. Clipped corners
   // keep the same height and world-space material as the source.
   function cut(poly,strip,out){
     if(strip.some((a,i)=>poly.every(p=>side(a,strip[(i+1)%4],p)<1e-8))){
       out.push(poly);return
     }
     for(let i=0;i<4&&poly.length>=3;i++){
       const a=strip[i],b=strip[(i+1)%4],keep=[],outside=[];
       let p=poly[poly.length-1],s=side(a,b,p);
       for(const q of poly){
         const t=side(a,b,q);
         if(s>1e-8&&t< -1e-8||s< -1e-8&&t>1e-8){
           const k=s/(s-t),v=[p[0]+k*(q[0]-p[0]),y,p[2]+k*(q[2]-p[2])];
           keep.push(v);outside.push(v)
         }
         if(t>= -1e-8)keep.push(q);
         if(t<=1e-8)outside.push(q);
         p=q;s=t
       }
       if(outside.length>=3)out.push(outside);
       poly=keep
     }
   }
   for(const row of lanes.concat(edges)){
     const {corners,ink}=row;
     let pieces=[corners];
     for(const strip of mask){
       if(row.l>=strip.r||row.r<=strip.l||row.n>=strip.s||row.s<=strip.n)continue;
       const next=[];
       for(const p of pieces)cut(p,strip.corners,next);
       pieces=next;
       if(!pieces.length)break
     }
     for(const p of pieces)tiles.push({p,ink,wide:row.wide});
     mask.push(row)
   }
   // Split the opposite edge at the same intersections before float32
   // conversion. Otherwise a long diagonal can open up at the join.
   const vertices=tiles.flatMap(t=>t.p).sort((a,b)=>a[0]-b[0]);
   for(const {p,ink,wide} of tiles){
     const rim=[];
     let x=0,z=0;
     for(let i=0;i<p.length;i++){
       const a=p[i],b=p[(i+1)%p.length],dx=b[0]-a[0],dz=b[2]-a[2],l=dx*dx+dz*dz;
       x+=a[0];z+=a[2];rim.push(a);
       const dots=[],left=min(a[0],b[0])-1e-7,right=max(a[0],b[0])+1e-7;
       const north=min(a[2],b[2])-1e-7,south=max(a[2],b[2])+1e-7;
       let low=0,high=vertices.length;
       while(low<high){
         const mid=(low+high)>>1;
         if(vertices[mid][0]<left)low=mid+1;else high=mid
       }
       for(let j=low;j<vertices.length&&vertices[j][0]<=right;j++){
         const q=vertices[j];
         if(q[2]<north||q[2]>south)continue;
         const f=(q[0]-a[0])*dx+(q[2]-a[2])*dz;
         if(f>1e-8&&f<l-1e-8&&abs(side(a,b,q))<1e-8)dots.push({q,f})
       }
       let last=0;
       for(const {q,f} of dots.sort((a,b)=>a.f-b.f))if(f-last>1e-8){rim.push(q);last=f}
     }
     const start=target===model.base&&wide?target.i.length:-1;
     if(rim.length<=4&&rim.length===p.length)quad(p[0],p[1],p[2],p[3],ink,paver);
     else for(let i=0;i<rim.length;i++)quad(rim[i],rim[(i+1)%rim.length],[x/p.length,y,z/p.length],null,ink,paver);
     if(start>=0)pavingHeight.remember(model,target,start)
   }
 }
 function pocket(x,z,r,h,seed=0){
   const tone=[0x90ab59,0x739a45,0x609052,0x5e8c3b][seed%4];
   ring(x,z,.106,0,r+.35,0xe1d9ba,paver,10,.85);
   drum(x,z,.097,.17,r,r-.058,tone,grass,10,.85);
   tree(x,z,h);
   fine(()=>{
     const f=sin(x*1.035+z);
     for(let i=0;i<3;i++){
       const a=f+.61*i,u=x+r*.66*cos(a),v=z+r*.57*sin(a),s=.48+.11*i;
       drum(u,v,.15,.77,s,s*1.12,i%2?0x58843b:0x426e47,grass,6);
       drum(u,v,.75,1.09,s*1.13,s*.42,i===0&&seed%3===0?0xd6895f:0x88a450,0,6)
     }
   })
 }
 function rest(x,z,a){
   const d=0x6e5440;
   box(x,z,3.8,.77,.36,.49,0xae7752,0,a);
   box(x-.32*sin(a),z+.32*cos(a),3.78,.085,.46,.93,d,0,a);
   for(const s of [-1,1])box(x+1.34*s*cos(a),z+1.34*s*sin(a),.18,.69,0,.375,carbon,0,a)
 }
