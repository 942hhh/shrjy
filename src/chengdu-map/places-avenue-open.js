// Each station-facing mall owns its exterior walls, flights, shop fronts
// and roof. Street planting stays on the public side of the threshold.
const avenueOpen=(()=>{
  const ivory=0xece5d8,brass=0xb98c5c,steel=0x39434d,clear=0x426273,
        warm=0xffe4bb,limestone=0xc6beb2,leaf=0x70904c;
  function paving(x,z,w,d,y,c=limestone,m=paver,a=0){
    schools.patch(x,z,w,d,y,c,m,a)
  }
  function rail(x,z,w,d,y,top=1.16){
    if(w<.01||d<.01)return;
    block(x,z,w,d,y,y+top-.084,0x67838c,mirrorGlass);
    box(x,z,w+.027,d+.027,y+top-.084,y+top,brass,bronze)
  }
  function stairs(x,z,w,run,y,Y,dir,paint=0xa19e97){
    const n=ceil((Y-y)/.198),t=run/n,r=(Y-y)/n;
    for(let j=0;j<n;j++){
      const h=y+r*j,v=z+dir*(j+.5)*t;
      hit(x,v,w,t+.006,h-.113,h+r);
      paving(x,v,w,t+.006,h+r,paint,0);
      schools.trim(x,v-dir*t*.5,w,h,r,steel);
      fine(()=>paving(x,v-dir*(t*.5-.056),w-.038,.09,h+r+.013,
        !j||j===n-1?0xffb442:ivory,0))
    }
    for(const k of [-1,1]){
      const u=x+k*(w/2+.012),v=z+dir*run;
      const P=(z,y)=>[u,y,z],a=P(z,y+1.04),b=P(v,Y+1.04);
      quad(P(z,y-.158),a,b,P(v,Y-.158),clear,mirrorGlass);
      rod(a,b,.091,steel);
      rod(P(z,y-.124),P(v,Y-.124),.118,0xe1dcdc);
      fine(()=>rod(P(z,y+.87),P(v,Y+.87),.045,warm,whiteLight));
      for(let j=0;j<10;j++){
        const h=y+(Y-y)*j*.1;
        hit(u,z+dir*run*(j+.5)*.1,.131,run*.1,h-.23,h+(Y-y)*.1+1.15)
      }
    }
  }
  // Rows describe the west and east ends of a transverse slice. The
  // same faces support a player and stop a ray at the tapered edge.
  function deck(rows,wells,y,col){
    const left=min(...rows.map(r=>r[1])),right=max(...rows.map(r=>r[2]));
    const top=rows[0][0],bottom=rows.at(-1)[0];
    const slab=schools.roofShape((right+left)/2,(top+bottom)/2,right-left,bottom-top,y,0);
    function panel(z,Z,x,X,u,U){
      const a=[x,y,z],b=[X,y,Z],c=[U,y,Z],d=[u,y,z];
      slab(a,b,c,d);quad(a,b,c,d,col,paver);
      if(y>1)quad([x,y-.24,z],[u,y-.24,z],[U,y-.24,Z],[X,y-.24,Z],0xefe9dc,235)
    }
    for(let i=1;i<rows.length;i++){
      const [a,l,r]=rows[i-1],[b,L,R]=rows[i];
      const at=(u,v,s)=>u+(v-u)*(s-a)/(b-a);
      const cuts=[a,...wells.flatMap(([,z,,d])=>[z-d,z+d]).filter(z=>z>a&&z<b),b].sort((x,y)=>x-y);
      for(let j=1;j<cuts.length;j++){
        const z=cuts[j-1],Z=cuts[j],m=(z+Z)/2;
        const hole=wells.find(([,v,,d])=>abs(v-m)<d);
        if(!hole)panel(z,Z,at(l,L,z),at(l,L,Z),at(r,R,z),at(r,R,Z));
        else{
          const [u,,w]=hole;
          panel(z,Z,at(l,L,z),at(l,L,Z),u-w,u-w);
          panel(z,Z,u+w,u+w,at(r,R,z),at(r,R,Z))
        }
      }
    }
  }
  // Portal coordinates are measured along the corresponding street, in
  // south, east, north, west order. A gallery may enter one floor higher.
  function skin(rows,doors,levels,garden){
    const H=levels.at(-1),eave=levels[1]-.76;
    const strips=garden?[[eave,.53,ivory],[9.75,.21,0xebe6d5],[18.5,.38,ivory],
      [27.1,.26,0xe0f5f2],[H-.73,.88,ivory]]:
      [[eave,.74,ivory],[7.33,.94,0xb57b54],[12.46,.94,0xb88765],[17.55,1.04,0xb68e76],
       [21.91,1.26,steel],[25,.21,0x848583],[27.47,.28,0x92908e],[29.86,.16,0x878380],[H-.45,.51,silver]];
    function edge(side,x,z,X,Z){
      const length=hypot(X-x,Z-z),c=(X-x)/length,s=(Z-z)/length,angle=atan2(s,c);
      const lateral=side%2,start=lateral?z:x,end=lateral?Z:X;
      const anchor=(k,t=0)=>[x+c*k+s*t,z+s*k-c*t];
      function bar(p,len,lo,hi,tint,m,b=.24,t=.39,solid=false){
        if(len<.01||hi<=lo)return;
        box(...anchor(p,t),len,b,lo,hi,tint,m,angle,solid)
      }
      const gaps=[];
      for(const [face,u,w,f=0] of doors)if(side===face&&u>min(start,end)&&u<max(start,end))
        gaps.push([(u-start)*length/(end-start),w,f]);
      gaps.sort((a,b)=>a[0]-b[0]);
      function panel(l,r,y,Y,tint,m){
        bar((l+r)/2,r-l+.027,y,Y,tint,m,.434,0,true)
      }
      const metal=garden?0xabe0d8:0xe8e6e1,finish=garden?236:bronze;
      let pos=0;
      for(const [u,w,f] of gaps){
        const a=u-w/2,b=u+w/2;
        if(!f){
          panel(pos,a,0,eave,clear,mirrorGlass);
          panel(pos,b,eave,H,metal,finish)
        }else{
          panel(pos,b,0,eave,clear,mirrorGlass);
          panel(pos,a,eave,H,metal,finish);
          panel(a,b,eave,levels[f],steel,bronze);
          panel(a,b,levels[f+1]-.63,H,metal,finish)
        }
        const y=levels[f],Y=levels[f+1]-.79;
        for(const q of [-1,1])bar(u+q*(w*.5+.17),.34,y,Y,brass,bronze,.73,.05);
        bar(u,w+.69,Y-.17,Y+.17,steel,bronze,.72,.05);
        bar(u,w+.27,Y-.19,Y-.084,warm,whiteLight,.67,.14);
        if(!f){
          bar(u,w+4.16,Y+.28,Y+.66,garden?ivory:0x925332,bronze,3.36,1.74,true);
          bar(u,w+4.21,Y+.21,Y+.29,warm,whiteLight,3.12,1.8);
          for(const q of [-1,1]){
            bar(u+q*(w/2+1.21),.528,0,Y+.31,brass,bronze,.63,2.86,true);
            bar(u+q*(w/2+1.21),.26,.75,Y+.08,ivory,whiteLight,.082,3.19)
          }
        }
        pos=b
      }
      panel(pos,length,0,eave,clear,mirrorGlass);
      panel(pos,length,eave,H,metal,finish);
      if(garden)bar(length*.5,length+.13,H,H+1.18,clear,mirrorGlass,.232,-.19,true);
      fine(()=>{
        for(const [y,h,color] of strips){
          if(gaps.some(([,w,f])=>f&&y+h>levels[f]&&y<levels[f+1]-.63)){
            let prev=0;
            for(const [u,w,f] of gaps)if(f){
              bar((prev+u-w/2)/2,u-w/2-prev,y,y+h,color,bronze,.63,.34);
              prev=u+w/2
            }
            bar((prev+length)/2,length-prev,y,y+h,color,bronze,.63,.34)
          }else bar(length/2,length+.12,y,y+h,color,bronze,.66,.34)
        }
        const n=max(1,round(length/3.62));
        for(let j=0;j<n;j++){
          const t=length*(j+.5)/n;
          if(gaps.some(([u,w,f])=>!f&&abs(t-u)<w/2+.22))continue;
          bar(t,.124,.11,eave,steel,bronze,.51,0)
        }
        if(!garden){
          // Satin silver panels turn around the corner in short folds.
          // The joint and copper returns are separated in depth.
          const folds=ceil(length/1.76);
          for(let i=0;i<folds;i++){
            const a=anchor((i+.5)*length/folds,.249);
            schools.trim(...a,.052,eave+.28,H-eave-.52,0xc3bfbb,bronze,angle)
          }
          for(const y of [7.27,12.4,17.49])bar(length/2,length+.06,y,y+.19,0x884b32,bronze,.66,.43)
        }else{
          bar(length*.5,length+.18,H+1.18,H+1.29,silver,bronze,.25,-.19);
          for(let j=0;j<n;j++){
            const t=length*(j+.5)/n;
            if(gaps.some(([u,w])=>abs(t-u)<w*.5+.22))continue;
            const h=17.1+3.1*cos((x+c*t+z+s*t)*.085);
            bar(t,.43,eave+.59,h,0xc7e2da,bronze,.36,.51);
            bar(t,.43,h+.18,H-.69,0x6f9fa7,bronze,.31,.4);
            bar(t,.47,h-.04,h+.22,ivory,whiteLight,.32,.56)
          }
        }
      })
    }
    let [z,l,r]=rows[0];
    edge(2,l,z,r,z);
    for(let i=1;i<rows.length;i++){
      const [Z,L,R]=rows[i];
      edge(1,r,z,R,Z);edge(3,L,Z,l,z);z=Z;l=L;r=R
    }
    edge(0,r,z,l,z)
  }
  function court([x,z,w,d],levels,garden){
    const n=levels.length-1,upper=garden?n:n-1,width=3.38;
    const stone=garden?0x327577:0x9c5844,floor=levels[0],r=w-4.91;
    ring(x,z,floor+.018,r-.36,r,stone,bronze,40);
    ring(x,z,floor+.019,r+.21,r+.39,0xe7bb74,bronze,40);
    for(let j=0;j<12;j++){
      const a=j*PI/6,p=(b,R)=>pt(x,z,R,floor+.021,b);
      quad(p(a-.205,r*.38),p(a,r*.82),p(a+.205,r*.38),p(a,r*.19),j%2?stone:brass,bronze)
    }
    for(let q of [-1,1]){
      const u=x+q*(w-2.12),v=z+q*d;
      for(let i=0;i<upper;i++)stairs(u,v,width,2*d,levels[i],levels[i+1],-q);
      for(let j=1;j<=upper;j++){
        const y=levels[j],span=2*w-8.24;
        rail(x+q*w,z,.117,2*d,y);
        rail(x+(j===upper?q*2.06:0),v,j===upper?span+4.12:span,.118,y);
        box(x+q*w,z,.23,2*d,y-.24,y,steel);
        box(x,v,2*w,.16,y-.24,y,brass,bronze);
        // A brass reveal, concealed strip and a row of recessed spots
        // pick out the exposed edge of each flight from the lower hall.
        paving(x,v+q*.63,2*w+.31,1.1,y-.284,stone,bronze);
        paving(x,v+q*.45,2*w+.32,.26,y-.301,warm,whiteLight);
        paving(x+q*(w+.72),z,1.15,2*d+2.44,y-.29,stone,bronze);
        paving(x+q*(w+.49),z,.23,2*d+2.47,y-.306,warm,whiteLight);
        for(let j=-4;j<=4;j++){
          const u=x+w*j*.21;
          paving(u,v+q*2.21,.64,.64,y-.292,steel,bronze,PI/4);
          paving(u,v+q*2.21,.51,.51,y-.317,ivory,whiteLight,PI/4)
        }
        if(j===upper&&garden)continue;
        paving(x+q*(w+.7),z,.091,2*d+1.43,y+.01,brass,bronze)
      }
      for(const t of [-1,1]){
        const U=x+q*(w+1.04),V=z+t*(d+1.1);
        block(U,V,.69,.72,.11,levels[n],ivory,marble);
        fine(()=>{
          for(let i=0;i<n;i++){
            const y=levels[i],Y=levels[i+1];
            box(U,V,.79,.81,y+.02,y+.37,steel);
            box(U-q*.35,V,.06,.15,y+.5,Y-.37,warm,whiteLight)
          }
        })
      }
    }
    const radius=min(w-5.28,7.5),H=levels[n];
    for(let j=0;j<3;j++){
      const y=H-2.4-j*1.81,r=radius*(1-j*.24);
      ring(x,z,y,r-.34,r,garden?0xffb858:warm,whiteLight,28);
      drum(x,z,y,y+.36,r,r,garden?0xe3a152:brass,bronze,28,1,false);
      for(let k=0;k<4;k++){
        const p=pt(x,z,r-.04,y+.36,k*half+.42*j);
        rod(p,[p[0],H-.15,p[2]],.031,steel)
      }
    }
    if(garden){
      // The garden flights end beside a glazed balustrade, and the
      // pendant rings hang below the central opening, not in the stairs.
      for(let q of [-1,1]){
        const u=x+q*(w-2.12),v=z-q*d;
        box(u,v,5.29,7.34,H+3.17,H+3.4,0xbda585,bronze);
        hit(u,v,5.29,7.34,H+3.17,H+3.4);
        for(const k of [-1,1])block(u+2.24*k,v-q*2.6,.18,.18,H,H+3.18,steel);
        block(u+q*2.23,v+q*2.96,.18,.18,H,H+3.18,steel)
      }
    }else{
      paving(x,z,2*w,2*d,H-.251,0x88b4c6,mirrorGlass);
      for(let i=-4;i<=4;i++)box(x,z+d*i*.22,2*w,.21,H-.45,H-.27,ivory)
    }
  }
  // Tenants open towards the concourse. Keep their display cases and
  // counter returns clear of the cross-aisle through the front doors.
  function shop(x,z,side,d,w,y,Y,k){
    const back=x+side*d,center=(x+back)/2,lintel=Y-1.13;
    const accent=[0x65504a,0x148886,0x775772,0xa55741,0x335373,0xac813c][k%6];
    const gap=min(5.86,w*.53),ray=(w-gap)/2;
    block(back,z,.21,w,y,Y-.241,0xdbd4c5);
    block(x,z,.34,w,lintel,Y-.242,accent);
    box(x-side*.181,z,.092,w-.17,lintel-.066,lintel+.013,ivory,whiteLight);
    paving(center,z,d-.49,w-.38,y+.018,0xe2c9a8,234);
    paving(x-side*.49,z,1.44,gap+.18,y+.036,accent,bronze);
    paving(x-side*.96,z,.083,gap-.08,y+.047,ivory);
    for(let t of [-1,1]){
      const v=z+t*(gap+ray)/2;
      block(center,z+t*(w-.19)/2,d,.19,y,Y-.24,limestone);
      block(x,v,.18,ray-.18,y,lintel,0x668191,mirrorGlass);
      block(x+side*1.14,v,1.57,ray-.54,y,y+.71,ivory);
      for(let j=-1;j<=1;j++)box(x+side*1.16,v+.53*j,.58,.39,y+.71,y+1.23+.18*cos(k+j),j?brass:accent);
      paving(center,z+t*.32*w,d*.61,.27,Y-.361,warm,whiteLight);
      const V=z+t*(w/2-.225);
      schools.trim(center,V,d*.64,y+.92,2.29,accent,235);
      schools.trim(center,V-t*.03,d*.66,y+3.14,.117,warm,whiteLight);
      for(let j=-1;j<=1;j++){
        const h=y+1.31+.21*sin(k+j);
        schools.trim(center+j*d*.18,V-t*.053,d*.124,h,2.84+y-h,j%2?0xd7ae79:ivory,bronze)
      }
      schools.trim(x-side*.145,z+t*(gap*.5+.11),.14,y+.047,lintel-y-.17,brass,bronze,half)
    }
    block(back-side*1.33,z,.91,w*.63,y,y+.99,accent);
    box(back-side*1.33,z,1.07,w*.65,y+.99,y+1.07,ivory);
    // Wall art and recessed lamps are one-sided fixtures. The contact
    // belongs to the full-depth wall behind them.
    for(let j=-2;j<=2;j++){
      const h=y+1.36+.39*sin(j*1.71+k);
      schools.trim(back-side*.26,z+w*j*.104,w*.084,h,1.88,j%2?0xbfa98e:accent,0,half);
      const height=[.326,.561-.163*abs(j),j%2?.54:.19][k%3];
      schools.trim(x-side*.269,z+j*.71,.42,lintel+.423-height*.5,height,warm,whiteLight,half)
    }
  }
  function bed(x,z,w,d,y,treeHeight=0,bloom=false){
    block(x,z,w,d,y,y+.41,limestone);
    box(x,z,w-.23,d-.23,y+.41,y+.53,leaf,grass);
    for(let j=-2;j<=2;j++){
      const u=x+min(w*.17,2.4)*j,v=z+(j%2)*d*.16,h=1+.19*sin(j*2+x);
      drum(u,v,y+.49,y+h,.47,.74,j%2?0x507347:0x87a64b,grass,7,1,false);
      drum(u,v,y+h,y+h+.52,.74,.16,bloom&&j%2?0xc96a61:leaf,grass,7)
    }
    if(!treeHeight)return;
    if(y<.1){tree(x,z,treeHeight);return}
    const H=y+treeHeight;
    drum(x,z,y+.42,H-1,.18,.11,0x5b4032,0,6,1,false);
    diskHit(x,z,.18,y+.36,H-1);
    drum(x,z,H-2.4,H-.72,1.08,1.66,0x437049,grass,7);
    drum(x,z,H-.72,H,1.66,.63,0x779f54,grass,7)
  }
  function table(x,z,y,c=0x436b60,parasol=true){
    diskHit(x,z,.65,y,y+.9);
    drum(x,z,y,y+.78,.21,.16,steel,bronze,6,1,false);
    drum(x,z,y+.78,y+.882,.67,.67,ivory,0,10);
    for(let q of [-1,1]){
      block(x+q*1.12,z,.47,.54,y,y+.48,c);
      box(x+q*1.36,z,.087,.54,y+.46,y+.93,c)
    }
    if(!parasol)return;
    drum(x,z,y+.84,y+2.87,.05,.05,steel,0,5,1,false);
    drum(x,z,y+2.32,y+2.43,1.74,1.74,c,0,10);
    drum(x,z,y+2.43,y+2.94,1.74,.11,c,0,10);
    diskHit(x,z,1.66,y+2.32,y+2.62)
  }
  function tenantFloor(y,Y,level,garden){
    let k=level*3;
    const stall=(x,z,side,d,w)=>shop(x,z,side,d,w,y,Y,k++);
    const mid=garden?6:0,crossing=garden?52:104;
    for(const q of [-1,1]){
      paving(mid,q*5.51,crossing,.31,y+.028,garden?0x608e88:0xbf8668,bronze);
      paving(mid,q*5.87,crossing,.127,y+.032,brass,bronze);
      paving(mid,q*4.77,crossing,.64,Y-.335,garden?0x709791:0xb98c66,bronze);
      paving(mid,q*4.73,crossing,.27,Y-.36,warm,whiteLight)
    }
    const n=garden?4:9;
    for(let j=-n;j<=n;j++){
      const u=mid+j*5.46;
      paving(u,0,1.42,1.42,Y-.311,brass,bronze,PI/4);
      paving(u,0,1.17,1.17,Y-.33,ivory,whiteLight,PI/4)
    }
    if(garden){
      for(const z of [-84,-53,-34,-16,16,34,52]){
        if(level===1&&z===34)continue;
        stall(25.4,z,1,7.34,14.23)
      }
      stall(24.5,82,1,7.34,11.6);
      stall(20.25,94,1,7.14,11.6);
      for(const [x,z,d,w] of [[8,-83,5.38,13],[.4,-55,5.53,14],[-5,-30,6.59,14],[-8,-14,8,13],
        [-20,18,6,14],[-23,34,8.26,15],[-28,72,11.73,14],[-24,87,9.41,13]])stall(x,z,-1,d,w);
      for(const [x,z] of [[13,-76],[21,12],[-19,78],[16,94]]){
        bed(x,z,4.17,1.79,y,0,true);
        table(x,z+3.25,y,0x4c9497,false)
      }
      for(const u of [17.9,20.7])paving(u,21,.19,142,Y-.26,warm,whiteLight);
      for(const z of [-60,-2,67])paving(13,z,37.6,.18,Y-.265,ivory,whiteLight)
    }else{
      for(const q of [-1,1]){
        for(let j=0;j<3;j++){
          const z=q*(18.8+j*17.83);
          stall(-38,z,-1,j<2?14.74:q<0?13.71:10.48,17.38);
          stall(q<0?25:36.5,z,1,q<0?11.41:j<2?14.42:11.15,17.38)
        }
        for(const [x,z] of [[-26,21],[18,48]]){
          bed(x,q*z,5.49,2.02,y,0,true);
          for(const t of [-1,1])table(x+2.39*t,q*(z+3.11),y,0xa85c47,false)
        }
        for(let j=-3;j<=3;j++){
          const x=q<0?-32.86:21.21,z=j*15.22;
          if(j)block(x,z,.91,.91,y,Y-.23,ivory,marble);
          if(j)paving(x,z,1.91,1.91,Y-.26,ivory,whiteLight)
        }
      }
      for(const u of [-19,18.2])paving(u,0,.16,127.89,Y-.258,warm,whiteLight);
      for(const z of [-49,-4,4,49])paving(0,z,69,.21,Y-.259,ivory,whiteLight)
    }
  }
  function hall(rows,wells,gates,levels,garden){
    skin(rows,gates,levels,garden);
    const n=levels.length-1;
    for(let i=0;i<=n;i++){
      const y=levels[i],roof=i===n;
      const holes=i>0&&(!roof||garden)?wells:[];
      // Keep the exterior and roof readable from the road. Shop fronts,
      // escalator treads and ceilings share the close-up visibility span.
      if(!i||roof)deck(rows,holes,y,roof?garden?0xc8c2ae:0x929597:ivory);
      else fine(()=>deck(rows,holes,y,ivory));
      if(!roof)fine(()=>tenantFloor(y,levels[i+1],i,garden))
    }
    fine(()=>{for(const hole of wells)court(hole,levels,garden)})
  }
  function suning(){
    const rows=[[-68,-45,34],[-66,-51,39],[-61,-54.1,40],[-55,-54.6,40],
       [-19,-54.6,40],[-14,-54.6,53.71],[51,-54.6,53.71],[57,-53.55,52.57],
       [62,-51,49.51],[65.4,-45.8,45.9],[67.4,-39.13,39.47]];
    const levels=[.124,5.88,11.28,16.58,21.88,27.18,32.6];
    section(()=>{
      hall(rows,[[0,-29,13.4,10.7],[0,29,13.4,10.7]],[[1,0,14.35],[3,8,13],[2,0,13],[0,0,13]],levels,false);
      roundBlock(-19,-22,30,39,4.17,32.58,37.33,0x81878a);
      block(-19,-22,25,33,37.33,42,0x64717b,office);
      for(let k of [-1,1]){
        const x=17*k;
        block(x,29,8.8,31,32.57,34.31,0x739297,mirrorGlass);
        fine(()=>{for(let j=-5;j<=5;j++)box(x,29+j*2.88,9.17,.16,34.32,34.54,steel)})
      }
      // Two low projection screens frame the entrance. Silver mullions
      // climb between the projecting bands and the bronze cantilever.
      box(54.58,9,.61,44,22.11,28.48,steel,mirrorGlass);
      block(55.03,13,3.27,50.18,28.41,29.09,0x835944,bronze);
      sign('~rays',54.29,30.71,13,18.55,3.14,0x72c5eb,-half);
      for(const [x,z,w,a,bg,pattern] of [[54.74,29,23,-half,0x904a3f,'~fold'],
        [40.93,-38.4,23.12,-half,0x2f4759,'~star'],[22.86,68.27,18.19,0,0x507d92,'~waves'],
        [-17,68.27,16.51,0,0xcf9d56,'~petals']]){
        screen(pattern,x,13.45,z,w,7.2,a,bg,cream)
      }
      fine(()=>{
        for(let i=-5;i<=5;i++)box(54.95,9+i*4.06,.38,.21,22.21,28.46,silver,bronze);
        for(let i=0;i<5;i++){
          const z=26.45+i*3.16;
          box(54.13,z,.63,2.38,.11,5.11,i===2?0xe77253:0xb84931)
        }
        for(let j=0;j<6;j++)for(let k=0;k<4;k++)
          box(-29+j*3.84,-33+k*6.62,3.09,5.7,42,42.61,0x43515c)
      })
    });
    // The raised steps and evergreen islands flank a level accessible
    // path from both the avenue and the taxi lay-by at the south door.
    fine(()=>{
      for(const q of [-1,1]){
        paving(59,q*6.9,12,.68,.062,0x968675);
        paving(6.17*q,72.1,.81,9.4,.067,0x968675);
        for(let j=0;j<4;j++){
          const y=.165*(j+1);
          block(63.43-j*.77,31*q,.82,22,.032,y,0xb89b85,paver);
          block(26*q,75.49-j*.76,21,.79,.032,y,0xb89b85,paver)
        }
        for(const u of [20.5,32])bed(q*u,70.87,10.72,3.23,.045,6.1+q);
        for(const v of [25,36.5])bed(57.93,q*v,3.93,10.43,.047,6.36+.049*v,true);
        for(const t of [13.77,46.23])lampPost(64.27,q*t,5.65)
      }
      for(const z of [-30,-42,-54]){
        bed(45,z,5.68,5.31,.047,7.55,true);
        table(50.87,z,.052,0xb94c37)
      }
      for(const [x,z] of [[51.4,68.9],[57.1,63.3],[60.8,56.5],[56.3,-55.6],[51.23,-63.5]])
        bed(x,z,8.27,4.9,.048,7.3);
      for(const z of [-58,-44,-30,-16,24,38,52])pocket(-62.21,z,2.13,6.56,round(z+60));
      for(const x of [-31,-18,18,31])pocket(x,-73,2.21,7.55,x+33)
    })
  }
  function waterfall(y){
    // Two thin curtains descend from an amber arch over the outdoor stage.
    block(7,86,24,9.23,y,y+.181,0xc99663,paver);
    block(7,87.1,22,6.94,y+.181,y+.356,0xa57852);
    block(7,89,20.35,4,y+.356,y+.532,0xbe8c56);
    for(let k of [-1,1]){
      const x=7+k*7;
      block(x,89.55,4.71,1.36,y+.532,y+5.27,0x274e53);
      box(x,88.9,3.97,.13,y+.56,y+5.19,0x84e4f7,water);
      for(let j=-3;j<=3;j++){
        const u=x+j*.604;
        box(u,88.81,.17,.068,y+.63,y+5.14,j%2?0xc3efe3:0x5eb7db,whiteLight);
        drum(u,88.44,y+.56,y+.86,.69,.26,0x9de1e0,water,7)
      }
    }
    block(7,89.2,19.67,2.17,y+5.22,y+5.73,0xc8a376,bronze);
    box(7,88.17,19.72,.22,y+5.36,y+5.52,warm,whiteLight);
    for(let i=0;i<12;i++){
      const p=j=>[7+5.12*cos(PI*j/12),y+3.67+4.4*sin(PI*j/12),90.14];
      rod(p(i),p(i+1),.24,0xffd774,light,6)
    }
    for(let x of [-2,4,10,16])for(let j=0;j<3;j++){
      const z=67.26+j*4.11;
      block(x,z,4.6,.72,y,y+.48,0xa37a51);
      box(x,z-.31,4.5,.12,y+.47,y+.91,brass,bronze)
    }
  }
  function terrace(y){
    waterfall(y);
    for(const [x,z,w,d] of [[15,-94,6,10],[6,-71,10,13],[27,-75,7,16],[-1,-57,8,9],
      [27,-56,6,10],[-9,-30,6,15],[-15,-8,7,13],[28,-7,6,12],[26,13,7,13],
      [-27,19,12,16],[-33,35,9,8],[26,36,7,15],[27,57,7,15],[26,76,7,11],
      [-8,96,10,10],[16,96,10,6]])bed(x,z,w,d,y,5.43+.85*sin(z),true);
    for(let j=-1;j<=1;j++){
      const x=-8.7+j*4.59;
      table(x,5.87,y,0xbb7650);
      table(10.2+j*4.63,53,y,0x51786b)
    }
    for(const [x,z,w,d] of [[12,-31,9,10],[-2,29,14,11]]){
      const scale=d/w,cover=schools.roofShape(x,z,w*2.12,d*2.12,y+4.28,0);
      for(let j=0;j<4;j++){
        const h=y+4.28+j*.61,r=w*(1.06-j*.25),R=j===3?0:r-w*.25,H=j===3?y+6.35:h+.61;
        for(let k=0;k<24;k++){
          const A=k*twice/24,B=(k+1)*twice/24;
          const p=pt(x,z,r,h,A,scale),q=pt(x,z,R,H,A,scale);
          const a=pt(x,z,R,H,B,scale),b=pt(x,z,r,h,B,scale);
          cover(p,q,a,b);
          if(j===3)quad(p,q,b,null,0x7aafbc,mirrorGlass);
          else quad(p,q,a,b,0x7aafbc,mirrorGlass)
        }
        ring(x,z,h+.077,r-.14,r+.01,ivory,whiteLight,24,scale)
      }
      for(let k=0;k<8;k++){
        const a=k*PI/4;
        rod(pt(x,z,w*1.06,y+4.29,a,scale),[x,y+6.39,z],.083,ivory);
        if(k%2)continue;
        const [X,,Z]=pt(x,z,w,y,a,scale);
        rod([X,y,Z],[X,y+4.55,Z],.153,steel)
      }
    }
    for(const path of [[[19,-100],[18,-78],[11,-59],[.5,-50],[-2,-26],[-4,-6],[7,2],[18,17],
      [17,38],[18,49],[21,65],[21,84]],[[0,-7],[9,-16],[24,-26],[26,-41],[22,-66]]])
      ribbonWalk(path,1.91,0xecd6b4,y+.036,ivory,.123)
  }
  function latticeWall(){
    // Diamond-shaped openings in the light green rainscreen. One facet
    // per diamond at close range avoids a dense transparent mesh.
    for(let j=0;j<12;j++){
      const y=5.64+j*2.21;
      for(let k=-36;k<=29;k++){
        const z=k*2.69+(j%2?1.32:0);
        if(abs(z-35)<5.8&&y<9.84)continue;
        const p=(u,v)=>[34.803,y+v,z+u];
        quad(p(-.71,0),p(0,.6),p(.71,0),p(0,-.6),j%4===0?0x96c2c1:0x689c9d)
      }
    }
    for(const z of [-67,0,67]){
      const x=35.04;
      box(x,z,1.03,14.25,4.21,11,0x344957,mirrorGlass);
      for(let q of [-1,1]){
        box(x+.53,z+q*7.47,.82,1.43,.09,11.46,ivory,marble);
        box(x+.79,z+q*6.7,.41,.17,.09,10.48,0xdba963,bronze)
      }
      box(x,z,1.87,16.37,10.82,11.64,ivory,marble);
      for(let j=-2;j<=2;j++)box(x+.569,z+j*2.42,.14,.17,4.34,10.9,steel,bronze);
      sign('~petals',x+.77,8.31,z,6.67,2.33,0xffe594,-half)
    }
  }
  function forecourt(){
    // Preserve a continuous drop-off lane outside the three entrances.
    // The two halves of the tree walk stop short of the metro mound.
    paving(72,-.5,46.27,223,.042,0xb8b5af);
    paving(-60.5,36,23.3,72,.043,0xbeb8a9);
    for(let x of [49.41,55.51])paving(x,-.5,.26,222.9,.056,0x908374);
    for(const [z,d] of [[-90,31],[-31,41],[31,35],[91,28]]){
      paving(63.26,z,13,d,.052,0xd9c3a8);
      paving(63.26,z,11.85,d-.88,.061,0x899957,grass);
      if(z<50){
        paving(84,z,18,d,.054,0xccba99);
        paving(84,z,16.78,d-1.22,.064,0x819952,grass)
      }
    }
    for(const v of [-67,0])ribbonWalk([[48,v],[97,v]],9.5,0xd7c8ae,.065,0x987b63,.34);
    ring(71.5,0,.074,8.9,9.19,0xc5a07a,bronze,40);
    for(let j=-4;j<=4;j++)paving(71.5+j*1.46,0,.81,.81,.077,0x998166,0,PI/4);
    fine(()=>{
      for(const z of [-101,-90,-79,-45,-31,-17,18,30,42,82,91,100]){
        const x=62+1.6*sin(z*.11);
        pocket(x,z,2.6,6.92+cos(z*.5),z+108);
        if(z<50)pocket(83+3*sin(.17*z),z,3.66,8.93+sin(z*.21),z+111)
      }
      for(const [x,z] of [[-69,20],[-67,34],[-64,47],[-65,59],[-53,63],[-54,20]]){
        ring(x,z,.058,0,5.11,0x809c5d,grass,10,1.13);
        pocket(x,z,3.42,6.29+.79*sin(z),z)
      }
      for(const z of [-72.5,-59.2,-8.13,8.13,53.63,74.64])lampPost(56.8,z,5.38);
      for(const z of [-56,-12.58,12.58,53.41])lampPost(90,z,5.93);
      lampPost(-61.51,38,5.77);lampPost(-50.8,47.19,5.26)
    })
  }
  function bay(){
    const rows=[[-110,11,28],[-107,8,32],[-102,6,34],[42,-42,34],[60,-44,34],
      [82,-42,34],[92,-36,32],[100,-26,28],[106,-13,20],[109,-2,11]];
    const levels=[.124,4.92,9.43,13.95,18.45,22.97,27.48,32.44];
    const H=levels.at(-1);
    section(()=>{
      hall(rows,[[12,-31,9,10],[-2,29,14,11]],
        [[1,-67,10],[1,0,10],[1,67,10],[1,35,7.51,1],[0,4.5,7],[2,19.5,8],[3,53,9]],levels,true);
      // A separate outdoor flight meets the gallery above the three
      // shopfront gates. The covered footway continues underneath.
      stairs(41,13,4.24,18,.044,levels[1],1);
      block(38.94,35,10.21,8.01,4.60,levels[1],ivory);
      rail(44.01,35,.14,8.19,levels[1]);
      rail(39,39,10,.14,levels[1]);
      rail(36.27,31,4.49,.14,levels[1]);
      for(const z of [32.53,38.45])block(43.46,z,.62,.62,.03,4.61,steel);
      const x=-24,z=66;
      drum(x,z,H-.07,84,17.81,17.81,0x485b6f,office,24,1.35);
      hit(x,z,35.62,48.09,H-.07,84,0,true);
      for(let k=0;k<32;k++){
        const t=k*twice/32;
        box(x+17.94*cos(t),z+24.19*sin(t),.49,.36,H,85,k%4?0x93aaba:silver,bronze,t)
      }
      drum(x,z,84,86,18,18,ivory,bronze,24,1.35);
      hit(x,z,36,48.6,84,86,0,true);
      fine(()=>{terrace(H);latticeWall()})
    });
    // Meet the two existing metro mouths after their final steps. C
    // opens east, so its path bends north around the planted hillside.
    const west=[[-73.04,.04],[-73.94,2.89],[-61.62,16.4],[-55,34],[-55,48.53],[-50.2,53],[-44,53]];
    const east=[[100.9,71.17],[100.9,63.67],[96.82,59.23],[78.41,59.23],[67.5,67],[48,67]];
    for(const path of [west,east]){
      approach(path,3.79,0xb9b6ac,.069);
      ribbonWalk(path,.25,0xeac572,.081,0,0)
    }
    forecourt();
    fine(()=>{
      for(let q of [-1,1]){
        for(let v of [8.31,12.54]){
          paving(41,q*v,12.2,.26,.068,brass,bronze);
          for(let z of [-67,67])paving(41,z+q*v,12.2,.24,.068,brass,bronze)
        }
        for(const x of [-21,-8,16,28])pocket(x,q*114.85,1.82,6.31,x+22);
        for(const z of [49.21,86.47,99.35])bed(44.37,q*z,4.37,9.27,.052,6.88,true);
        for(const z of [53.48,89.68])table(38.76,q*z,.053,0x3c7457)
      }
      for(const z of [-21,-36,-47])bed(41.5,z,6,8,.046,7.14,true);
      for(const [x,z] of [[-8,-92],[-15,-75],[-21,-58],[-27,-41],[-32,-24],[-38,-7],
        [-43,11],[-45,30],[-40,96],[-32,105]]){
        pocket(x,z,2.44,7.89+cos(z),round(x+50))
      }
      for(const z of [-58,-12,10,58,76])lampPost(47.43,z,5.9);
      for(let j=-4;j<=4;j++)for(const z of [-67,0,67])paving(42,z+j,9.8,.111,.071,0xf2cf6a)
    })
  }
  // The public galleries occupy the full height of the podium. A narrow
  // overhang follows the rounded outline without covering the atrium.
  function intime(x,z,w,d){
    const outline=fillet(x,z,w,d,5.5),H=23.82;
    // The extra headroom keeps the cross-aisle beneath the first stair
    // clear even at its lowest handrail panel.
    mallInteriors.space(x,z,w-3.6,d-3.6,{levels:4,step:5.82,base:.105,
      doors:[0,1,2,3],portal:6.55,tint:0x4b6873,trim:0xd7c199,roof:0x99928c});
    const cover=schools.roofShape(x,z,w,d,H,0);
    let [u,v]=outline.at(-1);
    for(const [U,V] of outline){
      const a=atan2(V-v,U-u),l=hypot(U-u,V-v),m=(u+U)*.5,n=(v+V)*.5;
      const A=[u,H,v],B=[x,H,z],C=[U,H,V];
      quad(A,B,C,null,limestone);cover(A,B,C,C);
      block(m,n,l+.052,.28,5.26,H-.02,0x8e7769,pane,a);
      box(m-.8*sin(a),n+.8*cos(a),l+.125,1.96,5.17,5.39,0x755d4c,bronze,a);
      fine(()=>{
        for(const y of [5.17,10.99,16.81,22.63]){
          box(m,n,l+.11,.73,y+.046,y+.38,0xc3a17d,bronze,a);
          box(m,n,l+.14,.74,y+.38,y+.53,0xf6daab,light,a)
        }
      });
      u=U;v=V
    }
    // The two end walls of each recessed main entry are lit from below.
    fine(()=>{
      for(const q of [-1,1])for(const t of [-1,1]){
        const h=x+q*(w/2-1.83),v=z+t*(d/2-1.83);
        box(h,z+t*3.61,.91,.21,.17,5.17,brass,bronze);
        box(h+q*.47,z+t*3.61,.064,.17,.47,4.92,warm,whiteLight);
        box(x+q*3.61,v,.21,.91,.17,5.17,brass,bronze);
        box(x+q*3.61,v+t*.47,.17,.064,.47,4.92,warm,whiteLight)
      }
    });
    return H
  }
  function oasis(x,z){
    bed(x,z,5.48,3.55,.048,6.19,true);
    for(let j=-3;j<=3;j++){
      const u=x+j*.62;
      const h=1.42+.24*cos(2*j+z);
      drum(u,z+1.35,.49,h,.041,.036,steel,bronze,4);
      drum(u,z+1.35,h,h+.23,.143,.087,0xffe8b3,whiteLight,7)
    }
  }
  function ingLane(){
    fine(()=>{
      for(const [x,z] of [[-49,-6.41],[-20,-6.22],[10,7.26],[44,6.3],[-13,58.5],[21,58.51]])oasis(x,z);
      for(const x of [-46,-39.1,-26])table(x,-6.2,.046,0x4f4e46);
      for(const x of [11,41])table(x,-7,.044,0x815336);
      for(const k of [-1,1]){
        const x=29+k*8.47,z=7.29;
        block(x,z,4.17,1.76,.035,1.06,k===1?0x3f725c:0xbe5b51);
        box(x,z,4.39,1.91,1.06,1.15,ivory);
        for(const q of [-1,1])block(x+q*1.91,z,.12,.14,1.14,3.08,steel);
        for(let i=-5;i<=5;i++){
          const u=x+i*.443;
          box(u,z,.444,2.74,2.97,3.32,i%2?ivory:k===1?0x458164:0xc45b4f);
          drum(u,z-.45,1.16,1.45,.174,.145,i%2?0xf6ac56:0xc4423e,0,7)
        }
      }
      for(const x of [-29,32]){
        const z=x<0?-5.8:6.4;
        drum(x,z,0,4.16,.21,.22,brass,bronze,8);
        diskHit(x,z,.22,.04,4.1);
        drum(x,z,3.51,4.37,.26,4.37,0xbb9971,bronze,18,.88);
        drum(x,z,4.37,4.48,4.37,4.36,ivory,whiteLight,18,.88);
        diskHit(x,z,4.12,4.15,4.48)
      }
      for(let j=-11;j<=11;j++){
        const x=j*5.22;
        paving(x,-2,.73,.73,.057,0xe0cda8,0,PI/4)
      }
      for(const z of [-38,-20,14,46])bed(-62.57,z,4.12,7.84,.047,7.28,true);
      for(const z of [-11,12])lampPost(-66,z,5.51)
    })
  }
  // A screen of triangular metal facets clips the three tall glass bays
  // on the bridge side. Flat bronze backs remain visible at driving LOD.
  function facets(x,z,w,y,h,rows,columns){
    const colors=[0xb8a79a,0x716258,0xa29b8f,0xcdbaa5,0x746c67,0x534d49];
    const dz=w/columns,dy=h/rows;
    for(let i=0;i<columns;i++)for(let j=0;j<rows;j++){
      const a=z-w/2+i*dz,b=y+j*dy,k=abs(i*73+j*89+i*j);
      const p=[x-.09,b,a],q=[x-.09,b+dy,a],r=[x-.09,b+dy,a+dz],s=[x-.09,b,a+dz];
      const peak=[x-.31-.09*(k%4),b+dy*(.34+.14*(k%3)),a+dz*(.32+.18*((i+j)%3))];
      quad(p,q,peak,null,colors[k%6],bronze);
      quad(q,r,peak,null,colors[(k+3)%6],bronze);
      quad(r,s,peak,null,colors[(k+4)%6],bronze);
      quad(s,p,peak,null,colors[(k+1)%6],bronze)
    }
  }
  function capBay(z,y,h,k){
    const x=-27.11;
    block(x,z,.86,21.98,y,y+h,0x776960,bronze);
    block(x-.88,z,.94,16.29,y+2.21,y+h-2.21,0x7b6e64,bronze);
    for(const q of [-1,1]){
      const u=z+q*10.9,v=z+q*8.1;
      quad([x-.47,y,u],[x-.47,y+h,u],[x-.79,y+h-2.6,v],[x-.79,y+1.65,v],0x908374,bronze);
      fine(()=>facets(x-.82,z+q*9.56,2.94,y,h,12,2))
    }
    fine(()=>{
      for(let t of [y,y+h-2.21])facets(x-.82,z,16.22,t,2.21,2,12)
    });
    function glassPoint(i,high,offset=0){
      const f=i/17;
      const rise=high?h-3.36+sin(f*PI+k)*1.11:3.48+.97*cos(f*PI*1.47+k*.91);
      return [x-1.45-.62*abs(f-.5)-offset,y+rise,z+(f-.5)*16.52]
    }
    for(let i=0;i<17;i++){
      const a=glassPoint(i,0),b=glassPoint(i,1),c=glassPoint(i+1,1),d=glassPoint(i+1,0);
      quad(a,b,c,d,0x87aebf,mirrorGlass);
      rod(a,d,.113,brass,bronze);rod(b,c,.113,brass,bronze);
      fine(()=>rod(glassPoint(i,0,.09),glassPoint(i,1,.09),.098,ivory,i%5?bronze:light))
    }
    for(let i of [0,17])rod(glassPoint(i,0),glassPoint(i,1),.23,steel);
    sign('~prism',-29.44,y+h-1.16,z,8.38,1.78,0xb9ebff,half)
  }
  function capIce(y){
    const x=1,z=25;
    paving(x,z,13.9,21.6,y+.02,0xb3d8df,0);
    for(const q of [-1,1]){
      paving(x,z+q*4.86,13.78,.084,y+.033,0x5273a6,0);
      rail(x+q*7,z,.167,21.77,y,.95);
      for(const s of [-1,1]){
        ring(x+s*3.05,z+q*6.79,y+.04,1.47,1.54,0xc6705b,0,18);
        rail(x+5.14*s,z+q*10.76,3.84,.17,y,.95);
        bed(x+8.39*s,z+q*8.51,1.96,3.59,y,3.67,true)
      }
    }
    paving(x,z,13.82,.127,y+.036,0xb95f54,0);
    ring(x,z,y+.046,1.98,2.08,0x5983b8,0,22);
    for(let j=-2;j<=2;j++)paving(x,z+4.6*j,14.8,.27,y+5.16,0xfdf8df,whiteLight)
  }
  function cap(){
    for(let k=-1;k<=1;k++)capBay(k*22.3,6.35,k===0?16.5:17.35+k,k);
    fine(()=>{
      for(let q of [-1,1]){
        const z=-13+20*q;
        box(-6.77,z,.52,3.93,22.18,92.57,0x746963,bronze);
        facets(-7.04,z,3.95,22.21,70.22,39,3);
        box(-7.07,z+q*2.05,.18,.17,22.78,92.34,ivory,whiteLight)
      }
      capIce(.11+3*(22.16-.11)/4)
    })
  }
  function capPlaza(){
    fine(()=>{
      for(let q of [-1,1]){
        for(const v of [17.52,28.72])bed(-33.21,q*v,4.85,7.36,.044,7.88,true);
        for(const x of [-18,-6,7,20])pocket(x,q*49.17,1.93,7.04,round(x+30));
        for(let j=0;j<4;j++)paving(-34.1,q*(5.41+j),6.1,.23,.067,0x97806a);
        for(let i=0;i<3;i++)table(32.61,q*(18.11+6.1*i),.053,0x495444);
        lampPost(35.78,q*11.43,5.67)
      }
    })
  }
  return {suning,bay,intime,ingLane,cap,capPlaza}
})();
