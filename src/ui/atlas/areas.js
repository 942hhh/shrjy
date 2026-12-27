// The atlas and the moving radar use the same paint at the point where
// they already draw each roof. Land, paths and POI markers have no grade.
const AtlasAreas=(()=>{
 const palette=['#99ccb0','#93c7f4','#c9b1f3','#ffbb78'];
 const detailed=palette[2];
 let enabled=true;

 // A measured outline alone says nothing about the facade. The flat
 // street skins have a window grid. The selected families also generate
 // physical returns, dormitory bays, projecting eaves or mall entrances.
 function lotGrade(b){
   if(b.wangjiang||b.residence||b.timesMall||b.hall===2||b.hall===3)return 2;
   // East-side town cottages have projecting timber eaves. The larger
   // rectangular workshops carry rows of raised roof lights.
   if(b.factory){
     if(b.cottage)return b.town?2:0;
     if(!b.rings&&Math.max(b.w,b.d)>=13&&Math.min(b.w,b.d)>6)return 2
   }
   if(!b.survey||b.variant===8)return 0;
   return b.campusView||b.shunjiang||b.hall||b.source<2||b.model?1:0
 }
 const fixtures=new Set(['prop','link','span','sign','monument','square','sunken','waterTower',
   'watercolumn','plaza','bridge','landmark','marina','portal','metroEntrance','mallGate','gate',
   'station','expoLink','truss','court','canopy']);
 function localGrade(b){
   if(fixtures.has(b.kind))return -1;
   // D6's legacy spawn tag and player-built copies of D4 must not
   // inherit the software park's original office marker.
   if(b.kind==='campusCourt'&&b.name==='软件园 D4'&&!b.placed)return 3;
   if(b.hosts||b.intimeFace!=null||b.poly||b.yard)return 2;
   // urban.unit adds full-height projecting strips on the wider runs.
   // The eastern blocks have a similar return opposite the main door.
   if(b.kind==='outer'||b.kind==='suburb'){
     if(b.tex==null)return 0;
     if(b.kind==='suburb')return b.tiles==null?2:1;
     return Math.min(b.w,b.d)>=21&&(b.storeys>=6||b.w>35)?2:1
   }
   if(b.kind==='house'&&b.tex==null)return 0;
   return 2
 }
 function parcel(g,b){
   const k=enabled?localGrade(b):-1;
   g.fillStyle=b.active<b.levels?'#3c4651':palette[k]||(b.kind==='house'?'#78919d':'#9dadb4');
   g.strokeStyle='#152e39c9';g.lineWidth=.65;
   if(b.kind==='campusCourt'&&/^软件园 D[234]$/.test(b.name)){
     // The three wings share a roof. The arcade and planted court
     // open east, even on rotated copies placed by the player.
     const u=b.w/2,v=b.d/2;
     g.beginPath();g.moveTo(-u,-v);g.lineTo(u,-v);g.lineTo(u,-15.017);
     g.lineTo(-11.6,-15.017);g.lineTo(-11.6,15.017);g.lineTo(u,15.017);
     g.lineTo(u,v);g.lineTo(-u,v);g.closePath();g.fill();g.stroke()
   }else if(b.poly?.length>=3){
     g.beginPath();for(const p of b.poly)g.lineTo(p[0],p[1]);
     g.closePath();g.fill();g.stroke()
   }else{
     g.fillRect(-b.w/2,-b.d/2,b.w,b.d);g.strokeRect(-b.w/2,-b.d/2,b.w,b.d)
   }
 }
 // These landmarks predate district-specific map plans. Use their
 // individual solids, never the reserved rectangle around a whole site.
 // The plaza sculptures, bridges and Eastern Suburb stage have either
 // no building or a separate renderer.
 const independent=new Set(['a15010','a15012','a15101','a15102','a15103','a15104','a15105',
   'a15202','a15301','a15302','a15303','a15304','a15311','a15312','a14901']);
 const nonBuildings=new Set(['a14001','a14002','a14021','a14022','a14401','a14402','a14403','a14404',
   'a14301','a14302','a14303','a14502','a14503','a14504','a14505']);
 const plans=new WeakMap();
 function project(b){
   const path=new Path2D();
   for(const o of b.bounds){
     if(o.top<2.25||o.w*o.d<1||Math.min(o.w,o.d)<.25)continue;
     if(o.round){
       path.moveTo(o.x+o.w,o.z);path.arc(o.x,o.z,o.w,0,Math.PI*2);
     }else{
       const u=o.c*o.w,v=o.t*o.w,r=-o.t*o.d,s=o.c*o.d;
       path.moveTo(o.x-u-r,o.z-v-s);path.lineTo(o.x+u-r,o.z+v-s);
       path.lineTo(o.x+u+r,o.z+v+s);path.lineTo(o.x-u+r,o.z-v+s)
     }
     path.closePath()
   }
   return path
 }
 function sitesIn(sites){
   const rows=[];
   for(const site of sites){
     if(!site.plots?.length)continue;
     const k=site.avenue;
     if(k==null){
       const key=site.plots[0].key;
       if(!independent.has(key)&&!/^a750[1-8]$/.test(key))continue
     }else if(k!==159&&!(k>=10&&k<=26||k>=30&&k<=67))continue;
     const wings=[];
     for(const {key,lots} of site.plots){
       if(nonBuildings.has(key))continue;
       wings.push({b:lots[0],path:null})
     }
     if(wings.length)rows.push({site,wings})
   }
   plans.set(sites,rows);
   return rows
 }
 function landmarks(g,x,z,rx,rz,alpha,sites){
   if(alpha<=0||!sites?.length)return;
   g.save();g.globalAlpha*=alpha;
   g.fillStyle=enabled?detailed:'#9dadb4';
   for(const {site,wings} of plans.get(sites)||sitesIn(sites)){
     if(Math.abs(site.x-x)>rx+site.rx||Math.abs(site.z-z)>rz+site.rz)continue;
     g.save();g.translate(site.x,site.z);g.rotate(site.angle);
     for(const o of wings)if(!o.b.down)g.fill(o.path??=project(o.b));
     g.restore()
   }
   g.restore()
 }
 function legend(en){
   const label=en?'Toggle building detail on the map and minimap':'显示或隐藏大地图和小地图的建筑分级';
   const layers='<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M2 7L12 2L22 7L12 12ZM2 12L12 17L22 12M2 17L12 22L22 17"/></svg>';
   const compact=en?['Base','Flat','3D','Both']:['体量','平面','立体','内外'];
   const words=en?['Massing','Flat facade','3D facade','Inside & out']:['基础体量','平面外观','立体外观','内外精修'];
   const pins=en?'Show or hide place markers':'显示或隐藏地点图标';
   const eye='<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M1.5 12Q12 -3 22.5 12Q12 27 1.5 12Z"/><circle cx="12" cy="12" r="3.5"/><path d="M3 3L21 21"/></svg>';
   return '<div id="mapLayers"><button type="button" id="mapAreas" translate="no" aria-pressed="'+enabled+'" title="'+label+'" aria-label="'+label+' · '+words.join(' · ')+'">'+layers+
     words.map((text,i)=>'<span style="--ink:'+palette[i]+'"><b>'+text+'</b><em>'+compact[i]+'</em></span>').join('')+'</button>'+
     '<button type="button" id="mapPins" translate="no" aria-pressed="true" title="'+pins+'" aria-label="'+pins+'">'+eye+'<span>'+(en?'Pins':'地点')+'</span></button></div>'
 }
 function toggle(button){
   enabled=!enabled;button.setAttribute('aria-pressed',String(enabled))
 }
 return {legend,toggle,lotGrade,localGrade,parcel,landmarks,
   get palette(){return enabled?palette:null},get detailed(){return enabled?detailed:null}}
})();
