// All angles are in seat space. The guests, cups, dice and toast use the
// same table axes, including the reverse shot of the local player's face.
function diceStage(players){
 const world=new T.Scene(),eye=new T.PerspectiveCamera(48,W/H,.015,22);
 const material=o=>new T.MeshStandardMaterial(o),painted=material({roughness:.77});
 const metal=material({roughness:.31,metalness:.38}),lit=new T.MeshBasicMaterial();
 const basic=o=>new T.MeshBasicMaterial(o),objects=new Set(),maps=[],mat=M(),ink=new T.Color();
 const attach=(parent,obj)=>{objects.add(obj);parent.add(obj);return obj};
 const make=(parent,g,m)=>attach(parent,new T.Mesh(g,m));
 function batch(g,m,n){
   const b=attach(world,new T.InstancedMesh(g,m,n));
   b.count=0;b.frustumCulled=false;return b
 }
 function put(b,m,c){
   const n=b.count++;
   b.setMatrixAt(n,m);b.setColorAt(n,ink.setHex(c))
 }
 function texture(w,h,paint){
   const a=document.createElement('canvas');a.width=w;a.height=h;
   paint(a.getContext('2d'),w,h);
   const t=new T.CanvasTexture(a);t.colorSpace='srgb';t.anisotropy=4;
   maps.push(t);return t
 }
 const box=new T.BoxGeometry(),plane=new T.PlaneGeometry(1,1);
 const boxes=batch(box,painted,250),glow=batch(box,lit,210);
 const bottles=batch(new T.CylinderGeometry(.5,.5,1,10),painted,612);
 const caps=batch(new T.CylinderGeometry(.5,.5,1,10),metal,235);
 const lights=batch(new T.SphereGeometry(.5,12,9),lit,64);
 function putWall(b,a,x,y,z,w,h,d,c,rz=0){
   put(b,trs(mat,x*cos(a)+z*sin(a),y,z*cos(a)-x*sin(a),w,h,d,a,0,rz),c)
 }
 function flat(parent,g,m,x,y,z,w,h,d,a=0,rx=0){
   const o=make(parent,g,m);
   o.position.set(x,y,z);o.scale.set(w,h,d);o.rotation.set(rx,a,0,'YXZ');
   return o
 }
 const disk=new T.CylinderGeometry(1,1,1,56),torus=new T.TorusGeometry(1,.012,6,64);
 const brass=material({color:0xf0b767,metalness:.47,roughness:.31});
 const wood=material({color:0x562827,roughness:.54}),dark=material({color:0x20192a});
 function ring(parent,y,r,m){
   return flat(parent,torus,m,0,y,0,r,r,r,0,-HPI)
 }
 const signs=texture(768,210,(g,w,h)=>{
   g.fillStyle='#301f2d';g.fillRect(0,0,w,h);
   g.strokeStyle='#c3814a';g.lineWidth=4;g.strokeRect(8,8,w-16,h-16);
   g.textAlign='center';g.fillStyle='#ffde8f';g.shadowBlur=18;g.shadowColor='#ff8026';
   g.font='900 117px "STKaiti","KaiTi","Microsoft YaHei"';g.fillText('江 风 酒 馆',w/2,127);
   g.fillStyle='#fba473';g.font='bold 31px Georgia';g.fillText('J I A N G F E N G    ·    J I U Y A N',w/2,181)
 });
 const panel=basic({map:signs});
 const pool=texture(128,128,g=>{
   const b=g.createRadialGradient(64,64,0,64,64,64);
   for(const [f,c] of [[0,'#ffffffff'],[.42,'#ffffff95'],[1,'#ffffff00']])b.addColorStop(f,c);
   g.fillStyle=b;g.fillRect(0,0,128,128)
 });
 const shadows=batch(plane,basic({map:pool,transparent:true,depthWrite:false,opacity:.86}),27);
 const halos=batch(plane,basic({map:pool,transparent:true,depthWrite:false,opacity:.46}),52);
 world.background=new T.Color(0x181222);
 world.add(new T.HemisphereLight(0xfff0df,0xaca2d6,1.72));
 function light(c,x,y,z,n){
   const lamp=new T.DirectionalLight(c,n);lamp.position.set(x,y,z);world.add(lamp)
 }
 light(0xffdab7,-2.7,3.1,1.7,2.08);light(0x82d9ff,3,2,-2,1.36);
 light(0xff9267,-.4,1.6,-2.7,1.05);
 const teal=0x153b3d;
 flat(world,box,dark,0,-.09,0,8,.18,8);
 flat(world,box,dark,0,3.59,0,8,.14,8);
 // Back bar, warm shelf lighting, pendants and a recessed sign. Two sides
 // carry the sign so the toast can be photographed from either end.
 for(let side=0;side<4;side++){
   const a=side*HPI,wall=(...args)=>putWall(boxes,a,...args),hot=(...args)=>putWall(glow,a,...args);
   wall(0,1.66,-3.28,6.55,3.75,.16,side%2?0x143341:0x391e24);
   wall(0,.48,-2.96,6.52,.96,.6,0x331c22);wall(0,.89,-2.77,6.48,.09,.47,0x70422c);
   hot(0,.827,-2.642,6.4,.017,.018,0xffab54);
   for(let k=-3;k<=3;k++)wall(k,1.83,-3.087,.07,3.5,.18,0x4a2525);
   for(let j=0;j<3;j++){
     const y=.964+j*.568;
     wall(0,y,-2.997,6.44,.071,.354,0x673732);
     hot(0,y+.036,-2.91,6.26,.016,.156,0xffb365);
     for(let k=-11;k<=11;k++){
       if(!j&&!(side%2)&&abs(k)<4)continue;
       const x=k*.27+.026*cos(k*6.28+j*55),c=[0x265d48,0x914325,0x245e66,0x591a39,0xa46228][(k+11+j*3+side)%5];
       const t=.168+.046*sin(k*13.47+j*2.2),d=.094+.025*cos(k*5.7);
       putWall(bottles,a,x,y+.04+t*.5,-2.976,d,t,d,c);
       putWall(bottles,a,x,y+.09+t,-2.976,d*.44,.116,d*.44,c);
       putWall(caps,a,x,y+.153+t,-2.976,d*.48,.023,d*.48,0xdead65);
       if((k+j)%2===0)putWall(bottles,a,x,y+.114,-2.976,d+.008,.063,d+.008,j===1?0xffc365:0xf1ddaa)
     }
   }
   if(!(side%2))flat(world,plane,panel,-2.797*sin(a),1.273,-2.797*cos(a),1.89,.516,1,a);
   for(let j=-4;j<=4;j++){
     const x=j*.685,y=2.13-.24*Math.cos(j*.89+side*.22);
     wall(x,(y+3.5)*.5,-2.454,.012,3.5-y,.012,0x281e22);
     putWall(lights,a,x,y,-2.454,.155,.234,.155,j%2?0xffdd94:0xff9461);
     putWall(halos,a,x,y,-2.405,.74,.74,1,j%2?0xffad52:0xf95137)
   }
 }
 // A woven field with a brass border and a river motif.
 const feltMap=texture(1024,1024,(g,w,h)=>{
   const r=g.createRadialGradient(485,376,89,512,512,511);
   r.addColorStop(0,'#177269');r.addColorStop(.72,'#105747');r.addColorStop(1,'#092d29');
   g.fillStyle=r;g.fillRect(0,0,w,h);
   g.lineWidth=1;
   for(let i=-w;i<w;i+=4){
     g.strokeStyle='#d5f4bd0c';g.beginPath();g.moveTo(i,0);g.lineTo(i+w,h);g.stroke();
     g.strokeStyle='#031f1a1b';g.beginPath();g.moveTo(i,h);g.lineTo(i+w,0);g.stroke()
   }
   g.translate(512,512);g.strokeStyle='#ecc578';
   for(const d of [488,477,454,143,137]){
     g.lineWidth=d===488?4:1.6;g.beginPath();g.arc(0,0,d,0,TAU);g.stroke()
   }
   for(let i=0;i<88;i++){g.rotate(TAU/88);g.strokeRect(-4,460,8,8)}
   g.fillStyle='#f9cd77';g.textAlign='center';g.font='900 84px KaiTi,"Microsoft YaHei"';
   g.fillText('江风',0,9);
   for(let k=0;k<3;k++){
     g.beginPath();
     for(let x=-70;x<=70;x++)g.lineTo(x,35+k*11+sin(x*.091+k)*5);
     g.stroke()
   }
   for(let i=0;i<3;i++){
     g.save();g.rotate([0,-2.31,2.31][i]);g.strokeStyle='#c9c78290';
     for(const d of [111,117]){g.beginPath();g.arc(0,276,d,0,TAU);g.stroke()}
     g.restore()
   }
 });
 flat(world,disk,wood,0,.754,0,.854,.172,.854);
 flat(world,disk,wood,0,.394,0,.228,.76,.228);
 ring(world,.781,.854,brass);ring(world,.835,.845,brass);
 flat(world,disk,material({map:feltMap,roughness:1}),0,.839,0,.792,.012,.792,HPI);
 ring(world,.843,.798,brass);
 const tableY=.846;
 const dieMap=texture(1536,256,g=>{
   g.fillStyle='#fff1d2';g.fillRect(0,0,1536,256);
   for(const face of B.faces){
     const points=[[],[4],[2,6],[2,4,6],[0,2,6,8],[0,2,4,6,8],[0,2,3,5,6,8]][face];
     for(const j of points){
       const x=(face-1)*256+128+(j%3-1)*66,y=128+(floor(j/3)-1)*66;
       const r=face===1?43:24;
       g.beginPath();g.arc(x,y,r,0,TAU);
       g.fillStyle=face===1||face===4?'#c22528':'#172432';g.fill()
     }
   }
 });
 // Rounded edges, proper opposing faces. The roll is a rigid rotation.
 const cube=new T.BoxGeometry(1,1,1,5,5,5),attr=cube.attributes;
 for(let i=0;i<attr.position.count;i++){
   const v=V().fromBufferAttribute(attr.position,i),c=v.clone().clampScalar(-.408,.408);
   const normal=v.sub(c).normalize();c.addScaledVector(normal,.092);
   attr.position.setXYZ(i,c.x,c.y,c.z);attr.normal.setXYZ(i,normal.x,normal.y,normal.z);
   const face=[2,5,1,6,3,4][floor(i/36)];
   attr.uv.setX(i,(face-1+.01+attr.uv.getX(i)*.98)/6)
 }
 const bones=batch(cube,material({map:dieMap,roughness:.47}),15);
 const marks=batch(new T.TorusGeometry(.041,.004,5,25),lit,15);
 const visitors=BModel.geometry().map(g=>batch(g,painted,720));
 const art=BModel.render((i,m,c)=>put(visitors[i],m,c));
 const cupGeo=new T.CylinderGeometry(.095,.142,.233,32,1,true);
 const cupBase=new T.CylinderGeometry(.091,.091,.014,30);
 const idTag=new T.CylinderGeometry(.016,.016,.008,20);
 const cupColours=[0xb53236,0x264e89,0x18745b];
 const plum=material({color:0xc57719,roughness:.2,metalness:.07});
 const clear=material({color:0xfbf3e1,transparent:true,opacity:.37,depthWrite:false,roughness:.18});
 const glassGeo=new T.CylinderGeometry(.054,.04,.117,18,1,true);
 const thin=new T.TorusGeometry(.054,.003,5,24);
 const party=B.seats.map(i=>{
   const a=[0,-2.31,2.31][i],base=new T.Scene(),cup=new T.Scene(),glass=new T.Scene();
   world.add(base);base.rotation.y=a;base.add(cup,glass);
   const skin=material({color:cupColours[i],roughness:.51,side:T.DoubleSide});
   flat(cup,cupGeo,skin,0,.117,0,1,1,1);
   flat(cup,cupBase,skin,0,.23,0,1,1,1);
   flat(cup,cupBase,brass,0,.241,0,.79,.52,.79);
   flat(cup,cupBase,skin,0,.246,0,.69,.48,.69);
   for(const [y,r] of [[.003,.145],[.015,.142],[.198,.103],[.226,.1]])ring(cup,y,r,brass);
   for(let j=0;j<=i;j++)flat(cup,idTag,brass,(j-i*.5)*.034,.252,0,.77,.61,.77);
   for(let j=0;j<12;j++){
     const b=j*TAU/12;
     flat(cup,box,brass,.122*sin(b),.113,.122*cos(b),.009,.035,.003,b,-.19)
   }
   flat(glass,glassGeo,clear,0,.059,0,1,1,1);
   flat(glass,disk,clear,0,.005,0,.042,.01,.042);
   flat(glass,thin,brass,0,.119,0,1,1,1,0,HPI);
   const wine=flat(glass,disk,plum,0,.048,0,.044,.078,.044);
   flat(base,disk,wood,0,.454,1.06,.291,.117,.291);
   flat(base,disk,dark,0,.211,1.06,.12,.422,.12);
   const p=players[i];
   let style;
   if(!i)style=People.of(player);
   else if(!p.bot&&Online.active)for(const user of Online.peers.values())if(user.name===p.name){
     style=People.of({...People.profile(user.look,user.avatar),outfit:user.outfit});break
   }
   if(!style){
     const spec=WardrobeB.generate('jiangfeng:'+i,1);
     style=BModel.style({...spec,top:i===1?2:4,glasses:i===1?1:0,hair:i===1?3:5,coat:i===1?7:2})
   }
   return {a,cup,glass,wine,style,lift:0,lean:0}
 });
 const dx=[0,-.061,.061,-.061,.061],dz=[0,-.061,-.061,.061,.061];
 const rx=[0,0,0,-HPI,HPI,0,PI],rz=[0,0,HPI,0,0,-HPI,0];
 const show=(b,a,x,y,z,w,d,c)=>put(b,trs(mat,x*cos(a)+z*sin(a),y,z*cos(a)-x*sin(a),w,d,1,a,-HPI),c);
 function draw(s,{dt,time,shakeAt,peek,age,voice,quiet,called}){
   for(const b of [...visitors,shadows,bones,marks])b.count=0;
   const end=age>=0,over=rise(age,.13,.84)*(1-rise(age,2.8,1.14));
   const toast=rise(age,2.91,1.27)*(1-rise(age,6.45,1.31));
   const slow=quiet?0:1;
   const ac=sin(time*1.43)*.026*slow;
   const turn=s.phase==='call'?s.turn:-1,zoom=peek&&!end?1:0;
   const into=1-rise(time,0,1.17),wide=max(1,1.43*H/W);
   const h=1.826+over*.356-toast*.437+into*.053,viewZ=1.78+.13*into-1.23*over-1.08*toast;
   const viewA=(.31*into+ac)*(1-over)*(1-toast)+
      (end?(s.loser===0?PI:s.loser===1?.832:-.832)*toast:0);
   const focus=.101*zoom+.047;
   const tx=toast*sin(viewA)*-.86,tz=toast*(-.86*cos(viewA))+(1-toast)*(focus-over*.084);
   const ty=1.077+.135*toast-.232*over+.043*into;
   const z=viewZ*cos(viewA+.62*toast),x=viewZ*sin(viewA+.62*toast);
   eye.position.set(tx+(x-tx)*wide,ty+(h-ty)*wide,tz+(z-tz)*wide);
   eye.aspect=W/H;eye.fov=48.5+8*over-11.3*toast+3*into;
   eye.lookAt(tx,ty,tz);
   if(s.loser===0&&age>4.8)eye.rotateZ(sin(age*3.8)*.035*rise(age,4.8,.57)*slow);
   eye.updateProjectionMatrix();eye.updateMatrixWorld();
   const leaned=rise(age,.35,.66);
   for(const i of B.seats){
     const o=party[i],{a,cup,glass,wine,style}=o;
     const shaken=time-shakeAt[i],shake=shaken>=0&&shaken<.94?sin(PI*shaken/.94):0;
     const raising=end?rise(age,.31+(i+2-s.turn)%3*.127,.58):i?0:zoom;
     o.lift=damp(o.lift,raising,quiet?50:16,dt);
     o.lean=damp(o.lean,i===turn?1:0,6,dt);
     const lift=o.lift,active=o.lean,spoke=voice===i,drinks=end&&s.loser===i;
     const h=drinks?rise(age,3.8,.94)*(1-rise(age,5.57,.92)):0;
     const swallow=drinks?rise(age,4.65,.48)*(1-rise(age,5.46,.56)):0;
     const spent=drinks?rise(age,4.88,.55):0;
     const move=shake*slow,shakeX=sin(shaken*36)*move,shakeY=sin(shaken*49)*move;
     // Slide the lifted cup away from all five dice. Leave the dice under
     // the centre of the cup until the lift, even when the lid is rattled.
     const cx=-.305*lift+.067*shakeX,cz=.422+.033*shakeY+.089*lift;
     const cy=tableY+.158*move+.047*shakeY+.21*sin(PI*lift)+.021*lift;
     cup.position.set(cx,cy,cz);cup.rotation.set(-.29*lift+.18*shakeY,move*.31,-.24*shakeX-.11*lift);
     show(shadows,a,cx,tableY+.001,cz,.392,.38,0x050909);
     if(s.hands[i]&&shake<.06&&lift>.09){
       for(let j=0;j<5;j++){
         const face=s.hands[i][j],X=dx[j],Z=.422+dz[j],q=a+sin(i*162+j*76)*.131;
         const on=end&&age>.98+(i*5+j)*.072&&B.match(face,s.bid.f,s.wild);
         const y=tableY+.034+(on?.013:0);
         put(bones,trs(mat,X*cos(a)+Z*sin(a),y,Z*cos(a)-X*sin(a),.062,.062,.062,q,rx[face],rz[face]),on?0xffe9a5:0xffffff);
         show(shadows,a,X,tableY+.002,Z,.108,.118,0x050b09);
         if(on)show(marks,a,X,tableY+.01,Z,1,1,0xffd45a)
       }
     }
     const gx=.345-.305*h,gz=.527+.179*h-.076*swallow;
     const gy=tableY+.274*h+.101*swallow;
     glass.scale.setScalar(1+.27*h);
     glass.position.set(gx,gy,gz);glass.rotation.x=.31*h+.86*swallow;glass.rotation.z=.093*h;
     wine.scale.y=.078-.061*spent;wine.position.y=.009+wine.scale.y*.5;
     show(shadows,a,.345,tableY+.001,.527,.181,.176,0x081010);
     // In first person only the forearms are in frame. A reverse shot
     // brings the same character and their actual outfit into view.
     const own=i===0,body=!own||drinks&&toast>.42;
     const scale=.896,by=.692+.006*sin(time*3.1+i*2);
     const z0=1.057,seat=BModel.origin(sin(a)*z0*1000,by*1000,cos(a)*z0*1000,a+PI,0,scale);
     const laugh=end&&!drinks&&age>2.3&&age<6.8;
     const tilt=.098+.044*active-.11*swallow;
     if(body){
       const torso=BModel.frame(seat,0,0,8+active*12,tilt,0,(i===1?1:-1)*.042*active);
       const follow=own?0:(i===1?1:-1)*-.19*(1-toast);
       const nod=.104+active*.038+sin(time*(spoke?13:3))*(spoke?.041:.013)-.37*swallow+.047*leaned;
       const head=BModel.frame(torso,0,694,5,nod,.04*sin(time*2+i)+.074*swallow,follow);
       art.torso(style,torso,seat,0,true);
       art.head(style,head,time,{offset:i*1.64,blink:swallow>.4,expression:laugh?'laugh':drinks&&age>2.1&&age<4?'panic':spoke?'talk':i===turn?'smile':''});
       for(const side of [-1,1]){
         const ankle=V(.146*side,-.667,.271);
         art.leg(style,seat,side,V(.135*side,-.118,0),V(.155*side,-.1,.312),ankle,BModel.frame(seat,146*side,-667,271))
       }
     }
     const knock=called===i&&spoke&&slow?abs(sin(time*11))*.066:0;
     for(const side of [-1,1]){
       const hand=side>0,holding=hand?!!(move||lift>.03):h>.01;
       const target=holding?(hand?V(cx-.083,cy+.158,cz+.046):V(gx+.129,gy+.035,gz+.053)):
           V(-side*.248,tableY+.072+knock*(hand?1:0),.709);
       if(own&&!body&&!holding&&(!hand||!knock))continue;
       const wrist=V(-target.x/scale,(target.y-by)/scale,(z0-target.z)/scale);
       const elbow=V(.341*side,.095+wrist.y*.33,.216+active*.017);
       art.arm(style,seat,side,V(.337*side,.36,.052),elbow,wrist)
     }
   }
   for(const b of [...visitors,shadows,bones,marks])if(b.count){
      b.instanceMatrix.needsUpdate=true;b.instanceColor.needsUpdate=true
   }
   renderer.info.reset();renderer.clearDepth();renderer.render(world,eye)
 }
 function dispose(){
   const assets=new Set(maps);
   for(const obj of objects){
     assets.add(obj.material);assets.add(obj.geometry);
     if(obj.isInstancedMesh)obj.dispose()
   }
   for(const item of assets)item.dispose();
   world.clear();objects.clear()
 }
 return {draw,dispose}
}
