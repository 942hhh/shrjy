const buoy=0xff603c,mint=0x38ead1;
function marker(p,y,finish,lean){
 const f=trs(world,p.x,y,p.z,1,1,1,PI-p.a);
 for(const side of [-1,1]){
   const x=side*R.flag;
   const tint=finish?gold:lean*side>0?mint:buoy;
   model(f,x,.09,0,.569,.314,.569,tint,0,0,0,0,wheel);
   model(f,x,.316,0,.397,.134,.397,cream,0,0,0,0,wheel);
   model(f,x,.516,0,.297,.287,.297,tint,5,0,0,0,wheel);
   const high=finish?4.43:1.35;
   model(f,x,high/2,0,.056,high,.056,blue);
   model(f,x,high-.175,0,.081,.364,.081,cream,5);
   if(finish){
     for(let i=0;i<5;i++)for(let k=0;k<2;k++)
       model(f,x+side*(i+.5)*.252,4.23-k*.252,0,.25,.25,.047,(i+k)%2?blue:cream,5);
     model(f,x,2.17,0,.159,3.44,.159,gold,5)
   }else{
     const tip=side*.403;
     model(f,x+tip,high-.176,0,.69,.349,.063,tint,5,0,0,.043*sin(game.clock*4+side));
     model(f,x+tip*.55,high-.174,-.038,.079,.348,.029,cream,5)
   }
 }
 if(finish){
   for(let i=-14;i<=14;i++){
     const x=i*.441;
     model(f,x,.051,0,.426,.02,.331,i%2?cream:gold,5,0,0,0,drops);
     model(f,x,4.469,.03,.426,.14,.099,i%2?cream:gold,5)
   }
   return
 }
 // Broken foam lines rolled diagonally across the channel precede the
 // physical disturbance. No solid body or wake remains outside this race.
 for(let i=-20;i<=20;i++){
   const x=i*.289,bump=.041*sin(game.clock*6+i);
   model(f,x,.091+bump,lean*x*.19,.267,.05+bump,.155+bump,foam,5,-lean*.194,-.097,0,drops);
   if(abs(i)%3===1)model(f,x,.06,.48+lean*x*.19,.39,.03,.11,foam,5,0,0,0,drops)
 }
}
function draw(){
 if(!active())return;
 const s=game.rules;
 racer(game.player,s,s,0);
 if(s.phase==='ready')return;
 if(racing(s))s.rivals.forEach((r,i)=>racer(game.folk[i],s,r,r.lane));
 for(const [d,w] of s.c.waves){
   if(d<s.d-6||d>s.d+58)continue;
   const p=R.place(s.c,d);
   marker(p,currentAt(p.x,p.z).h,false,w)
 }
 if(s.c.length-s.d<97){
   const p=R.place(s.c,s.c.length);
   marker(p,currentAt(p.x,p.z).h,true,0)
 }
}
function smooth(t){t=clamp(t);return t*t*(3-2*t)}
function eye(){
 if(!active())return false;
 const s=game.rules,preview=s.phase==='ready'?1:s.phase==='count'?(1-smooth(s.age/1.8)):0;
 const panel=!racing(s);
 const front=game.reduce&&s.phase==='count'?0:preview;
 const offset=s.phase==='count'?1-smooth(s.age/.54):panel?1:0;
 const pos=R.place(s.c,s.d),h=currentAt(pos.x,pos.z).h;
 const heading=pos.a+front*2.51;
 // Keep the waterline level. Tilt only the seat and rider, never the lens.
 const tall=W<=H,delta=clamp(s.speed/10);
 const chase=(tall?7.67:6.42)+.33*delta;
 const door=R.floats[s.index].id==='door';
 const d=mix(chase,tall?5.23:4.15,front),high=mix(door?3.86:3.52,door?2.37:1.45,front);
 const forward=(tall?1.6:1.8)*(1-front);
 const y=mix(door?.76:1.02,door?.47:.735,front),sinA=sin(heading),cosA=cos(heading);
 const fov=mix(tall?62:56,tall?55:43,front);
 const span=2*hypot(forward+d,high-y)*Math.tan(fov*PI/360);
 const previewSide=door?.27:.252;
 const ratio=s.phase==='ready'||s.phase==='count'?previewSide:.204;
 const side=tall?0:span*min(ratio*W/max(1,H),.68)*offset,up=tall?-span*.193*offset:0;
 const atX=pos.x+cosA*side,atZ=pos.z+sinA*side;
 camera.position.set(atX-sinA*d,h+high+up,atZ+cosA*d);
 camera.lookAt(atX+sinA*forward,h+y+up,atZ-cosA*forward);
 camera.fov=fov;camera.updateProjectionMatrix();camera.updateMatrixWorld(true);
 viewChanged=false;return true
}
