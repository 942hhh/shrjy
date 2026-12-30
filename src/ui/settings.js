function padOptions(){
 const {look,dead,invert,feedback}=Controller.settings;
 return '<button type="button" id="padConfig" aria-expanded="'+padActive+'" aria-controls="padOptions">手柄设置</button>'+
  '<div id="padOptions"'+(padActive?'':' hidden')+'>'+
  '<label class="sensitivity"><span>镜头灵敏度　<b id="padLookValue">'+look.toFixed(1)+' ×</b></span><input id="padLook" type="range" min=".4" max="2.1" step=".1" value="'+look+'"></label>'+
  '<label class="sensitivity"><span>摇杆死区　<b id="padDeadValue">'+round(dead*100)+'%</b></span><input id="padDead" type="range" min="6" max="36" step="2" value="'+round(dead*100)+'"></label>'+
  '<button type="button" id="padInvert" aria-pressed="'+invert+'">反转镜头上下方向　'+(invert?'开':'关')+'</button>'+
  '<button type="button" id="padFeedback" aria-pressed="'+feedback+'">驾驶振动　'+(feedback?'开':'关')+'</button>'+
  '<p>松开摇杆后角色仍会移动时，可调高死区。本次设置在关闭或刷新页面前有效。</p></div>'
}
function bindPadOptions(){
 const prefs=Controller.settings;
 $('padConfig').onclick=e=>{
    const panel=$('padOptions');
    panel.hidden=!panel.hidden;
    e.currentTarget.setAttribute('aria-expanded',!panel.hidden);
    if(!panel.hidden)panel.scrollIntoView({block:'nearest'})
 };
 $('padLook').oninput=e=>{
    prefs.look=Number(e.target.value);
    $('padLookValue').textContent=prefs.look.toFixed(1)+' ×'
 };
 $('padDead').oninput=e=>{
    prefs.dead=Number(e.target.value)/100;
    $('padDeadValue').textContent=e.target.value+'%'
 };
 $('padFeedback').onclick=e=>{
    prefs.feedback=!prefs.feedback;
    e.currentTarget.setAttribute('aria-pressed',prefs.feedback);
    e.currentTarget.textContent='驾驶振动　'+(prefs.feedback?'开':'关')
 };
 $('padInvert').onclick=e=>{
    prefs.invert=!prefs.invert;
    e.currentTarget.setAttribute('aria-pressed',prefs.invert);
    e.currentTarget.textContent='反转镜头上下方向　'+(prefs.invert?'开':'关')
 }
}
// This editor owns a draft only. A released scroll, a tab switch or a
// cancelled pointer must never move the game clock.
const PhoneClock=(()=>{
 const available=()=>!Online.active&&!Online.arena&&typeof SoloClock!=='undefined'&&SoloClock.available();
 const digits=v=>String(v).padStart(2,'0');
 const time=v=>digits(Math.floor(v/60))+':'+digits(v%60);
 const text=(zh,en)=>window.parkLanguage.en?en:zh;
 function markup(){
   if(!available())return '';
   const column=(name,limit)=>'<div id="soloClock'+name+'" role="spinbutton" tabindex="0" aria-valuemin="0" aria-valuemax="'+(limit-1)+'" aria-describedby="soloClockPreview"></div>';
   return '<div id="soloClock" translate="no">'+
     '<button type="button" id="soloClockOpen" aria-expanded="false" aria-controls="soloClockPanel"><span></span><b id="soloClockValue"></b></button>'+
     '<div id="soloClockPanel" hidden><div class="clockWheels">'+column('Hour',24)+'<b aria-hidden="true">:</b>'+column('Minute',60)+'</div>'+
     '<div id="soloClockPreview" role="status"></div><div class="clockActions">'+
     '<button type="button" id="soloClockCancel" class="onBtn"></button><button type="button" id="soloClockApply" class="onBtn primary" disabled></button></div></div></div>'
 }
 function wheel(el,count,change){
   // Keep copies on either side of the selection for continuous scrolling
   // past midnight. Only the spinbutton value is read by assistive tech.
   let index=count,step=0,drag=null;
   function set(n,scroll=true){
     const previous=index;
     if(drag)n=Math.max(0,Math.min(n,3*count-1));
     if(!drag&&(n<3||n>=3*count-3)){n=count+(n%count+count)%count;scroll=true}
     index=n;
     el.children[previous]?.classList.remove('selected');
     el.children[n].classList.add('selected');
     el.setAttribute('aria-valuenow',n%count);
     el.setAttribute('aria-valuetext',digits(n%count));
     if(scroll)el.scrollTop=n*step;
     if(previous%count!==n%count)change()
   }
   function align(){
     if(!el.firstElementChild)return;
     const height=el.firstElementChild.offsetHeight;
     if(height&&height!==step){step=height;set(index)}
   }
   function show(value){
     if(!el.children.length)el.innerHTML=Array.from({length:count*3},(_,i)=>
       '<span aria-hidden="true">'+digits(i%count)+'</span>').join('');
     drag=null;el.classList.remove('dragging');
     step=el.firstElementChild.offsetHeight;
     set(count+value)
   }
   el.onscroll=()=>{
     if(!step||!el.firstElementChild?.offsetHeight)return;
     align();
     const n=Math.round(el.scrollTop/step);
     if(n!==index)set(n,false)
   };
   el.addEventListener('wheel',e=>{
     if(drag||!e.deltaY||e.ctrlKey)return;
     e.preventDefault();e.stopPropagation();
     set(index+Math.sign(e.deltaY))
   },{passive:false});
   el.onpointerdown=e=>{
     if(drag||e.button!==0||e.isPrimary===false||!step)return;
     e.preventDefault();el.focus({preventScroll:true});
     drag={id:e.pointerId,y:e.clientY,top:el.scrollTop,moved:false};
     el.classList.add('dragging');
     if(el.hasPointerCapture?.(e.pointerId)===false){
       try{el.setPointerCapture(e.pointerId)}catch{}
     }
   };
   el.onpointermove=e=>{
     if(!drag||e.pointerId!==drag.id)return;
     const d=drag.y-e.clientY;
     if(!drag.moved&&Math.abs(d)<4)return;
     drag.moved=true;el.scrollTop=drag.top+d;
     el.onscroll()
   };
   el.onpointerup=el.onpointercancel=el.onlostpointercapture=e=>{
     if(!drag||e.pointerId!==drag.id)return;
     const rect=el.getBoundingClientRect();
     const tap=!drag.moved&&e.type==='pointerup'&&Math.abs(drag.y-e.clientY)<4,old=drag;
     drag=null;el.classList.remove('dragging');
     if(tap)set(index+Math.round((e.clientY-rect.top-rect.height/2)/step));
     else set(Math.round((e.type==='pointercancel'?old.top:el.scrollTop)/step))
   };
   el.onkeydown=e=>{
     if(e.altKey||e.ctrlKey||e.metaKey||e.isComposing)return;
     const n={ArrowUp:index-1,ArrowDown:index+1,PageUp:index-5,PageDown:index+5,Home:count,End:2*count-1}[e.key||e.code];
     if(!Number.isInteger(n))return;
     e.preventDefault();e.stopPropagation();set(n)
   };
   return {show,align,value:()=>index%count}
 }
 function bind(){
   const box=$('soloClock');
   if(!box)return;
   const open=$('soloClockOpen'),value=$('soloClockValue'),panel=$('soloClockPanel');
   const hint=$('soloClockPreview'),apply=$('soloClockApply'),cancel=$('soloClockCancel');
   const hh=$('soloClockHour'),mm=$('soloClockMinute');
   let en,loading=false,edited=false,saved=null,failed=false,pressDay;
   const change=()=>{if(!loading&&!panel.hidden){edited=true;failed=false;refresh()}};
   const hours=wheel(hh,24,change),minutes=wheel(mm,60,change);
   const target=()=>hours.value()*60+minutes.value();
   function refresh(){
     if(!box.isConnected||gate!=='phone')return;
     const ok=available();
     if(!ok){
       box.hidden=panel.hidden=apply.disabled=true;
       open.setAttribute('aria-expanded',false);
       return
     }
     if(box.hidden)box.hidden=false;
     const now=SoloClock.minute();
     if(en!==window.parkLanguage.en){
       en=window.parkLanguage.en;
       open.firstElementChild.textContent=text('快进时间','Fast-forward');
       hh.setAttribute('aria-label',text('小时','Hour'));
       mm.setAttribute('aria-label',text('分钟','Minute'));
       apply.textContent=text('确认快进','Confirm');
       cancel.textContent=text('取消','Cancel')
     }
     const label=saved===null?time(now):text('已设 ','Set ')+time(saved);
     if(value.textContent!==label)value.textContent=label;
     if(panel.hidden)return;
     const t=target();
     // An unchanged draft stays inert even if the simulation continues.
     // Reaching the exact target also disarms it until the next edit.
     if(t===now)edited=false;
     const day=!edited?'now':t<now?'tomorrow':'today';
     const line=failed?text('暂时无法快进','Time unavailable'):
       !edited?text('滚动选择时间','Scroll to choose a time'):
       (day==='tomorrow'?text('次日 ','Tomorrow '):text('今天 ','Today '))+time(t);
     if(hint.textContent!==line)hint.textContent=line;
     const state=failed?'unavailable':day;
     if(hint.dataset.day!==state)hint.dataset.day=state;
     if(apply.disabled===edited)apply.disabled=!edited;
     return day
   }
   function close(){
     panel.hidden=true;open.setAttribute('aria-expanded',false);pressDay=null;
     refresh();open.focus({preventScroll:true});open.scrollIntoView({block:'nearest'})
   }
   open.onclick=()=>{
     if(!panel.hidden)return close();
     if(!available())return;
     const now=SoloClock.minute();
     saved=null;edited=failed=false;loading=true;
     open.setAttribute('aria-expanded',true);panel.hidden=false;
     hours.show(Math.floor(now/60));minutes.show(now%60);
     loading=false;refresh();
     panel.scrollIntoView({block:'nearest'});
     if(!touchUI&&!padActive)hh.focus({preventScroll:true})
   };
   cancel.onclick=close;
   apply.onpointerdown=()=>{pressDay=hint.dataset.day};
   apply.onpointercancel=()=>{pressDay=null};
   apply.onclick=()=>{
     if(panel.hidden||apply.disabled)return;
     const before=pressDay||hint.dataset.day;
     pressDay=null;
     const day=refresh();
     if(!day||day==='now'||day==='tomorrow'&&before!=='tomorrow'&&before!=='unavailable')return;
     const t=target();
     if(!SoloClock.advance(t)){failed=true;refresh();return}
     const part='sun'+skyPart(t/60);
     for(const b of $('phoneSettings')?.querySelectorAll('.sunChoices [aria-pressed]')||[])
       b.setAttribute('aria-pressed',b.dataset.go===part);
     saved=t;close()
   };
   panel.onkeydown=e=>{
     if(e.target!==hh&&e.target!==mm)return;
     const key=e.key||e.code;
     if(key==='ArrowLeft'||key==='ArrowRight'){
       e.preventDefault();(key==='ArrowLeft'?hh:mm).focus({preventScroll:true})
     }else if((key==='Enter'||key==='NumpadEnter')&&!e.repeat){e.preventDefault();apply.click()}
   };
   function tick(){
     if(!box.isConnected||gate!=='phone')return;
     if(!panel.hidden){hours.align();minutes.align()}
     refresh();setTimeout(tick,160)
   }
   tick()
 }
 return {markup,bind}
})();
function pauseSettings(inPhone=false,page=''){
 const grid=body=>'<div class="pauseGrid">'+body+'</div>';
 if(inPhone&&!page)return settingsDirectory();
 if(page==='navigation'){
   const rows=[['atlas','大地图路线'],['mini','小地图路线'],['road','路面引导光']];
   return '<section>'+grid(rows.map(([id,label])=>{
     const on=StreetNav.visible(id);
     return '<button type="button" role="switch" aria-checked="'+on+'" id="route-'+id+'" data-route="'+id+'">'+
       '<span>'+label+'</span><small aria-hidden="true">'+(on?'开':'关')+'</small><i aria-hidden="true"></i></button>'
   }).join(''))+'<p class="lockTip">隐藏路线后，目的地和转弯提示仍会保留。</p></section>'
 }
 const mode=window.parkDesktop?
   '<button type="button" id="pcDisplay" title="切换全屏与窗口" aria-keyshortcuts="F11 Alt+Enter"><span></span><kbd>F11</kbd></button>':'';
 const upgrade=window.parkOnline?.pcUpgrade||'';
 const option=(key,name)=>'<button type="button" data-go="'+key+'" class="pictureChoice">'+
   '<span><span>'+name+'</span><small></small></span><b></b></button>';
 const lite='<button type="button" data-go="lite" role="switch" aria-checked="false">'+
   '<span>轻量模式<em hidden>已自动恢复</em></span><small aria-hidden="true"></small><i aria-hidden="true"></i></button>';
 const distance=typeof MobileScene!=='undefined'&&MobileScene?option('loadDistance','加载距离'):'';
 const displayOptions=lite+distance+option('quality','场景细节')+option('renderScale','分辨率')+option('antiAlias','抗锯齿')+mode;
 const readout='<div id="pictureResult" class="lockTip" role="status" aria-live="polite" aria-atomic="true"></div>'+
   '<div id="pixelReadout" class="lockTip">'+renderReadout()+'</div><div id="pictureSetup" class="lockTip" hidden></div>'+upgrade;
 const rain=pauseOption('rain',BasinRain.title()),sound=pauseOption('sound','声音 · '+(soundOn?'开':'关'),'O');
 const camera=pauseOption('cam','切换视角','X')+pauseOption('aids','驾驶辅助 · '+Tyres.label());
 const boost=Online.hosted&&!Online.active&&!Online.arena&&!(guard.awaitStart&&globalThis.parkTap?.soloOnly)?
   '<button type="button" data-go="solo-boost" aria-pressed="'+(guard.awaitStart?soloBoostEnabled():!!guard.rushMode)+'">单人火力全开 · '+((guard.awaitStart?soloBoostEnabled():guard.rushMode)?'开':'关')+'</button>':'';
 const sun='<div class="lockTip">昼夜一轮 10 分钟 · 05:00 日出，21:00 日落</div>'+(Online.active?'':'<div class="sunChoices">'+
   hourNames.map((v,i)=>'<button data-go="sun'+i+'" aria-pressed="'+(i===skyPart())+'">'+v+'</button>').join('')+
   '<button data-go="sun4">'+(skyTime.frozen?'恢复昼夜':'固定时间')+'</button></div>');
 const sensitivityControl='<label class="sensitivity"><span>鼠标 / 触屏转向　<b id="sValue">'+sensitivity.toFixed(1)+' ×</b></span><input id="ssRange" type="range" min=".4" max="2.1" step=".1" value="'+sensitivity+'"></label>';
 const leave=Online.hosted&&guard.awaitStart||Online.active?'':'<div class="pauseGrid leaveRun">'+pauseOption('restart','重开本局')+pauseOption('quit','返回主菜单')+'</div>';
 if(!inPhone)return grid(displayOptions+sound+rain+camera+boost)+readout+sun+ParkRadio.panel()+sensitivityControl+padOptions()+leave;
 const group=(name,body)=>'<section><h3>'+name+'</h3>'+body+'</section>';
 if(page==='display')return group('画面质量',grid(displayOptions)+readout);
 if(page==='sound')return group('音效',grid(sound)+ParkRadio.panel());
 if(page==='controls')return group('视角与操作',grid(camera)+sensitivityControl+padOptions());
 if(page==='weather')return group('天气',grid(rain)+PhoneClock.markup()+sun);
 return group('切换语言',document.querySelector('#splash [data-language]').outerHTML)+
   (boost||leave?group('本局游戏',boost+leave):'')
}
const settingPages={
 general:['通用','#516983','<path d="M3 6h7m5 0h6M3 12h2m5 0h11M3 18h10m5 0h3"/><circle cx="12.5" cy="6" r="2.4"/><circle cx="7.5" cy="12" r="2.4"/><circle cx="15.5" cy="18" r="2.4"/>'],
 display:['画面','#336bb2','<rect x="2" y="4" width="20" height="14" rx="2.5"/><path d="M9 21h6m-3-3v3M3 15l6-6 4 4 3-3 5 5"/>'],
 navigation:['导航','#007d71','<path d="m3 10 18-7-7 18-3-8z"/>'],
 controls:['操控','#7056b6','<path d="M8 6h8q4 0 5 5l1 5q0 5-4 2l-3-3H9l-3 3q-4 3-4-2l1-5q1-5 5-5Z"/><path d="M6 11h4M8 9v4m7-1h.2m2-2h.2"/>'],
 sound:['声音','#b24065','<path d="M3 9h4l5-4v14l-5-4H3zm13 0q2 3 0 6m3-9q5 6 0 12"/>'],
 weather:['时间与天气','#a35b1b','<circle cx="12" cy="12" r="4.5"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>']
};
function settingsDirectory(){
 const list=keys=>'<section class="pauseGrid settingsList">'+keys.map(key=>{
   const [name,color,path]=settingPages[key];
   return '<button type="button" id="settings-'+key+'" data-settings="'+key+'">'+
     '<svg viewBox="0 0 24 24" aria-hidden="true" style="background:'+color+'">'+path+'</svg><span>'+name+'</span></button>'
 }).join('')+'</section>';
 return list(['general','display','navigation'])+list(['controls','sound','weather'])
}
function bindRouteSwitch(button){
 const id=button.dataset.route;
 bindSettingsSwitch(button,()=>StreetNav.visible(id),on=>{
   StreetNav.setVisible(id,on);
   button.setAttribute('aria-checked',on);
   UI.write(button.querySelector('small'),on?'开':'关');
   sfx('click')
 })
}
function bindSettingsSwitch(button,read,change){
 let press=null,dragged=false;
 button.onpointerdown=e=>{
   if(e.button!==0||e.isPrimary===false)return;
   dragged=false;
   press={id:e.pointerId,x:e.clientX,y:e.clientY};
   try{button.setPointerCapture(e.pointerId)}catch{}
 };
 button.onpointercancel=button.onlostpointercapture=e=>{
   if(press?.id===e.pointerId)press=null
 };
 button.onpointerup=e=>{
   if(!press||press.id!==e.pointerId)return;
   const dx=e.clientX-press.x,dy=e.clientY-press.y;press=null;
   dragged=Math.max(Math.abs(dx),Math.abs(dy))>=8;
   if(button.isConnected&&dragged&&Math.abs(dx)>Math.abs(dy)*1.5&&read()!==(dx>0))change(dx>0)
 };
 button.onclick=e=>{
   // A swipe can emit a click as well. Keyboard and gamepad clicks have
   // detail zero and should still work after a gesture without a click.
   // The graphics switch has a normal data-go handler on the sheet.
   if(dragged&&e.detail)e.stopPropagation?.();
   else if(button.isConnected&&!button.dataset.go)change(!read());
   dragged=false
 }
}
function syncDisplayMode(){
 const button=$('pcDisplay');
 if(!button||!window.parkDesktop)return;
 const full=window.parkDesktop.fullscreen;
 button.setAttribute('aria-pressed',full);
 UI.write(button.firstElementChild,full?'显示模式 · 全屏':'显示模式 · 窗口')
}
if(window.parkDesktop)addEventListener('park-display',syncDisplayMode);
function syncLoadDistance(changed,result,en){
 const b=$('sheet').querySelector('.pictureChoice[data-go=loadDistance]');
 if(!b||typeof MobileScene==='undefined'||!MobileScene)return;
 const d=MobileScene.stats(),km=(d.roads/1000).toFixed(1)+' km';
 const choice=(en?{auto:'Auto',near:'Near',normal:'Standard',far:'Far'}:
   {auto:'自动',near:'近',normal:'标准',far:'远'})[d.mode];
 b.querySelector('b').textContent=choice;
 b.querySelector('small').textContent=(en?'Roads ':'道路约 ')+km+
   (d.limited?(en?' · Limited':' · 受限'):d.warming?(en?' · Entry':' · 首载'):'');
 b.dataset.mode=d.mode;
 b.dataset.state=changed?(d.limited?'limit':'done'):'';
 if(!changed)return;
 result.dataset.state=b.dataset.state;
 if(d.limited){
   const guard=window.parkMemorySaver?(en?'Lightweight mode':'轻量模式'):(en?'Device protection':'设备保护');
   result.textContent=en?choice+' selected. '+guard+' limits roads to about '+km+'.':
     '已选「'+choice+'」。受'+guard+'限制，当前道路加载范围约 '+km+'。'
 }else if(d.warming&&d.mode==='far'){
   result.textContent=en?'Far uses more memory. Nearby streets load first. The range grows as play stabilises.':
     '远距离更占内存。先加载附近街道，稳定后再扩大范围。'
 }else if(d.warming){
   result.textContent=en?'Nearby streets load first. The view expands as play stabilises.':
     '先加载附近街道，进入游戏并稳定运行后再扩大范围。'
 }else if(d.mode==='near'){
   result.textContent=en?'Nearby streets load first. Distant landmarks and citywide routes remain available.':
     '优先加载附近街道，保留远处地标和全城导航。'
 }else if(d.mode==='far'){
   result.textContent=en?'Far uses more memory. The range shrinks if memory runs low.':
     '远距离更占内存。内存紧张时会自动缩短距离。'
 }else{
   result.textContent=en?'Roads load up to about '+km+' away. The range adapts to available memory.':
     '当前道路加载范围约 '+km+'，会随可用内存调整。'
 }
}
function syncPicture(changed='',before=null){
 const result=$('pictureResult');
 if(!result)return;
 const state=pictureReading(),en=window.parkLanguage.en;
 const lite=$('sheet').querySelector('[data-go=lite]');
 lite.setAttribute('aria-checked',state.light);
 const protectedVisit=!!window.parkPicture?.nativeBudget;
 lite.querySelector('em').hidden=!state.light||!state.recovered&&!protectedVisit;
 UI.write(lite.querySelector('small'),state.light?'开':'关');
 for(const key of ['quality','renderScale','antiAlias']){
   const b=$('sheet').querySelector('.pictureChoice[data-go="'+key+'"]'),row=state[key];
   UI.write(b.querySelector('b'),row.choice);
   const detail=b.querySelector('small');
   const actual=row.actual==='关'?'关闭':row.actual;
   UI.write(detail,'实际 '+actual+(row.limited?' · 受限':key==='antiAlias'&&budget.aa<0?' · 目标 60 帧':''));
   b.dataset.state=changed===key?(row.limited?'limit':'done'):''
 }
 const setup=$('pictureSetup');
 setup.hidden=false;
 UI.write(setup,state.light?(protectedVisit?'上次画面中断，当前版本暂用轻量模式，最长 72 小时。调整画质或关闭轻量模式可退出。':
   state.recovered?'上次运行中断，已恢复轻量模式。可手动关闭。':
   window.parkMobileDevice?'轻量模式会限制画质。关闭后按已选档位渲染，仍受设备保护。':
   '轻量模式可节省内存。调高画质时会自动关闭。'):'高画质可能更耗电或引起卡顿。异常中断后，下次启动会降低画质。');
 syncLoadDistance(changed==='loadDistance',result,en);
 if(changed==='loadDistance')return;
 if(changed==='lite'){
   result.dataset.state='done';
   UI.write(result,state.light?'已开启轻量模式。':'已关闭轻量模式。');
   return
 }
 if(!changed){
   result.dataset.state='';
   UI.write(result,state.light&&window.parkMobileDevice?'点按切换。左侧显示实际效果。':'点按切换，立即生效，无需重启。');
   return
 }
 const row=state[changed],b=$('sheet').querySelector('.pictureChoice[data-go="'+changed+'"]');
 const label=b.querySelector('span span').textContent,choice=b.querySelector('b').textContent;
 const actual=row.actual==='关'?(en?'Off':'关闭'):row.actual;
 result.dataset.state=b.dataset.state;
 if(row.limited){
   const reason=state.light?(en?'Lightweight mode':'轻量模式'):(en?'Device protection':'设备保护');
   result.textContent=en?label+' set to '+choice+'. '+reason+' keeps it at '+actual+'.':
     label+'已选「'+choice+'」。受'+reason+'限制，实际为 '+actual+'。'
   if(state.light&&window.parkMobileDevice)result.textContent+=en?
     ' Turn off Lightweight mode to use the selected setting.':'关闭轻量模式后按所选档位渲染。'
 }else{
   const same=before[changed].actual===row.actual;
   result.textContent=en?'✓ '+label+' · '+choice+' applied. '+(same?'Still '+actual+'. ':'')+'No restart needed.':
     '✓ '+label+'「'+choice+'」已生效'+(same?'，当前仍为 '+actual:'')+'，无需重启。'
 }
 if(before.light&&!state.light)result.textContent+=' '+UI.text('已关闭轻量模式。')
}
function changePicture(key){
 const result=$('pictureResult'),before=pictureReading();
 if(key==='loadDistance'){
   if(typeof MobileScene==='undefined'||!MobileScene)return;
   MobileScene.cycle();pauseFrameDirty=true;
   syncPicture(key);
   if(pictureApplied)pictureApplied=()=>syncPicture(key);
   return
 }
 if(key==='lite')menuLight();
 else if(key==='quality')menuBudget();
 else if(key==='renderScale')menuRenderScale();
 else menuAntiAlias();
 // Keep the focused button and live region mounted for touch, gamepad and
 // assistive technology. Wait for the frame that actually used the choice.
 if(!result)return;
 // No scene is drawing at the mode picker. Apply the pending viewport
 // here so the panel reports the real buffer before the first street frame.
 if(!StreetStart.ready){
   presentSize();syncPicture(key,before);return
 }
 result.dataset.state='';
 UI.write(result,'正在应用…');
 if(key!=='lite'){
   const row=$('sheet').querySelector('.pictureChoice[data-go="'+key+'"]');
   UI.write(row.querySelector('b'),pictureReading()[key].choice);
   row.dataset.state='pending'
 }
 pictureApplied=()=>{if(result===$('pictureResult'))syncPicture(key,before);else syncPicture()}
}
function bindSettings(){
 syncPicture();
 const lite=$('sheet').querySelector('[data-go=lite]');
 if(lite)bindSettingsSwitch(lite,()=>pictureReading().light,()=>{sfx('click');changePicture('lite')});
 if($('musicRange'))ParkRadio.connect();
 if($('padConfig'))bindPadOptions();
 if($('pcDisplay')){
   syncDisplayMode();
   $('pcDisplay').onclick=()=>window.parkDesktop.display(!window.parkDesktop.fullscreen)
 }
 if($('ssRange'))$('ssRange').oninput=e=>{sensitivity=Number(e.target.value);$('sense').value=sensitivity;$('sValue').textContent=sensitivity.toFixed(1)+' ×'}
}
function renderPhoneSettings(panel,page,scroll=0,focus=''){
 const content=panel.parentElement,back=$('onHome');
 const padOpen=page==='controls'&&$('padOptions')?.hidden===false;
 panel.dataset.page=page;
 panel.innerHTML=pauseSettings(true,page);
 UI.write(back.nextElementSibling,page?settingPages[page][0]:'游戏设置');
 back.setAttribute('aria-label',page?'返回游戏设置':'返回');
 if(window.parkLanguage.en)UI.refresh(panel);
 if(padOpen){
   $('padOptions').hidden=false;
   $('padConfig').setAttribute('aria-expanded','true')
 }
 bindSettings();PhoneClock.bind();
 for(const button of panel.querySelectorAll('[data-route]'))bindRouteSwitch(button);
 content.scrollTop=scroll;
 if(!touchUI||padActive){
   const row=focus&&panel.querySelector(focus);
   (row||panel.querySelector('button'))?.focus({preventScroll:true})
 }
}
function openPhoneSettings(fromMenu=false,focus=''){
 // Changes to quality, weather and other rows repaint just the current
 // category. The Back target still belongs to whoever opened the app.
 const current=gate==='phone'&&$('phoneSettings');
 if(current){
   return renderPhoneSettings(current,current.dataset.page,current.parentElement.scrollTop,focus?'[data-go="'+focus+'"]':'')
 }
 let listScroll=0;
 const content=Online.phone('游戏设置','<div id="phoneSettings"></div>',()=>{
   const page=panel.dataset.page;
   if(page)return renderPhoneSettings(panel,'',listScroll,'#settings-'+page);
   if(fromMenu)openMenu('main','page-settings');else Online.home()
 });
 if(!content)return;
 const panel=$('phoneSettings');
 panel.onclick=e=>{
   const row=e.target.closest('[data-settings]');
   if(!row||!panel.contains(row))return;
   listScroll=content.scrollTop;
   renderPhoneSettings(panel,row.dataset.settings)
 }
 renderPhoneSettings(panel,'')
}
