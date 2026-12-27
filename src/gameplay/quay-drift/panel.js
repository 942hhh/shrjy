function panel(s){
 const txt=pair=>say(...pair);
 const wave='<svg viewBox="0 0 32 26" aria-hidden="true"><path d="M2 14q4-4 8-1t7 0t7 0t6 0M2 21q4-4 8-1t7 0t7 0t6 0M9 7l2-5h10l2 5M9 3h14"/></svg>';
 const c=s.rules.c;
 const btn=(id,caption,key='')=>'<button type="button" id="qd'+id+'">'+(key?'<kbd>'+key+'</kbd>':'')+'<span>'+caption+'</span></button>';
 const row=(label,id)=>'<div><span>'+label+'</span><b id="qd'+id+'"></b></div>';
 openSheet('quayDrift','<section id="qdStage" translate="no" aria-label="'+say('锦江板凳漂流赛','Jinjiang stool race')+'">'+
   '<header><div id="qdSite">'+wave+'<div><strong>'+say('板凳漂流赛','Stool race')+'</strong><small>'+txt(c.name)+'</small></div></div>'+
   '<div id="qdTime"><b id="qdRank"></b><div><strong id="qdClock"></strong><small id="qdMetres"></small></div></div>'+
   btn('Exit',say('退出','Leave'),'Esc')+'</header>'+
   '<div id="qdProgress"><i></i><b></b><b></b><b></b></div>'+
   '<section id="qdPanel"><div id="qdPick">'+
     '<small id="qdLabel"></small><strong id="qdName"></strong>'+
     '<div id="qdSwitch">'+btn('Prev','‹','A')+'<span id="qdTool"></span>'+btn('Next','›','D')+'</div>'+
     '<div id="qdTraits">'+row(say('速度','Speed'),'Speed')+row(say('稳定','Balance'),'Stability')+'</div>'+
     '<p id="qdHelp"></p></div>'+
     '<div id="qdResult"><small id="qdPlace"></small><strong id="qdEnd"></strong>'+
     '<div id="qdDetail">'+row(say('过浪冲刺','Surf boosts'),'Surfs')+row(say('翻凳','Spills'),'Falls')+'</div>'+
     '<p id="qdQuip"></p>'+btn('Swap',say('换漂具','Change ride'),'← →')+'</div>'+
     btn('Go',say('出发','Start'),'Space')+'</section>'+
   '<aside id="qdToast" aria-live="polite"></aside>'+
   '<footer><div id="qdSides">'+btn('Left',say('左压','Lean left'),'A')+btn('Right',say('右压','Lean right'),'D')+'</div>'+
   '<div id="qdMeter"><div><strong id="qdHint"></strong><b id="qdVelocity"></b></div>'+
   '<div id="qdBalance"><i></i><b></b></div></div>'+btn('Gas',say('加速','Paddle'),'W')+'</footer></section>');
 const $d=name=>$('qd'+name);
 const stage=$d('Stage'),box=$d('Panel'),footer=stage.querySelector('footer'),progress=$d('Progress');
 const fill=progress.querySelector('i'),runners=progress.querySelectorAll('b'),marker=$d('Balance').querySelector('b');
 let prev='',lastChoice='',lastPad='';
 const write=(n,v)=>{if(n.textContent!==v)n.textContent=v};
 const set=(name,v)=>write($d(name),v);
 const hint=(name,key)=>{
   const k=$d(name).firstElementChild;
   if(k.tagName!=='KBD')return;
   k.hidden=!key;if(key)write(k,key)
 };
 const take=fn=>()=>{if(active()&&game===s&&!MiniExit.active()){Online.userInput();fn()}};
 $d('Prev').onclick=take(()=>choose(-1));$d('Next').onclick=take(()=>choose(1));
 $d('Exit').onclick=take(exit);$d('Go').onclick=take(go);
 $d('Swap').onclick=take(()=>choose(0));
 stage.oncontextmenu=e=>e.preventDefault();
 for(const id of ['Left','Right','Gas']){
   const button=$d(id);
   button.onpointerdown=e=>{
     if(e.button!==0||!active()||game!==s||!racing(s.rules)||MiniExit.active())return;
     e.preventDefault();e.stopPropagation();Online.userInput();
     if(e.isTrusted)button.setPointerCapture?.(e.pointerId);
     // A single mouse pointer can latch throttle and still press the two
     // balance buttons. Touch always requires contact, even on the pedal.
     if(e.pointerType==='mouse'&&id==='Gas')s.locked=!s.locked;
     else s.fingers.set(e.pointerId,id.toLowerCase())
   };
   button.onpointerup=button.onpointercancel=button.onlostpointercapture=e=>s.fingers.delete(e.pointerId)
 }
 function updateInput(){
   const k=padActive?'pad':touchUI?'touch':'keys';if(k===lastPad)return;
   lastPad=k;
   const axis=k==='pad'?['←','→']:k==='touch'?['','']:['A','D'];
   hint('Prev',axis[0]);hint('Next',axis[1]);hint('Swap',k==='touch'?'':'← →');
   hint('Left',axis[0]);hint('Right',axis[1]);hint('Gas',k==='touch'?'':k==='pad'?'RT':'W');
   hint('Go',k==='touch'?'':k==='pad'?'A':say('空格','Space'));hint('Exit',k==='touch'?'':k==='pad'?'B':'Esc');
   set('Help',k==='pad'?say('按住 RT 加速，左摇杆反向压平。','Hold RT to paddle. Counter the tilt with the left stick.'):
     k==='touch'?say('按住加速，往倾斜的反方向压。','Hold Paddle and lean against the tilt.'):
     say('按住 W 加速，左倾按 D，右倾按 A。','Hold W to paddle. Lean against the tilt with A or D.'))
 }
 function summary(q){
   const done=q.phase==='finish';
   set('Place',done?say('完赛 · 第 '+q.result+' 名',['First place','Second place','Third place'][q.result-1]):say('时间到了','Time up'));
   set('End',done?q.t.toFixed(2)+' s':floor(q.d)+' / '+round(c.length)+' m');
   set('Surfs',String(q.surfs));set('Falls',String(q.falls));
   set('Quip',!done?say('下回记得划水哈。','Remember to paddle next time.'):
    q.result===1?say('你这板凳装马达了嗦？','Is there a motor under that thing?'):
    q.falls?say('水温合适不？再漂一趟嘛。','Water nice? Fancy another go?'):
    say('下次稳稳过浪，借水冲刺。','Balance through a wake for a speed boost.'))
 }
 function paint(){
   const q=s.rules,show=!racing(q),pick=q.phase==='ready',raft=R.floats[q.index];
   updateInput();
   if(prev!==q.phase){
     prev=stage.dataset.phase=q.phase;box.hidden=!show;
     $d('Pick').hidden=!pick;$d('Result').hidden=pick;
     $d('Time').hidden=progress.hidden=footer.hidden=show;
     write($d('Go').lastElementChild,pick?say('出发','Start'):say('再来一局','Race again'));
     if(show&&!pick)summary(q)
   }
   if(show){
     $d('Toast').hidden=true;
     if(pick&&lastChoice!==q.index){
       lastChoice=q.index;
       set('Label',say('选漂具','Choose a ride')+'   '+(q.index+1)+' / '+R.floats.length+'   ·   '+round(c.length)+' m');
       set('Name',txt(raft.name));set('Tool',txt(raft.paddle)+(raft.id==='door'?'':say('作桨',' paddle')));
       $d('Speed').style.setProperty('--rating',round(45+23*(raft.speed-7.5))+'%');
       $d('Stability').style.setProperty('--rating',round(99-142*(raft.risk-.69))+'%')
     }
     return
   }
   set('Rank',R.placeInRace(q)+' / 3');
   set('Clock',q.t.toFixed(1)+' / '+c.limit+' s');
   set('Metres',round(q.d)+' / '+round(c.length)+' m');
   const pc=(v)=>clamp(v/c.length)*100+'%';
   fill.style.width=pc(q.d);
   for(let i=0;i<2;i++)runners[i].style.left=pc(q.rivals[i].d);
   runners[2].style.left=pc(q.d);
   set('Velocity',(q.speed*3.6).toFixed(0)+' km/h');
   const cue=R.cue(q),alert=abs(q.roll)>.79;
   $d('Left').classList.toggle('needed',cue<0);$d('Right').classList.toggle('needed',cue>0);
   $d('Left').classList.toggle('held',s.lean<0);$d('Right').classList.toggle('held',s.lean>0);
   $d('Gas').classList.toggle('held',!!s.gas);
   $d('Gas').classList.toggle('needed',!s.gas&&!q.spill&&q.speed<2);
   write($d('Gas').lastElementChild,s.locked?say('松开','Release'):say('加速','Paddle'));
   marker.style.left=(50+43*q.roll)+'%';
   $d('Meter').classList.toggle('danger',alert);
   const help=cue>0?say('右压 →','Lean right →'):cue<0?say('← 左压','← Lean left'):
     q.spill?say('扶凳子…','Recovering…'):q.phase==='count'||q.speed<2?say('按住加速','Hold to paddle'):
     q.crest?say('稳住过浪','Ride the wake'):say('保持平衡','Keep level');
   set('Hint',help);
   const toast=$d('Toast'),next=c.waves[q.i],upcoming=next&&next[0]-q.d<9;
   const text=q.phase==='count'?String(R.count(q)):
    q.left>0?q.cheer==='go'?say('开漂！','Go!'):q.cheer==='surf'?say('借浪冲刺','Surf boost')+(q.streak>1?' × '+q.streak:''):
     q.cheer==='swim'?say('翻了！','Splash!'):say('接着划','Back in!'):
    alert?say('松开加速','Ease off'):upcoming?say('前方有浪','Wake ahead'):'';
   toast.hidden=!text;write(toast,text)
 }
 return {paint}
}
