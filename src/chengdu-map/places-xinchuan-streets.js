
// Low stone courts are shared by the towers and intact street entrances.
// Kerbs and groves stop at the through aisles and existing service lanes.
function groveLine(x,z,X,Z,n,kind=1){
  for(let i=0;i<n;i++){
    const t=i/(n-1),a=x+(X-x)*t,b=z+(Z-z)*t;
    paint(a,b,3.12,3.12,.087,0x648b51,grass);
    tree(a,b,7.15+1.663*sin(x*i*.83),kind===6?6:i%5===0?4:kind)
  }
}
function paving(x,z,w,d,a=0){
  paint(x,z,w,d,.032,0xc4bdb0,paver,a);
  reserve(x,z,w,d,a)
}
function groveBed(x,z,w,d){
  paint(x,z,w,d,.075,0x729954,grass);
  groveLine(x-w*.5+3,z,x+w*.5-3,z,max(2,round(w/9)));
  const n=ceil(w/14);
  for(let i=0;i<n;i++)bench(x-w/2+(i+.5)*w/n,z+d/2+1.52)
}
function portico(n,x,z,w,d,a=0){
  const f=buildingFrame(x,z,a);
  const lot=unit(n,()=>{
    for(const j of [-1,1]){
      const u=j*(w*.5-1.53);
      f.wall(u,0,1.496,d,.054,4.184,0x877562);
      f.bar(u-j*.764,0,.14,d+.081,.375,3.844,ochre,bronze)
    }
    f.wall(0,0,w,d+1.46,4.176,4.691,snow);
    f.bar(0,0,w+1.264,d+1.94,4.682,4.931,ink);
    f.bar(0,.236,w-.161,d+.272,3.968,4.205,wood);
    f.bar(0,0,w*.547,.224,3.793,3.981,snow,whiteLight)
  });
  plan(lot,x,z,w,d+1.94,a,'#ba9b76')
}
function* xinchuanYin(){
  paving(1974,2441,89,119);
  paving(2052,2465,64,60);
  paving(2142,2446,61,99);
  for(const [n,x,z,w,d,levels] of [
    [2,1973,2399,57,19,17],[3,1972,2482,62,18,16],
    [4,2052,2479,49,20,18],[5,2143,2414,46,18,17],[6,2147,2476,46,19,16]
  ]){
    tower(n,x,z,w,d,levels,'home',{variant:n+1});yield
  }
  portico(7,1972,2423,22,5);
  portico(8,2144,2442,21,5);
  for(const j of [-1,1]){
    const x=1972+j*18.44;
    paint(x,2446,16,15,.054,0x659898,water);
    for(let i=0;i<4;i++)solid(x,2441+.67*i,15,.535,.093,.621-.124*i,0xacc4bd);
    paint(x,2449,14.99,1.77,.103,0x88bab8,water);
    bench(x,2458,PI)
  }
  groveLine(1939,2418,1939,2470,6,1);groveLine(2009,2416,2009,2469,6,6);
  groveLine(2118,2435,2118,2476,5);groveLine(2168,2435,2168,2461,4);
  groveLine(2031,2444,2074,2444,5);
  lane('和宁一街院落',[[1919.7,2368.6],[1927,2379],[1973,2379],[1973,2383],[1973,2399,sill],[1973,2410],[1972,2423],[1972,2446],[1972,2471],[1972,2482,sill],[1972,2496],[1972,2503],[1927,2503],[1919.9,2509.2]]);
  lane('新川印东院',[[2098.9,2512.7],[2105,2495],[2105,2451],[2113,2451],[2144,2451],[2144,2442],[2144,2431],[2178,2431]]);
  yield
}
function* northDistrict(){
  paving(1556,1933,187,84);
  paving(1707,1933,83,84);
  for(const [n,x,z,w,d,h,kind] of [
    [1,1487.8,1908.7,31.8,14.9,19,'home'],[2,1556.1,1908.8,33.3,15.2,19,'home'],
    [3,1621.2,1909,31.8,14.9,25,'home'],[4,1692.1,1912.1,30.2,13.9,19,'home'],
    [5,1731.4,1921.6,24.4,30.2,19,'home'],[6,1511.3,1957.3,44.6,12.1,3,'street'],
    [7,1598.1,1957.1,47.1,12.4,3,'street'],[8,1698.4,1956.4,40.2,12.7,3,'street'],
    [9,1553.7,1955.4,24.3,17.2,15,'home']
  ]){
    tower(n,x,z,w,d,h,kind);
    yield
  }
  portico(10,1635,1957,15.3,5.91);
  groveBed(1501,1932,48,12);
  groveBed(1589,1932,42,12);
  groveBed(1689,1932,27,9);
  for(const x of [1474,1495,1525,1543,1583,1622,1642,1684,1712,1737])lightPost(x,1973);
  for(const x of [1486,1518,1546,1582,1614,1678,1705,1731])bench(x,1972);
  lane('锦和东一街北侧',[[1589.15,1981],[1589.2,1970],[1600,1970],[1635,1970],[1635,1957],[1635,1942]]);
  lane('铂郡中庭',[[1487,1942],[1553.7,1942],[1598.1,1942],[1635,1942]]);
  lane('铂郡门厅',[[1598.1,1942],[1598.1,1957.1,sill],[1598.1,1970],[1600,1970]]);
  lane('锦和东一街东侧',[[1725,1981.3],[1725,1971],[1698.4,1971],[1698.4,1956.4,sill],[1698.4,1944]]);
  // Research courts south of Jinhe East First Street retain the existing
  // small homes, service yard and the corner shop on Xinchuan North Road.
  paving(1827,2219,114,65);
  const west=tower(11,1798,2218,38,38,11,'work',{ports:{1:2}});
  const east=tower(12,1857,2218,39,38,13,'work',{ports:{'-1':2}});
  crossBridge(13,west,east,2,0xb67959);
  yield;
  tower(14,1607,2215,67,37,8,'work');
  groveLine(1573,2243,1641,2243,7);
  groveLine(1826,2192,1826,2242,6,1);
  lane('研发楼内街',[[1758.2,2261.2],[1769,2254],[1798,2254],[1820,2254],[1820,2241],[1820,2218],[1820,2193],[1820,2159],[1758.6,2149.3]]);
  lane('研发楼门厅',[[1798,2254],[1798,2248],[1798,2218,sill],[1798,2190]]);
  lane('研发楼门厅',[[1919.6,2261.5],[1909,2254],[1857,2254],[1857,2248],[1857,2218,sill],[1857,2190]]);
  yield
}

function bikeStand(x,z,a,count=4){
  const f=buildingFrame(x,z,a);
  f.patch(0,0,2.41,count*1.11,.072,0x9ba8a6,paver);
  for(let i=0;i<count;i++){
    const v=(i-.5*(count-1))*1.11;
    const tone=[ochre,teal,0x4a8fc5][i%3],p=(u,y)=>f.pt(u,y,v);
    f.wall(0,v,1.816,.306,.167,.798,tone);
    for(const j of [-1,1])f.bar(0,v+j*.152,1.68,.068,.178,.777,ink);
    f.bar(-.24,v,.463,.253,.791,.879,ink,seat);
    f.bar(.482,v,.433,.393,.687,.975,zinc);
    rod(p(.471,.63),p(.364,1.134),.037,ink,0,4);
    rod(f.pt(.364,1.134,v-.249),f.pt(.364,1.134,v+.249),.045,ink,0,4)
  }
}
function* mixedStreets(){
  // Broken rows leave the view towards the park on the north/south
  // streets. The retained road itself continues through the three courts.
  paving(1508,2481,78,43);
  paving(1610,2462,78,81);
  paving(1708,2450,80,103);
  paving(1522,2555,56,69);
  paving(1609,2555,77,68);
  paving(1708,2555,79,68);
  paving(1511,2635,78,61);
  paving(1610,2635,78,61);
  paving(1708,2635,79,61);
  for(const [n,x,z,w,d,levels,theme,a] of [
    [1,1509,2479,60,28,5,'street',-.096],[2,1612,2444,53,33,9,'work',-.19],
    [3,1708,2423,56,31,10,'work',-.084],[4,1520,2553,46,32,7,'work',.001],
    [5,1610,2553,61,39,5,'street',0],[6,1705,2550,60,38,7,'work',.009],
    [7,1509,2632,52,31,7,'street',0],[8,1612,2631,57,27,9,'work',.007],
    [9,1707,2630,58,33,6,'street',.007]
  ]){
    tower(n,x,z,w,d,levels,theme,{a});
    for(const j of [-1,1]){
      const X=x+j*(w*.5-6.64),Z=z+d*.5+6.08;
      if(n===1||n===2||n===3)continue;
      lightPost(X,Z);bench(X-j*4.52,Z-.411)
    }
    yield
  }
  groveBed(1609,2489,67,13);
  groveBed(1708,2478,68,20);
  for(const z of [2525,2585,2658]){
    for(const [l,r] of [[1479,1542],[1578,1643],[1675,1738]]){
      groveLine(l,z,l+19,z,3);groveLine(r-19,z,r,z,3)
    }
  }
  bikeStand(1546,2548,0,5);bikeStand(1583,2579,half);bikeStand(1737,2650,0);
  lane('和宁二街北侧',[[1561.6,2597.3],[1571,2589],[1610,2589],[1649,2589],[1660.1,2597]]);
  lane('和宁二街门厅',[[1610,2589],[1610,2571,sill],[1610,2553,sill],[1610,2535,sill],[1610,2522],[1610,2512]]);
  lane('新川路内街',[[1660.3,2512],[1651.5,2502],[1651.5,2468],[1651.5,2429],[1660.6,2383.8]]);
  yield
}
// A surface bay follows the surveyed kerb on the street side. Two
// entrances approach the end of the street instead of its side.
function stationCourt(f,n){
  const [side,front]=areaId===297?
    [[-12.22,18.52],[13.76,18.72],[-15.27,31.64],[14.31,18.36]][n-1]:
    [[-16.97,18.92],[10.31,17.32],[-9.62,17.26],[14.71,23.87]][n-1];
  const S=side>0?1:-1,d=front+17.33,w=abs(side)+10.75,U=(side-S*10.75)*.5,V=front-d*.5;
  f.patch(U,V,w,d,.041,0xb7b4aa,paver);
  reserve(...f.pin(U,V),w,d,f.a);
  // Flush guidance strips keep the full width of the central gate.
  for(const j of [-1,1]){
    const l=j===1?front-11.03:6.3;
    f.patch(.18,j*(11.03+l*.5),.43,l,.076,0xd7a349);
    f.patch(0,j*14.61,6.14,1.81,.065,0xcfc9bc,paver);
    f.patch((side+.18)/2,j*14.61,abs(side-.18),.43,.079,0xd9a446);
    f.patch(side-S*.87,j*14.61,.61,1.42,.089,0xddad59);
    for(const i of [-1,1]){
      f.patch(2.992*i,j*(10.91+.5*l),.117,l,.083,0x766e66);
      f.patch(5.39*i,j*14.52,.65,3.62,.053,0xd7cec0,paver)
    }
  }
  for(const j of [-1,1]){
    const a=-S*8.925,b=j*6.42;
    f.bar(a,b,2.61,8.78,.051,.266,0xd2c9bb);
    f.bar(a,b,2.33,8.44,.264,.291,0x60864f,grass);
    fine(()=>{
      for(let k=-2;k<=2;k++){
        const p=f.pin(a+S*.358,j*(6.42+1.442*k));
        pole(...p,.273,.596+.113*cos(k*2.75),.815,.594,k%2?0x759649:0x4e7547,0,6);
        if(k%2)for(let h=-1;h<=1;h++)pole(...f.pin(a-S*.38,j*(6.42+1.442*k)+.392*h),
          .298,.627+h*.073,.24,.176,j>0?0xeaac67:0xc87d88,0,5)
      }
    })
  }
}
function stationSign(f,j,violet){
  const u=3.647,v=11.426*j;
  f.wall(u,v,.282,.321,.058,3.53,steel);
  f.wall(u,v,1.138,.481,2.776,4.379,violet);
  f.bar(u,v,1.071,.492,3.213,4.299,snow,whiteLight);
  f.bar(u,v,.662,.523,3.49,4.158,violet);
  f.bar(u,v,.579,.54,3.735,4.069,ice,whiteLight);
  f.bar(u,v,.038,.558,3.718,4.132,violet);
  for(const side of [-1,1]){
    const a=u+.19*side;
    f.bar(a,v,.105,.547,3.566,3.661,snow,whiteLight);
    rod(f.pt(a,3.547,v+.266*j),f.pt(a+.162*side,3.33,v+.266*j),.05,violet,0,4)
  }
  f.bar(u,v,.113,.516,2.886,3.131,snow,whiteLight);
  for(const i of [-1,1])rod(f.pt(u+i*.112,3.008,v+.261*j),f.pt(u,2.892,v+.261*j),.04,snow,whiteLight,4)
}
function stationPanel(f,j){
  const side=j*3.781;
  f.bar(side,4.1,.146,2.343,.691,2.456,ink);
  f.bar(side-j*.08,4.1,.053,2.227,.741,2.397,0xe0dcce);
  fine(()=>{
    for(const [i,tone] of [0x518bb7,0xc26358,0x448664].entries()){
      const x=side-j*(.129+.009*i),v=3.33+i*.333,y=1.12+i*.429;
      rod(f.pt(x,y,3.12),f.pt(x,y,v),.036,tone,0,4);
      rod(f.pt(x,y,v),f.pt(x,y+.271,v+.281),.036,tone,0,4);
      rod(f.pt(x,y+.271,v+.281),f.pt(x,y+.271,5.03),.036,tone,0,4);
      for(let n=0;n<4;n++)f.bar(x,4.443+n*.178,.055,.057,y+.24,y+.305,tone)
    }
  })
}
// Only the public entrance hall is modelled here. These entrances do
// not register platforms with the simulation of the existing rail line.
function subwayMouth(n,x,z,a,accessible=false){
  const f=buildingFrame(x,z,a);
  const violet=0x865383,body=0x748594;
  stationCourt(f,n);
  const lot=unit(n,()=>{
    f.wall(0,0,8.32,18.1,0,.126,0xb9b6ab,paver);
    for(const j of [-1,1]){
      const u=j*4.012;
      f.wall(u,0,.32,18.12,.119,.756,zinc);
      f.wall(u,0,.137,18.01,.739,3.781,0x7199aa,pane);
      for(let k=-2;k<=2;k++)f.wall(u,k*4.39,.276,.238,.688,3.794,ink);
      f.bar(u+j*.136,0,.381,18.28,3.41,3.67,violet);
      // Open central lane through the upper landing, wicket either side.
      for(const t of [1.21,2.78]){
        f.wall(j*t,-1.8,.416,1.64,.119,1.053,steel);
        f.bar(j*t,-1.24,.327,.513,1.052,1.119,0x8dcc93,light)
      }
      stationPanel(f,j);
      f.bar(j*2.214,3.441,.338,5.96,3.622,3.72,snow,whiteLight);
      f.bar(j*2.515,0,.164,17.96,.132,.151,0xc39d56)
    }
    f.wall(0,0,8.93,18.85,3.721,4.104,body);
    f.wall(0,0,7.629,16.217,4.102,4.413,mist);
    for(let i=-3;i<=3;i++)f.bar(0,i*2.35,8.713,.142,4.301,4.52,steel);
    for(const j of [-1,1]){
      stationSign(f,j,violet);
      for(const i of [-1,1]){
        f.bar(i*2.773,9.659*j,2.72,.118,3.494,3.577,0xb37da3);
        for(let k=0;k<4;k++)f.bar(i*(1.42+k*.719),9.713*j,.128,.093,3.457,3.606,snow,whiteLight)
      }
      f.bar(0,9.48*j,9.019,.537,3.226,4.284,violet);
      f.bar(0,9.76*j,8.972,.09,3.232,3.323,cream,whiteLight);
      for(const i of [-1,1])rod(f.pt(i*.51,4.043,j*9.79),f.pt(0,3.524,j*9.79),.093,snow,whiteLight,4)
    }
    if(accessible){
      f.wall(5.929,-4.1,3.248,3.899,.028,3.896,0x799697,pane);
      f.wall(5.929,-4.1,3.584,4.209,3.824,4.106,snow);
      f.bar(5.929,-2.127,1.582,.124,.16,2.74,steel);
      f.bar(5.929,-2.041,.055,.059,.12,2.655,ink);
      f.bar(6.949,-2.083,.161,.091,1.11,1.42,amber,light)
    }
  });
  reserve(x,z,16,29,a);plan(lot,x,z,8.95,19.52,a,'#977795');
  f.patch(0,0,15.21,25.78,.058,oat,paver);
  for(const j of [-1,1]){
    f.patch(0,j*10.98,3.664,.568,.086,0xe0b066);
    const U=j*5.72;
    lightPost(...f.pin(U,10.79),a);
    if(j===-1)bikeStand(...f.pin(-6.15,1.04),a,4)
  }
  const axis=[13,8,1,-8,-13].map(v=>[...f.pin(0,v),abs(v)<=8?.126:0]);
  lane(model.name+'出入口',axis);
  return axis
}
function xinchuanExits(){
  const a=-.663;
  const A=subwayMouth(1,2358,2681,a+PI);
  const B=subwayMouth(2,2428,2772,a);
  const C=subwayMouth(3,2485,2748,a);
  const D=subwayMouth(4,2395,2643,a+PI,true);
  for(const [p,street] of [[A,[2413.4,2719.6]],[B,[2462.1,2783.8]],[C,[2483.2,2794.1]],[D,[2324.1,2586.5]]]){
    lane('锦翰路站前', [p===A?p.at(-1):p[0],street])
  }
  groveLine(2328,2678,2328,2719,5);
  groveLine(2498,2715,2516,2740,4,6)
}
function xintongExits(){
  const A=subwayMouth(1,2164.38,1898.91,PI,true);
  const B=subwayMouth(2,2109.31,2070.78,.503);
  const C=subwayMouth(3,2214.88,2100.24,0);
  const D=subwayMouth(4,2239.08,1877.93,PI);
  lane('新通大道西口',[[2187.9,1847.7],[2164.4,1862],A[0]]);
  lane('新通大道东口',[[2201,1847.8],[2239.08,1858],D[0]]);
  lane('锦翰路站前',[B[0],[2102,2120.9]]);
  lane('锦翰路站前',[C[0],[2198.5,2149.4]]);
  groveLine(2171,1919,2171,1962,5);groveLine(2171,2006,2171,2066,6);groveLine(2215,1915,2215,2074,12);
  groveLine(2079,1867,2131,1867,6,6)
}
