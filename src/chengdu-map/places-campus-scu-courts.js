// Two campus axes meet at Zhanglan Road. Use the original metre frame for
// the western schools, a second one for Yuzhang Road and the riverside.
const west=[294.8,-10116.9,-27.5],east=[880.3,-10213.9,21.72],south=[0,-10000,0];
// Only replace generic shells occupied by the landmark, grounds or water.
// Existing original shop addresses and the surrounding residential blocks
// retain their old lots, including the court used by a leaning skateboard.
for(const key of [
 'l5.-302.1b','l5.-299.2x','l6.-296.0d','l6.-307.2h','l13.-308.6e','l36.-304.4f',
 'l36.-304.24','l40.-305.62','l40.-304.45','l41.-307.4g','l28.-318.01','l28.-312.2j',
 'l28.-313.5z','l29.-314.5p','l29.-315.6d','l29.-316.37','l30.-317.19','l33.-315.46',
 'l33.-316.0x','l35.-314.06','l36.-315.16','l37.-309.36','l39.-314.3t','l41.-319.2v',
 'l15.-318.2w','l15.-316.5r','l15.-322.4n','l16.-313.1s','l18.-317.6b','l21.-319.2x',
 'l23.-317.2i','l25.-322.6f','l27.-317.47','l4.-319.0x','l5.-322.2y','l6.-322.39',
 'l10.-311.5j','l11.-310.3c','l12.-322.3p','l12.-321.4u','l12.-309.0c','l12.-315.55',
 'l12.-321.61','l13.-311.5e','l13.-317.2l','l23.-302.6z','l24.-302.1z','l25.-305.5q',
 'l42.-315.51','l42.-311.25','l45.-317.0k','l47.-314.23','l10.-324.3x','l46.-329.5e'
])oldKeys.add(key);
const {campusFrame,forestTree}=uestc;
const ivory=0xe4decf,brick=0x9b3b32,clay=0xaf5842,glassBlue=0x476274,
      grey=0x9c9b93,ink=0x2e3c43,slab=0xccc6bb,walkway=0xc3b498;
const toWorld=([x,z,a],u,v)=>{
 const t=a*PI/180,c=cos(t),s=sin(t);
 return [x+u*c-v*s,z+u*s+v*c]
};
// Both campuses share their field, water-edge furniture and paint. Keep
// their local coordinates and contact records on the owning site.
function campusPlan(){return model.wj??model.ja}
function at(x,z){const m=campusPlan();return [x-m.x,z-m.z]}
function frame(x,z,a=0){return campusFrame(...at(x,z),a)}
function surface(x,z,w,d,y,tone=walkway,finish=paver,a=0){
 patch(...at(x,z),w,d,y,tone,finish,a)
}
function zone(x,z){
 const site=model;
 site.paved=true;
 site.wj={x,z,buildings:[],grounds:[],ponds:[],paths:[],trees:0};
 site.detailReserve=(X,Z,r)=>{
   const a=X-site.x,b=Z-site.z;
   return abs(a*site.c+b*site.t)<site.w+r&&abs(b*site.c-a*site.t)<site.d+r
 }
}
function district(name,axis,x,z,w,d,h=36){
 const [X,Z]=toWorld(axis,x,z);
 campus(160,'川大望江 · '+name,X,Z,w,d,axis[2],h);
 model.near=hypot(w,d)*.5+156;
 zone(x,z);
 cycleStands(name)
}
function drawCampus(g,site,ink,shellTone){
 const {buildings,grounds,ponds,paths,track}=site.wj??site.ja;
 for(const [x,z,w,d,a,tone] of grounds)ink(x,z,w,d,a,tone);
 for(const [x,z,w,d,a] of paths)ink(x,z,w,d,a,'#b3ae91');
 for(const [x,z,w,d,a] of ponds)ink(x,z,w,d,a,'#438f9a');
 if(track){
   const [x,z,r,l,a,d]=track;
   g.save();g.translate(x,z);g.rotate(a);g.beginPath();
   for(const f of [-1,1])for(let i=0;i<=18;i++){
     const t=PI*(i/18+(f===1?0:1));
     g.lineTo(cos(t)*r,l*f+sin(t)*r)
   }
   g.closePath();g.strokeStyle='#ab5846';g.lineWidth=d;g.stroke();g.restore()
 }
 for(const [owner,x,z,w,d,a] of buildings)if(!owner.down)ink(x,z,w,d,a,shellTone||(owner.h>30?'#97abb9':'#b6a898'))
}
function unit(id,build){
 const key='a'+(16000+id);
 segment(key,build);
 const lot=plots.get(key)?.lots[0],shapes=model.wj.buildings;
 if(!lot)throw Error('Empty campus shell '+key);
 // Walk-through facades have no solid centre. Roof slabs and wing
 // outlines mark the building without filling an interior court.
 const broad=lot.bounds.filter(o=>o.w*o.d>9&&o.top>3&&!o.roof);
 if(broad.length){
   const added=[];
   for(const o of broad.sort((a,b)=>b.w*b.d-a.w*a.d)){
     if(added.some(p=>abs(p.x-o.x)+abs(p.z-o.z)<1&&p.w+.3>o.w&&p.d+.3>o.d))continue;
     added.push(o);shapes.push([lot,o.x,o.z,2*o.w,2*o.d,atan2(o.t,o.c)])
   }
 }else shapes.push([lot,lot.ox,lot.oz,2*lot.w,2*lot.d,0]);
 return lot
}
function stop(id,label,short,hint,u,v,x,z,h,shot,aliases){
 const [cx,cz,cy,tx,tz,ty,fov]=shot;
 mark(id,'川大望江 · '+label,short,hint,h,...at(u,v),[...at(cx,cz),cy,at(tx,tz)[0],ty,at(tx,tz)[1],fov],
   .16,0,...at(x,z));
 marks.at(-1).aliases=aliases
}
// Explicit world vertices join the existing roadway graph to the
// pedestrian walks. Small offsets would create an isolated component.
function link(name,from,points,to){
 const row=points.map(([x,z])=>[...world(...at(x,z)),0]);
 if(from)row.unshift([...from,0]);
 if(to)row.push([...to,0]);
 row.name=name;walks.push(row)
}
function* campusSteps(){
 yield* westSide();
 yield* eastSide();
 yield* campusGroves()
}
