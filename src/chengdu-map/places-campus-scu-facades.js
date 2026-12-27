// Ground-floor passages, classroom wings and roof decks all belong to the
// same repairable address. Leave the clear width between the jambs open.
function hall(x,z,w,d,n,a=0,style=0,text='',walk=false){
 const {wall,bar,face,label,pos}=frame(x,z,a),L=w/2,D=d/2;
 const dorm=style===2,lab=style===3,old=style===4;
 const rise=dorm?3.19:lab?4.12:3.88,H=n*rise,F=rise-.31;
 const variant=abs(round(x*.1+z))%3;
 const main=[0xd4c9b4,0xe1dbc7,[0xb87f62,0xc38d71,0xd4a985][variant],0xaabac0,0xe4dfce][style];
 const accent=[0x9f5041,0x837e74,0xa85843,0x57727c,0x9d3530][style];
 const facade=lab?office:dorm?balcony:old?marble:lattice;
 // The roof and the underside of the upper storeys have real thickness.
 // Facade grids stay on the four vertical faces only.
 wall(0,0,w+.44,d+.48,H-.31,H+.055,[0xb1b1a9,0xbab9ac,0xbcb7a8][variant]);
 const rail=lab?0xabb3af:dorm?0x916a5a:0xe4ddc9;
 for(const f of [-1,1]){
   wall(0,f*(D-.068),w+.439,.247,H+.055,H+.534,rail);
   wall(f*(L-.029),0,.248,d-.34,H+.055,H+.534,rail);
   bar(0,f*(D-.068),w+.51,.311,H+.534,H+.617,ivory)
 }
 // Surface channels, skylight banks and the access hutch break up the
 // flat roofs seen from the neighbouring laboratory and in helicopter shots.
 if(d>9.7&&w>32){
   for(const f of [-1,1]){
     bar(0,D*.66*f,w-.82,.163,H+.062,H+.164,0x8c8e86);
     if(!dorm&&n<8){
       const k=w>66?4:2;
       for(let j=0;j<k;j++){
         const t=((j+.5)/k-.5)*(w-9);
         if(n>3&&t<0&&abs(t+w*.23)<9)continue;
         bar(t,D*.473*f,5.31,1.36,H+.067,H+.361,0x777e7d);
         bar(t,D*.473*f,5.018,1.119,H+.357,H+.443,0x536c79,pane)
       }
     }
   }
   if(dorm){
     const X=w*.212;
     wall(X,-D*.2,5.912,3.69,H+.05,H+1.995,0xb3aca0);
     bar(X,-D*.2,6.281,4.036,H+1.99,H+2.27,0x9f9182);
     for(let j=-1;j<=1;j++)bar(X+j*1.78,-D*.2+1.885,1.11,.141,H+.34,H+1.895,ink)
   }
 }
 wall(0,0,w-.6,d-.58,F,F+.23,0xcfc6b1);
 for(const side of [-1,1]){
   wall(side*(L-.17),0,.34,d,0,H-.31,main,facade);
   wall(0,side*(D-.17),w-.68,.34,F,H-.31,main,facade);
   for(const t of [-1,1])bar(side*(L-.238),t*(D-.18),.637,.65,.01,H-.19,accent);
   bar(0,side*(D+.06),w+.23,.324,H-.676,H-.29,accent);
   if(walk||text&&side===1){
     const gate=walk?3.25:2.08;
     for(const f of [-1,1]){
       const W=L-gate-.34;
       wall(f*(gate+W*.5),side*(D-.17),W,.34,.01,F,main,facade);
       wall(f*(gate+.246),side*(D-.084),.492,.712,.01,F,accent);
       bar(f*gate,side*(D-.564),.122,1.02,.02,F-.04,ink);
       bar(f*(gate+.246),side*(D+.282),.192,.144,2.12,2.8,0xfce5ac,whiteLight)
     }
     wall(0,side*(D+.842),gate*2+1.61,2.46,F-.27,F+.102,accent);
     bar(0,side*(D+.129),gate*2,.09,F-.642,F-.252,glassBlue,pane);
     for(let j=-2;j<=2;j++)bar(j*gate*.39,side*(D+.197),.073,.066,F-.617,F-.254,iron);
     for(const f of [-1,1]){
       const k=f*(gate+1.71);
       bar(k,side*(D+.151),1.73,.32,.858,2.36,ink);
       bar(k,side*(D+.329),1.526,.041,.983,2.239,0xe4d4b3);
       for(let j=0;j<4;j++)bar(k,side*(D+.372),1.271-.08*j,.045,1.19+j*.253,1.277+j*.253,j?0x8b806f:accent)
     }
     bar(0,side*(D+2.03),gate*2+1.72,.23,F+.074,F+.187,ivory);
     if(side===1&&text){
       const W=min(w-1,max(6.14,text.length*1.41));
       bar(0,D+.218,W+.73,.42,F+.18,F+1.89,lab?ink:accent);
       label(text,0,D+.46,W,F+1.043,1.297,0xffe5a2)
     }
   }else wall(0,side*(D-.17),w-.68,.34,.01,F,main,facade)
 }
 wall(0,0,w-.46,d-.46,-.058,.119,0xd3c9b4,paver);
 if(walk||text){
   const gap=walk?4.3:3.21;
   for(const f of [-1,1]){
     wall(f*gap,0,.32,d-.68,.119,F,0xdeceaf);
     bar(f*(gap-.171),0,.044,d-.72,.16,1.08,accent);
     const k=max(1,round(d/5.6));
     for(let j=0;j<k;j++){
       const v=(j-(k-1)*.5)*(d-1)/k;
       bar(f*(gap-.23),v,.119,2.65,1.219,2.71,ink);
       bar(f*(gap-.292),v,.024,2.43,1.331,2.59,j%2?0x447979:0xc48d58);
       fine(()=>{for(let j=-2;j<=2;j++)bar(f*(gap-.311),v,.021,1.93-.094*(j%3),1.94+j*.18,2.012+j*.18,ivory)})
     }
     bar(f*1.92,0,.283,d*.82,F-.067,F-.001,0xfff4da,251)
   }
   if(!walk){
     bar(0,-D+.41,3.24,.31,.12,3.08,glassBlue,pane);
     for(let i=-1;i<=1;i++)bar(i*1.59,-D+.58,.101,.12,.12,3.08,ivory)
   }
 }
 const bays=max(2,round(w/(dorm?6.33:7.73)));
 for(let i=1;i<bays;i++){
   const u=(i/bays-.5)*(w-.89);
   if(text&&abs(u)<max(4,text.length*.81))continue;
   bar(u,D+.074,dorm?.251:.462,.337,.095,H-.34,i%3===1?accent:ivory)
 }
 if(dorm||lab){
   for(let j=1;j<n;j++){
     const y=j*rise;
     bar(0,D+.241,w-.48,.913,y-.14,y+.126,dorm?ivory:0xdbded8);
     if(dorm){
       for(const s of [-1,1])bar(s*(L-1.27),-D-.18,2.164,.461,y-.32,y+.236,ivory);
       fine(()=>{
         for(let i=0;i<bays;i++){
           const u=w*((i+.5)/bays-.5);
           const k=(i+2*j+variant)%6;
           if(k===1||k===4){
             bar(u,-D-.271,1.117,.582,y+.318,y+1.09,0xe9ebdf);
             for(let q=0;q<4;q++)bar(u,-D-.58,.847,.042,y+.488+q*.133,y+.536+q*.133,0x697579)
           }else if(k===3||k===5){
             bar(u,D+.676,1.94,.053,y+1.867,y+1.931,0x80837e);
             bar(u-.377,D+.682,.508,.126,y+.88,y+1.904,k===3?0xebddc3:0x8b5750);
             bar(u+.435,D+.697,.639,.148,y+1.099,y+1.92,k===3?0x427d95:0xc2c4a9)
           }
         }
       })
     }
     if(dorm)fine(()=>{
       bar(0,D+.66,w-.5,.126,y+.634,y+.769,ink);
       bar(0,D+.65,w-.6,.109,y+.19,y+.618,0x7f9091);
       for(let i=1;i<bays;i++){
         const u=w*(i/bays-.5);
         bar(u,D+.41,.17,.58,y+.123,y+rise-.152,0x9c644a);
         if((i+j)%3===0)bar(u+.85,D+.647,.985,.181,y+.228,y+.92,(i+j)%2?0xdfe8e4:0x3c708d)
       }
     })
   }
 }else fine(()=>{
   for(let j=1;j<n;j++)for(const side of [-1,1])
     bar(0,side*(D+.061),w-.82,.235,j*rise-.321,j*rise+.041,j===1?accent:ivory)
 });
 if(n>3){
   const r=min(d*.49,5.82);
   wall(-w*.23,-d*.087,6.4,r,H+.043,H+2.461,0xd7d1bc);
   bar(-w*.23,-d*.087,6.84,r+.43,H+2.46,H+2.771,0x8c8a85);
   fine(()=>{
     for(let j=0;j<3;j++){
       const t=w*.116+j*1.8;
       bar(t,d*.08,1.359,1.13,H+.08,H+.84,0xadaba2);
       bar(t,d*.08,1.081,.97,H+.843,H+.943,ink)
     }
   })
 }
 return H
}
// A low arc built from short tangent panels follows the collision line.
// The outer bay is always on the larger radius, including the rear return.
function arcWing(x,z,r,d,lo,hi,n,h,tint,redBand=false){
 const [u,v]=at(x,z),q=(hi-lo)/n,R=r+d/2,D=r-d/2;
 for(let i=0;i<n;i++){
   const a=lo+q*(i+.5),C=cos(a),S=sin(a),g=a-half;
   for(const f of [-1,1]){
     const face=f>0?R:D,w=2*face*Math.tan(abs(q)*.5)+.079;
     block(u+C*face,v+S*face,w,.344,0,h,tint,lattice,g);
     box(u+C*(face+f*.055),v+S*(face+f*.055),w+.42,.522,h-.322,h+.214,redBand?brick:slab,0,g);
     fine(()=>{
       for(let y=3.83;y<h-1.1;y+=3.88)
         box(u+C*(face+f*.109),v+S*(face+f*.109),w,.286,y-.18,y+.039,redBand?clay:ivory,0,g)
     })
   }
   const p=(a,R,y)=>[u+R*cos(a),y,v+R*sin(a)];
   const start=lo+q*i,end=lo+q*(i+1),stretch=1/cos(q*.5);
   for(const y of [h,3.68])quad(p(start,D*stretch,y),p(start,R*stretch,y),p(end,R*stretch,y),p(end,D*stretch,y),slab);
   hit(u+C*r,v+S*r,2*r*Math.tan(abs(q)*.5)+.081,d,h-.31,h,g);
   if(i===0||i===n-1){
     const b=i?end:start;
     block(u+cos(b)*r,v+sin(b)*r,d+.28,.348,.01,h,tint,marble,b)
   }
 }
}
// Porch posts are structural. The roof grid and inscription fracture with
// their own entrance and never transfer an impact to the opposite gate.
function gate(x,z,a,name,w=12,wing=6.97){
 const {wall,bar,face,label}=frame(x,z,a);
 for(const s of [-1,1]){
   const k=s*(w*.5+1.68);
   wall(k,0,3.36,5.31,0,3.66,ivory);
   bar(k,0,4.18,6.2,3.66,3.96,brick);
   for(const q of [-1,1]){
     face(k,q*2.68,2.68,1.16,3.12,glassBlue,pane,q<0?PI:0);
     bar(k,q*2.777,.09,.15,1.16,3.12,ivory);
     bar(k,q*2.78,3.21,.271,.946,1.15,0xb1a692)
   }
   wall(s*(w*.5+3.36+wing/2),0,wing,.88,0,2.09,0xb9b4a6);
   bar(s*(w*.5+3.36+wing/2),0,wing+.14,1.03,2.09,2.29,shale)
 }
 wall(0,0,w+4.18,2.489,4.82,5.947,0xcfc7b7);
 for(const s of [-1,1])wall(s*(w*.5+1.58),0,2.07,2.42,3.92,4.82,ink);
 bar(0,0,w+6.11,2.96,5.81,6.011,brick);
 for(const s of [-1,1]){
   bar(0,s*1.31,10.42,.281,4.683,5.986,0x48281f);
   label(name,0,s*1.476,8.93,5.343,1.074,0xffdf84,s<0?PI:0)
 }
}
