// Keep the original draw order and the physical part IDs. On a phone a
// cold part only needs the start and length of its consecutive draw rows.
// A caller that edits a row or splices the list gets an ordinary Array
// and independent, mutable handles. No generation callback is replayed.
class MobilePart{
 constructor(b,type,x,y,z,w,h,d,color,l,solid){
   this.b=b;this.type=type;this.color=color;this.l=l;this.solid=solid;
   // The first draw usually repeats the contact centre and dimensions.
   // Share their exact doubles, not the editable matrix or the live pose.
   const i=this.baseOffset=reserveDraw(6),a=(this.basePage=drawPage).ids;
   a[i]=drawValue(x);a[i+1]=drawValue(y);a[i+2]=drawValue(z);
   a[i+3]=drawValue(w);a[i+4]=drawValue(h);a[i+5]=drawValue(d);
   this.dead=this.falling=false;this.drawSpan=0;this.test=-1;
   this.drawEpoch=mobileDraws.epoch
 }
 get draw(){
   if(typeof this.drawSpan==='number')this.drawSpan=this.drawEpoch===mobileDraws.epoch?mobileDraws.expand(this.drawSpan):[];
   return this.drawSpan
 }
 set draw(rows){this.drawSpan=rows}
}
for(const [i,key] of ['x','y','z','w','h','d'].entries()){
 Object.defineProperty(MobilePart.prototype,key,{
   get(){const page=this.basePage;return page.values[page.ids[this.baseOffset+i]]},
   set(value){Object.defineProperty(this,key,{value,enumerable:true,writable:true,configurable:true})}
 })
}
const mobileDraws=globalThis.parkMobileDevice?(()=>{
 const pages=[],batches=[],indices=new Map(),values=[];
 let cursor=0,epoch=0,writing=false,reader;
 function begin(){
   epoch++;indices.clear();pages.length=batches.length=values.length=cursor=0;
   // Finalise the old page before reusing the writer for a new city.
   if(drawPage)drawPage.values=drawValues.slice(0,drawCount);
   drawPage=reader=null;writing=true
 }
 function store(o,row){
   const span=o?.drawSpan??0,n=span&255;
   // Leave non-sequential or mixed-material parts in the existing format.
   if(!writing||o&&o.drawEpoch!==epoch||n===255||n&&(span>>>8)+n!==cursor||cursor>=0xffffff||
      !(row instanceof CompactDraw)||!row.size||!row.B.frames||
      row.k>=1048576||row.c!==(row.c&0xffffff)||row.t!==(row.t&0xffff))return false;
   const {B,k,c,t,source,code}=row;
   let batch=indices.get(B);
   if(batch===undefined){batch=batches.push(B)-1;indices.set(B,batch)}
   const page=source.page??=values.push(source)-1;
   if(batch>=16||page>=32768)return false;
   // 20 slot + 4 batch + 16 material + 24 colour bits. The final word
   // addresses a page of exact doubles and the original 17-bit transform.
   const id=cursor++,i=(id&4095)*3;
   const data=pages[id>>>12]??=new Uint32Array(4096*3);
   data[i]=k|(batch<<20)|(t<<24);
   data[i+1]=c|((t>>>8)<<24);
   data[i+2]=(page<<17)|code;
   B.frames[k]=id+1;
   if(o)o.drawSpan=n?span+1:id*256+1;
   return true
 }
 // A read-only row is valid only until the next read. The render path
 // unpacks it directly into the visible instance buffer.
 function read(id,fresh=false){
   const data=pages[id>>>12],i=(id&4095)*3;
   const p=data[i],q=data[i+1],v=data[i+2];
   const r=fresh?Object.create(CompactDraw.prototype):reader??=Object.create(CompactDraw.prototype);
   r.B=batches[(p>>>20)&15];r.k=p&0xfffff;
   r.c=q&0xffffff;r.t=(p>>>24)|((q>>>24)<<8);
   r.source=values[v>>>17];r.code=v&0x1ffff;
   return r
 }
 function expand(span){
   const n=span&255,rows=new Array(n);
   for(let j=0,id=span>>>8;j<n;j++,id++){
     const r=rows[j]=read(id,true);
     // A reused or edited slot still has its own current transform.
     if(r.B.frames[r.k]===id+1)r.B.frames[r.k]=r
   }
   return rows
 }
 function seal(){writing=false}
 return {begin,store,read,expand,seal,get writing(){return writing},get epoch(){return epoch}}
})():null;
function rowCount(o){
 if(typeof o.drawSpan!=='number')return o.draw.length;
 return o.drawEpoch===mobileDraws.epoch?o.drawSpan&255:0
}
function readDraw(o,i){
 if(typeof o.drawSpan!=='number')return o.draw[i];
 if(o.drawEpoch===mobileDraws.epoch&&i<(o.drawSpan&255))return mobileDraws.read((o.drawSpan>>>8)+i)
}
