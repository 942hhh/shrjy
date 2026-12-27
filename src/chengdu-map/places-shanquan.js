 // Mountain buildings use the same local coordinates as the adjoining
 // road terrace. Keep every panel and every hit in world elevation.
 const deck=304.9,outlines=[],walks=[],guests=[],glow=[];
 const iron=0x283639,teak=0x7b4b33,oak=0xb78350,paint=0xa71c19,
       chalk=0xf6ebcb,teal=0x276466,bulb=0xffbc6a,coal=0x211d20;
 let datum=deck;
 function solid(x,z,w,d,lo,hi,color,m=0,a=0){
   block(x,z,w,d,datum+lo,datum+hi,color,m,a)
 }
 function trim(x,z,w,d,lo,hi,color,m=0,a=0){
   box(x,z,w,d,datum+lo,datum+hi,color,m,a)
 }
 function textAt(label,x,y,z,w,h,c,angle=0){
   sign(label,x,y+datum,z,w,h,c,angle)
 }
 function tube(x,z,lo,hi,r,R,c,m=0,n=8,scale=1){
   drum(x,z,lo+datum,hi+datum,r,R,c,m,n,scale)
 }
 function stick(a,b,r,c,m=0){
   rod([a[0],a[1]+datum,a[2]],[b[0],b[1]+datum,b[2]],r,c,m)
 }
 function tarp(a,b,c,d,tint,m=0){
   const up=p=>[p[0],p[1]+datum,p[2]];
   quad(up(a),up(b),up(c),d?up(d):null,tint,m)
 }
 function wing(id,draw,x,z,w,d,tint='#c89b72'){
   const key='a'+(18400+id);
   segment(key,draw);
   const b=plots.get(key).lots[0];
   b.datum=datum;
   if(id<4||id>=6&&id<14)
     glow.push({x,z:id<4?z+d*.5+1.17:z-1.96,source:b,r:id<4?7.3:4.1});
   const corners=[[x-w*.5,z-d*.5],[x+w*.5,z-d*.5],[x+w*.5,z+d*.5],[x-w*.5,z+d*.5]];
   outlines.push([b,corners.map(([u,v])=>world(u,v)),tint,id<4||id>=14])
 }
 function walkLinks(){return walks}
 function guest(u,v,a,lot=null){
   const [x,z]=world(u,v);
   guests.push({x,y:deck,z,a:a-model.angle,lot,role:lot?'vendor':'visitor'})
 }
 function drawMap(g,x,z,rx,rz,alpha,shellTone){
   if(alpha<=0||x+rx<19880||x-rx>23600||z+rz< -1560||z-rz>200)return;
   g.save();g.globalAlpha*=alpha;
   for(const [b,corners,color,building] of outlines){
     if(b.down||abs(x-b.x)>rx+28||abs(z-b.z)>rz+28)continue;
     g.fillStyle=building&&shellTone||color;g.beginPath();
     for(const p of corners)g.lineTo(...p);
     g.closePath();g.fill()
   }
   g.restore()
 }
 function* sections(){
   datum=deck;
   place(115,'龙泉山 · 藤原豆腐店',23529,88,132,84,.48,314,260,1830);
   model.infill=model.shortPanels=true;
   mark(115,model.name,'藤原豆腐店','山泉镇 · 临街买豆腐，从店里上露台看山',307.98,0,3,
     [0,13.8,307.36,0,307.66,0,60],.11,deck);
   marks.at(-1).aliases=['藤原','豆腐店','龙泉山藤原豆腐店','龙泉山豆腐店','买豆腐','山泉镇','Fujiwara Tofu Shop'];
   // Join an existing G318 vertex, then cross the forecourt in the
   // opening between the two rows of parked motorbikes.
   const route=[[23519.64,101.01,deck],[...world(-1.1,8),deck],[...world(0,3),deck]];
   route.name='山泉镇 · 豆腐店前场';walks.push(route);
   wing(0,tofuShop,0,-5.15,11.9,10.3,'#f4b34e');yield;
   yield* market();
   for(const [x,z,a] of [[-9.88,2.61,.73],[-8.45,2.37,-.89],[8.61,2.334,-.53],
     [-42.63,29.16,0],[-30.64,26.5,-.14],[-7.42,26.19,.41],[3.71,27.213,-.08]])
     guest(x,z,a);
   yardLighting();yield;
   yield* hamlets()
 }
 // Independent lamps and planters can be felled without taking a shop
 // down. Props have their own restore keys, separate from the walls.
 function lampPostAt(x,z,dir){
   const first=target.i.length;
   tube(x,z,-.18,6.35,.125,.076,0x798586,bronze);
   for(let j=0;j<5;j++)tube(x,z,.07+.31*j,.38+.31*j,.138,.139,j%2?0xd13223:chalk);
   stick([x,5.56,z],[x,6.69,z+dir*1.8],.082,iron);
   stick([x,6.32,z],[x,6.69,z+dir*1.8],.082,iron);
   trim(x,z+dir*1.9,.52,1.12,6.55,6.73,iron);
   trim(x,z+dir*1.9,.43,.96,6.53,6.56,0xffdf99,whiteLight);
   if(typeof CityProps==='undefined')return diskHit(x,z,.14,datum,datum+6.35);
   const [X,Z]=world(x,z),[u,v]=world(x,z+dir*1.9);
   const source=CityProps.tag(target,first,'lamp',X,datum,Z,.27,6.35,0x798586,CityProps.body(u,datum+6.61,v,.54,.24,1.13,iron,-model.angle));
   glow.push({x,z:z+dir*1.9,source,r:9.75})
 }
 function potted(x,z,h,flower=false){
   const start=target.i.length;
   tube(x,z,.01,h*.31,h*.125,h*.175,0x975c41);
   tube(x,z,h*.27,h*.34,h*.19,h*.184,oak);
   tube(x,z,h*.335,h*.35,h*.16,h*.16,0x47332d);
   tube(x,z,h*.35,h*.78,.053,.036,teak,0,5);
   for(let i=0;i<5;i++){
     const a=i*2.4,b=i*.057,r=h*(.26-b*.48);
     const u=x+cos(a)*r,v=z+sin(a)*r;
     stick([x,h*.44,z],[u,h*(.71+b),v],.036,teak);
     tube(u,v,h*(.42+b),h*(.71+b),h*.06,h*.229,i%2?0x356035:0x467440,0,6);
     tube(u,v,h*(.71+b),h*(.94+b),h*.229,h*.081,flower&&i%2?0xea827c:0x689144,0,6)
   }
   if(typeof CityProps==='undefined')return diskHit(x,z,.23,datum,datum+h*.45);
   const [X,Z]=world(x,z);
   CityProps.tag(target,start,'tree',X,datum,Z,.43,h*.61,teak,CityProps.crown(X,datum+h*.76,Z,h*.44,h*.64,0x619040))
 }
 function yardLighting(){
   for(const x of [-58,-26,13])lampPostAt(x,7.08,1);
   for(const x of [-52,-15,14])lampPostAt(x,24.75,-1);
   for(const [x,z,h] of [[-6.48,.9,1.87],[5.8,.81,2.43],[6.83,1,1.23],[11.2,1.1,2.1],
      [-14.1,1.8,1.4],[-29,.5,2.2],[-43.5,1.4,2.7],[-15,33,2.35],[13.1,30.8,2.72]])
     potted(x,z,h,z<2)
 }
