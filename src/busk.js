/* @include gameplay/busk/score.js */
// The bus is a public corner of the street. A performance is a private
// timing game. Only a nearby listener's actual strokes replace the duo.
const Busk=(()=>{
 const B=BuskScore,L=(cn,en)=>window.parkLanguage.en?en:cn;
 const night=()=>{const t=inGameTime();return t>=18||t<2};
 function siteOpen(){
   const lot=CDPlaces.frontages.get(B.wing)?.lots[0],p=B.site;
   return !!lot&&!lot.down&&!lot.ruptures?.some(v=>abs(p.x-v.x)<=v.r&&abs(p.y-v.y)<=v.r&&abs(p.z-v.z)<=v.r)
 }
 const coins=v=>v+L(' 蓉币',' Rongbi');
 const controls={drum:'AWSD',guitar:'QWERT'};
 let game=null,tipper=null,remote=null,ambient=null,activeBand=false;
 /* @include gameplay/busk/audio.js */
 /* @include gameplay/busk/board.js */
 function onStreet(){
   return player&&guard&&!guard.ended&&!guard.awaitStart&&!Online.arena&&!race&&!director&&!viewer&&
     !vehicle&&!player.swim&&!player.fly&&!player.stool&&!player.down&&!Subway.active()&&
     (Online.active?Online.connected&&Online.me?.hp:civilianStreet()&&Online.solo?.hp)&&
     abs(player.y-B.site.y)<2&&blip(player,B.site)<=2.65&&siteOpen()
 }
 function busy(s){return s&&['playing','starting','settling'].includes(s.phase)}
 function send(s,cmd,extra){
   return !!s.local||QuayNet.busk(cmd,{id:s.id,...extra})
 }
 function leave(s){
   if(game!==s)return;
   if(s.id&&s.phase==='playing')send(s,'leave');
   game=null;band.stop();
   if(gate==='busk'){
     closeSheet();cool=max(cool,.24);reflectDirty=true;viewCamera(.01)
   }
 }
 function reset(rejoining=false){
   if(game)leave(game);
   if(!rejoining)tipper=null;
   remote=ambient=null;activeBand=false;band.stop()
 }
 function requestExit(s){
   if(game!==s)return;
   if(!busy(s)||!MiniExit.ask(exitOptions()))leave(s)
 }
 const covered=()=>document.hidden||window.parkViewport?.blocked;
 function pauseSong(s){
   if(s.phase!=='playing'||s.pausedAt!=null)return;
   s.pausedAt=performance.now();send(s,'pause');band.stop()
 }
 function resumeSong(s){
   if(s.phase!=='playing'||s.pausedAt==null||covered()||MiniExit.active('busk'))return;
   s.start+=performance.now()-s.pausedAt;s.pausedAt=null;
   if(!send(s,'resume'))failure(s)
 }
 function visibility(){
   if(!game)return;
   if(covered())pauseSong(game);else resumeSong(game)
 }
 if(typeof addEventListener==='function'){
   addEventListener('park-viewport',visibility);
   addEventListener('visibilitychange',visibility);
   addEventListener('blur',()=>{if(game?.phase==='playing'&&!covered())requestExit(game)})
 }
 function exitOptions(){
   const s=game;
   if(!busy(s))return;
   return {title:['结束演奏？','End your set?'],detail:['演奏完一曲才能收到打赏。','Complete the song to collect tips.'],
     valid:()=>game===s&&busy(s),
     pause:()=>pauseSong(s),resume:()=>resumeSong(s),
     leave:()=>leave(s)}
 }
 if(typeof MiniExit!=='undefined')MiniExit.bind('busk',exitOptions);
 function donate(q){
   if(tipper||!onStreet()||gate||game)return;
   bootSound();
   const token=tipper={guard,q};
   function thanks(ok,reason){
     if(tipper!==token)return;
     tipper=null;
     if(token.guard!==guard)return;
     if(ok){
       token.q.tipped=sim;token.q.reply?.();
       toast(L('打赏乐队 · −','Tipped the band · −')+coins(B.tip));sfx('chime',.23,B.site)
     }else toast(reason||L('蓉币不足','Not enough Rongbi'))
   }
   if(Online.active)QuayNet.buy('tip',thanks);
   else thanks(Online.spendSolo(B.tip,L('音乐大篷车 · 打赏','Street stage · Tip')))
 }
 function open(q){
   if(!onStreet()||gate||game)return;
   bootSound();
   const s=game={guard,player,local:Online.solo,q,phase:'choose',inst:'drum',track:0,id:null,focus:0,
     score:null,crowd:night()?2:1,at:0,award:0,heard:0,bubble:'',reaction:-1e5};
   openSheet('busk',board.shell());
   board.bind(s);board.show(s);reflectDirty=true;viewCamera(.01)
 }
 function start(s){
   if(s!==game||gate!=='busk'||busy(s)||!onStreet())return;
   bootSound();
   s.score=B.create(s.inst,s.track);
   s.phase='starting';s.wait=performance.now();s.id=null;s.error='';
   if(s.local)begin(s,'solo');
   else{
     board.show(s);
     if(!QuayNet.busk('start',{inst:s.inst,track:s.track}))failure(s)
   }
 }
 function begin(s,id){
   band.stop();
   Object.assign(s,{id,phase:'playing',crowd:night()?2:1,at:0,heard:0,bubble:'',award:0,reaction:-1e5,
     pausedAt:null,bestCrowd:night()?2:1,feedback:null,reactAt:5});
   board.show(s);
   s.start=performance.now();
   if(MiniExit.active('busk')||covered())pauseSong(s)
 }
 function failure(s,message){
   if(!s||s!==game)return;
   if(s.phase==='playing'&&s.id)send(s,'leave');
   band.stop();s.id=null;s.phase='fault';
   s.error=message||L('没有收到街区回执，请稍后重试。','No confirmation. Try again in a moment.');
   board.show(s)
 }
 function react(s,at){
   const p=s.score;
   if(p.hits<s.reactAt)return;
   s.reactAt=p.hits+max(5,round(p.notes.length/7));
   const good=B.accuracy(p)>=66;
   s.crowd=clamp(s.crowd+(good?1:-1),1,6);s.bestCrowd=max(s.bestCrowd,s.crowd);
   const line=(s.heard++)%3;
   s.bubble=(good?[
     L('嚯，江风都踩到拍子咯！','Even the breeze is in time!'),
     L('巴适！我喊朋友过来。','So good! Let me call my friends.'),
     L('再来一段嘛！','Give us another verse!')
   ]:[
     s.inst==='drum'?L('我家英短嚼猫粮都比你有节奏！','My cat keeps better time chewing kibble!'):
       L('嘘——拍子跑到对岸去咯。','Boo! Your beat crossed the river.'),
     L('这个拍子有点烫手哈。','That beat is getting away.'),
     L('你俩商量好再来嘛！','Are you two playing the same song?')
   ])[line];
   s.reaction=at;s.cheer=good;band.reaction(good)
 }
 function feedback(s,label,at,lane){
   s.feedback={label,at,lane}
 }
 function play(s,lane){
   if(s!==game||s.phase!=='playing'||s.pausedAt!=null||gate!=='busk'||document.hidden)return;
   const at=max(s.at,round(performance.now()-s.start));
   const label=B.strike(s.score,lane,at);
   if(!label)return;
   s.at=at;feedback(s,label,at,lane);
   band.hit(s.inst,s.track,lane,1);
   if(!send(s,'hit',{lane,at}))return failure(s);
   react(s,at)
 }
 function complete(s,award){
   s.phase='result';s.award=award;s.id=null;
   board.show(s);
   if(award>0){s.q.tipped=sim;band.reaction(true)}
 }
 function settle(s){
   band.stop();B.finish(s.score);s.phase='settling';s.wait=performance.now();
   if(!s.local){
     board.show(s);
     if(!send(s,'finish'))failure(s);
     return
   }
   const award=s.score.coins;
   if(award&&!Online.spendSolo(-award,L('音乐大篷车 · 演出','Street stage · Set')))
     return failure(s,L('钱包已满','Your wallet is full.'));
   complete(s,award)
 }
 function receive(m){
   if(!Online.active||Online.arena||!m)return;
   const s=game;
   if(m.cmd==='playing'||m.cmd==='hit'){
     if(!player||blip(player,B.site)>38||!siteOpen())return;
     // Monitor one soloist at a time. Guests arriving mid-song can start
     // listening on the first live stroke, without replaying past notes.
     if(m.inst!=='drum'&&m.inst!=='guitar'||!Number.isInteger(m.track)||!B.tracks[m.track])return;
     const now=performance.now();
     if(remote&&remote.id!==m.id&&remote.until>now)return;
     if(!remote||remote.id!==m.id){
       remote={id:m.id,from:m.from,inst:m.inst};
       if(!s)band.stop()
     }
     remote.until=now+(m.cmd==='playing'?5400:2700);
     if(m.cmd==='hit'&&!s&&activeBand&&!paused&&!hudPause&&!document.hidden)
       band.hit(m.inst,m.track,m.lane,volume())
     return
   }
   if(m.cmd==='stop'){
     if(remote?.id===m.id){remote=null;if(!s)band.stop()}
     return
   }
   if(m.cmd==='start'){
     if(s&&!s.local&&s.phase==='starting'&&s.inst===m.inst&&s.track===m.track){
       begin(s,m.id)
     }else if(m.id&&s?.id!==m.id)QuayNet.busk('leave',{id:m.id});
     return
   }
   if(!s||s.local||!busy(s)||m.id&&s.id&&m.id!==s.id)return;
   if(m.cmd==='error')failure(s,m.error);
   else if(m.cmd==='finish'&&s.phase==='settling'&&m.id===s.id){
     // Late strokes may have missed the room's timing window. Display the
     // same breakdown that decided the payout, including missed notes.
     if(m.counts?.length===5)Object.assign(s.score,{counts:m.counts,peak:m.peak,extra:m.extra});
     s.score.rate=m.rate;complete(s,m.coins)
   }
 }
 function volume(){return .88*clamp(1-blip(player,B.site)/32)**1.7}
 function tick(){
   const s=game;
   if(s&&(s.guard!==guard||s.player!==player||s.local!==Online.solo||gate!=='busk'||!onStreet()||
      s.q.drummer.streetDown||s.q.guitarist.streetDown))return leave(s);
   if(!player||(player.x-B.site.x)**2+(player.z-B.site.z)**2>36**2||!guard||guard.ended||
      Online.arena||viewer||director||race||Subway.active()||!siteOpen()){
     if(activeBand||remote)reset();
     return
   }
   const now=performance.now();
   if(remote&&(remote.until<now||!Online.connected)){remote=null;if(!s)band.stop()}
   activeBand=true;
   if(s){
     if(s.phase==='playing'){
       if(s.pausedAt!=null)return;
       if(covered()){pauseSong(s);return}
       s.at=max(s.at,round(now-s.start));
       if(B.advance(s.score,s.at))feedback(s,'Miss',s.at,-1);
       react(s,s.at);
       if(s.at>=s.score.duration)return settle(s);
       band.run(s,s.inst,s.track,s.at,.94)
     }else if(s.phase==='starting'||s.phase==='settling'){
       if(now-s.wait>9000)failure(s)
     }
     return
   }
   if(remote||paused||hudPause||document.hidden)return;
   if(!ambient||now-ambient.start>ambient.duration+3900){
     const track=ambient?(ambient.track+1)%3:0;
     ambient={start:now-1990,track,duration:B.create('drum',track).duration}
   }
   band.run(ambient,null,ambient.track,now-ambient.start,volume()*(night()?.69:.46))
 }
 function draw(){if(game&&gate==='busk'&&game.phase==='playing'&&game.pausedAt==null)board.paint(game)}
 function key(e){
   if(!game||gate!=='busk')return false;
   if(e.isComposing||e.ctrlKey||e.altKey||e.metaKey)return true;
   if(e.code==='Tab'&&!busy(game))return true;
   e.preventDefault();
   if(e.repeat||MiniExit.active('busk'))return true;
   if(e.code==='Escape')requestExit(game);
   else if(game.phase==='playing'){
     const lane=e.code.startsWith('Key')?controls[game.inst].indexOf(e.code.slice(3)):-1;
     if(lane>=0)play(game,lane)
   }else if(!busy(game))board.navigate(game,e.code);
   return true
 }
 function pad(held,tap){
   if(!game||gate!=='busk')return false;
   if(MiniExit.active('busk'))return true;
   if(tap(1)||tap(9))requestExit(game);
   else if(game.phase==='playing'){
     const keys=game.inst==='drum'?[14,12,13,15]:[4,2,3,0,5];
     keys.forEach((k,lane)=>{if(tap(k))play(game,lane)})
   }else if(!busy(game)){
     for(const [k,code] of [[14,'ArrowLeft'],[15,'ArrowRight'],[12,'ArrowUp'],[13,'ArrowDown'],[0,'Enter']])
       if(tap(k)){board.navigate(game,code);break}
   }
   return true
 }
 function eye(){
   if(!game)return false;
   const q=game.q,c=cos(q.a),s=sin(q.a);
   const wide=W/H>1.1,dx=game.inst==='drum'?-1.14:.88;
   // The nearest listener at the left speaker reacts to the drummer.
   // Leave space for both faces without moving the audience into the kit.
   const duo=wide&&game.inst==='drum'&&W/H>=1.52;
   const x=dx+(duo?.79:wide?1.27:0),z=duo?3.9:2.68;
   camera.position.set(q.x+x*c+s*z,q.y+1.63,q.z+z*c-s*x);
   // Centre the soloist in the uncovered part of the view. The fretboard
   // switches to the lower section of the screen on a portrait phone.
   const offset=clamp(1.62*min(.55*W,686)/H-1.22,-.6,.96);
   const aim=x+(wide?offset:0),ty=wide?.98:.11;
   camera.lookAt(q.x+aim*c-s*.59,q.y+ty,q.z-.59*c-s*aim);
   camera.fov=wide?54:69;
   camera.updateProjectionMatrix();camera.updateMatrixWorld();viewChanged=false;return true
 }
 return {open,donate,receive,reset,tick,draw,key,pad,eye,night,siteOpen,
   pending:()=>!!tipper,
   scene:()=>game,
   pulse:band.energy}
})();
