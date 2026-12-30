// Colour and depth of the pool stay local to the building. Its boards,
// lights and water surface disappear with the hall when a parcel falls.
function basin(x,z,r,d,y,tint=0x1a809f){
  const k=d/r;
  drum(x,z,y,y+.36,r,r-.09,0xc5ddd9,0,32,k);
  ring(x,z,y+.38,0,r-.51,tint,water,32,k);
  ring(x,z,y+.402,r-.53,r-.22,0x9ee3ec,whiteLight,32,k);
  hit(x,z,r*2,d*2,y,y+.36,0,true)
}
// Sculpted cetaceans. Horizontal stations are tapered both in plan and in
// elevation, with a rounded forehead, a short beak and paired tail flukes.
function cetacean(F,u,h,v,s,dir,back=0x9adce1,belly=salt){
  const {p,beam}=F;
  const pt=(x,y,z)=>p(u+dir*x*s,h+y*s,v+z*s);
  const body=[[-1.41,.26,.021],[-1.13,.114,.109],[-.67,-.034,.214],
    [-.08,.014,.331],[.46,.124,.353],[.792,.187,.296],
    [.938,.174,.176],[.976,.079,.123],[1.12,.077,.072],[1.142,.089,.012]];
  function point(j,i){
    const [x,y,r]=body[j],t=twice*i/10;
    return pt(x,y+r*cos(t),.904*r*sin(t))
  }
  for(let j=1;j<body.length;j++)for(let i=0;i<10;i++){
    const c=i>=3&&i<7?belly:back;
    quad(point(j-1,i),point(j-1,i+1),point(j,i+1),point(j,i),c)
  }
  for(const t of [-1,1]){
    quad(pt(-1.21,.152,0),pt(-1.52,.375,t*.537),pt(-1.61,.363,.314*t),
      pt(-1.404,.224,0),back);
    quad(pt(.27,.028,t*.302),pt(-.287,-.309,t*.627),pt(-.33,-.273,t*.46),
      pt(.015,-.024,.253*t),back);
    beam([u+dir*s*.814,h+s*.162,v+s*t*.217],[u+dir*s*.822,h+s*.17,v+s*t*.262],
      s*.032,indigo,0,6)
  }
  if(back!==0xc9e8e6){
    quad(pt(-.624,.134,0),pt(-.774,.507,0),pt(-.505,.437,0),
      pt(-.13,.223,0),back);
    for(const side of [-1,1])quad(pt(.717,.071,.261*side),pt(.919,.067,.159*side),
      pt(1.111,.078,.069*side),pt(.848,.046,.223*side),indigo)
  }
}
// The same fountain plinth and original impact core carry this curved
// outer casting. Twist the cross sections through the jump to the beak.
function leaping(F,s,dir){
  const at=(u,h,v)=>F.p(u*s*dir,.44+h*s,v*s);
  const sections=[[.17,-.086,.117,-.61],[.036,.082,.27,-.539],
    [-.153,.279,.286,-.44],[-.273,.486,.32,-.226],[-.299,.792,.325,.065],
    [-.246,1.02,.311,.309],[-.137,1.203,.268,.66],[.001,1.327,.224,1.21],
    [.143,1.362,.186,1.399],[.218,1.363,.106,1.529],[.358,1.379,.081,1.484],
    [.416,1.386,.018,1.518]];
  const point=(i,j)=>{
    const [u,h,r,t]=sections[i],k=j*twice/10,m=r*cos(k);
    return at(u+m*cos(t),h-m*sin(t),r*sin(k))
  };
  for(let i=1;i<sections.length;i++)for(let j=0;j<10;j++){
    const c=j===0||j===9?0xc4e3e2:j===1||j===8?0x68acc2:0x467ea5;
    quad(point(i-1,j),point(i-1,j+1),point(i,j+1),point(i,j),c)
  }
  for(const d of [-1,1]){
    quad(at(-.265,.976,.267*d),at(-.216,.716,.548*d),
      at(-.112,.635,.606*d),at(-.049,.934,.252*d),0x476f98);
    quad(at(.106,.157,.084*d),at(.33,.112,.395*d),
      at(.41,.049,.413*d),at(.19,-.03,.021*d),0x5995b7);
    rod(at(.129,1.357,.18*d),at(.127,1.362,.207*d),.034*s,0x1b334f,0,7);
    rod(at(.131,1.369,.201*d),at(.13,1.372,.211*d),.012*s,salt,0,6)
  }
  quad(at(-.479,1.079,.025),at(-.781,.62,0),at(-.656,.668,0),at(-.523,.684,0),0x4879a1)
}
function gate(){
  const F=frame(80,134.1),{part,beam,p}=F;
  for(let side of [-1,1]){
    const u=side*11.2;
    for(let i=-3;i<=3;i++){
      const a=.44*i;
      beam([u,9.84,.13],[u+1.75*sin(a),10.15+cos(a)*1.39,.13],.255,i%2?salt:azure)
    }
    for(const dx of [8,13]){
      const x=80+side*dx;
      drum(x,130,.04,.43,.656,.593,0x377596,0,10);
      drum(x,130,.45,.593,.561,.491,0xffdaac,bronze,10);
      for(let i=0;i<7;i++){
        const a=twice*i/7;
        rod([x+.45*cos(a),.58,130+.45*sin(a)],[x+.414*cos(a),5.99,130+.414*sin(a)],.057,0x40abc0,0,4)
      }
    }
  }
  for(let i=-22;i<22;i++){
    const Y=k=>9.175+.61*sin(k*.61),l=i*.681,r=(i+1)*.681;
    quad(p(l,Y(i),.08),p(l,Y(i)+.651,.08),p(r,Y(i+1)+.651,.08),p(r,Y(i+1),.08),0x47a7ce);
    beam([l,Y(i+3)-.31,.24],[r,Y(i+4)-.31,.24],.105,salt,0,4)
  }
  cetacean(F,0,10.394,.52,3.19,-1,0xbce7e7);
  // Two bands of small ceramic shells lead to the central star. The
  // entrance arches and the ticket-hall aisles retain the same clearance.
  for(const side of [-1,1])for(let j=0;j<6;j++){
    const x=80+side*3.836,z=99.426+10.091*j;
    for(let k=0;k<7;k++){
      const arm=i=>pt(x,z,1.277,.109,PI+.217+.391*i);
      quad([x,.109,z],arm(k),arm(k+1),null,k%2===0?0x82c7d7:0x4f90ab)
    }
    ring(x,z,.123,.197,.265,0xe28e39,0,12)
  }
  for(let i=-3;i<=3;i++){
    const t=.363*i;
    beam([0,18,.114],[1.1*sin(t),18.27+1.04*cos(t),.114],.238,0x89cad6,0,5)
  }
  fine(()=>{
    // Orange-white striped shades on the two entrance wings.
    for(const k of [-1,1])for(let i=-2;i<=2;i++){
      const fx=k*31+i*5.7,v=i*.48*k;
      for(let j=-3;j<=3;j++)part(fx+.521*j,v+1.233,.522,.416,4.86,5.45,
        j%2?0xf4cf76:0xe5ede5)
    }
  })
}
function blueWindow(F,w,h,kind){
  const {part,solid,beam,band}=F;
  solid(0,-1.32,w,2.84,.127,.548,indigo);
  solid(0,-2.59,w,.29,.53,h,0x10556f);
  solid(0,-1.3,w,2.95,h-.43,h,0x143755);
  for(const s of [-1,1])solid(s*(w/2-.167),-1.23,.334,2.79,.515,h-.385,teal);
  hit(...F.at(0,.032),w,.129,.522,h-.315,F.a);
  band(0,.205,w-.23,h-.437,.081,0x77e4f2,whiteLight);
  band(0,.138,w-.36,.436,.072,0x559ad5,light);
  fine(()=>{
    const c=kind===1?0xea967b:0xc4eefe;
    const point=(u,y)=>F.p(u,y,-2.419);
    for(let i=0;i<7;i++){
      const u=((i+.5)/7-.5)*(w-.524),r=w*.055;
      quad(point(u+r*.136,h-.475),point(u+r*.915,h-.475),
        point(u-r*.862,1.144+.451*cos(i)),point(u-r*1.396,1.483),i%2?0x156387:0x1d6790);
      const k=i*.461,r0=r*.792;
      const y=h-.592+.086*cos(21*k);
      quad(F.p(u-r0,y,-2.37),F.p(u+r,y+.032,-2.37),F.p(u+r*.55,y-.063,-2.37),
        F.p(u-r0,y-.118,-2.37),i%2?0x407497:0x4599aa)
    }
    for(const side of [-1,1]){
      const u=side*(w/2-.285);
      part(u,.114,.147,.152,.513,h-.387,0x347e99);
      band(u,.212,.056,.804,h-1.586,0x5cb5da,light);
      band(u-side*.42,.213,.521,h-.292,.092,0xdce4d5)
    }
    // Small fish gather at the edges of the tank, in front of the wall
    // shadows but behind the highlights painted on the glass.
    for(let i=0;i<13;i++){
      const sign=i<7?-1:1,t=i%7,r=.104+.041*sin(i*4.33);
      const u=sign*w*(.29+.098*cos(i*17.1)),y=.92+.241*t+.327*sin(i)+max(0,h-4.65)*.23;
      const at=(a,b)=>F.p(u+sign*a*r,y+r*b,-.961-.052*t);
      quad(at(-2.24,0),at(.1,.916),at(1.466,0),at(.1,-.941),i%3?0x69d9ed:0xffc868,light);
      quad(at(1.312,0),at(2.435,.864),at(2.435,-.927),null,i%3?0x539ec1:0xf38b50)
    }
    for(const side of [-1,1]){
      const u=side*w*.352;
      for(let j=0;j<5;j++){
        const b=u+(j-2)*.352,y=1.136+.208*sin(j*3.67)+.267*cos(j*7.362);
        const l=F.p(b-.213,.519,-.378),r=F.p(b+.232,.519,-.397);
        const g=F.p(b-.118,y+.071,-.517),f=F.p(b+.097,y+.031,-.52);
        quad(l,g,f,r,0x31738a);
        quad(l,F.p(b-.047,.611,-.982),g,null,0x24607b);
        quad(r,f,F.p(b+.231,.52,-.929),null,0x205576);
        quad(g,F.p(b-.172,y+.253,-.699),f,null,j%2?0xff9e81:0x6cb473)
      }
    }
    if(kind===1){
      for(let i=-1;i<=1;i++){
        const u=i*w*.243,H=(.63+.103*cos(i*4))*h;
        const [x,z]=F.at(u,-1.28);
        drum(x,z,H-.12,H+.271,.651,.323,i?0xffbabb:0xc08fea,light,9);
        drum(x,z,H+.274,H+.336,.324,.093,0xffd2dc,whiteLight,9);
        for(let j=0;j<6;j++){
          const a=twice*j/6;
          beam([u+.487*cos(a),H-.12,-1.28+.48*sin(a)],
            [u+.368*cos(a-.7),H-1.053+.162*cos(j),-1.28+.34*sin(a-.7)],.034,c,light,4)
        }
      }
    }else{
      cetacean(F,-w*.04,h*.586,-1.33,min(w*.26,2.15),kind%2?-1:1,
        kind===0?0xc9e8e6:0x48869c);
    }
    for(let j=0;j<7;j++){
      const u=((j+.5)/7-.5)*(w-.76),y=1.087+.32*sin(j);
      beam([u,.54,-.682],[u+.089,y,-.742],.073,j%2?coral:kelp,0,4);
      for(let k=0;k<2;k++)beam([u,.643,-.694],[u+.249*(k?1:-1),y+.017,-.771],.049,
        j%2?0xf1a07e:0x63bf8d,0,4)
    }
    for(let i=0;i<13;i++){
      const u=sin(2.23*i)*w*.391,v=-.526-i%3*.184,y=.81+(i*3.6%1)*(h-1.55);
      quad(F.p(u-.047,y,v),F.p(u,y+.061,v),F.p(u+.047,y,v),
        F.p(u,y-.061,v),0x91e9fb,jet)
    }
  })
}
function shellWing(F,w,d,h,col,gap=5.4,sideDoors=false){
  const {at,solid,flat,a}=F;
  flat(0,0,w,d,.096,0xe2ded1,paver);
  for(const side of [-1,1]){
    portal(frame(...at(0,side*(d/2-.212)),a+(side>0?0:PI)),w,h,gap,col);
    if(sideDoors)
      portal(frame(...at(side*(w/2-.211),0),a-side*half),d-.88,h,gap,col);
    else solid(side*(w/2-.195),0,.39,d-.839,0,h,col,mirrorGlass)
  }
  solid(0,0,w+.03,d+.03,h,h+.24,salt)
}
function gallery(x,z,w,d,h,a,c,i){
  const F=frame(x,z,a),{solid,part,at,beam}=F;
  shellWing(F,w-1.16,d-1.16,h,c,5.2,true);
  for(const k of [-1,1]){
    // Display bays flank a full-width cross aisle, accessible from any side.
    const span=min(12,(w-9.37)*.5);
    blueWindow(frame(...at(k*(w*.25+1.26),-d*.5+4.37),a),span,min(4.62,h*.49),i%3);
    solid(k*(w*.25+1.26),d*.5-3.62,span,1.04,.091,.585,0x71a0a4);
    part(k*(w*.25+1.26),d*.5-3.62,span+.064,1.144,.588,.682,salt)
  }
  fine(()=>{
    for(let j=-1;j<=1;j++){
      const u=j*min(5,w*.186),y=min(5.48,h-.49);
      for(let i=0;i<6;i++){
        const p=k=>[u+2.26*cos(k*PI/3),y,2.26*sin(k*PI/3)];
        beam(p(i),p(i+1),.084,0xafe3f1,whiteLight,4)
      }
      beam([u,y,0],[u,h,0],.057,granite,0,4);
      for(const k of [-1,1])beam([u,y,k*1.91],[u,h,k*1.91],.052,granite,0,4)
    }
  })
}
function rotunda(x,z,r,k,h){
  const R=r*.93,n=32;
  // The south opening is centred on a complete facet, not on a shared
  // edge. The two smaller halls also have a through route to the east.
  for(let j=0;j<n;j++){
    const A=(j-.5)*twice/n,B=A+twice/n;
    const ax=x+R*cos(A),az=z+k*R*sin(A),dx=x+R*cos(B)-ax,dz=z+k*R*sin(B)-az;
    const X=ax+dx/2,Z=az+dz/2,a=atan2(dz,dx),w=hypot(dx,dz);
    const opening=j===0||j===8||r<16&&(j===1||j===7);
    const y=opening?4.53:0;
    block(X,Z,w+.018,.452,y,h,0x35879d,mirrorGlass,a);
    box(X,Z,w+.13,.62,h-.94,h-.595,salt,0,a);
    box(ax,az,.314,.719,0,h-.58,0xb8dedc,0,a);
    if(!opening)continue;
    box(X,Z,w+.1,.924,y-.101,y+.217,0xdfecdd,0,a);
    if(j===0||j===8)box(X,Z,w+.61,1.32,y+.232,y+.327,0x95ebee,light,a)
  }
  ring(x,z,.096,0,R,0xc6d5d2,paver,n,k);
  ring(x,z,.106,R*.81,R*.823,0x5da1ae,0,n,k);
  // Raised roof bands reserve only the actual upper volume.
  for(const [H,b] of [[2,1],[5.94,.89],[10,.56],[11.65,.25]])
    hit(x,z,r*b*2,r*b*2*k,h-.04,h+H,0,true);
  if(r>40)theatre(x,z);
  else if(r>20)seaLion(x,z);
  else{
    blueWindow(frame(x,z-4.74),11.6,5.56,1);
    for(const side of [-1,1]){
      block(x+side*6,z+4.42,4.6,.74,.04,.503,salt);
      box(x+side*6,z+4.8,4.6,.126,.505,1.036,azure)
    }
  }
}
function seaLion(x,z){
  const F=frame(x,z),{solid,part,p,beam}=F;
  basin(x,z-1.78,10.92,6.24,.102);
  for(let j=-6;j<=6;j++){
    const u=j*1.96;
    solid(u,-11.64,1.95,.47,.096,5.9+1.12*cos(j*.73),
      [0x89cac0,0xc36d41,0x6babab,0xcdad75][(j+6)%4])
  }
  for(const k of [-1,1]){
    solid(k*8.65,7.73,10.13,1.33,.107,.577,azure);
    solid(k*8.65,9.23,10.13,1.33,.106,.85,indigo)
  }
  for(let i=0;i<16;i++){
    const at=j=>[cos(j*PI/8)*2.16,3.83+sin(j*PI/8)*2.16,-11.06];
    beam(at(i),at(i+1),.32,(i+1)%4<2?coral:salt)
  }
  for(let j=0;j<3;j++){
    const u=(j-1)*4.59;
    drum(x+u,z-4.2,.383,1.11,1.184,.957,salt,0,10);
    diskHit(x+u,z-4.2,1.12,.383,1.13);
    rod(p(u-.42,1.147,-4.2),p(u,2.26,-4.2),.487,0x445462,0,8);
    drum(x+u,z-4.2,2.19,2.707,.359,.287,0x566370,0,8);
    beam([u,2.603,-4.2],[u,2.657,-3.798],.178,0xced6be);
    beam([u,2.738,-3.761],[u,3.318,-3.761],.308,[coral,gold,azure][j],0,8);
    for(const k of [-1,1])
      beam([u,1.892,-4.2],[u+k*.873,1.28,-3.97],.161,0x34444c)
  }
}
function theatre(x,z){
  const F=frame(x,z),{p,solid,part,beam}=F,deck=5.16;
  // Ground-floor viewing windows either side of the main aisle.
  solid(0,-4,60,48,deck-.41,deck,0xb8c8ca);
  for(const side of [-1,1]){
    for(const v of [-17.82,-1.71,14.4]){
      blueWindow(frame(x+side*15,z+v,side*half),13.23,4.65,v<0?0:2);
      solid(side*27,v,.7,.71,.067,deck-.406,salt);
      part(side*6,v,1.17,12.55,deck-.47,deck-.4,0x96e5f3,whiteLight)
    }
    solid(side*29.94,-4,.137,48,deck,deck+1.094,0x728e9c,mirrorGlass);
    solid(side*17.04,19.94,25.86,.137,deck,deck+1.094,0x728e9c,mirrorGlass);
    solid(side*17.04,-27.94,25.86,.137,deck,deck+1.094,0x728e9c,mirrorGlass)
  }
  solid(0,-27.94,8.25,.137,deck,deck+1.094,0x728e9c,mirrorGlass);
  fine(()=>{
    // Recessed ceiling ribs and bands in front of the six observation windows.
    for(const k of [-1,1])for(const v of [-17.82,-1.71,14.4]){
      for(const n of [8,11.18,14.22]){
        part(k*n,v,.546,13.84,deck-.592,deck-.418,0x204561);
        part(k*n,v,.113,13.568,deck-.625,deck-.581,0xc5f0fa,whiteLight)
      }
      F.flat(k*12.794,v,.274,14.556,.113,0x6d9da8);
      F.flat(k*13.099,v,.073,14.556,.117,0x41718b)
    }
  });
  flight(frame(x,z+27.04,PI),7.93,14.08,.096,deck);
  for(let i=-4;i<=4;i++){
    const t=i*PI/20;
    const sideX=23.2*sin(t),sideZ=-19.22-4.17*cos(t);
    const h=deck+5.269+2.413*cos(t*4);
    solid(sideX,sideZ,3.69,1.82,deck,h,i%2?0x447db7:0x3e8bb4);
    part(sideX,sideZ-.1,3.764,2,h,h+.273,0xc7eff6)
  }
  basin(x,z-7.25,18.937,10.412,deck+.013);
  fine(()=>{
    // An abstract sunrise over layered waves. The open sectors on both
    // sides of the pool let the audience see the full arched backdrop.
    const stage=(u,y,v=0)=>p(u,deck+y,-21.145+.0147*u*u+v);
    for(let i=0;i<36;i++){
      const t=i*PI/18,T=(i+1)*PI/18;
      quad(stage(2.138*cos(t),4.016+2.138*sin(t)),stage(2.138*cos(T),4.016+2.138*sin(T)),
        stage(0,4.016),null,0xffbb5d,light);
      const a=(i-18)*.806,b=a+.806;
      for(let j=0;j<3;j++){
        const high=u=>1.913+.568*sin(u*.636+j*.576)+.764*j;
        const f=(u,delta)=>stage(u,high(u)+delta,.176-j*.055);
        quad(f(a,.091),f(b,.091),f(b,-1.14),f(a,-1.14),[0x2a6c9d,0x3895ad,0x78d0e2][j]);
        quad(f(a,.184),f(b,.184),f(b,.091),f(a,.091),j===2?0xe6eee0:0x96cedf,light)
      }
    }
    for(let i=0;i<32;i++){
      const A=i*PI/16,B=(i+1)*PI/16;
      const xyz=(a,r,h)=>[r*cos(a),h,r*sin(a)-5.176];
      beam(xyz(A,16.37,17.344),xyz(B,16.37,17.344),.223,salt,0,5);
      beam(xyz(A,16.37,17.136),xyz(B,16.37,17.136),.121,0x81e2ed,whiteLight,5);
      if(i%2===0){
        beam(xyz(A,16.37,17.344),xyz(A,16.37,24.763),.071,granite,0,4);
        beam(xyz(A,16.37,17.258),xyz(A,15.717,16.626),.304,granite,0,6);
        beam(xyz(A,15.71,16.635),xyz(A,15.647,16.563),.313,0xffe6bb,whiteLight,6)
      }
    }
  });
  // Three banks of stands, split into blocks by the entry and side aisles.
  for(const side of [-1,1]){
    for(let j=0;j<7;j++){
      const y=deck+.314*j,v=6.45+1.27*j;
      solid(side*12.78,v,16.91,1.26,deck,y+.37,0x9eaaa9);
      solid(side*12.78,v+.48,16.91,.28,y+.362,y+.98,
        j%3===1?0x236aa1:0x319ac0);
      solid(side*(20.76+1.071*j),-6.58,1.064,20.41,deck,y+.365,0x98a7a9);
      solid(side*(21.17+1.071*j),-6.58,.182,20.41,y+.36,y+.962,
        j%3===2?0x257799:0x50a1b3);
      fine(()=>{
        for(let i=0;i<18;i++){
          part(side*(4.99+i*.919),v,.732,.621,y+.346,y+.476,
            (i+j*3)%9===0?coral:0x5ba9cb);
          F.band(side*(4.99+i*.919),v+.326,.726,y+.487,.54,(i+2*j)%8?0x54bdd4:0xffa05e)
        }
        for(let i=0;i<19;i++)
          part(side*(20.72+1.071*j),-15.92+i*1.019,.579,.846,y+.368,y+.464,0x4896bf)
      })
    }
    for(let i=0;i<5;i++){
      const u=side*(3.1+2.43*i),Y=deck+2.5+sin(i);
      beam([u,deck+.39,-13],[u,Y,-13],.08,0x97f1fb,jet);
      beam([u,Y,-13],[u-side*.436,Y+.683,-12.4],.066,0x97f1fb,jet)
    }
    for(const v of [-15,0,15]){
      beam([side*26,deck+7.88,v],[side*26,deck+11,v],.092,indigo);
      beam([side*26,deck+8.06,v],[side*24.9,deck+7.62,v],.344,0xffedc8,whiteLight)
    }
  }
  cetacean(F,-6,deck+1.18,-6.5,2.53,1);
  cetacean(F,5.1,deck+1.03,-7.5,2.256,-1,0x47859f);
  for(let j=0;j<6;j++){
    const y=deck+.49;
    beam([-5.64,y,-7.25+j*.327],[4.26,y,-7.25+j*.327],.054,0x82c3d3,jet,4)
  }
}
// The spiral tubes flank a real switchback stair. Feet reach the blue
// lookout on the last landing, with rails separating it from the chutes.
function flume(x,z){
  const F=frame(x,z),{solid,part,at,beam}=F;
  const W=3.594,D=4.224,L=2.288,A=(D+L)*.5,top=13.482;
  const level=j=>.484+(top-.484)*j/6;
  solid(0,0,7.577,8.651,.079,.484,0xb6cfce);
  for(const s of [-1,1]){
    solid(s*(W-.188),0,.378,2*D,.412,top,0x357496,mirrorGlass);
    for(const t of [-1,1])
      solid(s*(W-.233),t*(D-.243),.552,.552,.425,top+3.147,salt);
    for(let j=1;j<=6;j++)
      part(s*W,0,.356,2*D+.168,level(j)-.248,level(j)+.057,j%2?azure:salt)
  }
  for(let j=0;j<6;j++){
    const dir=j%2?-1:1,Y=level(j+1);
    flight(frame(...at(-1.75*dir,0),dir<0?PI:0),2.29,2*L,level(j),Y);
    solid(0,dir*A,W*2-.54,D-L,Y-.198,Y,0x8cbaad);
    solid(0,dir*(D-.045),W*2-.681,.117,Y,Y+1.023,0x4c94aa,mirrorGlass);
    part(0,dir*D,W*2-.589,.183,Y+1.016,Y+1.122,0xffc368);
    fine(()=>{
      part(0,dir*A,W*2-1.45,.157,Y-.273,Y-.189,0xe2f3ef,whiteLight);
      for(const s of [-1,1])part(1.61*s,dir*D,.096,.141,Y+.018,Y+1.033,salt)
    })
  }
  solid(-1.518,0,4.152,2*L,top-.212,top,salt);
  solid(3.296,0,.595,2*L,top-.212,top,salt);
  // The top apron starts behind the first two treads of the final flight.
  solid(-1.518,A,4.152,D-L,top-.212,top,salt);
  solid(2.076,A+.217,3.036,D-L-.434,top-.212,top,salt);
  for(const s of [-1,1]){
    solid(s*(W-.172),0,.169,2*L,top,top+1.135,azure,mirrorGlass);
    solid(5.228*s,1.527,3.252,5.401,top-.204,top,salt);
    for(const t of [-1,1])
      solid(5.187*s,1.527+2.667*t,3.27,.125,top,top+1.144,teal,mirrorGlass);
    solid(6.812*s,1.527,.143,5.4,top,top+1.154,teal,mirrorGlass);
    beam([6.814*s,top+1.187,-1.187],[6.814*s,top+1.187,4.216],.091,0xf8a34f);
    beam([.125,top+4.554,-4.327],[s*4.156,top+3.021,-4.327],.16,salt);
    quad(F.p(0,top+4.554,-4.302),F.p(0,top+4.554,4.302),
      F.p(s*4.156,top+3.022,4.302),F.p(s*4.156,top+3.022,-4.302),s>0?teal:0x358fb9)
  }
  solid(0,D-.062,2*W-.539,.157,top,top+1.137,azure,mirrorGlass);
  // Shared radial cross-sections avoid a visible break at every joint.
  // Both runs stay overhead at the north/south stair approaches and drop
  // into the water only at the outer east and west mouths.
  for(const s of [-1,1]){
    const pt=(i,k,r=.756)=>{
      const t=i*.5,a=t*.243,b=k*PI/4,R=8+t*.17+r*cos(b);
      const y=13.2-.17*t-.305*max(0,t-59);
      return [x+s*R*cos(a),y+r*sin(b),z+s*R*sin(a)]
    };
    for(let j=0;j<128;j++)for(let i=0;i<8;i++){
      const c=i===1?0xffe68a:s>0?0xf57b35:0xfcc24a;
      quad(pt(j,i),pt(j+1,i),pt(j+1,i+1),pt(j,i+1),c)
    }
    fine(()=>{
      for(let j=0;j<=128;j+=8){
        const a=max(0,j-.047),b=min(128,j+.047);
        for(let i=0;i<8;i++)
          quad(pt(a,i,.81),pt(b,i,.81),pt(b,i+1,.81),pt(a,i+1,.81),0xe4cdb1)
      }
      for(let i=0;i<8;i++){
        quad(pt(128,i,.789),pt(128,i+1,.789),pt(128,i+1,.562),pt(128,i,.562),salt);
        quad(pt(128,i,.562),pt(128,i+1,.562),pt(128,0,0),null,indigo)
      }
      for(let i=0;i<5;i++){
        const t=PI*i+PI*.244,r=8+t*.17/.243,u=r*cos(t)*s,v=r*sin(t)*s,y=13.2-.17*t/.243;
        beam([u,.41,v],[u,y-.561,v],.145,0x609aa2,0,6);
        beam([u,1.74,v],[u*.35,4.44,v*.35],.094,0x6a95a6,0,5)
      }
    })
  }
}
function lobby(){
  const F=frame(-78,-47),{solid,part,at}=F;
  portal(frame(-78,-41.24),39,8.95,10.08,0x2a7898);
  for(const k of [-1,1]){
    solid(k*18.96,2.893,.49,5.65,.069,9.21,azure,mirrorGlass);
    part(k*11.82,5.98,12.68,.92,4.816,5.37,azure);
    solid(k*10.56,3.87,5.73,1.56,.08,1.278,0x267092);
    part(k*10.56,3.87,5.92,1.69,1.244,1.372,0xe8ebde)
  }
  solid(0,3.02,39,6.4,8.951,9.33,salt);
  cetacean(F,0,7.11,6.63,3.69,1);
  for(let i=-11;i<=11;i++){
    const u=1.67*i;
    part(u,6.09,1.663,.52,8.86,9.58,i%3?0x3f92a3:azure)
  }
}
function booth(x,z,a){
  const F=frame(x,z,a),{solid,part,at}=F;
  shellWing(F,33,15,7.66,0x609eae,4.28);
  for(const k of [-1,1]){
    solid(k*9.56,0,8.6,1.04,.093,1.083,0x357686);
    part(k*9.56,0,8.86,1.133,1.083,1.233,salt);
    for(let j=-1;j<=1;j++){
      part(k*9.56+j*2.37,0,.844,.29,1.233,1.84,indigo);
      part(k*9.56+j*2.37,.152,.69,.033,1.319,1.79,azure,light)
    }
  }
}
// A through arcade follows the inner edge of the circular square. The
// offset stair runs beside the shop counter. Its rear landing is open
// onto the mezzanine and leaves the two ground-floor doors aligned.
function poolShop(x,z,a,h,i){
  const F=frame(x,z,a),{part,solid,at,band}=F,w=26.16,d=18.25,y=4.46;
  const awning=[0xd67c4c,0x4c9085,0xa85543,0xcda466][i%4];
  shellWing(F,w,d,h,0x665b57,5.54);
  solid(-3.72,0,w-7.44,d-.92,y-.222,y,0xd8cebd);
  solid(9.21,-7.34,7.15,2.707,y-.222,y,0xd8cebd);
  solid(5.61,1.34,.112,14.73,y,y+1.091,teal,mirrorGlass);
  flight(frame(...at(8.4,0),a+PI),3.88,12.02,.096,y);
  for(const Y of [.096,y]){
    solid(-7.85,-1.12,2.64,7.43,Y,Y+.917,0x93694b);
    part(-7.85,-1.12,2.88,7.694,Y+.918,Y+1.076,salt);
    solid(-12.01,-1.05,.91,11.89,Y,Y+2.96,0x51616e);
    for(let j=0;j<3;j++)
      part(-11.59,-1.04,.766,11.82,Y+.49+j*.921,Y+.578+j*.921,awning);
    fine(()=>{
      for(let k=0;k<4;k++){
        const u=-8.21+(k%2)*.949,v=-3.73+1.57*k;
        part(u,v,.603,.643,Y+1.09,Y+1.663,k%2?teal:awning)
      }
    })
  }
  for(let side of [-1,1]){
    part(side*7.68,9.48,8.77,1.7,3.84,4.093,awning);
    band(side*7.68,10.337,8.72,3.66,.19,salt);
    for(let j=0;j<4;j++)part(side*(3.89+2.53*j),9.181,.163,.242,4.59,h-.173,0xc4b7a0)
  }
  part(0,9.368,w-.12,.763,4.214,4.611,0xf1dabe);
  part(0,9.354,w-.14,.728,h-.346,h+.141,i%2?0x93c6c0:0xf2e4c8);
  for(const s of [-1,1]){
    // A coloured storefront band and one painted oculus shared by the
    // two floors. Keep all jambs clear of the inner path to the stair.
    part(s*7.537,9.203,8.462,.251,2.974,3.843,awning);
    band(s*7.537,9.343,8.373,3.018,.093,0xffdb9a,light);
    part(s*7.693,9.181,8.626,.186,.123,.679,i%2?0xb9a18b:0x897064);
    fine(()=>{
      for(let j=0;j<6;j++){
        part(s*(4.024+1.482*j),9.709,.214,1.302,3.657,3.828,salt);
        band(s*(4.024+1.482*j),10.39,.201,3.561,.286,awning)
      }
      for(let j=0;j<3;j++)part(s*(4.26+3.127*j),9.457,.131,.137,.172,3.461,0xbda583)
    })
  }
  fine(()=>{
    const o=(j,r)=>F.p(r*cos(PI*j/12),5.923+r*sin(PI*j/12),9.413);
    for(let j=0;j<24;j++){
      quad(o(j,1.163),o(j+1,1.163),o(j+1,.958),o(j,.958),j%6<3?salt:awning);
      quad(o(j,.95),o(j+1,.95),o(j,0),null,teal)
    }
  })
}
function quay(x,z,w,a,i){
  mallInteriors.space(x,z,w,18.73,{a,levels:3,step:4.92,portal:6.1,
    tint:0x567682,trim:0xd8b995,roof:0x6e7279});
  const {part,band}=frame(x,z,a);
  const bays=max(2,round(w/12));
  for(const side of [-1,1])for(let j=0;j<bays;j++){
    const span=w/bays,u=span*(j+.5)-w/2;
    const c=[0x9e4b40,0x30736e,0xb48243,0x415568][(i+j)%4];
    part(u,9.785*side,span-.21,1.567,4.15,4.471,c);
    band(u,10.587*side,span-.26,4.188,.069,0xffd48d,light);
    part(u,9.47*side,span-.42,.34,9.71,10.043,salt)
  }
}
function arrivalHall(F,W,D,u,v,Y){
  const {part,at,beam,flat}=F;
  // The blue band starts just beyond the threshold and turns towards
  // the reception desk. Recessed strips keep the stair clear above.
  for(const s of [-1,1]){
    flat(s*2.77,0,.281,D*2-.992,.114,0x496575);
    flat(s*3.061,0,.109,D*2-.992,.114,0xb58c50);
    flat(s*(W-1.53),0,.248,D*2-1.51,.114,0x8c867a);
    for(const r of [-1,1]){
      flat(s*(W*.5+1.199),r*(D-1.442),W-4.177,.192,.114,0x8c867a);
      const x=s<0?-W*.591:W/2+3.776,z=r*D*.541,w=s<0?W*.682:W-9.254;
      part(x,z,w,D*.659,Y-.271,Y-.223,0xb5a28c);
      for(let j=-2;j<=2;j++)part(x+j*w*.179,z,.144,D*.551,Y-.317,Y-.268,0xffe4b7,whiteLight)
    }
  }
  flat(u,v,4.763,7.317,.138,0x5c7880);
  flat(u,v,4.394,6.973,.151,0x7d8d8a);
  const G=frame(...at(u,v),F.a-half);
  for(let j=0;j<21;j++){
    const q=(j-10)*.217;
    G.part(q,1.457,.14,.103,.187,.81,j%3===0?0x9a633b:0xab794d);
    G.part(q,-3.381,.097,.186,.111,Y-.419,0x815837)
  }
  G.part(0,-3.141,4.626,.205,1.306,2.708,0x346b7d);
  for(let j=0;j<14;j++){
    const t=j*.288-1.851;
    G.band(t,-3.016,.135,1.512,.533+.373*sin(t*2.295),0x96c4ce,light)
  }
  G.part(0,.06,6.473,2.833,Y-.671,Y-.22,0x715447);
  G.part(0,.06,6.294,2.687,Y-.734,Y-.653,0xffe4b0,whiteLight);
  G.part(0,.06,5.823,2.314,Y-.812,Y-.73,0xb68c59);
  for(let j=-1;j<=1;j++){
    const u=j*1.768,[x,z]=G.at(u,.752);
    G.beam([u,Y-.782,.752],[u,Y-1.602,.752],.027,granite,0,4);
    drum(x,z,Y-1.864,Y-1.586,.314,.051,0xc08d50,0,8);
    drum(x,z,Y-1.937,Y-1.853,.227,.267,0xffedbd,whiteLight,8)
  }
  // A plant and a pair of desk folders sit within the existing counter.
  const [x,z]=at(u+.748,v+1.778);
  drum(x,z,1.013,1.346,.155,.219,0xdfcda1,0,7);
  for(let i=0;i<11;i++){
    const a=i*2.381,r=.223+.196*sin(i*.643);
    beam([u+.748,1.298,v+1.778],[u+.748+r*cos(a),1.559+.13*cos(i),v+1.778+r*sin(a)],
      .086,i%2?0x74a94b:0x498255,0,4)
  }
  for(let j=0;j<2;j++)part(u+.622,-6.591+j*.36,.441,.254,1.014,1.105,j?coral:salt)
}
function officeWing(x,z,w,d,a,n){
  const F=frame(x,z,a),{solid,part,at}=F,stone=0xeadfc9,sky=0x7596ab;
  const W=w*.5,D=d*.5,X=5.61,L=5.418,g=2.126;
  const level=j=>j===0?.092:4.8+(j-1)*3.95;
  F.flat(0,0,w-.14,d-.14,.096,0xd1c9bd,paver);
  for(let j=0;j<n;j++){
    const y=level(j),Y=level(j+1),H=Y-y;
    if(j){
      const left=W+X-g,right=W-X-g;
      solid(-W+left/2,0,left,d-.339,y-.183,y,0xd8d1c2);
      solid(W-right/2,0,right,d-.339,y-.183,y,0xd8d1c2);
      for(const s of [-1,1])
        solid(X,s*(D+L-.17)*.5,2*g,D-L-.17,y-.183,y,0xd8d1c2)
    }
    if(j+1<n)flight(frame(...at(X,0),a),3.945,2*L,y,Y);
    for(let k=0;k<4;k++){
      const R=k%2?D:W,Z=k%2?W:D;
      const G=frame(...at(sin(k*half)*(Z-.21),cos(k*half)*(Z-.21)),a-k*half);
      if(!j){
        portal(G,2*R-.41,H,7.18,0x496b78,stone,mirrorGlass,y);
        if(k===0||k===3)fine(()=>{
          G.part(0,1.578,12.31,3.058,3.799,4.05,0x3e5258);
          G.part(0,3.091,12.622,.39,3.784,4.327,stone);
          G.band(0,3.31,12.098,3.856,.077,0xffe8b0,whiteLight);
          for(const q of [-1,1]){
            G.part(4.858*q,.079,1.521,.42,.036,4.576,0xccbda4);
            G.part(4.719*q,.327,.241,.164,.46,3.412,0x68777d);
            G.band(4.719*q,.426,.133,.521,2.824,0xffe7b0,light)
          }
          for(let j=0;j<18;j++)G.part((j-8.5)*.619,1.68,.114,2.28,3.667,3.8,j%3?0x836645:0xffdfab,j%3?0:light)
        });
        continue
      }
      const glassBand=[2,3,4,8,9,10,14,15].includes(j);
      const gap=n>10&&(
        k===0&&(j===3||j===4||j===11||j===12)||
        k===3&&(j===6||j===7||j===14||j===15)||
        k===1&&(j===9||j===10));
      const split=gap?(j<8?-1:1)*R*.42:0,span=gap?7.17:0;
      const wing=(l,r)=>{
        if(r-l<.01)return;
        const u=(l+r)/2,b=r-l;
        G.solid(u,0,b,.412,y,Y,glassBand?sky:stone,glassBand?mirrorGlass:0);
        if(!glassBand){
          const count=max(1,round(b/2.86));
          for(let i=0;i<count;i++){
            const t=l+(i+.5)*b/count;
            G.part(t,.227,1.193,.083,y+.661,Y-.622,0x506771,mirrorGlass);
            G.part(t,.296,1.283,.241,y+.563,y+.681,0xf3e9d6)
          }
        }else G.part(u,.223,b-.034,.084,y+.106,y+.277,0x9cbdc8);
      };
      if(gap){
        wing(-R+.034,split-span/2);wing(split+span/2,R-.034);
        G.solid(split,-4.15,span,.317,y,Y,0x3c525f,pane);
        for(const t of [-1,1])
          G.solid(split+t*(span/2-.081),-2.02,.164,4.27,y,Y,stone);
        G.solid(split,.022,span,.127,y,y+1.014,0x829ba4,mirrorGlass);
        G.part(split,.021,span+.076,.152,y+1.009,y+1.084,granite);
        G.part(split,-.493,span-.241,.349,Y-.283,Y-.181,0xffe9b5,light)
      }else wing(-R+.031,R-.031);
      if(n>10&&(k===0||k===1||k===3)){
        // Offset the ends of each window ribbon and return the cladding
        // around the outside corner. The dark cut-outs stay open.
        const side=j<5||j>=9&&j<=12?1:-1;
        const end=k===0?side:k===1?-1:1,depth=glassBand?6.56:7.95;
        const u=end*(R-depth/2-.064);
        if(!gap||abs(u-split)>(depth+span)/2+.051)fine(()=>{
          if(glassBand){
            G.part(u,.346,depth,.28,y-.049,Y-.057,stone);
            for(const m of [-1,0,1])
              G.part(u+m*1.991,.508,.818,.098,y+.652,Y-.543,0x4a6374,mirrorGlass)
          }else{
            G.part(u,.482,depth,.256,y-.115,Y-.124,0x668c9d,mirrorGlass);
            G.part(u,.638,depth,.088,y+.129,y+.241,0xb3cccf);
            for(const m of [-1,0,1])
              G.part(u+m*2.134,.652,.101,.098,y+.258,Y-.243,0x425b62)
          }
        })
      }
      G.part(0,-.166,2*R-.48,.159,y+.256,y+.473,0x677686)
    }
    // A central desk and a freestanding partition keep both stair
    // landings, the western gallery and the street-level cross axis open.
    const u=-7.46,v=j?1.36:-5.483;
    solid(u,v,2.87,4.916,y,y+.793,j%2?0x926947:0x607784);
    part(u,v,3.153,5.113,y+.788,y+.918,0xe4d9b9);
    solid(u-3.73,v,.526,6.889,y,Y-.197,0x586e77);
    if(j%2===0)part(u-3.434,v,.084,4.962,y+.93,y+2.163,0xa9c4c7);
    fine(()=>{
      if(!j)arrivalHall(F,W,D,u,v,Y);
      for(let k=0;k<3;k++){
        part(u-.514,v+1.487*(k-1),.184,.745,y+.931,y+1.462,0x273649);
        part(u-.411,v+1.487*(k-1),.039,.693,y+.986,y+1.388,0x7eabb6,light)
      }
      for(const side of [-1,1])
        part(-1.5,side*8.25,12.1,.212,Y-.257,Y-.216,0xffebce,whiteLight)
    })
  }
  const top=level(n);
  solid(0,0,w+.13,d+.13,top-.174,top+.336,stone);
  solid(-2,-3,13,9,top+.34,top+2.967,0x758185,lattice);
  part(-2,-3,13.61,9.61,top+2.961,top+3.31,salt);
  if(n>10)fine(()=>{
    part(-2,-3,13.298,9.247,top+.126,top+3.156,stone);
    for(let j=0;j<7;j++)part(-7.156+1.713*j,1.744,.763,.248,top+.575,top+2.662,0x546c77,mirrorGlass)
  })
}
function apartment(x,z,h,a,i){
  const F=frame(x,z,a),{part,solid}=F;
  const c=[0x93a9a2,0xcabab0,0xafbeb2,0xb2bfb3][i];
  mallInteriors.space(x,z,32,27,{a,levels:2,step:4.96,portal:5.672,
    tint:0x456471,trim:0xf2deb8,roof:0x838889});
  solid(0,0,31.34,26.49,10.08,h,c,balcony);
  for(const k of [-1,1])for(const t of [-1,1]){
    part(k*11.36,t*13.414,5.28,.98,10.3,h,0x596e72,balcony);
    part(k*14.07,t*13.494,.49,1.129,10.078,h+.731,salt);
    fine(()=>{
      for(let y=13.33;y<h-.51;y+=3.27)
        part(k*11.36,t*13.537,5.97,1.172,y-.245,y+.037,salt)
    })
  }
  solid(0,0,32.699,27.624,h,h+.58,0x609698);
  solid(0,0,9.284,13.17,h+.58,h+3.06,0x617177,office)
}
const ocean={gate,booth,rotunda,flume,lobby,gallery,poolShop,quay,officeWing,apartment,leaping:(x,z,s,dir)=>leaping(frame(x,z),s,dir)};
