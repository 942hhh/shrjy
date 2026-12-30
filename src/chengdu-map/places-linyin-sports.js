// A blue six-lane running track and the covered southern games terrace.
const track={x:86,z:23,l:27,r:23.72};
function stadium(){
  const {x,z,l,r}=track,stride=1.048,outer=r+3*stride,inner=r-3*stride;
  const paint=(u,v,w,d,y,c=ivory)=>patch(x+u,z+v,w,d,y,c);
  function band(lo,hi,y,c){
    for(const sign of [-1,1]){
      const start=sign>0?0:PI;
      paint(sign*(hi+lo)/2,0,hi-lo,l*2,y,c);
      ring(x,z+sign*l,y,lo,hi,c,0,32,1,start,start+PI)
    }
  }
  paint(0,0,2*outer+2.5,2*(l+outer)+2.08,.082,0x557fae);
  band(inner,outer,.103,0x386eb4);
  band(0,inner,.109,0x477d58);
  for(let i=0;i<12;i++)paint(0,(i-5.5)*4.28,inner*2,4.263,.117,i%2?0x529255:0x589859);
  for(let j=-3;j<=3;j++)band(r+j*stride-.047,r+j*stride+.047,.129,ivory);
  for(let i=-2.5;i<=2.5;i++){
    paint(r+i*stride,l-2.793*(i+2.5),stride,.11,.138);
    paint(-r-i*stride,-l+3,stride,.113,.138)
  }
  for(const b of [-1,1]){
    paint(b*17.23,0,.114,47.23,.154);
    paint(0,b*23.59,34.46,.12,.154);
    for(const side of [-1,1])paint(side*9.13,b*19.93,.119,7.32,.156);
    paint(0,b*16.28,18.33,.112,.156);
    const done=fixture(0xd5e3e1,'pillar');
    for(const t of [-1,1]){
      const u=x+t*3.24,v=z+b*23.59;
      block(u,v,.118,.14,.1,2.326,ivory);
      rod([u,2.281,v],[u,.122,v+1.326*b],.051,silver)
    }
    block(x,z+b*23.59,6.581,.136,2.241,2.357,ivory);
    // The net has a single collision plane. Leave the turf and the
    // practice courts visible through the white strands from either end.
    const net=z+b*24.84;
    hit(x,net,6.581,.046,.11,2.246);
    box(x,net,6.581,.082,.113,.211,ivory);
    box(x,net,6.581,.082,2.221,2.281,ivory);
    for(let j=-12;j<=12;j++){
      box(x+j*.269,net,.024,.034,.142,2.268,ivory);
      if(j%2===0)box(x+j*.269,z+b*24.22,.024,1.245,2.224,2.247,ivory)
    }
    for(let j=1;j<10;j++)box(x,net,6.54,.031,.174+j*.206,.197+j*.206,ivory);
    done();
    schools.basketball(x,z+b*35.87,half,0x6193c0,.64)
  }
  paint(0,0,34.48,.127,.159);
  ring(x,z,.161,4.982,5.104,ivory,0,32);
  ring(x,z,.164,0,.219,ivory,0,12);
  // Small-sided practice courts share the artificial turf.
  fine(()=>{
    for(const b of [-1,1])for(const j of [-1,1]){
      const u=b*8.51,v=j*10.93;
      for(const t of [-1,1]){
        paint(u+t*3.16,v,.074,13.381,.142,0xb8c7a3);
        paint(u,v+t*6.67,6.391,.072,.142,0xb8c7a3);
        paint(u,v+t*1.983,6.391,.072,.142,0xb8c7a3)
      }
      paint(u,v,.064,13.34,.142,0xb8c7a3)
    }
  });
  for(const z of [-18,9,39,67])lampPost(57.983,z,11.3);
  // The short set of outdoor pull-up bars is outside every running lane.
  for(let i=0;i<3;i++){
    const x=62.392+i*2.117,z=-27.81,done=fixture(0x447d97);
    for(const t of [-1,1])block(x+t*.959,z,.106,.124,.081,2.636,0x2d6282);
    block(x,z,2.038,.126,2.624,2.731,0xc9b558);
    done()
  }
}
function terraceSports(){
  const f=frame(79.45,95.38),{wall,bar,rail,slab,cover}=f;
  const y=.14+rise;
  wall(0,0,56.98,24.8,.013,.14,0xc0bbb2,paver);
  stairs(f,12.23,-9.57,2);
  cover(-5.147,0,46.685,24.8,y-.29,y,0x63998d);
  cover(23.843,-11.026,11.28,2.911,y-.29,y,0xbeb2a2,paver);
  cover(23.845,3.577,11.285,17.714,y-.29,y,0x61968b);
  for(const b of [-1,1]){
    rail(-28.35,b*12.286,29.41,b*12.286,y);
    for(let j=0;j<=7;j++){
      const u=-28.17+j*8.132;
      wall(u,b*11.832,.527,.526,.116,y-.263,ivory);
      bar(u,b*11.832,.639,.656,.129,.894,slate);
      bar(u,b*11.832,.714,.734,y-.947,y-.183,ivory)
    }
    const v=b*12.588;
    bar(0,v,57.082,.118,y-.918,y-.803,ivory);
    bar(0,v,57.082,.118,y-.227,y-.024,ivory);
    for(let j=0;j<28;j++){
      const x=51.14+j*2.042,Y=y-(j%2?.889:.174);
      rod([x,Y,95.38+v],[x+2.042,2*y-1.063-Y,95.38+v],.062,ivory)
    }
  }
  for(const u of [-28.41,29.415])rail(u,-12.29,u,12.29,y);
  // The stairwell stays open between the north margin and the courts.
  rail(18.14,-9.52,18.14,-5.31,y);
  rail(18.14,-5.31,29.369,-5.31,y);
  for(const u of [-22.37,-11.22,-.07,11.08]){
    slab(u,0,7.822,15.41,y+.014,0x538c7e);
    for(const b of [-1,1]){
      slab(u+b*3.016,0,.078,13.46,y+.038,ivory);
      for(const d of [1.98,5.96,6.688])slab(u,b*d,6.106,.072,y+.041,ivory);
      wall(u+b*3.147,0,.089,.096,y,y+1.651,0x394c5d);
      slab(u,b*4.293,.074,4.572,y+.041,ivory)
    }
    hit(...f.pos(u,0),6.363,.068,y+.757,y+1.645);
    bar(u,0,6.402,.083,y+1.615,y+1.702,ivory);
    for(let j=-21;j<=21;j++)bar(u+j*.148,0,.021,.022,y+.775,y+1.638,0x344653);
    for(let j=0;j<=6;j++)bar(u,0,6.348,.023,y+.774+j*.123,y+.793+j*.123,0x344653);
    for(const b of [-1,1]){
      const v=b*5.089;
      wall(u,v,2.741,1.54,.877,.951,0x2b5579);
      wall(u,v,.055,1.65,.946,1.119,slate);
      for(const j of [-1,1]){
        wall(u+j*.876,v,.132,1.13,.14,.877,brick);
        bar(u,v+j*.718,2.714,.029,.951,.964,ivory)
      }
      bar(u,v,1.767,.42,y-.361,y-.284,0xffe5b5,whiteLight)
    }
  }
}

// Keep the street shops in their original buildings. Independent shade
// structures stand on their own piers, on the side facing the field.
function streetEdges(){
  unit(17,()=>{
    const {wall,bar,cover}=frame(123.25,32.88,1.51557);
    for(const u of [-39.42,-25.18,-10.93,3.32,17.57,31.82,39.41])
      wall(u,4.516,.45,.451,.042,18.215,0x7c8582);
    for(let k=0;k<=4;k++){
      const h=3.548+k*3.646;
      cover(0,4.45,82.115,2.197,h-.294,h,ivory);
      if(k<4){
        bar(0,5.444,82.061,.394,h,h+.716,ivory);
        for(let i=0;i<3;i++)bar(0,5.401,82.046,.341,h+1.94+i*.329,h+2.171+i*.329,ivory);
        for(const u of [-20.04,15.51]){
          bar(u,5.695,7.292,.137,h-.167,h+.758,brick);
          for(let j=-5;j<=5;j++)bar(u+j*.629,5.738,.143,.329,h+.636,h+3.43,0x925843)
        }
      }
    }
    for(let j=-5;j<=5;j++){
      const u=j*7.21;
      bar(u,4.47,2.161,.519,3.126,3.265,0xffecd1,whiteLight)
    }
  });
  unit(18,()=>{
    // A stepped entrance on the gym's western side. Keep the shop doors
    // on the north and east, and the apartment landing to the south, open.
    const {cover,bar,wall}=frame(66.84,-46.13,-.05355);
    cover(0,0,7.51,26.88,4.332,4.839,ivory);
    cover(0,0,7.537,26.92,13.684,14.028,ivory);
    for(let j=-2;j<=2;j++){
      const v=j*5.673;
      for(const b of [-1,1])wall(b*3.207,v,.559,.561,.056,13.716,0x78534a);
      bar(0,v,4.683,.559,4.206,4.335,0xffefd5,whiteLight)
    }
    for(const v of [-12.97,12.97])wall(0,v,6.963,.33,4.793,13.777,slate);
    wall(-3.292,0,.378,25.71,4.813,7.468,0x5d5650);
    wall(-3.292,0,.234,25.71,7.468,12.875,teal,mirrorGlass);
    wall(-3.292,0,.43,25.71,12.875,13.705,ivory);
    for(let j=-10;j<=10;j++)bar(-3.521,j*1.207,.197,.083,7.445,12.896,ivory);
    for(const h of [5.253,6.142,7.031])bar(-3.581,0,.156,25.93,h,h+.213,brick)
  })
}
