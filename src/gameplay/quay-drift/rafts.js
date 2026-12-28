// Match the sculpted people and shared street batches. Local +Z is the bow,
// so screen-right (positive tilt) is -X in the board's coordinate frame.
const base=M(),body=M(),axis=M(),part=M(),mat=M(),world=M();
const cream=0xfff1d7,blue=0x12364a,gold=0xffbd42,coral=0xff5b38,foam=0xcfeced;
function oval(f,x,y,z,w,h,d,c,a=0,p=0,r=0){
 model(f,x,y,z,w,h,d,c,0,a,p,r,frag)
}
function beam(f,x,y,z,u,v,w,r,c){
 const dx=u-x,dy=v-y,dz=w-z;
 model(f,(u+x)/2,(v+y)/2,(w+z)/2,r,r,hypot(dx,dy,dz),c,0,atan2(dx,dz),-atan2(dy,hypot(dx,dz)))
}
function ring(f,y,rx,rz,w,h,tint,trim){
 for(let i=0;i<16;i++){
   const a=i*PI/8;
   model(f,rx*sin(a),y,rz*cos(a),.422*hypot(rx*cos(a),rz*sin(a)),h,w,trim&&i%4===0?trim:tint,0,a)
 }
}
function bench(f,c){
 for(const i of [-1,1])for(const j of [-1,1]){
   const x=i*.224,z=j*.186;
   beam(f,x,.354,z,i*.292,-.042,j*.245,.082,c);
   model(f,x,.311,z,.082,.111,.078,c,0,0,-j*.139,i*.15)
 }
 for(const i of [-1,1]){
   model(f,i*.237,.302,0,.08,.102,.415,c);
   model(f,0,.299,i*.202,.51,.083,.072,c);
   model(f,0,.098,i*.223,.537,.042,.04,0xde362b);
   model(f,i*.167,.385,0,.238,.059,.495,c);
   model(f,0,.384,i*.155,.104,.061,.181,c)
 }
}
function hull(f,k){
 const c=R.floats[k].tint;
 if(k===0){
   bench(f,c);
   // Recycled bottles lashed between the legs make the stool float.
   for(const side of [-1,1]){
     oval(f,side*.189,.014,0,.228,.208,.688,0xbbdfdf);
     model(f,side*.189,.014,.331,.092,.087,.063,blue)
   }
 }else if(k===1){
   oval(f,0,-.012,0,.901,.231,.966,0x138297);
   ring(f,.114,.454,.499,.092,.25,c);
   ring(f,.245,.461,.504,.119,.049,cream);
   model(f,0,.161,0,.61,.092,.351,c);
   for(const side of [-1,1])model(f,side*.555,.239,0,.11,.065,.214,c)
 }else if(k===2){
   model(f,0,.126,0,.775,.339,1.051,c);
   model(f,0,.314,0,.806,.061,1.078,cream);
   for(const side of [-1,1]){
     model(f,side*.254,.149,0,.054,.4,1.113,0x196cac);
     model(f,side*.399,.19,0,.031,.09,.324,0x6d8fac)
   }
 }else if(k===4){
   const oak=0xb8723b;
   // Two raised panels, paired stiles, three rails and tarnished brass.
   model(f,0,.021,0,.926,.105,2.17,c);
   for(const q of [-1,1]){
     model(f,.404*q,.079,0,.126,.054,2.18,oak);
     model(f,.31*q,.077,0,.041,.034,2.14,0x5c3923);
     model(f,0,.078,1.02*q,.794,.053,.13,oak);
     model(f,0,.071,.51*q,.574,.044,.768,0xce925c);
     model(f,0,.096,.51*q,.481,.034,.677,0x9d582f);
     for(const j of [-1,1]){
       model(f,.27*q,.102,.513*j,.057,.023,.73,0xbe7a44);
       model(f,0,.102,.521*q+.363*j,.566,.024,.045,0xd59051)
     }
     model(f,-.429,.113,.768*q,.085,.028,.167,0x4f473d);
     model(f,-.475,.09,.768*q,.033,.052,.206,0x877865)
   }
   model(f,0,.086,0,.79,.053,.116,oak);
   model(f,.393,.113,-.242,.096,.024,.179,0x765022);
   model(f,.393,.148,-.224,.041,.081,.041,0xbf7f29);
   oval(f,.393,.206,-.224,.102,.088,.102,0xf7c158)
 }else if(k===5){
   // A low square table strapped to two plastic pontoons. Keep the front
   // clear for the rider’s legs and the rear wall visible from the chase view.
   for(const q of [-1,1]){
     oval(f,q*.338,.03,0,.332,.34,1.05,0x135679);
     for(const j of [-1,1])model(f,q*.338,.086,j*.301,.346,.231,.07,gold)
   }
   model(f,0,.24,0,1.045,.16,.982,0x6d3524);
   model(f,0,.334,0,.937,.084,.90,c);
   for(const q of [-1,1]){
     model(f,.497*q,.355,0,.076,.089,.975,0xca8042);
     model(f,0,.355,.455*q,.932,.089,.068,0xca8042);
     for(let i=0;i<7;i++){
       const z=.328-.11*i;
       model(f,.39*q,.424,z,.098,.096,.099,cream);
       model(f,.39*q,.487,z,.096,.033,.096,0x077669)
     }
   }
   for(let i=-4;i<=4;i++){
     model(f,i*.078,.454,-.363,.073,.152,.078,cream);
     model(f,i*.078,.479,-.404,.036,.042,.014,i%3===0?coral:i%3===1?blue:0x077669)
   }
 }else{
   oval(f,0,.071,0,.951,.313,1.237,c);
   for(let i=0;i<14;i++){
     const a=i*TAU/14;
     oval(f,.391*sin(a),.166,.522*cos(a),.42,.306,.298,c,a)
   }
   oval(f,0,.397,.591,.212,.512,.261,c);
   oval(f,0,.623,.625,.417,.417,.387,c);
   oval(f,0,.563,.821,.281,.088,.219,0xf97827);
   for(const side of [-1,1]){
     oval(f,side*.122,.672,.76,.048,.058,.048,blue);
     oval(f,side*.537,.243,0,.141,.211,.374,0xffa21e,0,-.36)
   }
   oval(f,0,.258,-.619,.224,.266,.238,c,0,-.58)
 }
}
function prone(who,phase,power,lean,time,slip,far){
 const art=People.art,style=People.of(who),lod=far?1:0;
 const angle=1.265-.035*power*cos(phase*2);
 body.multiplyMatrices(base,trs(part,.064*lean,.277,-.042,.89,.89,.89,0,angle));
 axis.multiplyMatrices(body,trs(part,0,0,0,1,1,1,.071*power*sin(phase),0,.145*lean));
 const skull=BModel.frame(axis,0,698,-18,-1.091,.071*lean,.102*power*sin(phase));
 art.torso(style,axis,body,lod,true,time);
 art.head(style,skull,time,{lod,offset:1.63,expression:slip?'hurt':''});
 for(const q of [-1,1]){
   model(axis,q*.151,.209,-.176,.26,.441,.089,0xf4752d);
   model(axis,q*.151,.31,-.225,.205,.054,.028,cream);
   const a=phase+PI*(q>0),lift=.059*power*cos(a);
   const knee=V(q*.16,-.407,-.066),toe=V(q*.164,-.688,-.282-lift);
   art.leg(style,body,q,V(q*.128,-.104,0),knee,toe,BModel.frame(body,toe.x*1000,-688,toe.z*1000,-.81),lod);
   // One hand pulls through the water while the other recovers above it.
   const start=V(q*.311,.36,0).applyMatrix4(axis).applyMatrix4(mat.copy(base).invert());
   const tip=V(q*(.562+.048*power),.274-.357*power*sin(a),.391+.326*power*cos(a));
   const path=tip.clone().sub(start),outside=V(q,.72,-.16);
   outside.addScaledVector(path,-path.dot(outside)/max(.0001,path.lengthSq())).normalize();
   const joint=start.clone().lerp(tip,.48).addScaledVector(outside,sqrt(max(.003,.074-.25*path.lengthSq())));
   art.arm(style,base,q,start,joint,tip,lod);
   if(!far&&power>.38){
     const impact=tip.applyMatrix4(base),water=currentAt(impact.x,impact.z).h;
     if(impact.y<water+.059)for(let j=0;j<6;j++){
       const t=(time*4.33+j*.156)%1;
       drops.add(trs(mat,impact.x+.131*sin(j)*t,water+.031+.759*t*(1-t),
         impact.z+.199*cos(j)*t,.052,.063,.05,j*1.13,.41),foam,5)
     }
   }
 }
 model(axis,0,.134,-.242,.548,.057,.038,blue)
}
// The paddle is held at two points on a single shaft. Each elbow follows the
// same shaft transform as the blade, including when the rider braces uphill.
function pilot(who,index,phase,power,lean,time,slip,far){
 const art=People.art,style=People.of(who);
 if(index===4)return prone(who,phase,power,lean,time,slip,far);
 const rise=.165+R.floats[index].seat;
 body.multiplyMatrices(base,trs(part,0,rise,-.057,.878,.878,.878,0,.033+.048*power,.24*lean));
 const lod=far?1:0;
 art.seated(style,body,time,{hands:false,legs:false,belt:0,lod,nod:.034*power*sin(phase),shock:slip*.63});
 // Floatation vest stays separate from the player's wardrobe.
 for(const q of [-1,1]){
   model(body,.144*q,.219,-.18,.261,.433,.093,0xf37823,0,0,.031*q);
   model(body,.166*q,.209,.182,.185,.397,.08,0xff9637,0,0,-q*.132);
   model(body,.144*q,.288,-.231,.173,.062,.029,cream)
 }
 model(body,0,.116,-.239,.527,.056,.04,blue);
 const swing=power*sin(phase),reach=power*cos(phase);
 const tilt=.69*swing;
 const grip=V(0,.204+.087*abs(swing),.424-.062*abs(lean));
 const dir=V(sqrt(1-tilt*tilt-.125*reach*reach),tilt,reach*.353);
 const side=sin(phase)>=0?-1:1;
 for(const q of [-1,1]){
   const basin=index===1,duck=index===3,table=index===5;
   // Fold the shins under the knees to keep both shoes inside the rim.
   const foot=table?V(q*.101,-.095,.33):
     V(q*(duck?.296:basin?.118:.186),basin?-.211:duck?-.12:-.431,basin?.254:.5);
   const knee=table?V(q*.25,.133,.256):V(q*(duck?.274:.179),basin?.092:duck?.105:-.077,.289);
   art.leg(style,body,q,V(q*.129,-.107,0),knee,foot,
     BModel.frame(body,foot.x*1000,foot.y*1000,foot.z*1000,duck?-.56:0),lod);
   const shoulder=V(.325*q,.35,0),palm=grip.clone().addScaledVector(dir,q*.338);
   const along=palm.clone().sub(shoulder),bend=V(q*.67,-.72,-.29);
   bend.addScaledVector(along,-bend.dot(along)/max(.0001,along.lengthSq())).normalize();
   const elbow=shoulder.clone().lerp(palm,.51).addScaledVector(bend,sqrt(max(.003,.088-.25*along.lengthSq())));
   art.arm(style,body,q,shoulder,elbow,palm,lod)
 }
 const az=atan2(dir.x,dir.z),pitch=-atan2(dir.y,hypot(dir.x,dir.z));
 axis.multiplyMatrices(body,trs(mat,grip.x,grip.y,grip.z,1,1,1,az,pitch));
 model(axis,0,0,0,.038,.036,1.934,index===2?0xad6b34:0x774227);
 for(const q of [-1,1]){
   model(axis,0,0,.89*q,.06,.058,.174,cream);
   if(index===0){
     model(axis,0,0,1.099*q,.063,.231,.328,0xb1c9d1,0,0,.38);
     if(!far)for(let i=-1;i<=1;i++)model(axis,0,.052*i,1.112*q,.087,.016,.182,blue,0,0,.38)
   }else if(index===2){
     for(let i=-2;i<=2;i++)model(axis,0,i*.055,q*1.094,.068,.061,.387,i%2===0?0xd89c41:0xebbf64,0,-.142*i*q);
     model(axis,0,0,.971*q,.089,.218,.053,coral)
   }else if(index===5){
     // Palm fans with bamboo ribs at either end of the pole.
     oval(axis,0,0,q*1.087,.064,.36,.364,0xffd67b);
     for(let i=-2;i<=2;i++)
       beam(axis,.033,0,q*.951,.033,.068*i,q*(1.237-.016*i*i),.014,0xae6229);
     model(axis,0,0,q*.93,.074,.068,.1,coral)
   }else{
     oval(axis,0,0,q*1.078,.094,.288,.333,index===1?0xc5d7d9:0xffb42d);
     if(index===3&&!far)for(let i=-1;i<=1;i++)model(axis,0,i*.065,q*1.092,.111,.041,.041,blue)
   }
 }
 if(power>.47&&!far){
   const tip=V(0,0,1.207*side).applyMatrix4(axis);
   const water=currentAt(tip.x,tip.z).h;
   if(tip.y<=water+.11){
     for(let j=0;j<7;j++){
       const m=(time*3.5+.159*j)%1;
       drops.add(trs(mat,tip.x+.22*sin(j*2.42)*m,water+.031+.83*m*(1-m),tip.z+.19*cos(j*2.42)*m,
        .043,.063,.047,j*1.12,.6),foam,5)
     }
   }
 }
}
// After a spill the life vest brings the rider back to the surface beside
// the upturned float. Keep the head visible as the float rights itself.
function recover(person,p,h,side,fall,time){
 const style=People.of(person),art=People.art;
 const gap=.746*side*fall;
 trs(body,p.x+gap*cos(p.a),h-.376+.234*fall,p.z+gap*sin(p.a),.878,.878,.878,PI-p.a+side*1.47,.148);
 art.seated(style,body,time,{hands:false,legs:false,belt:0,nod:-.14});
 for(const q of [-1,1]){
   model(body,q*.138,.201,-.18,.27,.413,.105,0xfc8335);
   model(body,q*.147,.188,.176,.24,.376,.075,0xff9631);
   const wave=.095*sin(q+time*8.21);
   art.arm(style,body,q,V(.318*q,.356,0),V(.413*q,.186,.19),V(.246*q,.229+wave,.398))
 }
}
function racer(person,s,r,offset){
 const hero=s===r,frame=r.d-s.d;
 if(!hero&&(frame< -4.8||frame>66)){r.tag=null;return}
 const gone=r.spill,age=(1.78-gone)/1.78,fall=gone?sin(PI*age):0;
 const downstream=R.place(s.c,r.d,offset+.192*r.roll);
 const {x,z,a}=downstream,y=currentAt(x,z).h;
 const phase=r.stroke;
 const power=clamp(r.speed*.147)*(gone?0:1);
 // Make each loaded stroke readable at the chase distance. The blade pulls
 // first, then the hull heels. Only the sustained roll can capsize it.
 const strokeLean=game.reduce?0:power*sin(phase-.88)*(1-clamp(abs(r.roll)));
 const heel=r.roll*(game.reduce?.73:1.10-.37*clamp(abs(r.roll)));
 const tilt=gone?Math.sign(r.roll)*(.82+2.32*fall):heel+.129*strokeLean;
 const crest=r.index===4&&r.crest?sin(PI*r.crest/1.14):0;
 const bounce=.114*crest+.031*sin(4.67*game.clock+offset)+.013*power*cos(phase*2);
 trs(base,x,y+bounce-.039*fall,z,1,1,1,PI-a,-.112*crest+.031*cos(3.9*game.clock+offset),tilt);
 hull(base,r.index);
 // Project the name from the actual boat pose after the camera has moved.
 const bow=r.index===4?.48:0;
 const sway=gone?.746*Math.sign(r.roll)*fall:(r.index===4?.17:.94)*sin(tilt);
 const upright=r.index===4?1.04:1.29+R.floats[r.index].seat;
 const head=upright+(.99-upright)*clamp((fall-.22)*2);
 r.tag=V(x+sin(a)*bow+cos(a)*sway,y+bounce+head,z-cos(a)*bow+sin(a)*sway);
 const roll=r.input+.39*strokeLean;
 if(fall>.47)recover(person,downstream,y,Math.sign(r.roll),fall,game.clock);
 else pilot(person,r.index,phase,power,roll,game.clock,fall,!hero&&frame>13);
 const trail=clamp((r.speed-.62)/7);
 if(!trail&&!gone)return;
 trs(world,x,y,z,1,1,1,PI-a);
 if(gone){
   for(let j=0;j<22;j++){
     const v=(age*3+j*.063)%1,k=1.83+2.4*j;
     const radius=.367+v*1.17;
     model(world,radius*sin(k),.092+3.24*v*(1-v)*fall,radius*cos(k),.049+.149*v,.063,.167,foam,5,k,0,k,drops)
   }
 }else{
   for(const side of [-1,1])for(let j=0;j<(hero?16:7);j++){
     const v=(game.clock*1.66+j*.177)%1,a=.299+v*.894;
     model(world,side*a,.063+.031*sin(5.8*j+game.clock),-.22-3.78*v*trail,
       (.042+.119*(1-v))*trail,.024,.257*trail,foam,5,side*-.272,0,0,drops)
   }
 }
}
