// The street table uses the very same 90 intersections as the close-up.
// Rendering a seated avatar changes neither their street position nor their outfit.
const chessWorld=(()=>{
 const scenes=new Map(),sides=[-1,1],base=M();
 const pitch=.085,seat=.817,deck=.778,w=pitch*9.4,d=pitch*10.4;
 const u=i=>(i%9-4)*pitch,v=i=>(floor(i/9)-4.5)*pitch;
 const looks=[
   {hat:0,hair:3,dye:5,glasses:2,face:3,skin:2,top:2,coat:2,legs:1,pants:9,shoes:7},
   {hat:1,cap:1,hair:2,face:5,skin:3,top:0,coat:5,legs:1,pants:4,shoes:6},
   {sex:1,hair:7,hat:0,dye:1,face:1,top:2,coat:6,legs:1,pants:1,shoes:1},
   {hat:0,hair:2,face:4,skin:3,top:1,coat:11,legs:3,pants:4,shoes:7},
   {sex:1,hat:0,hair:6,dye:1,glasses:1,face:2,skin:1,top:4,coat:4,legs:4,pants:2,shoes:1}
 ];
 const positions=[[0,seat],[0,-seat],[.67,-1.55],[1.27,.045],[.717,1.62]];
 function reserved(x,z,r=0){
   const radius=r+2.32;
   for(const q of XiangqiSites){
     const dx=x-q.x,dz=z-q.z;
     if(abs(dx)<radius&&abs(dz)<radius&&dx*dx+dz*dz<radius*radius&&hasStall(q))return true
   }
   return false
 }
 function inside(scene,x,z,feet,r){
   const {q,c,s}=scene,dx=x-q.x,dz=z-q.z,X=dx*c-dz*s,Z=dx*s+dz*c;
   if(feet<q.y+deck&&abs(X)<.64+r&&abs(Z)<.52+r)return true;
   for(const a of scene.cast){
     if(feet>q.y+(a.courtSit?1.46:1.81))continue;
     if((x-a.x)**2+(z-a.z)**2<(r+.312)**2)return true
   }
   for(const sign of sides)if(feet<q.y+1.46&&X*X+(Z-sign*seat)**2<(r+.31)**2)return true;
   return false
 }
 function blocked(x,y,z,r=.319,h=1.7){
   if(!scenes.size||Online.arena||race||y>2||y+h<0)return false;
   for(const o of scenes.values()){
     if(abs(x-o.q.x)>2.3+r||abs(z-o.q.z)>2.3+r||!hasStall(o.q)||!inside(o,x,z,y,r))continue;
     // Walking out after a warp, a landing or a player taking a seat
     // must be possible even when the starting point is now occupied.
     return !inside(o,player.x,player.z,y,r)
   }
   return false
 }
 function place(n,scene,x,z,a){
   n.x=scene.q.x+scene.c*x+scene.s*z;
   n.z=scene.q.z-scene.s*x+scene.c*z;
   n.y=scene.q.y;n.a=scene.q.a+a
 }
 function create(q){
   const scene={q,c:cos(q.a),s:sin(q.a),ply:-1,at:-1e6,cast:[],chairs:[]};
   for(let i=0;i<looks.length;i++){
     const n={id:80450+i,type:'citizen',character:WardrobeB.encode(WardrobeB.identity(looks[i])),
       step:0,speed:0,wave:0,tilt:0,down:0,playScale:[1,1,.938,1.025,.973][i]};
     const [x,z]=positions[i];
     place(n,scene,x,z,atan2(-x,-z));scene.cast.push(n);
     n.quayAudible=()=>!n.outOfWorld&&!gate&&hasStall(q)&&!vehicle&&!player.fly&&!player.swim&&blip(q,player)<14;
     if(i<2){
       const chair={x:n.x,y:n.y,z:n.z,a:n.a,courtSit:true,playArms:seated(scene,i)};
       scene.chairs.push(chair)
     }
     n.playArms=watcher(scene,i)
   }
   scenes.set(q.id,scene);return scene
 }
 function reset(){
   for(const o of scenes.values())for(const n of o.cast)n.outOfWorld=true;
   scenes.clear()
 }
 function update(q,match,t){
   const o=scenes.get(q.id)||create(q),state=match.state,last=state.last;
   if(state.ply!==o.ply){
     o.at=last&&state.ply===o.ply+1?t:-1e6;o.ply=state.ply
   }
   o.state=state;o.t=t;o.age=t-o.at;
   o.motion=last&&o.age>=0&&o.age<.82?clamp(min(o.age/.18,(.82-o.age)/.31)):0;
   if(o.motion){
     const a=clamp((o.age-.17)/.34),step=a*a*(3-2*a);
     o.x=mix(u(last.from),u(last.to),step);o.z=mix(v(last.from),v(last.to),step);
     o.lift=.069*sin(a*PI)
   }
   for(let i=0;i<2;i++){
     const n=o.cast[i],chair=o.chairs[i],s=i?-1:1;
     const sitting=!match.seats[i];
     chair.playPitch=.38+.029*sin(t*1.82+i);
     if(n.courtSit!==sitting){
       n.courtSit=sitting;
       if(sitting)place(n,o,0,s*seat,i?0:PI);
       else place(n,o,-.43,s*1.621,atan2(.43,-1.621*s))
     }
     n.playPitch=sitting?chair.playPitch:.206
   }
   return o
 }
 function range2(q){
   const eye=camera.position;
   return (q.x-eye.x)**2+(q.z-eye.z)**2+(q.y-eye.y)**2
 }
 function peer(q,match,p,t){
   const i=match.seats.findIndex(a=>a&&a.id===p.id);
   if(i<0||blip(q,p)>6||abs(p.y-q.y)>2||range2(q)>42**2||!hasStall(q))return null;
   return update(q,match,t).chairs[i]
 }
 const shoulder=V(),elbow=V(),hand=V(),direction=V();
 // Keep the elbow outside the body. A long move ends with a push,
 // leaving the piece to slide the remaining distance across the board.
 function reach(s,m,b,style,lod,x,y,z){
   shoulder.set(s*.354,.358,0);hand.set(x,y,z);
   direction.subVectors(hand,shoulder);const length=direction.length();
   direction.multiplyScalar(1/max(length,.001));
   const span=min(length,.588);
   if(length>span)hand.copy(shoulder).addScaledVector(direction,span);
   elbow.set(s*.56,-1,-.36);
   elbow.addScaledVector(direction,-direction.dot(elbow)).normalize();
   elbow.multiplyScalar(sqrt(max(.0002,.296**2-span*span*.25)));
   elbow.addScaledVector(shoulder,.5).addScaledVector(hand,.5);
   b.arm(style,m,s,shoulder,elbow,hand,lod);return true
 }
 function seated(o,i){
   const sign=i? -1:1;
   return (s,m,b,style,lod)=>{
     const last=o.state.last,moving=o.motion&&last.piece*sign>0;
     const side=moving&&-sign*u(last.from)>.019?1:-1;
     if(moving&&side===s){
       const k=o.motion;
       return reach(s,m,b,style,lod,mix(.269*s,-sign*o.x,k),.305+o.lift,mix(.303,seat-sign*o.z,k))
     }
     const think=o.state.turn===i&&!o.state.result&&s===1?clamp(.5+sin(o.t*1.32+i)):0;
     return reach(s,m,b,style,lod,s*(.262-.147*think),.271+.246*think,.316-.082*think)
   }
 }
 function watcher(o,i){
   const arm=i<2?seated(o,i):null;
   return (s,m,b,style,lod)=>{
     // These five wardrobe portraits are bystanders with bare hands.
     style.glove=false;
     if(o.cast[i].courtSit)return arm(s,m,b,style,lod);
     const t=o.t;
     if(i===2&&s<0){
       const phase=sin(t*4.32),k=.487+.067*phase;
       reach(s,m,b,style,lod,-.32,.218,k);
       const leaf=b.put(BModel.frame(m,hand.x*1000,hand.y*1000,hand.z*1000,.372*phase,-.306,.18));
       leaf(0,108,0,23,336,21,0xa5682b);
       leaf(0,290,0,272,13,322,0xe8b65c,3,0,HPI);
       if(!lod)for(let j=-3;j<=3;j++){
         const a=j*.194;
         leaf(-sin(a)*109,148+cos(a)*109,10,7,237,5,0xffe8a8,1,a)
       }
       return true
     }
     if(i===3&&s>0){
       const sip=clamp((sin(t*.805)-.58)*3.4);
       reach(s,m,b,style,lod,.28-.105*sip,.187+.307*sip,.363-.097*sip);
       const cup=b.put(BModel.frame(m,hand.x*1000-144,hand.y*1000+55,hand.z*1000+38,-sip*.38));
       cup(0,0,0,149,152,149,0xfff3d3,3);
       cup(0,72,0,157,17,157,0x1f6076,3);
       cup(0,79,0,129,8,129,0x915c36,3);
       cup(97,-23,0,69,28,24,0xfff3d3);
       cup(0,0,74,47,47,7,0xc83524,1,.793);return true
     }
     if(i===4)return reach(s,m,b,style,lod,-s*.113,.262+s*.074,.277);
     if(i<2&&s===1)return reach(s,m,b,style,lod,.387,.042,.114+.093*sin(t*2.66+i));
     return false
   }
 }
 // One lazily allocated atlas for every table: the grid occupies the
 // top half, and the fourteen types of tile share the bottom half.
 let prints;
 function atlas(){
   const a=document.createElement('canvas');
   a.width=lightScene?256:512;a.height=2*a.width;
   const g=a.getContext('2d'),scale=a.width/512;
   g.scale(scale,scale);
   const fill=g.createLinearGradient(0,0,512,512);
   fill.addColorStop(0,'#f5d091');fill.addColorStop(.48,'#ffdfa2');fill.addColorStop(1,'#e6ab64');
   g.fillStyle=fill;g.fillRect(0,0,512,512);
   g.fillStyle='rgba(125,58,22,.06)';
   for(let j=0;j<95;j++)g.fillRect(0,j*5.4,512,1.5+.9*sin(j*3.85));
   const X=i=>256+(i-4)*512/9.4,Z=j=>256+(j-4.5)*512/10.4;
   const line=(x,z,X1,Z1)=>{g.moveTo(x,z);g.lineTo(X1,Z1)};
   g.strokeStyle='#633820';g.lineWidth=4;g.strokeRect(15,13,482,486);
   g.lineWidth=2.8;g.beginPath();
   for(let i=0;i<10;i++)line(X(0),Z(i),X(8),Z(i));
   for(let i=0;i<9;i++){
     line(X(i),Z(0),X(i),Z(4));line(X(i),Z(5),X(i),Z(9));
     if(i===0||i===8)line(X(i),Z(4),X(i),Z(5))
   }
   for(const k of [0,7])for(const sign of sides)line(X(4-sign),Z(k),X(4+sign),Z(k+2));
   g.stroke();g.lineWidth=2;g.beginPath();
   for(const j of [2,3,6,7])for(const i of j===2||j===7?[1,7]:[0,2,4,6,8]){
     for(const sx of sides)for(const sz of sides){
       if(i===0&&sx<0||i===8&&sx>0)continue;
       const x=X(i)+sx*5,z=Z(j)+sz*5;
       line(x+sx*9,z,x,z);g.lineTo(x,z+sz*8)
     }
   }
   g.stroke();
   g.textAlign='center';g.textBaseline='middle';
   const family=' KaiTi,STKaiti,"Microsoft YaHei",serif';
   g.fillStyle='#784520';g.font='bold 41px'+family;
   g.fillText('楚 河',142,258);g.save();g.translate(370,256);g.rotate(PI);g.fillText('漢 界',0,2);g.restore();
   for(let k=0;k<14;k++){
     const x=64+128*(k%4),y=576+128*floor(k/4),piece=k<7?k+1:6-k;
     g.beginPath();g.arc(x,y,61,0,TAU);g.fillStyle='#ffdfa3';g.fill();
     g.lineWidth=5;g.fillStyle=g.strokeStyle=piece>0?'#bd201c':'#1b2830';
     g.beginPath();g.arc(x,y,54,0,TAU);g.stroke();
     g.font='bold 82px'+family;g.fillText(XiangqiRules.glyph(piece),x,y+4,88)
   }
   const map=new T.CanvasTexture(a);map.colorSpace=T.NoColorSpace;
   map.anisotropy=min(4,renderer.capabilities.getMaxAnisotropy());
   const material=new T.ShaderMaterial({uniforms:{paper:{value:map}},vertexShader:worldInstanceClip+`
     attribute vec4 detail;
     varying vec2 st;
     varying vec3 tint;
     void main(){
       float k=detail.x-1.;
       vec2 p=uv*.996+.002;
       st=k<0.?vec2(p.x,.5+p.y*.5):vec2((mod(k,4.)+p.x)*.25,(3.-floor(k*.25)+p.y)*.125);
       tint=instanceColor;
       gl_Position=worldInstanceClip(instanceMatrix,position);
     }`,
     fragmentShader:`
     varying vec2 st;
     varying vec3 tint;
     uniform sampler2D paper;
     void main(){
       vec4 ink=texture2D(paper,st);
       if(ink.a<.45)discard;
       gl_FragColor=vec4(ink.rgb*tint,1.);
     }`});
   return new Batch(new T.PlaneGeometry(),34,true,false,false,material)
 }
 const box=(x,y,z,w,h,d,c,style=0,a=0)=>model(base,x,y,z,w,h,d,c,style,a);
 const disc=(x,y,z,size,h,c)=>model(base,x,y,z,size,h,size,c,0,0,0,0,wheel);
 function tea(s){
   const x=s*.512,z=s*.306;
   disc(x,.755,z,.154,.018,0xf5e5bf);
   disc(x,.79,z,.109,.063,0xfcf4db);
   disc(x,.815,z,.129,.019,0x26758e);
   disc(x,.827,z,.119,.015,0xfff7dd);
   disc(x,.84,z,.084,.014,0xfff7dd);
   disc(x,.855,z,.036,.018,0x24657a)
 }
 function table(near){
   const wood=0x90552f,dark=0x60351e,honey=0xcf8b4b;
   box(0,.699,0,1.278,.09,1.028,wood,51);
   box(0,.758,0,w+.036,.028,d+.036,honey,51);
   for(const s of sides){
     for(const k of sides){
       box(s*.519,.338,k*.416,.081,.683,.081,dark,51);
       if(near)box(s*.519,.05,k*.416,.086,.09,.086,0xbc873d)
     }
     box(0,.346,s*seat,.486,.121,.431,wood,51);
     for(const k of sides)box(k*.182,.149,s*seat,.071,.312,.362,dark,51);
     if(!near)continue;
     box(0,.409,s*seat,.497,.035,.439,honey,51);
     box(0,.601,s*.429,1.026,.098,.041,dark,51);
     box(s*.521,.587,0,.048,.13,.834,wood,51);
     box(s*.64,.707,0,.009,.021,1.029,honey);
     box(0,.715,s*.515,1.286,.018,.011,honey);
     box(s*.519,.201,0,.044,.066,.812,dark);
     tea(s)
   }
   if(near){
     // A tin flask with a bamboo handle, beside the two lidded bowls.
     disc(.528,.9,.016,.137,.313,0x327369);
     disc(.528,1.046,.016,.143,.044,0xc7cebf);
     disc(.528,1.082,.016,.097,.042,0xf1dfb9);
     for(const s of sides)box(.599,.913+s*.084,.016,.084,.016,.038,honey);
     box(.632,.913,.016,.023,.181,.046,0x643c1f)
   }
 }
 function board(o,detail){
   let tint;
   if(detail){
     prints??=atlas();
     tint=round(139+110*uniforms.cycle.value.x)*0x010101;
     model(base,0,deck,0,w,d,1,tint,0,0,-HPI,0,prints)
   }
   const {board,last}=o.state;
   for(let i=0;i<90;i++){
     const p=board[i];if(!p)continue;
     const move=last?.to===i&&o.motion;
     const x=move?o.x:u(i),z=move?o.z:v(i),y=deck+(move?o.lift:0);
     disc(x,y+.013,z,.075,.026,p>0?0xba3523:0x26303a);
     if(detail){
       disc(x,y+.029,z,.074,.009,last?.to===i?0xffac25:0xf6c784);
       model(base,x,y+.036,z,.073,.073,1,tint,p>0?p:7-p,p<0?PI:0,-HPI,0,prints)
     }
   }
   if(detail&&last&&!o.motion)disc(u(last.from),deck+.004,v(last.from),.024,.006,0xc9631d)
 }
 function draw(q,match,t){
   const r2=range2(q);
   if(r2>42**2)return;
   const o=update(q,match,t);
   trs(base,q.x,q.y,q.z,1,1,1,q.a);
   table(r2<17**2);if(r2<22**2)board(o,r2<11**2);
   for(let i=0;i<o.cast.length;i++){
     const n=o.cast[i];
     if(i>=2)n.playPitch=.23+.051*sin(t*2.33+i);
     personMesh(n)
   }
   const id=Online.active?Online.me?.id:'solo';
   const me=match.seats.findIndex(a=>a&&a.id===id);
   if(gate==='xiangqi'&&me>=0)personMesh({...o.chairs[me],courtSelf:true,id:player.id,character:player.character,
     characterId:player.characterId,palette:player.palette,step:0,speed:0,tilt:0,down:0})
 }
 function paint(q,match,t,line){
   const o=scenes.get(q.id);if(!o)return;
   const n=line&&o.cast[line.speaker];
   if(!n||!n.quayAudible()){o.spoken=null;return}
   if(o.spoken===line.text&&o.speaker===n||o.retry>t)return;
   o.retry=t+.34;
   const eye=V(player.x,player.y+1.55,player.z);
   const aim=V(n.x,n.y+(n.courtSit?1.35:1.68),n.z).sub(eye),range=aim.length();
   if(range>2&&scanRay(eye,aim.normalize(),range,false).d<range-.47)return;
   if(CityLife.encounter(n,[line.text,line.text])){o.spoken=line.text;o.speaker=n}
 }
 return {draw,paint,peer,reserved,blocked,reset}
})();
