function panel(s){
 const txt=pair=>say(...pair);
 const wave='<svg viewBox="0 0 32 26" aria-hidden="true"><path d="M2 14q4-4 8-1t7 0t7 0t6 0M2 21q4-4 8-1t7 0t7 0t6 0M9 7l2-5h10l2 5M9 3h14"/></svg>';
 const c=s.rules.c;
 const btn=(id,caption,key='')=>'<button type="button" id="qd'+id+'">'+(key?'<kbd>'+key+'</kbd>':'')+'<span>'+caption+'</span></button>';
 const row=(label,id)=>'<div><span>'+label+'</span><b id="qd'+id+'"></b></div>';
 const icons={
   stool:'<path fill="#a82432" d="m23 22 47 4 6 30-13 2-4-22-20 2-4 23-17-3z"/><path fill="#f64b36" d="m23 21 35 5 6 33-11 3-4-21-15-2-5 20-11-2z"/><path fill="#ff8350" d="m22 21 22-7 32 4-18 10z"/><path fill="#9b2534" d="m42 21 5-2 10 1-5 2z"/>',
   basin:'<path fill="#2cc6b8" d="M9 29h78l-8 21c-7 12-55 12-62 0z"/><ellipse fill="#fffbda" cx="48" cy="29" rx="40" ry="14"/><ellipse fill="#208898" cx="48" cy="29" rx="33" ry="10"/><path fill="#70ead4" d="M20 35q24-15 56 0-24 9-56 0"/>',
   crate:'<path fill="#91aeb6" d="M13 24l31-10 39 7v29L52 63l-39-8z"/><path fill="#f3ecd2" d="M13 24l39 7v32l-39-8z"/><path fill="#bfcfca" d="M10 21l34-11 42 8v8L52 39l-42-8z"/><path fill="#fff9df" d="M10 21l34-11 42 8-34 13z"/><path fill="#1b75b5" d="M16 22l34-11 6 1-34 11v34l-6-1zM40 29l34-13 6 1-34 13v32l-6-1z"/><path fill="#315f7b" d="M61 40l14-6v5l-14 6z"/>',
   duck:'<ellipse fill="#df7b1f" cx="48" cy="46" rx="36" ry="16"/><path fill="#ffca35" d="M15 42q-5-5-6-14 12 1 18 7a36 15 0 1 1-12 7z"/><ellipse fill="#bd6117" cx="48" cy="39" rx="19" ry="7"/><path fill="#ed911c" d="M24 42q24 6 30 9-17 10-30-9z"/><path fill="#ffdc41" d="M55 43l1-19h22l4 22q-11 12-27-3z"/><circle fill="#ffdc41" cx="65" cy="23" r="16"/><circle fill="#173647" cx="66" cy="19" r="3.6"/><path fill="#ff7623" d="M73 25h17q4 8-12 8-8-1-5-8z"/><path fill="#fff58b" d="M54 18q3-9 13-8-7 2-8 8z"/>',
   door:'<path fill="#713a28" d="m7 46 47-37 36 13v7L44 65 7 52z"/><path fill="#e99d4e" d="m7 46 47-37 36 13-47 37z"/><path stroke="#964821" stroke-width="3" fill="#b96134" d="m45 26 11-11 23 8-13 11zM18 44 38 30l23 8-19 15z"/><circle cx="60" cy="42" r="4" fill="#ffdc67"/>',
   mahjong:'<path fill="#84422d" d="M5 23l36-14 49 11v29L54 64 5 53z"/><path fill="#b76532" d="M5 23l49 11v30L5 53z"/><path fill="#efab52" d="M5 23L41 9l49 11-36 16z"/><path fill="#04a87c" d="M13 23l29-11 40 9-29 12z"/><path fill="#fff2d6" d="M14 21l39 9v12l-39-8zM56 30l25-11v13L56 43zM29 15l14-5 12 3-13 5z"/><path stroke="#178964" stroke-width="2" d="M21 23v12m8-10v12m8-10v12m8-10v11m17-13v13m6-15v13m7-16v13"/><path fill="#e73e32" d="M31 29l4 1v4l-4-1zm16 4 4 1v4l-4-1z"/><path fill="#d29744" d="M7 46l46 10 36-15v3L53 60 7 49z"/>'
 };
 const cards=R.menu.map(n=>{
   const ride=R.floats[n];
   const art='<svg viewBox="0 0 96 72" aria-hidden="true"><ellipse cx="48" cy="57" rx="42" ry="7" fill="#032941" opacity=".4"/>'+icons[ride.id]+'</svg>';
   return '<button type="button" aria-pressed="false" id="qdRide'+n+'">'+art+'<b>'+txt(ride.label)+'</b></button>'
 }).join('');
 openSheet('quayDrift','<section id="qdStage" translate="no" aria-label="'+say('锦江板凳漂流赛','Jinjiang stool race')+'">'+
   '<header><div id="qdSite">'+wave+'<div><strong>'+say('板凳漂流赛','Stool race')+'</strong><small>'+txt(c.name)+'</small></div></div>'+
   '<div id="qdTime"><b id="qdRank"></b><div><strong id="qdClock"></strong><small id="qdMetres"></small></div></div>'+
   btn('Exit',say('退出','Leave'),'Esc')+'</header>'+
   '<div id="qdProgress"><i></i>'+'<b></b>'.repeat(s.folk.length+1)+'</div>'+
   '<div id="qdNames" hidden><span id="qdSelf"></span>'+s.folk.map((_,i)=>'<span id="qdRival'+i+'"></span>').join('')+
     '<div id="qdTalk" hidden></div></div>'+
   '<section id="qdPanel"><div id="qdPick">'+
     '<strong id="qdLabel"></strong><div id="qdCards">'+cards+'</div>'+
     '<div id="qdSwitch">'+btn('Prev','‹','A')+'<div><b id="qdName"></b><span id="qdTool"></span></div>'+btn('Next','›','D')+'</div>'+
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
 const badges=[$d('Self'),...s.folk.map((_,i)=>$d('Rival'+i))];
 badges[0].textContent=Online.me?.name||say('你','You');
 s.folk.forEach((person,i)=>badges[i+1].textContent=person.name);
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
 // The street prompt opens this panel on pointerdown. Its release can
 // synthesize a click on Start. Keyboard and accessibility clicks have detail 0.
 let pressed=null;
 stage.addEventListener('pointerdown',e=>{pressed=e.button===0?e.target.closest('button'):null},true);
 stage.addEventListener('pointercancel',()=>{pressed=null},true);
 const take=fn=>e=>{
   const direct=!e.detail||pressed===e.currentTarget;
   pressed=null;
   if(direct&&active()&&game===s&&!MiniExit.active()){Online.userInput();fn()}
 };
 R.menu.forEach((id,i)=>$d('Ride'+id).onclick=take(()=>choose(i-R.menu.indexOf(s.rules.index))));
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
   set('Help',k==='pad'?say('按住 RT 加速，左摇杆反向压平。','Hold RT. Counter tilt with the left stick.'):
     k==='touch'?say('按住加速，往倾斜的反方向压。','Hold Paddle and lean against the tilt.'):
     say('按住 W 加速，左倾按 D，右倾按 A。','Hold W. Use A/D to counter the tilt.'))
 }
 function summary(q){
   const done=q.phase==='finish';
   set('Place',done?say('完赛 · 第 '+q.result+' 名',['First place','Second place','Third place','Fourth place','Fifth place'][q.result-1]):say('时间到了','Time up'));
   set('End',done?q.t.toFixed(2)+' s':floor(q.d)+' / '+round(c.length)+' m');
   set('Surfs',String(q.surfs));set('Falls',String(q.falls));
   set('Quip',!done?say('下回记得划水哈。','Remember to paddle next time.'):
    q.result===1?say('你这板凳装马达了嗦？','Is there a motor under that thing?'):
    q.falls?say('水温合适不？再漂一趟嘛。','Water nice? Fancy another go?'):
    say('下次稳稳过浪，借水冲刺。','Balance through a wake for a speed boost.'))
 }
 // The same rider anchor follows the head through a spill and recovery.
 function labels(q){
   const talk=$d('Talk'),size=clamp(min(W/58,H/30),12,22);
   const riders=[q,...q.rivals],anchors=[];
   for(let i=0;i<badges.length;i++){
     const tag=badges[i],r=riders[i],p=r.tag?.clone().project(camera);
     if(!p||abs(p.x)>.947||p.y<-.71||p.y>.69||abs(p.z)>1){
       tag.hidden=true;continue
     }
     const x=(1+p.x)*.5*W;
     let y=(1-p.y)*.5*H;
     for(const a of anchors)if(a&&abs(a.x-x)<4.2*size&&abs(a.y-y)<size*1.34)y=a.y-size*1.34;
     anchors[i]={x,y};
     tag.hidden=false;
     tag.style.transform='translate('+round(x)+'px,'+round(y)+'px) translate(-50%,-100%)'
   }
   const message=R.remark(q);
   if(!message||!anchors[1+message[0]]){talk.hidden=true;return}
   const [speaker,line]=message,anchor=anchors[1+speaker];
   const {x,y}=anchor;
   // Keep the tail near its speaker even when a narrow viewport shifts the box.
   const words=txt(line);
   if(talk.hidden||talk.textContent!==words||talk.w!==W||talk.h!==H){
     write(talk,words);talk.hidden=false;talk.w=W;talk.h=H;
     talk.half=talk.offsetWidth*.5;talk.high=talk.offsetHeight
   }
   // Short cries ride beside the name as it drops, without jumping
   // up to a different boat. Longer lines stay above both lanes.
   const inset=talk.half+8,side=q.rivals[speaker].spill&&x+2*inset+2*size<W;
   talk.dataset.side=side?'right':'above';
   if(side){
     talk.style.transform='translate('+round(x+size*2.06)+'px,'+round(y-size*.74)+'px) translateY(-50%)'
   }else{
     const at=clamp(x,inset,W-inset);
     const bottom=max(talk.high+6,min(y-1.96*size,H*.305));
     talk.style.transform='translate('+round(at)+'px,'+round(bottom)+'px) translate(-50%,-100%)';
     talk.style.setProperty('--tail',round(clamp(x-at,12-talk.half,talk.half-12))+'px')
   }
   talk.dataset.speaker=String(speaker)
 }
 function paint(){
   const q=s.rules,show=!racing(q),pick=q.phase==='ready',raft=R.floats[q.index];
   updateInput();
   if(prev!==q.phase){
     prev=stage.dataset.phase=q.phase;box.hidden=!show;
     $d('Pick').hidden=!pick;$d('Result').hidden=pick;
     $d('Time').hidden=progress.hidden=footer.hidden=show;
     $d('Names').hidden=show&&!pick;
     write($d('Go').lastElementChild,pick?say('出发','Start'):say('再来一局','Race again'));
     if(show&&!pick)summary(q)
   }
   if(show){
     if(pick)labels(q);
     $d('Toast').hidden=true;
     if(pick&&lastChoice!==q.index){
       lastChoice=q.index;
       set('Label',say('选漂具','Choose a ride')+'  ·  '+round(c.length)+' m');
       R.floats.forEach((_,i)=>$d('Ride'+i).setAttribute('aria-pressed',String(i===q.index)));
       set('Name',txt(raft.name));set('Tool',txt(raft.paddle)+(raft.id==='door'?'':say('作桨',' paddle')));
       $d('Speed').style.setProperty('--rating',round(45+23*(raft.speed-7.5))+'%');
       $d('Stability').style.setProperty('--rating',round(99-142*(raft.risk-.69))+'%')
     }
     return
   }
   labels(q);
   set('Rank',R.placeInRace(q)+' / '+(q.rivals.length+1));
   set('Clock',q.t.toFixed(1)+' / '+c.limit+' s');
   set('Metres',round(q.d)+' / '+round(c.length)+' m');
   const pc=(v)=>clamp(v/c.length)*100+'%';
   fill.style.width=pc(q.d);
   for(let i=0;i<q.rivals.length;i++)runners[i].style.left=pc(q.rivals[i].d);
   runners[q.rivals.length].style.left=pc(q.d);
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
