 // Street players and race entrants share a layout. The arena owns its
 // lobby badges and never exposes a player's position in a running match.
 const streetNames=(()=>{
   const fights=new Map(),racers=new Map(),labels=[],placed=[];
   let mine=null,t=0,nowAt=0,visible=false,size=14,maxLife=80,grid=false,soloGrid=false;
   function impact(p,hp,at){
     if(!p||!p.hp||!hp)return;
     const last=at-(p.struck??-1e4);
     p.beforeHit=max(p.hp,last<300?p.beforeHit||0:0);
     p.hp=hp;p.struck=at
   }
   // The solid fill reflects the authoritative value immediately. A trailing
   // light strip holds the missing health briefly, then drains into the bar.
   function health(el,p){
     const ratio=p.hp/maxLife,elapsed=t-(p.struck??-1e4);
     const old=max(ratio,(p.beforeHit||0)/maxLife);
     const chip=round(100*(ratio+(old-ratio)*clamp((460-elapsed)/300,0,1)));
     if(el.barHp!==p.hp){
       el.barHp=p.hp;el.dataset.hp=String(p.hp);
       el.style.setProperty('--life',String(ratio));
       el.style.setProperty('--ink',ratio>.5?'#70ebb7':ratio>.25?'#ffbc54':'#ff6058')
     }
     if(el.chip!==chip){el.chip=chip;el.style.setProperty('--chip',chip+'%')}
   }
   function contact(m){
     if(m.t==='field.init'){
       fights.clear();maxLife=m.maxHp||80;
       for(const [id,until] of m.opponents||[])fights.set(id,until);
       return
     }
     if(!(m.amount>0)||!Number.isFinite(m.rivalUntil))return;
     const id=m.t==='field.hit'?m.id:bySlot.get(m.by)?.id;
     if(!id||me.id===id)return;
     if(m.t==='field.hit'&&m.hp>0)impact(peers.get(id),m.hp,performance.now());
     // One authoritative hit or wound updates one pair only. Never mark
     // everyone who received a nearby muzzle flash or a monster attack.
     fights.set(id,max(fights.get(id)||0,m.rivalUntil))
   }
   function prepare(el,name){
     el.className='streetName';el.translate=false;el.textContent=name;
     let width=0;
     for(const c of name)width+=c.charCodeAt(0)>127?1:/[WM]/.test(c)?.94:.68;
     el.nameEm=width
   }
   const tint=id=>id===me?.id?'#77fa97':fights.get(id)>netNow()?'#ff6965':'#79cbff';
   function clearSight(o,el,self){
     const a=camera.position,b=o.y+(o.roof?o.roof-.08:self&&o.stool?1.28:1.6-.558*(o.playSlide?.seat||0)),last=el.sight;
     // Cache only while both ends are close to their sampled positions.
     // Travel or a teleport invalidates it, stationary cover refreshes within 98 ms.
     if(last&&t<last.next&&abs(last.x-o.x)+abs(last.y-b)+abs(last.z-o.z)+
        abs(last.u-a.x)+abs(last.v-a.y)+abs(last.w-a.z)<.52)return last.ok;
     const ray=V(o.x,b,o.z).sub(a),len=ray.length();
     const ok=len<.3||scanRay(a,ray.normalize(),len,false).d>=len-.17;
     el.sight={x:o.x,y:b,z:o.z,u:a.x,v:a.y,w:a.z,next:t+(self?75:98),ok};
     return ok
   }
   function taggedRace(){
     return typeof race!=='undefined'&&race?.cup&&(!race.course?.water||race.course.practice)&&race.car===vehicle
   }
   function solo(){
     if(!taggedRace()||race.online||race.finished||gate||mutedUI||viewer||director||paused||!guard||guard.ended){
       if(soloGrid)reset();
       return
     }
     soloGrid=true;
     if($('onNames').hidden)$('onNames').hidden=false;
     begin(performance.now());
     for(const p of race.riders)if(!p.me&&!p.out&&p.finish==null)rider(p.bib,p.car,p.name);
     paint()
   }
   function begin(at){
     t=at;nowAt=me?netNow():at;labels.length=placed.length=0;
     visible=!$('onNames').hidden&&!document.hidden;
     if(!visible)return;
     grid=taggedRace();
     const owner=me||race.me;
     size=innerWidth<650||innerHeight<480?12:14;
     if(!mine){
       mine=document.createElement('b');prepare(mine,owner.name);mine.dataset.side='self';
       $('onNames').append(mine)
     }else if(mine.textContent!==owner.name)prepare(mine,owner.name);
     if(grid){
       if(race.finished||race.me.out||race.me.finish!=null||vehicle.regatta&&modeCam===1)mine.hidden=true;
       else add(owner,mine,true,vehicle,vehicle,true);
       return
     }
     // Match the third-person mesh test, including its shortened camera boom.
     if(typeof gate!=='undefined'&&gate==='tennis'){mine.hidden=true;return}
     if(vehicle&&modeCam===0&&me.hp)add(me,mine,true,vehicle);
     else if(!vehicle&&!me.ride&&modeCam===1&&me.hp&&
        camera.position.distanceToSquared(V(player.x,player.y+(player.stool?1.3:1.73),player.z))>4.24)
       add(player,mine,true);
     else mine.hidden=true
   }
   function rider(id,c,name){
     if(!visible||id===me?.id)return;
     let p=peers.get(id);
     if(!p&&name){
       p=racers.get(id);
       if(!p){
         const label=document.createElement('b');prepare(label,name);
         $('onNames').append(label);p={id,hp:maxLife,label};racers.set(id,p)
       }else if(p.label.textContent!==name)prepare(p.label,name);
       p.at=t
     }
     if(p)add(p,p.label,false,c,c,true)
   }
   function rangeText(m){
     const en=window.parkLanguage.en;
     return m<1000?min(999,round(m))+(en?' m':' 米'):(m/1000).toFixed(2).replace(/0$/,'')+(en?' km':' 公里')
   }
   function add(o,el,self=false,c=null,pos=c||o,racing=false){
     if(!visible)return;
     const human=!self&&!racers.has(o.id),street=human&&!racing,focus=street&&o.id===tracking;
     if(!self&&(!o.hp||o.offline)){el.hidden=true;return}
     if(human){
       const name=focus?(window.parkLanguage.en?'▼ Player · ':'▼ 本人 · ')+o.name:o.name;
       if(el.textContent!==name){prepare(el,name);el.dataset.focus=focus?'1':'0';el.barHp=0;delete el.dataset.hp}
     }
     // Measure from the player, never from a chase camera. Keep the roof
     // and other label offsets out of the 1500 m boundary calculation.
     const from=vehicle||player;
     const range=!self?hypot(pos.x-from.x,pos.y-from.y,pos.z-from.z):0;
     if(street&&!(range<=1500)){el.hidden=true;return}
     if(c){
       if(c.dead||c.cupDone||c.cupWaiting||!Number.isFinite(c.x+c.y+c.z)){el.hidden=true;return}
       const seat=o.ride?.seat||0;
       o={...o,x:pos.x,z:pos.z,y:pos.y,roof:c.regatta?1.99:max(c.def?.motorbike?1.95:1.44,(c.def?.h||1.4)+.29)+seat*.29};
       el.dataset.rider='1'
     }else if(el.dataset.rider)delete el.dataset.rider;
     const high=pos.y+(o.roof||(o.ride?2.16:self&&o.stool?1.66:self&&typeof Christmas!=='undefined'&&Christmas.wearing()?2.32:1.94-.558*(o.playSlide?.seat||0)));
     const head=V(pos.x,high,pos.z),d=head.distanceTo(camera.position);
     const entrant=racing&&grid;
     if(!street&&d>(entrant?85:human?1200:c?115:72)||entrant&&abs(pos.y-from.y)>7){el.hidden=true;return}
     // In the cockpit the roof is behind the camera. Put the driver's
     // tag above the instruments instead of projecting through the lens.
     const cab=self&&racing&&modeCam===1;
     const s=cab?{x:0,y:-.46,z:.5}:head.project(camera);
     // Even a tiny allowance above 1 admits distant points behind the lens.
     const margin=entrant&&d<15?min(.1,(c.def.w||1.8)/(2*d+2)):0;
     if(!(s.z>0&&s.z<1&&abs(s.x)<1+margin&&abs(s.y)<1)){el.hidden=true;return}
     let x=round((s.x+1)*innerWidth*.5);
     const y=round((1-s.y)*innerHeight*.5)-5;
     const bar=!self&&!racing&&o.hp<maxLife&&d<=90;
     const font=self?size:round(size*(1-.5*clamp((range-10)/110,0,1))*2)*.5;
     if(el.style.fontSize!==font+'px')el.style.fontSize=font+'px';
     const small=street?max(7,font*.76):0;
     const width=ceil(min(innerWidth*.45,max(bar?56:0,el.nameEm*font,small*5.2))*.5)+4;
     if(margin)x=clamp(x,width+3,innerWidth-width-3);
     if(x<width||x>innerWidth-width||y<min(70,innerHeight*.16)||y>innerHeight-54||!human&&!(self&&racing)&&!clearSight(o,el,self)){
       el.hidden=true;return
     }
     if(street){
       const text=rangeText(range);
       if(el.dataset.distance!==text)el.dataset.distance=text
     }else if(el.dataset.distance)delete el.dataset.distance;
     const red=!self&&!racing&&fights.get(o.id)>nowAt;
     if(bar)health(el,o);
     else if(el.barHp){el.barHp=0;delete el.dataset.hp}
     labels.push({el,x,y,width,d,human,entrant,speaker:self?me?.id:o.id,car:!!c,h:ceil(font*1.45+small*1.2)+(bar?10:1),side:self?'self':red?'hostile':'peer',order:self&&grid?-600:focus?-500:self?-200:red?d-100:d})
   }
   function paint(){
     if(!visible)return;
     for(const [id,p] of racers)if(p.at!==t){p.label.remove();racers.delete(id)}
     // The street layer is a player finder. Project real players across
     // buildings without spending a ray cast. Keep the reticle clear.
     labels.sort((a,b)=>a.order-b.order);
     if(grid)placed.push(...CupView.panels());
     const bubble=$('streetVoice');
     for(const prompt of [$('promptBar'),$('streetAction'),$('shoreChoices'),$('nearbyActions'),bubble,
       labels.length&&bubble&&!bubble.hidden&&$('raidNav')])if(prompt&&!prompt.hidden&&prompt.textContent){
       const r=prompt.getBoundingClientRect();
       if(r.height)placed.push({x:r.left+r.width/2,width:r.width/2+5,y:r.bottom+4,h:r.height+8})
     }
     for(const a of labels){
       const {el,width,d,side,h}=a;
       let x=a.x;
       const overlaps=b=>abs(b.x-x)<b.width+width&&b.y>a.y-h&&a.y>b.y-b.h;
       const blocked=()=>!a.car&&abs(x-innerWidth/2)<width+14&&abs(a.y-h*.5-innerHeight/2)<h*.5+12||
        placed.some(overlaps);
       // A driver directly ahead can sit under the full countdown. Use
       // the closer free side, rather than lifting the tag into the sky.
       if(a.entrant&&side==='peer'){
         const b=placed.find(overlaps);
         if(b&&b.h>2*h)for(const sign of [x>b.x?1:-1,x>b.x?-1:1]){
           x=round(b.x+sign*(b.width+width+3));
           if(abs(x-a.x)<max(80,innerWidth*.1)&&x>=width&&x<=innerWidth-width&&!blocked())break;
           x=a.x
         }
         a.x=x
       }
       const base=a.y;
       for(let k=0;k<(a.human?4:a.car?3:1)&&blocked();k++)a.y-=h;
       // A central countdown or speech bubble can fill the band above
       // the roof. Prefer the rear window to dropping the player's tag.
       if(grid&&side==='self'&&blocked()){
         a.y=base+h;
         while(blocked()&&a.y<innerHeight-2*h)a.y+=h
       }
       if(blocked()||a.y<h+6){el.hidden=true;continue}
       placed.push(a);
       if(el.dataset.side!==side)el.dataset.side=side;
       if(el.hidden)el.hidden=false;
       const opacity=a.human?(d>300?'.86':d>90?'.93':'1'):String(round(clamp(((a.car?115:72)-d)/28,.18,1)*10)/10);
       if(el.style.opacity!==opacity)el.style.opacity=opacity;
       const transform='translate('+x+'px,'+a.y+'px) translate(-50%,-100%)';
       if(el.style.transform!==transform)el.style.transform=transform
     }
     if(me)streetChat.paint(labels,placed);
     if(fights.size)for(const [id,until] of fights)if(until<=nowAt)fights.delete(id)
   }
   function reset(){
     for(const p of racers.values())p.label.remove();racers.clear();
     mine?.remove();mine=null;visible=grid=soloGrid=false;labels.length=placed.length=0;fights.clear()
   }
   return {tint,contact,impact,prepare,begin,add,rider,paint,reset,solo}
 })();
