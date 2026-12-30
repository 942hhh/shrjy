// Street-level passages only. The line and entrance colours help locate
// them from a car. Boarding, rail paths and the metro timetable are separate.
// © OpenStreetMap contributors, ODbL 1.0.
const subwayStops=[
  [340,'石羊立交','Shiyang Flyover',[-2379.74,-6075.31,-1.966486,1,-2385.6,-6053.9]],
  [341,'交子大道','Jiaozi Avenue',[-2405.37,-4670.38,.044975,-1,-2420.8,-4657.4]],
  [342,'锦城大道','Jincheng Avenue',[-2330,-3619.33,2.49689,-1,-2324.3,-3640.7]],
  [343,'锦城湖','Jincheng Lake',[-2836.81,-2692.99,3.240646,1,-2820.1,-2677.6],
    [-2762.15,-2431.25,-.01976,-1,-2786.9,-2417.1]],
  [344,'大源','Dayuan',[-2746.79,-1043.62,-.005625,1,-2761.7,-1057.2]],
  [345,'民乐','Minle',[-2740.32,-184.2,.004011,-1,-2755.2,-170.6]],
  [346,'骑龙','Qilong',[-2980.75,1722.34,.309539,-1,-3015.7,1725.5]],
  [347,'二江寺','Erjiangsi',[-3813.76,4412.58,.189644,-1,-3830.9,4423.2]],
  [348,'南湖立交','Nanhu Flyover',[-4002.42,5604.09,.174313,1,-4024.7,5586.3]],
  [349,'怡心湖','Yixin Lake',[-4724.91,7508.59,1.65502,-1,-4737.1,7490.6]],
  [350,'龙马路','Longma Road',[-5353,9031.83,2.647651,-1,-5343.5,9011.2]],
  [351,'回龙','Huilong',[-5935.39,10385.67,.465913,1,-5942.5,10366.8],
    [-6109.66,10567.99,3.603067,-1,-6090.3,10562.3667]]
];
function vestibule(f,style,deep,other){
  const violet=0x805892,floor=.151;
  const raised=style===0?.42:style===1?.184:.32;
  f.wall(0,0,7.816,17.42,.041,floor,tile,paver);
  for(const j of [-1,1]){
    const x=j*3.69;
    // The barrier-free lane is open from one pavement to the other.
    f.wall(x,0,.364,17.42,floor,.728,basalt);
    f.wall(x,0,.162,17.38,.728,3.736,blueGrey,pane);
    for(let k=-2;k<=2;k++)f.wall(x,k*4.31,.26,.226,.73,3.752,graphite);
    f.bar(x+j*.108,0,.22,17.714,3.211,3.472,violet);
    f.bar(x+j*.118,0,.166,17.32,1.13,1.238,cloud);
    if(other)f.bar(x+j*.1,0,.2,17.704,3.111,3.208,other);
    for(const u of [1.27,2.64]){
      f.wall(j*u,-2.23,.346,1.38,floor,1.059,zinc,bronze);
      f.bar(j*u,-2.23,.414,1.383,1.059,1.143,indigo);
      f.bar(j*u,-2.78,.279,.188,1.143,1.206,0x77d6b2,light)
    }
    f.bar(x*.48,0,.145,15.93,3.522,3.714,0xffefcb,whiteLight);
    f.bar(0,8.781*j,7.83,.39,3.17,3.824,violet);
    // Hollow direction chevrons on the public side of each canopy.
    for(const k of [-1,1]){
      const p=f.pt(0,3.663,j*9.007),q=f.pt(.678*k,3.31,j*9.007);
      rod(p,q,.073,chalk,whiteLight,4)
    }
    f.pave(0,j*11.32,.45,5.09,.087,0xd8ab49,0);
    f.pave(0,j*13.56,.939,.827,.092,0xe3b453,0)
  }
  f.wall(0,0,8.481,18.62,3.72,3.993,graphite);
  f.bar(0,0,8.86,18.92,3.972,4.217,zinc);
  f.bar(0,0,7.822,17.421,4.217,4.314+raised,0x8cb1b9,pane);
  for(let i=-4;i<=4;i++)f.bar(0,i*2.118,7.949,.133,4.31+raised,4.41+raised,chalk);
  if(style===0){
    for(const j of [-1,1])for(let k=-2;k<=2;k++){
      const z=k*3.33;
      rod(f.pt(j*3.998,3.131,z),f.pt(j*4.232,3.915,z-1.26),.095,chalk,bronze,4);
      rod(f.pt(j*3.998,3.131,z),f.pt(j*4.232,3.915,z+1.26),.095,chalk,bronze,4)
    }
  }else if(style===1){
    for(let k=-2;k<=2;k++)f.bar(-4.02,k*3.294,.431,.182,.637,3.685,pearl)
  }else{
    for(let k=-3;k<=3;k++)f.bar(-4.119,k*2.431,.239,.417,.238,3.422,copper)
  }
  f.wall(-4.924,deep*11.58,.279,.279,.065,4.784,indigo);
  f.wall(-4.924,deep*11.58,.54,1.557,3.807,5.28,violet);
  f.bar(-5.211,deep*11.58,.068,1.227,4.137,5.091,chalk,whiteLight);
  fine(()=>{
    f.pave(0,0,.398,17.218,.166,0xe3b457,0);
    for(let k=-7;k<=7;k++)f.pave(0,k*1.082,.364,.12,.175,0xc89530,0);
    for(const j of [-1,1]){
      f.bar(j*3.542,4.445,.159,2.34,.941,2.714,indigo);
      f.bar(j*3.459,4.445,.075,2.08,1.128,2.531,cloud);
      for(let k=0;k<4;k++)f.bar(j*3.41,4.32+.178*k,.036,1.74-.17*k,1.382+k*.254,1.457+k*.254,k%2?violet:teal)
    }
  })
}
function streetShelter(name,n,entry,style,other){
  const [x,z,a,front,u,v]=entry,deep=-front;
  const f=frame(x,z,a);
  clear(...f.pin(1.68,0),16.98,31.48,a);
  f.pave(1.68,0,16.98,31.48,.043,style===1?0xb8b9ad:0xb2bbbc);
  f.pave(-6.022,0,.41,31.41,.059,0xdcbb68,0);
  for(const j of [-1,1]){
    f.pave(-3.144,13.66*j,6.288,.431,.076,0xd9b248,0);
    f.pave(7.42,j*10.13,3.66,4.16,.059,willow,grass);
    tree(...f.pin(7.42,j*10.13),7.34+.91*j,style===0?1:style===1?0:2)
  }
  const lot=parcel(n,()=>vestibule(f,style,deep,other));
  roof(lot,x,z,8.91,18.95,a,'#9d83ae');
  path(name+'站 · 街面通道',[[u,v],f.pin(-6.17,deep*13.66),f.pin(0,deep*13.66),
    f.pin(0,deep*9.024),f.pin(0,0),f.pin(0,-deep*9.024),f.pin(0,-deep*13.66)]);
  bench(...f.pin(7.41,deep*4.59),a-half,3.13);
  const done=schools.fixture(zinc);
  for(let i=0;i<4;i++){
    const z=-deep*(2.53+i*1.16);
    for(const j of [-1,1])f.wall(7.42+j*.581,z,.084,.09,.051,.856,zinc,bronze);
    f.bar(7.42,z,1.243,.095,.853,.939,indigo)
  }
  done()
}
function* jiannanStops(){
  const hints=['沿盲道走过紫边雨棚，出口旁可以歇脚。这里开放街面通道，暂不乘车。',
    '临街的玻璃通道两头都能进，沿紫色檐口走到树下长椅。这里暂不乘车。',
    '从紫色雨棚下穿过，街角有单车架和休息区。这里开放街面通道，暂不乘车。'];
  for(const [id,name,en,A,B=A] of subwayStops){
    const [x,z,a,k]=A,style=id%3;
    beginSite(id,name+'站 · 街面入口',(x+B[0])/2,(z+B[1])/2,106+abs(B[0]-x),104+abs(B[1]-z),10,218,833);
    const f=frame(x,z,a);
    stopAt(name+'站',hints[style],...f.pin(0,-13.61*k),x,z,4.35,
      [...f.pin(-19,-31*k),10.51,x,z,2.6,53],[name+'地铁站','地铁'+name+'站',name+'站','5号线'+name,en+' Station · Entrance',en+' Station'],.054);
    const accent=id===351?0xb17c52:id===349?0x5f8ea1:id===342?0xe2aa46:0;
    streetShelter(name,1,A,style,accent);
    if(A!==B)streetShelter(name,2,B,style,accent);
    yield
  }
}
