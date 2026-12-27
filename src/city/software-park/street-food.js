 // Each row has two short street calls, then two responses for the customer.
 const chatter=[
   ["来嘛来嘛，炒面起锅咯！","海椒多搁两瓢，巴适得板！","炒面随便翻，需求莫翻了哈。","面坨了能重炒，人累了莫硬撑。"],
   ["肉蛋堡儿，外酥里嫩，趁热整一个！","刚起锅的肉蛋堡，闻到香没得？","楼上画的饼没馅，我这个有肉有蛋。","蛋煎单面双面？莫跟我说再开个会。"],
   ["蛋烘糕，甜的咸的，随便拣哈！","奶油肉松安逸得很，来两个嘛！","饼子我现烘，年终奖你们等。","今天不加班？那我给你加馅。"],
   ["蛋炒饭来咯，泡豇豆要不要嘛？","颗颗分家，香得很哦！","隔夜饭好炒，隔夜的故障难搞。","饭是热的，工位给你留起的。"],
   ["米线儿，滚烫烫的，来嗦一碗噻！","汤都熬白了，快来尝一哈！","熬汤我来，熬夜你们轮起嘛。","米线断了我给你续，网断了找楼上。"],
   ["钟水饺，红油一淋，香惨咯！","现包的水饺，走拢来吃嘛！","只包水饺，不包上线。","红油微辣，周报莫加码。"],
   ["冰粉冰粉，红糖舀满起！","手搓冰粉，吃一碗凉快哈！","冰粉能降火，群消息你自己关。","红糖给你加，工时就莫加了。"]
 ];
 const dishAt=p=>p.laneSite||p.heji?p.dish:market[p.mealId][3];
 function pitch(p,reply=false){
   const key=reply?'replyIndex':'callIndex',i=p[key]??(p.mealId%2);
   p[key]=1-i;
   const k=dishAt(p);
   const line=chatter[k===7?2:k][(reply?2:0)+i];
   return reply||!i?NeighTalk.toPlayer(line,p.host):line
 }
 function hail(){
   let vendor,nearest=10.5;
   for(const p of food){
     const n=p.host;
     if(!n||n.down||n.angry||n.panic||n.stayQuiet>sim||abs(player.y-n.y)>2.6||!liveStop(p)||stationCD(p)>0)continue;
     const d=blip(n,player);
     if(d<2.2||d>nearest||blip(n,p)>3.4)continue;
     const a=projected(n.x,n.y+2.91,n.z);
     if(!a.in||a.y<H*.22||a.y>H*.65||abs(a.x-W*.5)>W*.35)continue;
     const ray=V(n.x,n.y+1.65,n.z).sub(camera.position),len=ray.length();
     if(scanRay(camera.position,ray.normalize(),len,false).d<len-.5)continue;
     vendor=n;nearest=d
   }
   if(!vendor)return false;
   vendor.stayQuiet=sim+27;
   say(vendor,pitch(vendor.vendor),2.65);
   return true
 }
 function welcomeFood(p){
   if(p.laneSite)return ChengduStalls.welcome(p);
   const n=p.host,line=pitch(p,true);
   if(n&&!n.down&&!n.panic&&blip(n,p)<3.4){
     n.look=2.45;n.wave=.77;n.stayQuiet=sim+16;say(n,line,2.75)
   }
   return line
 }
 const dessertCart=p=>(p?.laneSite||p?.mealId===11)&&p.menu>=12&&p.menu<=14;
 function meal(p){
   if(Online.arena||!guard||guard.ended||player.stool)return;
   if(dessertCart(p)){
     const buyer=guard,online=Online.active;
     let submitted=false;
     return ChengduStalls.dessert.open(p,indexes=>{
       if(submitted||guard!==buyer||Online.active!==online)return false;
       submitted=true;
       return ChengduStalls.dessertBuy(p,indexes)
     })
   }
   if(!p.heji&&!p.laneSite&&guard.hp>=guard.maxHP&&(Online.active||p.menu!=null)){
     welcomeFood(p);return toast('体力已满')
   }
   if(p.heji)return heji.order(p);
   if(Online.active){
     if(Online.me.cash<p.price){welcomeFood(p);return toast('余额不足')}
     return FieldNet.meal(p.mealId)
   }
   if(Mahjong.money(guard)<p.price){welcomeFood(p);return toast('蓉币不足')}
   eating(p.mealId,null,2400)
 }
 const mealSite=id=>heji.find(id)||food.find(q=>q.mealId===id)||ChengduStalls.find(id);
 function eating(id,order,ms,toppings){
   const p=mealSite(id),custom=dessertCart(p);
   if(custom&&order!=null&&(player.stool?.order===order||order<=(guard?.lastLaneOrder||0)))return false;
   const price=custom?ChengduStalls.dessertQuote(p.menu,toppings):p?.price;
   const ready=p&&guard&&(!custom||p.menu!==12)&&price!=null&&liveStop(p)&&blip(player,p)<=3.35&&!player.stool&&(order==null||Online.active);
   if(ready)Leisure.begin(p);
   if(!ready||player.stool?.p!==p){
     if(order!=null)FieldNet.finishMeal(order,true);
     return false
   }
   const q=player.stool;
   q.duration=ms/1000;q.order=order;q.since=performance.now();q.dish=dishAt(p);
   // The selection belongs to this serving. Another visit to the same
   // counter must start at its original price and health value.
   if(custom){q.toppings=toppings.slice();q.price=price}
   if(p.heji)heji.begin(q);else q.line=welcomeFood(p);
   q.mouth=0;return true
 }
 function interrupt(q){
   if(q.order!=null&&!q.resolved&&!q.finishing){
     const sent=FieldNet.finishMeal(q.order,true);
     if(q.p.wine&&sent)return
   }
   if(!q.resolved&&!q.finishing&&!guard?.ended)toast(q.p.wine?'已取消点酒，未扣款':'已取消进食，未扣款',1.45)
 }
 function cancelled(order,reason){
   const q=Leisure.current();
   if(q?.mode==='food'&&q.order===order){q.resolved=true;standUp(true)}
   if(reason)toast(reason)
 }
 function chew(q){
   if(q.resolved)return false;
   const elapsed=(performance.now()-q.since)/1000;
   if(q.order!=null){
     if(!Online.active||!Online.connected||elapsed>10)return false;
     q.age=max(q.age,elapsed);
   }
   if(q.p.heji)heji.update(q);
   const bite=min(3,floor((q.p.heji?q.bites:q.age/q.duration)*3+.35));
   if(bite>q.mouth){q.mouth=bite;tone(317,170,.097,.026,'triangle')}
   if(q.age<q.duration)return true;
   if(q.order!=null){
     if(!q.finishing){
       q.finishing=FieldNet.finishMeal(q.order);
       if(!q.finishing)return false
     }
     return true
   }
   const p=q.p,g=q.owner,price=q.price??p.price;
   if(q.toppings&&(g!==guard||player.stool!==q||!liveStop(p)))return false;
   if(Mahjong.money(g)<price||!q.toppings&&!p.heji&&!p.laneSite&&p.menu!=null&&g.hp>=g.maxHP)return false;
   const amount=plusLife(g,p.hp+(q.toppings?.length||0),p.title),extra=!p.heji&&p.menu==null?localBonus(p):'';
   if(!amount&&!extra&&!p.energy)return false;
   g.teaChips=Mahjong.money(g)-price;
   served(p.mealId,amount,null,extra,0,q.toppings);
   return false
 }
 // A balance row can arrive before field.meal, or in an asset update after
 // the diner has stood up. In either order, show the complete meal receipt
 // once. Compare the original ledger title even on an English-language cart.
 const receiptTitle=p=>p.laneSite?ChengduStalls.receiptTitle(p):p.title;
 function mealCharge(title,delta){
   const q=Leisure.current(),paid=guard?.lastMealReceipt;
   if(q?.mode==='food'&&delta===-(q.price??q.p.price)&&title===receiptTitle(q.p))return true;
   return !!paid&&title===paid.title&&delta===-paid.price&&performance.now()<paid.until
 }
 function served(id,amount,order,extra='',energy=0,toppings){
   const p=mealSite(id),q=Leisure.current();
   if(!p||!guard)return;
   const custom=dessertCart(p),price=custom?ChengduStalls.dessertQuote(p.menu,toppings):p.price;
   if(price==null)return;
   // The actual skewer arrives through the paid bag update. A receipt
   // only acknowledges it, never grants another copy or eats it.
   if(custom&&p.menu===12){
     if(order!=null){
       if(!Number.isSafeInteger(order)||order<=(guard.lastLaneOrder||0))return;
       guard.lastLaneOrder=order;
       guard.lastMealReceipt={title:receiptTitle(p),price,until:performance.now()+5000}
     }
     p.cooldown=guard.time+.35;
     toast((window.parkLanguage.en?'Candied hawthorn in hand':'糖葫芦已到手')+'　−'+Online.money(price),2.75);
     sfx('chime');return
   }
   if(custom&&order==null&&(q?.p!==p||q.resolved))return;
   // A receipt is applied once, to the dish that actually reached checkout.
   if(p.heji&&!heji.reward(p,q,order,energy))return;
   if((p.laneSite||custom)&&!ChengduStalls.mark(guard,p,order,energy))return;
   if(q?.mode==='food'&&q.p===p&&q.order===order){
     q.resolved=true;
     if(order!=null)standUp(true)
   }
   p.cooldown=guard.time+12;
   const online=order!=null;
   if(online){
     guard.lastMealReceipt={title:receiptTitle(p),price,until:performance.now()+5000};
     for(const cart of food)cart.cooldown=p.cooldown;
     heji.cooling(p.cooldown);
     ChengduStalls.cooling(p.cooldown);
     if(amount)floatLabel({x:p.x,y:1.71,z:p.z},'+'+amount+' 生命','#84ffd1',1.262)
   }
   const cost='−'+Online.money(price);
   if(p.wine){
     toast(window.parkLanguage.en?'Plum wine  '+cost+'  Tipsy for 12 s  Energy +1':
       '青梅酒　'+cost+'　微醺 12 秒　精力 +1',2.75)
   }else if(p.burger){
     toast(window.parkLanguage.en?'Double burger　'+cost+'　Fullness +8　Energy +2':
       '双层牛肉堡　'+cost+'　饱腹 +8　精力 +2',2.75)
   }else if((p.laneSite||p.heji||custom)&&window.parkLanguage.en){
     toast((p.english||p.title)+'  '+cost+(amount?'  HP +'+amount:'')+'  Energy +'+p.energy+' ('+guard.energy+')',2.75)
   }else toast(p.title+'　'+cost+(amount?'　生命 +'+amount:'')+(extra?'　'+extra:'')+'　精力 +'+(p.energy||1)+(p.laneSite?'（'+guard.energy+'）':''),2.75);
   sfx('chime')
 }
