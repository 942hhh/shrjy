// A tree-lined public walk spans the three doors. The narrow reflecting
// garden evokes the riverside without adding a navigable channel.
function gardens(){
  walk(-19,0,285,98,0xbbb9ad);
  walk(62,62,44,26,0xb7b8b2);
  const paint=schools.patch;
  // Continue the drop-off beside the old houses. Taper the pavement
  // before the loop, without overlaying the painted traffic lanes.
  walk(62,119,23,88,0xbfc3bc);
  for(const s of [-1,1]){
    box(62+s*9,119,4,87.93,.033,.123,0x7d9852,grass);
    for(let j=0;j<8;j++){
      const x=62+s*9,v=80+j*11;
      tree(x,v,7.08+.74*(j%4),j%3===0);
      if(!(j%2))lampPost(x-1.29*s,v+4.5,5.04)
    }
    paint(62+s*5.62,119,.187,87.94,.052,trim);
    for(let j=0;j<5;j++)paint(62+s*1.24,82.8+j*16,.138,3.42,.052,brass,bronze)
  }
  paint(-7,-45,216,13,.052,0x497877,water);
  for(const z of [-51.6,-38.4])box(-7,z,216.3,.46,0,.195,0xc8b69a);
  for(const x of [-115.2,101.2])box(x,-45,.42,13.63,0,.193,0xc8b69a);
  for(let j=-4;j<=4;j++){
    tree(j*26,-33,6.75+(j+4)%3,j%2===0);
    tree(j*26+4,-55,8.12+(j+4)%2);
    tree(j*26-5,-55,5.71,true)
  }
  for(const [x,w] of [[-143,27],[-106,16],[-48,24],[9,35],[96,27]]){
    box(x,43,w,8,.032,.145,0x689551,grass);
    for(let i=0;i<3;i++){
      const u=x+(i-1)*w*.295;
      tree(u,43+.85*(i%2),6.24+abs(sin(u))*2.65,i===1)
    }
    lampPost(x+w/2+1,40,4.86)
  }
  for(const q of [-1,1]){
    lampPost(62+q*9,52,4.85);lampPost(62+q*9,67,4.85);
    for(let i=0;i<4;i++)tree(62+q*(19+i%2),52+6*i,6.8+.47*i);
    for(let i=0;i<3;i++)box(62+q*(10.3+2.6*i),56,.12,5.2,.039,.049,trim)
  }
  for(const {door} of gallery){
    for(const sign of [-1,1]){
      const x=door+5.3*sign;
      for(let i=0;i<3;i++){
        drum(x+i*1.76*sign,33,0,.83,.176,.16,graphite,bronze,7);
        drum(x+i*1.76*sign,33,.68,.742,.183,.179,lamp,light,7,1,false);
        diskHit(x+i*1.76*sign,33,.178,0,.83)
      }
    }
  }
  // Ochre trail: the bright way in, a continuous return path outside,
  // then narrow inlays leading across the shared doorways inside.
  fine(()=>{
    for(const s of [-1,1]){
      paint(62+s*3.7,54,.18,41,.048,brass,bronze);
      paint(-32,35+s*1.54,180,.18,.05,brass,bronze)
    }
    for(const x of [62,-18,-80])ring(x,35,.064,1.24,1.49,gold,bronze,24);
    for(let i=0;i<4;i++){
      const v=45+6*i;
      quad([61.3,.06,v],[62,.06,v-.57],[62.7,.06,v],[62,.06,v-.24],brass,bronze)
    }
    for(const x of [62,-18,-80])paint(x,23,.142,20,.089,brass,bronze);
    paint(48,13,28,.142,.089,brass,bronze);
    paint(34,6.5,.142,13,.089,brass,bronze);
    paint(-23,0,114,.142,.089,brass,bronze);
    paint(-49,-7.6,.14,15.16,.084,brass,bronze);
    paint(-46.5,-15.2,5,.14,.084,brass,bronze);
    for(const x of [-18,-80])paint(x,6.5,.142,13,.089,brass,bronze);
    for(const x of [-3,-32,-80])ring(x,0,.10,.65,.8,etched,light,18)
  })
}
function beaconHall(){
  const x=-135,z=11,r=15,n=32,edge=[];
  const surface=schools.roofShape(x,z,2*r,2*r,4.64,0);
  const ceiling=schools.roofShape(x,z,2*r,2*r,4.38,0);
  const tower=schools.roofShape(x,z,14,14,4.64,0);
  for(let i=0;i<n;i++){
    const a=twice*i/n,b=twice*(i+1)/n;
    const p=(a,y,R=r)=>pt(x,z,R,y,a);
    const A=p(a,0),B=p(b,0),h=t=>7.6-2.72*sin(t-.65);
    const U=p(a,h(a)),V=p(b,h(b)),P=[A[0],A[2]],Q=[B[0],B[2]];
    edge.push(P);
    const entry=i===7||i===8,low=entry?4:0;
    quad(p(a,low),U,V,p(b,low),i%9<3&&!entry?0x456069:plaster,i%9<3&&!entry?mirrorGlass:0);
    lineHit(P,Q,.47,low,(h(a)+h(b))*.5);
    quad(U,p(a,7.4,7),p(b,7.4,7),V,0x708857,grass);
    surface(U,p(a,7.4,7),p(b,7.4,7),V);
    rod(U,V,.17,trim,bronze);
    ceiling(p(a,4.4,r-.05),p(a,4.4,7),p(b,4.4,7),p(b,4.4,r-.05));
    tower(p(a,4.4,7),p(a,16.2,5.25),p(b,16.2,5.25),p(b,4.4,7));
    if(!(i%2))fine(()=>rod(p(a,4.36,6.9),p(a,16.2,5.156),.063,brass,bronze))
  }
  outline.push({edge,key:'a31804',color:'#b68c66'});
  // Looking up through the light well shows the central skylight.
  ring(x,z,4.14,7,r-.05,dark,galleryLight,n);
  ring(x,z,4.4,7,r-.05,dark,galleryLight,n);
  drum(x,z,4.14,4.4,7,7,etched,light,n,1,false);
  drum(x,z,4.4,16.2,7,5.25,plaster,0,n,1,false);
  diskHit(x,z,5.25,16.18,16.23);
  ring(x,z,16.18,2.5,5.25,brass,bronze,n);
  ring(x,z,16.18,0,2.5,0xc4e5fb,whiteLight,n);
  fine(()=>{
    const wall=y=>7-1.75*(y-4.4)/11.8;
    for(const y of [10.54,13.45]){
      drum(x,z,y,y+1.22,wall(y)+.069,wall(y+1.22)+.069,0x436775,mirrorGlass,n,1,false);
      drum(x,z,y+1.22,y+1.36,wall(y+1.22)+.14,wall(y+1.36)+.14,trim,bronze,n,1,false);
      for(let j=0;j<n;j++){
        const t=twice*j/n;
        rod(pt(x,z,wall(y)+.121,y,t),pt(x,z,wall(y+1.22)+.121,y+1.22,t),.09,brass,bronze)
      }
    }
  });
  ring(x,z,16.23,2.5,5.25,brass,bronze,n);
  ring(x,z,16.23,0,2.5,0x6fb1c7,mirrorGlass,n);
  for(let i=0;i<3;i++){
    const a=twice*i/3;
    rod(pt(x,z,4.7,16.21,a),[x,27.45,z],.27,brass,bronze,6,true)
  }
  ring(x,z,21.26,2.3,2.77,etched,light,20);
  drum(x,z,26.42,28.35,.41,.08,etched,light,8);
  fine(()=>{
    ring(x,z,.071,0,4.9,shadow,galleryLight,32,.54);
    ring(x,z,.084,4.55,4.71,brass,bronze,32,.54);
    ring(x,z,.09,0,2.11,patina,galleryLight,24);
    ring(x,z,.103,1.116,1.264,etched,light,24);
    ring(x,z,.101,0,1.107,dark,galleryLight,24);
    ring(x+.334,z-.287,.115,0,.239,etched,light,12)
  })
}
