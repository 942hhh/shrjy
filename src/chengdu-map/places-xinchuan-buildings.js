// An office stack has a through-lobby, a stairwell at the north-west
// corner and a real roof landing. Its shell can be restored independently
// of both pavement and any bridge touching its recessed portal.
const sill=.138;
function tower(n,x,z,w,d,levels,theme,options={}){
  const a=options.a||0,u=w*.5,v=d*.5;
  const rise=options.rise||(theme==='home'?3.14:4.12);
  const top=sill+levels*rise,wing=buildingFrame(x,z,a);
  const b={...wing,x,z,w,d,u,v,levels,theme,rise,top,ports:options.ports||{},variant:options.variant||n};
  reserve(x,z,w+3,d+3,a);
  paint(x,z,w+3.05,d+3.05,.043+n*.00044,0xc6beb0,paver,a);
  const lot=unit(n,()=>{
    shell(b);flights(b);lobby(b);
    if(theme==='digital')folds(b);
    if(theme==='ai')finGrid(b);
    if(theme==='video')tiltedCube(b);
    if(theme==='home'||theme==='street')terraceFace(b);
    if(theme==='work')ribbonOffices(b)
  });
  plan(lot,x,z,w,d,a,theme==='home'?'#c9b99c':theme==='ai'?'#84999f':'#99b7c0');
  return b
}
function shell(b){
  const {u,v,w,d,wall,bar,theme,ports,rise,top,variant}=b;
  const first=sill+rise,home=theme==='home';
  const glassColor=theme==='ai'?0x496778:theme==='video'?0x82b8c6:theme==='digital'?0x7dabc0:
    home?[0xc2ab8e,0xabc3bf,0xabb0ae][variant%3]:[0x698fa0,0x68869d,0x94aeb5][variant%3];
  const material=home?balcony:office;
  const gate=home?2.08:3.21,paneColor=home?0x477078:0x597c8a;
  wall(0,0,w,d,.006,sill,0xcfc9be,paver);
  for(const j of [-1,1]){
    const front=v*j,l=gate,r=u-.58;
    for(const k of [-1,1]){
      wall(k*(r+l)/2,front,(r-l),.63,.121,first-.22,paneColor,pane);
      wall(k*(gate+.11),front,.31,.782,.123,first-.22,steel,bronze);
      wall(k*(u-.44),front,.848,.787,.123,top+.11,home?oat:mist);
      if(home||theme==='street'){
        const width=r-l-.26;
        bar(k*(r+l)/2,front+j*.57,width,.49,first-1.01,first-.31,[0x874e42,0x477267,0xaa8751,0x537183][(variant+(k+j+2)/2)%4]);
        bar(k*(r+l)/2,front+j*.74,width,.86,first-1.13,first-1.016,oat)
      }
    }
    wall(0,front,w-.892,.66,first-.29,first,snow);
    wall(0,front,w-.892,.61,first,top,glassColor,material);
    const outer=j*u;
    wall(outer,0,.66,d-.29,.122,first,paneColor,pane);
    const level=ports[j];
    if(level){
      const y=sill+rise*level;
      if(level>1)wall(outer,0,.61,d-.29,first,y,glassColor,material);
      for(const k of [-1,1])wall(outer,k*(v+2.31)/2,.61,v-2.31,y,y+rise-.34,glassColor,material);
      wall(outer,0,.61,d-.29,y+rise-.34,top,glassColor,material)
    }else wall(outer,0,.61,d-.29,first,top,glassColor,material);
    wall(0,front,w,.51,top,top+.92,home?mist:steel);
    wall(outer,0,.51,d,top,top+.92,home?mist:steel);
    const awning=home?6.98:min(w-4,12.82);
    wall(0,front+j*1.51,awning,3.75,first-.583,first-.29,home?wood:snow);
    bar(0,front+j*3.364,awning+.08,.151,first-.551,first-.427,home?ochre:teal,bronze);
    fine(()=>{
      bar(0,front+j*1.884,awning*.68,.142,first-.626,first-.585,cream,whiteLight);
      const count=ceil((r-l)/2.17);
      for(let i=1;i<count;i++)for(const k of [-1,1])
        bar(k*(l+(r-l)*i/count),front+.323*j,.106,.176,sill,first-.228,steel)
    })
  }
}
function flights(b){
  const {wall,bar,pos,patch,pt,u,v,rise,levels,top,a}=b;
  // Two 2.16 m lanes. The landing between the flights is level, with a
  // matching cut-out in every slab including the observation terrace.
  const A=-u+3.35,B=A+4.95,C=B+2.22,Z=-v+2.72,L=Z-2.16,R=Z+2.16;
  const x=(A+B)/2,z=(L+R)/2;
  wall(x,Z,B-A,.177,sill,top+1.11,mist);
  wall((A+C)/2,R+.095,C-A,.19,sill,top+1.11,0xb1b4ac);
  wall(C+.104,z,.208,4.56,sill,top+1.11,mist);
  wall(A-.04,Z+1.08,.154,2.22,top,top+1.09,mist);
  wall((A+C)/2,L-.106,C-A,.212,top,top+1.09,mist);
  const landing=(l,r,t,f,y,c)=>{
    const X=(l+r)/2,Z=(t+f)/2;
    hit(...pos(X,Z),r-l,f-t,y-.217,y,a);
    patch(X,Z,r-l,f-t,y,c,paver);
    patch(X,Z,r-l,f-t,y-.217,0xcacac3)
  };
  for(let k=0;k<levels;k++){
    const h=sill+rise*k,m=h+rise/2,H=h+rise;
    const finish=k+1===levels?0xaab3b4:k%2?0xcec8bd:0xcac2b4;
    landing(-u,A,-v,v,H,finish);
    landing(A,C,-v,L,H,finish);
    landing(A,C,R,v,H,finish);
    landing(C,u,-v,v,H,finish);
    landing(B,C,L,R,m,0xb3bdbe);
    for(const s of [-1,1]){
      const start=s>0?A:B,base=s>0?h:m,V=Z+s*1.08;
      const treads=rise<3.3?9:11,run=(B-A)/treads,step=rise/(2*treads);
      // Flat treads are queried individually. The soffit is a single
      // panel, independent of whether near-detail geometry was loaded.
      const tread=i=>start+run*i*s;
      const p=(i,q,j=0)=>pt(tread(i),base+step*i+j,V+q);
      quad(p(0,-1.08,-.188),p(0,1.08,-.188),p(treads,1.08,-.188),p(treads,-1.08,-.188),0xabaeab);
      for(let i=0;i<treads;i++){
        const y=base+step*(i+1);
        hit(...pos(tread(i+.5),V),run+.001,2.16,y-.277,y,a);
        patch(tread(i+.5),V,run,2.16,y,i%2?0xb5b3ab:0xc9c7be,paver);
        quad(p(i,-1.08),p(i,-1.08,step),p(i,1.08,step),p(i,1.08),0x969893)
      }
      fine(()=>rod(p(0,-s*.888,.885),p(treads,-s*.888,.885),.055,ochre,bronze,4))
    }
    fine(()=>{
      bar(B+1.047,Z,.218,1.23,m+rise-.366,m+rise-.278,snow,whiteLight);
      bar(A-1.514,Z,.212,1.23,h+rise-.365,h+rise-.264,snow,whiteLight)
    })
  }
}
function lobby(b){
  const {u,v,d,w,rise,levels,bar,wall,patch,theme,variant,top,pos}=b;
  const compact=d<17.6,home=theme==='home';
  const trim=theme==='video'?0x6bc46e:theme==='digital'?0x27829b:home?wood:ochre;
  patch(0,0,4.92,d+.63,.154,0x9ba7a7,paver);
  for(const j of [-1,1]){
    patch(j*2.22,0,.116,d+.63,.163,trim,bronze);
    if(!compact){
      wall(j*(u-2.081),v-3.144,.742,.754,sill,top,0xd2d3cd);
      wall(j*(u-5.122),v-3.11,2.63,.775,sill,.672,wood,seat)
    }
    bar(j*2.373,0,.173,d-2.57,rise-.273,rise-.172,snow,whiteLight)
  }
  wall(6.176,0,1.426,3.75,sill,1.147,0x6f8181);
  bar(6.176,0,1.612,3.85,1.147,1.236,oat);
  bar(6.389,.554,.162,1.02,1.24,1.814,ink);
  bar(6.298,.553,.032,.891,1.312,1.744,0x5088a3,light);
  if(u>15.5){
    wall(u-4.24,-v*.346,.53,v*.75,sill,rise-.231,0xa7b2af,pane);
    wall(u-6.419,-v*.377,2.61,1.346,sill,.986,wood);
    for(let i=-2;i<=2;i++)bar(u-4.556,i*.864-v*.35,.205,.332,.19,2.854,i%2?trim:oat)
  }
  for(let k=1;k<levels;k++){
    const h=sill+k*rise,U=u*.55;
    wall(U,v*.48,2.41,.852,h,h+.807,home?wood:0xa5acac);
    if(k%4===0||k===levels-1){
      const x=u-2.66;
      wall(x,-v*.53,.315,v*.47,h,h+rise-.229,0xc4ceca,pane);
      bar(x-.176,-v*.533,.108,v*.381,h+1.33,h+1.75,trim)
    }
    fine(()=>{
      bar(U-.551,v*.48,.701,.494,h+.818,h+1.147,ink);
      bar(U,v*.48+1.04,.786,.587,h+.134,h+.456,[0x477889,0x996247,0x4a756a][(variant+k)%3],seat);
      bar(0,0,w*.57,.171,h+rise-.335,h+rise-.225,cream,whiteLight)
    })
  }
  // Tilted solar racks and ventilation grouped away from the landing.
  wall(u-3.21,0,3.65,3.12,top,top+1.22,zinc);
  for(const j of [-1,1])drum(...pos(u-3.21+j*.87,0),top+1.212,top+1.471,.671,.628,ink,0,8);
  for(let i=0;i<3;i++)bar(u-3.21,-1.56,2.94,.11,top+.18+.29*i,top+.26+.29*i,mist)
}
function crossBridge(n,left,right,level,tone=snow){
  const y=sill+left.rise*level,A=left.pin(left.u,0),B=right.pin(-right.u,0);
  const a=atan2(B[1]-A[1],B[0]-A[0]),x=(A[0]+B[0])/2,z=(A[1]+B[1])/2,w=distance(A,B);
  const f=buildingFrame(x,z,a);
  const parcel=unit(n,()=>{
    f.wall(0,0,w+.08,4.68,y-.538,y,tone);
    for(const s of [-1,1]){
      f.wall(0,s*2.16,w+.04,.266,y,y+3.11,ice,pane);
      f.bar(0,s*2.332,w,.29,y-.125,y+.382,tone);
      f.bar(0,s*1.964,w,.146,y+.723,y+.793,wood,bronze);
      f.bar(0,s*1.896,w-.17,.21,y+.006,y+.019,0xa4b3ac,paver);
      f.bar(0,s*1.136,w-.08,.076,y+.013,y+.026,0x568a8e);
      const count=ceil(w/2.68);
      for(let i=1;i<count;i++)f.bar(i*w/count-w/2,s*2.348,.111,.124,y+.298,y+3.146,tone)
    }
    f.wall(0,0,w+.03,4.73,y+3.09,y+3.487,tone);
    f.bar(0,0,w-.76,.143,y+3.004,y+3.062,snow,whiteLight)
  });
  plan(parcel,x,z,w,4.68,a,'#b3c6ca')
}

// Offset plate edges fold over the corner, then narrow to a point on
// the long elevation. The setback bands are separate from the glazing.
function folds(b){
  const {u,v,w,d,levels,top,bar,wall,pt,variant,rise}=b;
  const long=levels>4,k=variant%2?1:-1,h=sill+rise;
  const flare=(a,b,j,y,Y,left,right,tone)=>{
    const front=(x,h,depth)=>pt(x,h,j*(v+depth));
    const A=front(a,y,.876),B=front(b,Y,.876),C=front(right,Y,.876),D=front(left,y,.876);
    quad(A,B,C,D,tone);
    quad(front(a,y,.241),front(b,Y,.241),B,A,mist);
    quad(D,C,front(right,Y,.241),front(left,y,.241),mist);
    quad(B,front(b,Y,.241),front(right,Y,.241),C,mist)
  };
  for(const j of [-1,1]){
    const low=-k*(u-2.6),mid=-k*(u+1.37),high=-k*(u-1.68);
    const turn=h+(top-h)*.55;
    flare(low,mid,j,h,turn,low+k*4.87,mid+k*6.04,snow);
    flare(mid,high,j,turn,top+1.19,mid+k*6.04,high+k*5.16,snow);
    flare(high+k*4.827,high+k*4.827,j,top-2.94,top+1.19,k*(u-1.16),k*(u-1.16),snow);
    const p=(x,y,z)=>pt(x,y,z);
    if(j===1){
      quad(p(low,h,-v),p(mid,turn,-v),p(mid,turn,v),p(low,h,v),mist);
      quad(p(mid,turn,-v),p(high,top+1.19,-v),p(high,top+1.19,v),p(mid,turn,v),mist)
    }
    for(let i=1;i<levels;i++){
      const y=sill+i*rise;
      bar(0,(v+.399)*j,w+.55,.44,y-.32,y+.114,i%3?mist:snow,bronze);
      if(long)bar((u+.441)*j,0,.418,d+.32,y-.269,y+.106,mist,bronze)
    }
  }
  if(long){
    const H=top-rise*2.65;
    bar(k*(u-1.166),0,3.031,d+.79,H,H+.99,snow);
    for(const j of [-1,1])bar(k*2.7,j*(v+1.128),w-7.07,1.96,H,H+.99,snow)
  }else{
    for(let j=0;j<12;j++){
      const x=-u+1.064+(j+.5)*(w-2.128)/12;
      const a=(w-2.128)/24,c=[0xe3b749,0xf4d475,0xeee3b4,0xfaf3d7][(j+variant)%4];
      const face=(p,y)=>pt(p,y,v+1.11);
      quad(face(x-a,h+.241),face(x,(top+h)*.5),face(x+a,h+.241),null,c);
      quad(face(x-a,top-.726),face(x,(top+h)*.5),face(x+a,top-.726),null,0xe6e6da)
    }
  }
  wall(0,v-2.24,w*.51,1.81,top,top+.822,snow);
  for(let i=-3;i<=3;i++){
    const t=i*w/15;
    bar(t,v-2.24,1.554,1.475,top+.822,top+1.25+.545*abs(sin(i*18.74)),i%2?leaf:0x7d9d44,grass)
  }
}
function finGrid(b){
  const {w,d,u,v,wall,bar,rise,levels,top,variant}=b;
  const start=sill+rise,cap=levels>11?4.18:2.71;
  for(const j of [-1,1]){
    // Hollow parapet, high bird's-eye louvres and a bright metal coping.
    wall(0,v*j,w,.47,top+.92,top+cap,ink,pane);
    wall(u*j,0,.47,d,top+.92,top+cap,ink,pane);
    bar(0,v*j,w+1.46,1.14,top+cap,top+cap+.344,snow);
    bar(u*j,0,1.14,d+1.21,top+cap,top+cap+.341,snow);
    const bay=variant%2?1:-1;
    bar(bay*u*.226,j*(v+.46),w*.192,.53,start,top,mist);
    for(let i=0;i<2;i++){
      const length=i?d:w,count=ceil(length/2.04);
      for(let k=0;k<=count;k++){
        const r=(k/count-.5)*length;
        if(!i&&abs(r-bay*u*.226)<w*.094)continue;
        const tone=k%4===0?mist:zinc;
        if(i)bar(j*(u+.532),r,.713,.119,start,top,tone,bronze);
        else bar(r,j*(v+.531),.119,.711,start,top,tone,bronze)
      }
      for(let l=1;l<levels;l+=4){
        const h=sill+l*rise;
        if(i)bar(j*(u+.677),0,.516,d+.62,h-.29,h+.045,mist);
        else bar(0,j*(v+.676),w+.62,.521,h-.29,h+.045,mist)
      }
    }
    bar(0,j*(v+.54),w+1.46,.77,top-.253,top+.177,mist);
    bar(j*(u+.54),0,.77,d+1.13,top-.25,top+.172,mist)
  }
}
function tiltedCube(b){
  const {u,v,w,d,rise,bar,wall,pt,top}=b;
  const lime=0x80bf43;
  // The top box tapers in opposite directions on the two long faces.
  // The floor itself remains level under the angled cornice.
  const cube=(s,t,j)=>pt(s*(u+1.114),top+4.18*s-6.01+7.39*j,t*(v+1.224));
  for(const j of [-1,1]){
    const A=cube(j,-1,-1),B=cube(j,-1,1),C=cube(j,1,1),D=cube(j,1,-1);
    const E=cube(-1,j,-1),F=cube(-1,j,1),G=cube(1,j,1),K=cube(1,j,-1);
    quad(A,B,C,D,0x91b9c2,office);quad(E,F,G,K,0x88a8b7,mirrorGlass);
    for(const [a,r] of [[A,B],[B,C],[C,D],[D,A],[E,F],[F,G],[G,K],[K,E]])rod(a,r,.291,mist,bronze,4);
    bar(0,j*(v+.489),w+.87,.591,rise*2-.24,rise*2+.35,zinc);
    bar(j*(u+.491),0,.59,d+.89,rise*2-.24,rise*2+.35,zinc);
    for(let i=1;i<19;i++){
      const x=w*(i/19-.5),z=d*(i/19-.5);
      bar(x,j*(v+.395),.136,.24,rise*2,top-.021,zinc);
      bar(j*(u+.396),z,.241,.135,rise*2,top-.023,zinc)
    }
    wall(j*5.05,v+1.55,.45,.51,.131,rise-.44,lime);
    bar(j*5.04,v+1.63,.62,.275,rise-.44,6.33,lime)
  }
  bar(0,v+1.63,10.69,.276,6.31,6.87,lime);
  // Coffee counter and long meeting table keep the main aisle open.
  for(const floor of [0,1,17]){
    const h=sill+floor*rise;
    wall(-11.91,7.624,2.16,9.523,h,h+.843,floor===17?ink:wood);
    for(let i=-2;i<=2;i++)for(const j of [-1,1])bar(-11.91+j*1.672,7.6+i*1.793,.654,.861,h+.138,h+.576,floor?mist:lime,seat)
  }
}
function terraceFace(b){
  const {u,v,w,d,bar,wall,levels,rise,theme,variant}=b;
  const trim=variant%3===0?0x885548:variant%3===1?0xc09968:0x6c807c;
  for(const j of [-1,1]){
    const count=max(1,Math.floor(w/14));
    for(let i=0;i<count;i++){
      const x=w*((i+.5)/count-.5);
      const width=w/count*.586;
      bar(x-width/2,j*(v+.49),.485,.747,rise,levels*rise,trim);
      for(let k=1;k<levels;k+=theme==='home'?1:2){
        const y=sill+k*rise;
        bar(x,j*(v+.68),width,1.21,y-.21,y+.07,mist);
        bar(x,j*(v+1.213),width,.157,y+.058,y+.892,0x7c9999,pane)
      }
    }
    wall(j*(u+.49),0,.54,d*.277,rise,levels*rise+.97,trim);
    bar(0,j*(v+.24),w+1.13,1.58,levels*rise+.74,levels*rise+1.12,snow)
  }
}
function ribbonOffices(b){
  const {u,v,w,d,bar,levels,rise,variant}=b;
  for(const j of [-1,1]){
    const tint=variant%2?0xba7352:0x698b8c;
    bar(j*(u+.61),0,.832,d*.22,rise,levels*rise+.78,tint);
    for(let k=1;k<=levels;k++){
      const y=sill+k*rise,t=k%3===0?tint:mist;
      bar(0,j*(v+.511),w+1.23,.677,y-.461,y+.294,t);
      bar(j*(u+.51),0,.674,d+1.26,y-.456,y+.291,t)
    }
  }
}

// The long canopy follows the shore. Open lattice strips alternate with
// the folded sheet roof. The middle span clears both surface roads.
function waterfront(n,start,end,z,d,y,skew,posts){
  const x=(start+end)/2,w=end-start;
  const p=(u,v,h)=>point(u+v*skew,h,z+v);
  const lot=unit(n,()=>{
    const v=d*.5;
    const A=p(start,-v,y),B=p(start,v,y),C=p(end,v,y),D=p(end,-v,y);
    quad(A,B,C,D,0x96acaf,bronze);
    quad(p(start,-v,y-.633),p(end,-v,y-.633),p(end,v,y-.633),p(start,v,y-.633),0x707d82);
    for(const j of [-1,1]){
      quad(p(start,j*v,y-.64),p(start,j*v,y),p(end,j*v,y),p(end,j*v,y-.64),mist,bronze);
      const t=j<0?start:end;
      quad(p(t,-v,y-.64),p(t,-v,y),p(t,v,y),p(t,v,y-.64),mist,bronze);
      rod(p(start,j*(v-.551),y-.69),p(end,j*(v-.551),y-.69),.061,0xf4c584,light)
    }
    hit(...pos(x,z),w,d,y-.637,y);
    const count=ceil(w/4.27);
    fine(()=>{
      for(let i=0;i<count;i++){
        const u=start+w*i/count;
        rod(p(u,-v,y+.046),p(u,v,y+.046),.074,steel,bronze,4);
        rod(p(u,-v,y-.669),p(u+w/count,v,y-.669),.114,steel,bronze,4)
      }
      for(let j=1;j<6;j++)rod(p(start,-v+d*j/6,y+.041),p(end,-v+d*j/6,y+.041),.057,steel,bronze,4)
    });
    for(const [u,V] of posts){
      pole(u,V,0,y*.552,.319,.269,zinc,0,8);disk(u,V,.319,0,y*.552);
      for(const j of [-1,1])rod(point(u,y*.471,V),point(u+4.44*j,y-.55,V+j*2.83),.219,steel,bronze,6)
    }
  },true);
  plan(lot,x,z,w,d,0,'#acc0bf')
}
function spiralRun(){
  const path=[[890,2806,.096],[916,2807,3.166],[932,2807,5.04],[949,2809,6.705],
    [959,2810,6.705],[964.4,2814.5,6.705],[966.4,2818.7,6.705],[966.8,2823.6,6.705],
    [960.6,2833.5,6.705],[951,2837,6.705],[946,2836.1,6.705],[943.5,2831.6,6.705],
    [943.8,2823.6,6.705],[945.8,2818.9,6.705],[950.6,2813,6.705],[958.9,2807.4,6.705],
    [975.1,2803.2,6.705],[1029.7,2805.3,6.705],[1032.5,2799.9,6.705],
    [1033.2,2788.1,5.674],[1033.7,2781,3.77],[1034.9,2762.9,.096]];
  const f=strip(path),b=1.72;
  const lot=unit(15,()=>{
    for(let i=0;i+1<path.length;i++){
      const p=f[i],q=f[i+1];
      span(path[i],path[i+1],p,q,b,0x5b9d86,snow,.537,true);
      for(const j of [-1,1]){
        if(i!==3&&i!==14&&i!==15)railSpan(p(j*b),q(j*b),true);
        ribbonFace(p,q,j*b-.128,j*b+.128,.016,snow)
      }
      if([1,2,5,8,10,13,16,17].includes(i)){
        const [x,z,h]=path[i];
        pole(x,z,-1.48,h-.511,.317,.238,snow,0,7);disk(x,z,.316,-1.48,h-.511)
      }
    }
    pole(954,2809,6.15,6.73,4.35,4.35,teal,0,18);disk(954,2809,4.35,6.15,6.73)
  },true);
  lane('湖滨环形步道',path);
  painted.push([path,3.44,'#42886f',lot])
}
function* digitalCampus(){
  reserve(876,2734,229,96);
  paint(876,2740.5,228,82,.031,0xc8c8c1,paver);
  paint(876,2744,215,6,.037,0xb1b7b3,paver);
  paint(876,2785,225,6.98,.038,0xbbb8ab,paver);
  const west=tower(1,796,2719,46,34,8,'digital',{ports:{1:4}});
  yield;
  const mid=tower(2,858,2719,46,33,5,'digital',{ports:{'-1':4,1:3}});
  const east=tower(3,919,2719,47,32,8,'digital',{ports:{'-1':3}});
  crossBridge(7,west,mid,4);crossBridge(8,mid,east,3);
  yield;
  tower(4,796,2769,43,21,3,'digital');
  tower(5,860,2769,56,22,3,'digital');
  tower(6,956,2761,58,39,9,'digital');
  for(const x of [772,822,828,890,917,924,986]){
    for(const z of [2754,2764,2774]){
      if(x>912&&z===2764)continue;
      paint(x,z,3.77,4.28,.091,0x779358,grass);
      tree(x,z,6.6+.9*cos(x*4.3),x%3)
    }
    lightPost(x,2784)
  }
  for(const x of [811,846,877,932,971])bench(x,2784);
  lane('数创公园内街',[[796,2786],[826,2786],[860,2786],[901,2786],[956,2786],[989,2786],[999.3,2794.4]]);
  lane('数创公园内街',[[826,2786],[826,2745],[826,2707]]);
  lane('数创公园内街',[[901,2786],[901,2745],[890,2745],[890,2706]]);
  lane('数创公园内街',[[796,2745],[826,2745],[858,2745],[890,2745],[901,2745],[919,2745]]);
  lane('数创公园滨湖入口',[[860,2786],[860,2792.3],[860,2806],[890,2806,.096]]);
  yield;
  waterfront(9,779,908,2798,18,9.46,-.48,[[787,2802],[826,2802],[866,2802],[904,2802]]);
  waterfront(10,783,898,2810,8,6.18,-.46,[[801,2807],[832,2807],[874,2807]]);
  waterfront(11,909,1043,2801,16,11.06,-.43,[[925,2797],[953,2799],[981,2801],[1021,2802]]);
  waterfront(12,1045,1176,2799,19,9.67,-.45,[[1052,2804],[1085,2805],[1122,2805],[1162,2804]]);
  waterfront(13,1052,1132,2811,6,6.74,-.36,[[1059,2809],[1093,2809],[1119,2809]]);
  spiralRun();
  for(const x of [792,811,851,888,927,981,1091,1127])bench(x,2807.5);
  yield
}
function researchGarden(){
  const a=.455,b=buildingFrame(938,3324,a);
  // Green courts between the labs. The two approach axes, retained
  // doorstep to the west and the lobby centre stay flush and walkable.
  for(const side of [-1,1]){
    for(const [u,v,w,d] of [[18,-26,19,9],[25.6,0,12,33],[21,31,24,9],[33,-47,15,6]]){
      if(u===33&&side===1)continue;
      const U=side*u;
      b.patch(U,v,w+.604,d+.604,.059,0xa2a89d,paver);
      b.patch(U,v,w,d,.067,0x748c4f,grass);
      for(let j=-1;j<=1;j++){
        const h=6.24+1.651*cos(j*2+v);
        const x=U+j*w*.314,z=v+j*d*.273;
        tree(...b.pin(x,z),h,j===0?3:1);
        for(const k of [-1,1]){
          const p=b.pin(x+k*1.294,z-.359);
          pole(...p,.071,.876-.208*sin(u*j+k*2.49),1.064,.716,k<0?0x4e6d41:0x658843,0,7)
        }
      }
      const X=U-side*(w*.5-.78);
      b.bar(X,v,1.018,d*.76,.052,.277,0xcac7c1);
      b.bar(X,v,.714,d*.72,.277,.396,0x657943,grass);
      for(const j of [-1,1]){
        const p=b.pin(X-side*1.219,v+j*d*.37);
        pole(...p,.044,.737,.137,.142,steel,0,6);
        pole(...p,.736,.883,.143,.143,cream,whiteLight,6)
      }
    }
    for(const v of [-25.7,27.4])bench(...b.pin(side*6.694,v),a+half);
    b.patch(3.83*side,-34.991,.424,36.61,.058,0x727e7a,paver);
    b.patch(3.83*side,31.761,.411,29.24,.058,0x727e7a,paver)
  }
  b.patch(0,-34.83,5.941,36.44,.051,0xcfcfc8,paver);
  b.patch(0,-34.83,.67,36.44,.068,0x8b9691,paver);
  reserve(938,3324,75,96,a)
}
function* aiCampus(){
  const a=.455;
  for(const [x,z,w,d,l,t,r,f] of [
    [998,3156,179,114,0,-30,16,-18],[932,3323,201,105,-51,24,-40,38],
    [930,3486,227,55,-8,9,3,27.5]
  ]){
    const court=buildingFrame(x,z,a);
    // Private thresholds retain their original grade and doorstep.
    for(const [L,T,R,F] of [[-w/2,-d/2,l,d/2],[r,-d/2,w/2,d/2],
      [l,-d/2,r,t],[l,f,r,d/2]])if(F>T)
      court.patch((L+R)*.5,(T+F)*.5,R-L,F-T,.032,0xc3c5be,paver)
  }
  for(const [n,x,z,w,d,h] of [
    [1,964,3131,33,29,16],[2,1053,3168,35.8,33.6,21],[3,1065,3233,31.7,32,17],
    [4,1012,3316,27.5,29,9],[5,889,3258,30.5,23.6,6],[6,871,3290,37,18.3,9],
    [7,938,3324,33,32.5,19],[8,833,3443,73.5,36,13],[9,934.8,3472.6,37.1,36.5,22],
    [10,1011,3515,36.8,36,20]
  ]){
    const b=tower(n,x,z,w,d,h,'ai',{a:n===3?.654:a});
    const f=b.v+5.53;
    for(const j of [-1,1]){
      const p=b.pin(j*(b.u-3.2),f);
      paint(...p,3.77,3.91,.066,0x80a35b,grass,b.a);
      tree(...p,8.6+n%4,n%3);
      bench(...b.pin(j*(b.u-7.8),f+1.06),b.a);
      lightPost(...b.pin(j*(b.u+.31),-f+1.24),b.a)
    }
    yield
  }
  researchGarden();
  lane('研发楼前庭',[[942,3287],[952,3292],[957,3295],[967,3300],[981,3307],[992,3284],[1024.7,3275]]);
  lane('研发楼门厅',[[957,3295],[948,3303.6],[938,3324,.138]])
}
function* cubeDistrict(){
  const a=.018;
  paint(2046,2626,81,83,.036,0xbac3c4,paver,a);
  tower(1,2046,2625,61.6,67.2,18,'video',{a,rise:3.86});
  for(const x of [2018,2026,2034,2058,2066,2074]){
    paint(x,2664,4.53,4.21,.071,0x81a66e,grass);
    tree(x,2664,7.5+sin(x),x%3)
  }
  for(const x of [2010,2082])for(const z of [2595,2614,2631,2654]){
    tree(x,z,8.4,1);bench(x,z+4.3,half)
  }
  lane('和宁三街入口',[[2085,2675.6],[2082,2670],[2046,2670],[2046,2668],[2045.4,2657,.138]]);
  yield;
  yield* xinchuanYin()
}
