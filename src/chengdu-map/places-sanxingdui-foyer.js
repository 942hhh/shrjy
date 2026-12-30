// Raised viewing loop in the entrance hall. The gap under the low end is
// closed at its actual height. A walk beside the pedestal remains possible.
const deck=6.612,steps=46,arcSteps=steps+6;
const turn=i=>i<=steps?PI*(.66+1.64*i/steps):PI*(2.3+.2*(i-steps)/(arcSteps-steps));
const rise=i=>.082+(deck-.082)*min(1,i/steps);
function rotunda(){
  const x=62,z=0,r=7.6,R=11.7,n=arcSteps,a=turn,y=rise;
  const p=(i,r,h)=>pt(x,z,r,h,a(i));
  const base=(i,r)=>[x+r*cos(a(i)),z+r*sin(a(i))];
  const rim=(i,d)=>p(i,d,y(i));
  for(let i=0;i<n;i++){
    const j=i+1,angle=a(i+.5);
    quad(rim(i,r),rim(j,r),rim(j,R),rim(i,R),i%3?0xa68f77:0xb3997e,galleryLight);
    quad(p(i,r,y(i)-.28),p(i,R,y(i)-.28),p(j,R,y(j)-.28),p(j,r,y(j)-.28),plaster,galleryLight);
    // Segment centres lie on the chord between successive walkway edges.
    const h=(a(j)-a(i))*.5,c=cos(h),d=(r+R)*.5*c;
    const plane=schools.roofShape(x+d*cos(angle),z+d*sin(angle),2*R*sin(h)+.013,(R-r)*c,y(i)-.04,angle+half);
    plane(rim(i,r),rim(j,r),rim(j,R),rim(i,R));
    const s=sin(a(i)),t=cos(a(i)),u=sin(a(j)),v=cos(a(j));
    restrictTop((U,V)=>t*(V-z)-s*(U-x)>=-1e-6&&v*(V-z)-u*(U-x)<=1e-6);
    for(const u of [r,R]){
      // Put the thickness behind the visible railing, leaving both
      // shoulders clear across the full width of the walking surface.
      const rail=u+(u===r?-.0615:.0615);
      lineHit(base(i,rail),base(j,rail),.123,y(i)-.26,y(j)+1.01);
      quad(p(i,u,y(i)-.28),p(i,u,y(i)+.72),p(j,u,y(j)+.72),p(j,u,y(j)-.28),
        u===r?0x674a32:0xae8655,galleryLight);
      fine(()=>{
        rod(p(i,u,y(i)+.72),p(i,u,y(i)+1.04),.049,brass,bronze);
        rod(p(i,u,y(i)+1.015),p(j,u,y(j)+1.015),.072,etched,light);
        rod(p(i,u,y(i)-.23),p(j,u,y(j)-.23),.043,plaster,light)
      })
    }
    if(i%8===7&&y(i)>.85){
      const [u,v]=base(i,R-.28);
      drum(u,v,.01,y(i)-.12,.2,.22,brass,bronze,8);
      diskHit(u,v,.205,0,y(i)-.12)
    }
  }
  // A bronze hanging hoop with paired fish and bird chevrons. It frames
  // the raised figure from ground level as well as from the balcony.
  const radius=8.27,H=10.03;
  drum(x,z,H,H+.61,radius,radius,graphite,galleryLight,40,1,false);
  ring(x,z,H-.014,radius-.125,radius+.125,etched,whiteLight,40);
  fine(()=>{
    for(let i=0;i<40;i++){
      const a=twice*i/40,b=a+twice/40;
      const pair=(s,h)=>pt(x,z,radius+.055,h,a+(b-a)*s);
      const tip=pair(.48,H+.49);
      rod(pair(.15,H+.18),tip,.065,etched,whiteLight);
      rod(tip,pair(.89,H+.18),.065,etched,whiteLight);
      // A second, inward-facing band sits above the visitor's eye line.
      const motif=(t,h)=>pt(x,z,radius-.051,H+h,a+(b-a)*t);
      if(i%2){
        quad(motif(.085,.292),motif(.453,.496),motif(.857,.301),motif(.443,.101),etched,light);
        quad(motif(.097,.299),motif(.026,.433),motif(.025,.158),null,etched,light)
      }else{
        quad(motif(.059,.279),motif(.398,.391),motif(.82,.362),motif(.63,.165),etched,light);
        quad(motif(.363,.347),motif(.141,.52),motif(.702,.354),null,etched,light);
        quad(motif(.625,.357),motif(.702,.513),motif(.958,.43),motif(.739,.401),etched,light)
      }
      if(!(i%5)){
        const P=pt(x,z,radius,H+.6,a),top=6.8+(P[2]+24)*.343*(1-.35*(P[0]-18)/91);
        rod(P,[P[0],top-.21,P[2]],.028,brass,bronze)
      }
    }
  });
  figure(x,z)
}
// The upper walk continues tangentially from the ramp. Its two halves
// belong to different buildings and meet at the upper opening, x = 18.
function balustrade(a,b,y,Y=y){
  const p=h=>[a[0],y+h,a[1]],q=h=>[b[0],Y+h,b[1]];
  lineHit(a,b,.132,min(y,Y)-.201,max(y,Y)+1.03);
  quad(p(.001),p(.338),q(.338),q(.001),brass,galleryLight);
  rod(p(1.03),q(1.03),.078,etched,light);
  fine(()=>{
    rod(p(.393),q(.393),.039,etched,bronze);
    const n=ceil(hypot(b[0]-a[0],b[1]-a[1])/2.61);
    for(let i=0;i<n;i++){
      const t=i/n;
      const point=h=>[a[0]+(b[0]-a[0])*t,y+t*(Y-y)+h,a[1]+(b[1]-a[1])*t];
      rod(point(.33),point(1.022),.039,brass,bronze)
    }
  })
}
function terrace(L,R){
  const x=(L+R)/2;
  box(x,9.65,R-L,4.1,deck-.298,deck,0xb79f84,galleryLight);
  const top=schools.roofShape(x,9.65,R-L,4.1,deck-.058,0);
  top([L,deck,7.6],[L,deck,11.7],[R,deck,11.7],[R,deck,7.6]);
  restrictTop((u,v)=>u>=L-.000001&&u<=R+.000001&&v>=7.599999&&v<=11.700001);
  fine(()=>{
    for(const v of [8.18,11.12]){
      schools.patch(x,v,R-L,.083,deck+.016,brass,bronze);
      box(x,v,R-L,.085,deck-.344,deck-.307,etched,light)
    }
  })
}
function eastLanding(){
  terrace(18,62);
  for(const z of [7.6,11.7])balustrade([18,z],[62,z],deck);
  // Keep the ground-floor gallery and the foot of the ramp unobstructed.
  for(const x of [24,44])for(const z of [7.74,11.56]){
    drum(x,z,.054,deck-.276,.187,.239,brass,bronze,9);
    diskHit(x,z,.225,0,deck-.281)
  }
}
// Solve a continuous walking surface, including for slow descent. At a
// shared edge only the tread under the capsule centre owns the height.
// Otherwise the player's heel holds the high piece for another .29 m.
function restrictTop(inside){
  const roof=model.hit.at(-1).roof,top=roof.height;
  roof.height=(x,z)=>inside(x,z)?top(x,z):-Infinity
}
function aisle(x,z,w,lo,hi,c){
  const left=x-w*.5,right=x+w*.5;
  const a=[left,lo,z-.5],b=[left,hi,z+.5],d=[right,lo,z-.5],e=[right,hi,z+.5];
  const under=p=>[p[0],max(.002,p[1]-.265),p[2]];
  const A=under(a),B=under(b),D=under(d),E=under(e);
  quad(a,b,e,d,c,galleryLight);quad(A,D,E,B,plaster,galleryLight);
  quad(A,a,b,B,brass,bronze);quad(E,e,d,D,brass,bronze);
  const deck=schools.roofShape(x,z,w,1,min(A[1],B[1])+.24,0);
  deck(a,b,e,d);
  restrictTop((u,v)=>abs(v-z)<=.500001);
  fine(()=>{
    for(const u of [left+.106,right-.106])rod([u,lo+.019,z-.5],[u,hi+.019,z+.5],.026,etched,light)
  })
}
function theatre(){
  terrace(-46.3,18);
  balustrade([-46.3,7.6],[-46.3,11.7],deck);
  balustrade([-41.7,7.6],[18,7.6],deck);
  balustrade([-46.3,11.7],[-38,11.7],deck);
  balustrade([-20,11.7],[18,11.7],deck);
  for(const x of [-39,-11,8])for(const z of [7.74,11.56]){
    drum(x,z,.054,deck-.276,.187,.239,brass,bronze,9);
    diskHit(x,z,.225,0,deck-.281)
  }
  // Facing the tree, eight broad ochre steps double as an open gallery
  // overlooking the central exhibits. The central aisle runs on a slope.
  for(let i=0;i<8;i++){
    const z=12.2+i,h=deck+.244*(i+1);
    aisle(-29,z,2.44,h-.244,h,0xb49369);
    for(const x of [-34.11,-23.89])block(x,z,7.78,1,deck-.298,h,i%2?0x916b4e:0x856347,galleryLight);
    for(const x of [-38,-20])balustrade([x,z-.5],[x,z+.5],h);
    fine(()=>{
      for(const x of [-34.11,-23.89])box(x,z-.491,7.73,.047,h-.127,h-.093,etched,light);
      for(const s of [-1,1]){
        const x=-29+s*5.145;
        for(let j=-2;j<=2;j++)box(x+j*1.19,z,1.091,.723,h+.004,h+.057,0x6a4a39,galleryLight)
      }
    })
  }
  balustrade([-38,19.7],[-20,19.7],deck+.244*8);
  // An independent return stair passes over the original ground route.
  // Each tread, side panel and handrail follows its own elevation, so the
  // pedestrian passage below the flight stays open at z = 0.
  for(let i=0;i<22;i++){
    const z=7.1-i,y=deck-(deck-.07)*(i+1)/22;
    aisle(-44,z,2.2,y,y+(deck-.07)/22,0xb89371);
    for(const x of [-45.7,-42.3])block(x,z,1.2,1,max(.002,y-.265),y,plaster,galleryLight);
    for(const x of [-46.3,-41.7])balustrade([x,z-.5],[x,z+.5],y);
    if(i<21)fine(()=>{
      for(const x of [-45.7,-42.3])box(x,z-.49,1.16,.037,y-.077,y-.045,etched,light)
    })
  }
}
