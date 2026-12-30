// Three offset gables. Local +z follows the street south. The two
// southern galleries meet at a circular lobby above a public walkway.
function* fintechWings(){
  const glassWall=0x5a777e,frost=0x9ab8bd,iron=0x39444b,zinc=0x849599,
    goldLeaf=0xb98e5c,orange=0xe9692a,milk=0xf4eee3,warm=0xffe7b9;
  const ground=.126,upper=6.096,third=11.596,ceiling=17.012;
  const hub=5.22,crossing=44.65;
  // The ridge runs across the narrow side of each footprint. The two
  // doors on the inner street align even though the end pitches differ.
  const wings=[
    {key:'a8902',x:-38.42,w:28.74,n:-48.23,s:106.11,ridge:65.46,H:72.46,door:crossing,side:1,accent:0x368984},
    {key:'a8903',x:2.26,w:28.83,n:-124.41,s:5.85,ridge:-29.45,H:61.85,door:-37,side:0,accent:0xcc703d},
    {key:'a8904',x:43.49,w:31.64,n:-43.26,s:76.25,ridge:43.85,H:56.64,door:crossing,side:-1,accent:0x92604c}
  ];
  function support(x,w,z,Z,y,a,b){
    const cover=roofShape(x,(z+Z)*.5,w,abs(Z-z),y+.24,0);
    cover([x-w/2,a,z],[x-w/2,b,Z],[x+w/2,b,Z],[x+w/2,a,z])
  }
  function balustrade(x,z,w,d,y,color=goldLeaf,h=1.11){
    block(x,z,w,d,y,y+h-.083,0x728e96,235);
    box(x,z,w+.028,d+.028,y+h-.083,y+h,color,bronze)
  }
  function extents(b,y){
    const t=(y-.28)/(b.H-.28);
    return [b.n+(b.ridge-b.n)*t,b.s+(b.ridge-b.s)*t]
  }
  function elevation(b,z){
    return .28+(b.H-.28)*(z<b.ridge?(z-b.n)/(b.ridge-b.n):(b.s-z)/(b.s-b.ridge))
  }
  function pitch(b,z){
    const {x,w,ridge,H}=b,L=x-w/2-.14,R=x+w/2+.14;
    const along=(X,t,h=0)=>[X,.28+(H-.28)*t+h,z+(ridge-z)*t];
    const a=along(L,0),c=along(L,1),d=along(R,1),e=along(R,0);
    // The incline has its own orthogonal glazing bars. Avoid a second
    // vertical window grid projected across them at a different pitch.
    quad(a,c,d,e,0xabc5cd,bronze);
    quad(along(L,0,-.245),along(R,0,-.245),along(R,1,-.245),along(L,1,-.245),0x7c9da5,mirrorGlass);
    // A single filled contact would close off the entrance. Split only
    // the underside into bands. Floor and ray tests keep the exact plane.
    for(let y=.28;y<H;){
      const Y=min(H,y+(y<ceiling+2?.275:1.25));
      const v=h=>z+(ridge-z)*(h-.28)/(H-.28);
      support(x,w+.28,v(y),v(Y),y-.246,y,Y);
      y=Y
    }
    for(const X of [L,R])rod(along(X,0),along(X,1),.349,0xe2dcd0,bronze);
    fine(()=>{
      const rows=ceil(hypot(H,ridge-z)/3.12),cols=round(w/3.25);
      for(let j=1;j<rows;j++){
        const t=j/rows;
        rod(along(L,t,.09),along(R,t,.09),.063,0x697d85,bronze)
      }
      for(let j=1;j<cols;j++){
        const X=L+(R-L)*j/cols;
        rod(along(X,0,.101),along(X,1,.101),.061,0x718086,bronze);
        rod(along(X,0,-.33),along(X,ceiling/H,-.33),.081,0xc6c4b9,bronze)
      }
      for(const X of [L+.27,R-.27])rod(along(X,0,.191),along(X,1,.191),.079,0xcde9f5,light)
    })
  }
  function endWall(b,face){
    const {x,w,door,side,H,ridge}=b,X=x+face*w*.5,o=X+face*.218;
    const openings=[[side?9:-75.2,6.64,false],[door,8.32,side===face]];
    function panel(z,Z,y,h,H,tint,mat){
      if(Z-z<.001||min(h,H)<y)return;
      const R=X+.218,L=X-.218;
      quad([R,y,z],[R,h,z],[R,H,Z],[R,y,Z],tint,mat);
      quad([L,y,Z],[L,H,Z],[L,h,z],[L,y,z],tint,mat);
      quad([L,y,z],[L,h,z],[R,h,z],[R,y,z],iron);
      quad([R,y,Z],[R,H,Z],[L,H,Z],[L,y,Z],iron);
      if(y>.2)quad([L,y,z],[R,y,z],[R,y,Z],[L,y,Z],zinc);
      support(X,.436,z,Z,y,h,H)
    }
    function top(z,Z,base){
      const cuts=[z,...(z<ridge&&Z>ridge?[ridge]:[]),Z];
      for(let i=1;i<cuts.length;i++){
        const a=cuts[i-1],p=cuts[i];
        // Keep the low tips separate so their short first edge cannot
        // exclude an entire end wall from the damage atlas.
        const l=a+(a===b.n?3.4:0),r=p-(p===b.s?1.8:0);
        const slice=(z,Z)=>panel(z,Z,base,elevation(b,z)-.18,elevation(b,Z)-.18,glassWall,office);
        slice(a,l);slice(l,r);slice(r,p)
      }
    }
    let pos=b.n;
    for(const [z,span,link] of openings){
      const l=z-span/2,r=z+span/2,h=link?10.62:4.63;
      top(pos,l,0);top(l,r,h);
      if(link)panel(l,r,5.55,upper,upper,iron,bronze);
      for(let q of [-1,1]){
        const v=z+q*(span*.5+.135);
        box(X,v,.75,.27,.06,h+.31,zinc,bronze);
        box(o+face*.19,v,.064,.154,.61,h+.16,warm,whiteLight)
      }
      box(X,z,.79,span+.5,h,h+.31,iron,bronze);
      if(!link){
        const main=z===door;
        block(X+face*1.34,z,2.9,span+1.16,4.56,4.83,main?iron:zinc,bronze);
        box(X+face*1.49,z,2.77,span+.98,4.47,4.56,warm,light);
        if(main){
          box(o+face*.19,z,.47,span+6.57,4.84,9.51,0x36737d,mirrorGlass);
          for(let i=-4;i<=4;i++)box(o+face*.49,z+i*1.49,.17,.087,4.84,9.51,iron,bronze);
          for(const q of [-1,1])box(o+face*.22,z+q*(span/2+1.85),.49,3.17,.085,4.84,0x43666a,mirrorGlass)
        }
      }
      pos=r
    }
    top(pos,b.s,0);
    const levels=round(H/4.91),spacing=H/levels;
    for(let j=1;j<levels;j++){
      const y=j*spacing,[l,r]=extents(b,y+.42);
      let pos=l;
      for(const [v,d,link] of openings)if(y<(link?11.19:5.24)){
        const end=v-d/2-.22;
        if(end>pos)box(o+face*.15,(end+pos)/2,.46,end-pos,y,y+.29,zinc,bronze);
        pos=v+d/2+.22
      }
      if(r>pos)box(o+face*.15,(r+pos)/2,.46,r-pos,y,y+.29,zinc,bronze)
    }
    fine(()=>{
      const count=round((b.s-b.n)/1.35);
      // The solid service bays step down behind continuous glass fins.
      // Leave the triangulated corner bays and the entrance visible.
      for(let i=-5;i<=2;i++){
        const v=door+11.9+i*17.75;
        const h=min(elevation(b,v-1.85),elevation(b,v+1.85))-5.35;
        if(h<11.1)continue;
        for(let j=1;j<levels-1;j++){
          const y=spacing*j+.27;
          if(y+spacing>h)break;
          if(side===face&&y<10.9&&abs(v-door)<6.12)continue;
          const width=j%2===0?3.77:3.21;
          trim(o+face*.058,v,width,y,spacing-.29,0xd5bd98,bronze,half);
          trim(o+face*.061,v-1.46,.35,y,spacing-.3,0x8e7350,bronze,half);
          trim(o+face*.067,v+.96,.26,y,spacing-.3,0x947f6b,bronze,half)
        }
      }
      for(let i=1;i<count;i++){
        const v=b.n+i*(b.s-b.n)/count,Y=elevation(b,v)-.42;
        let y=.13;
        for(const [z,d,link] of openings){
          if(abs(v-z)<d/2+.51)y=link?11.12:4.96;
          if(z===door&&abs(v-z)<d/2+3.42&&!link)y=9.6
        }
        if(y+.26<Y)box(o+face*.145,v,.32,i%4?.129:.222,y,Y,i%4?iron:zinc,bronze)
      }
      for(let j=1;j<levels-1;j++){
        const y=spacing*(j+.11),[l,r]=extents(b,y+spacing*.84);
        for(let q of [1,-1]){
          const v=q>0?l+.16:r-.16,u=v+q*min(10,(r-l)*.27);
          rod([o+face*.175,y,v],[o+face*.175,y+spacing*.78,u],.107,zinc,bronze);
          rod([o+face*.175,y,u],[o+face*.175,y+spacing*.78,v],.086,zinc,bronze)
        }
        if(y>11.23){
          const [l,r]=extents(b,y+.19);
          trim(o+face*.398,(l+r)/2,r-l,y-.238,.088,0xa9d6ed,light,half)
        }
      }
    })
  }
  function shellGlass(b){
    pitch(b,b.n);pitch(b,b.s);
    rod([b.x-b.w/2-.34,b.H,b.ridge],[b.x+b.w/2+.34,b.H,b.ridge],.385,0xdcd7c7,bronze);
    for(const f of [-1,1])endWall(b,f);
    const [l,r]=extents(b,ceiling+.65);
    block(b.x,(l+r)/2,b.w-.36,r-l,ceiling-.28,ceiling,0xd7d3c8,235)
  }
  function flight(x,low,high,y,Y,reverse){
    const length=high-low,n=ceil((Y-y)/.185),dir=reverse?1:-1;
    stair(x,(high+low)*.5,3.44,n,y,(Y-y)/n,length/n,reverse?PI:0,0xb9b2a9);
    for(const k of [-1,1]){
      const X=x+k*1.73;
      const p=(t,h)=>[X,y+(Y-y)*t+h,(reverse?low:high)+length*t*dir];
      rod(p(0,1.08),p(1,1.08),.067,goldLeaf,bronze,5);
      rod(p(0,.15),p(1,.15),.076,zinc,bronze,4);
      for(let j=0;j<=12;j++){
        rod(p(j/12,.15),p(j/12,1.08),.053,iron,bronze);
        if(j<12){
          const a=p(j/12,-.06),b=p((j+1)/12,1.08);
          hit(X,(a[2]+b[2])/2,.123,length/12,a[1],b[1])
        }
      }
    }
  }
  function bench(x,z,y,color,face){
    block(x,z,3.07,.89,y,y+.44,color,235);
    block(x,z+face*.37,3.07,.19,y+.44,y+1.04,color,235);
    for(const q of [-1,1])box(x+q*1.45,z,.17,.86,y+.44,y+.7,goldLeaf,bronze);
    box(x,z-face*.12,2.68,.62,y+.44,y+.51,0xf0d9b8,235);
    box(x,z-face*.45,2.78,.05,y+.03,y+.14,iron)
  }
  function plant(x,z,y){
    drum(x,z,y,y+.81,.41,.581,0xd4b78d,235,9);
    drum(x,z,y+.78,y+.89,.6,.64,0x84654a,bronze,9);
    diskHit(x,z,.64,y,y+.89);
    rod([x,y+.87,z],[x,y+1.73,z],.074,0x775539);
    for(let i=0;i<5;i++){
      const a=i*twice/5,u=x+.42*cos(a),v=z+.42*sin(a),h=i%2?.18:0;
      drum(u,v,y+1.12+h,y+1.75+h,.058,.551,0x568054,235,6,1,false);
      drum(u,v,y+1.75+h,y+2.36+h,.551,.078,0x83a65d,235,6)
    }
  }
  function coffee(x,z,y,face){
    drum(x,z,y,y+.65,.13,.086,iron,bronze,7);
    drum(x,z,y+.65,y+.747,.78,.78,0xe0bd89,0,12);
    diskHit(x,z,.78,y,y+.747);
    for(let k of [-1,1]){
      const u=x+k*1.14;
      block(u,z,.57,.65,y,y+.48,face,seat);
      block(u+k*.25,z,.11,.65,y+.48,y+.89,iron,bronze);
      drum(x+k*.43,z+.07,y+.747,y+.909,.064,.082,milk,0,6)
    }
  }
  function worktable(x,z,y,accent){
    block(x,z,2.56,8.43,y+.73,y+.86,0xbf9367);
    for(const q of [-1,1]){
      for(let j=-1;j<=1;j++){
        const v=z+j*2.69;
        box(x+.81*q,v,1.04,.085,y,y+.73,iron,bronze);
        block(x+1.74*q,v,.61,.64,y,y+.46,accent,seat);
        box(x+q*1.98,v,.125,.68,y+.46,y+.89,accent,seat);
        box(x+.45*q,v,.19,.17,y+.86,y+1.19,iron,bronze);
        box(x+.45*q,v,.084,1.07,y+1.19,y+1.84,iron,bronze);
        trim(x+.5*q,v,.945,y+1.25,.51,0xb1d2eb,light,half)
      }
    }
  }
  function lounge(b,y,Y){
    const {x,door,accent,side}=b,v=door+11.5;
    // A lobby runs past a lit atrium on the same side of every stair.
    // Reception, work bays and cafe furniture stay out of the through aisles.
    for(const q of [-1,1]){
      const X=x+q*9.56;
      patch(X,v,5.36,7.61,y+.012,0xb88761,234);
      for(const j of [-1,1])bench(X,v+j*2.12,y,accent,j);
      block(X,v,1.97,.93,y,y+.39,0xd9c9a4);
      box(X,v,2.09,1.05,y+.39,y+.46,0x7c553e);
      plant(x+q*11.69,door-7.31,y);
      for(const k of [-1,1]){
        const u=x+q*6.61,z=v+k*5.31;
        block(u,z,.47,.47,y,Y-.31,milk);
        box(u,z,.58,.58,y,y+.46,goldLeaf,bronze);
        box(u,z,.77,.77,Y-.65,Y-.31,iron,bronze)
      }
      for(const z of [door-24.32,door-10.28]){
        const u=x+q*5.44;
        block(u,z,.5,.65,y,Y-.28,milk);
        box(u,z,.6,.71,y,y+.62,zinc,bronze)
      }
      if(!side&&y===upper){
        for(let i=-1;i<=1;i++)coffee(x+q*9.3,-90.6+i*4.38,y,accent)
      }else if(side<0){
        for(let i=-1;i<=1;i++)bench(X,-8.6+i*4.11,y,accent,i||1);
        coffee(X,-.48,y,0x536e69)
      }else worktable(X,side?-5.9:-90.6,y,accent)
    }
    const service=side?-.18:-87.5;
    const backdrop=service-4.87;
    block(x,backdrop,7.54,.38,y,Y-.27,0xc39e7c,234);
    for(let i=-9;i<=9;i++)box(x+.38*i,backdrop+.29,.146,.24,y,Y-.27,0x7d573f);
    box(x,backdrop+.442,5.33,.117,y+1.28,y+3.94,accent,235);
    for(let j=-1;j<=1;j++){
      const u=x+1.31*j,h=y+3.47-.41*abs(j),v=backdrop+.55;
      rod([u-.85,y+1.86,v],[u+.36,h,v],.073,warm,whiteLight);
      rod([u+.36,h,v],[u+.82,y+1.86,v],.073,warm,whiteLight)
    }
    block(x,service,6.73,1.45,y,y+1.02,accent);
    box(x,service,6.95,1.52,y+1.02,y+1.13,milk);
    box(x,service+.75,6.53,.07,y+.29,y+.39,warm,whiteLight);
    const style=!side&&y===upper;
    if(style){
      box(x,service-.22,2.12,.76,y+1.13,y+1.79,iron,bronze);
      for(let i=-3;i<=3;i++)drum(x+i*.32,service-.14,y+1.79,y+1.97,.071,.085,milk,0,6);
      for(let i=-2;i<=2;i++)coffee(x+4.51*i,-15.65,y,accent)
    }else for(const q of [-1,1])box(x+q*2.05,service,1.07,.17,y+1.13,y+1.72,iron,bronze);
    for(let j=-1;j<=1;j++){
      const u=x+2.24*j;
      rod([u,Y-1.86,service],[u,Y-.28,service],.022,iron);
      drum(u,service,Y-1.86,Y-1.57,.35,.14,warm,light,8)
    }
    if(side>0&&y===ground){
      // Four table models of the skyline behind the west counter.
      for(let j=0;j<4;j++){
        const u=x+(j%2?6.75:-6.75),z=76+12*(j>>1);
        block(u,z,6.47,4.21,y,y+.82,iron,bronze);
        box(u,z,6.5,4.24,y+.82,y+.95,milk);
        for(let k=0;k<10;k++){
          const a=u+k%5-2.1,v=z+(k<5?-1:1)*.91;
          box(a,v,.72,1.08,y+.95,y+1.32+.98*(.5+.5*cos(k*71+j*37)),k%2?accent:frost,mirrorGlass)
        }
      }
    }
    const [a,c]=extents(b,Y+1);
    if(a+12.8<service-10.8)for(const q of [-1,1])worktable(x+8.02*q,a+6.9,y,accent);
    for(let i=a+3.5;i<c-1.7;i+=7.42){
      for(const q of [-1,1]){
        const X=x+q*9.81;
        box(X,i,6.63,.33,Y-.54,Y-.27,milk);
        box(X,i,6.44,.19,Y-.58,Y-.54,warm,whiteLight)
      }
    }
  }
  function interior(b){
    const {x,w,door,accent}=b,low=door-23.6,high=door-11.6,v=door+11.5;
    const L=x-w/2+.188,R=x+w/2-.188;
    block(x,(b.n+b.s)*.5,w-.38,b.s-b.n,.017,ground,0xe4ddcf,paver);
    for(const z of [b.side?9:-75.2,door]){
      patch(x,z,w-.55,4.63,ground+.009,0xbbbcb3,paver);
      for(const k of [-1,1])patch(x,z+2.4*k,w-.56,.087,ground+.012,goldLeaf,bronze)
    }
    for(let i=0;i<2;i++){
      const y=i?third:upper,u=x+(i?2.25:-2.25),[a,c]=extents(b,y+.47);
      function slab(l,r,z,Z){
        block((l+r)/2,(z+Z)/2,r-l,Z-z,y-.315,y,0xe5dfd6,235);
        patch((l+r)/2,(z+Z)/2,r-l,Z-z,y+.004,0xe5dfd6,paver)
      }
      slab(L,R,a,low);slab(L,R,high,v-5);slab(L,R,v+5,c);
      slab(L,u-1.96,low,high);slab(u+1.96,R,low,high);
      slab(L,x-4.93,v-5,v+5);slab(x+4.93,R,v-5,v+5);
      for(const q of [-1,1]){
        balustrade(u+1.976*q,(low+high)/2,.113,high-low,y);
        balustrade(x+q*4.97,v,.165,10.21,y);
        balustrade(x,v+q*5.07,9.78,.145,y);
        box(x+q*4.92,v,.14,10.01,y-.317,y-.153,accent);
        box(x,v+q*4.985,9.84,.17,y-.317,y-.153,accent)
      }
      balustrade(u,i?low-.05:high+.05,3.93,.126,y);
      flight(u,low,high,i?upper:ground,y,!!i)
    }
    for(let i=0;i<4;i++){
      const u=x+1.98*cos(1.57*i),z=v+1.98*sin(1.57*i),h=6.1+i*2.34;
      rod([u,h,z],[u,ceiling-.25,z],.033,zinc);
      drum(u,z,h,h+.79,.88,.58,warm,light,12);
      drum(u,z,h+.79,h+1.13,.64,.063,goldLeaf,bronze,12)
    }
    lounge(b,ground,upper);lounge(b,upper,third);lounge(b,third,ceiling)
  }
  function hotelAnnex(){
    const x=44.68,z=104.52,w=17.3,d=40.17,h=6.14;
    block(x,z,w,d,.017,ground,0xe6dcc8,paver);
    for(const k of [-1,1]){
      frontDoor(x,z+d*k/2,w,h,0,5.31,glassWall,ground);
      frontDoor(x+w*k/2,z,d,h,half,4.65,glassWall,ground);
      block(x+(w*.5+1.43)*k,z,3.37,9.15,4.41,4.66,goldLeaf,bronze);
      box(x+(w*.5+1.42)*k,z,3.42,9.05,4.27,4.41,warm,light);
      for(const q of [-1,1]){
        for(const j of [4.39,10.21,16.12,19.85]){
          const u=x+(w*.5+.24)*k,v=z+q*j;
          block(u,v,.56,.54,.069,h,milk);
          box(u,v,.62,.59,.078,.67,copper,bronze)
        }
        const u=x+k*5.09;
        fine(()=>{
          coffee(u,z+q*5.63,ground,0x748b77);
          coffee(u,z+q*10.45,ground,0x748b77);
          bench(u,z+q*16.6,ground,0x985942,q)
        })
      }
    }
    block(x,z,w+1.8,d+1.76,h-.43,h,0xf5e7d7);
    block(x,z,w-2.94,d-3.02,h,h+1.07,zinc,bronze);
    for(let i=-4;i<=4;i++)box(x,z+i*3.76,w-2.73,.26,h+1.07,h+1.25,iron,bronze);
    fine(()=>{
      for(const k of [-1,1]){
        for(let j=-5;j<=5;j++){
          const u=x+k*4.6,v=z+3.4*j;
          rod([u,4.78,v],[u,h-.39,v],.023,iron);
          drum(u,v,4.24,4.78,.39,.31,warm,whiteLight,8);
          drum(u,v,4.78,4.97,.31,.064,goldLeaf,bronze,8)
        }
        for(const j of [-1,1]){
          const u=x+(w*.5+.16)*k;
          for(let i=0;i<19;i++)box(u,z+j*(3.22+i*.862),.18,.084,ground,h-.49,iron,bronze)
        }
      }
    })
  }
  // Rotated trapezoids keep the stairwell open. A disc under the walkway
  // would close the hole and a rectangle under each tread would extend
  // into its neighbours where the radius narrows.
  function plate(A,B,C,D,thick,paint,material){
    quad(A,B,C,D,paint,material);
    const bottom=[A,B,C,D].map(p=>[p[0],p[1]-thick,p[2]]);
    quad(bottom[3],bottom[2],bottom[1],bottom[0],milk);
    const x=min(A[0],B[0],C[0],D[0]),X=max(A[0],B[0],C[0],D[0]);
    const z=min(A[2],B[2],C[2],D[2]),Z=max(A[2],B[2],C[2],D[2]);
    roofShape((x+X)*.5,(z+Z)*.5,X-x,Z-z,A[1]-thick+.24,0)(A,B,C,D);
    return bottom
  }
  const radius=10.27;
  function polar(a,r,y){return pt(hub,crossing,r,y,a)}
  function spiral(){
    const n=35,da=1.5*PI/n,step=(upper-ground)/n;
    for(let i=0;i<n;i++){
      const a=PI+i*da,b=a+da,y=ground+i*step,Y=y+step;
      const A=polar(a,1.43,Y),B=polar(b,1.43,Y),C=polar(b,4.43,Y),D=polar(a,4.43,Y);
      const [L,M,N,R]=plate(A,B,C,D,.27,0xe1bb8a,paver);
      quad(L,A,D,R,orange);
      quad(M,B,C,N,milk);
      rod([A[0],Y+.01,A[2]],[D[0],Y+.01,D[2]],.028,0xfbe7c9,light);
      for(const r of [1.43,4.43]){
        const hi=polar(a,r,y+1.04),next=polar(b,r,Y+1.04);
        quad(polar(a,r,y-.19),hi,next,polar(b,r,Y-.19),orange,235);
        rod(hi,next,.072,0xe87938,bronze,5);
        rod(polar(a,r,y-.25),polar(b,r,Y-.25),.118,milk,0,5);
        const mid=polar((a+b)*.5,r*cos(da/2),0);
        hit(mid[0],mid[2],2*r*sin(da/2)+.018,.128,y-.21,Y+1.04,(a+b)*.5+half)
      }
    }
    drum(hub,crossing,ground,ground+.47,1.27,1.27,milk,0,18);
    diskHit(hub,crossing,1.27,ground,ground+.47);
    drum(hub,crossing,ground+.47,15.21,.38,.36,milk,0,12);
    diskHit(hub,crossing,.38,ground+.47,15.21);
    balustrade(hub-3.04,crossing-.035,3.18,.13,upper,milk);
    for(let i=0;i<8;i++){
      const a=half+i*PI/16,b=a+PI/16;
      plate(polar(a,1.43,upper),polar(b,1.43,upper),polar(b,4.72,upper),polar(a,4.72,upper),.314,milk,paver);
      const mid=polar((a+b)/2,1.43,0);
      block(mid[0],mid[2],.29,.135,upper,upper+1.09,orange,0,(a+b)/2+half)
    }
  }
  function skyway(b){
    const dir=-b.side,angle=dir<0?PI:0,edge=b.x+b.side*(b.w/2-.188);
    const depth=radius*sin(PI/8),end=hub+dir*radius*cos(PI/8),span=abs(edge-end);
    const x=(edge+end)/2;
    for(let j=-2;j<2;j++){
      const a=angle+j*PI/16,c=a+PI/16;
      for(const y of [upper,10.62]){
        const A=polar(a,radius,y),B=polar(c,radius,y);
        plate(A,B,[edge,y,B[2]],[edge,y,A[2]],y===upper?.437:.228,y===upper?0xe6e7e3:zinc,y===upper?paver:bronze)
      }
    }
    for(const k of [-1,1]){
      const z=crossing+k*(depth-.127);
      block(x,z,span,.23,upper-.42,upper+1.12,glassWall,mirrorGlass);
      block(x,z,span,.23,9.4,10.61,frost,mirrorGlass);
      for(const y of [upper-.401,upper+.98,9.37,10.53])box(x,z,span,.293,y,y+.127,iron,bronze);
      const n=round(span/2.48);
      for(let i=0;i<=n;i++){
        const u=end+(edge-end)*i/n;
        block(u,z,.144,.286,upper+1.12,9.4,iron,bronze);
        box(u,z,.165,.364,upper-.412,10.626,zinc,bronze)
      }
      box(x,crossing+k*1.29,span-.25,.144,10.333,10.4,warm,whiteLight)
    }
  }
  function lobby(){
    drum(hub,crossing,.013,ground,radius,radius,milk,paver,32);
    diskHit(hub,crossing,radius,.013,ground);
    ring(hub,crossing,ground+.013,6.14,6.42,goldLeaf,bronze,40);
    for(let i=0;i<32;i++){
      const a=i*PI/16,b=a+PI/16,t=(a+b)/2,r=radius*cos(PI/32);
      const X=hub+r*cos(t),Z=crossing+r*sin(t),chord=2*radius*sin(PI/32);
      const portal=abs(sin(t))<.37,door=abs(cos(t))<.37;
      const start=portal?10.62:door?4.69:ground;
      block(X,Z,chord+.006,.274,start,15.32,glassWall,mirrorGlass,t+half);
      for(const y of [4.72,9.49,14.21]){
        if(y>start)box(X,Z,chord+.109,.38,y,y+.168,iron,bronze,t+half)
      }
      const u=hub+radius*cos(a),v=crossing+radius*sin(a);
      box(u,v,.28,.38,abs(sin(a))<.37?10.62:abs(cos(a))<.37?4.69:ground,15.26,zinc,bronze,a+half);
      const A=polar(a,4.72,upper),B=polar(b,4.72,upper),C=polar(b,radius,upper),D=polar(a,radius,upper);
      const [L,M,N,R]=plate(A,B,C,D,.314,milk,paver);
      quad(R,D,C,N,iron);
      if(t<half||t>PI){
        quad(L,A,B,M,milk);
        const mid=polar(t,4.72*cos(PI/32),0),l=2*4.72*sin(PI/32);
        block(mid[0],mid[2],l+.021,.099,upper,upper+1.029,frost,mirrorGlass,t+half);
        box(mid[0],mid[2],l+.029,.133,upper+1.028,upper+1.114,goldLeaf,bronze,t+half)
      }
      if(i%4===2){
        const [u,,v]=polar(a,5.32,0);
        drum(u,v,ground,15.32,.162,.162,milk,0,7,1,false);
        diskHit(u,v,.162,ground,15.32)
      }
    }
    drum(hub,crossing,15.18,15.76,10.52,10.52,iron,bronze,32);
    diskHit(hub,crossing,10.52,15.18,15.76);
    drum(hub,crossing,15.76,16.25,6.86,6.2,frost,mirrorGlass,32);
    diskHit(hub,crossing,6.86,15.76,16.25);
    spiral();
    for(const b of wings)if(b.side)skyway(b);
    fine(()=>{
      for(let i=0;i<16;i++){
        const a=twice*i/16;
        rod(polar(a,.34,14.7),polar(a,10.22,14.7),.144,milk);
        for(const h of [upper-.34,14.42]){
          const [u,,v]=polar(a,6.05,0);
          drum(u,v,h-.112,h,.151,.178,warm,whiteLight,7)
        }
      }
      for(const q of [-1,1])for(const k of [-1,1]){
        const u=hub+q*5.58,v=crossing+k*6.88;
        bench(u,v,ground,0x45737d,k);
        bench(u,v,upper,0x45737d,k)
      }
    })
  }
  function pond(x,z,w,d){
    pad(x,z,w+1.15,d+1.15,0x64665f,paver,.086);
    pad(x,z,w,d,0x487576,water,.109);
    for(const k of [-1,1]){
      box(x+k*(w+.39)*.5,z,.39,d+.78,.083,.231,milk);
      box(x,z+k*(d+.39)*.5,w,.39,.083,.231,milk)
    }
  }
  function blooms(x,z,d){
    pad(x,z,2.63,d,0x6e9051,grass,.114);
    box(x,z,2.06,d-.59,.114,.444,0x537544,grass);
    fine(()=>{
      const n=ceil(d/1.23);
      for(let i=0;i<n;i++){
        const v=z-d/2+.56+i*(d-1.06)/n;
        for(const q of [-1,1]){
          const u=x+.5*q+.28*sin(11.71*i),y=.553+.111*cos(i*8.19+q);
          drum(u,v,.397,y,.21,.47,0x728e4a,grass,5,1,false);
          drum(u,v,y,y+.091,.38,.16,i%3?0xf7be40:0xfbe19a,0,6)
        }
      }
    })
  }
  function courts(){
    pad(-14,5,210,288,0xc5c1b8,paver,.066);
    pad(-99.4,5,6.96,263,0xb4afa2,paver,.077);
    pad(84.2,3,6.91,271,0xaaa89e,paver,.077);
    for(const u of [-18.19,21.7])pad(u,5,6.04,279,0xd7cfc3,paver,.077);
    for(const [v,d] of [[-75.2,5.4],[9,6.66],[crossing,8.12],[133,5.1]]){
      pad(-14,v,210,d,0xe0dbcd,paver,.09);
      for(const k of [-1,1])patch(-14,v+d*.5*k,210,.22,.096,0x918b7b,paver)
    }
    pad(5.22,24.65,6.12,20.96,0xdcd6c9,paver,.078);
    pad(44.68,135.8,6.4,21.89,0xdcd6c9,paver,.078);
    // The reflecting pools sit below the eaves. Crossings use the
    // continuous pale stone paths rather than walking along the kerb.
    pond(-43.91,-56.38,41.21,10.56);
    pond(-74.78,-25.3,19.09,53.47);
    pond(-74.78,25.72,19.09,19.23);
    pond(2.54,91.25,20.23,32.46);
    blooms(-87.69,-25.41,49.14);
    blooms(-87.69,25.74,17.46);
    blooms(-78.63,-54.64,4.07);
    blooms(-11.14,91.17,29.13);blooms(16.37,91.17,29.13);
    for(const [x,z,w,d] of [
      [-46.59,-101.44,20.33,33.46],[-104.8,-88.1,3.53,13.85],
      [-110.02,-16.65,8.01,36.6],[-110.02,26.53,8.01,20.05],[-110.02,91.52,8.01,55.4],
      [-76.11,86.83,26.69,28.67],[-43.4,119.1,33.36,15.11],[11.82,120.06,16.02,11.29],
      [46.25,-103.82,38.1,40.79],[45.41,-59.13,40.22,16.26],
      [70.45,-14.95,9.34,34.02],[70.45,28.38,9.34,21.06],[69.84,98.86,10.26,50.26],
      [-1.92,61.22,6.03,6.47],[12.36,61.22,6.03,6.47],
      [-58.43,-20.13,4.23,43.76],[-58.43,25.33,4.23,19.6],[-58.43,79.29,4.23,46.12],
      [-10.6,24.12,7.22,15.44],[12.55,24.12,5.92,15.44]
    ])pad(x,z,w,d,0x799a53,grass,.114);
    ring(-73.05,-119,.084,0,18.41,0xede5d1,paver,36);
    ring(-73.05,-119,.114,0,14.46,0x739854,grass,36);
    for(const [x,z,X,Z,n,h] of [
      [-110,-34,-110,1,4,6.08],[-110,17,-110,36,2,6.71],[-110,66,-110,116,5,7.81],
      [-57,-88,-38,-88,3,6.48],[-86,86,-64,86,3,6.39],[-57.1,121,-29,121,3,7.31],
      [30,-106,63,-106,5,7.14],[26,-58,63,-58,5,7.29],
      [70,-31,70,2,4,6.49],[70,19,70,38,2,6.29],[70,78,70,121,6,6.77],
      [-58.43,-40,-58.43,1,4,6.46],[-58.43,16,-58.43,34,2,5.81],[-58.43,57,-58.43,101,5,6.14],
      [-10.6,17,-10.6,31,2,5.93],[12.55,17,12.55,31,2,6.36]
    ])lineTrees(x,z,X,Z,n,h);
    for(const x of [-1.92,12.36])tree(x,61.22,6.68);
    pad(5.22,63.22,6.04,12.85,0xe0dbcd,paver,.083);
    for(let i=0;i<8;i++){
      const a=i*PI/4;
      tree(-73.05+10.44*cos(a),-119+10.44*sin(a),6.71+1.18*cos(4*a))
    }
    for(const u of [-95.11,78.83])for(const v of [-104,-53,-1,38.67,76.58,120.62])lampPost(u,v,5.18);
    for(const u of [-22.17,25.57])for(const v of [-64.14,-12.7,24.71,72.68,113])lampPost(u,v,5.31);
    fine(()=>{
      for(const [x,z,k] of [[-73,68,1],[-77,68,1],[-1.92,66,-1],[12.36,66,-1],[4.9,114,1],[70,16.18,1],[70,-37.96,-1]]){
        bench(x,z,.066,0x905c47,k)
      }
      for(const x of [-107.14,-66.1]){
        for(const z of [crossing-5.62,crossing+5.62]){
          for(let i=-2;i<=2;i++){
            const u=x+i*1.81;
            if(abs(u+68)<1.2)continue;
            drum(u,z,.066,.61,.112,.096,zinc,bronze,7);
            drum(u,z,.615,.72,.094,.091,warm,whiteLight,7);
            diskHit(u,z,.112,.066,.72)
          }
        }
      }
    })
  }
  courts();yield;
  segment('a8901',lobby);yield;
  for(const b of wings){
    segment(b.key,()=>{
      shellGlass(b);
      fine(()=>interior(b));
      if(b.side<0)hotelAnnex()
    });
    yield
  }
}
