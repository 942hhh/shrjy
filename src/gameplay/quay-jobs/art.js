// Y up, +Z toward the vendor. All props and tools move in cart space.
const QuayArt=(()=>{
 const cream=0xfff3d8,brass=0xf7b74d,ink=0x203440,teal=0x147066,
   steel=0xbdd3cb,red=0xb13222,honey=0x944021,wood=0xbb7243;
 const colors=[0xf6b74e,0xe83932,0xffebbf,0x623147];
 const at=(f,x,y,z,p=0,r=0,a=0)=>BModel.frame(f,x*1000,y*1000,z*1000,p,r,a);
 const box=(f,x,y,z,w,h,d,c,a=0,p=0,r=0,id=0)=>model(f,x,y,z,w,h,d,c,id,a,p,r);
 const ball=(f,x,y,z,w,h,d,c,a=0,id=0)=>model(f,x,y,z,w,h,d,c,id,a,0,0,loose);
 let circles,cups;
 const disc=(f,x,y,z,w,h,c,d=w,p=0,id=0)=>model(f,x,y,z,w,h,d,c,id,0,p,0,circles);
 const cup=(f,x,y,z,w,h,c)=>model(f,x,y,z,w,h,w,c,0,0,0,0,cups);
 const rise=t=>{t=clamp(t);return t*t*(3-2*t)};
 const closing=s=>s.phase==='leave'?rise(s.t/.72):0;
 const handoff=s=>s.phase==='give'?rise(s.t/.8):s.phase==='paid'||s.phase==='leave'?1:0;
 function bar(f,x,y,z,X,Y,Z,w,c){
   const a=X-x,b=Y-y,d=Z-z;
   box(f,(x+X)*.5,(y+Y)*.5,(z+Z)*.5,w,w,hypot(a,b,d),c,atan2(a,d),-atan2(b,hypot(a,d)))
 }
 function counter(base,s,ice){
   const color=ice?teal:red;
   box(base,0,.615,0,1.69,.52,.79,color);
   box(base,0,.833,0,1.86,.078,.904,ink);
   for(let i=-4;i<=4;i++)box(base,i*.21,.896,0,.209,.047,.942,i%2?wood:0xc5844d);
   for(const sign of [-1,1]){
     box(base,0,.888,.465*sign,1.923,.051,.034,brass);
     box(base,.945*sign,.888,0,.032,.057,.96,color);
     box(base,.854*sign,1.374,-.38,.037,1.875,.037,color);
     box(base,.854*sign,1.79,-.38,.046,.09,.046,brass);
     const lantern=at(base,.735*sign,1.978,-.371,0,.05*sin(s.anim*1.84+sign));
     box(lantern,0,.13,0,.009,.244,.009,ink);
     ball(lantern,0,0,0,.14,.17,.14,ice?0xffbd48:0xff5527,0,7);
     for(const r of [-1,1])disc(lantern,0,.071*r,0,.079,.028,brass);
     box(lantern,0,-.121,0,.018,.074,.018,red);
     for(const side of [-1,1]){
       disc(base,.649*sign,.213,.391*side,.422,.069,ink,.422,HPI);
       disc(base,.649*sign,.213,.438*side,.275,.038,steel,.275,HPI);
       disc(base,.649*sign,.213,.461*side,.124,.026,brass,.124,HPI)
     }
   }
   box(base,0,2.257,-.38,1.91,.04,.04,wood);
   for(let i=-5;i<=5;i++){
     const x=i*.183,c=i%2?color:cream;
     box(base,x,2.3,-.305,.182,.029,.467,c,0,.109);
     box(base,x,2.227,-.525,.182,.11,.031,c);
     disc(base,x,2.18,-.525,.179,.033,c,.096,HPI)
   }
   // A washable mat, rolled towels and two nested paper cups.
   box(base,0,.924,.033,1.22,.009,.744,ice?0x88c5bc:0x78281e);
   for(const sign of [-1,1]){
     box(base,0,.931,.033+sign*.34,1.2,.004,.009,cream);
     box(base,sign*.73,.947,.189,.204,.054,.317,cream,sign*.07);
     box(base,sign*.73,.976,.282,.201,.007,.029,color,sign*.07);
     disc(base,sign*.73,.989,-.117,.144,.14,cream);
     for(let i=0;i<4;i++)disc(base,sign*.73,1.06+.012*i,-.117,.155,.009,i%2?cream:color)
   }
 }
 const looks=[];
 function customer(f,s){
   const v=s.order;if(!v||s.phase==='fault')return;
   const j=v.guest,art=People.art;
   const style=looks[j]??=BModel.style({...WardrobeB.generate('quay/'+j),
     sex:[0,1,1,0,0,1,1,0][j],hat:[1,0,0,0,0,2,0,3][j],glasses:j===3?1:0,coat:[4,9,5,1,3,0,11,7][j]});
   const arrival=s.phase==='arrive'?1-rise(s.t/1.19):0,leave=closing(s),walk=arrival+leave;
   const moving=4*walk*(1-walk),stride=sin(walk*PI*5)*moving;
   const pass=s.kind==='jelly'?handoff(s):0,paid=s.phase==='paid';
   const wave=paid&&s.kind==='sticks'&&v.wage>=8?sin(PI*clamp(s.t/1.4)):0;
   const body=at(f,-.51*arrival+leave*1.57,0,-1.012-1.86*arrival-.408*leave,0,0,-1.16*leave);
   const sway=.019*sin(s.anim*2.74+j),bounce=.042*abs(stride);
   const hip=at(body,0,.84+bounce,0),torso=at(hip,0,0,.024,.069+.095*pass,sway);
   const glance=!paid?.085:0,shake=paid&&v.wage<8?.23*sin(min(s.t,1)*TAU*2):0;
   const head=at(torso,0,.683,.028,glance+.024*sin(s.anim*2.21),0,shake);
   art.torso(style,torso,hip);art.head(style,head,s.anim,{offset:j*.38,expression:paid&&v.wage>=7?'smile':''});
   for(const side of [-1,1]){
     const pace=stride*side,rise=.098*max(0,pace),shoe=V(.132*side,.119+rise,.214*pace);
     art.leg(style,body,side,V(.124*side,.718+bounce,0),V(.137*side,.421+rise*.55,.087+.101*pace),shoe,
       at(body,shoe.x,shoe.y,shoe.z,rise));
     const salute=side<0?wave:0;
     const wrist=V(side*(.356-.193*pass+.15*salute),.733+.443*pass+.674*salute,
       .107+.385*pass+.14*salute-.12*pace*(1-pass));
     art.arm(style,body,side,V(side*.334,1.194+bounce,.037),V(side*.363,.933+.199*salute,.081+.24*pass+.045*salute),wrist)
   }
   return body
 }
 function grasp(f,side,x,y,z,angle){
   const style=People.of(player,true),art=People.art;
   const wrist=V(x+side*.056,y-.012,z+.046);
   const elbow=V(.32*side+.15*x,1.054+.24*(y-1),.531+.34*z);
   art.arm(style,f,side,V(.38*side,1.135,1.148),elbow,wrist,0,false);
   art.put(art.segment(f,elbow,wrist,.25))(0,-228,0,86,65,88,style.skin,2);
   const palm=art.put(at(f,x,y,z,.14,.07*side,angle));
   palm(41*side,0,28,76,81,91,style.skin,2);
   for(let i=0;i<4;i++){
     const offset=(i-1.5)*20;
     palm(4*side,-17,offset+12,57,31,19,i%2?style.skin:BModel.tone(style.skin,.93),2,-.12*side);
     palm(-16*side,-3,offset+12,22,32,19,style.skin,2,.1*side)
   }
   palm(8*side,28,-2,53,27,35,style.skin,2,-.31*side)
 }
 function topping(f,n,x,y,z,r=1){
   for(let i=0;i<9;i++){
     const a=2.382*i+n,d=.016*r*sqrt(i),u=x+sin(a)*d,w=z+cos(a)*d;
     const h=y+.007*(i%3);
     if(n===0)ball(f,u,h,w,.024,.02,.028,i%2?colors[n]:0xffda8a,a);
     if(n===1)box(f,u,h,w,.032,.011,.017,i%2?colors[n]:0xff7162,a,.15,-.1);
     if(n===2)ball(f,u,h,w,.039,.038,.037,colors[n],a);
     if(n===3)ball(f,u,h,w,.022,.018,.029,i%2?colors[n]:0x3d1c33,a)
   }
 }
 const jar=i=>[(i<2?-1:1)*.355,i%2?.153:-.122];
 function ingredients(f,s){
   for(let i=0;i<4;i++){
     const [x,z]=jar(i);
     disc(f,x,.945,z,.205,.027,teal);
     cup(f,x,1.002,z,.213,.11,cream);
     disc(f,x,1.048,z,.217,.013,teal);
     disc(f,x,1.058,z,.211,.009,cream);
     disc(f,x,1.064,z,.183,.006,colors[i]);
     topping(f,i,x,1.075,z,1.48);
     if(s.toppings&(1<<i))disc(f,x,.959,z,.214,.01,0x9effc4,.214,0,7)
   }
   // The long brass spoon arcs from its jar to the center of the bowl.
   const pour=s.phase==='pour',k=pour?clamp(s.t/.89):0;
   const swing=rise(k/.3)-rise((k-.74)/.26);
   const x=.047*sin(PI*3*k),z=mix(-.236,.015,swing),y=1.139+.231*swing;
   disc(f,0,.955,-.25,.197,.047,steel);
   cup(f,0,1.046,-.25,.217,.143,0xcf8440);
   disc(f,0,1.116,-.25,.219,.021,brass);
   disc(f,0,1.129,-.25,.188,.009,honey);
   const spoon=at(f,x,y,z,0,-swing*.82);
   disc(spoon,0,0,0,.123,.035,brass);
   disc(spoon,0,.019,0,.108,.01,honey);
   const endX=.253+.013*swing,endY=1.253+.151*swing,endZ=-.18+.319*swing;
   bar(f,x,y,z,endX,endY,endZ,.018,brass);
   if(pour){
     grasp(f,1,endX,endY,endZ,-.64);
     if(k>.27&&k<.8){
       const high=y-.036;
       disc(f,x-.048,(high+1.104)*.5,z,.019,high-1.104,0xaa4d1f)
     }
   }
 }
 function bowl(f,s,body){
   const st=s.phase,v=s.order;
   const hand=handoff(s),stationary=hand<1||!body;
   const base=stationary?at(f,0,.94+.159*hand+.118*sin(hand*PI),.067-.582*hand):at(body,0,1.099,.497);
   disc(base,0,.011,0,.234,.022,teal);
   cup(base,0,.076,0,.381,.121,cream);
   disc(base,0,.13,0,.383,.018,teal);
   disc(base,0,.143,0,.399,.016,cream);
   const glaze=st==='pour'?rise((s.t-.243)/.393):s.syrup?1:0;
   disc(base,0,.151,0,.368,.007,glaze>.53?honey:0xbddece);
   const foam=s.spin/6;
   for(let i=0;i<19;i++){
     const a=i*2.399,d=.035*sqrt(i);
     const x=sin(a)*d,z=cos(a)*d,h=.151+.012*foam+.003*(i%3);
     ball(base,x,h,z,.06,.012+.021*foam,.064,i%3?0xecf6e3:0xd4f8ef,a);
     if(glaze>i/19)ball(base,x+.005,h+.013,z,.054,.016,.053,i%3?0xc47536:0xaf4b14,a)
   }
   for(let i=0;i<4;i++)if(s.toppings&(1<<i)){
     const [x,z]=jar(i);
     const a=.74+i*HPI,g=s.drop?.n===i?rise((s.anim-s.drop.at)/.34):1;
     topping(base,i,mix(x,.079*sin(a),g),.189+.179*sin(PI*g),mix(z-.067,.079*cos(a),g))
   }
   if(st==='rub'||st==='syrup'&&!s.syrup&&s.t<.14){
     const pulse=sin(s.spin*PI),dx=pulse*.047,h=1.196+.019*cos(s.spin*TAU);
     const bag=at(f,dx,h,.079,.018,.12*pulse);
     ball(bag,0,-.034,0,.158,.117,.152,0xe2ca9b);
     ball(bag,0,.003,0,.162,.052,.115,0xffebc1);
     for(let i=-2;i<=2;i++)box(bag,i*.017,.038,.005,.019,.074,.029,cream,0,0,-i*.149);
     disc(bag,0,.016,0,.079,.016,red);
     for(const side of [-1,1])grasp(f,side,dx+.076*side,h-.019,.07+side*pulse*.044,side*.54);
     for(let i=0;i<7;i++){
       const a=TAU*i/7+s.spin;
       disc(f,.124*sin(a),1.105,.067+.12*cos(a),.024+.005*(i%2),.008,0xf4fffb)
     }
   }
   if(st==='give'&&hand<1)for(const side of [-1,1]){
     grasp(f,side,.197*side,.995+.159*hand+.118*sin(hand*PI),.072-.582*hand,side*.69)
   }
   if(v&&st==='paid')bar(base,.126,.146,0,.153,.3,.011,.018,cream)
 }
 function rack(f,s){
   for(const sign of [-1,1]){
     const x=sign*.281;
     box(f,x,.944,0,.469,.027,.621,sign<0?0xb6422d:teal);
     box(f,x,.962,0,.423,.014,.578,sign<0?0xefb778:0x95cfb1);
     for(const side of [-1,1]){
       box(f,x+side*.224,.966,0,.023,.049,.621,sign<0?red:teal);
       box(f,x,.966,side*.299,.431,.049,.021,sign<0?red:teal);
       box(f,x,.991,side*.298,.173,.005,.023,brass)
     }
   }
   // Fixed positions in each tray make the flight, impact and resting
   // pose agree even when several skewers are airborne simultaneously.
   const n=s.order?.target||0;
   for(let i=0;i<n;i++){
     const flight=s.tosses[i],k=flight?clamp((s.anim-flight.at)/tossTime):0;
     const a=4.58*(i+1),dx=sin(a)*.137;
     const x=mix(-.281+dx,.281+.124*cos(a*1.4),k);
     const arc=4*k*(1-k),tilt=mix(.224*cos(a),.221*sin(a),k);
     const y=.978+mix(n-i-1,i,k)*.00231+.209*arc;
     const stick=at(f,x,y,.02*cos(a),.24*arc,0,tilt+PI*2*k);
     box(stick,0,0,0,.009,.009,.488,0x8c4924);
     box(stick,0,.002,.023,.0097,.008,.427,i%3?0xf9d293:0xeac486);
     box(stick,0,.004,-.187,.011,.008,.064,i%2?0xb74019:0x823b1d);
     if(i===s.tosses.length&&s.phase==='count'){
       disc(f,x,y+.015,.225,.031,.009,0xffed8a,.031,0,7)
     }
   }
 }
 function draw(s){
   if(!circles){
     circles=new Batch(new T.CylinderGeometry(.5,.5,1,24),108,true);
     cups=new Batch(new T.CylinderGeometry(.5,.337,1,24),12,true)
   }
   const {x,y,z,a}=s.site,base=trs(M(),x,y,z,1,1,1,a);
   const ice=s.kind==='jelly';
   counter(base,s,ice);
   const body=customer(base,s);
   if(ice){ingredients(base,s);bowl(base,s,body)}else rack(base,s)
 }
 function eye(s,dt){
   const {x,y,z,a}=s.site;
   const ice=s.kind==='jelly',portrait=clamp((1.38-W/H)/.91);
   const close=['rub','syrup','pour','top','count'].includes(s.phase)?1:s.phase==='give'?1-handoff(s):0;
   const lens=s.lens??={focus:0};
   const k=lens.focus=damp(lens.focus,close,9.5,dt>0?dt:1/60);
   const X=0,Y=mix(1.714,ice?1.871:1.915,k),Z=mix(1.304,.659+.154*portrait,k);
   const x0=0,y0=mix(1.219,ice?1.091:.981,k),z0=mix(-.022,.05,k);
   camera.position.set(x+cos(a)*X+sin(a)*Z,y+Y,z+cos(a)*Z-sin(a)*X);
   camera.lookAt(x+cos(a)*x0+sin(a)*z0,y+y0,z+cos(a)*z0-sin(a)*x0);
   const distance=hypot(X-x0,Y-y0,Z-z0);
   camera.fov=min(98,max(mix(63,ice?52:55,k),2*atan2(mix(.623,.614,k)*H/W,distance)*180/PI));
   camera.updateProjectionMatrix();camera.updateMatrixWorld();viewChanged=false;return true
 }
 return {draw,eye}
})();
