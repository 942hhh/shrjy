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
