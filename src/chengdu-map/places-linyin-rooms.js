// Shared stair and gallery geometry for the Linyin teaching wings.
const rise=3.96;
function stairs(f,origin,v,levels){
  const {wall,bar,rail,pos,a}=f;
  const p=(u,v,y)=>{const [x,z]=pos(origin+u,v);return [x,y,z]};
  schoolFlights({
    pos:(u,v)=>pos(origin+u,v),p,f:v,levels,rise,a,edge:sand,porcelain:ivory,
    rail:(u,v,U,V,h)=>rail(origin+u,v,origin+U,V,h),
    post:(u,v,H)=>wall(origin+u,v,.23,.23,.04,H,ivory),
    slab:(u,...args)=>wall(origin+u,...args),band:(u,...args)=>bar(origin+u,...args)
  })
}
function wing(kind,x,z,w,d,a,levels,count){
  const f=frame(x,z,a),{pos,wall,bar,slab,cover,rail}=f;
  const l=-w/2,r=w/2,n=-d/2,s=d/2,entry=n+2.82,edge=r-10.23,origin=edge-5.98;
  const cool=kind==='design',front=kind==='main',library=kind==='library',dorm=kind==='dorm';
  const steel=cool?0x2f3e4b:slate;
  const colour=cool?0xdfe1dc:dorm?0xc2a995:kind==='lab'?0x9b4b3d:front?0xa14534:0xb3614d;
  const bay=(edge-l-.24)/count,H=.14+levels*rise;
  const through=front||library||kind==='lab',arch=front?-4:l+.24+count*bay/2;
  stairs(f,origin,entry,levels);
  // Doors and the two panes of every window have separate masks. The
  // rear opening of a through room shares its axis with the front opening.
  function screen(u,U,v,y,h,side=1){
    const W=U-u,c=(u+U)/2;
    if(W<.051)return;
    if(W<1.08){wall(c,v,W,.29,y,h,colour);return}
    wall(c,v,W,.29,y,y+.88,colour);
    wall(c,v,W,.154,y+.88,h-.641,teal,mirrorGlass);
    wall(c,v,W,.29,h-.641,h,ivory);
    bar(c,v+side*.106,W,.195,y+.803,y+.931,sand);
    const bars=max(1,round(W/1.461));
    for(let j=0;j<=bars;j++)bar(u+j*W/bars,v,.104,.196,y+.869,h-.613,steel);
    fine(()=>bar(c,v,W,.18,h-1.108,h-1.036,steel))
  }
  for(let k=0;k<levels;k++){
    const y=.14+k*rise,h=y+rise-.231;
    wall((edge+l)/2,0,edge-l,d,y-.23,y,0xc7b9a2,paver);
    wall((r+edge)/2,n+1.41,r-edge,2.82,y-.23,y,0xc8bdac,paver);
    const back=entry+4.34;
    if(s>back+.02){
      wall((r+edge)/2,(back+s)/2,r-edge,s-back,y-.23,y,0xc2b6a1,paver);
      wall((r+edge)/2,back,r-edge,.182,y,h,ivory)
    }
    for(const t of [l+.15,edge,r-.19])wall(t,(entry+s)/2,.274,s-entry,y,h,colour);
    // The stair-core screen faces the outside, never the stair landing.
    screen(edge+.15,r-.306,s-.148,y,h);
    if(k){
      if(front&&k===1){
        rail(l+.114,n+.102,-7.73,n+.102,y);
        rail(-.27,n+.102,r-.114,n+.102,y)
      }else rail(l+.114,n+.102,r-.114,n+.102,y);
      for(const t of [l+.114,r-.114])rail(t,n+.13,t,entry-.11,y)
    }
    bar(.02,n-.035,w+.086,.228,y-.279,y+.065,cool?ivory:sand);
    bar(0,s+.017,w+.139,.121,y-.246,y+.078,ivory);
    for(let i=0;i<count;i++){
      const A=l+.24+i*bay,B=A+bay,C=(A+B)/2;
      const passage=!k&&through&&i===Math.floor(count/2);
      const door=passage?arch:C,gap=passage?1.89:1.053;
      if(i)wall(A,(entry+s)/2,.219,s-entry,y,h,0xddd4c3);
      for(const v of [entry,s-.148]){
        if(v>entry&&!passage){screen(A,B,v,y,h);continue}
        screen(A,door-gap,v,y,h,v===entry?-1:1);
        screen(door+gap,B,v,y,h,v===entry?-1:1);
        wall(door,v,2*gap,.329,y+2.64,h,ivory);
        bar(door,v,2*gap+.163,.376,y+2.574,y+2.725,wood);
        for(const u of [door-gap,door+gap])bar(u,v,.133,.371,y,y+2.702,wood)
      }
      const width=B-A,depth=s-entry;
      if(!passage)fitRoom(f,A+.24,B-.24,entry+.24,s-.396,y,h,kind,k);
      else{
        for(const b of [-1,1]){
          const t=b<0?A+.264:B-.264;
          bar(t,entry+depth/2,.214,depth*.72,y+.29,h-.331,wood);
          bar(t-b*.146,entry+depth/2,.123,depth*.66,y+.459,h-.536,0xe2d2b0);
          for(let j=-2;j<=2;j++)bar(t-b*.212,entry+depth*(.5+j*.12),.061,depth*.104,
            y+.632,y+1.582+.634*cos(j+width),j%2?0x5c7b70:0x667987)
        }
        slab(door,(entry+s)/2,2.85,depth+.14,y+.013,0xded5c9,paver)
      }
      bar(C,n+1.38,1.132,.364,h-.072,h+.015,0xfff1dc,whiteLight)
    }
    bar(origin+7.11,n+1.49,1.18,.488,h-.053,h+.01,0xffecd3,whiteLight);
    if(cool&&k){
      for(const v of [n-.284,s+.244]){
        bar(0,v,w+.86,.46,y-.216,y+.37,ivory);
        bar(0,v,w+.813,.374,y+.49,y+.731,ivory);
        bar(0,v,w+.791,.309,h-.529,h-.132,ivory)
      }
    }
  }
  const intervals=ceil((w-.54)/5.76);
  for(let j=0;j<=intervals;j++){
    const X=l+.27+(w-.54)*j/intervals;
    // At ground level reserve the deep bay on the axis of the plaza.
    const skip=through&&abs(X-arch)<1.89;
    wall(X,n+.31,.46,.49,skip?.14+rise-.25:.04,H,cool?steel:colour);
    if(!skip)bar(X,n+.31,.553,.571,.094,.97,ivory);
    bar(X,n+.324,.581,.635,H-.617,H-.283,ivory)
  }
  // Low roof edge, insulated white fascia, continuous planted crown.
  cover(0,0,w+.86,d+.88,H-.232,H+.153,cool?slate:0x858981);
  for(const v of [n-.32,s+.32]){
    wall(0,v,w+.88,.209,H+.124,H+.54,ivory);
    bar(0,v,w+.919,.26,H+.54,H+.624,steel)
  }
  for(const u of [l-.296,r+.296])wall(u,0,.222,d+.51,H+.132,H+.533,ivory);
  if(cool){
    cover(0,0,w+.439,d+.62,H+.725,H+1.045,slate);
    for(let j=0;j<=8;j++)bar(l+j*w/8,0,.216,d+.17,H+.156,H+.739,ivory)
  }else{
    if(!front&&!library)for(const u of [l+w*.18,r-w*.18]){
      const length=min(13,w*.271);
      bar(u,0,length,d*.55,H+.153,H+.228,0x61864c,grass);
      for(let j=-2;j<=2;j++)drum(...pos(u+j*length*.143,.752*sin(j)),H+.219,H+.91+.34*cos(j),.92,.541,0x548142,grass,6)
    }
    if(front||library)tileRoof(...pos(0,0),H+.737,w+2.35,d+2.04,2.29,w-d*.59,false,a);
    else bar(origin+10.016,entry+2.092,8.74,3.76,H+.14,H+1.22,ivory)
  }
  if(front){
    // An open porch with two flanking columns and a real upper balcony.
    const u=-4;
    for(const b of [-1,1]){
      const t=u+b*3.94;
      wall(t,n-2.48,.631,.62,.068,rise+.115,brick);
      bar(t,n-2.48,.793,.733,.092,.658,sand);
      bar(t,n-2.48,.773,.921,3.295,3.821,ivory);
      bar(t,n-.41,.928,.619,rise,H+.128,ivory)
    }
    cover(u,n-1.492,10.12,3.677,3.762,rise+.14,ivory);
    rail(u-4.98,n-3.237,u+4.98,n-3.237,rise+.14);
    for(const b of [-1,1])rail(u+b*4.98,n-3.237,u+b*4.98,n-.1,rise+.14);
    bar(u,n-.771,5.39,.741,H-3.77,H+.241,brick);
    bar(u,n-1.173,4.792,.14,H-3.471,H-.187,ivory);
    for(let j=-2;j<=2;j++)bar(u+j*.827,n-1.264,.679,.088,H-3.197,H-.836-.219*abs(j),teal,mirrorGlass);
    for(let j=0;j<3;j++)bar(u,n-1.19-j*.091,5.44+.46*j,.567+.123*j,H-.081+j*.158,H+.081+j*.158,ivory)
  }
}

// Keep a continuous aisle in front of every door. Each table bank is a
// solid low support with separate desk tops, chairs and reading lamps.
function fitRoom(f,l,r,n,s,y,h,kind,level){
  const {wall,bar,slab}=f,c=(l+r)/2,z=(n+s)/2,w=r-l,d=s-n;
  const dorm=kind==='dorm',library=kind==='library',food=kind==='canteen';
  const dark=0x434749,desk=library?0xa06a43:food?0xd8c4a4:0xb07d51;
  bar(c,z,w-.047,d-.05,y,y+.011,0xac8e72,234);
  for(const b of [-1,1])bar(c+w*.228*b,z,1.874,.359,h-.093,h+.013,0xfff4dd,whiteLight);
  if(dorm){
    for(const b of [-1,1]){
      const u=c+b*(w*.5-.692);
      for(const side of [-1,1]){
        const v=z+side*1.276;
        for(const k of [0,1]){
          const base=y+.313+1.418*k;
          wall(u,v,1.123,2.116,base-.112,base+.123,0x557075);
          bar(u,v,1.063,2.047,base+.12,base+.28,0xe4e4da,235);
          bar(u,v-side*.308,1.026,1.398,base+.28,base+.374,level%2?0x859a7a:0x587793,235);
          bar(u,v+side*.781,.765,.347,base+.281,base+.45,ivory,235);
          if(k)bar(u-b*.525,v,.056,1.958,base+.398,base+.569,slate)
        }
        for(const i of [-1,1])wall(u,v+i*1.034,1.108,.076,y+.02,y+2.426,0x5a6d72)
      }
      const U=c+b*w*.166;
      wall(U,s-.383,w*.262,.654,y+.014,y+.767,wood,235);
      bar(U,s-.377,w*.276,.732,y+.766,y+.837,oak,235)
    }
    return
  }
  if(food){
    wall(l+.747,z,1.144,d-.541,y,y+.951,0x985643);
    bar(l+.731,z,1.31,d-.351,y+.95,y+1.028,ivory);
    bar(l+.531,z,.099,d-.689,y+1.028,y+2.155,teal,mirrorGlass);
    for(let i=0;i<6;i++){
      const v=n+.875+(d-1.75)*i/5;
      bar(l+1.027,v,.553,.707,y+1.028,y+1.084,iron,bronze);
      bar(l+1.027,v,.48,.601,y+1.084,y+1.13,i%2?0xa16c49:0x76984a);
      bar(l+.451,v,.37,.855,y+2.049,y+2.719,i%2?0x446758:0xb15f42)
    }
  }else if(library){
    for(const b of [-1,1])bookcase(f,c+b*(w*.5-.277),z,d-.64,y,b)
  }else{
    const v=kind==='lab'?0x33595f:kind==='design'?0x917054:ink;
    bar(c,s+.161,w*.785,.175,y+.837,y+2.894,wood);
    bar(c,s+.053,w*.758,.081,y+.913,y+2.812,v);
    bar(c,s-.025,w*.757,.127,y+.843,y+.941,sand);
    if(kind==='design'&&level===3)for(let j=-2;j<=2;j++){
      bar(c+j*w*.141,s-.034,w*.129,.08,y+1.18,y+2.56,j%2?0xd3a46d:0x94bab9)
    }
    wall(c+w*.27,s-1.104,1.021,.587,y+.014,y+.91,wood,235);
    bar(c+w*.27,s-1.104,1.179,.641,y+.901,y+.99,oak,235)
  }
  const rows=food?3:d<7.9?2:d<10?3:4;
  const groups=food?4:2;
  for(let i=0;i<rows;i++)for(let j=0;j<groups;j++){
    const end=food?1.05:1.91;
    const v=n+1.474+i*(d-1.474-end)/(rows-1);
    const U=food?c+(j-1.5)*(w-6.1)/3:c+(j?1:-1)*(w*.241);
    const W=food?2.063:min(3.24,w*.459-1.256);
    const t=library?.898:.755;
    wall(U,v,W-.081,.545,y+.12,y+t,desk,235);
    bar(U,v,W,.672,y+t,y+t+.075,library?wood:oak,235);
    const stools=food?2:max(1,Math.floor(W/.788));
    for(let k=0;k<stools;k++){
      const u=U+((k+.5)/stools-.5)*W;
      bar(u,v-.552,.463,.371,y+.061,y+.442,food?0x46736e:0x455c6a,235);
      if(!food)bar(u,v-.766,.449,.077,y+.31,y+.733,desk,235);
      if((i+j+k)%2===0)fine(()=>{
        bar(u,v,.345,.242,y+t+.075,y+t+.118,(k+level)%2?ivory:0x62878f,235);
        bar(u,v,.321,.21,y+t+.118,y+t+.132,ivory,235)
      })
    }
    const seatWidth=W*(1-1/stools)+.474;
    hit(...f.pos(U,v-.582),seatWidth,.443,y+.01,y+(food?.448:.738),f.a)
  }
}
function bookcase({wall,bar},u,z,d,y,side){
  wall(u,z,.492,d,y,y+2.181,wood,235);
  fine(()=>{
    for(let i=0;i<4;i++){
      const h=y+.124+i*.492;
      bar(u-side*.23,z,.165,d+.065,h-.067,h,oak,235);
      for(let j=0;j<17;j++){
        const c=[0xcba35e,0x819275,0x547180,0x984637,0xddd5b9][(j*2+i)%5];
        bar(u-side*.25,z+d*(j-8)/17,.077,d*.054,h,h+.351+.066*sin(i+2.69*j),c,235)
      }
    }
  })
}

// A faceted circular shell. Both opposing sets of doors are cut through
// the old wing's service lane, leaving access to its staircase at the west.
function musicHall(){
  const x=1.21,z=-68.62,r=14.39,n=28;
  const at=(a,d=r)=>[x+d*cos(a),z+d*sin(a)];
  const band=(j,d,w,y,Y,c,m=0)=>box(...at(j*twice/n,d),3.284,w,y,Y,c,m,half+j*twice/n);
  for(let j=0;j<n;j++){
    const a=j*twice/n,[u,v]=at(a),turn=a+half;
    const entrance=j===0||j===7||j===14||j===21;
    const screen=(y,h,t,c,m=0)=>block(u,v,3.301,t,y,h,c,m,turn);
    if(!entrance){
      screen(.034,1.113,.381,brick);
      screen(1.113,3.68,.214,teal,mirrorGlass)
    }else{
      for(const b of [-1,1]){
        const X=u-b*1.571*sin(a),Z=v+b*1.571*cos(a);
        block(X,Z,.18,.417,.076,3.79,iron,0,turn)
      }
      band(j,r,1.041,3.41,3.694,ivory);
      band(j,r+.334,.26,3.294,3.404,0xffefce,whiteLight)
    }
    screen(3.68,5.528,.39,ivory);
    screen(5.528,9.741,.468,0x9b503d);
    screen(9.741,12.601,.22,teal,mirrorGlass);
    screen(12.601,14.08,.423,0xcbd1ce);
    band(j,r+.278,.353,4.94,5.379,0xb8b9b1);
    band(j,r+.26,.264,9.69,9.92,ivory);
    for(const b of [-1,1]){
      const [X,Z]=at(a+PI/n*b*.924,r+.152);
      box(X,Z,.107,.267,1.054,12.663,ivory,0,turn)
    }
    fine(()=>{
      for(let i=-2;i<=2;i++){
        const [X,Z]=at(a+i*.037,r+.23);
        box(X,Z,.114,.126,5.42,9.664,0xbc7d55,0,turn)
      }
    })
  }
  drum(x,z,.014,.157,r,r,0xb08159,234,n,1,true,PI/n);
  diskHit(x,z,r,.014,.157);
  drum(x,z,13.69,14.31,15.46,15.46,ivory,0,n,1,true,PI/n);
  diskHit(x,z,15.46,13.69,14.31);model.hit.at(-1).linRoof=true;
  for(let j=0;j<3;j++){
    const R=14.966-j*2.484,h=14.31+j*.487;
    drum(x,z,h,h+.487,R,R-.581,j===2?0x73818a:0x647578,0,n);
    diskHit(x,z,R-.31,h,h+.487)
  }
  drum(x,z,15.771,16.94,6.424,5.71,teal,mirrorGlass,n);
  diskHit(x,z,6.11,15.771,16.94);
  for(let i=0;i<8;i++){
    const a=i*twice/8;
    rod([x,13.5,z],[x+14.18*cos(a),13.5,z+14.18*sin(a)],.196,slate);
    drum(...at(a,10.43),13.26,13.54,.361,.251,0xffe6ba,whiteLight,10)
  }
  for(const R of [4.1,7.62])ring(x,z,13.296,R-.2,R+.19,0xffead0,whiteLight,32);
  block(-8.256,z,4.61,13.38,.149,.641,wood,234);
  for(let j=0;j<2;j++)block(-5.25-.474*j,z,.487,12.33,.158,.319+j*.16,0xc98a4e,234);
  for(const b of [-1,1])for(let j=0;j<7;j++){
    block(-9.94,z+b*(4.682+j*.288),.481,.304,.635,8.76,j%2?0xae3a2d:0x883426,235)
  }
  block(-10.27,z,.271,9.33,.641,8.822,0x50382d,235);
  box(-10.08,z,.139,8.462,2.177,7.943,0xe7e1d7,235);
  block(-7.31,z-4.57,.68,.966,.641,1.552,wood,235);
  for(let i=0;i<9;i++){
    if(i===3)continue; // Central aisle between the north and south doors.
    const u=-2.71+1.428*i,count=i>6?6:8;
    for(const b of [-1,1]){
      const v=z+(1.56+count*.357)*b;
      block(u,v,.302,count*.714,.271,.55,0x632e29,235);
      for(let j=0;j<count;j++){
        const Z=v+(j-(count-1)*.5)*.714,c=(j+i)%2?0x993b35:0xab4637;
        box(u,Z,.658,.63,.528,.671,c,235);
        box(u+.294,Z,.145,.615,.63,1.198,c,235)
      }
      hit(u,v,.689,count*.714,.153,1.182)
    }
  }
  for(const b of [-1,1])patch(3.15,z+1.154*b,17.434,.108,.174,0xe6c38e)
}
