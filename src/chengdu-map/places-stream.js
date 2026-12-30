 // Record only the final drawing primitives. Walking the authored scene
 // once still creates every hit volume, map label, lot, UV address and
 // repair range before the first frame. No game callback is replayed.
 let recordDetails=false;
 const awaiting=new Set(),residentDetails=new Set(),retiringDetails=new Set();
 const phoneView=()=>typeof MobileScene==='undefined'?null:MobileScene?.view;
 const BOX=1,POST=2,RING=3,ROD=4,LETTER=5,FACE=6,TRIANGLE=7;
 function detailPlan(){return {plan:[],rows:0,v:{length:0},i:{length:0}}}
 // Only the phone keeps distant plans after painting. Intern pairs of
 // words, so -0, the last bit of a coordinate and NaN payloads all survive.
 // Work space is shared by the synchronous writer, never retained per site.
 let detailBook;
 function packDetail(pages,length){
   const page=pages.at(-1);
   if(!phoneView()||!page||page.ids)return;
   if(!detailBook){
     const row=new Float64Array(16);
     detailBook={slots:new Uint16Array(4096),codes:new Uint16Array(2048),
       values:new Uint32Array(4096),row,words:new Uint32Array(row.buffer),spare:null}
   }
   const {slots,codes,values}=detailBook,src=new Uint32Array(page.buffer);
   slots.fill(0);
   let count=0;
   for(let i=0;i<length;i++){
     const a=src[2*i],b=src[2*i+1];
     let slot=Math.imul(a^b,0x9e3779b1)>>>20;
     while(slots[slot]){
       const p=2*(slots[slot]-1);
       if(values[p]===a&&values[p+1]===b)break;
       slot=(slot+1)&4095
     }
     if(!slots[slot]){
       values[count*2]=a;values[count*2+1]=b;
       slots[slot]=++count
     }
     codes[i]=slots[slot]-1
   }
   // At most 2,048 entries. One backing store covers the dictionary and
   // indices. A nearly unique page can cost less as plain doubles.
   const Type=count<=256?Uint8Array:Uint16Array;
   const bytes=count*8+length*Type.BYTES_PER_ELEMENT;
   if(bytes<length*8){
     const buffer=new ArrayBuffer(bytes);
     const bits=new Uint32Array(buffer,0,count*2),ids=new Type(buffer,count*8);
     bits.set(values.subarray(0,count*2));ids.set(codes.subarray(0,length));
     pages[pages.length-1]={bits,ids}
   }else{
     if(length===page.length)return;
     pages[pages.length-1]=page.slice(0,length)
   }
   detailBook.spare=page
 }
 function newDetailPage(){
   const spare=detailBook?.spare;
   if(spare)detailBook.spare=null;
   return spare?spare.fill(0):new Float64Array(2048)
 }
 // Survey measurements and damage panels need exact doubles, including
 // signed zeros. Share the writer, never a live page, with the detail plan.
 class PlaceRows{
   constructor(width){this.width=width;this.pages=[];this.size=0}
   append(...row){
     const n=this.size++,offset=(n&127)*this.width;
     if(!offset)this.pages.push(newDetailPage());
     const data=this.pages[this.pages.length-1];
     for(let i=0;i<row.length;i++)data[offset+i]=row[i];
     if((n&127)===127)this.finish(128);
     return n
   }
   finish(rows=this.size&127){
     if(!rows)return;
     packDetail(this.pages,rows*this.width);
     const page=this.pages.at(-1);
     if(page.ids)page.values=new Float64Array(page.bits.buffer,0,page.bits.length/2)
   }
   at(n,column){
     const page=this.pages[n>>>7],i=(n&127)*this.width+column;
     return page.ids?page.values[page.ids[i]]:page[i]
   }
 }
 const contactRows=new PlaceRows(10);
 class LandmarkContact{
   constructor(x,z,w,d,base,top,round,c,t,rx,rz){
     this.row=contactRows.append(x,z,w,d,base,top,c,t,rx,rz);
     this.round=round
   }
 }
 // Keep the original object for doors, roof slopes, parcel repairs and
 // seats. A fitted roof can override a dimension without editing its page.
 for(const [column,key] of ['x','z','w','d','base','top','c','t','rx','rz'].entries()){
   Object.defineProperty(LandmarkContact.prototype,key,{
     get(){return contactRows.at(this.row,column)},
     set(value){Object.defineProperty(this,key,{value,enumerable:true,writable:true,configurable:true})}
   })
 }
 function reserveDetail(quads,triangles,...row){
   const offset=(target.rows++&127)*16;
   if(!offset)target.plan.push(newDetailPage());
   const data=target.plan[target.plan.length-1];
   for(let i=0;i<row.length;i++)data[offset+i]=row[i];
   if(offset+16===2048)packDetail(target.plan,2048);
   target.v.length+=12*quads+9*triangles;
   target.i.length+=6*quads+3*triangles
 }
 function paintDetail(rows,start,end){
   for(let i=start;i<end;i++){
     let b=rows[i>>7],p=(i&127)*16;
     // Decode one primitive only. A frame can end inside this page.
     if(b.ids){
       const {ids,bits}=b,{row,words}=detailBook;
       for(let j=0;j<16;j++){
         const k=2*ids[p+j];
         words[2*j]=bits[k];words[2*j+1]=bits[k+1]
       }
       b=row;p=0
     }
     switch(b[p]){
       case BOX:box(b[p+1],b[p+2],b[p+3],b[p+4],b[p+5],b[p+6],b[p+7],b[p+8],b[p+9]);break;
       case POST:drum(b[p+1],b[p+2],b[p+3],b[p+4],b[p+5],b[p+6],b[p+7],b[p+8],b[p+9],b[p+10],b[p+11],b[p+12]);break;
       case RING:ring(b[p+1],b[p+2],b[p+3],b[p+4],b[p+5],b[p+6],b[p+7],b[p+8],b[p+9],b[p+10],b[p+11]);break;
       case ROD:rod([b[p+1],b[p+2],b[p+3]],[b[p+4],b[p+5],b[p+6]],b[p+7],b[p+8],b[p+9],b[p+10]);break;
       case LETTER:letter(b[p+1],b[p+2],b[p+3],b[p+4],b[p+5],b[p+6],b[p+7],b[p+8]);break;
       case FACE:case TRIANGLE:
         quad([b[p+1],b[p+2],b[p+3]],[b[p+4],b[p+5],b[p+6]],[b[p+7],b[p+8],b[p+9]],
           b[p]===FACE?[b[p+10],b[p+11],b[p+12]]:null,b[p+13],b[p+14]);break
     }
   }
 }
 // Switch back to the regular builder if a site needs its buffers now.
 function expandDetail(buf){
   const rows=buf.plan,n=buf.rows,prev=target,props=buf.props;
   buf.plan=null;Object.assign(buf,arrays(),{props});target=buf;
   try{paintDetail(rows,0,n)}finally{target=prev}
 }
 function detailMesh(site){
   const plan=site.detail,mesh=attach(plan,site.name+' · 近景');
   if(!mesh||!plan.plan)return mesh;
   if(plan.rows&127)packDetail(plan.plan,(plan.rows&127)*16);
   queueDetail({site,mesh,plan});
   return mesh
 }
 function queueDetail(job){
   const {site,mesh}=job;
   job.built=job.check=null;
   job.cursor=0;site.pending=job;
   awaiting.add(job);
   // A repair or a collapse can arrive before a remote detail is visible.
   // Keep the same mesh handle for the entire lifetime of the site. First
   // explicit geometry access commits its remaining rows before any edit.
   Object.defineProperty(mesh,'geometry',{configurable:true,get(){
     buildDetail(job,Infinity);return mesh.geometry
   }})
 }
 function buildDetail(job,end){
   const {site,mesh,plan}=job,rows=plan.plan,n=plan.v.length/3;
   const previous=model,dest=target;
   try{
     model=site;
     // These columns contain no measurements for placement or collision.
     // Write directly into the final-sized render buffers at float precision.
     target=job.buf??={v:new Column(Float32Array,3*n),c:new Column(Uint8Array,4*n),
        uv:new Column(Uint8Array,2*n),i:new Column(n>65535?Uint32Array:Uint16Array,plan.i.length)};
     while(job.cursor<plan.rows){
       const next=Math.min(job.cursor+16,plan.rows);
       paintDetail(rows,job.cursor,next);job.cursor=next;
       if(end!==Infinity&&performance.now()>=end)return
     }
     if(target.v.length!==plan.v.length||target.i.length!==plan.i.length)
       throw Error('Landmark detail span changed: '+site.name);
     const geo=geometry({v:target.v.data,c:target.c.data,uv:target.uv.data,i:target.i.data});
     Object.defineProperty(mesh,'geometry',{value:geo,writable:true,configurable:true});
     awaiting.delete(job);site.pending=null;scene.add(mesh);
     if(phoneView()){job.buf=null;job.built=geo;residentDetails.add(job);revisitDetails=true}
   }finally{model=previous;target=dest}
 }
 // Distance to the visibility threshold matters more than centre distance
 // for large campuses. Changing destination immediately changes priority.
 function distanceToDetail(s,x,z){return Math.hypot(s.x-x,s.z-z)-s.near}
 // A tile jump cancels unfinished distant work as well as already drawn
 // close-ups. Keep edited meshes (including remote multiplayer cuts) live.
 let lastDetailX=Infinity,lastDetailZ=Infinity,lastView,lastLight,nextTrim=0,revisitDetails=false;
 function trimDetails(x,z){
   const view=phoneView(),light=!!globalThis.parkMemorySaver;
   if(!view)return;
   // A remote repair or a respawn may finish while this player stands
   // still. Revisit distant edits even if we never cross a tile boundary.
   if(lastView===view&&lastLight===light&&Math.abs(x-lastDetailX)+Math.abs(z-lastDetailZ)<64){
     if(!revisitDetails&&!SurfacePages.revisit)return;
     const now=performance.now();
     if(now<nextTrim)return;
     nextTrim=now+1200
   }
   revisitDetails=false;
   lastDetailX=x;lastDetailZ=z;lastView=view;lastLight=light;
   SurfacePages.trim(x,z,view.retain);
   retiringDetails.clear();
   for(const job of awaiting)if(job.buf&&distanceToDetail(job.site,x,z)>view.retain)retiringDetails.add(job);
   for(const job of residentDetails)if(distanceToDetail(job.site,x,z)>view.retain)retiringDetails.add(job)
 }
 // Detail meshes have no second copy of the full arrays. Repaint just
 // sixteen stored primitives at a time into reusable local columns. The
 // indices are relative to this slice. Compare float words, not floats.
 let checkColumns;
 function equalRange(a,b,n,start,base=0){
   if(start+n>b.length)return false;
   for(let i=0;i<n;i++)if(a[i]+base!==b[start+i])return false;
   return true
 }
 function restoredDetail(job,end){
   const {mesh,site,plan}=job,g=mesh.geometry;
   if(g!==job.built)return false;
   if(!SurfacePages.changed(mesh))return true;
   if(!g.attributes||mesh.children.length||site.plots?.some(t=>t.lots.some(b=>b.down||b.near?.collapse)))return false;
   const {position:p,ink:c,uv}=g.attributes,I=g.index;
   const version=[p.version,c.version,uv.version,I.version].join('.');
   const n=plan.v.length/3;
   if(p.array.BYTES_PER_ELEMENT!==4||(p.array.byteOffset&3)||p.array.length!==3*n||
      c.array.length!==4*n||uv.array.length!==2*n||I.array.length!==plan.i.length)return false;
   if(!job.check||job.check.version!==version){
     job.check={version,row:0,vertices:0,indices:0,words:new Uint32Array(p.array.buffer,p.array.byteOffset,p.array.length)}
   }
   const q=job.check;
   if(q.rejected)return false;
   const previous=model,dest=target;
   try{
     model=site;
     const out=target=checkColumns??={v:new Column(Float32Array),c:new Column(Uint8Array),
       uv:new Column(Uint8Array),i:new Column(Uint32Array)};
     while(q.row<plan.rows){
       out.v.length=out.c.length=out.uv.length=out.i.length=0;
       const next=Math.min(q.row+16,plan.rows);
       paintDetail(plan.plan,q.row,next);
       if(out.words?.buffer!==out.v.data.buffer)out.words=new Uint32Array(out.v.data.buffer);
       const v=q.vertices;
       if(!equalRange(out.words,q.words,out.v.length,3*v)||
          !equalRange(out.c.data,c.array,out.c.length,4*v)||
          !equalRange(out.uv.data,uv.array,out.uv.length,2*v)||
          !equalRange(out.i.data,I.array,out.i.length,q.indices,v)){
         q.rejected=true;return false
       }
       q.row=next;q.vertices+=out.v.length/3;q.indices+=out.i.length;
       if(q.row<plan.rows&&performance.now()>=end)return null
     }
     return q.vertices===n&&q.indices===I.array.length
   }finally{model=previous;target=dest}
 }
 // Marking old pages is cheap. Driver disposal and re-arming the lazy
 // geometry getters belong after input, simulation and the visible draw.
 function recycle(x,z,end){
   const view=phoneView();
   if(!view)return;
   SurfacePages.recycle(x,z,view.retain,end);
   for(const job of retiringDetails){
     if(performance.now()>=end)return;
     retiringDetails.delete(job);
     if(distanceToDetail(job.site,x,z)<=view.retain)continue;
     if(job.site.pending){job.buf=null;job.cursor=0;continue}
     const mesh=job.mesh,geo=mesh.geometry;
     const clean=restoredDetail(job,end);
     if(clean===null){retiringDetails.add(job);return}
     if(!clean){revisitDetails=true;continue}
     mesh.visible=false;scene.remove(mesh);geo.dispose();
     residentDetails.delete(job);queueDetail(job)
   }
 }
 function approaching(x,z,margin=48){
   const view=phoneView();
   if(view){
     margin=Math.min(margin,view.prepare);
     if(typeof warmContacts==='function'&&warmContacts(x,z))return true;
     if(SurfacePages.needed(x,z,margin))return true
   }
   for(const {site} of awaiting)if(distanceToDetail(site,x,z)<margin)return true;
   return false
 }
 function pump(x,z,end,margin=Infinity,local=false){
   const view=phoneView();
   if(view){
     margin=Math.min(margin,view.prepare);
     if(typeof warmContacts==='function'&&warmContacts(x,z,end))return;
     if(SurfacePages.needed(x,z,margin,end,local))return
   }
   while(awaiting.size&&performance.now()<end){
     let next=null,best=margin;
     for(const job of awaiting){
       const d=distanceToDetail(job.site,x,z);
       if(d<best){best=d;next=job}
     }
     if(!next)return;
     buildDetail(next,end)
   }
 }
 function arrival(x,z,end=0,local=false){
   trimDetails(x,z);
   // Count precisely what pump can serve. A short profile must not wait
   // for a distant detail beyond its own preparation radius.
   const view=phoneView(),margin=local?0:Math.min(80,view?.prepare??80);
   if(end)pump(x,z,end,margin,local);
   let count=view?SurfacePages.needed(x,z,margin,0,local):0;
   if(view&&typeof warmContacts==='function')count+=warmContacts(x,z);
   for(const {site} of awaiting)if(distanceToDetail(site,x,z)<margin)count++;
   return count
 }
