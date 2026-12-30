// A restored Three renderer creates a new set of WebGL managers. r180 keeps
// the old managers' disposal callbacks on the JS objects. Let them release
// their own bindings while their original context is lost, before a resize
// or an unloaded district can pass obsolete names to the replacement.
function trackStreetResources(surface,glRenderer){
 const resources=new Set(),owned=new WeakMap();
 const weak=typeof WeakRef==='function';
 const collect=weak&&typeof FinalizationRegistry==='function'?
   new FinalizationRegistry(ref=>resources.delete(ref)):null;
 let recording=false;
 function forget(){
   const ref=owned.get(this);
   resources.delete(ref);owned.delete(this);
   collect?.unregister(ref);
   this.removeEventListener('dispose',forget)
 }
 function remember(item,add){
   const ref=weak?new WeakRef(item):item;
   owned.set(item,ref);resources.add(ref);
   collect?.register(item,ref,ref);
   add.call(item,'dispose',forget)
 }
 // Track first GPU use, including geometry that is later detached and
 // pooled. The game bundles its own Three classes. A separate portrait
 // renderer and objects that have never reached this renderer stay out.
 for(const type of [T.BufferGeometry,T.InstancedMesh,T.WebGLRenderTarget,
   T.CanvasTexture,T.DataTexture,T.DepthTexture]){
   const p=type.prototype,add=p.addEventListener;
   p.addEventListener=function(name,listener){
     add.call(this,name,listener);
     if(recording&&name==='dispose'&&!owned.has(this))remember(this,add)
   }
 }
 for(const name of ['render','compile','initTexture','initRenderTarget',
   'setRenderTarget','copyTextureToTexture','copyFramebufferToTexture']){
   const call=glRenderer[name];
   if(!call)continue;
   glRenderer[name]=function(){
     const previous=recording;recording=true;
     try{return call.apply(this,arguments)}finally{recording=previous}
   }
 }
 surface.addEventListener('webglcontextlost',()=>{
   // A target also releases its depth texture. The disposal callback
   // removes both from this set. The next upload registers them again.
   for(const ref of resources){
     const object=weak?ref.deref():ref;
     if(object)object.dispose();
     else resources.delete(ref)
   }
 })
}
