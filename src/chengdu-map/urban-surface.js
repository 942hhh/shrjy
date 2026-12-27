 // A single, immutable R8 atlas takes the place of the old 1024² RGBA
 // tint. CPU and GPU use the same four quadrants, texel centres and joins.
 // There is no dependency on visible terrain, loaded houses or the camera.
 const groundCover=(()=>{
   const size=1024,count=size*size;
   const tint=[32,24,4,64,178,213,250];
   let bytes;
   function prepare(){
     if(bytes)return;
     const data=new Uint8Array(count*4),src=atob(urbanGround);
     let pos=0;
     // Load in row order. The first two squares share the upper half.
     for(let j=0;j<src.length;j++){
       const key=src.charCodeAt(j),value=tint[key>>5];
       let n=key&31;
       if(n===31){
         let shift=0,b;
         do{
           b=src.charCodeAt(++j);n+=(b&127)<<shift;shift+=7;
           if(shift>28||!Number.isInteger(b))throw Error('Invalid urban ground run')
         }while(b&128)
       }
       if(!n||value===undefined||pos+n>3*count)throw Error('Invalid urban ground cover');
       while(n){
         const i=pos%size,z=(pos%count-i)/size,k=pos>=2*count?2*count:pos>=count?size:0;
         const first=k+z*2048+i,len=Math.min(n,size-i);
         if(len>6)data.fill(value,first,first+len);
         else for(let p=first;p<first+len;p++)data[p]=value;
         n-=len;pos+=len
       }
     }
     if(pos!==3*count)throw Error('Incomplete urban ground cover');
     // Keep the old 16 m land-use survey in the fourth quarter. Fill only
     // its unknown cells from the new cover. Protected banks win either way.
     const west=atob(piduGround),tones=[0,4,32,64,178,213,178,213,250,213,178,250,178];
     pos=0;
     for(let j=0;j<west.length;j++){
       const key=west.charCodeAt(j),n=(key&15)||16+west.charCodeAt(++j);
       const value=tones[key>>4];
       for(let end=pos+n;pos<end;pos++){
         const col=pos&1023,row=pos>>10,x=col*16-24568,z=row*16-32760;
         const inner=x>=-16384&&z>=-30720;
         const central=x>=-8960&&z>=-21120;
         const base=central?2*count+((x+8960)>>4)+((z+21120)>>4)*2048:
           inner?1024+((x+16384)>>5)+((z+30720)>>5)*2048:
           Math.floor((x+36864)/72)+Math.floor((z+47104)/72)*2048;
         const fallback=data[base];
         data[2*count+size+row*2048+col]=fallback===24||!value?fallback:value
       }
     }
     if(pos!==count)throw Error('Incomplete Pidu ground cover');
     bytes=data
   }
   function pixel(offset,u,v){
     const x=Math.max(0,Math.min(1022.9999,u-.5)),z=Math.max(0,Math.min(1022.9999,v-.5));
     const i=x|0,j=z|0,k=offset+i+j*2048;
     const a=bytes[k]+(x-i)*(bytes[k+1]-bytes[k]);
     const b=bytes[k+2048]+(x-i)*(bytes[k+2049]-bytes[k+2048]);
     return a+(z-j)*(b-a)
   }
   function mainGrid(x,z){
     const u=(x+8960)/16,v=(z+21120)/16;
     const inner=Math.min(u,v,1024-u,1024-v);
     if(inner>=6)return pixel(2097152,u,v);
     const a=(x+16384)/32,b=(z+30720)/32;
     const edge=Math.min(a,b,1024-a,1024-b);
     let c=edge>=3?0:pixel(0,(x+36864)/72,(z+47104)/72);
     if(edge>0)c+=(pixel(1024,a,b)-c)*Math.min(1,edge/3);
     if(inner>0)c+=(pixel(2097152,u,v)-c)*inner/6;
     return c
   }
   function sample(x,z){
     if(!bytes)prepare();
     const a=(x+24576)/16,b=(z+32768)/16;
     const edge=Math.min(a,b,1024-a,1024-b);
     if(edge<=0)return mainGrid(x,z);
     const w=pixel(2098176,a,b);
     return edge>=4?w:w+(mainGrid(x,z)-w)*(1-edge/4)
   }
   function material(x,z){
     if(!plain(x,z)||!inBounds(x,z))return null;
     const code=sample(x,z);
     return code<127.5?null:code<196?'concrete':'stone'
   }
   function atlas(){
     prepare();
     const cover=new T.DataTexture(bytes,2048,2048,T.RedFormat,T.UnsignedByteType);
     cover.colorSpace=T.NoColorSpace;cover.magFilter=cover.minFilter=T.LinearFilter;
     cover.generateMipmaps=false;cover.needsUpdate=true;
     return cover
   }
   // The atlas and radar share two cached views. Regenerate only after
   // panning through its margin or changing scale. The hand-painted park,
   // contour layers, water, roads and icons are drawn separately on top.
   const maps=[];
   function draw(g,x,z,rx,rz){
     if(!bytes||x-rx>=west&&x+rx<=east&&z-rz>=north&&z+rz<=coast)return;
     const span=Math.max(rx,rz);
     if(!(span>0&&Number.isFinite(span)))return;
     const slot=span>640?1:0,w=slot?256:96,h=w/2;
     let step=slot?16:12,map=maps[slot];
     while(span>step*h*.75)step*=2;
     if(!map||map.step!==step||Math.abs(map.x-x)+rx>(h-1)*step||Math.abs(map.z-z)+rz>(h-1)*step){
       const canvas=map?.canvas||document.createElement('canvas');
       if(!map)canvas.width=canvas.height=w;
       const ctx=canvas.getContext('2d');
       if(!ctx)return;
       const cx=step*Math.round(x/step),cz=step*Math.round(z/step);
       const image=ctx.createImageData(w,w),buf=image.data;
       for(let j=0,i=0;j<w;j++){
         const v=cz+(j+.5-h)*step;
         for(let k=0;k<w;k++,i+=4){
           const u=cx+(k+.5-h)*step;
           if(!plain(u,v)||!inBounds(u,v))continue;
           const value=sample(u,v);
           const hard=Math.max(0,Math.min(1,(value-102)/52));
           buf[i]=37+36*hard;buf[i+1]=77+4*hard;buf[i+2]=69+18*hard;
           buf[i+3]=255
         }
       }
       ctx.putImageData(image,0,0);map=maps[slot]={canvas,step,x:cx,z:cz}
     }
     g.drawImage(map.canvas,map.x-h*step,map.z-h*step,w*step,w*step)
   }
   return {material,sample,atlas,draw}
 })();
 // Low-frequency land use and procedural close-up detail share the
 // original ground draw. No overlay polygons, z offset or floating kerbs.
 const pavingGL=`
   uniform sampler2D cityCover;
   float edgeOf(vec2 uv){
     vec2 edge=min(uv,1024.-uv);
     return min(edge.x,edge.y);
   }
   float inkAt(vec2 uv,vec2 origin){
     return texture2D(cityCover,(origin+clamp(uv,vec2(.5),vec2(1023.5)))/2048.).r;
   }
   float groundCode(vec2 xz){
     vec2 nw=(xz+vec2(24576.,32768.))/16.;
     float pidu=clamp(edgeOf(nw)*.25,0.,1.);
     if(pidu>=1.)return inkAt(nw,vec2(1024.));
     vec2 town=(xz+vec2(8960.,21120.))/16.;
     float inner=clamp(edgeOf(town)/6.,0.,1.);
     float c=0.;
     if(inner<1.){
       vec2 ring=(xz+vec2(16384.,30720.))/32.;
       float k=clamp(edgeOf(ring)/3.,0.,1.);
       if(k<1.)c=inkAt((xz+vec2(36864.,47104.))/72.,vec2(0.));
       if(k>0.)c=mix(c,inkAt(ring,vec2(1024.,0.)),k);
     }
     if(inner>0.)c=mix(c,inkAt(town,vec2(0.,1024.)),inner);
     if(pidu>0.)c=mix(c,inkAt(nw,vec2(1024.)),pidu);
     return c;
   }
   // Fade joints before subpixel aliasing. Distant blocks retain their
   // aggregate floor tone, with zero dependence on camera-relative tiles.
   float joint(vec2 uv,vec2 measure,float halfGap,float pixel){
     vec2 cell=(.5-abs(fract(uv)-.5))*measure;
     float aa=max(.002,pixel*.68);
     float distanceToEdge=min(cell.x,cell.y);
     return (1.-smoothstep(halfGap-aa,halfGap+aa,distanceToEdge))*min(1.,halfGap/aa);
   }
   vec3 walkColour(vec2 at,float code,float pixel,float d){
     float warm=smoothstep(.752,.821,code);
     float slate=smoothstep(.874,.956,code);
     float grain=noise(at*.049+vec2(.3,.86));
     float block=smoothstep(.28,.72,noise(at*.0073+vec2(.56,.28)));
     vec3 clay=mix(vec3(.491,.497,.487),vec3(.621,.55,.497),block);
     vec3 stone=mix(vec3(.419,.461,.476),vec3(.559,.576,.569),block);
     vec3 c=mix(vec3(.531,.529,.512),mix(clay,stone,slate),warm);
     c*=.898+.16*grain;
     if(d<350.&&pixel<1.9){
       vec2 q=vec2(.9726*at.x+.2325*at.y,.9726*at.y-.2325*at.x);
       // Large panels retain subtle variation from above. Brick borders
       // follow the bond, and have no superimposed concrete expansion cuts.
       vec2 moduleSize=code>.89?vec2(9.4,7.52):code>.775?vec2(9.6,5.76):vec2(3.6,2.7);
       vec2 slab=q/moduleSize;
       float broad=joint(slab,moduleSize,.011,pixel);
       float margin=joint(slab,moduleSize,code>.89?.234:.119,pixel);
       float contrast=(1.-smoothstep(.54,1.9,pixel))*(1.-smoothstep(157.,350.,d));
       float panel=noise(floor(slab)+.39)-.5;
       c*=1.+contrast*(panel*.086-mix(.253*broad,.172*margin,warm));
       if(pixel<.26&&d<94.){
         vec2 size=code>.89?vec2(.94,.47):vec2(.48,.24);
         vec2 uv=q/size;
         uv.x+=.5*mod(floor(uv.y),2.);
         float rows=joint(uv,size,.005,pixel);
         float wear=noise(floor(uv)+.24)-.5;
         float mixIn=warm*(1.-smoothstep(.022,.143,pixel))*(1.-smoothstep(40.,94.,d));
         c*=1.+mixIn*(.116*wear-.296*rows);
         c*=1.+.078*(noise(at*11.)-.5)*(1.-smoothstep(.025,.132,pixel));
       }
     }
     return c;
   }
 `;
