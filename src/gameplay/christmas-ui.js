function names(){return [stall.title,text('大白充气锤','Giant mallet'),text('飞雪喷雾','Snow spray'),text('派对红帽','Party hat'),
 ...WardrobeB.costumes.map(([,cn,en])=>text(cn,en)),text('火鸡脑袋','Turkey head')]}
function animalIcon(i){
 if(i===7)return '<g stroke="#fff2d8" stroke-width="7" stroke-linecap="round"><path d="M10 10L28 36M86 10L68 36M7 13L14 8M82 8L89 13"/></g><path fill="#c84f18" d="M13 22Q40 18 41 44L24 52Q8 47 13 22M83 22Q56 18 55 44L72 52Q88 47 83 22"/><ellipse cx="48" cy="56" rx="39" ry="31" fill="#ff9834"/><g fill="#542812"><circle cx="34" cy="54" r="3"/><circle cx="62" cy="54" r="3"/></g><path fill="none" stroke="#933816" stroke-width="3" d="M41 61Q48 68 55 61"/><path fill="#e63438" d="M34 76L62 89V76L34 89Z"/>'
 const fur=['#ef792c','#e3daff','#efb66c'][i-4],outline=['#9d3522','#b2a2dc','#874433'][i-4];
 const ears=['<path d="M13 49L9 10L44 32M83 49L87 10L52 32"/>','<ellipse cx="33" cy="25" rx="10" ry="24"/><ellipse cx="63" cy="25" rx="10" ry="24"/>','<ellipse cx="16" cy="42" rx="12" ry="23"/><ellipse cx="80" cy="42" rx="12" ry="23"/>'][i-4];
 return '<g fill="'+outline+'">'+ears+'</g><rect fill="#e12e33" x="23" y="71" width="50" height="13" rx="6"/><rect x="13" y="29" width="70" height="49" rx="19" fill="'+fur+'"/>'+
 '<ellipse cx="48" cy="66" rx="22" ry="12" fill="#fff2da"/>'+
 '<g fill="#30232e"><circle cx="31" cy="54" r="4"/><circle cx="65" cy="54" r="4"/><ellipse cx="48" cy="64" rx="6" ry="4"/></g>'
}
function icon(i){
 const shape=[
 '<g transform="rotate(39 48 48)"><path fill="#197ddb" d="M41 90V69L34 21Q34 5 48 5T62 21L55 69V90Z"/><path fill="white" d="M34 21H62L60 33H36ZM38 45H58L56 57H40ZM41 72H55V78H41Z"/></g>',
 '<g transform="rotate(30 48 48)"><rect fill="#1581df" x="42" y="37" width="12" height="54" rx="5"/><rect fill="white" x="9" y="12" width="78" height="39" rx="15"/><path stroke="#3ab2ff" stroke-width="5" d="M23 13V50M73 13V50"/></g>',
 '<g transform="rotate(17 48 48)"><rect fill="#118bc9" x="29" y="24" width="38" height="63" rx="5"/><path fill="#ec3835" d="M29 26H67V37H29ZM29 74H67V84H29ZM39 8H57V19H39Z"/><path stroke="white" stroke-width="5" d="M34 21H62M48 41V70M35 48L61 63M35 63L61 48"/></g>',
 '<path fill="#eb2c32" d="M10 70Q18 24 50 11Q65 6 87 44L67 35L76 69Z"/><g fill="white"><circle cx="82" cy="43" r="11"/><rect x="6" y="62" width="75" height="20" rx="10"/></g>'
 ];
 return '<svg viewBox="0 0 96 96" aria-hidden="true">'+(i>=4?animalIcon(i):shape[i])+'</svg>'
}
// Render event shortcuts in place. Never change the persisted inventory order.
function belt(bar){
 const s=session===guard&&state,stamp=['party',s?.owned,kit&&gate==='christmas',s?.ended,chosen,hat,s?.suit,window.parkLanguage.en,touchUI].join('/');
 if(bar.dataset.sig===stamp)return;
 bar.dataset.sig=stamp;
 const labels=names();
 for(let i=0;i<10;i++){
   const btn=bar.children[i],bag=i===9,owned=!s?.ended&&s?.owned?.includes(i);
   const on=owned&&(i===chosen||i===3&&hat||i>=4&&i===s.suit);
   btn.title=bag?text('活动装备','Event gear'):i===8?'':(touchUI?'':(i+1)+'　')+labels[i]+(owned?'':text(' · 到摊位选购',' · Visit the stall'));
   btn.setAttribute('aria-label',btn.title);
   if(bag){btn.classList.remove('fresh');btn.setAttribute('aria-expanded',String(gate==='christmas'&&kit));continue}
   btn.dataset.icon='party-'+i;btn.dataset.item=i<8?'party-'+i:'';
   delete btn.dataset.grade;btn.style.setProperty('--item','#72e3ec');
   btn.children[1].innerHTML=i<8?icon(i):'';
   btn.children[2].textContent=owned&&i<3?'∞':'';
   btn.className=on?'active':owned?'':'empty';
   btn.setAttribute('aria-pressed',String(!!on))
 }
}
function pick(i){
 if(!inside(true)||gate||paused||session!==guard||!state)return;
 if(state.ended){tip(text('已结算，下一场再来','Cashed out. Come back next round.'));return}
 if(i===9){
   kit=true;confirmEnd=false;note='';selected=chosen>=0?chosen:state.owned[0]??0;
   openSheet('christmas','');shop();return
 }
 if(i<0||i>=prices.length)return;
 if(!state.owned.includes(i)){tip(text('先到红篷摊选购','Visit the red stall first'));return}
 if(pending){queued=i;return}
 if(ready&&chosen!==i)request('equip',i)
}
function cycle(dir){
 const ids=[0,1,2].filter(i=>state?.owned.includes(i));
 if(!ids.length)return pick(9);
 const current=ids.indexOf(queued>=0?queued:chosen);
 pick(ids[current<0?0:(current+dir+ids.length)%ids.length])
}
function open(){
 if(!near()||gate||!session)return;
 kit=false;confirmEnd=false;selected=0;note='';
 openSheet('christmas','');shop()
}
function leave(){
 closeSheet();
 if(chosen>=0&&!state.ended)beltPick(4,true,false,'fist')
}
function move(i){if(!pending){selected=(i+8)%8;confirmEnd=false;note='';shop()}}
function action(){
 if(!ready||pending||state.ended)return;
 if(kit&&!state.owned.includes(selected))return;
 request(kit?'equip':confirmEnd?'end':'buy',selected)
}
function shop(){
 const root=$('sheet'),s=state,i=selected;
 const desc=[
 text('跟老板画的饼一样，里面全是空气。好在这个真能打到人。','Filled with air. Almost as bouncy as a promise from your boss.'),
 text('一锤子下去，送他去隔壁街。比晚高峰打车快。','Send someone down the block. Faster than a rush-hour cab.'),
 text('成都下雪靠运气。今天靠你这根手指头。','Snow in Chengdu takes luck. Tonight it only takes a finger.'),
 text('戴起就晓得哪个是自己人。哦豁，满街都是。','Easy to spot your friends. Until the whole street wears one.'),
 text('尾巴是自己的，锅是替同事背的。','Your own tail. Somebody else’s mess.'),
 text('两只耳朵，只听得见下班。','Two big ears. Only hears “clock out”.'),
 text('听说今晚不加班，高兴得尾巴藏不住了。','No overtime tonight. The tail gives it away.'),
 text('说好我是主角。上桌才晓得，是道硬菜。','They said I was the guest of honor. Turns out I was the main course.')
 ][i];
 const label=text('雪花币','tokens'),wait=!!pending||!ready;
 const short=!confirmEnd&&!s.owned.includes(i)&&(kit||s.credit<prices[i]);
 const price=short&&kit?text('到摊位选购','Visit the stall'):short?text('还差 ','Need ')+(prices[i]-s.credit)+text(' 枚雪花币',' more'):s.owned.includes(i)?(i===3&&hat||i===s.suit&&i>=4)?text('摘下','Remove'):text('装备','Equip'):text('购买并装备','Buy & equip')+'　❄ '+prices[i];
 const list=names().map((name,j)=>floor(j/4)!==floor(i/4)?'':'<button data-gift="'+j+'" aria-pressed="'+(i===j)+'">'+icon(j)+'<b>'+name+'</b><em>'+(s.owned.includes(j)?(j===chosen||j===3&&hat||j>=4&&s.suit===j?text('已装备','On'):text('已有','Owned')):'❄ '+prices[j])+'</em></button>').join('');
 const info=s.ended?text('已结算，本次狂欢结束。','Cashed out. See you next time!'):confirmEnd?
   text('雪花币全部换成蓉币，结算后无法继续本次活动。','Convert all snow tokens to Rongbi and end this event permanently.'):desc;
 root.innerHTML='<section class="xShop"><header><div><small>'+title()+'　/　19:00 — 07:00</small><h2>'+(kit?text('活动装备','Event gear'):stall.title)+'</h2></div><strong>❄ '+s.credit+' '+label+'</strong><button id="xClose">×</button></header>'+
 '<main><div class="xList"><nav><button id="xTools" aria-pressed="'+(i<4)+'">'+text('狂欢道具','Toys')+'</button><button id="xSuits" aria-pressed="'+(i>=4)+'">'+text('动物装扮','Costumes')+'</button></nav>'+list+'</div><div class="xDetail">'+(confirmEnd||s.ended?'<strong>❄　1 ＝ 1</strong>':icon(i))+
 '<h3>'+(s.ended?'+'+Online.money(s.paid):confirmEnd?text('结束狂欢？','End the party?'):names()[i])+'</h3><p>'+info+'</p>'+
 '<button id="xBuy" '+(wait||s.ended||short?'disabled':'')+'>'+(s.ended?text('已兑换','Exchanged'):wait?text('核对中…','Checking…'):confirmEnd?text('确认兑换 ','Confirm ')+Online.money(s.credit):price)+'</button></div></main>'+
 '<footer><span>'+(note||(kit?text('随时切换已有装备 · 购买和结算请回摊位','Switch owned gear here · Shop and cash out at the stall'):text('进场送 50 枚 · 敲中 +5 · 喷中新目标 +10','Start with 50 · Bonk +5 · New spray +10')))+'</span>'+
 (s.ended||kit?'':'<button id="xEnd">'+(confirmEnd?text('取消','Cancel'):text('结束并结算','Cash out'))+'</button>')+'</footer></section>';
 $('xTools').onclick=()=>move(0);$('xSuits').onclick=()=>move(4);
 $('xClose').onclick=leave;$('xBuy').onclick=action;
 root.querySelectorAll('[data-gift]').forEach(b=>b.onclick=()=>move(Number(b.dataset.gift)));
 if($('xEnd'))$('xEnd').onclick=()=>{if(!wait){confirmEnd=!confirmEnd;shop()}}
}
function key(e){
 if(gate!=='christmas')return false;
 e.preventDefault();
 if(!e.repeat){
   if(e.code==='Escape')leave();
   if(e.code==='Enter'||e.code==='Space')action();
   if(e.code==='ArrowUp')move(selected-1);
   if(e.code==='ArrowDown')move(selected+1);
   if(e.code==='ArrowRight'||e.code==='ArrowLeft')move(selected+4);
   if(e.code==='KeyX')$('xEnd')?.click()
 }
 return true
}
function pad(tap,step){
 if(tap(1)||tap(9))leave();
 else if(tap(0))action();
 else if(step==='Down'||step==='Up')move(selected+(step==='Down'?1:-1));
 else if(step==='Right'||step==='Left')move(selected+4);
 else if(tap(3))$('xEnd')?.click()
}
let prior='';
function paint(){
 let box=$('xmasGoals');
 const bar=$('belt');
 if(bar&&guard){
   if(inside(true)){if(bar.childElementCount)belt(bar)}
   else if(bar.dataset.sig?.startsWith('party/'))Pack.paint(guard)
 }
 if(gate==='christmas'){
   if(kit?!inside(true):!near(.65)){closeSheet();return}
   watch()
 }
 if(!inside()||gate||!state||state.ended||hudPause||mutedUI){if(box)box.hidden=true;return}
 if(!box){
   box=document.createElement('aside');box.id='xmasGoals';document.body.append(box);prior=''
 }
 box.hidden=false;
 const count=state.wet.length,b=sim<until?bonus:'',stamp=[state.rev,b,window.parkLanguage.en,ready,holding()].join('/');
 if(prior===stamp)return;
 prior=stamp;
 const row=(name,n,total)=>'<div><span>'+name+'</span><b>'+min(n,total)+' / '+total+'</b><i style="--done:'+min(100,n*100/total)+'%"></i></div>';
 box.innerHTML='<header>❄ '+title()+'<b>❄ '+state.credit+'</b></header><small>'+text('天府广场南 · 19:00 – 07:00','Tianfu Sq · 19:00 – 07:00')+'</small>'+
 row(text('敲中玩家或路人','Bonk anyone'),state.hits,20)+row(text('飞雪喷中不同的人','Spray people'),count,10)+row(text('获得雪花币','Earn tokens'),state.earned,200)+
 '<footer>'+(b||(state.earned>=200&&state.hits>=20&&count>=10?text('挑战完成 · 回摊位结算','Complete · Cash out at stall'):holding()?status()[1]+' · '+status()[4]:slogan()))+'</footer>'
}
