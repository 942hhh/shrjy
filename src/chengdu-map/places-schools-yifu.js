// West of the pool. Face the long side of the hall by looking towards
// negative X. The portico, square and access decks all use school metres.
const yifu=(()=>{
  const stone=0xb5b4ae,porcelain=0xe5e3db,slate=0x53595e,wood=0x985b3b,trimWood=0xb27b53;
  const deck=4.10,gallery=6.44;
  function wall(l,r,n,s,y,Y,c,m=0){
    block((l+r)/2,(n+s)/2,r-l,s-n,y,Y,c,m)
  }
  function cover(...args){
    wall(...args);
    model.hit.at(-1).planView=true
  }
  function finish(l,r,n,s,y,Y,c,m=0){
    box((l+r)/2,(n+s)/2,r-l,s-n,y,Y,c,m)
  }
  function rail(x,z,X,Z,y){
    const u=(x+X)/2,v=(z+Z)/2,w=hypot(X-x,Z-z),a=atan2(Z-z,X-x);
    block(u,v,w,.153,y-.061,y+.94,porcelain,0,a);
    box(u,v,w+.017,.19,y+.94,y+1.016,stone,0,a);
    fine(()=>{
      rod([x,y+1.19,z],[X,y+1.19,Z],.041,silver,bronze,5);
      const n=ceil(w/1.87);
      for(let j=0;j<=n;j++){
        const U=x+(X-x)*j/n,V=z+(Z-z)*j/n;
        rod([U,y+1.01,V],[U,y+1.18,V],.025,iron)
      }
    })
  }

  // A separate tablet and frame keep the original prop address. The
  // auditorium has its own entrance wall behind the removable stonework.
  function entrance(){
    const z=75.37,done=fixture(0xb2afa3,'pillar');
    for(const side of [-1,1])for(const offset of [3.16,8.78]){
      const Z=z+side*offset;
      block(-12.52,Z,.74,.78,.04,4.17,0x858684,paver);
      box(-12.52,Z,.81,.85,.33,.88,0xe0dfd6);
      box(-12.52,Z,.82,.86,.9,.961,slate);
      box(-12.52,Z,.82,.86,3.68,3.92,0x53585d);
      for(const b of [-1,1])box(-12.133,Z+b*.33,.041,.074,.98,3.677,0xc4c3bd)
    }
    block(-11.86,z,1.924,21.88,3.852,4.24,stone);
    block(-11.09,z,.335,21.99,4.24,5.06,porcelain);
    box(-11.031,z,.471,22.08,5.06,5.21,0xa19f94);
    for(let i=-3;i<=3;i++)box(-10.87,z+i*3.16,.16,.136,4.141,5.044,0xc9c6b9);
    block(-12.24,z,.38,16.88,4.21,7.82,0x96938b);
    for(let i=0;i<4;i++)box(-11.997,z,.137,16.42,5.04+i*.59,5.614+i*.59,0xe8e6db);
    sign('逸　夫　藝　術　樓',-11.885,6.29,z,12.31,1.32,0x584125,-half);
    sign('逸　夫　藝　術　樓',-11.844,6.36,z+.047,12.31,1.32,0xffd471,-half);
    for(let i=-3;i<=3;i++)box(-11.876,z+i*2.52,.49,.239,7.41,7.871,slate);
    for(let j=-3;j<=3;j++)drum(-11.43,z+j*2.73,3.786,3.848,.092,.104,0xfff7dc,whiteLight,8);
    done()
  }
  function pool(){
    const x=1.66,z=76.34,border=0x2a373b;
    patch(3,74.11,34.16,15.98,.084,0xbebdb4,paver);
    patch(.66,71.31,23.74,.246,.093,0x757570);
    patch(12.47,74.14,.269,15.78,.096,0x777773);
    for(let i=-11;i<=11;i++)patch(.66+i,71.31,.121,.121,.099,0xbdbbb2,0,.785);
    block(x,z,14.52,6.91,.091,.214,border);
    patch(x,z,14.28,6.69,.226,0x244439,water);
    for(const k of [-1,1]){
      block(x,z+k*3.39,14.51,.141,.214,.33,border);
      block(x+k*7.19,z,.14,6.64,.214,.33,border);
      box(x,z+k*3.71,14.51,.512,.081,.103,0x393e3b);
      patch(x,z+k*3.69,14.26,.338,.111,0xc5c2b4);
      fine(()=>{
        for(let i=0;i<94;i++){
          const X=x+(i-46.5)*.151;
          for(const r of [-1,1]){
            const Z=z+k*3.69+r*.072+.027*sin(i*4+r);
            drum(X+.036*cos(i*k+r),Z,.11,.143+.019*cos(i),.09,.057,
              [0xd7d3bf,0xfaf7ec,0xc8c7be,0xe8e5d3][(i*5+k+r+4)%4],0,5,.84)
          }
        }
      })
    }
    // A broken granite mass with stepped ledges, pale mineral streaks and
    // a red seal. The figure sits behind a curved stone desk, brush in hand.
    const done=fixture(0x44474a,'pillar');
    block(x,z,2.89,3.76,.14,.831,0x4b5051,paver);
    block(x,z,4.16,4.72,.23,.517,0x525559);
    function crag(cx,cz,r,d,h,H,shade,phase){
      const edge=(i,y,scale)=>{
        const a=twice*i/9+phase,t=scale*(1+.106*sin(a*3.14));
        return [cx+r*cos(a)*t,y+.103*sin(a*3.81),cz+d*sin(a)*t]
      };
      for(let i=0;i<9;i++){
        const a=edge(i,h,1.01),b=edge(i,H,.918),c=edge(i+1,H,.918),d=edge(i+1,h,1.01);
        quad(a,b,c,d,i%3?shade:shade+0x080707);
        quad(b,[cx,H+.034,cz],c,null,shade+0x131412);
        if(i%3===1)rod(a,b,.018,0x90928b)
      }
    }
    crag(x,z,2.28,2.58,.441,1.39,0x4f5153,.16);
    crag(x-.031,z,2.18,2.33,1.21,1.93,0x42484a,.32);
    crag(x-.12,z,1.94,2.17,1.78,2.48,0x45494b,.052);
    crag(x-.16,z,1.62,1.78,2.25,2.84,0x383f40,.31);
    hit(x,z,4.22,4.75,.42,1.38);
    hit(x-.08,z,3.65,4.17,1.38,2.36);
    hit(x-.16,z,2.81,3.42,2.36,2.82);
    box(x+2.193,z-.83,.097,.463,.71,1.196,0x8f3027);
    for(let j=-1;j<=1;j++)box(x+2.252,z-.83+j*.11,.012,.038,.77,1.14,0xb86049);
    const patina=0x35403d,fold=0x273331,cap=0x27302e;
    drum(x-.34,z,2.71,3.94,.862,.514,patina,bronze,9,1.18);
    drum(x-.19,z,3.9,4.41,.248,.303,patina,bronze,8);
    drum(x+.092,z,3.53,4.14,.071,.176,fold,bronze,6);
    box(x-.21,z,.69,.657,4.39,4.523,cap,bronze);
    box(x-.284,z,.366,.476,4.51,4.82,cap,bronze);
    for(const b of [-1,1]){
      rod([x-.31,3.82,z+b*.415],[x+.061,3.46,z+b*.867],.243,patina,bronze,6);
      rod([x+.061,3.46,z+b*.867],[x+.637,3.424,z+b*.56],.183,patina,bronze,6);
      box(x+.72,z+b*.935,.27,.189,2.659,3.283,0x343f3d,bronze);
      rod([x+.689,3.09,z+b*.94],[x+.689,3.23,z+b*1.28],.103,patina,bronze)
    }
    box(x+.722,z,.676,2.37,3.21,3.365,0x4c5351,bronze);
    box(x+.764,z,.451,1.184,3.365,3.408,0x838375,bronze);
    rod([x+.769,3.431,z-.56],[x+.53,4.071,z-.56],.037,0x7e7054,bronze,6);
    hit(x+.66,z,.92,2.29,2.77,3.39);
    diskHit(x-.23,z,.87,2.75,3.92);
    diskHit(x-.19,z,.303,3.92,4.82);
    done()
  }
  function column(x,z,base,H){
    block(x,z,.593,.617,base,H,0x818483,paver);
    box(x,z,.644,.658,base,base+.693,0xe3e1d9);
    box(x,z,.661,.674,base+.66,base+.719,slate);
    box(x,z,.651,.676,H-.242,H,porcelain);
    fine(()=>{
      for(const i of [-1,1])box(x+.304*i,z,.04,.516,base+.761,H-.265,0x9e9f9a)
    })
  }
  // Leave the central cross-aisle clear from the terrace to the steps
  // of the retained rear rooms. The rising flight is open underneath.
  function undercroft(){
    wall(-29.11,-11.54,65.53,86.37,.036,.30,0xc7c6bc,paver);
    wall(-11.54,-11.09,65.53,86.37,.036,.231,0xaaa99f,paver);
    wall(-11.09,-10.64,65.53,86.37,.036,.159,0xc8c7c0,paver);
    for(const x of [-17.66,-22.64,-27.61]){
      for(const z of [68.21,72.21,78.53,84.15])column(x===-27.61&&z===68.21?x-.27:x,z,.298,3.89);
      finish(x-.184,x+.184,67.31,85.27,3.625,3.887,slate)
    }
    for(const z of [68.21,72.21,78.53,84.15])finish(-28.9,-12.29,z-.13,z+.13,3.711,3.896,0x767e80);
    for(const k of [-1,1]){
      const Z=75.37+3.87*k;
      wall(-28.85,-28.47,Z-2.32,Z+2.32,.30,2.787,0x71858c,mirrorGlass);
      wall(-28.88,-28.456,Z-2.38,Z+2.38,2.787,3.904,porcelain);
      finish(-28.935,-28.424,Z-2.32,Z+2.32,.3,1.051,0xa9b5b4);
      for(let j=-2;j<=2;j++)box(-28.67,Z+j*1.143,.47,.085,1.04,2.802,slate);
      const D=75.37+k*1.52;
      block(-28.62,D,.51,.27,.30,3.86,0x9c4739);
      box(-28.331,D,.094,.309,2.41,2.525,0xd8eaff,whiteLight)
    }
    wall(-28.85,-28.47,73.81,76.93,2.835,3.903,slate);
    // Four tables between the columns. Solid tops and a raised, narrow
    // net keep the camera and projectiles out of a transparent blocker.
    for(const x of [-15.16,-20.16])for(const z of [70.19,81.66]){
      block(x,z,2.74,1.525,.994,1.06,0x234b79);
      block(x,z,.034,1.77,1.06,1.211,0x233240);
      fine(()=>{
        patch(x,z,2.71,.025,1.067,0xe0e7df);
        for(const side of [-1,1]){
          patch(x,z+.733*side,2.69,.032,1.069,ivory);
          patch(x+1.33*side,z,.029,1.472,1.069,ivory)
        }
        box(x,z,.046,1.79,1.205,1.232,ivory)
      });
      for(const side of [-1,1]){
        block(x+side*.89,z,.124,1.26,.3,.37,0xab3f2b);
        for(const v of [z-.52,z+.52]){
          const a=[x+side*.89,.35,v],b=[x+side*.62,.76,v],c=[x-side*.58,.994,v];
          rod(a,b,.063,0xb44029);rod(b,c,.054,0xc2482c);
          hit(x+side*.76,v,.37,.09,.33,.766);
          hit(x,v,1.26,.09,.755,1.02)
        }
      }
    }
    // Stone floor accents and lines of recessed downlights recede from
    // the portico. Small panels stay in the near pass.
    for(const z of [73.38,77.36])patch(-20.34,z,17.39,.126,.312,0x8b928d);
    for(const x of [-13.76,-16.4,-18.92,-21.41,-23.9,-26.36]){
      for(const z of [69.12,71.37,73.61,75.37,77.13,79.36,81.63,83.74]){
        drum(x,z,3.79,3.833,.084,.102,0xf8f9ec,whiteLight,7)
      }
      fine(()=>box(x-.526,76.4,.049,18.2,3.81,3.858,slate))
    }
    fine(()=>{
      for(let i=0;i<=16;i++)box(-20.32,67.626+i*1.007,16.72,.042,3.814,3.856,slate)
    });
    // South colonnade extends past the stair facade and turns into the
    // sheltered red gallery. Keep the street door to the west unobstructed.
    cover(-34.06,-12.19,85.53,88.77,3.728,deck,stone);
    for(const x of [-32.87,-26.65,-19.93,-12.55])column(x,88.39,.062,3.738);
    rail(-33.97,88.63,-12.22,88.63,deck);
    rail(-33.97,86.3,-33.97,88.63,deck);
    rail(-12.33,85.56,-12.33,88.63,deck);
    rail(-33.97,86.3,-29.11,86.3,deck);
    wall(-14.06,-11.1,88.77,89.73,3.48,3.74,stone);
    cover(-14.06,11.03,89.73,92.97,3.37,3.67,0x6a3d30);
    for(const z of [89.89,92.78]){
      for(let j=0;j<=5;j++){
        const x=-13.78+j*4.883;
        drum(x,z,.09,.396,.278,.249,0x847568,paver,8);
        drum(x,z,.36,3.43,.184,.171,0x9e3d2c,0,8);
        diskHit(x,z,.199,.04,3.39);
        box(x,z,.54,.487,3.163,3.412,0x754336)
      }
    }
    tileRoof(-1.52,91.35,3.836,26.58,4.68,.933,22.48)
  }
  function flight(){
    // The first and last two treads have full-width landings, with no
    // ceiling across the ascent. Keep the pavement to the north open.
    const first=-26.01,rise=.18,run=.43,last=first+run*22;
    wall(-29.1,first,64.89,67.22,.04,.14,stone,paver);
    wall(last,-12.31,64.89,67.22,3.831,deck,stone,paver);
    wall(-33.08,-12.31,62.41,64.89,3.831,deck,stone,paver);
    rail(-29.9,62.5,-12.39,62.5,deck);
    rail(-12.39,62.48,-12.39,67.23,deck);
    rail(-33,62.49,-33,64.78,deck);
    rail(-33,64.78,last,64.78,deck);
    for(let i=0;i<22;i++){
      const x=first+i*run,y=.14+(i+1)*rise;
      wall(x,x+run,64.89,67.22,y-.258,y,i%2?0xc8c4b9:0xc1bcaf,paver);
      fine(()=>finish(x,x+.041,65.02,67.09,y,y+.009,porcelain));
      for(const z of [65.002,67.11])hit(x+run*.5,z,run,.104,y-.243,y+1.06)
    }
    for(const z of [65.002,67.11]){
      quad([first,.05,z],[first,.29,z],[last,deck+.154,z],[last,deck-.173,z],stone);
      rod([first,1.22,z],[last,deck+1.08,z],.061,slate,bronze,6);
      for(let j=0;j<=11;j++){
        const x=first+j*run*2,y=.14+.36*j;
        rod([x,y,z],[x,y+1.108,z],.041,slate,bronze,5)
      }
    }
    cover(-33.06,-12.23,62.13,67.32,7.133,7.416,porcelain);
    for(const x of [-32.84,-26.31,-19.88,-12.64])column(x,62.69,.016,7.143)
  }
  function auditorium(){
    const front=-12.46,back=-29.11,z=76.18;
    wall(back,front,67.22,85.53,3.829,deck,0xb9bdbf);
    finish(back,front,67.22,85.53,deck,deck+.009,0x9c7b61,234);
    wall(-12.84,front,67.22,85.53,deck,8.78,porcelain);
    wall(-12.77,-11.986,66.94,83.81,7.822,8.636,0x54595d);
    // Side aisles and a real opening into the upper north gallery. The
    // southern return leads to the exterior terrace, one storey up.
    for(const Z of [67.36,85.36]){
      const near=Z-.15,far=Z+.15;
      wall(back,-17.36,near,far,deck,5.94,porcelain);
      wall(back,-17.36,near,far,5.94,7.43,0x486473,mirrorGlass);
      wall(back,-17.36,near,far,7.43,8.78,porcelain);
      wall(-14.94,front,near,far,deck,8.78,porcelain);
      wall(-17.36,-14.94,near,far,6.69,8.78,porcelain);
      for(const x of [-17.42,-14.88])box(x,Z,.149,.406,deck,6.779,slate);
      box(-16.15,Z,2.691,.407,6.633,6.781,slate);
      for(let i=0;i<=8;i++){
        const x=-17.43-i*1.432;
        box(x,Z,.087,.396,5.91,7.46,slate)
      }
      for(let i=0;i<4;i++)box(-18.832-i*2.864,Z,.301,.481,deck,8.78,stone)
    }
    // The seats rise towards the west. A central aisle and two side
    // aisles let a player reach the speaker or the upper foyer.
    wall(-15.11,-12.84,70.18,82.18,deck,deck+.306,trimWood,234);
    wall(-15.56,-15.11,70.18,82.18,deck,deck+.153,wood,234);
    wall(-13.09,-12.84,70.33,82.03,deck+.306,8.479,0x54372c,235);
    finish(-13.16,-13.08,72.08,80.28,4.984,8.036,0x303337);
    finish(-13.21,-13.157,72.25,80.11,5.119,7.927,0xd2d8d1,235);
    wall(-14.71,-14.07,79.48,80.49,4.406,5.218,wood,235);
    finish(-14.827,-13.962,79.417,80.547,5.218,5.295,trimWood,235);
    for(const b of [-1,1])for(let j=0;j<6;j++){
      const Z=z+b*(4.55+j*.272);
      box(-13.13,Z,.234,.249,4.37,8.483,j%2?0x8b3226:0xb04231,235)
    }
    const colors=[0x8d3328,0x9b382e,0x983e34];
    for(let i=0;i<9;i++){
      const x=-17.5-i*1.02,y=deck+.16*(i+1);
      wall(x-1.02,x,67.52,85.21,deck,y,0x9a7257,234);
      for(const side of [-1,1]){
        const Z=z+side*4.26;
        // Continuous seat contacts, separated folded seats and armrests.
        block(x-.556,Z,.229,6.08,y+.164,y+.319,0x522d26,235);
        hit(x-.79,Z,.167,6.08,y+.312,y+.94);
        hit(x-.51,Z,.629,6.08,y+.29,y+.464);
        for(const v of [Z-2.66,Z-1.3,Z,Z+1.3,Z+2.66])box(x-.556,v,.23,.118,y,y+.211,0x43342d,235);
        for(let j=-4;j<=4;j++){
          const v=Z+j*.671;
          box(x-.51,v,.629,.58,y+.292,y+.46,colors[(j+4+i)%3],235);
          box(x-.791,v,.167,.60,y+.387,y+.943,colors[(j+4+i)%3],235);
          fine(()=>box(x-.49,v+.316,.669,.065,y+.493,y+.582,trimWood,235))
        }
      }
      fine(()=>patch(x-.052,z,.064,2.182,y+.013,0xe4c696))
    }
    wall(back,-26.68,67.52,85.21,deck,5.54,wood,234);
    for(let i=0;i<5;i++){
      const x=-26.68-.486*i;
      wall(x-.486,x,z-1.49,z+1.49,5.54,5.72+i*.18,trimWood,234)
    }
    wall(back,-28.79,67.51,z-1.49,5.54,9.44,porcelain);
    wall(back,-28.79,z+1.49,85.25,5.54,9.44,porcelain);
    wall(back,-28.79,z-1.49,z+1.49,8.831,9.44,slate);
    wall(back,-12.28,67.22,85.53,8.597,8.717,porcelain,235);
    for(let i=0;i<5;i++){
      const x=-14.731-3.109*i;
      for(const Z of [70.3,76.2,82.19]){
        finish(x-.343,x+.343,Z-1.91,Z+1.91,8.527,8.595,0xfff0d1,whiteLight)
      }
      fine(()=>box(x-1.29,76.38,.091,17.93,8.498,8.651,0x806955))
    }
    // A low, broad eave hides the technical flat roof from the plaza.
    cover(-28.97,-10.015,64.49,86.72,8.636,8.946,stone);
    wall(-28.94,-10.42,64.86,86.34,8.943,9.133,0x6f8078,shingle);
    wall(-28.82,-11.11,65.45,85.78,9.129,9.323,0x73877b,shingle);
    wall(-28.65,-11.83,66.03,85.228,9.321,9.539,0x7b8e82,shingle);
    wall(-28.43,-12.48,66.72,84.64,9.537,9.761,0xc2bfb4,paver);
    for(const b of [-1,1]){
      const Z=75.68+8.64*b;
      block(-20.48,Z,15.92,.278,9.758,10.06,stone);
      for(let j=0;j<3;j++)box(-13.06-j*7.39,Z,.494,.375,9.747,10.281,stone);
      block(-16.68,Z-2.17*b,3.811,2.422,9.752,10.129,porcelain);
      box(-16.68,Z-2.17*b,3.386,2.046,10.121,10.173,0x587140,grass);
      for(let j=-2;j<=2;j++){
        const h=10.573+.115*cos(j*3.71+b);
        drum(-16.68+j*.67,Z-2.17*b,10.166,h,.527,.246,0x5e804c,grass,7)
      }
    }
    wall(-12.81,-12.48,67.04,84.32,9.751,10.04,stone);
    for(const x of [-11.24,-28.41])for(let j=-3;j<=3;j++)drum(x,75.35+j*2.89,8.573,8.634,.112,.13,0xf9f0d9,whiteLight,8)
  }
  function hall(){
    undercroft();
    flight();
    auditorium()
  }
  // A pair of pavilion rooms straddle the high foyer. The shop entrance
  // stays on the street side. The outer posts carry the roof even if the
  // separately addressed shop and stair core have collapsed.
  function rear(){
    for(const [x,z] of [[-61.55,64.8],[-61.55,73.6],[-61.55,81.6],[-49.91,83.44],
      [-47.31,62.24],[-44.93,56.83],[-34.33,56.83],[-29.02,66],[-29.67,86.74],
      [-49.8,89.81],[-34.22,90.3]])column(x,z,.03,6.381);
    wall(-61.86,-29.11,65.55,83.29,6.329,gallery,0xc7bfb1,paver);
    // Open from the risers all the way to the projection and music room.
    wall(-29.42,-29.11,65.55,74.69,gallery,9.745,porcelain);
    wall(-29.42,-29.11,77.67,83.29,gallery,9.745,porcelain);
    wall(-61.86,-61.55,65.55,83.29,gallery,9.745,porcelain);
    for(const side of [-1,1]){
      const z=side<0?65.72:83.12;
      for(const [l,r] of [[-61.55,-46.72],[-46.72,-42.72],[-39.24,-34.06],[-34.06,-29.12]]){
        wall(l,r,z-.16,z+.16,gallery,7.376,porcelain);
        wall(l,r,z-.098,z+.098,7.376,9.196,0x536c75,mirrorGlass);
        wall(l,r,z-.16,z+.16,9.196,9.754,porcelain);
        const n=ceil((r-l)/1.739);
        for(let i=0;i<=n;i++)box(l+(r-l)*i/n,z,.109,.273,7.365,9.20,slate)
      }
      box(-40.98,z,3.64,.34,9.171,9.755,stone);
      const x=side<0?-39.61:-41.96,Z=side<0?60.97:87.157;
      const left=x-5.655,right=x+5.655,lo=side<0?56.39:83.29,hi=side<0?65.55:91.024;
      wall(left,right,lo,hi,6.329,gallery,0xc8bdad,paver);
      for(const X of [left+.16,right-.16]){
        wall(X-.16,X+.16,lo,hi,gallery,7.531,porcelain);
        wall(X-.11,X+.11,lo,hi,7.531,9.431,0x426077,pane);
        wall(X-.16,X+.16,lo,hi,9.431,10.354,porcelain);
        for(let i=0;i<6;i++)box(X,lo+(hi-lo)*(i+.5)/6,.296,.143,7.516,9.45,slate)
      }
      const edge=side<0?lo+.162:hi-.162;
      wall(left,right,edge-.16,edge+.16,gallery,10.411,porcelain);
      cover(left-.428,right+.428,lo-.417,hi+.417,10.287,10.746,stone);
      tileRoof(x,Z,10.941,12.68,hi-lo+1.37,1.69,3.2,'tower');
      // Low reading rail, a wall of books and a lit display.
      box(x,edge-side*.196,7.43,.114,7.262,9.443,0x3f635a);
      for(let i=-1;i<=1;i++){
        const X=x+i*1.87;
        box(X,edge-side*.289,1.498,.132,7.486,9.21,0xd2b483,235);
        fine(()=>box(X,edge-side*.367,1.191,.029,7.644,9.04,i?0x819487:0xab7a51,235))
      }
      block(x,edge-side*1.8,6.75,.78,gallery,7.241,wood,235);
      finish(x-3.56,x+3.56,edge-side*1.8-.446,edge-side*1.8+.446,7.24,7.31,trimWood,235);
      for(const x1 of [x-2.43,x+2.43])box(x1,Z,2.04,.39,10.186,10.286,0xffe8c4,whiteLight)
    }
    // Preserve a plain roof over the middle and a shallow blue return on
    // the west service bay. Both small green hips sit higher than this edge.
    cover(-62.083,-28.97,65.374,83.465,9.731,10.047,stone);
    wall(-61.94,-49.23,65.526,83.319,10.046,10.17,0x6590a0);
    for(let i=0;i<=10;i++)box(-61.78+i*1.221,74.42,.084,17.762,10.17,10.234,0x9db9c2);
    for(const k of [-1,1]){
      const Z=74.425+k*8.823;
      block(-45.482,Z,33.05,.247,10.051,10.39,0x667966,shingle);
      box(-45.6,Z,33.16,.304,10.373,10.459,porcelain)
    }
    wall(-49.86,-49.57,65.85,70.914,gallery,9.734,0xb7a896);
    wall(-49.86,-49.57,73.48,78.98,gallery,9.734,0xb7a896);
    wall(-49.86,-49.57,81.81,83.12,gallery,9.734,0xb7a896);
    for(const z of [72.235,80.351]){
      box(-49.72,z,.365,3.031,9.12,9.734,wood);
      for(const side of [-1,1])box(-49.72,z+side*1.352,.371,.129,gallery,9.133,wood);
      finish(-49.53,-49.47,z-1.008,z+1.008,9.224,9.314,0xffeabd,whiteLight)
    }
    // Framed prints and a low display case in the foyer, repeated on
    // both faces so a visitor can read the return route from the passage.
    for(const X of [-49.496,-29.496]){
      for(const z of [67.61,69.53,75.31,78.049,82.35]){
        if(X>-30&&z===75.31)continue;
        box(X,z,.169,1.606,7.163,8.917,0x584235,235);
        const x=X+(X<-30?.094:-.094);
        box(x,z,.045,1.502,7.248,8.843,0xe5d6bb,235);
        fine(()=>{
          for(const b of [-1,1]){
            const u=x+(X<-30?.035:-.035);
            box(u,z+b*.304,.053,.602,7.419,8.662,b===1?0x74908c:0x426979,235);
            for(let j=0;j<=3;j++)box(u+(X<-30?.035:-.035),z+b*(.064+.156*j),.036,.143,7.428,7.933+.293*sin(z+j*.89+b),0x293d45,235)
          }
        })
      }
    }
    for(let i=0;i<3;i++){
      const Z=68.11+i*6.23;
      wall(-38.33,-33.27,Z-.54,Z+.54,gallery,7.231,wood,235);
      finish(-38.44,-33.18,Z-.626,Z+.626,7.231,7.31,trimWood,235);
      for(let j=-1;j<=1;j++){
        const x=-35.81+1.64*j;
        box(x,Z,1.41,.928,7.31,7.343,0xf0dfc3,235);
        for(let k=0;k<5;k++)box(x-.49+.234*k,Z,.201,.76,7.343,7.362+.19*(1+cos(k*2.72+i)),k%2?0x93754e:0xc5a379,235)
      }
      for(const x of [-35.78,-44.32,-55.58]){
        box(x,Z,3.42,.419,9.669,9.732,0xffead3,whiteLight)
      }
    }
    wall(-61.51,-61.02,68.83,79.23,gallery,9.539,wood,235);
    finish(-61,-60.94,69.77,78.12,7.27,9.19,0xdfd9c3,235);
    for(const x of [-57.39,-55.51,-53.63]){
      block(x,74.44,.781,7.18,gallery,7.211,wood,235);
      box(x,74.44,.917,7.39,7.212,7.266,trimWood,235);
      for(let i=-3;i<=3;i++)box(x+.73,74.44+i, .488,.55,gallery,6.898,0x506879,235);
      hit(x+.73,74.44,.488,6.57,gallery,6.899)
    }
    bridge()
  }
  function bridge(){
    const spans=[[-38.06,-35.57,44.845,46.3],[-38.06,-30.12,46.3,49.05],[-33.05,-30.12,49.05,62.41]];
    for(const [l,r,n,s] of spans){
      wall(l,r,n,s,3.832,deck,0xc5beb2,paver);
      cover(l,r,n,s,7.132,7.421,porcelain)
    }
    for(const run of [[[-37.94,44.82],[-37.94,48.94],[-32.93,48.94],[-32.93,62.51]],
                      [[-35.65,44.82],[-35.65,46.36],[-30.23,46.36],[-30.23,62.51]]]){
      for(let j=1;j<run.length;j++)rail(...run[j-1],...run[j],deck)
    }
    for(const z of [46.66,55.94]){
      for(const x of [-32.73,-30.47])column(x,z,.042,7.141)
    }
    column(-37.74,48.64,.042,7.141);
    for(const Z of [47.59,51.12,55.61,60.23])box(-31.53,Z,1.148,.331,7.062,7.133,0xf8eed6,whiteLight)
  }
  function study(){
    // The inner gallery opens directly into the covered bridge on level 2.
    // An internal stair also gives the passage a second way back down.
    const rise=3.96,levels=4,front=-35.57,edge=-42.16;
    const pos=(u,v)=>[edge-v,27+u],p=(u,v,y)=>[edge-v,y,27+u];
    const slab=(u,v,w,d,...args)=>block(...pos(u,v),d,w,...args);
    const band=(u,v,w,d,...args)=>box(...pos(u,v),d,w,...args);
    schoolFlights({pos,p,slab,band,f:0,levels,rise,a:half,edge:stone,porcelain,
      rail:(u,v,U,V,y)=>rail(...pos(u,v),...pos(U,V),y),
      post:(u,v,H)=>slab(u,v,.21,.21,.01,H,stone)});
    for(let i=0;i<levels;i++){
      const h=.14+i*rise,H=h+rise-.231;
      wall(edge,front,30.77,44.845,h-.23,h,0xbfb7ac,paver);
      for(const [l,r] of [[30.77,32.98],[42.33,44.85]])wall(-46.61,edge,l,r,h-.23,h,0xc6bfb4,paver);
      wall(-46.61,-46.29,30.77,44.845,h,H+.237,porcelain);
      for(const z of [30.93,44.685]){
        wall(-46.34,-38.081,z-.16,z+.16,h,h+.966,porcelain);
        wall(-46.34,-38.081,z-.078,z+.078,h+.966,h+2.887,0x63808b,mirrorGlass);
        wall(-46.34,-38.081,z-.16,z+.16,h+2.887,H+.231,porcelain);
        for(let j=0;j<=5;j++)box(-46.27+j*1.62,z,.126,.23,h+.955,h+2.901,slate)
      }
      for(const [n,s] of [[31.07,32.72],[35.17,40.42],[42.49,44.54]]){
        wall(-38.243,-37.948,n,s,h,h+.843,porcelain);
        wall(-38.188,-38.019,n,s,h+.843,h+2.913,0x537182,pane);
        wall(-38.243,-37.948,n,s,h+2.913,H,porcelain);
        const count=ceil((s-n)/1.14);
        for(let k=0;k<=count;k++)box(-38.1,n+k*(s-n)/count,.224,.083,h+.834,h+2.95,slate)
      }
      for(const [n,s] of [[32.72,35.17],[40.42,42.49]]){
        wall(-38.24,-37.95,n,s,h+2.703,H,porcelain);
        for(const z of [n,s])box(-38.13,z,.38,.131,h,h+2.751,wood)
      }
      if(i){
        rail(front-.114,30.92,front-.114,44.76,h);
        rail(-37.95,30.89,front,30.89,h);
        if(i!==1)rail(-37.95,44.74,front,44.74,h)
      }
      // The west stairwell has a door on every landing. The low shelves
      // double as its guards, leaving the north door free on both sides.
      wall(edge-.09,edge+.09,31.04,32.932,h,h+1.158,stone);
      wall(edge-.09,edge+.09,35.224,44.53,h,h+1.16,wood,235);
      wall(-41.93,-41.443,35.73,42.41,h,h+1.748,wood,235);
      for(const Z of [33.81,38.17,42.09])box(-40.15,Z,1.965,.441,H-.069,H,0xffe9c4,whiteLight);
      fine(()=>{
        for(let k=0;k<3;k++){
          const y=h+.16+.51*k;
          for(let j=0;j<34;j++){
            const color=[0xba633e,0x5e876c,0x6b7891,0xddac62,0xe6d8aa][(j*3+k*2+i)%5];
            box(-41.437,35.89+j*.194,.108,.167,y,y+.319+.114*sin(j*k+1.3*i),color,235)
          }
          box(-41.464,39.07,.287,6.584,y-.06,y,trimWood,235)
        }
      })
    }
    for(const z of [31.02,35.91,40.26,44.61])column(-35.801,z,.04,15.86);
    cover(-46.855,-35.325,29.715,45.065,15.77,16.196,stone);
    for(const z of [30.021,44.863])wall(-46.66,-35.513,z-.162,z+.162,16.196,16.59,jade,shingle);
    for(const x of [-46.578,-35.624])wall(x-.16,x+.16,30.187,44.686,16.196,16.59,jade,shingle)
  }
  return {entrance,pool,hall,rear,study}
})();
