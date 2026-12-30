// Food locations are named addresses with posted hours or live counters.
// Raw survey candidates, job spawns and scenery stay out of the directory.
const AtlasFood=(()=>{
 const temporary=new WeakMap();
 let nextId=1000000;
 function address(p){
   if(!temporary.has(p))temporary.set(p,nextId++);
   return temporary.get(p)
 }
 const text=(zh,en)=>window.parkLanguage.en?en:zh;
 const price=p=>Online.money(p.price);
 const matches=p=>p.kind==='food'||p.kind==='hotpot';
 function approach(p,at=p){
   // Start where the action places a standing customer. A side step or
   // shorter step is fine only if the same counter remains in reach and
   // visible from the new point. Never search past a wall or another cart.
   const si=sin(p.a),co=cos(p.a),level=p.py||0;
   for(const [u,v] of [[0,0],[.49,0],[-.49,0],[0,.39],[0,-.36],[.52,.38],[-.52,.38]]){
     const a=at.px+u*co+v*si,b=at.pz-u*si+v*co;
     if(!Number.isFinite(a+b)||hypot(a-p.x,b-p.z)>=p.reach-.06)continue;
     const y=floorAt(a,level+.21,b,.24);
     if(abs(y-level)>.33||!MapLanding.clear(a,b,y)||overWater(a,b)&&bridgeTop(a,b)<=0)continue;
     if(stationClear(p,{x:a,y:y+.046,z:b}))return {a,b,feet:y+.046}
   }
 }
 function mobile(o){
   const host=o.host||o.people?.[0];
   return !o.gone&&!o.pack&&!o.entry&&!o.tiles&&!o.full&&!o.brokenSeats&&
     !!host&&!host.dead&&!host.captured&&!host.streetDown&&!host.playAway&&
     (!o.stop.laneSite||typeof StreetImpacts==='undefined'||!StreetImpacts.waits(0,o.id,1))
 }
 // Fixed addresses remain searchable while closed or outside the
 // simulation radius. Only a real, reachable cart exposes a live counter.
 function desserts(extra){
   if(Online.arena)return;
   const time=t=>String(Math.floor(t)).padStart(2,'0')+':'+String(Math.round(t*60)%60).padStart(2,'0');
   for(const q of ChengduStalls.dessertStops?.()||[]){
     const {id,x,z,a,px,pz,cart}=q,p=cart?.stop;
     const active=q.open&&p&&mobile(cart)&&liveStop(p);
     const spot=active&&(approach(p,q)||approach(p));
     const paused=typeof StreetImpacts!=='undefined'&&StreetImpacts.waits(0,id,1);
     const unavailable=q.open&&(paused||!spot&&(cart||hypot(player.x-x,player.z-z)<100));
     const state=!q.open?text('已收摊','Closed'):unavailable?text('暂未出摊','Unavailable'):text('营业中','Open');
     const hours=time(q.start)+'–'+time(q.end);
     const name=text(q.title,q.english),area=text(q.area,q.areaEn);
     const cost=price(q),quote=q.dish===12?cost:text(cost+'起','from '+cost);
     const d=extra(id,'food',name+' · '+area,name,x,z,spot?.a??px,spot?.b??pz,
       state+' · '+hours+' · '+quote,null,spot?spot.feet-.046:0);
     d.feet=spot?.feet??.046;d.yaw=atan2(x-d.a,d.b-z);d.pitch=q.dish===12?-.145:-.062;
     d.aliases=[q.title,q.english,q.area+q.title,q.title+q.area,q.areaEn+' '+q.english,
       ...({12:['糖葫芦','冰糖葫芦','Tanghulu','Candied hawthorn'],13:['冰粉','红糖冰粉','Bingfen','Ice jelly'],
         14:['藕粉','铜壶藕粉','龙嘴铜壶','Lotus root starch']})[q.dish]];
     const s=sin(a),c=cos(a);
     d.shot=[x+4.2*s+1.1*c,z+4.2*c-1.1*s,2.3,x,z,1.18,51];
     if(spot)Object.defineProperty(d,'counter',{value:p})
   }
 }
 function mount(extra){
   function counter(p,id,title,short,hint,available=()=>true){
     const live=()=>liveStop(p)&&available();
     if(!live())return;
     const spot=approach(p);if(!spot)return;
     const {a,b,feet}=spot;
     const d=extra(id,'food',title,short,p.x,p.z,a,b,hint,live,feet-.046);
     d.feet=feet;d.yaw=atan2(p.x-a,b-p.z);d.pitch=-.26;
     Object.defineProperty(d,'counter',{value:p});
     return d
   }
   for(const p of Daylife.food){
     const i=p.mealId;
     if(!Number.isInteger(i)||!p.price)continue;
     const location=i<10?text('锦江河畔 ','Riverside ')+(i+1):i===13?'D4':text('皇庭小集','Huangting Market');
     const meal=UI.text(p.title);
     counter(p,1941+i,meal+' · '+location,meal,price(p)+text(' · 到摊前点一份',' · Order at the counter'))
   }
   const shop=Daylife.heji?.shop;
   if(shop)counter(shop,1961,text('贺记蛋烘糕','Heji Egg Cake'),text('贺记蛋烘糕','Heji'),
     price(shop)+text(' · 文庙西街 1 号 · 店主现烘',' · 1 Wenmiao West St · Baked to order'));
   const burger=Daylife.heji?.burger;
   if(burger){
     const d=counter(burger,1984,text('麦当劳 · 清水河学子餐厅','McDonald’s · Qingshuihe'),text('麦当劳','McDonald’s'),
       price(burger)+text(' · 双层牛肉堡 · 饱腹 +8 精力 +2',' · Double burger · Fullness +8 Energy +2'));
     if(d)d.aliases=['电子科大麦当劳','成电麦当劳','学子餐厅麦当劳','汉堡','双层牛肉堡','Campus McDonalds']
   }
   const bar=Daylife.heji?.bar;
   const tofu=typeof Tofu!=='undefined'&&Tofu.counter;
   if(tofu&&liveStop(tofu)){
     const d=extra(1986,'food',text('龙泉山 · 买豆腐','Longquan · Buy tofu'),text('整块豆腐','Fresh tofu'),
       tofu.x,tofu.z,tofu.px,tofu.pz,price(tofu)+text(' · 在山顶柜台买一份带走',' · Take a box from the summit shop'),
       ()=>liveStop(tofu),tofu.py);
     d.feet=tofu.py+.046;d.yaw=atan2(tofu.x-d.a,d.b-tofu.z);d.pitch=-.22;
     d.aliases=['豆腐','买豆腐','整块豆腐','藤原豆腐店柜台','山泉镇豆腐','Buy tofu','Fresh tofu'];
     Object.defineProperty(d,'counter',{value:tofu})
   }
   const buyer=typeof Tofu!=='undefined'&&Tofu.buyer;
   if(buyer&&liveStop(buyer)&&!Online.arena){
     const d=extra(1987,'food',text('龙泉山 · 卖豆腐','Longquan · Sell tofu'),buyer.title,
       buyer.x,buyer.z,buyer.px,buyer.pz,Tofu.offer()+text(' · 下山终点前行 20 米，路边下车',' · Stop 20 m past the downhill finish'),
       ()=>liveStop(buyer),buyer.py);
     d.feet=buyer.py+.046;d.yaw=atan2(buyer.x-d.a,d.b-buyer.z);d.pitch=-.17;
     d.aliases=['收豆腐','卖豆腐','山脚收豆腐','臭豆腐','碎豆腐','山脚臭豆腐摊','Sell tofu','Tofu buyer'];
     Object.defineProperty(d,'counter',{value:buyer})
   }
   if(bar){
     const d=counter(bar,1985,text(bar.title,bar.english),text('青梅酒','Plum wine'),
       price(bar)+text(' · 九眼桥酒吧街 · 喝完微醺 12 秒',' · Jiuyan Bar Street · Tipsy for 12 s'));
     if(d)d.aliases=['买酒','喝酒','青梅酒','江风酒馆吧台','Plum wine','Jiangfeng bar']
   }
   const swufe=Daylife.heji?.swufe;
   if(swufe){
     const d=counter(swufe,1968,text(swufe.title,swufe.english),text('东门蛋烘糕','East Gate Cake'),
       price(swufe)+text(' · 西南财经大学柳林校区东门 · 现点现烘',' · SWUFE Liulin East Gate · Baked to order'));
     if(d)d.aliases=['西财东门蛋烘糕','西财蛋烘糕','财大东门蛋烘糕','东门蛋烘糕','西南财经大学东门蛋烘糕',
       '西南财经大学柳林校区东门蛋烘糕','SWUFE Egg Cake','SWUFE East Gate Egg Cake']
   }
   for(const p of parkStops){
     if(p.kind!=='snack'&&p.kind!=='coffee')continue;
     const snack=p.kind==='snack';
     const title=text(p.title,snack?'D4 · Snack shelf':p.title.startsWith('D3')?'D3 · Riverside coffee':
       p.title.includes('续命')?'D4 · Energy coffee':'D4 · Coffee bar');
     counter(p,address(p),title,title,snack?text('一楼西厅 · 取一份零食','West hall, ground floor · Grab a snack'):
       text('走到吧台喝杯咖啡','Have coffee at the counter'))
   }
   desserts(extra);
   // Dynamic stalls exist only while they are in the neighbourhood and
   // open for business. Reachable counters use their actual shop menu.
   for(const o of ChengduStalls.inspect()){
     const p=o.stop;
     if(o.dessert||!o.vendor||p?.kind!=='food')continue;
     counter(p,address(p),p.title+' · '+text('街边摊','Street cart'),p.title,
       price(p)+text(' · 精力 +',' · Energy +')+p.energy,()=>mobile(o))
   }
   for(const o of CityLife.playGroups()){
     const sugar=o.kind==='sugar';
     if(!sugar&&o.kind!=='river'&&!(o.parkTea&&o.x===-1624))continue;
     const title=sugar?text('糖画 · 转糖饼儿','Sugar painting'):text('盖碗茶 · 露天茶座','Open-air tea');
     counter(o.stop,address(o.stop),title,title,sugar?
       text('拨转盘选图案，拿到糖人儿就能吃','Spin for a design, then eat your sugar figure'):
       text('入座后挪盖喝茶','Take a seat and tip the lid to drink'),()=>mobile(o))
   }
 }
 // Let the list and its controls paint before the first long city route.
 // Replacing a preview keeps useful index work. Closing the map releases
 // a partial index and leaves an already usable one intact.
 function preview(){
   const budget={until:0,cancel:null,branch:null};
   let pending=null;
   function cancel(discard=true){
     budget.branch=null;
     if(pending){
       cancelAnimationFrame(pending.frame);
       pending.close?.();
       if(pending.timer!=null)clearTimeout(pending.timer);
       pending=null
     }
     if(discard&&budget.cancel){budget.cancel();budget.cancel=null}
   }
   function route(read,ready){
     cancel(false);
     budget.until=0;
     const result=read(budget);
     if(result!==undefined){cancel();return result}
     const job=pending={};
     // Yield to input and painting between batches without the accumulated
     // minimum delay of nested timers. No port is opened for a short trip.
     const pipe=typeof MessageChannel==='function'?new MessageChannel():null;
     if(pipe){
       pipe.port1.onmessage=advance;
       job.close=()=>{pipe.port1.close();pipe.port2.close()}
     }
     function resume(){
       if(pipe)pipe.port2.postMessage(0);
       else job.timer=setTimeout(advance,0)
     }
     function advance(){
       if(pending!==job)return;
       budget.until=performance.now()+5;
       const plan=read(budget);
       if(plan===undefined){resume();return}
       cancel();ready(plan)
     }
     job.frame=requestAnimationFrame(()=>{
       if(pending===job)resume()
     })
   }
   return {route,cancel,get pending(){return pending?budget:null}}
 }
 return {mount,matches,preview}
})();
