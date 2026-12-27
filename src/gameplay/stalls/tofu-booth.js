// A visit-local counter, outside the finish lane. Like the quay carts,
// it has a real footprint but takes no numbered building or parcel ID.
const TofuBooth=(()=>{
 let keeper,board;
 function install(shop){
   const {x,z,base,a,id}=shop.buyer,oc=cos(a),os=sin(a),ow=3.54,od=1.24;
   const w=abs(oc)*ow+abs(os)*od,d=abs(os)*ow+abs(oc)*od;
   const o={type:'bench',x,z,y:base+.51,w,h:1.02,d,ow,od,oc,os,solid:true,
     color:0x9e5532,draw:[],dead:false,falling:false};
   mapPart(o);
   return Object.assign(addOutdoorSeat(o,a,'山脚臭豆腐摊',base),{
     kind:'food',id,tofu:true,tofuBuyer:true,x:x+os*.47,y:base+1.24,z:z+oc*.47,
     px:x+os*1.64,pz:z+oc*1.64,reach:2.25
   })
 }
 function sign(shop,base){
   const en=window.parkLanguage.en;
   if(!board){
     const node=document.createElement('canvas');node.width=1024;node.height=214;
     const map=new T.CanvasTexture(node);map.anisotropy=4;
     board=new T.Mesh(new T.PlaneGeometry(3.77,.788),new T.MeshBasicMaterial({map,toneMapped:false}));
     board.position.set(0,3.22,.89).applyMatrix4(base);board.rotation.y=shop.buyer.a;
     scene.add(board)
   }
   board.visible=true;
   if(board.userData.language===!!en)return;
   board.userData.language=!!en;
   const map=board.material.map,g=map.image.getContext('2d');
   g.fillStyle='#631c17';g.fillRect(0,0,1024,214);
   g.strokeStyle='#f8c66f';g.lineWidth=8;g.strokeRect(9,9,1006,196);
   g.textAlign='center';g.textBaseline='middle';
   g.font='900 95px "Microsoft YaHei",sans-serif';g.fillStyle='#fff5cd';
   g.fillText(en?'WE BUY TOFU':'山 脚 收 豆 腐',512,69,960);
   g.font='bold 58px "Microsoft YaHei",sans-serif';g.fillStyle='#ffdb76';
   const fresh=shop.payout('whole'),broken=shop.payout('broken');
   g.fillText(en?'Fresh '+fresh+'   ·   Crumbled '+broken+' Rongbi':
     '整 块  '+fresh+' 蓉 币    ·    碎 的  '+broken+' 蓉 币',512,162,960);
   map.needsUpdate=true
 }
 function draw(p,shop){
   if(board)board.visible=false;
   if(!p||!guard||!liveStop(p))return;
   const distance=blip(camera.position,p);
   if(distance>115||abs(camera.position.y-p.py)>80)return;
   const {x,base:y,z,a}=shop.buyer,base=BModel.origin(x*1000,y*1000,z*1000,a),{frame}=BModel;
   const age=guard.time-(p.soldAt??-10),sale=age>=0&&age<4;
   if(!Online.arena)sign(shop,base);
   const box=(...args)=>model(base,...args);
   const wood=0x9e5532,red=0xb43822,ink=0x19333a,cream=0xffdf9d;
   // Lit striped awning, hanging lamps, apron, a scale and a bamboo tray.
   for(const side of [-1,1]){
     box(1.76*side,1.78,0,.104,3.56,.12,ink);
     box(1.58*side,2.86,.52,.026,1.32,.026,wood);
     box(1.58*side,2.02,.52,.32,.38,.32,0xff5322,7);
     for(const h of [1.81,2.23])box(1.58*side,h,.52,.22,.064,.22,cream,7);
     box(1.58*side,1.69,.52,.06,.2,.06,red,7);
     box(1.44*side,.44,.14,.16,.88,.62,wood)
   }
   for(let i=-5;i<=5;i++)box(.35*i,3.64,-.15,.349,.12,1.93,i%2?red:cream,0,0,.09);
   box(0,2.87,.18,3.44,.06,.14,cream,7);
   box(0,.84,.16,3.32,.16,.9,wood);
   box(0,.42,.48,3.08,.69,.12,0x265952);
   for(let j=-5;j<=5;j++)box(.25*j,.72,.56,.15,.034,.04,cream,7);
   box(-.98,1.04,.22,.62,.24,.47,ink);
   box(-.98,1.05,.472,.355,.12,.055,0x80dcae,7);
   box(-.98,1.19,.22,.68,.06,.55,0xa6b5b5);
   box(.84,.97,.22,1.05,.09,.53,cream);
   for(let i=0;i<4;i++)box(.47+.247*i,1.08,.19,.218,.13,.36,0xffedb4,7);
   if(sale){
     box(-.11,.976,.33,.62,.098,.414,0xdea562);
     const bits=p.broken?6:1;
     for(let i=0;i<bits;i++)box(-.11+(bits===1?0:(i%3-1)*.16),1.06+.013*(i%2),.29+floor(i/3)*.126,
       bits===1?.44:.132,.095,bits===1?.29:.11,0xffefbb,7,i*.36)
   }
   if(Online.arena||distance>41)return;
   const art=People.art,lod=distance>14?1:0;
   keeper??={...BModel.style(WardrobeB.identity({hat:1,hair:1,face:1,top:1,legs:1})),
     cap:0xd04c24,coat:0xffdb84,pants:ink,trim:wood,shoe:ink,bag:0};
   const nod=sale?sin(PI*clamp(age/.6)):0;
   const sole=frame(base,0,0,-392),hip=frame(sole,0,825+6*sin(sim*3)),body=frame(hip,0,0,54+45*nod,.1+.13*nod);
   art.torso(keeper,body,hip,lod);
   art.head(keeper,frame(body,0,695,12,.24*nod,0,.06*sin(sim*3)),sim,{lod,expression:sale?'talk':'smile'});
   const apron=art.put(body);
   apron(0,82,194,463,554,54,0x1c6a6a);apron(0,126,225,217,115,28,cream);
   for(const s of [-1,1]){
     apron(162*s,397,188,48,180,49,0x1c6a6a,1,.19*s);
     art.leg(keeper,sole,s,V(.13*s,.72,0),V(.15*s,.419,.091),V(.16*s,.12,.06),frame(sole,160*s,120,60),lod);
     const lift=s===1&&!sale ? .38+.12*sin(8*sim):.04;
     art.arm(keeper,sole,s,V(.32*s,1.26,.084),V(.43*s,1.08+lift*.6,.25),V(.31*s,1.03+lift,.53+.095*nod),lod)
   }
 }
 return {install,draw}
})();
