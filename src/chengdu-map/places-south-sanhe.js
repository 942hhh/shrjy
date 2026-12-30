// The tourers are fixed exhibits on low plinths. Their frames, lighting,
// contact and repair stay with the gallery, outside the live car pool.
function touringCar(f,u,v,turn,body,canvas,open=false){
  const g=frame(...f.pin(u,v),f.a+turn),chrome=0xcbd5d4,rubber=0x272b30;
  g.wall(0,0,6.911,3.472,.038,.224,0x4b5151,paver);
  g.bar(0,0,6.811,3.332,.221,.273,0xb8aea0);
  g.bar(0,0,5.117,1.928,.577,.874,rubber);
  g.wall(-.44,0,3.782,1.754,.834,1.477,body);
  g.wall(1.441,0,2.174,1.192,.838,1.614,body);
  g.bar(2.491,0,.173,1.254,.726,1.65,chrome,bronze);
  g.bar(2.594,0,.066,1.118,.802,1.591,rubber);
  g.bar(-2.415,0,.311,1.96,.717,.83,chrome,bronze);
  g.bar(2.743,0,.217,2.319,.652,.766,chrome,bronze);
  g.wall(-.275,0,.151,1.658,1.457,2.107,blueGrey,pane);
  if(open){
    for(const j of [-1,1]){
      g.bar(-1.45,j*.395,.31,.761,1.42,1.929,canvas,seat);
      g.bar(-1.97,j*.425,.752,.788,1.45,1.738,canvas)
    }
  }else{
    g.wall(-1.071,0,1.573,1.567,1.452,2.075,indigo,pane);
    g.bar(-1.141,0,2.06,1.751,2.047,2.179,canvas);
    g.bar(-1.051,0,1.789,1.571,2.171,2.265,canvas)
  }
  for(const j of [-1,1]){
    g.bar(-.35,j*.966,2.28,.478,.608,.722,chrome,bronze);
    g.bar(-.787,j*.882,2.757,.072,1.381,1.474,chrome,bronze);
    g.bar(-.32,j*.795,.115,.137,1.473,2.114,chrome,bronze);
    if(!open)for(const t of [-1.83,-1.199])g.bar(t,j*.794,.125,.139,1.435,2.088,body);
    rod(g.pt(2.177,1.223,j*.878),g.pt(2.449,1.223,j*.878),.251,chrome,bronze,8);
    rod(g.pt(2.45,1.223,j*.878),g.pt(2.514,1.223,j*.878),.192,0xffe7af,light,8);
    fine(()=>{
      const at=(x,h,z,r,a)=>g.pt(x+r*cos(a),h+r*sin(a),z*j);
      for(const x of [-1.797,1.737]){
        const pt=(r,z,a)=>at(x,.724,z,r,a);
        // Whitewalls, dark tyres, chrome hubs and the flared wheel arch.
        for(let i=0;i<12;i++){
          const a=i*PI/6,b=a+PI/6;
          const band=(r,R,z,Z,c,m=0)=>quad(pt(r,z,a),pt(R,Z,a),pt(R,Z,b),pt(r,z,b),c,m);
          band(.453,.453,.719,1.12,rubber);
          band(.453,.337,1.121,1.137,rubber);
          band(.337,.271,1.137,1.147,wheat);
          band(.271,.131,1.147,1.186,chrome,bronze);
          quad(pt(.131,1.186,a),pt(0,1.243,0),pt(.131,1.186,b),null,body);
          if(i<6){
            band(.604,.604,.668,1.203,body);
            band(.604,.538,1.203,1.231,body)
          }
        }
      }
      for(let i=0;i<5;i++)g.bar(.832+i*.154,j*.611,.061,.072,1.16,1.493,rubber);
      g.bar(-1.032,j*.948,.287,.078,1.241,1.323,chrome,bronze)
    })
  }
  fine(()=>{
    for(let k=-4;k<=4;k++)g.bar(2.636,k*.117,.033,.039,.844,1.564,chrome,bronze);
    g.bar(1.385,0,2.266,.078,1.625,1.677,chrome,bronze)
  })
}
function* sanhe(){
  const a=-.731,f0=[-3290,-6315];
  beginSite(353,'成都三和老爷车博物馆',...f0,104,95,15,224,1200);
  const f=frame(...f0,a),H=6.419,stairs=f.pin(16.245,9.51);
  stopAt('三和老爷车博物馆','穿过灰石门廊看两排老爷车。后门左转，登上露台看机场路车流。',
    ...f.pin(-13,-12.32),...f.pin(-13,2),7,[...f.pin(-31,-42),12,...f.pin(-13,1),5,66],
    ['三和老爷车博物馆','成都三和汽车博物馆','老爷车博物馆','三和汽车博物馆','Chengdu Sanhe Classic Car Museum','Sanhe Classic Car Museum']);
  clear(...f.pin(-10,1.9),65.47,29.718,a);
  f.pave(-11,1,61,26.313,.048,tile);
  f.pave(-13,0,53,19.821,.081,0x565c62);
  const wall=parcel(1,()=>{
    for(const j of [-1,1]){
      lobbyWall(...f.pin(-13,j*9.75),a,52.976,5.717,j<0?6.327:4.442,indigo,graphite);
      f.wall(-13+j*26.681,0,.586,20.114,.054,5.726,basalt);
      f.bar(-13+j*26.41,0,.287,19.916,.051,1.347,graphite);
      f.wall(-13+j*4.032,-10.665,1.061,2.451,.048,5.762,basalt,marble);
      f.wall(-13+j*17.86,-10.391,15.992,.827,.051,5.744,0x818789,marble);
      f.bar(-13+j*17.86,-10.868,15.87,.202,.044,.734,graphite);
      f.bar(-13+j*17.86,-10.867,15.914,.216,4.939,5.077,zinc);
      f.bar(-13+j*5.86,-10.927,.214,.889,.656,5.378,0xffc679,light)
    }
    f.wall(-13,0,54,21.178,5.714,H,0x888e8a,paver);
    f.wall(-13,-11.448,11.76,3.414,4.347,4.917,basalt);
    f.bar(-13,-13.192,11.851,.106,4.421,4.538,0xffd8ab,light);
    for(let i=-3;i<=3;i++){
      f.bar(-13+i*6.912,0,.136,19.301,5.483,5.669,0xffecd0,whiteLight);
      f.bar(-12.774+i*6.912,0,.267,19.331,5.306,5.695,graphite)
    }
    // Framed prints and the instrument dial are relief geometry.
    for(const i of [-2,-1,0,1,2])for(const j of [-1,1]){
      const u=-13+j*26.276,v=i*3.327;
      f.bar(u,v,.123,2.457,1.831,3.825,0x272b30);
      f.bar(u-.074*j,v,.08,2.017,2.083,3.582,wheat);
      f.bar(u-.124*j,v,.072,1.57,2.351,2.761,i%2?blueGrey:timber);
      f.bar(u-.124*j,v,.068,.932,2.758,3.024,indigo)
    }
    for(const j of [-1,1])fine(()=>{
      for(let i=0;i<12;i++){
        const r=i*PI/12,h=1.467+sin(r)*1.737,U=-13+j*18.576+1.737*cos(r);
        rod(f.pt(U,h,-10.908),f.pt(U+.263*cos(r),h+.263*sin(r),-10.908),.091,pearl,0,4)
      }
      const U=-13+j*18.576;
      rod(f.pt(U,1.467,-10.936),f.pt(U+1.211*j,2.542,-10.936),.111,coral,0,5)
    })
  });
  roof(wall,...f.pin(-13,0),54,21.18,a,'#90a5aa');yield;
  const paint=[[0xa92324,0xe6d7bb],[0x63928d,0xd3c3a5],[0xcdab61,graphite],[indigo,wheat],
    [0x325457,0xb7774c],[0xe9dbc5,0x933526],[0x812f31,0xb89255],[0x507790,graphite]];
  for(let i=0;i<4;i++){
    const u=[-33.31,-23.531,-2.848,6.437][i];
    parcel(2+i,()=>{
      for(const j of [-1,1]){
        touringCar(f,u,j*4.584,(i<2?0:PI)+j*.177,...paint[2*i+(j>0?1:0)],i%2);
        f.bar(u,j*4.584,5.181,.423,5.136,5.23,0xffd99d,light)
      }
    },true);
    yield
  }
  const terrace=parcel(6,()=>{
    const steps=openStair(...stairs,a+PI,32,.5,4.49,H,true);
    f.wall(16.253,-8.54,4.505,4.098,5.889,H,zinc,paver);
    const stay=(u,v,X,V)=>balustrade(f.pt(u,H,v),f.pt(X,H,V),graphite,zinc);
    stay(-39.94,-10.37,18.39,-10.37);
    stay(18.39,-10.37,18.39,-6.49);
    stay(13.91,-6.49,13.91,10.412);
    stay(13.91,10.412,-39.94,10.412);
    stay(-39.94,10.412,-39.94,-10.37);
    f.wall(-13,6.349,48.76,7.24,H,12.628,0x767c7e,marble);
    f.bar(-13,6.347,49.52,7.98,12.613,13.135,0xa1acac);
    f.bar(-13,2.539,46.47,.418,H+.783,11.391,blueGrey,pane);
    for(let i=-7;i<=7;i++)f.bar(-13+i*3.17,2.355,.21,.183,H+.725,11.634,zinc);
    for(const j of [-1,1])for(let i=0;i<5;i++){
      const x=-13+j*(5+4.041*i);
      f.wall(x,-9.103,3.809,.968,H,H+.466,zinc);
      f.bar(x,-9.104,3.778,.869,H+.46,H+.988,0x4e7958)
    }
    path('三和博物馆 · 车流露台',[f.pin(-13,13),f.pin(16.245,13),...steps,[...f.pin(16.245,-8.341),H],
      [...f.pin(14.58,-8.341),H],[...f.pin(10.7,-6.465),H],[...f.pin(-13,-4.33),H],[...f.pin(-13,-9.31),H]])
  },true);
  roof(terrace,...f.pin(-13,6.349),48.76,7.24,a,'#909494');
  path('三和博物馆 · 展陈厅',[[-3395,-6245.5],f.pin(-13,-18.345),f.pin(-13,-12.32),f.pin(-13,0),f.pin(-13,13)]);
  path('三和博物馆 · 老爷车展廊',[f.pin(-38,0),f.pin(-13,0),f.pin(12,0)]);
  for(const j of [-1,1]){
    tree(...f.pin(-13+j*14,-12.464),5.418,2);
    bench(...f.pin(-13+j*8.339,12),a+PI)
  }
  yield
}
