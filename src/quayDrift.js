// A local race on a real reach of river. As with other close-up games
// the street owns the character and connection. Only the racing view moves.
const QuayDrift=(()=>{
 /* @include gameplay/quay-drift/rules.js */
 const R=DriftRules;
 let game=null;
 const say=(zh,en)=>window.parkLanguage.en?en:zh;
 const active=()=>!!game&&gate==='quayDrift';
 const racing=s=>s.phase==='run'||s.phase==='count';
 const eligible=()=>guard&&!guard.ended&&!guard.awaitStart&&!director&&!viewer&&!race&&!vehicle&&!player.stool&&
   !player.swim&&!player.fly&&!player.down&&!Online.arena&&!Subway.active()&&!CampusCS.active()&&
   (!Online.active||Online.connected&&Online.me?.hp>0&&!Online.me.ride&&!Online.me.activity);
 /* @include gameplay/quay-drift/rafts.js */
 /* @include gameplay/quay-drift/course.js */
 /* @include gameplay/quay-drift/panel.js */
 function open(c,stand){
   if(game||gate||paused||hudPause||!eligible()||!R.courses.includes(c)||blip(c,player)>2.38||abs(c.y-player.y)>1.47)return false;
   const s=game={guard,player,stand,id:Online.me?.id,home:{x:player.x,y:player.y,z:player.z},
     keys:new Set(),fingers:new Map(),locked:false,rules:R.race(c,0),clock:0,
     reduce:window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches,
     folk:[['小唐','Tang',76792,2],['小满','Man',76799,1],['罗大爷','Uncle Luo',76786,4],['周嬢嬢','Aunt Zhou',76783,3]]
       .map(([zh,en,styleId,jobStyle])=>({type:'citizen',styleId,jobStyle,name:say(zh,en)}))};
   bootSound();s.ui=panel(s);s.ui.paint();reflectDirty=true;return true
 }
 function release(){
   if(!game)return;
   game.keys.clear();game.fingers.clear();game.pad=null;game.locked=false;game.stick=false;
   game.gas=false;game.lean=0
 }
 function reset(){if(game){release();game=null;reflectDirty=true}}
 function leave(){
   reset();
   if(gate==='quayDrift'){closeSheet();cool=max(.2,cool);viewCamera(.016)}
 }
 function exitOffer(){
   const s=game;
   if(!s||!racing(s.rules))return;
   return {title:['退出板凳漂流赛？','Leave the stool race?'],detail:s.rules.c.name,
     valid:()=>game===s,pause:release,leave}
 }
 if(typeof MiniExit!=='undefined')MiniExit.bind('quayDrift',exitOffer);
 function exit(){
   if(!active())return;
   const options=exitOffer();
   if(!options||!MiniExit.ask(options))leave()
 }
 function choose(delta){
   const s=game.rules;
   if(racing(s))return;
   release();
   game.rules=R.race(s.c,R.menu[(R.menu.indexOf(s.index)+R.menu.length+delta)%R.menu.length]);
   game.ui.paint();sfx('click',.26)
 }
 function go(){
   if(racing(game.rules))return;
   if(game.rules.phase!=='ready')choose(0);
   R.start(game.rules);game.ui.paint();Online.userInput()
 }
 function key(e){
   if(!active())return false;
   if(e.metaKey||e.altKey||e.ctrlKey||e.isComposing)return true;
   e.preventDefault();if(e.repeat||MiniExit.active())return true;
   Online.userInput();
   const k=e.code;
   if(k==='Escape'){exit();return true}
   if(!racing(game.rules)){
     if(k==='KeyA'||k==='ArrowLeft')choose(-1);
     else if(k==='KeyD'||k==='ArrowRight')choose(1);
     else if(['KeyW','ArrowUp','Space','Enter','NumpadEnter'].includes(k))go();
     if(k!=='KeyW'&&k!=='ArrowUp')return true
   }
   if(['KeyW','KeyA','KeyD','ArrowUp','ArrowLeft','ArrowRight'].includes(k))game.keys.add(k);
   return true
 }
 function pad(h,tap,l){
   if(!active())return false;
   if(tap(1)||tap(9)){exit();return true}
   if(!racing(game.rules)){
     const x=abs(l.x)>.59;
     if(tap(14)||x&&!game.stick&&l.x<0)choose(-1);
     else if(tap(15)||x&&!game.stick&&l.x>0)choose(1);
     else if(tap(0))go();
     game.stick=x
   }else game.pad={gas:h(7)||h(0)||h(12)||l.y<-.58,lean:(+h(15))-(+h(14))||l.x};
   return true
 }
 addEventListener('keyup',e=>game?.keys.delete(e.code));
 addEventListener('blur',()=>{if(active()){release();game.blur=true}});
 addEventListener('focus',()=>{if(game)game.blur=false});
 addEventListener('park-viewport',release);
 addEventListener('resize',release);
 document.addEventListener('visibilitychange',release);
 function sound(name){
   switch(name){
     case 'count':tone(332,327,.095,.091);break;
     case 'go':tone(660,678,.314,.142);break;
     case 'wave':sfx('splash',.53);break;
     case 'splash':sfx('splash',1.09);break;
     case 'swim':sfx('splash',1.36);hiss(375,181,.96,.166);break;
     case 'back':sfx('place',.34);break;
     case 'surf':hiss(822,2760,.39,.117);tone(414,666,.214,.068);break;
     case 'finish':globalThis.parkTap?.unlock('drift');tone(461,686,.26,.088);BottleFlip.applaud(7);break;
     case 'timeout':tone(328,169,.46,.097);break
   }
 }
 function step(dt){
   const s=game;if(!s)return;
   if(!active()){reset();return}
   if(!eligible()||s.stand?.dead||s.guard!==guard||s.player!==player||s.id!==Online.me?.id||
      blip(player,s.home)>.85||abs(player.y-s.home.y)>.54){leave();return}
   if(document.hidden||s.blur||window.parkViewport?.blocked||MiniExit.active()){release();return}
   s.clock+=dt;
   const q=s.rules,pressed=(a,b,k)=>s.keys.has(a)||s.keys.has(b)||[...s.fingers.values()].includes(k);
   const gas=!!(s.locked||pressed('KeyW','ArrowUp','gas')||s.pad?.gas);
   const lean=+pressed('KeyD','ArrowRight','right')-pressed('KeyA','ArrowLeft','left')||s.pad?.lean||0;
   s.lean=lean;s.gas=gas;s.pad=null;
   const stroke=floor(q.stroke/PI);
   R.step(q,dt,{gas,lean});
   if(q.speed>3.8&&floor(q.stroke/PI)!==stroke)hiss(882,326,.183,.043);
   for(const event of q.events)sound(event);
   q.events.length=0;
   if((q.phase==='finish'||q.phase==='timeout')&&(s.keys.size||s.fingers.size||s.gas||s.lean))release()
 }
 function paint(){if(active())game.ui.paint()}
 return {courses:R.courses,open,active,reset,step,key,pad,eye,draw,paint}
})();
