// Metres in hand space. Origin is the firing palm, -Z points down the
// barrel. A missing front grip leaves the other arm free to swing.
const HeldGear=(()=>{
 const spec=(tip,top,reach,x=-.047,y=.048)=>({tip,top,support:reach==null?null:V(x,y,-reach)});
 const shapes={
   pulse:spec(.272,.211),rapid:spec(.458,.225,.207),storm:spec(.708,.258,.266),
   fan:spec(.642,.212,.271),bolt:spec(.579,.221,.238),rail:spec(.751,.252,.237),
   glaze:spec(.549,.315,.211),arc:spec(.549,.301,.211),
   shell:spec(.635,.322,.21,-.076,.029),rift:spec(.628,.326,.179,-.077,.04),
   orbit:spec(.634,.336,.183,-.061,.04),nova:spec(.698,.314,.205,-.084,.034),
   swirl:spec(.384,.299,.008,-.336,0)
 };
 const key=g=>g.slot===2?'nova':g.slot===3?'swirl':g.gear?.k;
 const shape=g=>shapes[key(g)]||shapes.pulse;
 const loading=g=>g.slot===0&&g.reload>0&&g.gear?.reload?sin(PI*clamp(g.reload/g.gear.reload)):0;
 const shoulder=V(),palm=V(),axis=V(),pole=V();
 function limitReach(gun,body,q,contact){
   shoulder.set(q*.354,.358,0).applyMatrix4(body);
   if(contact)axis.copy(contact).applyMatrix4(gun);
   else axis.setFromMatrixPosition(gun);
   const length=axis.sub(shoulder).length();
   if(length>.5)gun.setPosition(palm.setFromMatrixPosition(gun).addScaledVector(axis,.5/length-1))
 }
 function bendArm(frame,q,shoulder,elbow,palm){
   axis.subVectors(palm,shoulder);
   const d=max(.001,axis.length()),along=.5*(d+(.263**2-.25**2)/d);
   axis.multiplyScalar(1/d);
   pole.set(q*.49,-1,-.1).transformDirection(frame);
   pole.addScaledVector(axis,-pole.dot(axis)).normalize();
   elbow.copy(shoulder).addScaledVector(axis,along).addScaledVector(pole,sqrt(max(.0021,.263**2-along**2)));
 }
 return {key,shape,loading,limitReach,bendArm}
})();
// Additional details for the playable character. Use the same instanced
// world mesh as the pedestrians, so the body, clothing and carried items
// all receive daylight, street lights, fog and ambient shading together.
const HeroLook=(()=>{
 const gun=M(),palmPoint=V(),attachment=M();
 const ink=0x15253b,soft=0x34465b,gold=0xffb421,cream=0xffefc6,aqua=0x56e8de;
 // The B pack is part of the shared body. Only the flame units are specific to flight.
 function uniform(o,body){
   for(let side=-1;side<=1;side+=2){
     const q=.5+.5*sin(sim*19+side);
     model(body,side*.257,.22,-.234,.111,.339,.138,soft);
     model(body,side*.257,.194,-.309,.069,.208,.025,gold);
     model(body,side*.257,.051,-.234,.117,.087,.15,ink);
     model(body,side*.257,.007,-.234,.087,.025,.128,aqua,7);
     const h=.125+.062*q+min(.148,o.speed*.014);
     model(body,side*.257,-h*.5,-.24,.056,h,.08,0xaaffff,7,0,.08);
     model(body,side*.257,-h-.053,-.261,.032,.066,.045,aqua,7,0,.08);
   }
 }
 function rig(o,q){
   if(Takeover.active()||!guard||o.swim||o.stool||o.wave>0||o.strike>0||punchTime>.05||shootout)return false;
   if(tool===3&&!guard.orbMode)return false;
   return q===-1
 }
 function arm(o,q,stride,baseLean,step=o.step){
   const up=clamp(o.p,-1.17,1.25),heavy=guard.slot===2;
   const carrying=tool===0?(heavy?.97:.75):tool===3?.34:.56;
   const carry=mix(carrying,tool===0?1.31:1.03,aimBlend);
   const swing=sin(step)*stride*(aiming||kick>.01?.004:.022);
   return -(carry+up*.62+baseLean+swing+q*.08)+min(1,lifting)*.49
 }
 function inWorld(frame,x,y,z,w,h,d,color,mat,ry=0,rx=0,rz=0){
   model(frame,x,y,z,w,h,d,color,mat===bright?7:0,ry,rx,rz)
 }
 function hand(o,lower){
   model(lower,0,-.137,.001,.16,.108,.192,ink);
   model(lower,0,-.111,0,.164,.028,.197,gold);
   const p=palmPoint.set(0,-.251,0).applyMatrix4(lower);
   const tilt=clamp(o.p,-1.17,1.24)+min(kick,.27)*.41-min(lifting,1)*.56;
   trs(attachment,p.x,p.y,p.z,1,1,1,-o.a,tilt*.4,0);
   const box=(x,y,z,w,h,d,color,lit=0,a=0,r=0)=>model(attachment,x,y,z,w,h,d,color,lit,a,0,r);
   if(guard.slot===1){
     box(0,.149,-.138,.286,.278,.286,0xce873b);
     for(let i=-1;i<=1;i+=2){
       box(0,.149+i*.092,-.138,.292,.026,.292,0xf6c373);
       box(i*.143,.152,-.132,.011,.085,.233,0xe5a04e)
     }
   }else if(isPlacing(guard)){
     // Echo the selected blueprint, helicopter or car on a pocket projector.
     const build=guard.slot===5,air=guard.slot===8&&guard.stockPick===16;
     box(0,.118,-.087,.284,.052,.245,ink);
     box(0,.151,-.087,.272,.021,.222,aqua,7);
     const y=.22+.017*sin(sim*3.1);
     if(build){
       box(0,y+.083,-.087,.137,.268,.121,0xac732e);
       for(let i=0;i<4;i++)box(0,y+i*.066,-.087,.152,.018,.136,gold);
       box(0,y+.25,-.087,.079,.079,.076,cream,7,0,.785)
     }else if(air){
       box(0,y+.026,-.126,.1,.097,.156,aqua,7);
       box(0,y+.055,.006,.031,.039,.138,gold);
       box(0,y+.107,-.126,.36,.012,.024,cream,7,sim*11)
     }else{
       box(0,y,-.094,.141,.06,.242,0xbef154,7);
       box(0,y+.048,-.083,.125,.055,.132,ink)
     }
   }else if(tool===3){
     const col=OrbTeam.selected()?.color||0x31e5c0;
     box(0,.103,-.05,.172,.172,.172,col,7,.785);
     box(0,.103,-.05,.193,.193,.193,0x168b94,0,0,.785,.785);
     box(0,.103,-.05,.235,.055,.235,gold,7,.785);
     box(0,.103,-.164,.067,.067,.027,0xffefb1,7,0,0,.785)
   }else{
     const phase=sim*3;
     box(0,.156,-.082,.136,.136,.136,aqua,7,phase,phase*.5);
     for(let i=0;i<7;i++){
       const a=phase+i*TAU/7;
       box(.163*sin(a),.16+.063*sin(2*a),-.082+.15*cos(a),.035,.043,.035,0xc5ffff,7,a)
     }
   }
 }
 // Both hands track the same receiver. Aim and recoil move the grips,
 // then each elbow bends towards a pole below and outside the shoulder.
 const anchor=V(),shoulder=V(),elbow=V(),palm=V(),wrist=M();
 function peer(o){
   const k=o.heldGun,a=arsenal[k];
   if(!a)return null;
   return {slot:0,reload:0,flash:o.flash||0,gear:{k,color:a.color,crowns:0}}
 }
 function hold(view,hero,body,g,focus,run,step){
   const spec=HeldGear.shape(g),long=!!spec.support,orb=g.slot===3;
   const recoil=hero?clamp(kick):clamp(g.flash*8),lower=hero?clamp(lifting):0;
   const pitch=clamp(view.p||0,-1.12,1.15)+.091*recoil-.38*lower;
   const yaw=hero?-view.a:view.a-PI,lean=HeldGear.loading(g);
   const swing=sin(step)*run*(1-focus);
   const reach=long?(orb?.39:.217):.391+.047*focus;
   const travel=reach-.044*recoil-.038*lower;
   const x=orb?.168:long?.266-.034*focus+.039*abs(sin(pitch)):.309-.139*focus+.019*swing;
   const y=(long?-.09:-.131)+.082*focus-.058*lower+.014*swing+.11*sin(pitch)-.038*lean;
   anchor.set(0,.358,0).applyMatrix4(body);
   trs(gun,anchor.x+x*cos(yaw)-travel*sin(yaw),anchor.y+y,
     anchor.z-x*sin(yaw)-travel*cos(yaw),1,1,1,yaw,pitch,-.38*lean+.028*swing);
   // Tuck the receiver inward rather than stretching an arm on steep
   // slopes. Leave a small bend in each elbow at full extension.
   if(long)HeldGear.limitReach(gun,body,1,spec.support);
   HeldGear.limitReach(gun,body,-1)
 }
 function weaponArm(frame,g,q,style,lod){
   const left=q===1;
   const support=HeldGear.shape(g).support;
   shoulder.set(.354*q,.358,0).applyMatrix4(frame);
   if(left)palm.copy(support).applyMatrix4(gun);
   else palm.setFromMatrixPosition(gun);
   HeldGear.bendArm(frame,q,shoulder,elbow,palm);
   const yaw=atan2(gun.elements[8],gun.elements[10]);
   People.art.arm(style,null,q,shoulder,elbow,palm,lod,false,yaw);
   wrist.multiplyMatrices(gun,trs(localFrame,0,0,0,1,1,1,PI,0,left&&g.slot!==3?-.58:0)).setPosition(palm);
   People.art.palm(style,wrist,q,lod);
   if(!lod){
     const cuff=People.art.segment(null,elbow,palm,.25,yaw);
     model(cuff,0,-.152,0,.17,.091,.199,ink);
     model(cuff,0,-.133,0,.175,.022,.205,gold)
   }
   if(!left)drawGear(inWorld,gun,true,g,lod)
 }
 // Reading freezes the solo simulation. The case and wrist still follow
 // the panel's real-time lift, including a reversal during either motion.
 const phones=new WeakMap();
 const reduced=typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)');
 function phoneLift(o,hero,pose){
   const owner=hero?o:o.handsetOwner||o;
   const open=hero?(Online.phoneHeld?Online.phoneHeld():gate==='phone'):!!o.handset;
   const last=phones.get(owner);
   if(!last&&!open)return 0;
   const seat=pose?.q;
   if(Online.arena||o.swim||o.down||o.racket||o.volley||o.playSlide||hero&&shootout||
      seat&&(seat.mode!=='bench'||seat.p.gym||seat.p.parkTrain||seat.p.kind==='ear'||
        seat.p.kind==='hotpot'||seat.p.streetScene?.tableInUse)){
     phones.delete(owner);return 0
   }
   if(reduced?.matches){phones.delete(owner);return open?1:0}
   const at=performance.now();
   // A paused solo backdrop can sit untouched for minutes. Honour the
   // current exit animation, but never replay a hidden peer's old state.
   if(!open&&at-last.at>600&&(!hero||Online.phoneFrame&&!Online.phoneFrame())){
     phones.delete(owner);return 0
   }
   const p=last||{t:0,open,at};
   p.t=clamp(p.t+(at-p.at)/(p.open?390:-320));
   if(!open&&!p.t){phones.delete(owner);return 0}
   p.open=open;p.at=at;
   if(!last)phones.set(owner,p);
   return max(.0001,p.t*p.t*(3-2*p.t))
 }
 const phoneCase=M(),phoneGrip=M(),phoneShoulder=V(-.354,.358,0),phoneElbow=V(),phonePalm=V();
 function phoneArm(frame,style,lod,lift,pose,elbow,hand){
   // The rig faces +Z, so the wearer's right shoulder is at -X. Bend
   // both links while preserving their lengths as the hand moves inward.
   const x=mix(-.022,.012,lift),w=mix(-.021,.13,lift);
   const upper=mix(.102,1.225,lift),lower=mix(.232,2.34,lift)+.18*sin(lift*PI);
   const a=sqrt(.263**2-x*x),b=sqrt(.25**2-w*w);
   phoneElbow.set(phoneShoulder.x+x,phoneShoulder.y-a*cos(upper),a*sin(upper));
   phonePalm.set(phoneElbow.x+w,phoneElbow.y-b*cos(lower),phoneElbow.z+b*sin(lower));
   if(pose&&elbow&&hand&&lift<1){
     // Bench, sofa and desk hand targets are in seat space, before the
     // body's lean. Convert them back before releasing the original pose.
     for(const v of [phoneElbow,phonePalm]){
       const p=v===phoneElbow?elbow:hand;
       const y=p.y-pose.h,z=p.z-pose.z,c=cos(pose.bend),s=sin(pose.bend);
       v.set(mix(p.x,v.x,lift),mix(c*y+s*z,v.y,lift),mix(c*z-s*y,v.z,lift))
     }
   }
   People.art.arm(style,frame,-1,phoneShoulder,phoneElbow,phonePalm,lod,false);
   if(!lod){
     const cuff=People.art.segment(frame,phoneElbow,phonePalm,.25);
     model(cuff,0,-.15,0,.179,.074,.209,style.coat);
     model(cuff,0,-.179,0,.183,.051,.214,0x1a2330);
     model(cuff,0,-.174,0,.187,.032,.218,0x253643);
     model(cuff,0,-.158,0,.19,.009,.22,0xe9dcc6)
   }
   phoneCase.multiplyMatrices(frame,trs(localFrame,phonePalm.x,phonePalm.y,phonePalm.z,1,1,1,
     mix(-1.16,-.18,lift),mix(.03,.41,lift),-.04));
   phoneGrip.multiplyMatrices(phoneCase,trs(localFrame,0,0,0,1,1,1,1.19));
   People.art.palm(style,phoneGrip,-1,lod);
   // The thumb hooks over the near bezel. The camera bump faces out
   // while the illuminated display faces the eyes, on local -Z.
   phoneCase.multiply(trs(localFrame,.14,.076,-.024,1,1,1));
   model(phoneCase,0,0,0,.156,.272,.029,ink);
   model(phoneCase,0,0,-.016,.135,.249,.006,0x317db9,7);
   model(phoneCase,.042,.095,.019,.05,.052,.013,soft);
   if(lod>1)return;
   model(phoneCase,.043,.096,.028,.03,.031,.007,0x061628);
   model(phoneCase,.048,.1,.033,.012,.012,.004,aqua,7);
   model(phoneCase,0,.11,-.021,.042,.009,.004,ink);
   model(phoneCase,.01,.064,-.021,.086,.028,.004,cream,7);
   model(phoneCase,-.011,.023,-.021,.086,.024,.004,aqua,7);
   model(phoneCase,0,-.108,-.021,.058,.006,.004,cream,7)
 }
 return {uniform,rig,arm,hand,hold,weaponArm,peer,phoneLift,phoneArm}
})();
