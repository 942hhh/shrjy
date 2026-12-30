// Upper shells have a matching thickness in the damage mesh and the
// mall's contact mask. Light coves, benches and shop displays stay local.
const ivory=0xf4f0e7,metal=0x353e47,burnished=0xb7824e;
function band(f,u,w,n,profile,col,m=0){
 // Profile returns [height, outward reach, thickness]. Build a closed
 // ribbon, including the soffit visible when coming out of a doorway.
 const sample=i=>{
   const t=i/n,k=u+(t-.5)*w,[y,d,b]=profile(2*t-1);
   return [f.point(k,y,d),f.point(k,y+b,d),f.point(k,y+b,.012),f.point(k,y,.012)]
 };
 let p=sample(0);
 quad(...p,col,m);
 for(let i=1;i<=n;i++){
   const q=sample(i);
   for(let j=0;j<3;j++)quad(p[j],p[j+1],q[j+1],q[j],col,m);
   p=q
 }
 quad(...p,col,m)
}
function portico(h,f){
 const {panel,point,l}=f,{style,wall,accent,step}=h;
 const w=min(21,l*.61),c=style==='pearl'||style==='wing'?ivory:accent;
 if(style==='wing'){
   for(const q of [-1,1]){
     const r=[point(0,4.2,.16),point(q*16,5.9,.16),point(q*15,6.75,6.1),point(0,4.84,8)];
     quad(...r,ivory,bronze);
     rod(r[2],r[3],.17,0xfac372,light);
     fine(()=>{for(let j=0;j<=8;j++){
       const t=j/8;
       rod(point(q*t*16,4.2+1.7*t,.16),point(q*t*15,4.84+1.91*t,8-1.9*t),.106,c)
     }})
   }
   return
 }
 panel(0,2.2,w,4.34,step-.77,step-.52,c,bronze,true);
 panel(0,4.32,w+.24,.254,step-.83,step-.42,metal);
 panel(0,4.458,w-.28,.062,step-.79,step-.705,0xffe2ab,whiteLight);
 fine(()=>{
   for(let j=-3;j<=3;j++){
     panel(w*j/7.7,2.18,.129,4.3,step-.883,step-.772,wall);
     panel(w*j/7.7,2.44,.162,1.36,step-.954,step-.887,0xfff1c8,whiteLight)
   }
   for(const q of [-1,1]){
     const p=q*(w/2-.67);
     panel(p,3.63,.41,.41,0,step-.81,metal,0,true);
     panel(p,3.85,.13,.058,.28,step-1.11,0xffc27a,light);
     if(style==='lantern')for(let j=1;j<=3;j++){
       const [x,z]=f.at(q*(j*2.16+1.83),3.99);
       rod([x,3.84,z],[x,4.36,z],.033,metal);
       drum(x,z,3.53,3.87,.524,.25,0xc64526,0,8);
       drum(x,z,3.18,3.53,.25,.524,0xe65b31,0,8);
       drum(x,z,2.98,3.19,.101,.162,0xe4a857,light,6)
     }
   }
 })
}
function tower(h,x,z,w,d,H,col){
 const a=h.a,C=cos(a),S=sin(a),p=(u,v)=>[h.x+C*u-S*v,h.z+S*u+C*v];
 block(...p(x,z),w,d,h.H,H,col,office,a);
 box(...p(x,z),w+.54,d+.54,H-.79,H+.12,metal,0,a);
 box(...p(x,z),w*.64,d*.68,H+.12,H+2.93,0x919395,0,a);
 for(const q of [-1,1]){
   box(...p(x,z+q*(d/2+.31)),w+.46,.096,H-.51,H-.28,0xffdd93,light,a);
   for(const t of [-1,1])box(...p(x+q*w*.486,z+t*d/2),.884,.93,h.H,H-.78,0xc8baa6,0,a)
 }
 fine(()=>{
   for(let j=-2;j<=2;j++)
     box(...p(x+w*j*.144,z),.121,d+.52,h.H+.2,H-.87,h.accent,bronze,a);
   for(const q of [-1,1])for(let j=-2;j<=2;j++)
     box(...p(x+q*(w/2+.096),z+j*d*.148),.33,.183,h.H,H-.91,ivory,0,a)
 })
}
// Outdoor switchbacks above the two opposite wings of the water court.
// All three decks are continuous and the lowest joins the indoor aisle.
function veranda(h,f){
 const {at,panel,line,point,l}=f,{n,step}=h;
 const rim=u=>6.23+1.21*cos(u*.152)+.37*sin(.197*u+.59*h.j);
 const stairs=10.19,width=3.48,low=-31,high=-11;
 reserve(...at(0,6.18),80,12.36,f.a);
 function balustrade(u,v,U,V,y){
   const a=point(u,y,v),b=point(u,y+.99,v),c=point(U,y+.99,V),d=point(U,y,V);
   const L=hypot(d[0]-a[0],d[2]-a[2]);
   hit((a[0]+d[0])/2,(a[2]+d[2])/2,L,.134,y,y+1.11,atan2(d[2]-a[2],d[0]-a[0]));
   quad(a,b,c,d,0x366566,mirrorGlass);rod(b,c,.084,silver)
 }
 for(let level=1;level<n;level++){
   const y=step*level,N=27;
   for(let j=0;j<32;j++){
     const a=j*2.5-40,b=a+2.5,u=(a+b)*.5,R=rim(a),S=rim(b);
     const atA=height=>point(a,height,R),atB=height=>point(b,height,S);
     const p=atA(y),q=atB(y);
     quad(point(a,y,-.025),p,q,point(b,y,-.025),0xb6a490,paver);
     quad(atA(y-.608),p,q,atB(y-.608),ivory);
     quad(point(a,y-.608,-.025),atA(y-.608),atB(y-.608),point(b,y-.608,-.025),0xaea89a);
     hit(...at(u,(R+S)*.25),2.512,(R+S)*.5+.086,y-.608,y,f.a);
     if(a>=-12.5&&a< -5||a>=-35&&a< -30&&level<n-1)continue;
     balustrade(a,R,b,S,y);
     if(j%7<4&&abs(u)>7.6){
       fine(()=>{
         const d=rim(u)-.49;
         panel(u,d,2.45,.727,y+.012,y+.52,0x60803f);
         for(let k=-1;k<=1;k++){
           const v=rim(u+k*.74);
           drum(...at(u+k*.74,v-.42),y+.46,y+.83+.3*sin(u+k),.56,.46,
             k===0?0x567643:0x739750,0,6);
           if(k===0||j%3===0)panel(u+k*.74,v+.167,.314,.282,y-.78-.36*cos(k+u),y+.512,0x3e6939)
         }
       })
     }
   }
   for(const q of [-1,1])balustrade(40*q,.03,40*q,rim(40*q),y);
   panel(-8,8.66,6,6.63,y-.264,y-.016,0xb8aa9b,0,true);
   balustrade(-12.5,11.99,-5,11.99,y);
   balustrade(-5,rim(-5),-5,11.99,y);
   balustrade(-12.5,rim(-12.5),-12.5,8.46,y);
   if(level<n-1){
     panel(-32.5,8.66,5,6.63,y-.264,y-.016,0xb8aa9b,0,true);
     balustrade(-35,11.99,-30,11.99,y);
     balustrade(-35,rim(-35),-35,11.99,y)
   }
   const rise=step/N,d=(high-low)/N,b=y-step;
   for(let k=0;k<N;k++){
     const u=low+(k+.5)*d,Y=b+(k+1)*rise;
     panel(u,stairs,d+.013,width,Y-rise-.149,Y,0x919190,0,true);
     fine(()=>line(u-d*.429,stairs,.079,width,Y+.023,k%9===0?0xf0b54c:ivory))
   }
   for(const q of [-1,1]){
     const v=stairs+q*width*.5;
     quad(point(low,b,v),point(low,b+1.06,v),point(high,y+1.06,v),point(high,y,v),0x42726d,mirrorGlass);
     rod(point(low,b+1.06,v),point(high,y+1.06,v),.092,metal);
     for(let j=0;j<10;j++){
       const x=low+2*j;
       hit(...at(x+1,v),2,.127,b+step*j/10-.11,b+step*(j+1)/10+1.07,f.a)
     }
   }
   fine(()=>{
     for(const u of [10,16.3,22.6,28.9]){
       const [x,z]=at(u,2.42);
       drum(x,z,y+.023,y+.721,.136,.111,metal,0,6);
       drum(x,z,y+.721,y+.814,.734,.734,0xf8e3c7,0,8);
       for(const q of [-1,1]){
         panel(u+q,2.42,.494,.594,y+.056,y+.477,0xac6b46);
         panel(u+q*1.19,2.42,.103,.594,y+.478,y+.893,0x6e4635)
       }
       rod([x,y+.814,z],[x,y+2.73,z],.063,metal);
       drum(x,z,y+2.49,y+2.96,1.83,.09,level===3?0xd79e8e:0xf4e4cc,0,8)
     }
   })
 }
}
function joyGlass(h,f){
 const {panel,face,point}=f;
 // Green projecting volumes interrupt the long run of balcony slabs.
 for(const q of [-1,1]){
   const u=q*56.8;
   panel(u,2.38,20.51,4.58,h.step,h.H+4.02,0x15706c,mirrorGlass);
   panel(u-q*6.19,4.93,4.36,.98,h.step+.49,h.H+4.96,0x27545a,mirrorGlass);
   for(const k of [-1,1])panel(u+k*10.24,4.64,.339,.432,h.step,h.H+4.14,metal);
   fine(()=>{
     for(let j=-5;j<=5;j++)face(u+j*1.79,4.831,.099,h.step,h.H-h.step+4.27,metal);
     for(let j=1;j<=5;j++)face(u,5.481,20.3,h.step*j+.27,.226,metal);
     panel(u+q*3.41,4.92,11.36,.481,12.29,24.5,0x192637);
     for(let j=0;j<7;j++){
       const a=point(u+q*(j-1.37)*1.214,13.41,5.21);
       const b=point(u+q*(j-.87)*1.214,14.79+1.532*j,5.21);
       rod(a,b,.39,j%2?0x8db9b9:0xe6ae62,bronze)
     }
   })
 }
}
function terrace(h,f){
 const {style,H,step,n}=h,{l,at,face,panel}=f;
 const garden=style==='terrace',joy=style==='joy',w=l-.53;
 const phase=h.j*1.43;
 const rise=(j,t)=>joy&&j>1?.72*cos(7.6*t+phase+j*.58):0;
 const reach=(t,j)=>1.06+(garden?2.02:1.54)*(.5+.5*cos(PI*(1.26*t+j*.22)+phase))+
   (joy?.54*cos(PI*(t*2.9+.17*j)):0);
 for(let j=1;j<=n;j++){
   const y=j*step-(j===n?.51:.39);
   band(f,0,w,joy?28:14,t=>[y+rise(j,t),reach(t,j),j===n?1.24:.91],ivory);
   fine(()=>{
     band(f,0,w,joy?28:14,t=>[y+rise(j,t)-.101,reach(t,j)-.063,.071],0xffdd9b,whiteLight);
     if(j===n||garden&&j>1||joy&&j>1)for(let k=-7;k<=7;k++){
       const t=k/8,u=w*t/2;
       const d=reach(t,j);
       if(d<1.32||abs(u)<9)continue;
       const b=y+rise(j,t)+(j===n?1.24:.91);
       panel(u,d-.625,min(9,w/18),.754,b,b+.42+.17*cos(k*2+j),0x557143);
       for(const q of [-1,1]){
         const [x,z]=at(u+q*1.25,d-.384);
         drum(x,z,b+.17,b+.71+.29*sin(j+k*q),.84,.51,k%2?0x799854:0x568649,0,6)
       }
     }
   })
 }
 const w2=min(18,l*.177);
 for(const q of [-1,1]){
   const u=q*(l*.5-w2*.62);
   panel(u,.224,w2,.422,step+.4,H-.65,joy?h.accent:0xb7a98f,bronze);
   fine(()=>{for(let k=-3;k<=3;k++)face(u+w2*k/8,.452,.092,step+.48,H-step-1.3,0xf5d5a3,light)})
 }
 if(garden){
   // The bulging centre bay rises through the stepped terraces.
   band(f,0,48,14,t=>[step,3.63-2.71*t*t,H-step-.42],0x3e8391,mirrorGlass);
   fine(()=>{for(let k=-6;k<=6;k++){
     const t=k/7;
     panel(t*24,3.72-2.71*t*t,.175,.22,step,H-.47,metal)
   }})
 }
}
function angledPortal(h,f){
 const {l,point,panel}=f,{H,style,accent,wall,step}=h;
 const amber=style==='amber',w=min(l*.232,31.5);
 for(const q of [-1,1]){
   const u=q*(w+l/2)/2;
   panel(u,.33,l/2-w,.61,step+.3,H+.13,wall,bronze);
   const n=amber?4:2;
   for(let k=0;k<n;k++){
     const a=14+k*2.12,b=w*.82+k*2.01,s=.82+k*.27,t=H-k*.95;
     const p=point(q*a,step,s),r=point(q*b,t,s+1.1);
     quad(p,r,point(q*(b+1.75),t,s+.75),point(q*(a+1.87),step,s-.4),
       k%2?0x9c653d:accent,bronze);
     rod(p,r,.117,0xffd293,light);
     panel(q*b/2,s+1.03,b,.235,t-.48,t+.08,accent,bronze)
   }
   const width=min(22,l*.14);
   panel(u,.7,width,.2,step+1.15,H-1.51,0x314454,mirrorGlass);
   for(let j=0;j<3;j++)panel(u+(j-1)*width*.251,.852,width*.21,.168,
     step+2.6+j*1.33,H-3.63+j*.37,[0xb86044,0xda9959,0x647580][j]);
   fine(()=>{
     const count=ceil((l/2-w)/2.15);
     for(let i=0;i<count;i++)panel(q*(w+(i+.4)*2.15),.67,.13,.113,step+.5,H-.28,accent,bronze)
   })
 }
}
function wing(h,f){
 const {l,panel,point}=f,{H,step}=h;
 for(const q of [-1,1]){
   const w=(l-58)/2;
   panel(q*(l/2-w/2),.45,w,.68,step+.39,H+.13,0xe9d3b2);
   fine(()=>{
     const count=ceil(w/4.51),d=w/count;
     for(let j=0;j<4;j++)for(let i=0;i<count;i++){
       const u=q*(29+(i+.5)*d),y=step+1.8+3.46*j;
       quad(point(u-d*.5,y+.42,.826),point(u,y+2.19,.826),point(u+d*.5,y+.42,.826),
         point(u,y-1.56,1.25),[0xf4e9cf,0xe9d5b6,0xe4c9a1][(i+j)%3],bronze)
     }
   });
   for(let j=0;j<5;j++)panel(q*(17.2+j*2.37),.67,1.4,.75,step,H+.31-j*.26,
     j%2?0xd59e57:ivory,bronze)
 }
}
function current(h,f){
 const {l,panel}=f,{step,H,style}=h;
 if(style==='ripple'){
   for(const q of [-1,1])for(let j=0;j<3;j++){
     const x=q*(l*.102+j*l*.151);
     for(const a of [-1,1])band(f,x,l*.15,8,t=>{
       const valley=1-t*t,y=(H+step)*.5+q*t*1.81;
       return a===-1?[step,1.05,y-step-3.9*valley]:[y+3.9*valley,1.05,H-y-3.9*valley]
     },ivory)
   }
   for(const q of [-1,1])panel(q*8,.435,1.63,.78,step,H+.94,0xb58e59,bronze)
 }else{
   for(let j=0;j<4;j++){
     const k=step+2.2+j*3.66;
     const y=t=>k+1.37*cos(2.1*PI*t+.6*j);
     band(f,0,l-.18,26,t=>[y(t),.89,.82],j===3?h.accent:ivory);
     fine(()=>band(f,0,l-.18,26,t=>[y(t)-.13,.78,.104],0xffcb89,light))
   }
 }
}
function pearl(h,f){
 const {l,panel}=f,{step,H}=h;
 for(const q of [-1,1]){
   panel(q*l*.433,.615,l*.13,1.18,step,H+.11,ivory);
   const w=l*.26;
   const y=t=>H-1.84-(H-step-2.29)*((1+q*t)*.5)**3;
   band(f,q*l*.263,w,14,t=>[y(t),1.44,H+.5-y(t)],0xe3e4e9);
   fine(()=>band(f,q*l*.263,w,14,t=>[y(t)-.37,1.33,.249],0xbda274,bronze))
 }
 panel(0,.74,l*.266,1.4,H-1.84,H+.5,0xe3e4e9);
 panel(0,.7,l*.266,1.26,H-2.21,H-1.961,0xbda274,bronze);
 fine(()=>{
   for(let j=-17;j<=17;j++)panel(j*l*.027,1.49,.18,.13,H-.91,H+.41,0xc2c6ca)
 })
}
function outsideRing(h,f){
 const {l,point,panel,at,face}=f,{H,step,wall,accent}=h;
 if(h.style==='outlet'){
   panel(0,1.39,l,2.76,H-.42,H+.51,ivory);
   panel(0,1.14,l,2.32,step-.32,step+.127,0x58433e);
   for(let j=-9;j<=9;j++){
     const u=l*j/20;
     if(!j)continue;
     panel(u,.65,1.21,1.13,step,H-.46,wall);
     panel(u,2.41,.68,.67,0,H-.41,ivory,0,true);
     panel(u,2.41,.923,.923,3.84,4.32,0xd4c8b6);
     const p=point(u-4.6,H,.45),r=point(u+4.6,H,.45),q=point(u,H+2.43,.45);
     quad(p,q,r,null,j%2?wall:0xb17553);rod(p,q,.168,ivory);rod(r,q,.168,ivory);
     fine(()=>{
       panel(u,2.319,l/20-.35,.1,step+1.11,step+1.22,metal);
       for(let k=-4;k<=4;k++)panel(u+.91*k,2.32,.092,.08,step+.18,step+1.11,metal)
     })
   }
   if(h.j===2){
     const x=h.x,z=h.z,y=H+13;
     block(x,z,9,9,H,y,0xac6646);
     block(x,z,9.34,9.34,y,y+6,ivory);
     box(x,z,10,10,y+5.71,y+6.28,0x7e6250);
     drum(x,z,y+6.28,y+14,7.02,.313,0x984b32,shingle,4,1,true,PI/4);
     for(const q of [-1,1]){
       const at=z+q*4.766;
       for(let i=0;i<12;i++){
         const a=twice*i/12;
         box(x+2.19*cos(a),at,.222,.108,y+2.87+2.19*sin(a),y+3.1+2.19*sin(a),metal)
       }
       rod([x,y+3,at],[x+.49,y+4.782,at],.114,metal);
       rod([x,y+3,at],[x+.99,y+2.15,at],.154,metal)
     }
   }
 }else if(h.style==='ocean'){
   for(const q of [-1,1])for(let j=0;j<4;j++){
     const u=q*(12.47+j*1.23);
     panel(u,1.06+j*.37,1.18,2.18+j*.49,.05,H+2.31-j*.79,wall,0,true)
   }
   panel(0,1.51,34,3.06,H-1.8,H+2.32,wall);
   for(let i=0;i<14;i++){
     const p=t=>point(11.96*cos(t),step+6.94*sin(t),1.01);
     rod(p(PI*i/14),p(PI*(i+1)/14),.375,accent,bronze);
     rod(point(0,step,1.07),p(PI*i/14),.069,accent)
   }
   for(const q of [-1,1])panel(q*24.6,.66,13,1.22,step,H,wall);
   // A long aquarium window on the upper concourse.
   for(const q of [-1,1]){
     const u=q*12.5;
     panel(u,-12.27,11,1.27,step,2*step-.25,0x11799e,water,true);
     panel(u,-12.27,11.31,1.49,step,step+.47,metal);
     panel(u,-12.27,11.31,1.49,2*step-.58,2*step-.25,0x69bce7,whiteLight);
     fine(()=>{
       for(let i=-5;i<=5;i++){
         const k=u+i*.84,b=step+2.1+1.12*sin(2.21*i+q);
         const p=(a,y)=>point(k+a,b+y,-12.96);
         quad(p(-.34,0),p(0,.206),p(.31,0),p(0,-.178),i%3?0x93d4db:0xe6bc59);
         quad(p(-.24,0),p(-.476,.176),p(-.468,-.17),null,0x83bdca)
       }
     })
   }
 }else if(h.style==='shell'){
   for(let i=0;i<13;i++){
     const b=step+i*1.22;
     band(f,-14,34,13,t=>[b,1.01+(1-t*t)*(6.03-2.12*(i/13)**2),1.157],i%2?0xcacaca:0xe2e2db,bronze)
   }
   for(let i=1;i<=4;i++)panel(19.7,1.25,32,2.5,step*i-.78,step*i+.089,ivory);
   drum(...at(8,2.61),.03,H+.53,1.79,1.79,0x989692,bronze,12);
   diskHit(...at(8,2.61),1.79,0,H+.53);
   for(let i=1;i<=4;i++)drum(...at(8,2.61),i*step-.52,i*step-.24,1.87,1.87,accent,0,12)
 }else{
   for(let i=1;i<=5;i++)for(const q of [-1,1]){
     const u=q*(38+i*2.21),b=i*step-.43;
     panel(u,1.14+i*.16,64+5*i,2.61+i*.27,b,b+.73,wall);
     face(u,2.53+i*.31,63+5*i,b-.132,.115,0xffd8a3,light)
   }
   for(const q of [-1,1])tower(h,q*61,-1,38,32,110,0x8b9fa4)
 }
}
function bays(h,f){
 if(h.id>=215&&h.id<=218)return outsideRing(h,f);
 const {H,step,style,accent,wall,tint}=h,{l,panel,face,point}=f;
 if(style==='joy'||style==='terrace')return terrace(h,f);
 if(style==='amber'||style==='galleria')return angledPortal(h,f);
 if(style==='wing')return wing(h,f);
 if(style==='ripple'||style==='river')return current(h,f);
 if(style==='pearl')return pearl(h,f);
 if(style==='trumpet'&&!h.j){
   // Flared steel fan above the pedestrian entrance at Wukuaishi.
   for(let i=0;i<10;i++){
     const k=i/5-1,q=k+.2;
     const p=t=>point(7.6*t,step,1.1+1.1*cos(1.57*t));
     const r=t=>point(21.9*t,H+3.9,1.42+5.3*cos(1.57*t));
     quad(p(k),r(k),r(q),p(q),0x263643,mirrorGlass);
     rod(p(k),r(k),.23,0x7b8387)
   }
 }
 const count=max(4,2*round(l/31)),span=l/count;
 for(let i=0;i<count;i++){
   const k=i-(count-1)*.5,u=k*span,d=abs(k);
   if(d<1.1&&style!=='lightbox')continue;
   if(style==='arcade'){
     const height=H-(i%3)*1.31;
     panel(u,.48,span-1.02,.92,step+.18,height,i%2?wall:accent);
     panel(u,1.12,span-3.11,.474,step+1.26,height-.9,tint,mirrorGlass);
     panel(u,1.56,span-.93,1.16,height-.12,height+.37,metal)
   }else if(style==='canyon'){
     for(let j=1;j<h.n;j++){
       const w=span*(.62+.1*j),y=j*step;
       panel(u,.886,w,1.63,y+.92,y+2.51,ivory);
       panel(u,1.73,w-.2,.155,y+.809,y+.95,accent,bronze)
     }
   }else if(style==='lightbox'||style==='lantern'){
     const lit=style==='lightbox'&&d>1&&d<4.2;
     const b=step+(lit?.07:1.42),end=H-(lit?2.43:.07);
     panel(u,.54,span-.29,1.01,b,end,lit?0xefbc68:wall,lit?light:bronze);
     if(!lit)panel(u,1.16,span-2.1,.38,b+1.4,end-1.51,tint,office);
     fine(()=>{
       for(let j=-2;j<=2;j++)panel(u+j*span*.183,1.42,.167,.18,b,end,metal);
       for(let j=b+3;j<end;j+=3.02)face(u,1.526,span-.48,j,.153,metal);
       if(!lit)for(const q of [-1,1])face(u+q*(span/2-.41),1.58,.103,b,end-b,0xffcf86,light)
     })
   }else{
     panel(u,.49,span-.48,.82,H-3.46,H+.04,wall);
     panel(u+span*.43,.36,1.37,.62,step,H-3.47,i%3===0?accent:metal)
   }
 }
 if(style==='lightbox')panel(0,.43,l+1.33,2.06,H+.18,H+.75,0xffde7d,whiteLight)
}
function atrium(h,room){
 const {step,H,accent}=h,{angle,pos,run,voidW,shop}=room;
 // Keep the entire western flight and both landings clear. Cluster
 // suspended forms above the opposite side of the void.
 fine(()=>{
   for(let j=-2;j<=2;j++){
     const v=j*run*.153,u=voidW*.207;
     const [x,z]=pos(u,v),y=H-4.83-1.46*cos(.81*j+h.id);
     rod([x,H-.27,z],[x,y+.59,z],.034,0x2f3134);
     drum(x,z,y-.47,y+.41,.68,1.12,j%2?accent:0xe6b77f,bronze,7);
     drum(x,z,y+.42,y+.52,1.13,1.13,0xffeaad,whiteLight,7)
   }
   if(shop-voidW/2<12||run<15)return;
   for(const q of [-1,1]){
     const u=q*(shop+voidW/2)*.5;
     for(const k of [-1,1]){
       const [x,z]=pos(u,k*run*.303);
       box(x,z,1.89,4.8,.068,.48,0x977659,0,angle,true);
       box(x,z,1.53,2.29,.48,.732,0x60784b,0,angle);
       drum(x,z,.732,1.47,.81,.51,0x789450,0,7)
     }
   }
 })
}
// Display recesses use physical frames and a shallow plinth. The
// colours alternate at shop boundaries, leaving every portal clear.
function windowRow(h,f){
 const {l,panel,point,face}=f;
 const n=min(7,Math.floor((l/2-9.8)/8.3));
 if(!n)return;
 const first=13.61,last=min(l/2-4.57,61.6);
 fine(()=>{
   for(const q of [-1,1])for(let j=0;j<n;j++){
     const u=q*(n===1?first:first+(last-first)*j/(n-1));
     if(h.style==='ocean'&&j===0||h.style==='outlet'&&j%2===0)continue;
     const i=h.id*7+j*11+(q+1)*2,k=i%5;
     const color=[0x9f4133,0xab815a,0x395b54,0x503b38,0x535964][k];
     const width=6.89;
     face(u,.112,width,.29,2.65,k===1?0x865944:0x28404d);
     panel(u,.254,width,.374,3.04,3.84,color);
     panel(u,.374,width,.73,.03,.269,0x626162);
     for(const t of [-1,1]){
       panel(u+t*width*.485,.231,.135,.418,.253,3.07,metal);
       face(u+t*(width*.475-.113),.41,.096,.485,2.38,0xffd5a4,light)
     }
     for(let t=-2;t<=2;t++){
       const x=u+t*1.03,b=.79+.19*sin(t+h.id),m=k<3?0xe5b58d:0xb89a63;
       face(x,.226,.938,.289,b,color);
       face(x,.257,.61,.293+b,.25+.29*cos(t*.89)+.33,m);
       if(!(j%2))face(x,.277,.553,b+1.19,.28,0xe3cfad,light)
     }
     if((i%3)!==0){
       const shade=(u,v)=>point(u,3.45-.306*v,v);
       for(let t=-3;t<=3;t++){
         const x=u+t*.96;
         quad(shade(x-.48,.486),shade(x+.48,.486),shade(x+.48,1.55),shade(x-.48,1.55),t%2?color:ivory)
       }
       panel(u,1.553,6.8,.089,2.78,2.962,color)
     }else panel(u,.24,width+.25,.91,3.894,4.041,0xffd8aa,whiteLight)
   }
   for(const q of [-1,1]){
     const u=q*(min(9.6,l*.284)*.5+.386);
     panel(u,.209,.356,.331,.041,4.31,h.wall,bronze);
     panel(u,.414,.144,.081,.252,3.919,0xffdb99,light)
   }
 })
}
function rooftop(h){
 const {x,z,w,d,H,a}=h,C=cos(a),S=sin(a);
 const pt=(u,v)=>[x+C*u-S*v,z+S*u+C*v];
 const swap=w>d,L=max(w,d),D=min(w,d);
 const roof=(u,v)=>swap?pt(u,v):pt(v,-u),b=a+(swap?0:-half);
 if(L<55)return;
 for(const q of [-1,1]){
   // Recess mechanical plant from the public edge and keep the
   // central roof lantern free of ducts and office towers.
   const u=q*L*.334,v=(q>0?-.21:.2)*D;
   if([205,207,211,218].includes(h.id))continue;
   if(h.style==='joy'){
     const r=min(14,D*.214);
     box(...roof(u,v),L*.245,r,H+.035,H+.437,0x577043,grass,b);
     box(...roof(u,v),L*.197,r*.27,H+.46,H+.556,0xd4c7b3,paver,b);
     fine(()=>{
       for(let k=-3;k<=3;k++){
         const [a,c]=roof(u+k*.029*L,v+(k%2?1:-1)*r*.28);
         const top=H+2.74+.66*sin(u+k*1.09);
         drum(a,c,H+.274,H+1.86,.136,.097,0x604538,0,6);
         drum(a,c,H+1.36,top,1.137,1.72,0x396737,0,7);
         drum(a,c,top,top+.83,1.72,.655,0x799751,0,7)
       }
     })
   }else{
     const p=roof(u,v),w=Math.min(L*.17,16);
     block(...p,w,5.17,H,H+1.48,0x8b8a85,0,b);
     fine(()=>{
       box(...p,w+.15,5.29,H+1.47,H+1.69,0xcdccc7,0,b);
       for(let k=-1;k<=1;k++){
         const [a,c]=roof(u+k*w*.302,v);
         drum(a,c,H+1.71,H+1.95,1.19,1.11,metal,0,10);
         drum(a,c,H+1.95,H+2.01,.842,.827,ash,0,10)
       }
     })
   }
 }
}
function gateAccent(h,f){
 const {id,H,step,wall,accent}=h,{panel,face,point}=f;
 if(id===204){
   fine(()=>{
     for(const q of [-1,1])for(let j=0;j<19;j++){
       const u=q*(6.7+j*.496),lo=6.27+.076*j;
       panel(u,1.07,.137,.712,lo,14.34+2.28*sin(j*PI/27),j%4?0xdaab65:ivory,bronze)
     }
   })
 }else if(id===205){
   // A curled blue reveal with three inset pale panels above the
   // opening. Use the same curve for the fascia and its inset glazing.
   fine(()=>{
     const profile=t=>{
       const b=H-2.52-8.46*(1-t*t)+.946*t;
       return [b,1.69,.328+7.82*(1-t*t)]
     };
     band(f,-10.46,38.6,22,profile,0x22355c);
     for(const j of [-1,0,1]){
       const at=(t,s)=>{
         const r=j*.529+(t-.5)*.431,[b,d,l]=profile(r);
         const y=b+l*(.595+s*(.112+.193*sin(PI*t))-.173*j*(t-.5));
         return point(-10.46+r*19.3,y,d+.069)
       };
       for(let i=0;i<9;i++){
         const a=i/9,b=(i+1)/9;
         quad(at(a,-1),at(a,1),at(b,1),at(b,-1),0xc5d3d2,mirrorGlass)
       }
     }
     for(let j=0;j<24;j++){
       const u=-28+j*.76;
       panel(u,1.254,.11,.196,step+.09,profile((u+10.46)/19.3)[0]-.063,j%3?0xb0764d:ivory,bronze)
     }
   })
 }else if(id===211){
   for(let j=0;j<3;j++){
     const p=t=>point(7*cos(t),.14+7*sin(t),4.93+j*.85);
     for(let k=0;k<16;k++)rod(p(k*PI/16),p((k+1)*PI/16),j===1?.097:.138,j===1?0xb49872:metal,bronze)
   }
 }else if([208,203,210,212,213,218].includes(id)){
   // Recessed art screens. Build the image from coloured panels rather
   // than importing a billboard texture or using the letter atlas.
   const w=id===210?16.6:id===212?22.3:12.18,y=max(10,H*.49),m=id===212?8.31:6.05;
   panel(0,.49,w+.52,.86,y-.21,y+m+.21,metal);
   fine(()=>{
     face(0,.947,w,y,m,id%2?0xad4937:0x225566);
     for(let j=-5;j<=5;j++){
       const u=w*j/11,b=.5+sin(j*.751+id)*.24;
       const k=(j+5)%3;
       face(u,1.025,w*.074,y+m*(.48-b*.5),m*b,[0xcea15c,0x91877d,0xe2c9a0][k],k===0?light:0)
     }
     face(0,1.035,w+.39,y-.173,.124,0xffd9aa,whiteLight)
   })
 }else if(id===207||id===209||id===217){
   fine(()=>{
     for(const q of [-1,1])for(let i=0;i<4;i++){
       const u=q*(5.63+i*.681);
       panel(u,.657,.218,1.26,.12,step-.61,i%2?wall:accent,bronze)
     }
   })
 }
}
function pickup(h){
 const f=edge(h),{at,panel,line,point}=f;
 for(const q of [-1,1]){
   // Recessed service counters and nested trolley rails leave a clear
   // strip in the centre for both a pedestrian and a through vehicle.
   const u=q*8.93;
   panel(u,-.978,4.18,2.66,.047,.94,0x1d5691,0,true);
   panel(u,-.934,4.43,2.82,.94,1.12,ivory);
   for(const t of [-1,1])panel(u+t*1.91,-1.94,.18,.18,1.11,4.23,metal);
   panel(u,-1.94,4.26,.298,2.82,4.29,0x2875af);
   panel(u,-1.74,3.68,.123,3.13,3.38,h.accent);
   fine(()=>{
     for(let j=0;j<3;j++){
       const X=u+j*.82-.82;
       panel(X,-.69,.63,.15,1.21,1.74,metal);
       panel(X,-.588,.546,.084,1.29,1.66,0x4a8595,light)
     }
     trolleyRun(h,f,q)
   })
 }
 for(let j=0;j<4;j++)for(const q of [-1,1]){
   const x=at(q*.558,7.63+j*1.31);
   schools.patch(...x,1.511,.34,.079,0xf9c02e,0,f.a+q*.596)
 }
}
function elevation(h,room){
 const {id,j,side,style,step,H,wall,tint}=h;
 for(let i=0;i<4;i++){
   const f=edge(h,i),{l,panel,face}=f;
   const deck=style==='joy'&&j&&i===side;
   if(!deck)panel(0,-.132,l,.376,step,H,tint,mirrorGlass);
   panel(0,.166,l+.38,.602,H-.26,H+.41,wall);
   if(i===side||h.style==='joy'&&!j&&i===2)windowRow(h,f);
   if(deck)veranda(h,f);
   else if(i===side){
     bays(h,f);portico(h,f);gateAccent(h,f);
     if(style==='joy'&&!j)joyGlass(h,f)
   }
   else if(style==='joy'&&!(i%2)&&j)terrace(h,f);
   else{
     const n=max(3,round(l/17)),span=l/n;
     for(let k=0;k<n;k++){
       const u=(k-(n-1)/2)*span;
       panel(u,.31,span*.58,.571,step+.03,H-.361,wall);
       if(k%3===0)panel(u,.677,span*.412,.221,step+1.42,H-1.38,h.accent,bronze)
     }
     fine(()=>{
       for(let k=2;k<h.n;k++)face(0,.074,l-.28,k*step-.3,.349,ivory)
     })
   }
   fine(()=>{
     for(let k=1;k<l/3.86;k++)if(!deck||abs(k*3.86-l/2)>3.38)
       panel(k*3.86-l/2,.142,.11,.135,step,H-.376,metal);
     face(0,.492,l-.18,H-.234,.115,0xffdda1,whiteLight)
   })
 }
 if(id===205){
   tower(h,-127,12,31,28,79,0xa3a8a8);
   tower(h,-27,-23,27,27,82,0x958d80);
   tower(h,52,-23,32,27,77,0x8c9395)
 }
 if(id===207&&!j)for(const q of [-1,1])tower(h,q*47,14,28,31,98,0x71777b);
 if(id===211)tower(h,-9,j?56:-56,31,46,71,0x786e68);
 rooftop(h);atrium(h,room)
}
// Exposed return flight on the west elevation in Gaoxin. The upper
// landing meets the same aisle and cut-out as the stairs inside.
function steelStair(h){
 const f=edge(h,3),{panel,line,point}=f;
 const lead=3.63,run=7.6,outer=6.13,inner=2.33,w=3.14,mid=h.step/2;
 reserve(...f.at(6.27,4.12),16.42,8.29,f.a);
 panel(1.18,1.99,4.9,4.06,h.step-.24,h.step,metal,0,true);
 panel(lead+run+1.4,4.24,2.8,7.07,mid-.22,mid,metal,0,true);
 panel(1.18,3.99,4.9,.173,h.step,h.step+1.05,silver,0,true);
 panel(-1.23,1.97,.17,4.07,h.step,h.step+1.05,silver,0,true);
 for(const q of [-1,1]){
   const u=q<0?lead:lead+run+2.64;
   panel(u,3.99,.26,.26,0,q<0?h.step:mid,ash,0,true)
 }
 panel(lead+run+2.74,4.24,.137,7.07,mid,mid+1.07,silver,0,true);
 for(const v of [.78,7.67])panel(lead+run+1.4,v,2.8,.137,mid,mid+1.07,silver,0,true);
 for(let j=0;j<2;j++){
   const v=j?inner:outer,dir=j?-1:1,n=16,d=run/n,r=mid/n;
   const u=t=>lead+run*(j+dir*t);
   for(let k=0;k<n;k++){
     const y=mid*j+r*(k+1),b=u((k+.5)/n);
     panel(b,v,d+.005,w,y-r-.063,y,0x899299,0,true);
     line(b-dir*d*.38,v,.078,w,y+.022,k%4===0?0xffc829:0xd8dadd)
   }
   for(const q of [-1,1]){
     const z=v+q*w/2;
     for(const t of [-.151,.621,1.062])rod(point(u(0),j*mid+t,z),point(u(1),(j+1)*mid+t,z),t<0?.15:.061,metal);
     for(let k=0;k<=8;k++){
       const y=(j+k/8)*mid;
       panel(u(k/8),z,.083,.1,y-.16,y+1.12,metal);
       if(k<8)hit(...f.at(u((k+.5)/8),z),run/8,.087,y-.12,y+1.33,f.a)
     }
   }
 }
}
function garage(h,parking){
 const {x,z,w,d,step}=h;
 // Paired rows of bays flank a vehicle lane through the building.
 for(const q of [-1,1])for(let j=-3;j<=3;j++){
   const X=x+q*(w/2-5.44),Z=z+j*(d-6.27)/6;
   if(j===0)continue;
   block(X,Z,.63,.63,0,parking*step-.28,0xb5bdc4);
   for(let k=0;k<parking;k++)box(X,Z,.704,.704,k*step+.32,k*step+1.24,h.accent)
 }
 for(let k=0;k<parking;k++){
   const y=k*step+(k?0:.066);
   for(const q of [-1,1]){
     const X=x+q*(w/2-14.5);
     for(const p of [-1,1]){
       const n=Math.floor((d*.5-12)/3.18);
       const Z=z+p*(9+n*1.59);
       schools.patch(X,Z,5.41,n*3.18,y+.022,0x686e75);
       fine(()=>{
         for(let j=0;j<=n;j++){
           const a=z+p*(9+j*3.18);
           schools.patch(X,a,5.41,.103,y+.044,0xf7f0d9);
           if(j<n)box(X+q*1.91,a+p*1.59,.27,1.53,y+.015,y+.17,0xf3bd39)
         }
         for(let j=0;j<n;j+=4){
           const a=z+p*(10.59+j*3.18);
           box(X,a,4.15,.15,(k+1)*step-.61,(k+1)*step-.51,0xfff3d7,whiteLight)
         }
       })
     }
   }
   for(const q of [-1,1])for(let j=0;j<3;j++){
     const v=z+q*(d*.35-j*7.21);
     schools.patch(x,v,.39,3.1,y+.028,h.accent);
     for(const t of [-1,1])schools.patch(x+t*.55,v-q*.97,.329,1.67,y+.03,h.accent,-t*q*.77)
   }
 }
}
function showrooms(h,room,parking){
 const {angle,pos,step,shop}=room;
 const wood=0xc59b6c,slip=0xf2e3cd,coal=0x293545;
 // From the staircase the four room sets face the open aisle. Long
 // shelves start further back, leaving both the gallery and exits free.
 fine(()=>{
   for(let i=parking;i<h.n;i++){
     const y=i*step,u=(shop+room.voidW/2)/2,upper=i>parking;
     for(const q of [-1,1])for(const t of [-1,1]){
       const v=t*(room.run/2+6.43),p=(a,b)=>pos(q*(u+a),v+b);
       const fabric=(h.id===201)===upper?0xb95135:0x287586;
       const accent=q>0?fabric:upper?0x566846:0x77586b;
       const part=(a,b,w,d,lo,hi,c,m=0,hard=false)=>box(...p(a,b),w,d,y+lo,y+hi,c,m,angle,hard);
       const solid=(a,b,w,d,lo,hi,c)=>part(a,b,w,d,lo,hi,c,0,true);
       const mat=(a,b,w,d,rise,c)=>schools.patch(...p(a,b),w,d,y+rise,c,0,angle);
       const poster=(a,b,w,lo,H,c)=>schools.trim(...p(a,b),w,y+lo,H,c,0,angle+half);
       mat(0,0,7.68,7.04,.024,upper?0xb8845b:0xd2ad86);
       mat(-.55,0,4.47,5.32,.043,slip);
       for(const k of [-1,1])for(let j=0;j<3;j++)mat(-.55,k*(2.13+.166*j),4.44,.076,.059,accent);
       solid(3.51,0,.173,7.04,0,3.24,accent);
       solid(3.04,-.34,.72,5.13,.04,.74,wood);
       for(let j=0;j<5;j++)part(2.635,j*.99-2.32,.11,.907,.105,.671,j%2?slip:wood);
       if(t<0&&q>0){
         part(3.22,0,.24,3.23,1.13,2.36,coal);
         poster(3.079,0,3.07,1.22,1.058,0x455e73);
         poster(3.061,.91,.67,1.32,.74,0xc18e6f);
         solid(-1.81,0,1.12,3.92,.17,.51,fabric);
         solid(-2.23,0,.23,3.94,.48,1.06,fabric);
         for(const k of [-1,0,1])part(-1.72,k*1.107,.81,1.09,.487,.596,upper?0xd98050:0x489397);
         for(const k of [-1,1]){
           part(-1.75,1.84*k,1.17,.26,.52,.78,fabric);
           part(-1.97,k*1.22,.317,.659,.591,1.026,k<0?0xe8ac36:slip)
         }
         solid(.19,0,.83,1.63,.11,.47,wood);
         part(.22,.51,.49,.34,.48,.55,ivory);
         solid(-.63,2.55,1.07,.867,.063,.52,0xce5834);
         part(-.63,2.92,1.04,.195,.51,.96,0xe3733b)
       }else if(t<0){
         solid(.47,0,3.76,2.96,.124,.51,wood);
         part(.47,0,3.81,2.93,.506,.715,ivory);
         part(-.17,0,2.73,3.06,.297,.811,upper?0xbebd8d:0x718798);
         part(-1.18,0,.58,3.123,.278,.873,accent);
         solid(2.443,0,.218,3.17,.035,1.29,slip);
         for(const k of [-1,1]){
           part(1.743,.72*k,.76,1.29,.704,.926,slip);
           poster(3.377,1.13*k,1.71,1.56,1.39,wood);
           poster(3.356,1.13*k,1.56,1.64,1.23,slip);
           poster(3.337,1.06*k,.88,1.7,.87,k<0?0x9b5940:0x65786e)
         }
       }else if(q>0){
         solid(0,0,1.27,2.86,.682,.762,wood);
         for(const k of [-1,1]){
           part(2.93,k*1.13,.62,2.14,1.61,2.83,k<0?slip:wood);
           part(2.597,k*1.13,.115,2.07,1.556,1.62,0xffdd93,whiteLight);
           for(const e of [-1,1]){
             part(e*.53,k*1.17,.115,.115,.058,.68,coal);
             solid(e*1.02,k*.76,.56,.55,.06,.461,h.accent);
             part(e*1.29,k*.76,.09,.54,.45,.848,h.accent);
             drum(...p(e*.346,k*.76),y+.764,y+.816,.192,.202,ivory,0,7)
           }
         }
       }else{
         solid(.13,0,1.18,3.07,.694,.815,wood);
         part(.35,0,.178,1.37,.936,1.723,coal);
         part(.35,0,.087,.295,.814,.972,silver);
         part(-.211,0,.313,1.01,.817,.876,coal);
         solid(-.864,0,.717,.759,.066,.515,accent);
         part(-1.18,0,.129,.736,.51,1.221,accent);
         for(let j=-1;j<=1;j++){
           part(2.91,.63*j,.711,.08,.811,2.79,ivory);
           for(let k=-1;k<=1;k++)part(2.92,1.1*j,.723,1.07,1.77+k*.832,1.85+k*.832,slip)
         }
       }
       for(const k of [-1,1]){
         const [a,b]=p(.13,k*.74);
         rod([a,y+step-.26,b],[a,y+2.61,b],.038,coal);
         drum(a,b,y+2.33,y+2.66,.36,.12,0xffdda5,whiteLight,7)
       }
       const plant=p(2.97,2.78);
       drum(...plant,y+.045,y+.719,.259,.382,slip,0,7);
       drum(...plant,y+.68,y+1.324,.177,.619,0x486b43,0,7);
       drum(...plant,y+1.324,y+1.79,.619,.127,0x829557,0,7);
       diskHit(...plant,.35,y+.043,y+.787);
       for(let j=-2;j<=2;j++){
         part(j*1.61,0,.125,7.45,step-.46,step-.31,silver);
         part(0,j*1.61,7.82,.118,step-.532,step-.47,j%2?ivory:0xffedcc,j%2?0:whiteLight)
       }
       // Label-free storage and tableware displays use one occupied
       // volume each, including the back of the rack and both end posts.
       const z=t*(h.id===201?15.6:22.2),L=h.id===201?9.76:13.72;
       hit(...p(0,z),1.4,L,y,y+2.64,angle);
       mat(0,z,2.72,L+.94,.025,upper?0xd7caab:0xc2c8bf);
       for(const k of [-1,0,1])part(0,z+k*(L/2-.061),1.36,.12,0,2.63,coal);
       for(let j=0;j<4;j++){
         const top=.282+j*.757;
         part(0,z,1.43,L,top-.092,top,wood);
         if(j===3)break;
         for(let k=0;k<6;k++){
           const dep=L/6,at=z+(k-2.5)*dep,c=upper?[accent,slip,0xa4a7a5][(j+k)%3]:0xd4a065;
           part(0,at,1.225,dep-.292,top+.001,top+.523,c);
           if(!upper)poster(-.627,at,.117,top+.002,.521,slip)
         }
       }
       for(const side of [-1,1]){
         const [a,b]=p(-5.82,t*8.36+side*.34);
         schools.patch(a,b,1.03,.239,y+.041,0xd3aa43,0,angle+q*t*side*.65+half)
       }
     }
   }
 })
}
function homeStore(h,room,parking){
 const {H,step,wall,accent}=h,y=parking*step;
 for(let side=0;side<4;side++){
   const f=edge(h,side),{l,panel,face,point}=f;
   // The steel stair uses the built-in cut through this one wall.
   if(h.id!==201||side!==3)panel(0,-.132,l,.376,y,H,wall);
   else{
     for(const q of [-1,1])panel(q*(l+6.42)/4,.075,(l-6.42)/2,.147,y,H,wall);
     panel(0,.075,6.42,.147,y+step-.72,H,wall)
   }
   panel(0,.24,l+.59,.97,y-.51,y+.084,accent);
   panel(0,.176,l+.58,.68,H-.42,H+.24,0x84909e);
   if(parking>1){
     panel(0,-.16,l,.32,step-.42,step+.55,0xb5bcc1,0,true);
     panel(0,-.16,l,.15,step+.55,step+1.14,metal,0,true)
   }
   for(const q of [-1,1]){
     const n=max(2,round(l/29));
     for(let i=1;i<=n;i++){
       const u=q*(i-.39)*l/(2*n);
       panel(u,-.71,.61,.68,.03,y-.35,0xc6c9cb,0,true);
       panel(u,-.71,.68,.747,.41,1.34,accent)
     }
   }
   fine(()=>{
     const n=round(l/.91);
     for(let j=0;j<n;j++){
       const u=l*((j+.5)/n-.5);
       face(u,.196,.17,y+(h.id===201&&side===3&&abs(u)<3.3?step-.61:.17),
         H-y-(h.id===201&&side===3&&abs(u)<3.3?step+.04:.63),0x326ea9)
     }
     for(let j=0;j<l/10;j++){
       const u=j*9.81-l/2+2.76;
       rod(point(u,H-.43,.115),point(u,H+.57,1.38),.088,metal);
       panel(u,1.38,1.14,.512,H+.49,H+.84,metal);
       panel(u,1.36,.94,.481,H+.423,H+.484,0xffedc7,whiteLight)
     }
   })
 }
 const f=edge(h);
 f.panel(0,2.16,24,4.32,4.11,4.58,accent,0,true);
 f.panel(0,4.37,24.2,.214,4.12,4.61,0x1762a1);
 for(const q of [-1,1])f.panel(q*11,3.76,.537,.528,.04,4.1,metal,0,true);
 pickup(h);rooftop(h);garage(h,parking);
 fine(()=>{homeFront(h,f);serviceBay(h,f,h.id===201?-23.93:-35,.572)});
 if(h.id===201)steelStair(h);
 showrooms(h,room,parking)
}
function collectionHall(){
 const x=-38,z=-57,w=32,d=27,key='a20102';
 reserve(x,z,w,d);
 section(()=>{
   mallInteriors.space(x,z,w,d,{levels:1,step:5.07,portal:6.21,tint:0x477186,trim:0xd7d7d3,roof:0xa8adae});
   box(x,z,w+.55,d+.55,5.07,6.14,0x155ea4);
   box(x,z-d/2-1.43,19,3.48,4.11,4.52,0xf2c539);
   fine(()=>{
     for(const q of [-1,1])for(let j=-2;j<=2;j++)
       box(x+q*7.37,z+j*1.02,.46,.13,.068,1.52,0x939a9e)
   })
 },key);
 model.retail.push({x,z,w,d,a:0,key})
}
