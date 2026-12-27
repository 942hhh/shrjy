// The old park ice-jelly cart keeps its original stop ID and all-day
// hours. Both it and the streamed hawkers serve from the same menu.
function dessertReady(p){
 if(!p||!guard||guard.ended||Online.arena||vehicle||player.stool||player.fly||player.swim||
    !liveStop(p)||stationCD(p)>0||p.host?.down||p.host?.streetDown||p.host?.captured||
    abs(player.y-(p.py??p.o.y))>1.85||blip(player,p)>p.reach+.2)return false;
 if(p.tofu)return Tofu.ready(p);
 if(p.mealId===11)return p.menu===13&&Daylife.food.includes(p);
 return p.laneSite===p.mealId&&find(p.mealId)===p&&opening(p.menu,inGameTime())
}
function dessertQuote(i,indexes){return dessertCost(menu,i,indexes)}
function dessertBuy(p,indexes){
 const price=dessertQuote(p.menu,indexes);
 if(price==null||!dessertReady(p))return false;
 const g=guard,online=Online.active;
 if(online&&(!Online.connected||!Online.me)){Online.notice('连接恢复后再试');return false}
 const cash=online?Online.me.cash:Mahjong.money(g);
 if(cash<price){toast(en()?'Not enough Rongbi':'余额不足');return false}
 if(online){
   // Closing the menu and sending the order can occur during one click.
   // Publish the end of reading before the room checks the counter.
   Online.position(true);
   return FieldNet.meal(p.mealId,indexes.slice())
 }
 if(p.menu!==12)return Daylife.eating(p.mealId,null,2400,indexes);
 const full=()=>{toast(en()?'No room for more skewers. Check your bag.':'糖葫芦放不下了，先整理背包');return false};
 if(!Skewer.canGive(g))return full();
 g.teaChips=cash-price;
 if(!Skewer.give(g)){g.teaChips=cash;return full()}
 Daylife.served(p.mealId,0,null,'',0,[]);
 return true
}
