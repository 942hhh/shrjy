// Pre-rasterise the paint combinations used by the HUD and phone.
// Rounded gradients at subpixel coordinates compile different compositing
// shaders from flat or integer-aligned panels on a fresh Chromium profile.
// Use one alpha step to prevent culling during the cover. These are inert
// paint samples only, with no text, controls, listeners or saved state.
function warmPanels(){
 const palette=document.createElement('div');palette.inert=true;palette.setAttribute('aria-hidden','true');
 palette.style.cssText='position:fixed;z-index:1100;left:20px;bottom:20px;display:flex;gap:4px;opacity:.004;pointer-events:none;flex-wrap:wrap;contain:layout;width:min(90vw,460px)';
 for(const style of [
  'background:var(--hudColor);box-shadow:var(--plateShadow)',
  'width:90.25px;border-color:#ffe494;border-radius:6px;background:var(--ui-primary);box-shadow:var(--ui-lift);transform:translateX(-.5px)',
  'width:94.75px;height:39.25px;background:linear-gradient(120deg,#624b42,#8a7065 65%,#605454);border:6px solid #0b0d11;border-radius:26.5px 26.5px 0 0;box-shadow:0 0 0 2px #87909b,0 0 0 3px #42434a,0 -5px 16px #00131e45',
  'width:5.75px;height:5.75px;border:none;border-radius:50%;background:radial-gradient(closest-side at 38% 36%,#4a5689,#151526 63%,#0d0c17);box-shadow:0 0 1px #959fbe77',
  // Desktop wallpaper uses a multi-stop gradient inside a round clip.
  // Keep the fill square inside it, as in the phone's SVG background.
  'width:45.3px;height:33.4px;border:none;border-radius:0;clip-path:inset(0 round 8.2px);background:linear-gradient(154deg,#554238,#bb885c 31%,#e4d8bd 48%,#78554a 82%,#302b36)'
 ]){
  const p=document.createElement('i');p.style.cssText='width:72px;height:34px;border:1px solid #fff2;border-radius:8px;background:#0c1d2aad;'+style;palette.appendChild(p)
 }
 document.body.appendChild(palette);StreetStart.built.then(()=>palette.remove())
}

// A completed KHR link can still leave the first material query behind
// other shader work. Resolve ready programs a slice at a time. A broken
// extension falls back to the ordinary draw, never to a fake ready event.
async function finishPrograms(){
 if(typeof warmMapBase==='function')warmMapBase();
 if(!renderer.extensions.has('KHR_parallel_shader_compile'))return;
 const limit=performance.now()+1500;
 renderer.getContext().flush();
 while(!document.hidden&&performance.now()<limit){
   const list=renderer.info.programs;
   if(!list?.some(p=>p.program&&!completedLinks.has(p)))return;
   primeProgram();
   await new Promise(done=>setTimeout(done,8))
 }
}

// Drain a burst of uploads without a blocking GPU wait. On a lost context,
// background tab or slow driver, let the existing recovery path take over.
async function settleGraphics(ms){
 if(document.hidden)return;
 const generation=StreetGraphics.generation;
 const gl=renderer.getContext(),ticket=gl.fenceSync?.(gl.SYNC_GPU_COMMANDS_COMPLETE,0);
 if(!ticket)return;
 try{
   gl.flush();
   const until=performance.now()+ms;
   while(!document.hidden&&generation===StreetGraphics.generation&&performance.now()<until&&gl.clientWaitSync(ticket,0,0)===gl.TIMEOUT_EXPIRED)
     await new Promise(done=>setTimeout(done,8))
 }finally{if(generation===StreetGraphics.generation)gl.deleteSync(ticket)}
}

// Understory has painted the final tree layer. Keep gameplay on the
// original 2 m grid. Only the distant colour layer needs to survive for
// uploads and context restoration. Nearby lane tiles are independent.
async function shrinkRoadMap(tex){
 const small=document.createElement('canvas');
 small.width=roadTexture.width/2;small.height=roadTexture.height/2;
 try{
   const g=small.getContext('2d',{alpha:false,willReadFrequently:true});
   if(!g){small.width=0;return false}
   await StreetStart.slice(PebbleSpots.bake());
   g.drawImage(roadTexture,0,0,small.width,small.height)
 }catch{
   // Keep the original for banded upload and a fresh mask read.
   small.width=0;return false
 }
 tex.image=small;tex.needsUpdate=true;
 roadTexture.width=0;
 return true
}

// Allocate the complete mip chain but upload the 4K CPU canvas a narrow
// band at a time. Preserve the source for context restore. The last copy
// alone generates the final mip chain. Texture rows run bottom to top.
async function uploadDistrict(tex,read=null,valid=()=>true){
 const image=tex.image,w=image?.width,h=image?.height;
 if(!tex.isCanvasTexture||!tex.flipY||!tex.generateMipmaps||!tex.source?.dataReady||
    w*h<3800000||max(w,h)>renderer.capabilities.maxTextureSize||!renderer.copyTextureToTexture)
   return renderer.initTexture(tex);
 const canvas=document.createElement('canvas');canvas.width=w;canvas.height=192;
 const g=canvas.getContext('2d',{willReadFrequently:true});
 if(!g)return renderer.initTexture(tex);
 const strip=new T.CanvasTexture(canvas);
 try{
   // During allocation there are no pixels to filter yet. Explicit
   // level dimensions keep storage complete without generating a blank
   // chain. Release the descriptors before any yield or source copy.
   const levels=tex.mipmaps,empty=Array.isArray(levels)&&levels.length===0;
   tex.source.dataReady=false;
   try{
     if(empty){
       tex.generateMipmaps=false;
       tex.mipmaps=[image];
       for(let a=w,b=h;a>1||b>1;){
         a=max(1,a>>1);b=max(1,b>>1);
         tex.mipmaps.push({width:a,height:b})
       }
     }
     renderer.initTexture(tex)
   }finally{
     tex.source.dataReady=true;
     if(empty){tex.mipmaps=levels;tex.generateMipmaps=true}
   }
   for(let y=0;y<h;){
     if(!valid())return;
     const rows=min(192,h-y);
     if(rows!==canvas.height)canvas.height=rows;
     g.globalCompositeOperation='copy';g.drawImage(image,0,y,w,rows,0,0,w,rows);
     read?.(g,y,rows);
     // A device reset may start another upload while this one yields.
     // Never leave a partially copied texture's flags on the shared source.
     y+=rows;tex.generateMipmaps=y===h;
     try{renderer.copyTextureToTexture(strip,tex,null,{x:0,y:h-y})}
     finally{tex.generateMipmaps=true}
     await StreetStart.yieldToUI()
   }
 }catch{
   // A device may expose canvas upload but reject copying subimages.
   if(!valid())return;
   tex.generateMipmaps=true;tex.needsUpdate=true;renderer.initTexture(tex)
 }finally{strip.dispose();tex.generateMipmaps=true}
}
