// The spine only bounds lookups. Exact widths and elevations below come
// from the existing carriageways, including the skewed Shuanghuang bend.
// No new traffic link, permanent row cache or independently drawn road.
const SouthAvenues=(()=>{
  const west=[
    -7359,-2549,-7223,-2523,-6849,-2474,-5812,-2691,-5710,-2704,-5336,-2732,-5081,-2764,-4979,-2769,
    -4282,-2768,-3772,-2780,-3364,-2816,-3109,-2885,-3041,-2877,-2820,-2808,-2531,-2795,648,-2769,
    903,-2773,954,-2783,1481,-2943,2382,-3240,3096,-3436,4133,-3795,4422,-3852,5935,-4089,
    7465,-4527,7550,-4560,7873,-4718,9624,-5591,10695,-6134,10831,-6214,11018,-6358,11120,-6448,
    11171,-6505,11358,-6756,11443,-6844,11545,-6912,11885,-7082,12123,-7241,15370,-9837,15676,-10078,
    15778,-10148,15880,-10197,16016,-10242,17733,-10625
  ];
  const south=z=>z>=16056&&z<24120;
  function axis(z,jiannan){
    if(!jiannan)return z<16056?tianfuX(z):z<23000?-305.4:z<23200?-306-.05*(z-23000):
      z<23550?-316-.155*(z-23200):-370-.208*(z-23550);
    let lo=0,hi=west.length-2;
    while(hi>lo+2){
      const m=((lo+hi)>>2)*2;
      if(z<west[m])hi=m;else lo=m
    }
    return mix(west[lo+1],west[hi+1],clamp((z-west[lo])/(west[hi]-west[lo])))
  }
  const western=(name,z)=>name==='剑南大道'||name==='剑南大道辅道'||name==='剑南大道南段'||
    z>13990&&(name==='双黄路'||name==='剑南大道中段');
  function slice(z,jiannan){
    const x=axis(z,jiannan),lanes=[null,null,null,null];
    let prev;
    for(let k=-1;k<=1;k++){
      const q=fine.get(cell(x+39*k,z));
      if(!q||q===prev)continue;
      prev=q;
      for(const s of q.ways){
        const r=s.r;
        if(s.k>4||!r.oneway||r.link||r.traced||abs(s.si)<.555||
           z<min(s.a[1],s.b[1])||z>=max(s.a[1],s.b[1]))continue;
        if(jiannan?!western(r.name,z):!boulevard(r.name)&&r.name!=='天府大道辅道')continue;
        const t=(z-s.a[1])/s.si,c=s.a[0]+s.co*t;
        const sign=s.si>0?-1:1,service=s.k>2,i=sign<0?(service?0:1):(service?3:2);
        const err=abs(c-x-sign*(service?30:10));
        if(err>32||err>=(lanes[i]?.err??Infinity))continue;
        const slope=abs(s.si),w=widthAt(s,t)/slope,curb=(s.walkWidth??(s.k<2?.92:1.92))/slope;
        lanes[i]={l:c-w,r:c+w,h:s.y+s.dy*t/s.len,err,curb,s}
      }
    }
    return lanes
  }
  function free(q,x,z,dx,w,paint,jiannan,verge){
    if(!q||water(x,z)||!CDTerrain.plain(x,z)||occupied(x,z,w+4,true))return false;
    const clear=s=>{
      const hi=max(s.y,s.y+s.dy),lo=min(s.y,s.y+s.dy);
      if(hi< -4.2||lo>2.1)return true;
      const main=!s.r.link&&s.r.oneway&&abs(s.si)>.555&&
        (jiannan?western(s.r.name,z):boulevard(s.r.name)||s.r.name==='天府大道辅道');
      if(main&&paint)return true;
      const pad=main?verge?(s.walkWidth??(s.k<2?.92:1.92))+.041:.033:2.313;
      const t=along(s,x,z),run=abs(dx*s.co+4*s.si)+abs(s.co)*w+pad;
      if(t< -run||t>s.len+run)return true;
      const acrossStrip=abs(dx*s.si-4*s.co)+abs(s.si)*w+pad;
      return abs(across(s,x,z))>acrossStrip+(s.taper?max(...s.taper):s.half)
    };
    if(!q.ways.every(clear)||!q.water.every(clear))return false;
    if(verge){
      const r=w+1.367;
      for(const k of [-1,0,1]){
        const u=x+k*dx,v=z+k*4;
        if(places().reserve(u,v,r)||lotHit(q,u,0,v,r,2.72,.39,true)||
           typeof MetroMap!=='undefined'&&MetroMap.reserved?.(u,v,r,true))return false
      }
    }
    return true
  }
  function divider(t,a,m,b,i,z,jiannan,visit){
    const u=a[i],v=a[i+1],p=m[i],q=m[i+1],U=b[i],V=b[i+1];
    if(!u||!v||!p||!q||!U||!V||
       max(abs(u.h),abs(v.h),abs(p.h),abs(q.h),abs(U.h),abs(V.h))>.043)return;
    const x=(u.r+v.l+U.r+V.l)*.25,dx=(U.r+V.l)*.5-x;
    if(floor(x/tileSpan)!==t.i||abs(dx)>5.7||abs(x-(p.r+q.l)*.5)>.24)return;
    const l=v.l-u.r,r=V.l-U.r,d=q.l-p.r;
    if(max(l,r,d)>17.8||abs(l-r)>1.72||abs(l+r-2*d)>.77)return;
    const line=i===1&&max(l,r,d)<1.435&&min(l,r,d)>-4.1;
    const pad=.39/min(abs(p.s.si),abs(q.s.si));
    if(!line&&min(l,r,d)<2*pad+.659)return;
    const w=line?.17:max(l,r,d)*.5-pad;
    if(!free(fine.get(cell(x,z)),x,z,dx,w,line,jiannan,false))return;
    visit({x,z,dx,i,a:line?.17:l/2-pad,b:line?.17:r/2-pad,line,jiannan})
  }
  function verge(t,a,m,b,side,z,jiannan,visit){
    const i=side<0?0:3,k=m[i]?i:side<0?1:2,p=m[k],u=a[k],v=b[k];
    if(!u||!p||!v||max(abs(u.h),abs(p.h),abs(v.h))>.02)return;
    // Skip a bay where a slip road begins or the through lane widens.
    if(k!==i&&(a[i]||b[i]))return;
    const width=jiannan?.952:1.203;
    const offset=s=>(side<0?s.l:s.r)+side*(s.curb+(width+.159)/abs(s.s.si));
    const A=offset(u),B=offset(v),x=(A+B)*.5,dx=B-x;
    if(floor(x/tileSpan)!==t.i||abs(dx)>5.7||abs(x-offset(p))>.091)return;
    const l=width/abs(u.s.si),r=width/abs(v.s.si);
    if(!free(fine.get(cell(x,z)),x,z,dx,max(l,r),false,jiannan,true))return;
    visit({x,z,dx,i:side<0?3:4,a:l,b:r,side,jiannan})
  }
  function survey(t,visit){
    if(t.z< -7590||t.z>24350)return;
    const jiannan=t.x< -1800;
    if(jiannan?t.z>17974:t.z<15830)return;
    const start=t.j*tileSpan,finish=start+tileSpan;
    const first=axis(start,jiannan),last=axis(finish,jiannan);
    if(t.x+tileSpan/2<min(first,last)-93||t.x-tileSpan/2>max(first,last)+93)return;
    let a=slice(start,jiannan);
    for(let z=start+4;z<finish;z+=8){
      const b=slice(z+4,jiannan);
      if(jiannan?z>=-7360&&z<17744:south(z)){
        const mid=slice(z,jiannan);
        for(let i=0;i<=2;i++)divider(t,a,mid,b,i,z,jiannan,visit);
        verge(t,a,mid,b,-1,z,jiannan,visit);
        verge(t,a,mid,b,1,z,jiannan,visit)
      }
      a=b
    }
  }
  function pavementBand(g,r,near){
    const {x,z,dx,a,b,side,jiannan}=r;
    const p=(k,v)=>[x+k*dx+(k<0?a:b)*side*v,.029,z+k*4];
    // Four disjoint faces meet on a shared edge. Tactile paving is a
    // material change at grade, including at the boundary of two tiles.
    const col=jiannan?(z>12400?0xb1ae96:0xa8b1ac):0xb7bcb3;
    if(near){
      const at=[-1,-.62,-.39,.83,1],tint=[col,0xdec581,col,0x788379];
      for(let i=0;i<4;i++)g.quad(p(-1,at[i]),p(1,at[i]),p(1,at[i+1]),p(-1,at[i+1]),tint[i])
    }else g.quad(p(-1,-1),p(1,-1),p(1,1),p(-1,1),col);
    // Preserve the first row growing 4–5 m behind the kerb. A second
    // looser row only fits on full-width lawns, outside the walking strip.
    if(abs(floor(z/8)+r.i)%4!==1)return;
    const u=x+side*9.98*hypot(1,dx*.25),q=fine.get(cell(u,z));
    if(!q||q.ways.some(s=>nearCurve(s,u,z,7.44))||lotHit(q,u,0,z,4.45,3,.39,true))return;
    tianfuTree(g,{x:u,z,i:r.i},near)
  }
  function street(g,t,level){
    if(level<2)return;
    const close=level===3;
    survey(t,r=>{
      if(r.side)pavementBand(g,r,close);
      else tianfuIsland(g,r,close)
    })
  }
  // Jiannan's twin arched arms reuse the original shaft positions, lamp
  // IDs, electrical state and collision. Only the head geometry changes.
  function lamp(g,s,pos,arm,h,a){
    const [x,y,z]=pos;
    if(z< -7361||z>=17747||x> -2260||s.k>2||s.r.link||!s.r.oneway||
       !western(s.r.name,z)||abs(s.si)<.55)return false;
    const first=g.index.length,tone=z>12100?0x586358:0x67757b;
    box(g,x,y,z,.166,h,.166,a,tone);
    box(g,x,y,z,.277,.76,.277,a,0x44535b);
    box(g,x,y+.761,z,.292,.155,.292,a,0xc6ab76);
    const p=(v,d,u=0)=>[x+s.si*v+s.co*u,y+h+d,z-s.co*v+s.si*u];
    for(const j of [-1,1]){
      const span=j>0?2.86:-1.47;
      g.quad(p(0,-1.49),p(span*.44,-.236),p(span*.44,-.067),p(0,-1.17),tone);
      g.quad(p(span*.44,-.236),p(span,-.177),p(span,-.044),p(span*.44,-.067),0xafbdbd);
      g.quad(p(span*.641,-.196,-.153),p(span,-.196,-.153),p(span,-.196,.153),p(span*.641,-.196,.153),0xffe5b7,-3)
    }
    const over=CityProps.body(arm[0],y+h-.19,arm[2],.449,.49,4.35,tone,-a);
    CityProps.tag(g,first,'lamp',x,y,z,.18,h,tone,over).head=p(2.263,-.219);
    return true
  }
  // The four greenway records already describe both helixes and the
  // S-shaped trunk. Keep every point and road slot. The cross-link and
  // its two landings use exactly the same height in the walking graph.
  const levels=[
    [0,3.209,4.141,5.443,6.337,6.9,7.09,7.09,7.09,6.366,5.777,5.592,
      4.75,4.155,3.627,3.069,2.191,1.396,.72,0],
    [7.09,6.043,5.777,5.604,5.252,4.895,4.54,4.241,3.925,3.564,3.205,
      2.824,2.542,2.156,1.817,1.485,1.137,.796,.429,0],
    [5.777,5.777],
    [7.09,5.769,5.149,4.536,3.877,3.291,2.785,2.411,1.887,1.362,.94,.371,0]
  ];
  function bridge(r){
    const h=levels[r.id-63114];
    if(r.kind!=='pedestrian'||r.pts.length!==h.length||r.name!=='绿道')return r;
    const pts=r.pts.map((p,i)=>{const q=p.slice();q[2]=h[i];return q});
    return {...r,pts,ruyi:true,legacyName:r.name,name:'如意桥'}
  }
  function ribs(g,s,side,u,e,l,h,lod){
    const v=s.half*side,n=ceil((e-u)/.412),tint=0xe4e6e1;
    const level=(a,y)=>y+1.56+.326*sin((s.off+a)*.151+side*.95)+.148*cos((s.off+a)*.465);
    const Y=level(u,l),Z=level(e,h);
    const edge=v+side*.182;
    panel(g,s,u,e,edge,l-.49,l+.19,h-.49,h+.19,0xe4ded0);
    bar(g,s,u,e,v,edge,l+.19,h+.19,0xf5eee2);
    // Set the dark grip proud of the white fins. A flush stripe competes
    // with every inner panel when looking down the long red deck.
    const grip=v-side*.064;
    panel(g,s,u,e,grip,l+.96,l+1.034,h+.96,h+1.034,0x575e63);
    bar(g,s,u,e,grip,v,l+1.034,h+1.034,0x72797c);
    if(lod<3){panel(g,s,u,e,edge,l+.19,Y,h+.19,Z,tint);return}
    panel(g,s,u,e,v+side*.212,l-.431,l-.276,h-.431,h-.276,0xffb29b,-3);
    for(let j=0;j<n;j++){
      const a=mix(u,e,(j+.16)/n),b=mix(u,e,(j+.83)/n);
      const lo=mix(l,h,(j+.16)/n),hi=mix(l,h,(j+.83)/n);
      const A=level(a,lo),B=level(b,hi),lip=v+side*.28;
      panel(g,s,a,b,lip,lo-.258,A,hi-.258,B,tint);
      panel(g,s,a,b,v,lo+.17,A,hi+.17,B,tint);
      bar(g,s,a,b,v,lip,A,B,tint);
      g.quad(strip(s,a,v,lo+.178),strip(s,a,v,A),strip(s,a,lip,A),strip(s,a,lip,lo+.178),0xb4bdc0)
    }
  }
  return {axis,south,survey,street,lamp,bridge,ribs}
})();
