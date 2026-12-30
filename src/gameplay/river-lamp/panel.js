const stalls=[
 ['老茶铺','Tea stall','茶碗还热着，老板说散场了再收。','The tea is still warm. The cups can wait.'],
 ['单车棚','Cycle shed','二八车后座上，胶片箱系着红绳。','A film tin is tied to a bike with red string.'],
 ['邮筒','Postbox','一张没寄出的电影票，折成了纸鹤。','An unsent cinema ticket, folded into a crane.'],
 ['竹椅摊','Bamboo chairs','嬢嬢留了张竹椅，谁来也不给坐。','Auntie has saved a chair. Nobody gets to sit there.'],
 ['露天银幕','Open-air screen','片尾还差一格，放映员一直没歇过。','One frame is missing. The projectionist is still at work.']
];
const clockText=time=>floor(time/60)+':'+String(time%60).padStart(2,'0');
function panel(s){
 const no=L('回到江边','Back to the river');
 const mark='<svg viewBox="0 0 440 210" aria-hidden="true" focusable="false">'+
   '<path fill="#2a5961" d="M0 188v-39l33-24 33 4 30-47 47 26 69-23 44 24 56-38 45 44 56-9 27 31v51z"/>'+
   '<circle cx="306" cy="66" r="52" fill="#f5c278"/><circle cx="323" cy="50" r="7" fill="#ffda8f"/>'+
   '<path fill="#143d47" d="M0 130h27v-22h27V90l32-11 32 11v43h22v-18h29v19l40-28 29 23 26-20 51 24 38-31 34-5v26h31v13h22v61H0z"/>'+
   '<path fill="#36767a" d="M0 169h440v41H0z"/>'+
   '<path stroke="#efbf76" stroke-width="4" stroke-linecap="round" d="M98 184h31m36 10h14m10-13h41m63 3h41m-61 9h27m6 8h13M63 122h6m10-15h6m12 15h5m280 10h8"/>'+
   '<path fill="#0e2734" d="M37 149v23h31c10-24 48-24 58 0h17c11-37 76-37 89 0h17c12-24 49-24 60 0h38v-23l-150-16z"/>'+
   '<path stroke="#ffd289" stroke-width="4" fill="none" d="m39 149 150-16 157 16M142 132v-19m89 19v-19"/>'+
   '<path fill="#f5bf66" d="M120 114q29 1 66-23 34 22 66 23z"/>'+
   '<path fill="#fcf4cf" d="m144 53 24 4-9-21 20 19 20-7-14 18-19 3zM88 26l11 3-2-9 8 7 10-2-8 9-7 1z"/>'+
   '<path fill="#ffdf89" d="m165 69 14-14 6 11z"/></svg>';
 const ctl=(id,label)=>'<button type="button" id="rl'+id+'">'+label+'</button>';
 openSheet('riverLamp','<section id="rlStage" translate="no" aria-label="'+title()+'">'+
   '<section id="rlScreen" hidden><div id="rlSky"></div>'+
     '<header><div id="rlTitle"><b id="rlAct"></b><b id="rlTime"></b></div>'+
       '<b id="rlGoal"></b>'+ctl('Exit',L('退出','Leave'))+'</header>'+
     '<canvas id="rlRoute" width="160" height="270" aria-hidden="true"></canvas>'+
     '<div id="rlProcess"><div id="rlMeter"></div><b id="rlGauge"></b><span id="rlParty"></span></div>'+
     '<div id="rlCast" hidden>'+'<span hidden></span>'.repeat(4)+'</div>'+
     '<div id="rlBeacon" hidden></div><div id="rlHint" role="status"></div>'+
     '<div id="rlBack" hidden></div><div id="rlIntro" hidden></div>'+
     '<div id="rlStick" hidden><i></i></div>'+
     '<div id="rlActions">'+ctl('Flip','')+ctl('Slow','')+ctl('Use','')+'</div>'+
     '<div id="rlMovement"></div></section>'+
   '<div id="rlVeil"><section id="rlBill" role="dialog" aria-labelledby="rlCaption" aria-describedby="rlCaution">'+
     '<div id="rlPrint"><div id="rlArt"></div><span></span></div>'+
     '<div id="rlInfo"><div id="rlKicker"></div><h2 id="rlCaption"></h2>'+
       '<p id="rlStory"></p><p id="rlCaution"></p><div id="rlChoices"></div><div id="rlGuide"></div>'+
     '</div></section></div></section>');
 const el=name=>$('rl'+name),put=(e,v)=>{if(e.textContent!==v)e.textContent=v};
 const stage=el('Stage'),choices=el('Choices'),screen=el('Screen'),veil=el('Veil'),art=el('Print').lastElementChild;
 const route=el('Route').getContext('2d'),cast=[...el('Cast').children],dot=el('Stick').firstElementChild;
 const en=window.parkLanguage.en;
 const device=()=>padActive?'pad':touchUI?'touch':'keys';
 const hot=(key,pad)=>padActive?pad:touchUI?'':key;
 const set=(name,v)=>put(el(name),v);
 const show=(name,yes)=>el(name).hidden=!yes;
 const b=(name,text,key,pad)=>{
   const tag=hot(key,pad);set(name,(tag?tag+'  ':'')+text)
 };
 const bill=el('Bill'),caution=el('Caution');
 let kind,layout,focus=0,items=[],pressFrom=null,drawAt=-1;
 let paint=0,shownAt=null,recheck=0,scroll=0,earlyTurn=false;
 function cover(){
   pressFrom=null;earlyTurn=false;
   if(paint)cancelAnimationFrame(paint);
   paint=0;shownAt=null;recheck=0;
   if(layout!=='bill')return;
   for(const [i,item] of items.entries())if(item[2])choices.children[i].disabled=true;
   if(items[focus]?.[2])focus=0
 }
 function readable(){
   if(game!==s||!active()||s.page!=='bill'||document.hidden||s.blur||window.parkViewport?.blocked||
      MiniExit.active()||!caution.isConnected||!caution.textContent||
      caution.checkVisibility?.({checkOpacity:true,checkVisibilityCSS:true})===false)return false;
   const r=caution.getBoundingClientRect(),box=bill.getBoundingClientRect();
   if(!r.width||!r.height||!box.width||!box.height)return false;
   const top=max(r.top,box.top),height=min(r.bottom,box.bottom)-top;
   if(height<min(r.height,box.height)*.9){
     // On a short or zoomed screen the buttons can be below the notice.
     // Once read, scrolling inside the same visible card is legitimate.
     if(shownAt!=null&&bill.scrollTop!==scroll)
       return bill.contains(document.elementFromPoint(box.left+box.width/2,box.top+box.height/2));
     caution.scrollIntoView({block:'center',inline:'nearest'});return false
   }
   const hit=(x,y)=>document.elementFromPoint(r.left+r.width*x,top+height*y)===caution;
   return hit(.5,.5)&&hit(.15,.22)&&hit(.85,.78)
 }
 function ready(e){
   // Older WebViews give input times in Unix milliseconds.
   const t=e?.timeStamp;
   const at=t>1e12?t-(performance.timeOrigin||Date.now()-performance.now()):t;
   if(shownAt==null||at<shownAt)return false;
   if(readable())return true;
   cover();return false
 }
 // Updating the DOM is synchronous. Wait for a visible paint between two
 // animation callbacks, never for a simulation tick or a background timer.
 function expose(){
   if(layout!=='bill'||shownAt!=null||paint||s.clock<recheck)return;
   const check=second=>{
     paint=0;
     if(!readable()){recheck=s.clock+.2;return}
     if(!second){paint=requestAnimationFrame(()=>check(true));return}
     shownAt=performance.now();scroll=bill.scrollTop;earlyTurn=false;
     for(const [i,item] of items.entries())if(item[2])choices.children[i].disabled=false;
     if(!choices.contains(document.activeElement))choices.children[focus].focus({preventScroll:true})
   };
   paint=requestAnimationFrame(()=>check(false))
 }
 function turn(delta,e){
   if(!items.length||playing(s))return;
   const next=(focus+delta+items.length)%items.length;
   if(items[next][2]&&!ready(e)){earlyTurn=true;return false}
   focus=next;earlyTurn=false;
   choices.children[focus].focus({preventScroll:true});
   choices.children[focus].scrollIntoView?.({block:'nearest',inline:'nearest'});
   return true
 }
 function pick(e){
   // A buffered direction + jump must neither enter nor accidentally quit.
   if(earlyTurn){earlyTurn=false;return}
   if(!playing(s)&&items[focus]&&!choices.children[focus].disabled)items[focus][1](e)
 }
 function buttons(spec){
   items=spec;focus=0;s.untilCenter=!!s.directed;choices.replaceChildren();
   spec.forEach(([text,run,entry],i)=>{
     const a=document.createElement('button');a.type='button';a.textContent=text;
     a.disabled=!!entry;
     a.onclick=click(run);a.onfocus=()=>focus=i;choices.append(a)
   });
   choices.children[0].focus({preventScroll:true})
 }
 function click(run){
   return e=>{
     const deliberate=!e.detail&&!e.pointerType||pressFrom===e.currentTarget;
     pressFrom=null;
     if(!deliberate||!active()||game!==s||MiniExit.active()||!e.currentTarget.isConnected||e.currentTarget.disabled)return;
     Online.userInput();run(e)
   }
 }
 stage.addEventListener('pointerdown',e=>{
   const a=e.button===0?e.target.closest('button'):null;
   const entry=items.some((item,i)=>item[2]&&choices.children[i]===a);
   pressFrom=a&&!a.disabled&&(!entry||ready(e))?a:null
 },true);
 stage.addEventListener('pointercancel',()=>pressFrom=null,true);
 stage.oncontextmenu=e=>e.preventDefault();
 el('Exit').onclick=click(exit);
 el('Slow').onclick=click(()=>s.slow=!s.slow);
 el('Flip').onclick=click(()=>turnBack(s));
 el('Use').onpointerdown=e=>{
   if(e.button!==0||game!==s||MiniExit.active())return;
   e.preventDefault();s.liftId=e.pointerId;
   if(e.isTrusted)e.currentTarget.setPointerCapture(e.pointerId);
   use(s)
 };
 el('Use').onpointerup=el('Use').onpointercancel=el('Use').onlostpointercapture=e=>{
   if(s.liftId===e.pointerId)s.liftId=null
 };
 el('Use').onclick=e=>{if(!e.detail&&s===game)use(s)};
 stickInput(s,el('Stick'),dot);
 function viewBook(){
   s.returnTo=s.page;s.page='book';s.frame=0;syncMenu()
 }
 function nextEntry(){
   if(++s.frame===stalls.length)s.page=s.returnTo;
   syncMenu()
 }
 function syncMenu(){
   const page=s.page,q=s.q;
   const key=page+(page==='wait'?s.num:page==='book'?s.frame:'');
   if(key!==layout){
     cover();
     layout=key;stage.dataset.page=page;
     screen.hidden=page!=='play';veil.hidden=page==='play';items=[];
     if(page==='play')return;
     let kicker=L('府南河轶闻  ·  虚构故事','Funan River  ·  A fictional tale'),caption=title(),story='',notice='',actions=[[no,leave]];
     el('Art').innerHTML=page==='win'?ticket():page==='book'?ticket(s.frame):mark;
     put(art,L('九眼桥边的露天电影','An open-air film at Jiuyan'));
     if(page==='bill'){
       story=L('老放映机倒着转了。穿过灯门，回到九十年代。\n沿河找齐五段旧影，带上老灯片回来。','The reel is running backwards. Walk through the gate, find five scenes along the 1990s quay and bring the film home.');
       notice=L('内容提示　夜雾、脚步声和纸鹤追逐带有轻微惊悚感。\n本场放映免费，随时可退出。','Content note　Night mist, footsteps and a paper-crane chase can feel mildly spooky. Free to play. Leave anytime.');
       if(s.seen)put(art,L('已收录  ·  老灯片一枚','Collected  ·  One film frame'));
       actions.push([L('单人放映','Play solo'),e=>start(s,false,e),true]);
       if(s.net)actions.push([L('匹配 2–4 人','Match 2–4'),e=>start(s,true,e),true]);
       if(s.seen)actions.push([L('翻看老灯片','View frames'),viewBook])
     }else if(page==='book'){
       const v=stalls[s.frame];
       kicker=L('放映手记  ·  ','Film notes  ·  ')+(s.frame+1)+' / '+stalls.length;
       caption=v[en?1:0];story=v[en?3:2];notice=memories[s.frame][en?1:0];
       put(art,L('九十年代  ·  旧影','A frame from the 1990s'));
       actions.push([s.frame===4?L('合上手记','Close notes'):L('下一格','Next frame'),nextEntry])
     }else if(page==='wait'){
       caption=s.num?L('等街坊一起看','Waiting for the crew'):L('正在接通放映机','Connecting');
       story=L('每人一盏灯。第一段一起过门，集齐旧影后有一人带回底片就算成功。','Everyone crosses the first gate. Collect the scenes together, then one person can bring the film home.');
       if(s.num===1)actions.push([L('我先单人看','Play solo now'),()=>Online.send({t:'lamp.alone',visit:s.visit})])
     }else if(page==='note'){
       caption=L('放映暂停','Screening paused');
       story=s.reason==='wait'?L('这会儿没有其他观众，重新到放映机旁可以选单人。','Nobody else joined. Try playing solo at the projector.'):
         s.reason==='near'?L('请步行到放映机旁，先结束其他活动和订单。','Walk up to the projector after finishing your other activities and jobs.'):
         s.reason==='idle'?L('放映机歇了一会儿。想再看，随时回来。','The projector has rested. Start a new screening anytime.'):
         L('连接中断，本次已离场。重连后可重新放映。','This screening ended after a lost connection. Try again when connected.')
     }else if(page==='lost'){
       kicker=L('第 '+q.stage+' 幕   ·   重新放映','Act '+q.stage+'   ·   Rewind');
       caption=q.reason==='fog'?L('雾线赶上了你','Lost in the mist'):
         q.reason==='touch'?L('纸鹤缠住了灯','A crane caught the light'):
         q.reason==='dark'?L('灯火歇了','The lights went out'):
         q.stage===3?L('灯门关了','The gate closed'):L('这卷胶片放完了','Time is up');
       story=q.stage===1?L('慢走不会惊动纸鹤。跑动时可以把铃丢到对面，引开一群纸鹤。','Walk softly to pass the cranes. Ring the bell across the path to draw them away.'):
         q.stage===2?L('回到九十年代的灯门。纸鹤靠近就举灯，贴近五处金光即可点亮。','Restart at the old gate. Raise your lamp to clear cranes and step into all five lights.'):
         L('老灯片还在，从合成处出发。纸鹤会带走两格灯火，提早举灯。','Keep the film. Start from the last scene. Raise your lamp early. Cranes now take two flames.');
       notice=s.net&&s.names.length>1?L('一人选择重试，全队一起回到本幕起点。','One retry restarts this act for everyone.'):L('只重来这一幕。','Replay this act only.');
       actions.push([L('重试本幕','Retry act'),()=>retry(s)])
     }else{
       kicker=L('放映结束  ·  老灯片一枚','The end  ·  One film frame');
       caption=L('那张椅子留给谁？','Who was the chair for?');
       story=L('纸鹤摊开，原来是一张张旧电影票。银幕上，忙了一晚的放映员终于坐进了第一排。','The cranes unfold into old cinema tickets. On the screen, the projectionist finally takes a seat in the front row.');
       notice=L('五段旧影已收齐，老灯片留在这台放映机里。本局可回来看。','All five scenes are here. The projector keeps one frame for this visit.');
       actions.push([L('翻看老灯片','View frames'),viewBook]);
       put(art,L('放映用时 ','Screen time ')+clockText(floor(q.total))+L('   ·   重试 ','   ·   Retries ')+q.retries)
     }
     set('Kicker',kicker);set('Caption',caption);set('Story',story);set('Caution',notice);
     buttons(actions);
     if(page==='lost'||page==='book')turn(1)
   }
   if(page==='wait')set('Caution',s.num>1?L(s.num+' 人就位，'+max(0,ceil((s.startAt-performance.now())/1000))+' 秒后放映',s.num+' ready. Starts in '+max(0,ceil((s.startAt-performance.now())/1000))+' s'):
     s.num?L('还差一位观众，也可先单人放映。','Waiting for a second viewer. You can start solo.'):L('正在确认位置…','Checking your location…'));
   if(page==='lost'&&items.length>1){
     const retry=choices.children[1],blocked=!!s.lostAt||s.clock-s.changed<.72;
     if(retry.disabled!==blocked){
       retry.disabled=blocked;
       if(!blocked&&focus===1)retry.focus({preventScroll:true})
     }
   }
 }
 function mini(q,p,target){
   if(s.clock<drawAt)return;
   drawAt=s.clock+.08;
   const g=route,f=s.facing;
   const cx=x=>80+6.4*x*f,cy=d=>212-5*(d-p.d)*f;
   const line=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};
   function dot(v,r,c){
     g.fillStyle=c;g.beginPath();g.arc(cx(v.x),cy(v.d),r,0,TAU);g.fill()
   }
   g.clearRect(0,0,160,270);line(0,0,160,270,'#0c2737b8');
   line(14,0,132,270,'#66909999');
   if(q.stage===1)line(14,cy(R.fog(q)),132,280*f,'#a3bdc8aa');
   for(const r of R.beds)line(cx(r.x)-9,cy(r.d)-12,18,24,'#264941');
   line(60,cy(R.gate.d)-5,40,10,'#ffc460');
   if(q.stage===2)for(const point of R.lights)dot(point,8,q.bits&1<<point.i?'#a0c0ba':'#ffd881');
   for(const k of q.flock)if(!k.gone)dot(k,k.mode===2?7:5,k.mode===2||k.mode===1?'#ff914f':'#8adff6');
   if(q.decoy)dot(q.decoy,8,'#ffeaaf');
   for(const v of q.team)if(R.active(v))dot(v,v===p?9:7,v===p?'#adffa6':'#b7edff');
   if(cy(target.d)<0||cy(target.d)>270){
     const x=cx(target.x),y=cy(target.d)<0?10:260,dir=cy(target.d)<0?1:-1;
     g.fillStyle='#ffcf66';g.beginPath();g.moveTo(x,y);g.lineTo(x-9,y+dir*15);g.lineTo(x+9,y+dir*15);g.fill()
   }
 }
 function anchor(el,point,text,bottom=0){
   if(!point||point.z< -1||point.z>1||abs(point.x)>.83||point.y>.72||point.y<-.58){
     el.hidden=true;return
   }
   el.hidden=false;put(el,text);
   el.style.transform='translate('+round(W*(1+point.x)*.5)+'px,'+(round(H*(1-point.y)*.5)-bottom)+'px) translate(-50%,-100%)'
 }
 function screenInfo(q){
   const me=who(s),i=follow(s),p=walkers(s)[i],f=s.facing;
   const first=q.stage===1,last=q.stage===3,main=R.target(q,p),n=R.count(q);
   const ahead=(main.d-p.d)*f,side=(main.x-p.x)*f,back=ahead< -1.8;
   const distance=ceil(R.dist(main,p)),alert=q.flock.some(v=>!v.gone&&(v.mode===1||v.mode===2)&&R.dist(v,p)<13);
   const quiet=q.noise<17,slow=!!(s.slow||s.previous?.slow||me.slow);
   const film=main===R.gate?L('灯门','Gate'):stalls[main.i][en?1:0];
   const phase=first?L('今夜','Tonight'):last?L('返程','Return'):L('九十年代','1990s');
   const arrow=back?'↶':abs(side)>max(2.2,ahead*.48)?(side>0?'→':'←'):'↑';
   const label=first?L(s.names.length>1?'一起进灯门':'穿过灯门',s.names.length>1?'All to the gate':'Reach the gate'):
     last?L('带老灯片回门','Bring the film back'):film+' · '+n+'/5';
   set('Act',q.stage+'  '+phase);
   set('Time',clockText(max(0,ceil(R.limits[q.stage]-max(0,q.time)))));
   set('Goal',label+'   '+arrow+' '+distance+' m');
   set('Gauge',first?L('脚步声 ','Footsteps ')+round(q.noise):
     L('灯火  ','Lamp  ')+'◆'.repeat(me.hp)+'◇'.repeat(3-me.hp));
   el('Meter').style.setProperty('--rl-fill',round(first?q.noise:me.hp*100/3)+'%');
   el('Meter').dataset.alarm=String(first&&!quiet||!first&&me.hp<=1);
   const party=q.team.filter(v=>v.here>=0);
   set('Party',s.names.length>1?L('在场 ','Here ')+party.filter(v=>v.here===1).length+'/'+party.length:'');
   let hint='';
   if(s.lostAt)hint=L('连接暂断，正在重连…','Reconnecting…');
   else if(!R.active(me))hint=me.home?L('已过门，等待同伴…','Through the gate. Waiting for the crew…'):
     L('灯灭了，为同伴加油','Your lamp is out. Watch the crew.');
   else if(first&&p.d-R.fog(q)<8)hint=L('雾线快追上了，往灯门走！','Keep ahead of the mist!');
   else if(alert)hint=first?(q.bell?L('纸鹤听见了！掷铃引开','They heard you! Throw the bell'):L('纸鹤在追，往旁边闪开','Sidestep the cranes')):
     me.pulse>0?L('灯亮了，趁现在向前走','The way is lit. Keep moving!'):
     me.cool>0?L('灯还没亮，先绕开','Lamp cooling. Dodge!'):L('纸鹤靠近，举灯照开','Raise the lamp to clear cranes');
   else if(q.stage===2&&q.last>=0&&q.glint>=0&&q.time-q.glint<3.65)hint=stalls[q.last][en?3:2];
   else if(first&&q.decoy)hint=L('铃响了，从另一侧通过','Take the other side while the bell rings');
   else if(first&&slow&&p.d>90&&p.d<106)hint=L('桥洞里传来放映机的转动声。','A projector whirs under the bridge.');
   else if(first&&slow&&p.d>145&&p.d<159)hint=L('纸鹤的翅膀上，印着一排排座位号。','Rows of seat numbers on the paper wings.');
   else if(first)hint=slow?L('轻声走，绕过纸鹤','Pass the cranes quietly'):L('跑步会引来纸鹤，慢走更安全','Running attracts cranes. Walk softly.');
   else if(last)hint=L('按住举灯，一人进门就能回家','Hold Light. One person brings everyone back.');
   else hint=L('靠近金光收旧影，按住举灯驱散纸鹤','Touch gold frames. Hold Light to clear cranes.');
   set('Hint',hint);el('Hint').dataset.warn=String(alert);
   show('Back',back);if(back)set('Back',L('目标在身后，点转身','Target behind. Turn around.'));
   show('Intro',q.time<0);
   if(q.time<0)set('Intro',first?L('慢走去灯门，避开身后的雾线','Walk softly. Stay ahead of the mist.'):
     last?L('五段旧影合成了老灯片','Five scenes become one frame'):L('穿过灯门，回到了九十年代','Through the gate to the 1990s'));
   b('Use',first?(q.bell?L('掷铃','Bell'):L('已用','Used')):me.cool>0&&!s.liftId&&!s.keys.has('Space')&&!padActive?me.cool.toFixed(1)+' s':L('举灯','Light'),L('空格','Space'),'A');
   el('Use').disabled=!R.active(me)||q.time<0||!!s.lostAt||first&&!q.bell;
   el('Use').dataset.lit=String(!first&&me.pulse>0);
   el('Use').dataset.cool=String(!first&&me.cool>0&&me.pulse<=0);
   b('Slow',L('慢走','Walk'),'Shift','LT');
   el('Slow').setAttribute('aria-pressed',String(slow));
   show('Slow',first);
   const touch=device()==='touch';
   show('Stick',touch&&R.active(me));show('Movement',!touch&&R.active(me));
   show('Actions',R.active(me));
   if(!touch)set('Movement',padActive?L('左摇杆  移动','Left stick  Move'):L('WASD  移动','WASD  Move'));
   mini(q,p,main);
   if(s.view){
     const anchors=s.view.labels;
     el('Cast').hidden=false;
     cast.forEach((node,k)=>{
       if(!anchors[k]){node.hidden=true;return}
       node.dataset.self=String(k===s.i);
       anchor(node,anchors[k],s.names[k])
     });
     if(distance>40||q.time<0)show('Beacon',false);
     else anchor(el('Beacon'),s.view.mark,film,4)
   }
 }
 function update(){
   syncMenu();
   const d=device();
   if(kind!==d){
     kind=d;
     b('Exit',L('退出','Leave'),'Esc','B');
     b('Flip',L('转身','Turn'),'R','X');
     set('Guide',d==='touch'?'':d==='pad'?L('方向键选择  ·  A 确认  ·  B 返回','D-pad  Select  ·  A  Confirm  ·  B  Back'):
       L('← → 选择  ·  回车确认  ·  Esc 返回','← →  Select  ·  Enter  Confirm  ·  Esc  Back'))
   }
   if(playing(s))screenInfo(s.q);
   else expose()
 }
 return {update,turn,pick,ready,cover,center(){dot.style.transform=''}}
}
