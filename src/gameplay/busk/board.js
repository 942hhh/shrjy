const board=(()=>{
 const names=[['沿江慢走','River Stroll'],['桥头摇摆','Bridge Swing'],['追着灯跑','Chase the Lights']];
 const keys={drum:['←','↑','↓','→'],guitar:['LB','X','Y','A','RB']};
 const labels=[['镲','Cymbal'],['通鼓','Tom'],['底鼓','Kick'],['军鼓','Snare']];
 const colors=['#ffca60','#65e8d5','#ff938c','#a8c8ff','#d2afff'];
 const instrument=s=>s.inst==='drum'?L('架子鼓','Drums'):L('吉他','Guitar');
 const title=s=>L(...names[s.track]);
 const keycap=(s,i)=>padActive?keys[s.inst][i]:controls[s.inst][i];
 function button(id,label,primary=false){
   return '<button type="button" class="'+(primary?'uiAction':'uiAlt')+'" data-busk="'+id+'">'+label+'</button>'
 }
 function shell(){
   return '<section id="buskStage" translate="no" role="dialog" aria-modal="true" aria-label="'+L('音乐大篷车','Music bus')+'">'+
     '<div id="buskStreet"><div id="buskTalk" hidden></div><div id="buskTag"></div></div>'+
     '<section id="buskPanel"></section></section>'
 }
 function bind(s){
   const el=$('buskStage');
   s.panel=$('buskPanel');s.talk=$('buskTalk');s.tag=$('buskTag');
   el.onpointerdown=e=>{
     const b=e.target.closest('[data-strike]');
     if(!b||e.button!==0)return;
     e.preventDefault();e.stopPropagation();
     play(s,Number(b.dataset.strike))
   };
   el.onclick=e=>{
     const b=e.target.closest('button');
     if(!b||b.disabled||s!==game||gate!=='busk')return;
     e.stopPropagation();e.preventDefault();
     if(b.hasAttribute('data-strike')){
       if(!e.detail&&!e.pointerType)play(s,Number(b.dataset.strike))
     }else if(b.hasAttribute('data-track'))choose(s,s.inst,Number(b.dataset.track));
     else if(b.hasAttribute('data-part'))choose(s,b.dataset.part,s.track);
     else if(b.dataset.busk==='leave')requestExit(s);
     else if(b.dataset.busk==='menu'){s.phase='choose';s.score=null;s.crowd=night()?2:1;show(s)}
     else if(b.dataset.busk==='start')start(s)
   }
 }
 function choose(s,inst,track){
   s.inst=inst;s.track=track;
   for(const b of s.panel.querySelectorAll('[data-part],[data-track]'))
     b.setAttribute('aria-pressed',String(b.dataset.part===inst||Number(b.dataset.track)===track));
   const drum=inst==='drum',label=padActive?keys[inst].join(' '):drum?'W A S D':'Q W E R T';
   $('buskRule').textContent=(touchUI&&!padActive?'':label+'　')+
     (drum?L('光圈和鼓面重合时敲鼓','Strike when the ring meets the rim'):
       L('方块落到红线时拨弦','Pluck as the block hits the red line'));
   const next=B.create(inst,track);
   $('buskStart').textContent=(padActive?'A　':touchUI?'':L('空格　','Space　'))+
     L('上台演奏','Play set')+' · '+Math.ceil(next.duration/1000)+L(' 秒','s')
 }
 function menu(s){
   return '<div class="bkChoice"><div class="bkParts">'+
     ['drum','guitar'].map(k=>'<button type="button" data-part="'+k+'" aria-pressed="false">'+
       (k==='drum'?L('架子鼓','Drums'):L('吉他','Guitar'))+'</button>').join('')+'</div>'+
     '<p id="buskRule"></p><div class="bkTracks">'+names.map((v,i)=>
       '<button type="button" data-track="'+i+'" aria-pressed="false">'+
       '<span class="bkLevel" aria-hidden="true">'+('<i></i>').repeat(i+1)+'</span><strong>'+L(...v)+'</strong>'+
       '<small>'+B.tracks[i].bpm+' BPM</small></button>').join('')+'</div></div>'+
     '<footer><button type="button" data-busk="start" id="buskStart" class="uiAction"></button></footer>'
 }
 function verdict(s){
   const p=s.score;
   return '<div class="bkResult"><strong>'+p.rate+'%</strong>'+
     '<span>'+L('最高连击 ','Best streak ')+p.peak+'</span>'+
     '<ul>'+B.grades.map((g,i)=>'<li>'+g+'<b>'+p.counts[i]+'</b></li>').join('')+'</ul>'+
     '<small>'+L('空敲 ','Stray hits ')+p.extra+'　·　'+L('围观最多 ','Peak crowd ')+s.bestCrowd+L(' 人','')+'</small>'+
     '<output>'+L('收到打赏 +','Tips +')+coins(s.award)+'</output></div>'+
     '<footer>'+button('menu',L('换曲','Song list'))+button('start',L('再来一曲','Replay'),true)+'</footer>'
 }
 function notes(s){
   const drum=s.inst==='drum';
   const controlsHTML=Array.from({length:s.score.lanes},(_,i)=>{
     const text=drum?L(...labels[i]):L('第 '+(i+1)+' 弦','String '+(i+1));
     return '<button type="button" data-strike="'+i+'" aria-label="'+text+'" style="--ink:'+colors[i]+'">'+
       '<b>'+keycap(s,i)+'</b>'+(drum?'<small>'+text+'</small>':'')+'</button>'
   }).join('');
   return '<div class="bkPlaying"><div class="bkTop"><span id="buskCombo"></span>'+
     '<output id="buskJudge"></output><span id="buskPeople"></span></div>'+
     '<div id="buskPads" class="'+(drum?'bkDrum':'bkStrings')+'">'+controlsHTML+'</div>'+
     '<div class="bkProgress"><i id="buskProgress"></i></div></div>'
 }
 function show(s){
   const p=s.phase,live=p==='playing',pick=p==='choose',end=p==='result';
   s.panel.dataset.phase=p;
   s.talk.hidden=true;
   s.tag.innerHTML='<span>'+L('九眼桥 · 丝管路','JIUYAN · SIGUAN RD')+'</span><b>'+
     (night()?L('江边夜场','Night set'):L('河边排练','Open rehearsal'))+'</b>';
   const heading=pick?L('音乐大篷车','Music bus'):end?L('演出结束','Set complete'):title(s)+' · '+instrument(s);
   s.panel.innerHTML='<header><h2>'+heading+'</h2>'+button('leave',padActive?L('B 离开','B Leave'):
     touchUI?L('离开','Leave'):L('离开 Esc','Exit Esc'))+'</header>'+
     (pick?menu(s):live?notes(s):end?verdict(s):
       '<div class="bkPending" role="status"></div>'+(p==='fault'?'<footer>'+button('menu',L('换曲','Song list'))+
         button('start',L('重试','Retry'),true)+'</footer>':''));
   if(pick)choose(s,s.inst,s.track);
   else if(live){
     s.pads=Array.from(s.panel.querySelectorAll('[data-strike]'));
     Object.assign(s,{combo:$('buskCombo'),judge:$('buskJudge'),people:$('buskPeople'),meter:$('buskProgress'),
       padHint:padActive,preview:s.inst==='drum'?945:1290});
     paint(s)
   }else if(!end)s.panel.querySelector('.bkPending').textContent=p==='fault'?s.error:p==='starting'?
     L('乐手正在调音…','Tuning up…'):L('正在清点打赏…','Counting tips…');
   if(!live&&!touchUI)s.panel.querySelector('.uiAction')?.focus({preventScroll:true})
 }
 function text(el,value){if(el.textContent!==value)el.textContent=value}
 function paint(s){
   const {at:t,feedback:f,score:p}=s,drum=s.inst==='drum';
   const fresh=f&&t-f.at<370;
   const count=t<p.start-200?String(Math.ceil((p.start-t)/500)):'';
   text(s.judge,fresh&&f.label!=='Warmup'?f.label:count);
   s.judge.dataset.grade=fresh?f.label:'';
   text(s.combo,L('连击 ','Combo ')+p.combo);text(s.people,L('围观 ','Crowd ')+s.crowd);
   s.meter.style.transform='scaleX('+clamp(t/p.duration)+')';
   const shout=s.bubble&&t-s.reaction<2030;
   if(shout){text(s.talk,s.bubble);s.talk.classList.toggle('bkCheer',s.cheer)}
   if(s.talk.hidden===!!shout)s.talk.hidden=!shout;
   s.pads.forEach((b,i)=>{
     if(padActive!==s.padHint)text(b.firstChild,keycap(s,i));
     b.classList.toggle('bkDown',!!fresh&&f.lane===i&&t-f.at<128)
   });
   s.padHint=padActive;
   for(const n of p.notes){
     const remaining=n.at-t;
     if(remaining>s.preview)break;
     if(n.result>=0){
       if(n.mark){n.mark.remove();n.mark=null}
       continue
     }
     if(!n.mark){n.mark=document.createElement('i');s.pads[n.lane].append(n.mark)}
     if(drum)n.mark.style.transform='scale('+(1+remaining/s.preview*.89)+')';
     else n.mark.style.top=78*(1-remaining/s.preview)+'%';
     n.mark.classList.toggle('bkDue',abs(remaining)<=100)
   }
 }
 function navigate(s,code){
   const dy=code==='ArrowUp'?-1:code==='ArrowDown'?1:0,dx=code==='ArrowLeft'?-1:code==='ArrowRight'?1:0;
   const btn=document.activeElement;
   if(code==='Space'||code==='Enter'||code==='NumpadEnter'){
     if(code!=='Space'&&btn?.tagName==='BUTTON'&&s.panel.contains(btn))btn.click();
     else start(s);
     return
   }
   if(!dy&&!dx)return;
   if(s.phase==='choose'){
     choose(s,dx?dx<0?'drum':'guitar':s.inst,(s.track+dy+3)%3);
     $('buskStart').focus({preventScroll:true})
   }else s.panel.querySelector('[data-busk="'+(dx+dy<0?'menu':'start')+'"]')?.focus({preventScroll:true})
 }
 return {shell,bind,show,paint,navigate}
})();
