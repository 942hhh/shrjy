// The delivery hatch shares its glass, moving door, steering and damage
// mesh with the fleet. The short overhangs leave room for the rising lamps.
function summitCoupe(){
 const {w,d,h,axle,track,r,tyre}=drivingProfiles[40];
 const p=special(40,w,d,h,axle,track,r,tyre,4,.151,h,
   [-.976,-.406,.915,1.926,.628,.805,.877],
   [[-d/2,.743,.635,.631],[-2.006,.782,.665,.658],[-1.766,.796,.697,.703],
    [-1.496,.807,.722,.744],[-1.2,.8125,.759,.779],[-.976,.811,.784,.796],
    [-.806,.802,.733,.794],[-.54,.799,.702,.797],[.276,.799,.72,.817],
    [.734,.801,.746,.827],[1.2,.8125,.782,.849],[1.534,.808,.828,.861],
    [1.926,.785,.874,.866],[d/2,.769,.852,.836]]);
 p.aw=.341;
 p.twoDoor=true;
 lampsByStyle[40]=[.539,.763,-2.035,.526,.718,2.074];
 markers[40]=[.682,.727,2.067,.361,.711,2.077];
 return p
}
function summitMask(g,p,level){
 const z=p.H,trim=0x18212a,dark=0x101921,edge=0x4b565d;
 // Black impact bumpers with a recessed face and separate overriders.
 for(const dir of both){
   const front=dir<0,plateY=front?.391:.465;
   const panel=(x,y,depth,w,h,d,c,m=0)=>g.box(x,y,(z+depth)*dir,w,h,d,c,m);
   panel(0,front?.398:.431,.003,1.583,front?.205:.243,.156,trim,matte);
   panel(0,front?.48:.519,.078,1.562,.022,.018,edge);
   panel(0,front?.264:.277,-.016,1.503,.104,.104,body);
   panel(0,.194,.022,1.535,.039,.118,dark,matte);
   panel(0,plateY,.088,.462,.154,.025,ink);
   panel(0,plateY,.106,.431,.13,.014,0x1b618c);
   if(!level)districtTag(g,40,plateY,(z+.119)*dir,dir);
   for(const s of both){
      panel(s*.469,.261,.042,.394,.065,.023,carbon);
      panel(s*.522,.415,.085,.353,.031,.02,black);
      if(front){
         panel(s*.648,.421,.098,.179,.064,.018,amber,indic);
         panel(s*.442,.339,.098,.142,.076,.024,0xffc34c,refl)
      }else panel(s*.687,.36,.089,.136,.027,.024,ruby);
      if(!level){
         panel(s*.453,.264,.058,.334,.013,.014,grey);
         panel(s*.271,plateY,.082,.021,.137,.015,grey)
      }
   }
 }
 g.box(0,.582,-z-.01,1.486,.147,.088,ink);
 g.box(0,.608,-z-.056,.789,.022,.012,grey);
 g.box(0,.562,-z-.056,.789,.012,.014,edge);
 g.box(0,.621,-z-.07,.146,.037,.028,0x913629);
 g.box(0,.718,z+.01,1.522,.252,.069,trim);
 g.box(0,.827,z+.047,1.448,.022,.015,0x702228);
 g.box(0,.61,z+.05,1.47,.016,.017,0x813535);
 g.box(0,.731,z+.055,.524,.148,.024,black);
 if(!level)hatchBadge(g,z+.078);
 for(const s of both){
   // Each sealed beam occupies a wedge cut into the bonnet. The outer
   // shell and bezel surround the lens without overlapping its plane.
   const x=s*.544;
   g.box(x,.593,-z-.06,.301,.071,.028,0xffdfaa,refl);
   g.box(s*.715,.593,-z-.052,.091,.084,.034,amber,indic);
   const rows=[-1,1].map(k=>{
     const a=x+k*.163;
     return [[a,.633,-2.016],[a,.857,-2.016],[a,.744,-1.682],[a,.634,-1.682]]
   });
   g.link(rows[0],rows[1],dark,true);
   for(const row of rows)g.face(row,carbon);
   g.box(x,.804,-1.846,.34,.029,.363,body,0,0,.322);
   g.box(x,.755,-2.023,.304,.16,.026,black);
   g.box(x,.754,-2.041,.259,.126,.019,alloy);
   g.box(x,.754,-2.056,.223,.104,.018,led);
   g.box(s*.517,.718,z+.054,.421,.157,.025,0x52191c);
   g.box(s*.491,.744,z+.073,.251,.078,.02,stop);
   g.box(s*.491,.676,z+.073,.254,.032,.02,ruby);
   g.box(s*.677,.738,z+.073,.095,.089,.02,indic);
   g.box(s*.329,.727,z+.074,.057,.103,.018,rLamp);
   g.box(s*.726,.698,z-.04,.136,.037,.152,0x792225);
   g.box(s*.746,.9,z-.119,.048,.079,.161,trim);
   if(!level){
      for(let i=-2;i<=2;i++){
         g.box(x+.043*i,.754,-2.069,.006,.093,.008,0xdddaca,refl);
         g.box(s*.49+.047*i,.744,z+.086,.007,.077,.008,0xa92827)
      }
      g.box(s*.335,.892,z-.115,.048,.098,.116,black);
      const seam=[-1.723,-1.469,-1.204,-.973].map(v=>{
         const [w,height]=profile(p,v);
         return [s*w*.796,height+.021,v]
      });
      g.rail(seam,.009,.009,grey)
   }
 }
 // Low rear lip with a central brake strip. The plate uses the car's
 // persistent fleet code on both ends, including after a tail impact.
 g.box(0,.94,z-.071,1.541,.058,.178,dark,0,0,-.115);
 g.box(0,.923,z+.026,.314,.028,.023,stop);
 g.disc(-.56,.172,z-.008,.059,.193,silver,2,alloy,12)
 g.disc(-.56,.172,z+.093,.046,.011,black,2,matte,12)
}
function summitDoors(g,p,level){
 const trim=0x14202a;
 for(const s of both){
   // The thin waist moulding stays well above the black rocker panel.
   // End caps wrap onto the bumpers, clear of the rotating wheels.
   for(const sign of both){
     const cap=sign>0;
     g.box(s*.771,.391,sign*1.878,.075,.238,.476,trim,matte);
     g.box(s*.784,.276,sign*1.858,.058,.067,.427,body);
     g.box(s*.79,cap?.488:.462,sign*1.875,.058,.022,.444,0x444c52);
     g.box(s*.769,cap?.699:.568,sign*1.96,.076,.078,.206,trim);
     g.box(s*.799,cap?.699:.568,sign*1.97,.026,.052,.155,cap?ruby:amber,cap?stop:indic)
   }
   g.box(s*.775,.279,0,.088,.222,1.648,trim,matte);
   g.box(s*.804,.384,0,.033,.039,1.63,black);
   g.box(s*.8,.439,0,.025,.021,1.647,carbon);
   g.box(s*.792,.171,0,.06,.048,1.688,0x263038);
   g.box(s*.801,.704,.344,.032,.06,.179,ink);
   g.box(s*.819,.717,.344,.021,.021,.164,0x6d797f,alloy);
   if(!level){
     deliveryWordmark(g,s);
     const q=(y,z)=>[s*(profile(p,z)[0]+.005),y,z];
     g.rail([q(.768,-.807),q(.48,-.81),q(.42,-.77),q(.42,.451),q(.489,.501),q(.812,.501)],.012,.011,iron);
     g.rail([q(.769,-.807),q(.799,.521)],.022,.01,ink);
     g.box(s*.824,.68,.374,.009,.015,.015,silver,alloy)
   }
 }
}
// Pixel strokes in a shared 16-unit grid. Bake the door sign
// as adjacent runs, so paint and ink share a surface
// under side impacts. Nothing is projected or redrawn over a moving car.
function deliveryWordmark(g,s){
 const h=16,w=106,size=.0102;
 const rows=Array.from({length:h},()=>new Uint8Array(w));
 const paint=(u,v,n=1,m=1,c=1)=>{
   for(let y=v;y<v+m;y++)rows[y].fill(c,u,u+n)
 };
 // 藤
 paint(0,1,16);paint(4,0,1,4);paint(11,0,1,4);
 paint(1,4,5);paint(1,5,1,9);paint(5,5,1,11);
 paint(2,8,3);paint(2,11,3);paint(0,14,1,2);paint(4,15);
 paint(7,4);paint(13,4);paint(10,4,1,3);paint(7,6,8);paint(9,7);paint(12,7);
 paint(6,8,10);paint(8,9);paint(13,9);paint(6,10,2);paint(14,10,2);
 paint(10,10,1,6);paint(8,11);paint(12,11);paint(7,12);paint(13,12);
 paint(7,13,2);paint(12,13,2);paint(6,14);paint(14,14);paint(9,15);
 // 原
 paint(19,0,14);paint(19,1,1,12);paint(18,13,1,3);paint(26,1);paint(25,2);
 paint(22,3,10);paint(22,4,1,6);paint(31,4,1,6);paint(23,6,8);paint(22,9,10);
 paint(26,10,1,6);paint(24,15,2);paint(23,11,2);paint(21,12,2);paint(20,13);
 paint(29,11);paint(30,12,2);paint(32,13,2);
 // 豆
 paint(36,1,15);paint(38,4,11);paint(38,5,1,4);paint(48,5,1,4);paint(38,9,11);
 paint(39,11);paint(40,12,1,2);paint(47,11);paint(46,12,1,2);paint(36,14,16);
 // 腐
 paint(62,0,2);paint(55,1,15);paint(55,2,1,12);paint(54,14,1,2);
 paint(60,2);paint(59,3);paint(58,4,1,4);paint(57,5);
 paint(60,3,10);paint(66,2,1,6);paint(61,5,2);paint(63,6);paint(65,7);
 paint(57,8,13);paint(57,9,1,7);paint(69,9,1,7);paint(68,15);
 paint(63,7);paint(63,9,1,2);paint(61,10,2);paint(64,10,2);paint(59,11,2);paint(66,11,2);
 paint(63,12);paint(61,13,2);paint(64,13,2);paint(59,14,2);paint(66,14,2);
 // 店 and a square mountain stamp
 paint(79,0,2);paint(80,1);paint(73,2,15);paint(73,3,1,10);paint(72,13,1,3);
 paint(80,4,1,6);paint(81,6,6);paint(76,9,11);paint(76,10,1,6);paint(86,10,1,6);paint(77,14,9);
 paint(91,1,14,14,2);
 paint(97,3,2,9,0);paint(93,6,2,6,0);paint(101,6,2,6,0);paint(93,11,10,2,0);
 const at=(u,v)=>[s*.814,.655-size*v,-.16-s*size*(u-w/2)];
 // Roll the small lip back into the door. Its long edges are split to
 // follow the same curve as the lettering when the door folds inward.
 const lip=(a,b)=>g.q(a,b,shift(b,-s*.047),shift(a,-s*.047),0xdcd9cf);
 for(let x=0;x<w;x+=6){
    const right=min(x+6,w);
    lip(at(x,0),at(right,0));lip(at(right,h),at(x,h))
 }
 for(let y=0;y<h;y++){lip(at(0,y+1),at(0,y));lip(at(w,y),at(w,y+1))}
 for(let y=0;y<h;y++)for(let x=0;x<w;){
   const color=rows[y][x];let next=x+1;
   while(next<w&&next<x+6&&rows[y][next]===color)next++;
   g.q(at(x,y+1),at(next,y+1),at(next,y),at(x,y),color===1?0x101d26:color===2?0xbc402b:0xf4f2e9);
   x=next
 }
}
function hatchBadge(g,z){
 const letters=[[14,17,17,31,17,17,17],[31,16,16,30,16,16,31],[14,17,17,14,17,17,14],[15,16,16,30,17,17,14]];
 // A hard, one-pixel horizontal stroke disappears between scanlines when
 // the chase camera bobs. Keep a solid core and interpolate silver into
 // the surrounding black. The glyphs follow the bent panel in one draw.
 const cell=.015,step=u=>floor(u/2)+((u&1) ? .081 : -.081);
 const pigment=(u,v)=>{
   const x=floor(u/2),y=floor(v/2);
   if(x<0||x>23||y<0||y>6||x===12)return black;
   const j=x>12?x-1:x,c=floor(j/6);
   return letters[c][y]&(16>>(j%6)) ? (c<2?silver:bright) : black
 };
 // Two samples per axis per cell, plus a one-sample black border.
 const slots=new Int32Array(50*16).fill(-1);
 const sample=(u,v,color)=>{
   const key=(v+1)*50+u+1;
   if(slots[key]>=0)return slots[key];
   const i=g.p.length/3,y=3-step(v);
   g.p.push((step(u)-11.5+.09*y)*cell,.731+y*cell,z);
   g.n.push(0,0,1);
   g.a.push((color>>16)/255,(color>>8&255)/255,(color&255)/255,0);
   g.t.push(g.L,g.j);
   slots[key]=i;
   return i
 };
 for(let y=-1;y<14;y++)for(let x=-1;x<48;x++){
   const a=pigment(x,y+1),b=pigment(x+1,y+1),c=pigment(x+1,y),d=pigment(x,y);
   if(a===black&&b===a&&c===a&&d===a)continue;
   const A=sample(x,y+1,a),B=sample(x+1,y+1,b),C=sample(x+1,y,c),D=sample(x,y,d);
   // Join diagonal strokes across corners instead of breaking one slant.
   if((a!==c&&b===d)||(a===black&&c===black&&b!==black&&d!==black))g.i.push(B,C,D,B,D,A);
   else g.i.push(A,B,C,A,C,D)
 }
}
