// The foyer figure is a large sculptural interpretation for the spiral
// walk. The other sculptures and goldwork are close-view displays.
// All relief and engraving stays on the local detail layer.
function dais(x,z,r,h){
  drum(x,z,.068,h-.18,r,r-.15,graphite,galleryLight,24);
  drum(x,z,h-.18,h-.1,r-.15,r-.15,brass,bronze,24,1,false);
  drum(x,z,h-.1,h,r-.15,r-.24,dark,galleryLight,24);
  diskHit(x,z,r,.04,h);
  fine(()=>{
    ring(x,z,h+.011,r-.67,r-.58,etched,light,24);
    ring(x,z,.086,r+.2,r+.28,gold,bronze,24)
  })
}
// A flat-centred relief with real thickness. Keep the narrowest details
// above the far end of the north grid's world-space float spacing.
function relief(x,y,z,shell,depth,color,side=shadow,front=galleryLight){
  const P=(p,d)=>[x+p[0],y+p[1],z+d];
  for(let i=0;i<shell.length;i++){
    const a=shell[i],b=shell[(i+1)%shell.length];
    quad([x,y,z+.016],P(a,0),P(b,0),null,color,front);
    quad([x,y,z-depth],P(b,-depth),P(a,-depth),null,side,galleryLight);
    quad(P(a,0),P(a,-depth),P(b,-depth),P(b,0),side,galleryLight)
  }
}
// A true axial bore. Both raised fists and the projecting pupils keep
// their silhouettes when the player walks round the plinth.
function collar(x,y,z,h,r,inner,c,tilt=0,n=10){
  const P=(j,R,s)=>{
    const t=j*twice/n,u=cos(t)*R,v=sin(t)*R;
    return [x+u,y+v*cos(tilt)-s*h*sin(tilt),z+v*sin(tilt)+s*h*cos(tilt)]
  };
  for(let i=0;i<n;i++){
    const A=P(i,r,-.5),B=P(i+1,r,-.5),C=P(i,r,.5),D=P(i+1,r,.5);
    const a=P(i,inner,-.5),b=P(i+1,inner,-.5),d=P(i+1,inner,.5),e=P(i,inner,.5);
    quad(A,C,D,B,c,galleryLight);quad(a,b,d,e,shadow,galleryLight);
    quad(A,B,b,a,patina,galleryLight);quad(C,e,d,D,verdigris,galleryLight)
  }
}
function stage(x,z,r,H=8.6){
  const d=z-4.2;
  block(x,d,r*2+.35,.44,.05,H,0x113638,galleryLight);
  for(const q of [-1,1]){
    block(x+q*r,d+1,.28,2.4,.05,H,brass,bronze);
    box(x+q*(r-.21),d+.245,.08,.14,.19,H-.13,etched,light)
  }
  block(x,d+1,r*2+.37,2.51,H-.2,H+.12,graphite,galleryLight);
  box(x,d+1.83,r*1.92,.24,H-.24,H-.16,lamp,whiteLight);
  fine(()=>{
    for(let j=-4;j<=4;j++)box(x+j*r*.213,d+.264,.04,.083,.2,H-.19,0x23504d,galleryLight)
  })
}
// The raised right arm is to the visitor's left. Neither hand contains a
// guessed object. The rings are open when viewed in profile and from above.
function figure(x,z){
  const metal=0x688e72,rim=0x9bb184;
  dais(x,z,2.88,.66);
  block(x,z,2.32,2.16,.644,.89,shadow,galleryLight);
  block(x,z,1.68,1.67,.88,1.84,metal,galleryLight);
  block(x,z,2.04,1.93,1.76,1.99,rim,galleryLight);
  for(const side of [-1,1]){
    const u=x+side*.25;
    drum(u,z,2,3.3,.17,.211,metal,galleryLight,8);
    box(u,z+.21,.4,.73,1.98,2.15,metal,galleryLight);
    fine(()=>{
      for(let i=-2;i<=2;i++)box(u+i*.078,z+.594,.064,.174,2,2.133-.009*abs(i),rim,galleryLight);
      for(const q of [-1,1]){
        const U=x+.78*side,V=z+.76*q;
        rod([U,1.74,V],[U+side*.265,.92,V+q*.236],.154,patina,galleryLight,6);
        rod([U,1.62,V],[U-side*.228,1.36,V+q*.18],.12,rim,galleryLight);
        rod([U,1.62,V],[U-side*.21,1.51,V+q*.252],.093,shadow,galleryLight);
        rod([U-side*.42,.96,V+q*.095],[U-side*.39,1.39,V+q*.095],.089,rim,galleryLight)
      }
    })
  }
  hit(x,z,.91,.88,1.97,2.88);
  // A tapered robe with an open hem, higher in front than at the back.
  const skirt=(t,h,r)=>pt(x,z,r,h,t,.76);
  for(let i=0;i<12;i++){
    const a=twice*i/12,b=a+PI/6;
    const hem=t=>skirt(t,2.54+.41*sin(t),1.01);
    quad(hem(a),skirt(a,5.96,.51),skirt(b,5.96,.51),hem(b),i%4===0?0x729575:metal,galleryLight);
    fine(()=>{
      for(const h of [3.15,3.24,4.09,4.55,5.76]){
        const r=1.01-(h-2.54)*.139;
        quad(skirt(a,h,r+.062),skirt(a,h+.053,r+.059),skirt(b,h+.053,r+.059),skirt(b,h,r+.062),rim,galleryLight)
      }
      const t=(a+b)*.5;
      rod(skirt(t,4.18,.822),skirt(a+.066,4.315,.789),.031,shadow,galleryLight);
      rod(skirt(a+.066,4.315,.789),skirt(t,4.455,.781),.031,shadow,galleryLight);
      rod(skirt(t,4.455,.781),skirt(b-.066,4.315,.789),.031,shadow,galleryLight);
      rod(skirt(b-.066,4.315,.789),skirt(t,4.18,.822),.031,shadow,galleryLight)
    })
  }
  diskHit(x,z,.75,2.86,5.96);
  drum(x,z,5.96,6.99,.51,.64,metal,galleryLight,10,.79);
  drum(x,z,6.98,7.66,.326,.288,rim,galleryLight,10,.9);
  diskHit(x,z,.55,5.96,7.65);
  // The jaw and projecting nose sit below a two-tiered headdress.
  const head=[[-.34,-.45],[-.45,.24],[-.445,.52],[.445,.52],[.45,.24],[.34,-.45],[0,-.51]];
  relief(x,8.05,z+.365,head,.74,metal,patina);
  drum(x,z,8.54,8.96,.53,.57,patina,galleryLight,10,.87);
  drum(x,z,8.96,9.46,.57,.72,metal,galleryLight,10,.87);
  hit(x,z,1.13,1.04,7.56,9.46);
  for(const side of [-1,1]){
    const P=(a,y,d)=>[x+side*a,y,z+d];
    const elbow=P(1.36,6.77,.58),wrist=P(.98,side<0?7.81:6.46,1.47);
    const hand=P(.742,side<0?8.041:6.34,1.84),tilt=side<0?-.217:.924;
    rod(P(.37,6.68,0),P(1.43,6.776,.615),.379,metal,galleryLight,9);
    rod(elbow,wrist,.337,metal,galleryLight,9);
    rod(wrist,[hand[0]+side*.27,hand[1],hand[2]],.226,rim,galleryLight,8);
    collar(...hand,.593,.423,.272,metal,tilt,12);
    hit(x+side*.95,z+.32,1.36,1.05,6.34,7.12,.47*side);
    hit(x+side*1.17,z+1.13,.69,1.2,side<0?6.7:6.13,side<0?8.1:7.06,.3*side);
    hit(hand[0],hand[2],.9,.64,hand[1]-.46,hand[1]+.46);
    fine(()=>{
      for(let i=0;i<4;i++){
        const depth=(i-1.5)*.167;
        const knuckle=(d,h)=>[hand[0]+side*d,hand[1]+h*cos(tilt)-depth*sin(tilt),hand[2]+h*sin(tilt)+depth*cos(tilt)];
        rod(knuckle(-.383,.128),knuckle(-.127,.366),.111,rim,galleryLight,6);
        rod(knuckle(-.16,.367),knuckle(.18,.411),.118,i%2?metal:rim,galleryLight,6);
        rod(knuckle(.158,.411),knuckle(.367,.212),.121,metal,galleryLight,6)
      }
      rod([hand[0]-side*.375,hand[1]-.238,hand[2]+.07],
        [hand[0]-side*.354,hand[1]+.061,hand[2]+.237],.109,metal,galleryLight,6);
      for(let i=0;i<3;i++){
        const t=i*.174+.44;
        const q=p=>[elbow[0]*(1-p)+wrist[0]*p,elbow[1]*(1-p)+wrist[1]*p,elbow[2]*(1-p)+wrist[2]*p];
        rod(q(t),q(t+.065),.348,shadow,galleryLight,9)
      }
      rod(P(.46,6.98,.342),P(.03,6.49,.54),.052,rim,galleryLight);
      relief(...P(.521,8.03,.148),[[-.14*side,-.26],[-.12*side,.26],[.24*side,.36],[.15*side,.019],[.04*side,-.23]],.197,rim,shadow);
      rod(P(.061,8.26,.42),P(.231,8.36,.43),.051,patina,galleryLight);
      rod(P(.231,8.36,.43),P(.438,8.33,.414),.052,patina,galleryLight);
      relief(...P(.234,8.153,.437),[[-.146*side,-.03],[.015*side,.079],[.18*side,.098],[.069*side,-.096]],.091,shadow);
      rod(P(.072,8.13,.474),P(.395,8.261,.467),.033,rim,galleryLight);
      rod(P(.09,7.977,.52),P(.354,7.957,.414),.058,rim,galleryLight);
      rod(P(.441,9.21,.417),P(.034,9.02,.605),.081,patina,galleryLight);
      rod(P(.157,9.433,.592),P(.034,9.02,.605),.07,patina,galleryLight)
    })
  }
  fine(()=>{
    relief(x,8.101,z+.61,[[0,.22],[-.146,-.026],[0,-.117],[.146,-.026]],.266,rim);
    box(x,z+.396,.51,.091,7.821,7.885,shadow,galleryLight);
    drum(x,z,8.6,8.65,.547,.559,rim,galleryLight,10,.9,false);
    drum(x,z,8.884,8.933,.58,.588,rim,galleryLight,10,.9,false)
  })
}
// The mask is a curved shell. Ears spread behind the brow and the pupils
// project well past its nose, so the side view differs from the front.
function maskHall(){
  const x=-3,z=-5.5;
  stage(x,z,4.82);
  dais(x,z,2.54,.89);
  block(x,z-.19,1.19,.48,.88,2.4,graphite,galleryLight);
  const rows=[[1.36,1.16,.32],[1.59,1.1,.29],[2,1.1,.38],[2.54,1.23,.47],[3.31,1.42,.39],[3.57,1.42,.32]];
  const vertex=(i,s,d)=>{
    const [h,w,k]=rows[i];
    return [x+s*w,h+max(0,i===1?.061*s*s:0),z+k-.54*s*s+d]
  };
  for(let i=0;i<5;i++){
    for(let j=-4;j<4;j++){
      const a=j/4,b=(j+1)/4;
      quad(vertex(i,a,0),vertex(i+1,a,0),vertex(i+1,b,0),vertex(i,b,0),i===0?verdigris:patina,galleryLight);
      quad(vertex(i,a,-.168),vertex(i,b,-.168),vertex(i+1,b,-.168),vertex(i+1,a,-.168),shadow,galleryLight);
      if(!i||i===4){
        const h=i?5:0;
        quad(vertex(h,a,0),vertex(h,b,0),vertex(h,b,-.168),vertex(h,a,-.168),verdigris,galleryLight)
      }
    }
    for(const s of [-1,1]){
      quad(vertex(i,s,0),vertex(i,s,-.168),vertex(i+1,s,-.168),vertex(i+1,s,0),verdigris,galleryLight)
    }
  }
  hit(x,z,2.58,.84,1.36,3.57);
  for(const s of [-1,1]){
    const pt=(u,h,v)=>[x+u*s,h,z+v],P=(v)=>pt(...v);
    const ear=[[1.08,2.11,-.125],[1.61,2.14,-.26],[1.85,2.52,-.33],[2.28,2.68,-.421],
      [2.58,3.24,-.482],[2.22,3.481,-.413],[1.24,3.18,-.124]];
    for(let i=0;i<ear.length;i++){
      const a=ear[i],b=ear[(i+1)%ear.length];
      quad(pt(1.72,2.84,-.369),P(a),P(b),null,i===3?0x498776:patina,galleryLight);
      rod(P(a),P(b),.06,verdigris,galleryLight,5)
    }
    hit(x+s*1.85,z-.32,1.31,.31,2.16,3.43,-s*.22);
    const pupil=pt(.694,2.7,.39),tip=pt(.745,2.757,1.29);
    const socket=[[.212,2.589,.47],[.528,2.967,.462],[1.21,3.074,.113],[1.056,2.576,.224],[.77,2.412,.326]];
    for(let i=0;i<socket.length;i++){
      const a=P(socket[i]),b=P(socket[(i+1)%socket.length]);
      quad(a,b,pt(.681,2.689,.58),null,shadow,galleryLight);
      rod(a,b,.066,verdigris,galleryLight,5)
    }
    rod(pupil,tip,.249,0x61a786,galleryLight,12);
    hit(tip[0],z+.823,.493,.97,2.45,3.006);
    for(let i=0;i<12;i++){
      const p=i=>pt(.745+cos(i*PI/6)*.25,2.757+sin(i*PI/6)*.25,1.29);
      quad(p(i),p(i+1),pt(.745,2.757,1.381),null,0x86c29e,galleryLight)
    }
    fine(()=>{
      const band=(points,r,c)=>{
        for(let i=1;i<points.length;i++)rod(P(points[i-1]),P(points[i]),r,c,galleryLight,5)
      };
      band([[1.25,2.82,-.074],[1.7,2.876,-.18],[1.79,3.114,-.26],[2.27,3.175,-.35]],.059,verdigris);
      band([[1.2,2.574,-.059],[1.49,2.554,-.129],[1.56,2.372,-.162],[1.42,2.387,-.108]],.063,shadow);
      band([[.111,2.88,.488],[.47,3.217,.429],[.866,3.31,.229],[1.409,3.311,-.115]],.104,shadow);
      band([[.108,2.97,.51],[.49,3.287,.46],[.872,3.41,.258],[1.408,3.409,-.087]],.103,verdigris);
      band([[.237,2.274,.498],[.732,2.163,.41],[1.115,2.261,.059]],.092,verdigris);
      band([[.004,1.757,.395],[.53,1.782,.299],[.982,1.866,.014],[1.108,1.953,-.096]],.063,shadow);
      band([[0,1.84,.386],[.538,1.869,.29],[.969,1.938,.015],[1.102,2.029,-.098]],.041,verdigris);
      rod(pt(.708,2.721,.567),pt(.713,2.725,.628),.27,shadow,galleryLight,12)
    })
  }
  relief(x,2.52,z+.728,[[-.092,.784],[.092,.784],[.17,-.138],[.33,-.357],[.248,-.482],
    [-.247,-.482],[-.33,-.357],[-.161,-.144]],.429,verdigris,patina);
  fine(()=>{
    for(const s of [-1,1])collar(x+s*.222,2.209,z+.755,.138,.12,.056,patina,0,8);
    box(x,z+.363,.209,.05,3.313,3.483,shadow,galleryLight)
  })
}
function treeHall(){
  const x=-32,z=-5.5;
  stage(x,z,4.84);
  dais(x,z,2.73,.58);
  diskHit(x,z,1.22,.55,1.69);
  drum(x,z,.581,.73,1.27,1.22,shadow,galleryLight,24,1,false);
  ring(x,z,.74,1.02,1.24,verdigris,galleryLight,24);
  for(let i=0;i<3;i++){
    const a=i*twice/3+.19;
    // Three pierced arches rise from the circular base.
    const apex=pt(x,z,.19,1.405,a);
    const p=(r,h,t)=>pt(x,z,r,h,t+a);
    const knee=p(.63,1.23,0),foot=p(1.124,.704,0);
    for(const side of [-1,1]){
      const P=p(1.125,.711,.28*side),Q=p(.655,1.241,.236*side);
      quad(foot,knee,Q,P,side>0?patina:verdigris,galleryLight);
      quad(knee,apex,Q,null,patina,galleryLight);
      rod(Q,P,.04,shadow,galleryLight)
    }
  }
  drum(x,z,1.23,6.992,.162,.096,patina,galleryLight,9);
  diskHit(x,z,.147,1.4,6.99);
  // Each of the nine main branches carries a downward fruit and a bird
  // turned tangentially on top of the upward fruit.
  for(let tier=0;tier<3;tier++){
    const Y=1.496+tier*1.822,R=1.81-.145*tier;
    drum(x,z,Y-.07,Y+.067,.283,.219,verdigris,galleryLight,8);
    for(let b=0;b<3;b++){
      const angle=twice*b/3+.217+.41*tier;
      const p=(r,h,d=0)=>[x+r*R*cos(angle)-d*sin(angle),Y+h,z+r*R*sin(angle)+d*cos(angle)];
      const arc=[p(.053,0),p(.239,.624),p(.485,.939),p(.751,.941),p(.954,.623),p(1,.26)];
      for(let j=1;j<arc.length;j++)rod(arc[j-1],arc[j],j<3?.075:.054,j<3?patina:verdigris,galleryLight,6);
      const stem=p(.758,.94),cup=p(.758,1.157),fruit=p(1,.031);
      rod(stem,cup,.078,verdigris,galleryLight);
      drum(fruit[0],fruit[2],Y-.033,Y+.272,.04,.108,verdigris,galleryLight,6);
      drum(cup[0],cup[2],Y+1.042,Y+1.197,.09,.166,patina,galleryLight,6);
      fine(()=>{
        for(const s of [-1,1]){
          quad(p(1,.25),p(.946,.137,s*.168),p(.939,-.043,s*.207),null,patina,galleryLight);
          quad(stem,p(.74,1.111,s*.201),p(.737,1.25,s*.196),null,verdigris,galleryLight)
        }
        const body=p(.759,1.361),beak=p(.759,1.666,.32);
        rod(cup,body,.042,patina,galleryLight);
        rod(p(.759,1.324,-.163),p(.759,1.425,.125),.096,0x76b588,galleryLight,5);
        rod(p(.759,1.433,.107),p(.759,1.635,.133),.065,verdigris,galleryLight,6);
        const head=p(.759,1.619,.146);
        drum(head[0],head[2],head[1]-.059,head[1]+.076,.102,.068,verdigris,galleryLight,6);
        quad(p(.759,1.687,.173),beak,p(.759,1.593,.196),null,etched,galleryLight);
        quad(p(.759,1.413,.041),p(.686,1.451,-.2),p(.717,1.357,-.117),null,shadow,galleryLight);
        quad(body,p(.713,1.451,-.363),p(.814,1.451,-.364),null,verdigris,galleryLight);
        quad(head,p(.759,1.811,.042),p(.759,1.686,.012),null,patina,galleryLight)
      })
    }
  }
  // A single descending dragon with a sinuous body and curled snout.
  const coils=[[.12,5.33,.057],[.52,5.01,.43],[.83,4.42,.7],[1.13,4.12,.76],
    [1.264,3.66,.88],[1.057,3.263,.89],[.71,2.95,.91],[.625,2.567,.92],
    [.71,2.201,.94],[1.13,1.916,.91],[1.453,1.619,.874]];
  const P=([u,h,d])=>[x+u,h,z+d];
  for(let i=1;i<coils.length;i++)rod(P(coils[i-1]),P(coils[i]),.092,0x85aa76,galleryLight,6);
  relief(x+1.433,1.412,z+1.101,[[-.22,.123],[-.098,.337],[.116,.251],[.386,-.092],
    [.322,-.229],[.047,-.166],[-.174,-.041]],.397,verdigris);
  hit(x+1.236,z+.83,1.038,.607,1.202,1.85);
  fine(()=>{
    for(let i=2;i<coils.length;i+=2){
      const [u,h,d]=coils[i];
      quad(P([u-.07,h+.079,d]),P([u+.191,h+.203,d+.18]),P([u+.081,h-.079,d]),null,patina,galleryLight)
    }
    for(const s of [-1,1]){
      const Z=.875+s*.162;
      rod(P([1.395,1.571,Z]),P([1.316,1.939,Z+s*.091]),.054,verdigris,galleryLight);
      rod(P([1.316,1.939,Z+s*.091]),P([1.13,2.016,Z+s*.091]),.046,verdigris,galleryLight)
    }
    collar(x+1.523,1.524,z+1.164,.133,.092,.042,brass,0,7);
    rod(P([1.547,1.345,1.126]),P([1.865,1.287,1.094]),.04,shadow,galleryLight);
    rod(P([1.764,1.284,.925]),P([1.937,1.438,.955]),.063,patina,galleryLight)
  })
}
function goldHall(){
  const x=-80,z=-5.5;
  stage(x,z,5.27,7.61);
  dais(x,z,2.05,.86);
  drum(x,z,.86,1.093,.613,.49,shadow,galleryLight,10);
  drum(x,z,1.084,6.348,.141,.155,gold,bronze,14);
  diskHit(x,z,.168,.858,6.356);
  // Two enlarged tracings make the tiny bird, fish and arrow motif
  // visible from both the gallery and the exterior doorway.
  function emblem(u,h,v,size,s,c){
    const P=(a,b,d=0)=>[u+a*s*size,h+b*size,v+d*size];
    const path=(...ps)=>{
      for(let j=1;j<ps.length;j++)rod(P(...ps[j-1]),P(...ps[j]),.032*size,c,galleryLight)
    };
    const fill=(a,b,d,color)=>quad(P(...a),P(...b),P(...d),null,color,galleryLight);
    path([-.48,.35],[-.256,.621],[.338,.634],[.61,.436],[.366,.233],[-.245,.196],[-.48,.35]);
    path([-.47,.34],[-.778,.592],[-.694,.328],[-.802,.104],[-.47,.34]);
    path([.235,.607],[.167,.429],[.276,.233]);
    path([-.25,.59],[-.14,.861],[.084,.639]);
    fill([.322,.501],[.423,.459],[.345,.363],c);
    path([-.824,-.168],[-.215,-.346],[.119,-.317],[.109,-.087],[.267,.029],[.521,-.011],
      [.603,-.199],[.43,-.107],[.313,-.19],[.322,-.492],[.057,-.676],[-.259,-.582],[-.824,-.168]);
    path([-.514,-.332],[-.411,-.139],[.033,-.413],[-.195,-.477],[-.507,-.366]);
    path([-.045,-.624],[-.118,-.843],[-.017,-.835]);
    path([.164,-.59],[.158,-.824],[.258,-.822]);
    path([.288,-.599,.03],[.438,.705,.03]);
    fill([.455,.88,.03],[.336,.646,.03],[.531,.627,.03],c);
    path([.193,-.426,.03],[.299,-.481,.03],[.39,-.39,.03])
  }
  fine(()=>{
    for(const s of [-1,1]){
      const u=x+s*2.391;
      box(u,z-3.884,3.24,.137,1.68,5.659,graphite,galleryLight);
      for(const H of [1.865,5.426])box(u,z-3.778,2.77,.088,H,H+.061,brass,bronze);
      emblem(u,3.678,z-3.651,1.67,-s,etched)
    }
    for(let j=0;j<4;j++)drum(x,z,4.655+j*.533,4.696+j*.533,.167,.169,copper,galleryLight,14,1,false);
    for(const s of [-1,1]){
      for(const h of [5.44,5.96])emblem(x,h,z+s*.159,.182,s,shadow);
      relief(x,4.831,z+s*.182,[[-.107,.082],[.105,.082],[.118,-.02],[0,-.095],[-.118,-.027]],.054,copper,copper);
      for(let i=-2;i<=2;i++)box(x+.047*i,z+s*.167,.026,.04,4.919,5.039-.016*abs(i),copper,galleryLight)
    }
  })
}
