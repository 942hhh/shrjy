// The eleven lakeside buildings have side panels beyond their recessed
// load-bearing boxes. Keep those panels out of the tools and contact grid.
const courtyardSight=(()=>{
 let site;
 const plates=[];
 function add(owner,lot,parts){
   if(!lot)return;
   if(site!==owner){site=owner;plates.length=0}
   for(const [u,v,w,d,base,top] of parts){
     plates.push({left:u-w/2,right:u+w/2,north:v-d/2,south:v+d/2,base,top,lot})
   }
 }
 function shorten(o,v,limit){
   const s=site;
   if(!s||Math.abs(o.x-s.x)>s.rx+limit||Math.abs(o.z-s.z)>s.rz+limit||
      o.y>s.h+2+limit||!s.base?.visible)return limit;
   const x=(o.x-s.x)*s.c+(o.z-s.z)*s.t,z=(o.z-s.z)*s.c-(o.x-s.x)*s.t;
   const dx=v.x*s.c+v.z*s.t,dz=v.z*s.c-v.x*s.t;
   const ix=Math.abs(dx)>1e-9?1/dx:0,iz=Math.abs(dz)>1e-9?1/dz:0,iy=Math.abs(v.y)>1e-9?1/v.y:0;
   for(const p of plates){
     if(p.lot.down||!ix&&(x<p.left||x>p.right)||!iz&&(z<p.north||z>p.south)||
        !iy&&(o.y<p.base||o.y>p.top))continue;
     let lo=Math.max(ix?((ix>0?p.left:p.right)-x)*ix:-Infinity,
                     iz?((iz>0?p.north:p.south)-z)*iz:-Infinity,
                     iy?((iy>0?p.base:p.top)-o.y)*iy:-Infinity);
     // A subject already inside the decorative skin can always leave.
     if(lo<=.04||lo>=limit)continue;
     const hi=Math.min(ix?((ix>0?p.right:p.left)-x)*ix:Infinity,
                       iz?((iz>0?p.south:p.north)-z)*iz:Infinity,
                       iy?((iy>0?p.top:p.base)-o.y)*iy:Infinity,limit);
     if(lo>hi)continue;
     if(p.lot.ruptures?.length){
       const opening=through(p.lot.ruptures,o,v,lo,hi);
       if(opening===false)continue;
       if(opening)lo=opening.lo
     }
     limit=lo
   }
   return limit
 }
 return {add,shorten}
})();
