// Segment objects and lane numbers remain permanent. Expand only queried
// 64 m cells, including lookups made by the map and distant traffic. A
// negative chain handle marks a road embedded in the older city.
class RoadCells{
 constructor(){
   this.links=new CellChains();this.heads=new Map();this.live=new Map();
   this.limit=3072;this.next=this.limit*2
 }
 add(key,s,inside){
   // Store 128 consecutive keys in one signed page. Round down to keep
   // negative world cells separate, including the -1/0 seam.
   const block=Math.floor(key/128),index=key&127;
   let page=this.heads.get(block);
   if(!page)this.heads.set(block,page=new Int32Array(128));
   const prev=page[index];
   const id=this.links.add(Math.abs(prev),s);
   page[index]=inside||prev<0?-id:id;
   // A junction may have been inspected before the next extension.
   // Keep any attached pier and plot spans, and update existing readers.
   const q=this.live.get(key);
   if(q){
     if(inside)q.embedded=true;
     cellList(q,s.k===-1?'water':'ways').push(s)
   }
 }
 get(key){
   const known=this.live.get(key);
   if(known)return known;
   const head=this.heads.get(Math.floor(key/128))?.[key&127];
   if(!head)return;
   const q={ways:vacantCellList,water:vacantCellList,piers:vacantCellList,lots:vacantCellList};
   if(head<0)q.embedded=true;
   for(const s of this.links.list(Math.abs(head)))cellList(q,s.k===-1?'water':'ways').push(s);
   this.set(key,q);return q
 }
 set(key,q){
   if(this.live.size>=this.next)this.trim(this.limit);
   this.live.set(key,q)
 }
 trim(limit){
   this.limit=limit;
   for(const [key,q] of this.live){
     if(this.live.size<=limit)break;
     // Piers and current lots may be modified by the owner tile. Keep
     // these cells until that owner explicitly drops the last contact.
     if(!q.piers.length&&!q.lots.length)this.live.delete(key)
   }
   this.next=Math.max(limit,this.live.size)+limit
 }
}
// Keep only the intersected rectangle within each 8 × 8 neighbourhood.
// A phone needs road objects everywhere for route planning, but a separate
// list at every 64 m contact cell only near a foot, wheel or map query.
// Reference the original object, not its ordinal: two fitted roads reverse
// their published slots after insertion. The list order follows the survey.
class MobileRoadCells{
 constructor(stride){
   this.stride=stride;this.pages=new Map();this.live=new Map();
   this.piers=new Map();this.limit=2048;this.next=this.limit*2
 }
 span(l,r,f,b,s,inside){
   const stride=this.stride;
   for(let i=l>>3;i<=r>>3;i++)for(let j=f>>3;j<=b>>3;j++){
     const key=i*stride+j,x=i*8,z=j*8;
     let page=this.pages.get(key);
     if(!page)this.pages.set(key,page=[]);
     const bounds=Math.max(0,l-x)|Math.min(7,r-x)<<3|Math.max(0,f-z)<<6|Math.min(7,b-z)<<9;
     page.push(s,bounds|(inside?4096:0))
   }
   // A connector may query a previously fitted junction during the pass.
   if(this.live.size)for(let i=l;i<=r;i++)for(let j=f;j<=b;j++){
     const cell=this.live.get(i*stride+j);
     if(cell){
       if(inside)cell.embedded=true;
       cellList(cell,s.k===-1?'water':'ways').push(s)
     }
   }
 }
 get(key){
   let cell=this.live.get(key);
   if(cell)return cell;
   const stride=this.stride,i=Math.floor((key+stride/2)/stride),j=key-i*stride;
   const page=this.pages.get((i>>3)*stride+(j>>3)),x=i&7,z=j&7;
   const piers=this.piers.get(key);
   if(!page&&!piers)return;
   cell={ways:vacantCellList,water:vacantCellList,piers:piers||vacantCellList,lots:vacantCellList};
   if(page)for(let p=0;p<page.length;p+=2){
     const k=page[p+1];
     if(x<(k&7)||x>((k>>3)&7)||z<((k>>6)&7)||z>((k>>9)&7))continue;
     const s=page[p];
     if(k&4096)cell.embedded=true;
     cellList(cell,s.k===-1?'water':'ways').push(s)
   }
   if(!piers&&!cell.ways.length&&!cell.water.length)return;
   this.set(key,cell);return cell
 }
 set(key,cell){
   if(this.live.size>=this.next)this.trim(this.limit);
   this.live.set(key,cell)
 }
 evict(key,q){
   // A damaged pier keeps its original identity through a later reload.
   if(q.piers.length)this.piers.set(key,q.piers);
   this.live.delete(key)
 }
 // Last lot departed. Drop this exact cell in the existing idle slice
 // instead of sweeping the entire city index at the end of a jump.
 release(key,q){
   if(this.live.size<=this.limit||q.lots.length||this.live.get(key)!==q)return;
   this.evict(key,q);
   this.next=Math.min(this.next,this.live.size+this.limit)
 }
 trim(limit){
   this.limit=limit;
   for(const [key,q] of this.live){
     if(this.live.size<=limit)break;
     if(!q.lots.length)this.evict(key,q)
   }
   this.next=Math.max(limit,this.live.size)+limit
 }
}
