// The paid stack is independent of the unlimited Solo supply. Destroying
// the free stick leaves its reference in the bag, never a new one in hand.
const Skewer=(()=>{
 const key='skewer-0';
 const en=()=>!!window.parkLanguage.en;
 const free=g=>g.rushMode&&!Online.active&&!Online.arena;
 const has=g=>!!g&&!Online.arena&&(g.skewer?.count>0||free(g));
 const held=g=>has(g)&&AutoEquip.held(g)===key;
 const canGive=g=>g===guard&&!!g?.packCells&&g.hp>0&&!g.ended&&!Online.active&&!Online.arena;
 const remaining=g=>3-(g.skewer?.wear||0);
 function detail(g){
   const n=g.skewer?.count||0,left=remaining(g);
   const about=en()?'Eat for 12 HP and 1 energy, or swing '+left+' more time'+(left===1?'':'s'):
     '吃下恢复 12 生命和 1 精力，或再挥打 '+left+' 次';
   return ['skewer',en()?'Candied hawthorn':'冰糖葫芦',n||'∞','#ff8159',about,en()?'Snack':'小吃',has(g)]
 }
 function controls(g){
   const left=remaining(g);
   if(touchUI)return en()?'Tap gear to eat · Tap crosshair to swing ('+left+')':'点装备栏吃掉 · 点准星挥打（余 '+left+' 次）';
   if(padActive)return en()?'B Eat · RT Swing ('+left+')':'B 吃掉 · RT 挥打（余 '+left+' 次）';
   const letter=typeof SceneKeys!=='undefined'&&SceneKeys.label('skewer','');
   return (letter?letter+' ':en()?'Click gear to ':'点装备栏')+
     (en()?'Eat · Click to swing ('+left+')':'吃掉 · 左键挥打（余 '+left+' 次）')
 }
 function give(g){
   if(!canGive(g))return false;
   const old=g.skewer;
   g.skewer={count:(old?.count||0)+1,wear:old?.count?old.wear:0,rev:(old?.rev||0)+1};
   Pack.gained(g,key);
   return true
 }
 function hold(g){
   if(!has(g)||!g.packCells.includes(key))return;
   if(vehicle)return toast(en()?'Step out first':'下车后再拿糖葫芦');
   if(gate==='pack')closeSheet(true);
   if(!AutoEquip.available())return;
   AutoEquip.hold(g,key);g.newTool=1.25
 }
 function finish(g,eat,amount,used){
   if(eat){
     g.energy=(g.energy||0)+1;
     toast(en()?'Candied hawthorn · HP +'+amount+' · Energy +1':'糖葫芦 · 生命 +'+amount+' · 精力 +1',2.2);
     sfx('chime')
   }else if(used)toast(en()?'Stick broke':'竹签断啦',1.35);
   if(used&&!g.skewer.count&&held(g))AutoEquip.hand(false);
   g.packOrder++;Pack.refresh(g);syncUI()
 }
 function spend(g,eat,hit){
   if(!held(g)||!AutoEquip.available()||player.skate||g.time<(g.nextSkewer||0))return false;
   const old=g.skewer,rev=old?.rev||0;
   if(Online.active){
     if(!old?.count||g.pendingSkewer?.until>performance.now())return false;
     const msg=eat?{t:'field.skewer',action:'eat',rev}:{t:'field.punch',skewer:rev,...hit};
     if(!Online.send(msg))return false;
     g.pendingSkewer={rev:rev+1,eat,until:performance.now()+1800}
   }else{
     const used=eat||remaining(g)===1;
     g.skewer={count:Math.max(0,(old?.count||0)-Number(used)),wear:used?0:(old?.wear||0)+1,rev:rev+1};
     finish(g,eat,eat?plusLife(g,12,'糖葫芦'):0,used)
   }
   if(!eat)g.skewerSwing=sim;
   g.nextSkewer=g.time+(eat?1.25:.61);
   AutoEquip.release();
   return true
 }
 function receipt(m){
   const g=guard,p=g?.pendingSkewer;
   if(!Online.active||!p||p.rev!==m.rev||m.rev!==g.skewer?.rev||m.action!==(p.eat?'eat':'hit'))return;
   delete g.pendingSkewer;
   finish(g,p.eat,m.amount,m.used)
 }
 function swing(g){
   if(!held(g)||!AutoEquip.available()||g.time<(g.nextSkewer||0)||player.skate)return;
   bop(null,hit=>spend(g,false,hit))
 }
 function eat(g){return spend(g,true)}
 // The origin is the tail of the bamboo, along local +Y.
 function shape(f){
   f(0,.22,0,.009,.44,.009,0xe4b96f);
   for(let i=0;i<5;i++){
     const y=.159+i*.058;
     f(0,y,0,.044,.05,.044,0xbe2520);
     f(0,y,0,.05,.036,.048,0xe73317);
     f(0,y+.009,0,.047,.019,.051,0xf15b1c);
     for(const s of [-1,1])f(-.008,y+.011,.026*s,.012,.006,.002,0xffefd1,7,0,0,.43)
   }
 }
 return {key,has,held,canGive,give,hold,detail,controls,eat,swing,receipt,shape}
})();
