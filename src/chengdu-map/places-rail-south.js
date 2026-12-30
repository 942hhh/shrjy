// Both concourses use a live clock and simple light rows. The illuminated
// strips have no destinations or scheduled departures.
function railBoard(x,z,y,w,h,ceiling){
  const y0=y-h*.5;
  block(x,z,w,.32,y0,y+h*.5,0x21363e);
  for(const s of [-1,1])
    rod([x+s*w*.39,y+h*.5,z],[x+s*w*.39,ceiling,z],.067,carbon);
  const r=.38*h;
  for(const k of [-1,1]){
    const pane=z+k*.181,at=(u,v)=>[x+k*u,y+v,pane];
    quad(at(-r,-r),at(r,-r),at(r,r),at(-r,r),cream,239);
    fine(()=>{
      for(const s of [-1,1])for(let i=0;i<5;i++){
        const j=y0+h*(.13+i*.18),c=i===4?0xe7ab43:(s<0?0x77d7da:0x9dd480);
        for(const [t,d] of [[.19,.081],[.336,.132],[.444,.043]]){
          const width=w*d*(.82+.15*sin(i*3.76+s*4+t*31));
          schools.trim(x+s*t*w,pane,width,j,h*.054,c,light)
        }
      }
    })
  }
}
function railChairs(x,z,w,y,tone=0x256083){
  // A shared pair of contacts per double row keeps the aisle clear.
  block(x,z,w,1.36,y,y+.44,tone);
  block(x,z,w,.18,y+.44,y+1.02,tone);
  fine(()=>{
    const n=round(w/.78);
    for(let j=0;j<=n;j++){
      const u=x+w*(j/n-.5);
      box(u,z,.043,1.44,y+.44,y+.49,silver,bronze);
      box(u,z,.043,.21,y+.49,y+1.025,silver)
    }
    box(x,z,w,.206,y+1.027,y+1.077,0xacc4c4)
  })
}
function railGates(x,z,y,n){
  for(let i=0;i<n;i++){
    const u=x+1.76*(i-(n-1)/2);
    block(u,z,.41,1.67,y,y+.89,0x637984);
    box(u,z,.435,1.71,y+.89,y+1.025,0xc9d8dd,bronze);
    box(u,z+.54,.27,.45,y+1.025,y+1.054,carbon);
    box(u,z+.866,.19,.028,y+.55,y+.74,0x67d986,light)
  }
}

// A stair pictogram and an up/down arrow can be read from the aisle
// without adding a destination name or a line number to the building.
function railStairIcon(x,z,y,a,w,dir){
  const c=cos(a),s=sin(a),Y=y+3.81;
  const p=(u,h,d)=>[x+c*u-s*d,Y+h,z+s*u+c*d];
  block(x,z,w,.23,Y-.69,Y+.69,0x1d3947,0,a);
  for(const k of [-1,1]){
    const u=k*(w*.5-.09);
    block(x+c*u,z+s*u,.14,.17,y,Y-.69,silver,0,a);
    const line=(l,b,r,t)=>rod(p(k*l,b,k*.16),p(k*r,t,k*.16),.069,0xffe2a1,whiteLight,4);
    for(let j=0;j<3;j++){
      const u=-1.25+j*.39,h=(j-1.5)*.28*dir;
      line(u,h,u+.39,h);
      line(u+.39,h,u+.39,h+.28*dir)
    }
    line(.72,-.42,.72,.42);
    for(const l of [-1,1])line(.72,.42*dir,.72+l*.36,.06*dir)
  }
}

function southRailStation(){
  start(15,'成都南站',104.0660434,30.6082702,0,0,155,55,-.038,24,-1,455,2560);
  stop('成都南站','穿过南广场，沿两侧台阶进候车厅，再上楼看桥下的站台和铁轨。',[31,108,14.7,0,10,0,53],0,25.1,.22);
  marks.at(-1).aliases=['火车南站','成都火车南站','Chengdu South','Chengdu South Railway Station'];
  model.paved=true;
  const {patch}=schools,deck=4.18,upper=9.88;
  // Preserve the original setback and arrival. Continue only the paving
  // towards the kerb, without enlarging the lot reservation across the road.
  patch(0,10.6,153,66.2,.045,0xc3c1b9,paver);
  patch(0,41.4,152.9,4.5,.061,0xa49f94,paver);
  for(const k of [-1,1]){
    patch(k*19,32,11.3,17.5,.059,0xcfcac0,paver);
    for(const u of [13.76,24.24])patch(k*u,32,.35,17.5,.074,0x9a988e);
    for(const x of [29.4,45.12,60.84]){
      const u=x*k;
      patch(u,36.2,3.2,3.2,.062,0x978f7d,paver);
      patch(u,36.2,2.75,2.75,.08,0x698355,grass);
      (x>44?schools.shadeTree:tree)(u,36.2,8.1+1.35*cos(x*k));
      if(x!==45.12)lampPost(u+2*k,36.2,7.31)
    }
    fine(()=>{
      for(const x of [31.1,55.81]){
        const u=k*x;
        patch(u,21.8,2.05,.56,.1,0xcac4b1);
        for(let l=0;l<4;l++)patch(u+.41*l-.6,21.8,.11,.49,.117,0xc4a470)
      }
      for(let i=0;i<8;i++){
        const u=k*(34.4+4.15*i);
        patch(u,27.1,.097,6.65,.066,0x567ca2);
        if(i)patch(u-k*2.07,30.4,4.1,.11,.066,0x567ca2)
      }
      for(let i=1;i<=5;i++)patch(k*6.5,16.7+i*4,12.9,.064,.065,0x989589)
    })
  }
  segment('a14101',()=>{
    block(0,-3.46,120.5,33.12,3.71,deck,0xd5cbb6,paver);
    southStationApron(deck);
    southStationArch(deck,upper);
    southStationHall(deck,upper)
  });
  segment('a14103',()=>southRailGallery(upper));
  segment('a14104',southPlatformShelters)
}

// A stepped stair and its handrail share endpoints. The intermediate
// contacts leave the space below taller treads open to pedestrians.
function southStationSteps(x,frontZ,w,base,n,run){
  const rise=.19,top=base+n*rise;
  for(let j=0;j<n;j++){
    const z=frontZ-(j+.5)*run,y=base+(j+1)*rise;
    block(x,z,w,run,max(base,y-.42),y,0xadaea9,paver);
    fine(()=>schools.patch(x,z+run*.37,w-.14,.052,y+.013,0xebe8dc))
  }
  for(const s of [-1,1]){
    const u=x+s*(w/2-.09);
    rod([u,base+1.13,frontZ],[u,top+1.13,frontZ-n*run],.083,0x536674);
    for(let j=0;j<n;j+=2){
      const z=frontZ-(j+1)*run,y=base+(j+1)*rise;
      block(u,z,.17,run*2,max(base,y-.42),y+1.02,0x70888f,mirrorGlass)
    }
  }
}
function southStationApron(deck){
  // Recessed ground entrance between the paired public staircases.
  const frontZ=13.1+22*.49;
  for(const k of [-1,1]){
    const x=k*7.61;
    block(x,12.89,10.42,.34,0,3.71,0xdbbd94);
    for(let j=0;j<3;j++){
      const u=k*(4+3.47*j);
      box(u,13.09,2.29,.16,1,2.31,0x3c505d,mirrorGlass);
      box(u,13.19,.065,.078,1,2.31,cream);
      box(u,13.2,2.53,.34,.94,1.05,0xdadfd7);
      box(u,13.14,2.34,.21,2.42,2.85,0x26353b);
      box(u,13.26,1.25,.04,2.58,2.71,j===2?0xd08a50:0x8ad698,light)
    }
    for(const u of [2.38,12.8])block(k*u,12.94,.32,.47,0,3.7,0xb09472);
    southStationSteps(19*k,frontZ,11.8,0,22,.49);
    for(const s of [-1,1])for(let j=0;j<22;j+=2){
      const z=frontZ-(j+1)*.49,y=(j+1)*.19;
      block(k*19+s*1.2,z,.14,.98,max(0,y-.25),y+.97,0x768584,mirrorGlass)
    }
    fine(()=>{
      // Brushed steel centre flights and paired dark handrails.
      for(const s of [-1,1]){
        const u=k*19+1.2*s;
        rod([u,1.04,frontZ],[u,deck+1.04,13.1],.102,0x2f3942);
        for(let i=0;i<=10;i++){
          const z=frontZ-i*1.078,y=.16+deck*i*.1;
          box(u,z,.083,.087,y,y+.92,silver,bronze)
        }
      }
    });
    for(let i=0;i<22;i++)schools.patch(19*k,frontZ-(i+.5)*.49,2.33,.422,(i+1)*.19+.011,0x707e84);
    for(const [u,w] of [[42.65,35],[6.4,12.8]]){
      block(u*k,12.96,w,.18,deck,deck+.96,0x768e98,mirrorGlass);
      box(u*k,12.96,w,.28,deck+.96,deck+1.07,cream,bronze)
    }
    const lift=46.1*k;
    block(lift,15.1,4.27,3.97,0,9.68,0x478285,mirrorGlass);
    box(lift,15.1,4.52,4.21,9.68,10.07,0x84b7b3,bronze);
    for(const j of [1,2,3])box(lift,15.1,4.46,4.17,j*2.42,j*2.42+.17,0x98bcba);
    for(const s of [-1,1])for(const v of [-1,1])
      box(lift+s*2.13,15.1+1.96*v,.16,.18,0,9.68,0xb4cbbd);
    box(lift,17.13,2.14,.16,.07,2.34,0x345761,bronze);
    for(const u of [26.8,37.9,49.8,58.9])block(k*u,12,.68,.76,0,3.71,0xc6bda8);
    box(k*43,13.12,34,.19,3.71,3.86,0xf3d8ab,whiteLight);
    // Two small covered points of service shelter beside the lifts.
    const booth=k*52.84;
    block(booth,16.12,4.87,1.14,.045,1.03,0x365780);
    box(booth,16.12,5.02,1.23,1.03,1.13,cream);
    block(booth,14.48,5.52,5.11,2.91,3.13,k>0?0xb65749:0x445a7c);
    for(const v of [12.32,16.25])for(const f of [-1,1])
      block(booth+f*2.22,v,.118,.118,.045,2.91,silver);
    for(let i=0;i<4;i++)box(booth+i*.84-1.26,16.27,.68,.48,1.13,1.43,i%2?0x94c2bd:0xdbb36d)
  }
  block(0,12.89,4.79,.34,2.79,3.71,0xb49571);
  box(0,13.29,25.87,.36,3.09,3.54,0x762e21);
  fine(()=>{
    for(let i=-19;i<=19;i++){
      const w=.44+.15*cos(i*3.45);
      box(i*.652,13.49,w,.03,3.22,3.39,0xe75733,light)
    }
  });
  box(0,13.31,25.99,.68,3.55,3.72,0xddc49e)
}

function southStationArch(deck,upper){
  // The outer edge fans out over both ends of the facade. The lower
  // arch drops all the way to the platform, above a second glass bow.
  const soffit=x=>17.78-12.93*(x/60)**2,crown=x=>23.92-7.13*(x/65)**2;
  const roof=schools.roofShape(0,-2.6,130,35.6,crown(65),0);
  const copper=0xd0b289,blueGlass=0x40667c;
  function wall(x,z,lo,h,H,tint,m){
    quad([x,lo,z],[x,h,z],[x+5,H,z],[x+5,lo,z],tint,m);
    quad([x+5,lo,z-.33],[x+5,H,z-.33],[x,h,z-.33],[x,lo,z-.33],tint,m);
    hit(x+2.5,z-.165,5,.33,lo,(h+H)*.5)
  }
  for(let i=-12;i<12;i++){
    const x=i*5,X=x+5,a=x*13/12,b=X*13/12,u=abs(x+2.5);
    const A=[a,crown(a),15.2],B=[b,crown(b),15.2],C=[b,crown(b),-20.4],D=[a,crown(a),-20.4];
    const L=[x,soffit(x),15.2],R=[X,soffit(X),15.2];
    quad(A,B,C,D,0xc9c4b7);roof(A,B,C,D);
    quad(L,A,B,R,i%2?0xd6bd99:0xd2b791,bronze);
    quad(L,R,[X,R[1],4.46],[x,L[1],4.46],0xc2ac90);
    hit((a+b+x+X)/4,15.03,5.2,.34,(L[1]+R[1])/2,(A[1]+B[1])/2);
    rod(L,R,.13,0xf4d5a8,light);rod(A,B,.19,cream,bronze);
    const entry=u<5||u>=15&&u<25;
    wall(x,4.79,entry?8.32:deck,soffit(x),soffit(X),blueGlass,mirrorGlass);
    // The centre of the upper rear wall opens onto the train overpass.
    const over=x>=-5&&x<10;
    wall(x,-19.66,over?14.62:deck,crown(a),crown(b),0x54717c,pane);
    if(over)block(x+2.5,-19.82,5,.33,deck,upper-.26,0xadab9f);
    fine(()=>{
      for(let j=0;j<4;j++){
        const v=x+j*1.25,w=v*13/12;
        rod([v,soffit(v)+.23,15.34],[w,crown(w)-.14,15.34],.137,0xab8e6a,bronze);
        if(!(j%2))box(v,4.87,.16,.29,entry?8.32:deck,soffit(v)+.025,0xb6bec0,bronze)
      }
      rod([a,A[1]+.06,-19.9],[a,A[1]+.06,14.81],.087,0xb0a898)
    })
  }
  for(const k of [-1,1]){
    const x=k*60;
    block(x,-7.57,.49,24.88,deck,crown(65),0x68808b,mirrorGlass);
    quad([x,4.85,15.2],[x,4.85,-20.4],[65*k,16.79,-20.4],[65*k,16.79,15.2],copper,bronze);
    quad([x,4.85,-20.4],[x,16.79,-20.4],[65*k,16.79,-20.4],null,copper,bronze);
    rod([x,4.85,-20.4],[x,4.85,15.2],.16,cream);
    for(const u of [5,15,25]){
      block(u*k,4.63,.38,.62,deck,soffit(u),0xc2b69d,bronze);
      box(u*k,4.63,.45,.72,deck+3.95,deck+4.16,0xffe8bf,whiteLight)
    }
    for(const u of [20,33,46,56]){
      const h=soffit(u);
      block(k*u,2.55,.69,.78,deck,h,0xcbbc9d);
      rod([k*u,h-.44,2.55],[k*u,h-.05,12.53],.21,0xada18b);
      rod([k*u,h-.13,2.55],[k*u,h+.35,-14.55],.18,0xcac7c0)
    }
  }
  // Separate lower visor. Leave each stair landing and the opening below
  // the inner curve free from posts or panes.
  const height=x=>13.52-2.78*(x/27)**2;
  const canopy=schools.roofShape(0,8.22,54,7.1,height(27),0);
  for(let j=-9;j<9;j++){
    const x=j*3,X=x+3,h=height(x),H=height(X);
    const a=[x,h,11.77],b=[X,H,11.77],c=[X,H,4.67],d=[x,h,4.67];
    quad(a,b,c,d,0x918273);canopy(a,b,c,d);
    quad([x,h-.52,11.77],a,b,[X,H-.52,11.77],copper,bronze);
    rod([x,h-.43,4.79],[x,h-.43,11.77],.12,0x8b806d);
    box(x,10.85,.31,.34,h-.67,h-.47,0xffe5c1,whiteLight)
  }
}

function southStationHall(deck,upper){
  const {patch}=schools;
  block(0,-14.8,83.6,10.4,upper-.43,upper,0xbdbbb3,paver);
  for(const k of [-1,1]){
    // A through route on the plaza level runs behind the ticket windows.
    for(const u of [8.5,27.8,44.5,58]){
      for(const z of [-17.9,-3.5,4.4])block(u*k,z,.73,.82,0,3.71,0xa29e97);
      box(u*k,-5.5,.41,17.6,3.57,3.71,0xffeac3,whiteLight)
    }
    block(k*32,-19.72,56,.36,0,3.71,0x789398,mirrorGlass);
    block(k*59.92,-7.53,.39,24.12,0,3.71,0xbaac99);
    block(k*29.3,-12,13.8,1.7,0,1.04,0x677a82);
    box(k*29.3,-12,14,1.86,1.04,1.16,cream);
    railChairs(k*17.7,-3.5,9.7,.045);
    railGates(k*4.72,-11,.045,4);
    // Twin staircases to the higher waiting gallery.
    southStationSteps(k*8.5,2.4,4.66,deck,30,.4);
    railStairIcon(k*8.5,2.3,deck,0,4.66,1);
    for(const u of [18,39]){
      block(k*u,-11.4,.77,.77,deck,upper-.43,0xd6d3c7);
      block(k*u,-18.21,.77,.77,deck,upper-.43,0xd6d3c7)
    }
    block(k*3.05,-9.71,6.1,.16,upper,upper+1.03,0x718e97,mirrorGlass);
    block(k*26.31,-9.71,30.89,.16,upper,upper+1.03,0x718e97,mirrorGlass);
    block(k*41.7,-14.84,.16,10.12,upper,upper+1.03,0x718e97,mirrorGlass);
    for(const z of [-5.71,-1.86]){
      railChairs(k*23.8,z,12,deck);
      railChairs(k*40.5,z,11.7,deck,0x3d736f)
    }
    railChairs(k*26.46,-15.6,15.1,upper);
    for(const u of [20,33,46]){
      const h=17.78-12.93*(u/60)**2;
      box(u*k,-4.34,.24,12.99,h-.26,h-.13,0xffedc1,whiteLight)
    }
    railGates(k*13.36,-16.1,upper,4);
    for(const x of [16.4,33.4,50.4]){
      patch(k*x,-7.23,.31,23.35,deck+.018,0x938468);
      box(k*x,-12.37,.33,4.31,upper-.61,upper-.43,0xfff0cc,whiteLight)
    }
    for(const i of [0,1,2]){
      const x=k*(47+i*2.9);
      block(x,-14,2.24,1.3,deck,deck+2.17,0x475c69);
      box(x,-13.29,1.74,.12,deck+.84,deck+1.87,0x81b6c2,light);
      box(x,-13.13,1.84,.41,deck+.79,deck+.89,silver)
    }
    for(const u of [15,30,45]){
      const h=22.84-7.13*(u/65)**2;
      block(k*u,-17,.58,.58,u>42?deck:upper,h,0xc2bfad);
      rod([k*u,h-.23,-17],[k*u,h-.23,3.6],.25,0xc4bda7)
    }
  }
  railBoard(0,-8.9,13.34,13,2.19,23.875);
  railBoard(0,-17.9,16.84,17.6,2.8,23.84);
  patch(0,-7.7,.43,24.89,deck+.018,0xc09d63)
}

// The footbridge follows the skew of the railway. Its projecting bays
// look along the four islands. Keep the existing level crossings free.
function southRailGallery(upper){
  const a=.057,c=cos(a),s=sin(a),H=upper+.022;
  const pos=(u,v)=>[3+c*u+s*v,-19.36+s*u-c*v];
  const beam=(u,v,w,d,lo,hi,col,m=0)=>block(...pos(u,v),w,d,lo,hi,col,m,a);
  const strip=(u,v,w,d,lo,hi,col,m=0)=>box(...pos(u,v),w,d,lo,hi,col,m,a);
  const link=(u,v,y)=>{const [x,z]=pos(u,v);return [x,y,z]};
  beam(0,56,16,112,H-.71,H,0xc3c5bf,paver);
  beam(0,56,16.81,112.73,H+4.22,H+4.69,0xc1c6c3);
  for(const k of [-1,1]){
    const u=k*7.8;
    let last=0;
    const rail=(p,q)=>{
      if(q<=p)return;
      beam(u,(p+q)*.5,.27,q-p,H,H+1.13,0x5c7585,mirrorGlass);
      strip(u,(p+q)*.5,.34,q-p,H+1.13,H+1.23,0xb7cecc)
    };
    const stops=[30.93,50.3,80.44,98.86],open=v=>stops.some(z=>abs(v-z)<3.35);
    for(const v of stops){
      rail(last,v-3.4);last=v+3.4;
      beam(k*13.31,v,10.62,7.21,H-.68,H,0xb4b7b1,paver);
      beam(k*13.73,v,10.6,7.85,H+3.91,H+4.22,0x929fa3);
      beam(k*18.51,v,.22,7.19,H,H+1.16,0x738791,mirrorGlass);
      for(const f of [-1,1]){
        const z=v+f*3.48;
        beam(k*13.34,z,10.75,.23,H,H+1.16,0x738791,mirrorGlass);
        beam(k*18.49,z,.32,.32,H+1.16,H+3.91,silver);
        rod(link(k*7.93,z,H-.58),link(k*18.44,z,H+3.93),.174,silver)
      }
      strip(k*13.31,v,8.55,.22,H+3.79,H+3.91,0xffe0a5,whiteLight)
    }
    rail(last,112);
    beam(k*6.91,110.19,1.11,1.39,0,H-.71,0xb9b9ab);
    const bays=[.34,7,14,21,...stops.flatMap(v=>[v-3.4,v+3.4]),40,61,69,90,111.68].sort((a,b)=>a-b);
    for(let j=0;j<bays.length;j++){
      const v=bays[j],end=bays[j+1];
      beam(u,v,.32,.31,H,H+4.22,silver);
      if(!end)continue;
      const dir=j%2?-1:1;
      if(!open((v+end)*.5))rod(link(k*8.08,v,H+1.92-dir*2.3),link(k*8.08,end,H+1.92+dir*2.3),.18,0x738491);
      strip(k*4,(v+end)*.5,.17,end-v-.19,H+4.11,H+4.22,0xffebbe,whiteLight)
    }
    fine(()=>{
      for(let i=0;i<28;i++){
        const v=i*4+1;
        if(!open(v))strip(k*7.88,v,.11,.14,H+1.23,H+4.22,0x93b2af);
        strip(k*3.52,v,.27,3.31,H+.015,H+.034,0xc49347)
      }
    })
  }
  beam(0,111.84,16,.32,H,H+1.15,0x4e738a,mirrorGlass);
  for(let i=0;i<3;i++){
    const v=12+29*i;
    beam(-4.72,v,1.31,7.7,H,H+.47,0x337282);
    beam(-4.72,v,.15,7.7,H+.47,H+1.02,0x47778d)
  }
}

// Low, parallel canopies west of the road bridge. Columns stand beyond
// the outer rails. The two far ends carry the transverse trusses.
function southPlatformShelters(){
  const a=.057,c=cos(a),s=sin(a);
  const pos=(x,z)=>[(x-model.x)*model.c+(z-model.z)*model.t,(z-model.z)*model.c-(x-model.x)*model.t];
  for(const [z,d] of [[-7330.44,10.51],[-7312.09,9.98],[-7282.04,12.37],[-7262.81,12.36],[-7241.85,10.65]]){
    const [x,v]=pos(-867,z);
    block(x,v,105,d,8.94,9.29,0xb7bdbf,0,a);
    for(const k of [-1,1]){
      const f=k*(d*.5-.1);
      box(x-s*f,v+c*f,105,.215,8.78,8.94,0x52647a,0,a);
      fine(()=>{
        for(let i=-4;i<=4;i++){
          const h=i*11.57,g=k*(d*.5-.79);
          box(x+c*h-s*g,v+s*h+c*g,8.5,.29,8.76,8.92,0xffe3b1,whiteLight,a)
        }
      })
    }
  }
  for(const x of [-917.7,-865,-818.3]){
    const z=-7289+(x+867)*.019;
    const [u,v]=pos(x,z);
    block(u,v,1.06,112,8.02,8.94,0x77838b,0,a);
    for(const k of [-1,1]){
      const f=55.38*k;
      block(u-f*s,v+f*c,.97,.93,.01,8.02,0xb1bdc1,0,a)
    }
  }
}
