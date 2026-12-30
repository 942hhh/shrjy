// Most landmark faces reuse coordinates, colours and UVs from the previous
// few quads. Store a one-byte distance to an identical 32-bit word, or a
// literal. Indices are consecutive apart from short jumps between triangles.
// Keep these pages local: a shot or a repair may need a synchronous read.
const SurfacePages=(()=>{
 const recent=new Uint32Array(8192),pages=new Set(),retiring=new Set(),stride=32768;
 // Reuse only synchronous encoder work. Deferred geometry and draw calls
 // must never hold a view into the next site's temporary columns.
 const outlines=new WeakMap();
 let idsWork,indexWork,tagsWork,codesWork,revisit=false;
 function finish(){idsWork=indexWork=tagsWork=codesWork=null}
 // Re-index only the vertices used by the distant pass. A skyline view
 // must not inflate and upload a whole campus just to show its roofs.
 function outline(g){
   const kept=indexWork||new Column(Uint32Array);
   kept.length=0;
   broadFaces(g,kept);
   indexWork=kept.data.length<=262144?kept:null;
   const src=g.attributes,count=src.position.count;
   let ids;
   if(count>262144)ids=new Uint32Array(count);
   else{
     if(!idsWork||idsWork.length<count)idsWork=new Uint32Array(Math.ceil(count/8192)*8192);
     ids=idsWork.subarray(0,count);ids.fill(0)
   }
   let n=0;
   for(let i=0;i<kept.length;i++){
     const old=kept.data[i];
     kept.data[i]=(ids[old]||=++n)-1
   }
   const result=new T.BufferGeometry();
   for(const name in src){
     const {array,itemSize,normalized}=src[name],data=new array.constructor(n*itemSize);
     for(let i=0;i<ids.length;i++)if(ids[i]){
       const from=i*itemSize,to=(ids[i]-1)*itemSize;
       for(let j=0;j<itemSize;j++)data[to+j]=array[from+j]
     }
     result.setAttribute(name,new T.BufferAttribute(data,itemSize,normalized))
   }
   result.setIndex(new T.BufferAttribute(kept.pack(n>65535?Uint32Array:Uint16Array),1));
   result.boundingSphere=g.boundingSphere;
   // The compact skyline of a single large campus can still be several
   // MiB. Keep the exact vertices offline until the first distant view.
   if(n>=2048){
     const fields=encodeFields(result);
     if(fields.length){
       const page={fields};outlines.set(result,page);defer(page)
     }
   }
   return result
 }
 function readyOutline(site,end){
   const page=outlines.get(site.distant);
   return !page||!page.cold||restore(page,end)
 }
 function resident(page){return !!(page&&(!page.cold||page.cursor||page.fields[0].result))}
 function cancel(page){
   page.cursor=0;
   for(const f of page.fields)f.result=f.words=null
 }
 // BufferAttribute.version counts uploads. A successful repair increments
 // it too. Acknowledge a new version only after an exact comparison with
 // the original data, without changing Three's upload counters.
 const verified=new WeakMap();
 function edited(a){return !!a.version&&verified.get(a)!==a.version}
 function changed(mesh){
   const g=mesh.geometry;
   return mesh.children.length||edited(g.index)||edited(g.attributes.position)||edited(g.attributes.ink)||edited(g.attributes.uv)
 }
 function discardOutline(site,edited=true){
   const page=outlines.get(site.distant);
   if(site.outline){
     scene.remove(site.outline);site.outline.geometry.dispose();site.outline=null
   }
   if(edited)site.distant=null;
   if(page){
     if(page.cold)cancel(page);else defer(page)
   }
 }
 // Long runs of identical triangle deltas and repeating face layouts
 // used to keep one tag per vertex component across the whole city.
 // Encode literals and short back-references independently per slice.
 // The decoder can still yield or be abandoned at any slice boundary.
 const decoded=new Uint8Array(stride);
 function reduceTags(tags,bytes){
   const n=tags.length;
   if(n<1024)return tags;
   const view=new DataView(tags.buffer,tags.byteOffset,n);
   recent.fill(0);
   let p=0;
   for(let base=0;base<n;base+=stride){
     const stop=Math.min(base+stride,n);
     let header=-1;
     for(let i=base;i<stop;){
       if(p+2>n*.88)return tags;
       const key=Math.imul(tags[i]<<16|tags[i+1]<<8|tags[i+2],0x9e3779b1)>>>19;
       const j=recent[key]-1;
       recent[key]=i+1;
       let len=0;
       if(j>=base&&i-j<=255){
         const limit=Math.min(131,stop-i);
         while(len+4<=limit&&view.getUint32(i+len)===view.getUint32(j+len))len+=4;
         while(len<limit&&tags[i+len]===tags[j+len])len++
       }
       if(len>=4){
         header=-1;bytes[p++]=128+len-4;bytes[p++]=i-j;
         i+=len
       }else{
         if(header<0||bytes[header]===127){header=p++;bytes[header]=0}
         else bytes[header]++;
         bytes[p++]=tags[i++]
       }
     }
   }
   return bytes.slice(0,p)
 }
 function readSlice(tags,p,count){
   for(let i=0;i<count;){
     const code=tags[p++];
     if(code<128){
       const end=i+code+1;
       while(i<end)decoded[i++]=tags[p++]
     }else{
       const end=i+code-128+4,back=tags[p++];
       while(i<end){decoded[i]=decoded[i-back];i++}
     }
   }
   return p
 }
 function pack(array,index){
   const n=array.length;
   // Preserve the last UV pair of a mesh with an odd number of vertices.
   const words=index?array:new Uint32Array(array.buffer,array.byteOffset,array.byteLength>>>2);
   const tail=index||!(array.byteLength&3)?null:new Uint8Array(array.buffer,array.byteOffset+words.byteLength,array.byteLength&3).slice();
   const reuse=words.length<=524288;
   if(reuse&&(!tagsWork||tagsWork.length<words.length)){
     const capacity=Math.ceil(words.length/stride)*stride;
     tagsWork=new Uint8Array(capacity);codesWork=new Uint8Array(capacity)
   }
   const tags=reuse?tagsWork.subarray(0,words.length):new Uint8Array(words.length);
   let literals=0;
   if(index){
     let previous=0;
     for(let i=0;i<n;i++){
       const value=words[i],delta=value-previous+128;
       if(delta>0&&delta<256)tags[i]=delta;else{tags[i]=0;literals++}
       previous=value
     }
   }else{
     recent.fill(0);
     for(let i=0;i<words.length;i++){
       const word=words[i],key=Math.imul(word^(word>>>16),0x9e3779b1)>>>19,j=recent[key]-1;
       if(j>=0&&i-j<256&&words[j]===word)tags[i]=i-j;
       else{tags[i]=0;literals++}
       recent[key]=i+1
     }
   }
   if(tags.length+literals*words.BYTES_PER_ELEMENT>=array.byteLength*.88)return null;
   const raw=new words.constructor(literals);
   if(literals)for(let i=0,j=0;i<tags.length;i++)if(!tags[i])raw[j++]=words[i];
   const codes=reduceTags(tags,reuse?codesWork:new Uint8Array(tags.length));
   return {Type:array.constructor,n,index,tags:reuse&&codes===tags?tags.slice():codes,length:tags.length,raw,tail}
 }
 function unpack(field,end){
   const {Type,n,index,tags,length,raw,tail}=field;
   // Returning before the next collection need not allocate and decode
   // the same array twice. An expired reference always uses the page.
   if(field.prior){
     field.result=field.prior.deref();field.prior=null;
     if(field.result)return true
   }
   if(!field.result){
     const result=field.result=new Type(n);
     field.words=index?result:new Uint32Array(result.buffer,0,length);
     field.i=field.j=field.cursor=0
   }
   const words=field.words,packed=tags.length!==length;
   let i=field.i,j=field.j;
   while(i<length){
     const stop=Math.min(i+stride,length),offset=packed?i:0;
     if(packed)field.cursor=readSlice(tags,field.cursor,stop-i);
     const rows=packed?decoded:tags;
     if(index){
       let v=i?words[i-1]:0;
       for(;i<stop;i++)words[i]=v=rows[i-offset]?v+rows[i-offset]-128:raw[j++]
     }else for(;i<stop;i++)words[i]=rows[i-offset]?words[i-rows[i-offset]]:raw[j++];
     if(i<length&&performance.now()>=end){field.i=i;field.j=j;return false}
   }
   if(tail?.length)new Uint8Array(field.result.buffer,words.byteLength).set(tail);
   return true
 }
 // The live prefix doubles as the dictionary for back references. Every
 // preceding word has already matched. No second campus-sized array is
 // needed even if a remote repair touches the final vertex of a mesh.
 function compare(f,end){
   const {attr,Type,n,index,tags,length,raw,tail}=f,a=attr.array;
   if(a.constructor!==Type||a.length!==n||(!index&&(a.byteOffset&3)))return false;
   if(!f.check||f.check.version!==attr.version||f.check.array!==a){
     f.check={array:a,version:attr.version,i:0,j:0,p:0,
       words:index?a:new Uint32Array(a.buffer,a.byteOffset,length)}
   }
   const q=f.check,{words}=q,packed=tags.length!==length;
   let i=q.i,j=q.j;
   while(i<length){
     const stop=Math.min(i+stride,length),offset=packed?i:0;
     if(packed)q.p=readSlice(tags,q.p,stop-i);
     const codes=packed?decoded:tags;
     for(;i<stop;i++){
       const c=codes[i-offset];
       const expected=c?(index?(i?words[i-1]:0)+c-128:words[i-c]):raw[j++];
       if(words[i]!==expected)return false
     }
     if(i<length&&performance.now()>=end){q.i=i;q.j=j;return null}
   }
   if(tail?.length){
     const extra=new Uint8Array(a.buffer,a.byteOffset+words.byteLength,tail.length);
     for(let i=0;i<tail.length;i++)if(extra[i]!==tail[i])return false
   }
   return true
 }
 function restored(job,end){
   const {mesh,site}=job;
   if(mesh.children.length||mesh.geometry!==job.geometry)return false;
   if(!changed(mesh))return true;
   if(mesh.cityProps?.some(o=>o.dead)||site?.plots?.some(t=>t.lots.some(b=>b.down||b.collapse)))return false;
   for(const f of job.fields)if(edited(f.attr)){
     if(f.rejected===f.attr.version)return false;
     const same=compare(f,end);
     if(same===null)return null;
     f.check=null;
     if(!same){f.rejected=f.attr.version;return false}
     verified.set(f.attr,f.attr.version)
   }
   // An unencoded custom attribute with an unrecognised edit stays live.
   return !changed(mesh)
 }
 // Keep the original BufferAttribute objects. Distant street props and
 // contact spans hold these handles even when the GPU has no resident copy.
 function restore(job,end){
   for(;job.cursor<job.fields.length;job.cursor++){
     const f=job.fields[job.cursor];
     if(!unpack(f,end))return false
   }
   for(const f of job.fields){
     Object.defineProperty(f.attr,'array',{configurable:true,writable:true,value:f.result});
     f.result=f.words=null
   }
   job.cold=false;
   // A previously broken street prop can edit its indices during mount,
   // before the mesh is registered for streaming.
   if(job.mesh){
     if(!job.mesh.parent)scene.add(job.mesh);
     revisit=true
   }
   return true
 }
 function release(job,initial=false){
   const g=job.mesh.geometry;
   if(changed(job.mesh))return;
   scene.remove(job.mesh);g.dispose();
   // Never hold a strong cache of discarded CPU buffers or retain the
   // whole city's first build. Only a previously visited page may recur.
   if(!initial&&typeof WeakRef==='function'){
     for(const f of job.fields)f.prior=new WeakRef(f.attr.array)
   }
   if(!job.cold)defer(job)
 }
 function defer(job){
   job.cold=true;job.cursor=0;
   for(const f of job.fields)Object.defineProperty(f.attr,'array',{configurable:true,get(){
     restore(job,Infinity);return f.attr.array
   }})
 }
 function encodeFields(g){
   const fields=[];
   for(const a of [g.index,g.attributes.position,g.attributes.ink,g.attributes.uv]){
     const f=pack(a.array,a===g.index);
     if(f){f.attr=a;fields.push(f)}
   }
   return fields
 }
 function encode(g,site){
   const fields=encodeFields(g);
   if(!fields.length)return;
   const distant=site&&site.far<9070&&hasOutline(site)?outline(g):null;
   return {fields,distant}
 }
 // Pack each finished site while its source is still local. The material
 // atlas, destructible contacts and mesh order still depend on the complete
 // survey, so register them later in the usual attachment pass.
 const prepared=new WeakMap();
 function prepare(buf,site){
   if(buf.plan||!buf.i.length||buf.v.byteLength<32768)return buf;
   const g=geometry(buf),job=encode(g,site);
   if(buf.writer){
     // A field with mostly distinct values can keep its raw representation.
     // Copy only those fields, including the case that none compressed.
     for(const attr of [g.index,g.attributes.position,g.attributes.ink,g.attributes.uv]){
       if(!job?.fields.some(f=>f.attr===attr))attr.array=attr.array.slice()
     }
     recycleColumns(buf.writer)
   }else if(!job)return buf;
   if(job){defer(job);prepared.set(g,job)}
   return {geometry:g,props:buf.props}
 }
 const shortView=()=>!!globalThis.parkMemorySaver||
   typeof phoneView==='function'&&phoneView()?.roads<=1072;
 // The mobile budget can come online between survey and attachment.
 // Preserve original prop spans before mount applies the room snapshot.
 function beforeMount(site){
   const prop=(buf,s)=>buf.props&&!buf.geometry?prepare(buf,s):buf;
   site.base=prop(site.base,site);site.detail=prop(site.detail);
   const groves=site.uestc?.groves;
   if(groves)for(let j=0;j<groves.length;j++)groves[j]=prop(groves[j])
 }
 function stage(mesh,x,z,range,near,site){
   if(!mesh)return;
   const g=mesh.geometry;
   let job=prepared.get(g);
   if(job)prepared.delete(g);
   if(!job&&changed(mesh))return;
   if(!job){
     if(g.attributes.position.array.byteLength<32768)return;
     job=encode(g,site);
     if(!job)return
   }
   if(job.distant){
     // A damaged base needs its current geometry from the first draw.
     // Keep the intact proxy private until retirement verifies a repair.
     if(!changed(mesh))site.distant=job.distant;
     // Only shrink the residency of a complete base with a usable proxy.
     // Keep the original visibility and contact ranges, plus a runway
     // beyond both the close-up threshold and the site's furthest corner.
     // Forest visibility follows its campus base, including edge groves.
     if(job.distant.index.count&&!site.uestc?.groves?.length){
       const edge=Math.max(near,Math.hypot(site.w,site.d));
       job.shortRange=Math.min(range,Math.max(1000,edge+240));
       job.normalRange=Math.min(range,Math.max(1350,edge+320));
       range=shortView()?job.shortRange:job.normalRange
     }
   }
   Object.assign(job,{mesh,geometry:g,x,z,range,near,site});
   pages.add(job);release(job,true)
 }
 function track(s){
   stage(s.base,s.x,s.z,s.far,s.near,s);
   if(!s.pending)stage(s.detail,s.x,s.z,s.near,s.near);
   for(const mesh of s.uestc?.groves||[]){
     const {center,radius}=mesh.geometry.boundingSphere;
     stage(mesh,center.x,center.z,1750+radius,radius+40)
   }
 }
 function trim(x,z,margin){
   retiring.clear();revisit=false;
   const short=shortView();
   for(const job of pages){
     if(job.shortRange)job.range=short?job.shortRange:job.normalRange;
     const d=(x-job.x)**2+(z-job.z)**2;
     if(d>(job.range+margin)**2&&(resident(job)||job.site&&d>(9070+margin)**2&&
         (job.site.outline||resident(outlines.get(job.site.distant)))))retiring.add(job)
   }
 }
 function recycle(x,z,margin,end){
   for(const job of retiring){
     if(performance.now()>=end)return;
     const d=(x-job.x)**2+(z-job.z)**2;
     const s=job.site;
     // A live cut pins the source, never its disposable skyline.
     if(s&&d>(9070+margin)**2)discardOutline(s,false);
     if(!job.cold&&d>(job.range+margin)**2){
       const clean=restored(job,end);
       if(clean===null)return;
       if(!clean){retiring.delete(job);revisit=true;continue}
       // A broken base can have its own temporary skyline. Replace it
       // with the original proxy only when every channel is clean again.
       if(s&&job.distant&&!s.distant){
         s.distant=job.distant
       }
       if(s?.outline&&s.distant&&s.outline.geometry!==s.distant){
         // Verification and decoding can span different idle frames.
         // Keep drawing the repaired temporary surface until the exact
         // original is ready, then swap it in on the same scene node.
         if(s.outline.visible&&d<9070**2){
           if(!readyOutline(s,end))return;
           s.outline.geometry.dispose();s.outline.geometry=s.distant;
           outlineSources.delete(s.outline)
         }else discardOutline(s,false)
       }
     }
     // Don't remove the current surface until the replacement is ready.
     // A long jump can abandon an unfinished decode without drawing it.
     if(!job.cold&&s&&job.range<s.far&&d>(job.range+margin)**2&&d<s.far*s.far&&
        s.distant?.index.count&&!readyOutline(s,end))return;
     retiring.delete(job);
     if(d<=(job.range+margin)**2)continue;
     if(!job.cold){
       release(job);
       // The old base can leave while still in view. Hand it directly
       // to its precomputed outline, even if other silhouettes are queued.
       if(job.cold&&s&&job.range<s.far&&d<s.far*s.far&&s.distant?.index.count){
         if(!s.outline)silhouette(s);
         s.outline.visible=true
       }
     }
     else if(resident(job))cancel(job)
   }
 }
 function needed(x,z,margin,end=0,local=false){
   let count=0;
   for(const job of pages)if(job.cold&&(x-job.x)**2+(z-job.z)**2<((local?job.near:job.range)+margin)**2){
     if(!end||performance.now()>=end||!restore(job,end))count++
   }
   return count
 }
 return {prepare,track,trim,needed,changed,discardOutline,recycle,readyOutline,finish,beforeMount,
   get revisit(){return revisit},get retiring(){return retiring.size}}
})();
