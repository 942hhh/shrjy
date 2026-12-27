// Each spot owns one board. Opening a close-up changes the view, never the position.
const Xiangqi=(()=>{
 const R=XiangqiRules,tr=(zh,en)=>window.parkLanguage?.en?en:zh;
 const tables=XiangqiSites.map((site,index)=>({
   site,index,match:null,
   stop:{id:site.id,kind:'xiangqi',x:site.x,y:site.y+.78,z:site.z,reach:3.8,
     get title(){return tr('中国象棋','Xiangqi')},get verb(){return tr('观看棋局','Watch')}}
 }));
 let game=null,time=0,req=0,connection=null,soloSeed=Date.now();
 const stallSeed=()=>Online.active?Online.streetStart:soloSeed;
 const hasStall=q=>XiangqiSites.open(q,stallSeed());
 const own=()=>Online.active?Online.me.id:'solo';
 const mySide=m=>m?.seats.findIndex(p=>p&&p.id===own())??-1;
 const valid=()=>!!guard&&!guard.awaitStart&&!guard.ended&&!Online.arena&&!director&&!viewer;
 const eligible=()=>valid()&&!vehicle&&!player.stool&&!player.swim&&!player.fly&&!player.down&&!player.skate&&
   !shootout&&!race&&!Subway.active()&&!Takeover.active()&&!RiverSport.active()&&!CampusCS.active()&&
   !Online.boards?.placing&&(!Online.active||Online.connected&&Online.me?.hp>0&&!Online.me.activity&&!Online.me.ride);
 /* @include gameplay/xiangqi/world.js */
 /* @include gameplay/xiangqi/banter.js */
 /* @include gameplay/xiangqi/panel.js */
 function mount(extra){
   for(const {site:q,index} of tables){
     if(!hasStall(q))continue;
     const name=tr(q.name+' · 中国象棋摊',q.en+' · Xiangqi');
     const d=extra(410000+index,'xiangqi',name,tr(q.name,q.en),q.x,q.z,q.px,q.pz,
       tr('走近看棋，点「我来下」接手残局','Watch or take a seat at the board'),()=>!Online.arena,q.y);
     d.aliases=['下棋','看棋','象棋摊','中国象棋','街边象棋','chinese chess','xiangqi',q.name,q.en];
     d.feet=q.y+.04;d.yaw=q.yaw;d.pitch=-.24
   }
 }
 // Keep 12 m of slack around the largest (46 m) draw query. Movement,
 // HUD, camera and peer rendering can all ask several times per frame.
 const nearby=[];
 let centreX,centreZ,visit;
 function around(){
   const seed=stallSeed();
   if(visit!==seed||centreX===undefined||abs(player.x-centreX)>12||abs(player.z-centreZ)>12){
     visit=seed;centreX=player.x;centreZ=player.z;nearby.length=0;
     for(const b of tables)if(abs(b.site.x-centreX)<=58&&abs(b.site.z-centreZ)<=58&&hasStall(b.site))nearby.push(b)
   }
   return nearby
 }
 function near(extend=0){
   if(!valid()||!around().length||!eligible())return null;
   for(const {site,stop} of nearby){
     const dx=site.x-player.x,dz=site.z-player.z;
     if(abs(dx)>stop.reach+extend||abs(dz)>stop.reach+extend||abs(player.y-site.y)>1.1)continue;
     const distance=hypot(dx,dz);
     if(distance<=stop.reach+extend&&(distance<1.28||dx*sin(player.a)-dz*cos(player.a)>distance*.26)&&stationClear(stop))return stop
   }
   return null
 }
 const vacant=stop=>!tables.find(b=>b.stop===stop)?.match?.seats.every(Boolean);
 function prepare(b){
   if(!b.match&&!Online.active){
     b.match={state:R.create(),seats:[null,null],rev:1,event:{kind:'start',side:-1,seq:1}};
     b.due=time+1.75;
     react(b)
   }
   return b.match
 }
 function update(b){
   react(b);
   if(game?.table===b)game.panel.refresh()
 }
 function change(b,kind,side){
   const m=b.match;
   m.event={kind,side,seq:++m.rev};
   b.due=time+(m.state.result?9.5:2.45+Math.random()*1.42);
   update(b)
 }
 function offline(b,op,from,to){
   const m=b.match,i=mySide(m),s=m.state;
   if(op==='take'&&i<0){
     m.seats[s.turn]={id:'solo',name:tr('你','You')};
     change(b,'take',s.turn)
   }else if(op==='leave'&&i>=0){
     m.seats[i]=null;change(b,'leave',i)
   }else if(op==='restart'&&i>=0){
     m.state=R.create();change(b,'restart',i)
   }else if(op==='move'&&i===s.turn&&R.play(s,from,to))change(b,'move',i)
 }
 function advance(b){
   const m=prepare(b);
   if(!m||Online.active||b.due>time)return;
   const s=m.state;
   if(s.result){
     if(m.seats.some(Boolean))return;
     m.state=R.create();change(b,'restart',-1)
   }else if(!m.seats[s.turn]){
     const side=s.turn,move=R.choose(s,{ms:game?.table===b?20:5,depth:4});
     if(move&&R.play(s,move.from,move.to))change(b,'move',side);
     else b.due=time+2
   }
 }
 // In a street room only a matching receipt can clear a pending action.
 // A nearby move can arrive between the tap and that receipt.
 function act(op,from,to){
   if(!game||game.wait||gate!=='xiangqi'||!eligible())return;
   const {table:b,panel}=game;
   if(!Online.active)return offline(b,op,from,to);
   const msg={t:'xiangqi.'+op,site:b.site.id,req:++req};
   if(op!=='join'&&op!=='take'){
     if(!b.match)return;
     msg.rev=b.match.rev
   }
   if(op==='move'){msg.from=from;msg.to=to}
   if(!Online.send(msg)){panel.notice(tr('没连上棋摊，请稍后再试','Connection busy. Try again.'));return}
   game.wait={op,req,at:performance.now()};panel.refresh()
 }
 function receive(msg){
   const b=tables.find(b=>b.site.id===msg.site);
   if(!b||!Online.active||Online.arena)return;
   connection=Online.me;
   const prev=b.match,reply=game?.table===b&&game.wait?.req===msg.req&&msg.req!=null;
   if(reply)game.wait=null;
   if(!msg.match){
     b.match=null;b.talk=null;
     if(game?.table===b)leave(false);
     return
   }
   if(!prev||msg.match.rev>=prev.rev)b.match=msg.match;
   if(!prev||prev.rev!==b.match.rev)update(b);
   if(touchUI&&!gate&&b.match.seats.every(Boolean)!==!!prev?.seats.every(Boolean)&&near()===b.stop)syncGuard();
   if(game?.table!==b)return;
   if(reply&&msg.reason){
     const reason={
       away:['走近棋桌再试','Move closer to the table.'],rate:['慢点，等棋子落稳','Slow down and try again.'],
       full:['两边都有人了，先看一盘','Both seats are taken. Watch for now.'],turn:['还没轮到你','Wait for your turn.'],
       stale:['棋局有变化，请重新选子','The board changed. Pick again.'],seat:['大爷接手了，点「我来下」再入座','A local took over. Tap Take a seat.'],
       illegal:['这步走不得','Illegal move.'],ended:['这盘下完了','Game over.'],pending:['请看当前的重开提议','Check the restart offer.']
     };
     game.panel.notice(tr(...(reason[msg.reason]||['没走成，请再试','Please try again.'])))
   }
   if(prev&&mySide(prev)>=0&&mySide(b.match)<0)
     game.panel.notice(tr('棋位已交给街坊，可再次入座','A local took over. You can rejoin.'))
   game.panel.refresh()
 }
 function open(stop,play=false){
   if(game||gate||paused||hudPause||near()!==stop)return false;
   const b=tables.find(b=>b.stop===stop);
   bootSound();prepare(b);
   const g=game={table:b,owner:guard,me:Online.me,wait:null};
   g.panel=chessPanel(g);g.panel.refresh();
   if(Online.active||play)act(play?'take':'join');
   return true
 }
 function drop(notify=true){
   const g=game;if(!g)return;
   const b=g.table;
   game=null;g.panel.dispose();
   if(g.me){
     if(notify&&g.me===Online.me&&Online.connected&&(mySide(b.match)>=0||g.wait?.op==='take'))
       Online.send({t:'xiangqi.leave',site:b.site.id,req:++req})
   }else if(b.match)offline(b,'leave')
 }
 function leave(notify=true){
   drop(notify);
   if(gate==='xiangqi'){closeSheet();cool=max(.18,cool)}
 }
 function exitOptions(){
   const g=game;
   return g&&{title:['离开棋摊？','Leave the board?'],valid:()=>game===g,leave:()=>leave(),
     detail:mySide(g.table.match)<0?['棋局会继续。','Play continues.']:['街坊会替你接着下。','A local will take over your side.'],
     stay:['留在棋摊','Stay'],quit:['离开','Leave'],pause:()=>g.panel.clear()}
 }
 if(typeof MiniExit!=='undefined')MiniExit.bind('xiangqi',exitOptions);
 function askExit(){if(!MiniExit.ask(exitOptions()))leave()}
 function reset(){
   drop();
   for(const b of tables){b.match=b.talk=null;b.due=b.quiet=0;b.lines=null}
   time=0;connection=null;centreX=undefined;nearby.length=0;soloSeed=Date.now();chessWorld.reset()
 }
 function reconcile(){
   if(game&&gate!=='xiangqi')drop();
   if(game&&(!eligible()||game.me!==Online.me||game.owner!==guard||
       blip(game.table.site,player)>4.8||abs(game.table.site.y-player.y)>1.8))leave();
   if(connection&&(connection!==Online.me||!Online.connected))reset()
 }
 function step(dt){
   if(!game){leave();return}
   if(!Online.active&&(document.hidden||MiniExit.active('xiangqi')))return;
   time+=dt;
   const g=game;
   if(g.wait&&performance.now()-g.wait.at>5000){
     g.wait=null;g.panel.notice(tr('棋局同步超时，请重试','No reply. Please retry.'));g.panel.refresh()
   }
   advance(g.table);g.panel.tick()
 }
 function tick(dt){
   if(!valid())return;
   time+=dt;
   if(!Online.active)for(const b of around())
     if(abs(b.site.x-player.x)<42&&abs(b.site.z-player.z)<42&&abs(b.site.y-player.y)<6)advance(b)
 }
 function draw(){
   if(!valid())return;
   for(const b of around()){
     const q=b.site;
     if(abs(q.x-player.x)>46||abs(q.z-player.z)>46||abs(q.y-player.y)>18)continue;
     const m=prepare(b);
     if(m)chessWorld.draw(q,m,time)
   }
 }
 function paint(){
   if(!valid()||gate||mutedUI)return;
   for(const b of around())if(b.match&&abs(b.site.x-player.x)<22&&abs(b.site.z-player.z)<22)
     chessWorld.paint(b.site,b.match,time,voice(b))
 }
 function peer(p){
   for(const b of around())if(b.match&&b.match.seats.some(s=>s?.id===p.id))
     return chessWorld.peer(b.site,b.match,p,time)
 }
 return {mount,stallSeed,near,vacant,open,receive,reset,reconcile,step,tick,draw,paint,peer,
   key:e=>game?.panel.key(e),pad:(tap,step)=>game?.panel.pad(tap,step),
   reserved:(x,z,r)=>chessWorld.reserved(x,z,r),
   blocked:(x,y,z,r,h)=>!Online.arena&&chessWorld.blocked(x,y,z,r,h)}
})();
