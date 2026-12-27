// Wound strips. A seam group only shares normals across gently curving faces.
const tones=[0xffffff,0xffffff,0xb6c9d4,0x162029,0xfff5da,0xff2a23,0xffa219,0x273953,0x8193aa,0x8decff,0x1b2b3d,0xff422f,0x307bff,0xd5dce5,0x101823,0xd4e8ff];
const lerp3=(p,q,t)=>[mix(p[0],q[0],t),mix(p[1],q[1],t),mix(p[2],q[2],t)];
const plus=(p,q,k=1)=>[p[0]+k*q[0],p[1]+k*q[1],p[2]+k*q[2]];
const nrm=v=>{const l=1/(hypot(...v)||1);return v.map(x=>x*l)};
const cross3=(u,v)=>[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];
const dot3=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
const upward=(p,k)=>[p[0],p[1]+k,p[2]];
const shift=(p,x,y=0,z=0)=>[p[0]+x,p[1]+y,p[2]+z];
const sc=(col,k)=>(clamp(round((col>>16)*k),0,255)<<16)|(clamp(round((col>>8&255)*k),0,255)<<8)|clamp(round((col&255)*k),0,255);
class MeshKit{
 constructor(L=0){this.L=L;this.j=0;this.p=[];this.n=[];this.a=[];this.t=[];this.i=[];this.groups=new Map();this.s=0}
 face(v,col,mat=0){
   const n=v.length;
   if(n<3)return;
   if(col<0){mat=col;col=tones[-mat]}
   let u=cross3(plus(v[1],v[0],-1),plus(v[n-1],v[0],-1));
   if(n>3)u=plus(u,cross3(plus(v[2],v[1],-1),plus(v[3],v[1],-1)));
   if(dot3(u,u)<1e-16)return;
   u=nrm(u);
   let a=this.p.length/3;
   for(let o=0;o<n;o++){
      const p=v[o];
      if(this.s){
        const key=((round(p[0]*2500)*40121+round(p[1]*2500))*40121+round(p[2]*2500))*256+this.s;
        let r=this.groups.get(key);
        if(!r)this.groups.set(key,r=[]);
        r.push(a+o)
      }
      this.p.push(...p);this.n.push(...u);
      this.a.push((col>>16)/255,((col>>8)&255)/255,(col&255)/255,abs(mat));
      this.t.push(this.L,this.j)
   }
   for(let i=2;i<n;i++){
      const u=v[0],w=v[i-1],p=v[i];
      const ax=w[0]-u[0],ay=w[1]-u[1],az=w[2]-u[2],bx=p[0]-u[0],by=p[1]-u[1],bz=p[2]-u[2];
      if(abs(ay*bz-az*by)+abs(az*bx-ax*bz)+abs(ax*by-ay*bx)>1e-11)this.i.push(a,a+i-1,a+i)
   }
 }
 q(a,b,c,d,col,mat=0){this.face([a,b,c,d],col,mat)}
 link(u,v,col,closed=false,mat=0){
   const n=u.length;
   for(let i=0;i<n-(closed?0:1);i++){let k=(i+1)%n;this.q(u[i],u[k],v[k],v[i],col,mat)}
 }
 strip(rows,col,closed=false,mat=0){for(let i=1;i<rows.length;i++)this.link(rows[i-1],rows[i],col,closed,mat)}
 box(x,y,z,w,h,d,col,mat=0,a=0,p=0,r=0){
   const start=this.p.length/3;
   let q=trs(A,x,y,z,w,h,d,a,p,r);
   const row=t=>[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]].map(([u,v])=>{lens.set(u,v,t).applyMatrix4(q);return [lens.x,lens.y,lens.z]});
   const lo=row(-.5),hi=row(.5);
   this.link(lo,hi,col,true,mat);this.face(lo,col,mat);this.face(hi,col,mat);
   if(this.L&&x===0&&w>=.4&&w<.55&&h<.21&&d<.12&&abs(z)>.84*this.L)
     (this.plates??=[]).push([start,this.p.length/3])
 }
 pipe(a,b,w,h,col,mat=0,caps=false,axis=null){
   let d=nrm(plus(b,a,-1)),k=nrm(cross3(d,axis||(abs(d[1])>.969?[0,0,1]:[0,1,0]))),l=cross3(k,d);
   let row=p=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([u,v])=>plus(plus(p,k,.5*u*w),l,.5*v*h));
   let u=row(a),v=row(b);this.link(u,v,col,true,mat);
   if(caps){this.face(u,col,mat);this.face(v,col,mat)}
 }
 rail(pts,w,h,col,mat=0,axis=null){for(let i=1;i<pts.length;i++)this.pipe(pts[i-1],pts[i],w,h,col,mat,false,axis)}
 disc(x,y,z,r,w,col,axis=0,mat=0,n=12,inner=0){
   const ring=(t,r)=>Array.from({length:n},(_,i)=>{
     let a=TAU*i/n,s=sin(a)*r,c=cos(a)*r;
     return axis===0?[x+t,y+c,z+s]:axis===1?[x+c,y+t,z+s]:[x+c,y+s,z+t]});
   let u=ring(-w/2,r),v=ring(w/2,r);this.link(u,v,col,true,mat);
   if(!inner){this.face(u,col,mat);this.face(v,col,mat)}
   else{let a=ring(-w/2,inner),b=ring(w/2,inner);this.link(u,a,col,true,mat);this.link(v,b,col,true,mat);this.link(a,b,col,true,mat)}
 }
 batch(cap=64,window=false){
   const parts=this.pack(cap,window);let part;
   do{part=parts.next()}while(!part.done);
   return part.value
 }
 *pack(cap,window=false){
   if(!this.i.length)return null;
   let nGroup=0;
   for(let r of this.groups.values()){
      if(++nGroup%640===0)yield;
      if(r.length<2)continue;
      const normals=r.map(i=>this.n.slice(i*3,i*3+3));
      for(let j=0;j<r.length;j++){
         let n=normals[j];
         for(let k=0;k<r.length;k++)if(j!==k&&dot3(normals[j],normals[k])>.559)n=plus(n,normals[k]);
         let l=hypot(...n);
         for(let k=0;k<3;k++)this.n[3*r[j]+k]=n[k]/l
      }
   }
   if(this.i.length>16000)yield;
   const g=new T.BufferGeometry();
   // Per-vertex finish, normals and panel weights fit normalized attributes.
   // Local positions retain full precision so glazing and trim share seams.
   const colors=new Uint8Array(this.a.length),normals=new Int16Array(this.n.length),links=new Uint16Array(this.t.length);
   for(let i=0;i<colors.length;i++)colors[i]=round(this.a[i]*(i%4===3?17:255));
   for(let i=0;i<links.length;i++)links[i]=round(this.t[i]*(65535/8));
   for(let i=0;i<normals.length;i++)normals[i]=round(clamp(this.n[i],-1,1)*32767);
   g.setAttribute('position',new T.BufferAttribute(new Float32Array(this.p),3));
   g.setAttribute('normal',new T.BufferAttribute(normals,3,true));
   g.setAttribute('lacquer',new T.BufferAttribute(colors,4,true));
   g.setAttribute('hinge',new T.BufferAttribute(links,2,true));
   if(this.i.length>16000)yield;
   g.setIndex(this.i);const b=new Batch(g,cap,true,!window,true,window?glazed:painted);g.dispose();
   if(window)b.mesh.renderOrder=5;
   if(this.L&&cap<=128){b.pressLength=this.L;b.plates=this.plates}
   return b
 }
}
// Large tail skins, door faces and long bright strips have different source
// topology. Refine bends only on a damaged model, once per shared LOD. Even
// split points on both sides of each edge keep the panels joined.
function pressKit(base){
 if(base.pressed)return base.pressed;
 const {position,normal,lacquer,hinge}=base.g.attributes;
 let count=position.count;
 const reserve=(array,n)=>{const next=new array.constructor(n);next.set(array);return next};
 let xyz=reserve(position.array,(count+4096)*3),art=reserve(lacquer.array,(count+4096)*4),
   dir=reserve(normal.array,(count+4096)*3),link=reserve(hinge.array,(count+4096)*2);
 const edges=new Map(),index=[],src=base.g.index.array,L=base.pressLength;
 const scale=base.cap>96?1.74:1;
 const labels=base.plates&&new Uint8Array(count);
 if(labels)for(const [a,b] of base.plates)labels.fill(1,a,b);
 let plate=false;
 function weight(a,b){
   a*=3;b*=3;
   // Engraved letters sit only 4.5 mm above the support. Keep the
   // chord error smaller than that clearance across the whole plate.
   if(plate)return max(abs(xyz[a]-xyz[b]),abs(xyz[a+1]-xyz[b+1]))/.074;
   const depth=max(abs(xyz[a+2]),abs(xyz[b+2]))/L;
   const width=max(abs(xyz[a]),abs(xyz[b]));
   if(min(xyz[a+1],xyz[b+1])>1.31||max(xyz[a+1],xyz[b+1])<.22||depth<.67&&width<.616)return 0;
   const end=depth>.73;
   return max(abs(xyz[a]-xyz[b])/(end?.178:.63),abs(xyz[a+1]-xyz[b+1])/.267,
     abs(xyz[a+2]-xyz[b+2])/(end?.426:.258)/max(1,L*.42))/scale
 }
 function middle(a,b){
   const key=min(a,b)*1048576+max(a,b);
   let k=edges.get(key);
   if(k!=null)return k;
   k=count++;edges.set(key,k);
   if(count>xyz.length/3){
     const cap=count+8192;
     xyz=reserve(xyz,cap*3);dir=reserve(dir,cap*3);
     art=reserve(art,cap*4);link=reserve(link,cap*2)
   }
   for(let j=0;j<3;j++){
     xyz[3*k+j]=(xyz[a*3+j]+xyz[b*3+j])*.5;
     dir[3*k+j]=round((dir[a*3+j]+dir[b*3+j])*.5)
   }
   for(let j=0;j<4;j++)art[4*k+j]=art[4*a+j];
   link[2*k]=link[2*a];link[2*k+1]=link[2*a+1];
   return k
 }
 function tri(a,b,c,ab,bc,ca,level=0){
   const w=max(ab,bc,ca);
   // Long diagonal slivers can straddle the transition between bands.
   if(w<=1||level===14){index.push(a,b,c);return}
   if(w===bc){const q=a;a=b;b=c;c=q}
   else if(w===ca){const q=c;c=b;b=a;a=q}
   const k=middle(a,b),kc=weight(k,c);
   tri(a,k,c,weight(a,k),kc,weight(c,a),level+1);
   tri(k,b,c,weight(k,b),weight(b,c),kc,level+1)
 }
 for(let i=0;i<src.length;i+=3){
    const a=src[i],b=src[i+1],c=src[i+2];
    if(labels)plate=labels[a];
    tri(a,b,c,weight(a,b),weight(b,c),weight(c,a))
 }
 if(index.length===src.length)return base.pressed=base;
 const g=new T.BufferGeometry();
 g.setAttribute('position',new T.BufferAttribute(xyz.subarray(0,count*3),3));
 g.setAttribute('normal',new T.BufferAttribute(dir.subarray(0,count*3),3,true));
 g.setAttribute('lacquer',new T.BufferAttribute(art.subarray(0,count*4),4,true));
 g.setAttribute('hinge',new T.BufferAttribute(link.subarray(0,count*2),2,true));
 g.setIndex(index);
 const b=new Batch(g,base.cap,true,base.cast,base.mirror,base.mesh.material);g.dispose();
 b.mesh.renderOrder=base.mesh.renderOrder;
 return base.pressed=b
}
function put(b,mat,paint,hp=1,stop=0,extra=0,t=0){
 if(!b)return false;
 if(b.pressLength&&hp>=2&&hp<65536&&(hp>=16384||t<=-20488))b=pressKit(b);
 if(glazingFrame!==frame||glazingTime!==sim)rainCoat();
 let j=b.add(mat,paint,hp,stop,extra,t);return j>=0
}
function fit(parent,work,x,y,z,w=1,h=1,d=1,a=0,p=0,r=0){
 return work.multiplyMatrices(parent,trs(G,x,y,z,w,h,d,a,p,r))
}
function cubeAt(m,x,y,z,w,h,d,col,t=5,a=0,p=0,r=0,B=dyn){
 model(m,x,y,z,w,h,d,col,t,a,p,r,B)
}
