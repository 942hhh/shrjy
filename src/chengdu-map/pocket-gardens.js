// Private courtyards are gone. A clipped lawn and two level walks occupy
// the usable ground. Tile ownership and the colour map use the same plan.
const PocketGardens=(()=>{
 const index=new Map();
 const outline=[[-.68,-1],[.68,-1],[1,-.68],[1,.68],[.68,1],[-.68,1],[-1,.68],[-1,-.68]];
 const lawns=[0x779b51,0x688e4b,0x86a85a,0x799645],stone=[0xc9c8b4,0xc9b79a,0xbdb9a7,0xb8b5ac];
 const flowers=[0xd89178,0xb295c2,0xeac05f,0xd1676c],near=(x,z)=>index.get(id(floor(x/96),floor(z/96)));
 function prepare(){
   if(index.size)return;
   for(const [x,z,w,d,bearing] of gardenPlots){
     const a=PI*bearing/128,c=cos(a),s=sin(a),t=tile(x,z);
     const q={x,z,w,d,c,s,a,k:(round(x*4)^round(z*4)^bearing)&3};
     (t.pockets??=[]).push(q);
     const r=hypot(w,d)+4;
     for(let i=floor((x-r)/96);i<=floor((x+r)/96);i++)
       for(let j=floor((z-r)/96);j<=floor((z+r)/96);j++){
         const k=id(i,j);
         if(!index.has(k))index.set(k,[]);
         index.get(k).push(q)
       }
   }
 }
 function at(x,z,r=0){
   const rows=near(x,z);
   if(!rows)return false;
   for(const q of rows){
     const X=x-q.x,Z=z-q.z,u=abs(q.c*X+q.s*Z)/(q.w+r),v=abs(q.c*Z-q.s*X)/(q.d+r);
     if(u<=1&&v<=1&&u+v<=1.68)return true
   }
   return false
 }
 function plot(g,q,close){
   const {x,z,w,d,a,c,s,k}=q;
   const p=(u,v,y)=>[x+c*u-s*v,y,z+s*u+c*v];
   const strip=(u,v,h,l,b,tint)=>g.quad(p(u-l,v+b,h),p(u+l,v+b,h),p(u+l,v-b,h),p(u-l,v-b,h),tint);
   const ring=outline.map(([u,v])=>p(w*u,d*v,.022));
   for(let i=1;i<ring.length-1;i++)g.triangle(ring[0],ring[i+1],ring[i],lawns[k]);
   const small=min(w,d),diam=max(w,d);
   if(small<1||diam<1.95)return;
   // The walk remains at street grade. Split crossing strips so the
   // centre never has two differently coloured coplanar faces.
   const r=min(1.19,small*.39),path=stone[k];
   strip(0,0,.038,w,r,path);
   if(d>2.5)for(const i of [-1,1])strip(0,i*(r+d)*.5,.038,r,(d-r)*.5,path);
   if(close&&small>=2.6){
     for(const sign of [-1,1]){
       for(const j of [-1,1]){
         strip(j*(w+r)*.5,sign*(r-.068),.046,(w-r)*.5,.055,0x958d7e);
         strip(sign*(r-.068),j*(d+r)*.5,.046,.055,(d-r)*.5,0x958d7e)
       }
     }
     strip(0,0,.046,r*.76,r*.76,0xe1dac6);
     strip(0,0,.054,r*.55,r*.55,k%2?0x997962:0x8f9982)
   }
   function clear(X,Z,r){
     const v=fine.get(cell(X,Z));
     return !v||!v.ways.some(l=>nearCurve(l,X,Z,r))&&!v.water.some(l=>nearCurve(l,X,Z,r+1.5))&&
       !lotHit(v,X,0,Z,r,5,.28,true)
   }
   if(small<2.6){
     if(close&&w>2.2)for(const f of [-1,1]){
       const [X,,Z]=p(f*w*.44,f*d*.67,0);
       bed(g,X,Z,min(.52,d*.21),d*.25,d*.24,flowers[k])
     }
     return
   }
   const radius=min(3.64,(small-r)*.51);
   for(const i of [-1,1])for(const j of [-1,1]){
     const u=i*(w*.59+r*.21),v=j*(d*.53+r*.31),[X,,Z]=p(u,v,0);
     if(!clear(X,Z,.69))continue;
     if(i*j===(k%2?1:-1)&&small>=3.9){
       const h=radius*(1.36+.12*k)+2.19;
       grove(g,X,Z,radius,h,(k+3+i)%7,close);
       if(close)bed(g,X,Z,.17,radius*.94,radius*.81,0x4c753f);
       if(w>14&&d>6){
         const [A,,B]=p(i*(r+2.17),v,0);
         if(clear(A,B,.81))grove(g,A,B,2.26,5.1,k+2,close)
       }
     }else{
       const size=min(2.19,radius);
       bed(g,X,Z,.29+size*.18,size,size*.91,0x51713d);
       if(close){
         for(let m=-1;m<2;m++){
           const [A,,B]=p(u+m*size*.52,v+(m===0?-.21:.16)*size,0);
           bed(g,A,B,.42+size*(m===0?.39:.27),size*.42,size*.49,flowers[(k+(i<0?1:0))%4])
         }
       }
     }
   }
   if(small>=5.6){
     const wood=k%2?0xa96840:0xb78052;
     for(const dir of [-1,1]){
       const u=dir*w*.50,v=dir*(r+.78),[X,,Z]=p(u,v,0);
       if(!clear(X,Z,1.27))continue;
       const first=g.index.length;
       for(const m of [-1,1]){
         const [a1,,a2]=p(u+m*.81,v,0);
         box(g,a1,0,a2,.19,.403,.52,a,0x655649)
       }
       box(g,X,.403,Z,2.14,.095,.57,a,wood);
       const [U,,V]=p(u,v+dir*.247,0);
       box(g,U,.49,V,2.14,.34,.085,a,wood);
       CityProps.tag(g,first,'sign',X,0,Z,.54,.51,wood,CityProps.body(X,.45,Z,2.14,.81,.58,wood,-a))
     }
   }
 }
 function draw(g,t,level){for(const q of t.pockets)plot(g,q,level===3)}
 function map(g,x,z,rx,rz,scale,retained){
   g.fillStyle=scale>.19?'#759965':'#749263';
   for(let i=floor((x-rx-54)/tileSpan);i<=floor((x+rx+54)/tileSpan);i++)
     for(let j=floor((z-rz-54)/tileSpan);j<=floor((z+rz+54)/tileSpan);j++){
       const t=tiles.get(id(i,j));
       if(!t?.pockets)continue;
       if(!t.pocketPath){
         const path=t.pocketPath=new Path2D();
         retained?.add(t);
         for(const {x,z,w,d,c,s} of t.pockets){
           for(let n=0;n<outline.length;n++){
             const u=w*outline[n][0],v=d*outline[n][1],X=x+c*u-s*v,Z=z+s*u+c*v;
             if(n)path.lineTo(X,Z);else path.moveTo(X,Z)
           }
           path.closePath()
         }
       }
       g.fill(t.pocketPath)
     }
 }
 return {prepare,at,draw,map}
})();
