// Ground beneath one clump. Zero is a valid height; null means no blades.
// The old district already retains a one-bit copy of the painted lawn.
// Shared city cover excludes paved squares, even before a lot streams in.
const LawnSurface=(()=>{
 let garden0,garden1;
 const core=(x,z)=>x>=west&&x<east&&z>=north&&z<coast;
 function height(x,z,out){
   if(CDTerrain.mountain(x,z))return Longquan.ground(x,z)??0;
   const p=ParkRelief.get(x,z);
   if(!p)return 0;
   // Match the NW-SE split and the small mesh offset in ParkRelief.reset.
   const y=p.y,u=x-floor(x*.5)*2,v=z-floor(z*.5)*2;
   const dx=(u<v?y[2]-y[1]:y[3]-y[0])*.5,dz=(u<v?y[1]-y[0]:y[2]-y[3])*.5;
   if(out){out.dx=dx;out.dz=dz}
   return y[0]+dx*u+dz*v+.013
 }
 function intact(x,z,y,r){
   // Excavations are 2 m columns. Visit each touched column only once,
   // including the diagonal corner of a clump straddling four squares.
   const town=core(x,z),earth=CDRoads.earth;
   if(paving.size||earth.active||ParkRelief.near(x,z)){
     for(let i=floor((x-r)*.5);i<=floor((x+r)*.5);i++)
       for(let j=floor((z-r)*.5);j<=floor((z+r)*.5);j++){
         const X=i*2+1,Z=j*2+1;
         if(town&&paving.has(cellID(i,j))||earth.active&&earth.cut(X,Z,0))return false;
         const p=ParkRelief.get(X,Z);
         if(p&&p.patch.batch.g.index.array[p.index+1]===0)return false
       }
   }
   if(town&&BankFlow.at(x,z))return false;
   if(!RubbleNet.active&&pileMap[pileAt(x,z)]*.38>.035)return false;
   return !RubbleNet.any||RubbleNet.surface(x,z,y,y)<=y+.035
 }
 // A cached blade needs only the changeable layers, not a road or lot scan.
 function valid(x,y,z,r=.28){
   if(CDTerrain.mountain(x,z))return Longquan.lawn(x,z,r)===y&&intact(x,z,y,r);
   // Unlike campusGrass, the paving index returns zero for a miss.
   const planted=y>0&&y===CDPlaces.pavingHeight?.(x,z,true);
   return (planted||y===height(x,z)||y===CDPlaces.campusGrass?.(x,z,r))&&intact(x,z,y,r)
 }
 function district(x,z,r){
   if(!core(x-r,z-r)||!core(x+r,z+r)||ranStep(x,z)!==0||
      portalSlot(x,z)||Arcades.inside(x,z)||!RoadReal.clearLane(x,z,r+.12,true))return false;
   // A coarse texel may average a kerb and a lawn. Keep neighbours within
   // one texel centre (1 m + the root radius) and let the paving shader
   // resolve individual blades on the centimetre-scale street painting.
   const d=1+r,green=PebbleSpots.grass;
   if(!green(x,z)&&!green(x-d,z-d)&&!green(x-d,z+d)&&!green(x+d,z-d)&&!green(x+d,z+d))return false;
   garden0??=GuixiGarden.P(0,463);garden1??=GuixiGarden.P(2180,1115);
   if(x>garden0[0]&&x<garden1[0]&&z>garden0[1]&&z<garden1[1]&&!GuixiGarden.spaceAt(x,z,r))return false;
   return !GlobalTrack.reserved(x,z,r*2,r*2)&&!FlightPark.clearway(x,z,r,r)
 }
 // Use the streamed parcels without generating adjacent blocks, entering a
 // home, or treating an open shop, doorway or collapsed building as grass.
 function outer(x,z,r){
   if(!CDTerrain.plain(x,z)||!CDTerrain.plain(x-r,z-r)||!CDTerrain.plain(x+r,z+r)||
      !CDTerrain.plain(x-r,z+r)||!CDTerrain.plain(x+r,z-r)||SouthLakes.near(x,z,r+.35))return false;
   if(CDTerrain.paving(x,z)||CDTerrain.paving(x-r,z-r)||CDTerrain.paving(x+r,z+r)||
      CDTerrain.paving(x-r,z+r)||CDTerrain.paving(x+r,z-r))return false;
   const span=CDRoads.tileSpan,t=CDRoads.tiles.get(CDRoads.id(floor(x/span),floor(z/span)));
   if(t&&!t.built)return false;
   if(!CDPlaces.lawnSpace(x,z,r))return false;
   // The Huayang riverside plaza and walks are separate stone overlays.
   if(z>=1880-r&&z<=2211+r&&x>=-2046-r&&x<=-1590+r){
     for(let n=0;n<4;n++)if(CDRoads.wheelSurface(x+(n&1?r:-r),z+(n&2?r:-r),0))return false
   }
   // OldCourts.hazard leaves these garden strips unpaved. Only the 1.96 m
   // storefront strip from measuredBlock can cover the grass beside them.
   const garden=abs(x+1675)<246&&abs(z+12814)<194||CDRoads.gardenAt(x,z);
   let covered=false;
   CDRoads.nearLots(x,z,r+8.6,b=>{
     if(covered)return;
     const a=x-b.x,d=z-b.z,u=abs(a*b.co+d*b.si),v=abs(d*b.co-a*b.si);
     // The ground batch also carries a paved forecourt around walk-ups.
     const pad=max(garden?0:CDRoads.courtMargin(b),b.survey?1.96:0);
     const w=b.survey?b.w+pad:max(b.w+pad,min(14.6,b.w+(b.office?5.85:4.95)));
     const depth=b.survey?b.d+pad:max(b.d+pad,min(14.6,b.d+4.76));
     if(u<=w+r&&v<=depth+r)covered=!b.rings||max(b.w,b.d)<21||b.distance(x,z)<=r+pad
   });
   return !covered
 }
 function objects(x,y,z,r){
   // The static 4 m grid includes trunks and furniture. Upper floors of a
   // tower share these cells, so skip them without assembling a ray scene.
   for(let i=floor((x-r)/4);i<=floor((x+r)/4);i++)for(let j=floor((z-r)/4);j<=floor((z+r)/4);j++){
     const key=cellID(i,j),row=grid.read?grid.read(key):grid.get(key);if(!row)continue;
     for(const o of row){
       // The rail's diagonal bounding box covers several metres of open
       // turf. Blades fit under its beam and the posts occlude their roots.
       if(o.via==='longquan')continue;
       if(o.y+o.h*.5<y-.02||o.y-o.h*.5>y+(o.b&&o.type==='floor'?7:.43))continue;
       if(abs(o.x-x)<=o.w*.5+r&&abs(o.z-z)<=o.d*.5+r)return true
     }
   }
   return CDPlaces.blocked(x,y,z,r,.62,.012)
 }
 function sample(x,z,r=.28,out){
   if(CDTerrain.mountain(x,z)){
     const y=Longquan.lawn(x,z,r,out);
     return y!=null&&intact(x,z,y,r)&&!objects(x,y,z,r)?y:null
   }
   if(!Number.isFinite(x)||!Number.isFinite(z)||!(r>=0)||z+r>=seaStart||!CDTerrain.inBounds(x,z,r))return null;
   // Raised bank lawns overlap the mapped paving and the broad parcel
   // reservations. Use the visible top face for the entire clump. Keep
   // it out of the paths, timber decks and water, even at a bend.
   const bank=CDPlaces.pavingHeight?.(x,z,true,out);
   if(bank){
     for(let i=-1;i<=1;i+=2)for(let j=-1;j<=1;j+=2)
       if(CDPlaces.pavingHeight(x+i*r,z+j*r,true)!==bank)return null;
     return CDRoads.lawnClear(x,z,r)&&intact(x,z,bank,r)&&!objects(x,bank,z,r)?bank:null
   }
   const grass=CDPlaces.campusGrass?.(x,z,r);
   if(grass!=null){
     if(out)out.trim=grass>=.10;
     return CDRoads.lawnClear(x,z,r)&&intact(x,z,grass,r)&&!objects(x,grass,z,r)?grass:null
   }
   if(!CDRoads.lawnClear(x,z,r)||!(core(x,z)?district(x,z,r):outer(x,z,r)))return null;
   if(Angling.pondLevel(x,z)>.06||MetroMap.reserved(x,z,r,true)||SportsHalls.near(x,z,r)||StreetPlay.reserved(x,z,r))return null;
   for(const c of courts)if(abs(x-c.x)<(c.vertical?10:16.8)+r&&abs(z-c.z)<(c.vertical?16.8:10)+r)return null;
   for(const c of Tennis.courts){
     const a=x-c.x,b=z-c.z;
     if(abs(a*c.C-b*c.S)<9+r&&abs(b*c.C+a*c.S)<18+r)return null
   }
   const y=height(x,z,out);
   return intact(x,z,y,r)&&!objects(x,y,z,r)?y:null
 }
 // Advisory only. Progress within an existing job and falling debris are
 // checked by valid() even if the total number of jobs has not changed.
 function revision(){
   const e=CDRoads.earth;
   return (Math.imul(RubbleNet.schoolRevision,65537)+Math.imul(paving.size,4099)+(e.active?e.stats().columns:0))|0
 }
 return {height,sample,valid,mountain:CDTerrain.mountain,get revision(){return revision()}}
})();
