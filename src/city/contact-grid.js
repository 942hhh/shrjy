// A single slab often covers hundreds of four-metre contact cells. During
// construction, adjacent cells with the same history share one immutable
// chain. A query or edit materialises just that cell, in insertion order.
class CellChains{
 constructor(share=false){
   this.pages=[];this.count=0;this.previous=null;this.parent=0;
   if(share)this.recent=new Uint32Array(4096)
 }
 add(head,item){
   if(this.previous!==item||this.parent!==head){
     // A slab crosses walls, windows and earlier floors in alternating
     // order. Equal histories need not appear in consecutive cells.
     if(this.recent){
       const slot=head&4095,i=this.recent[slot]-1;
       if(i>=0){
         const p=this.pages[i>>>13],j=i&8191;
         if(p.items[j]===item&&p.links[j]===head)return i+1
       }
       this.recent[slot]=this.count+1
     }
     const offset=this.count++&8191;
     if(!offset)this.pages.push({items:new Array(8192),links:new Uint32Array(8192)});
     const p=this.pages.at(-1);
     p.items[offset]=this.previous=item;
     this.parent=head;p.links[offset]=head||0
   }
   return this.count
 }
 list(id){
   const result=[];
   do{
     const p=this.pages[(id-1)>>>13],offset=(id-1)&8191;
     result.push(p.items[offset]);id=p.links[offset]
   }while(id);
   return result.reverse()
 }
}
// Static four-metre cells are much more numerous than edits. Store the
// signed cellID and chain head in insertion order, with a small hash index.
// Only construction writes new slots. Live edits use a separate Map so
// repeated building, streaming and demolition never grow the static index.
class ContactGrid{
 constructor(){this.clear()}
 clear(){
   this.links=new CellChains(true);this.building=true;
   this.tag=new Uint32Array(8192);this.cache=[];this.open=new Map();
   this.slots=new Uint32Array(8192);this.rows=[];this.count=this.closed=0
 }
 get size(){return this.closed+this.open.size}
 // Mix both coordinates. Adjacent columns differ by exactly 65536.
 slot(key){
   const table=this.slots,mask=table.length-1;
   const hash=Math.imul(key,0x9e3779b1);
   let pos=(hash^(hash>>>16))&mask;
   while(table[pos]){
     const i=table[pos]-1;
     if(this.rows[i>>>13][(i&8191)*2]===key)break;
     pos=(pos+1)&mask
   }
   return pos
 }
 head(key){
   const i=this.slots[this.slot(key)]-1;
   return i<0?0:this.rows[i>>>13][(i&8191)*2+1]
 }
 has(key){return !!this.head(key)||this.open.has(key)}
 set(key,value){
   const i=this.slots[this.slot(key)]-1;
   if(i>=0){
     const page=this.rows[i>>>13],j=(i&8191)*2+1;
     if(page[j]>0){page[j]=-page[j];this.closed--}
   }
   this.open.set(key,value);return this
 }
 delete(key){
   const i=this.slots[this.slot(key)]-1;
   if(i>=0){
     const page=this.rows[i>>>13],j=(i&8191)*2+1;
     if(page[j]>0){page[j]=0;this.closed--;return true}
     page[j]=0
   }
   return this.open.delete(key)
 }
 seal(){this.building=false;this.links.recent=null}
 // A light arm can overlap the cell that already owns its pole. Inspect
 // the immutable chain without opening a private array just to check it.
 appendOnce(key,item){
   let id=this.head(key);
   if(id<=0&&this.open.get(key)?.includes(item))return;
   while(id>0){
     const p=this.links.pages[(id-1)>>>13],k=(id-1)&8191;
     if(p.items[k]===item)return;
     id=p.links[k]
   }
   this.append(key,item)
 }
 append(key,item){
   // Non-grid keys are never truncated into a different physical cell.
   if(!this.building||key!==(key|0)){
     const list=this.get(key);
     if(list)list.push(item);else this.set(key,[item]);
     return
   }
   let pos=this.slot(key),i=this.slots[pos]-1;
   if(i<0){
     if(this.count*4>=this.slots.length*3){
       this.slots=new Uint32Array(this.slots.length*2);
       for(let k=0;k<this.count;k++){
         const old=this.rows[k>>>13][(k&8191)*2];
         this.slots[this.slot(old)]=k+1
       }
       pos=this.slot(key)
     }
     i=this.count++;this.slots[pos]=i+1;
     if(!(i&8191))this.rows.push(new Int32Array(16384));
     this.rows[i>>>13][(i&8191)*2]=key
   }
   const page=this.rows[i>>>13],j=(i&8191)*2+1,prior=page[j];
   if(prior<=0){
     const list=this.open.get(key);
     if(list){list.push(item);return}
     this.closed++
   }
   page[j]=this.links.add(prior,item)
 }
 // Walking and ray queries must not gradually unpack the whole map.
 // Cache immutable chains by their handle. Edits always get a private list.
 read(key){
   const id=this.head(key);
   if(id<=0)return this.open.get(key);
   const slot=id&8191;
   if(this.tag[slot]!==id){
     this.tag[slot]=id;this.cache[slot]=this.links.list(id)
   }
   return this.cache[slot]
 }
 get(key){
   const id=this.head(key);
   if(id<=0)return this.open.get(key);
   const result=this.links.list(id);
   this.set(key,result);return result
 }
 // A departing road or room can leave an otherwise unedited city cell.
 // Restore it only when the entire chain, including order, still matches.
 // A damaged or player-built neighbour therefore keeps its own list.
 restore(key,list){
   if(this.building||this.open.get(key)!==list)return;
   const i=this.slots[this.slot(key)]-1;
   if(i<0)return;
   const page=this.rows[i>>>13],j=(i&8191)*2+1;
   let id=-page[j];
   if(id<=0)return;
   for(let n=list.length-1;n>=0;n--){
     if(!id)return;
     const p=this.links.pages[(id-1)>>>13],k=(id-1)&8191;
     if(p.items[k]!==list[n])return;
     id=p.links[k]
   }
   if(id)return;
   page[j]=-page[j];this.closed++;this.open.delete(key)
 }
 editable(){return this.open.entries()}
 *keys(){
   for(let i=0;i<this.count;i++){
     const page=this.rows[i>>>13],j=(i&8191)*2;
     if(page[j+1])yield page[j]
   }
   for(const key of this.open.keys())if(!this.head(key))yield key
 }
 *entries(){for(const k of this.keys())yield [k,this.get(k)]}
 *values(){for(const k of this.keys())yield this.get(k)}
 [Symbol.iterator](){return this.entries()}
 forEach(fn,self){for(const [key,value] of this)fn.call(self,value,key,this)}
}
