  // Former access ramp. This lies north of the streamed survey, in the
  // fixed 2 m city grid. Coordinates below are already in the world frame.
  const southDrives=[
    [[-567,1767],[-610,1767],[-617,1769],[-622,1774],[-624,1782],[-624,1793],
      [-622,1801],[-617,1806],[-610,1808],[-584,1808],[-567,1805.4]],
    [[-610,1767],[-603,1769],[-598,1774],[-596,1782],[-596,1793],[-598,1801],[-603,1806],[-610,1808]]
  ];
  const parkWays=[
    [[-853,1717],[-831,1730],[-814,1744],[-802,1758],[-790,1783],[-777,1803],
      [-768,1824],[-752,1845],[-732,1858],[-710,1865],[-680,1866],[-645,1860],[-611,1847],[-570,1847]],
    [[-817,1742],[-790,1744],[-762,1738],[-727,1724],[-708,1722],[-573,1722]],
    [[-777,1803],[-765,1786],[-750,1779],[-729,1778],[-712,1773],[-701,1763],
      [-698,1752],[-702,1732],[-708,1722]],
    [[-732,1858],[-720,1844],[-716,1823],[-719,1804],[-729,1778]],
    [[-611,1847],[-592,1825],[-577,1820]]
  ];
  // The east-west walk crosses two branches of the existing approach.
  // Keep the middle of both paths clear, including the new return points.
  function meadowLoop(){
    const points=[[-685,1787.5],[-688,1772],[-682,1757],[-671,1748],[-653,1745],[-641,1750],
      [-635,1760],[-633,1787.5],[-638,1801],[-653,1805.5],[-672,1804.7],[-682,1799]];
    const ring=[],n=points.length;
    for(let i=0;i<n;i++){
      const p=points[(i+n-1)%n],q=points[i],a=points[(i+1)%n],b=points[(i+2)%n];
      for(let j=0;j<7;j++){
        const t=j/7,s=1-t;
        ring.push(q.map((v,k)=>v*s*s*(1+2*t)+a[k]*t*t*(1+2*s)+
          (a[k]-p[k])*.5*t*s*s-(b[k]-v)*.5*t*t*s))
      }
    }
    return [...ring,ring[0]]
  }
  const meadowWays=[
    [[-729,1778],[-709,1781],[-687,1787.5],[-653,1787.5],[-567,1787.5]],
    [[-652,1722],[-653,1731],[-653,1740],[-653,1805.5]],
    meadowLoop(),[[-686,1765.4],[-653,1765.4]],
    // Cross at the high span. The southbound trail stays beneath the
    // bridge while the busier crossing at its low end stays on the deck.
    [[-682,1799],[-691,1803],[-696.5,1809],[-696.5,1833],[-700,1838],[-709,1841],[-719,1840]]
  ];
  const meadowSeats=[[-667,1783.5,0],[-645,1791.5,PI],[-648.9,1764,-HPI],
    [-657.1,1796.9,HPI],[-674,1761.4,0],[-610,1783.6,0],[-580.2,1791.5,PI]];
  function meadowSurface(g,radar){
    function oval(x,z,w,d,c,a=0){
      g.beginPath();g.ellipse(x,z,w,d,a,0,TAU);g.fillStyle=c;g.fill()
    }
    if(!radar){
      for(const [x,z,w,d,a] of [[-682,1769,19,11,-.67],[-669,1797,13,10,.48],[-641,1767,18,12,1.4],
        [-643,1799,9,10,.16],[-675,1838,17,8,.1],[-607,1786,8.2,16,.16],[-585,1790,11,13,.34]]){
        oval(x,z,w,d,'#728f55',a);
        oval(x+2,z,w*.74,d*.78,'#89a954',a-.53)
      }
    }
    for(const [i,p] of meadowWays.entries()){
      const w=[4.6,3.7,2.54,2.62,3.62][i];
      cityStroke(g,p,radar?'#907761':i>1?'#ac8e6a':'#968778',w+.59);
      if(!radar)cityStroke(g,p,i>1?'#e4c897':'#dfd0b3',w)
    }
    if(!radar){
      for(const [x,z,a] of meadowSeats){
        oval(x+sin(a),z+cos(a),5.91,3.02,'#ac9071',-a);
        oval(x+sin(a),z+cos(a),5.61,2.74,'#d8bd97',-a)
      }
      // Flat inlaid petals in the round paving, in the road canvas itself.
      const x=-653,z=1787.5;
      oval(x,z,6.86,6.86,'#96755b');oval(x,z,6.47,6.47,'#debd8d');
      oval(x,z,5.82,5.82,'#ece1c6');
      for(let i=0;i<10;i++){
        const a=TAU*i/10;
        oval(x+cos(a)*3.63,z+sin(a)*3.63,1.84,.71,i%2?'#9a6854':'#b9905e',a+.33)
      }
      oval(x,z,2,2,'#a76952');oval(x,z,1.58,1.58,'#ffdf97')
    }
    for(const line of southDrives)cityStroke(g,line,radar?'#777775':'#ebe6d5',8.5);
    if(!radar)for(const line of southDrives)cityStroke(g,line,'#666a6b',7.5)
  }
  plantYard(52,...refPixel(52,-884,1697),...refPixel(52,-562,1879),({g,radar})=>{
    cityStroke(g,[[-875,1706],[-577,1706],[-573,1878],[-737,1878],[-797,1808]],radar?'#365746':'#7d9d63',0,true);
    for(const [i,p] of parkWays.entries()){
      cityStroke(g,p,radar?'#706f5b':'#b39e89',i===0?6.7:4.2);
      if(!radar)cityStroke(g,p,i?'#e3d6ba':'#d2c4ae',i===0?5.9:3.5)
    }
    meadowSurface(g,radar)
  });
  // Road paint runs after the meadow. Add the two crossings in the
  // final street pass so that each surface has just one visible layer.
  plantYard(52,...refPixel(52,-629,1784),...refPixel(52,-583,1791),({g,radar})=>{
    if(radar)return;
    for(let j=-4;j<=4;j++)yard(g,-624+j*.855,1787.5,.395,3.75,'#e5ded1');
    for(let j=-8;j<=8;j++)yard(g,-593.34+j*.895,1787.5,.415,3.68,'#eae4d6',-.445)
  },2);
  // Preserve the three parcel ordinals. Only the ground and street furniture
  // are visible. Later clinics and workshops keep their existing numbers.
  function meadowSlots(){
    const base=frame(null,-666,1786.9,.023,49.3);
    for(const [x,z,w,d] of [[13.15,-.1,22.9,84.6],[-2.4,12.9,8.2,58.6],[-15.6,34.15,18.2,16.1]]){
      const b=site('',...base.loc(x,z),w,d,0,1,.023,'garden');
      b.serviceHidden=b.streetGarden=b.southGarden=true;
      b.active=b.levels=b.counts.length=0
    }
  }
  function nearMeadow(paths,x,z,r){
    for(const path of paths)for(let j=1;j<path.length;j++){
      const [u,v]=path[j-1],dx=path[j][0]-u,dz=path[j][1]-v;
      const t=clamp(((x-u)*dx+(z-v)*dz)/(dx*dx+dz*dz));
      if((x-u-dx*t)**2+(z-v-dz*t)**2<r*r)return true
    }
    return false
  }
  function meadowGroves(){
    // New objects are appended to their repair cells after the older trees.
    const {flowers,light,tree}=UrbanGreens;
    const room=(x,z,r)=>!nearMeadow(meadowWays,x,z,r+1.73)&&!nearMeadow(southDrives,x,z,r+4.47)&&clear(x,z,r);
    for(const [i,[x,z,a]] of meadowSeats.entries()){
      const co=cos(a),si=sin(a);
      if(room(x,z,1.35))parkBench(x,z,a).gardenPlot=-1;
      const X=x+co*2.06,Z=z-si*2.06;
      if(room(X,Z,.51))light(X,Z,a).gardenPlot=-1;
      const u=x-co*3.58,v=z+si*3.58;
      if(room(u,v,1.88))flowers(u,v,{co,si,rot:a},i).gardenPlot=-1
    }
    function seedTree(x,z,seed){
      if(nearMeadow(parkWays,x,z,5.63)||!room(x,z,2.23))return;
      for(const [u,v,a] of meadowSeats){
        if(hypot(x-u,z-v)<3.73||hypot(x-u+3.58*cos(a),z-v-3.58*sin(a))<4.06)return
      }
      const style=seed%5===1?3:(x> -661&&z<1787||seed%6===4)?2:seed%2;
      const o=tree(x,z,.95+.19*sin(seed*2.29),style,seed);
      o.gardenPlot=-1;DistrictLight.registerTree(o)
    }
    for(let j=0;j<9;j++)for(let i=0;i<9;i++){
      const seed=j*9+i;
      if(seed%8!==4)seedTree(-696.2+i*7.86+1.68*cos(seed*3.52),1735+j*8.58+2.13*sin(seed*5.65),seed)
    }
    // Small staggered groups shade the north entrance without obscuring
    // the view of traffic from the eastern walk.
    for(let i=0;i<6;i++){
      seedTree(-622+i*7.1,1735+1.72*sin(i*4.31),89+i);
      seedTree(-619+i*7.1,1743+1.32*cos(i*7.68),103+i)
    }
  }
  function parkTrees(){
    // Exclude every path, driveway and active collision shape. A local
    // pattern keeps the city's global random sequence unchanged.
    function beside(x,z){
      for(const [i,path] of parkWays.entries())for(let j=1;j<path.length;j++){
        const [u,v]=path[j-1],dx=path[j][0]-u,dz=path[j][1]-v;
        const t=clamp(((x-u)*dx+(z-v)*dz)/(dx*dx+dz*dz));
        if((x-u-dx*t)**2+(z-v-dz*t)**2<(i?18:32))return true
      }
      return false
    }
    function shade(x,z,i,road=false){
      if(isRiver(x,z)||beside(x,z)||!clear(x,z,1.37))return;
      const h=8.39+sin(i*17.31)*1.39,w=h*(road?.62:.82);
      const o=streetTrunk(x,z,.4,h*.72,0x644936,w,h*.4,h);
      form(o,x,h*.31,z,.423,h*.62,.422,0x70583d,51,0,0,0,1,3,1,pillars);
      if(road)form(o,x,.67,z,.443,1.34,.44,0xefe8db,48,0,0,0,1,1,1,pillars);
      const tone=i%19===0?[0x8c793a,0xbf9632]:i%3?[0x315c3d,0x507c44]:[0x4b6a34,0x689443];
      form(o,x,h*.64,z,w,h*.52,w,tone[0],52,i,0,.13,2,1,1,greens);
      form(o,x+.64*sin(i),h*.81,z-.54*cos(i),w*.77,h*.39,w*.75,tone[1],52,i*.7,.13,0,2,1,1,greens)
    }
    let n=0;
    for(let z=1710;z<1875;z+=10.8)for(let x=-860+.69*(z-1706);x< -577;x+=11.1){
      n++;
      const X=x+sin(n*32.4)*3.5,Z=z+cos(n*16.6)*3.1;
      if((X> -703&&Z>1731&&Z<1842)||n%5===0||Z<1707)continue;
      shade(X,Z,n)
    }
    for(let i=0;i<9;i++)for(const z of [1757,1818])shade(-582-i*6.27,z,50+i,true);
    for(const [x,z,a] of [[-774,1736,-.23],[-755,1785,.52],[-740,1857,-.35],[-664,1859,.2]])
      bench(...refPixel(52,x,z),a)
  }
  function clearBridgeApproach(){
    // Older trees were planted independently of the bridge deck and of
    // the bend onto the avenue. Their repair indices remain vacant.
    const street=[CoastLife.coastRd];
    region(-657,1787,100,o=>{
      if(o.cityProp||o.b||o.type!=='tree'||o.x< -750||o.x> -563||o.z<1748||o.z>1828)return;
      if(nearMeadow(street,o.x,o.z,8.12)){
        o.clearedTree=true;o.solid=false;setHidden(o)
      }
    })
  }
  function buildSouth(){
    meadowSlots();parkTrees();clearBridgeApproach();meadowGroves()
  }
