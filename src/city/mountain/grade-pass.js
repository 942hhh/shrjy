 // The terrain and collision field are independent of visibility. Expand a
 // 32 m survey lattice once, then grade a narrow strip along G318. A 4 m
 // lattice is shared by vehicle contact, excavation, rays and close meshes.
 const passBits=5,passSpan=1<<passBits;
 function passSlot(pages,k){
   return pages?pages[k>>>passBits]*passSpan+(k&(passSpan-1)):k
 }
 function* gradePassSteps(){
   const x0=foot,x1=crestX,z0=CDTerrain.ridgeNorth,z1=CDTerrain.ridgeSouth;
   const W=(x1-x0)/stride+1,H=(z1-z0)/stride+1,n=W*H;
   const height=new Float32Array(n);
   const sample=atob(reliefSurvey),M=1+(W-1)/8,N=1+(H-1)/8;
   if(M*N!==sample.length)throw Error('Longquan survey bounds');
   // Use a continuous, reproducible surface between DSM samples. The
   // mountain meets the surrounding urban and highway ground at y = 0.
   const coarse=Float32Array.from(sample,c=>max(0,c.charCodeAt(0)*2-30.16));
   const across=new Float32Array(W);
   for(let i=0;i<W;i++)across[i]=smooth(0,328,stride*i)*smooth(0,942,stride*(W-1-i));
   for(let j=0;j<H;j++){
     if(j%24===0)yield;
     const v=min(N-2,j>>3),rz=j/8-v,row=v*M;
     const fade=smooth(0,893,stride*min(j,H-1-j));
     for(let i=0,k=j*W;i<W;i++,k++){
       const u=min(M-2,i>>3),rx=i/8-u,l=row+u;
       const a=mix(coarse[l],coarse[l+1],rx),b=mix(coarse[l+M],coarse[l+M+1],rx);
       height[k]=mix(a,b,rz)*fade*across[i]
     }
   }
   // Append only touched cells to the shoulder pass. No scan or iterative
   // solve over the millions of untouched cells outside the course.
   const touched=[],radius=53;
   function bounds(a){
     const l=max(0,ceil((a.x-radius-x0)/stride)),r=min(W-1,floor((a.x+radius-x0)/stride));
     const u=max(0,ceil((a.z-radius-z0)/stride)),v=min(H-1,floor((a.z+radius-z0)/stride));
     return {l,r,u,v}
   }
   // The road fields are constant outside the two trace passes. Allocate
   // their pages from exactly the rectangles trace() will write, including
   // the bend beyond the finish. Page zero holds the untouched defaults.
   let pages=null,count=n;
   if(globalThis.parkMobileDevice){
     const slots=ceil(n/passSpan);
     pages=slots<=65535?new Uint16Array(slots):new Uint32Array(slots);
     let next=1;
     for(let i=1;i<drive.length;i++){
       if(i%512===0)yield;
       const {l,r,u,v}=bounds(drive[i-1]);
       if(l>r)continue;
       for(let j=u;j<=v;j++){
         const end=(j*W+r)>>>passBits;
         for(let p=(j*W+l)>>>passBits;p<=end;p++)if(!pages[p])pages[p]=next++
       }
     }
     count=next*passSpan
   }
   const signed=new Float32Array(count).fill(96),dist=new Float32Array(count).fill(96);
   const arc=new Float32Array(count),target=new Float32Array(count);
   function* trace(from,to){
     for(let i=from;i<to;i++){
       if(i%64===0)yield;
       const a=drive[i-1],b=drive[i],dx=b.x-a.x,dz=b.z-a.z,q=1/(dx*dx+dz*dz);
       const {l,r,u,v}=bounds(a);
       for(let j=u;j<=v;j++)for(let i=l,k=l+j*W;i<=r;i++,k++){
         const x=x0+i*stride-a.x,z=z0+j*stride-a.z,t=clamp((x*dx+z*dz)*q);
         const sq=(x-dx*t)**2+(z-dz*t)**2,p=passSlot(pages,k);
         if(sq>=dist[p]*dist[p]||sq>=50*50)continue;
         if(dist[p]===96||from===path.length&&arc[p]<=length+.002)touched.push(k);
         const d=sqrt(sq);
         dist[p]=d;signed[p]=dx*z-dz*x<0?-d:d;
         arc[p]=mix(a.s,b.s,t);target[p]=mix(a.y,b.y,t)
       }
     }
   }
   yield* trace(1,path.length);
   const shoulder=[];
   for(let m=0;m<touched.length;m++){
     if(m%4096===0)yield;
     const k=touched[m],p=passSlot(pages,k),i=k%W,j=floor(k/W),s=arc[p],d=dist[p];
     if(!i||i===W-1||!j||j===H-1)continue;
     const pad=13.6+7*max(1-smooth(104,136,s),smooth(length-138,length-107,s));
     const x=x0+i*stride-vista.x,z=z0+j*stride-vista.z;
     const terrace=x*x+z*z<14*14;
     height[k]=terrace?vista.y:mix(target[p],height[k],smooth(pad,50,d));
     if(d>pad&&!terrace&&d<46)shoulder.push(k)
   }
   // Average free vertices only. Both outside shoulders stay pinned, so
   // two closely spaced hairpins cannot borrow one another's elevation.
   for(let pass=0;pass<14;pass++){
     yield;
     for(let j=0;j<shoulder.length;j++){
       const k=shoulder[pass%2?shoulder.length-1-j:j];
       const avg=(height[k-1]+height[k+1]+height[k-W]+height[k+W])*.25;
       height[k]+=1.42*(avg-height[k])
     }
   }
   // A shallow notch past the lookout opens toward the southwest valley.
   // Never grade either traffic lane, even where the pass doubles back.
   const U=(vista.x-x0)/stride,V=(vista.z-z0)/stride;
   for(let j=V-6;j<=V+32;j++)for(let i=U-31;i<=U+7;i++){
     const k=j*W+i,u=(i-U)*stride,v=(j-V)*stride,f=-.56*u+.83*v;
     const w=abs(.83*u+.56*v);
     const d=dist[passSlot(pages,k)];
     if(f<=6||w>=39||d<14)continue;
     const aperture=smooth(14,22,d)*(1-smooth(71,112,f))*(1-smooth(10,39,w));
     const cut=vista.y-7.4*smooth(6,71,f);
     height[k]=mix(height[k],min(height[k],cut),aperture)
   }
   grid={x0,z0,x1,z1,W,H,height,signed,dist,arc,pages};
   // Capture the existing planting sequence before sculpting the verges.
   // A new cutting must not reshuffle the next several hundred orchards.
   yield* surveyGroves();
   yield* cutBanks(shoulder,target);
   touched.length=0;
   yield* trace(path.length,drive.length);
   for(const k of touched){
     const p=passSlot(pages,k);
     height[k]=mix(target[p],height[k],smooth(12.9,48,dist[p]))
   }
   gradeYards();
   for(let j=0;j<H-1;j+=COUNT)for(let i=0;i<W-1;i+=COUNT){
     tiles.push({i,j,x:x0+stride*(i+COUNT*.5),z:z0+stride*(j+COUNT*.5),m:null,fine:null,coarse:null})
   }
 }
 // A single world-space derivative on shared vertices prevents seams when
 // the adjoining tile has a different level of detail.
 function slope(g,k,a,offset){
   const {height:h,W,H}=g,i=k%W,j=floor(k/W);
   const sx=h[i?k-1:k]-h[i<W-1?k+1:k],sz=h[j?k-W:k]-h[j<H-1?k+W:k];
   const x=sx/((i&&i<W-1?2:1)*stride),z=sz/((j&&j<H-1?2:1)*stride);
   const scale=32767/sqrt(1+x*x+z*z);
   a[offset]=round(x*scale);a[offset+1]=round(z*scale)
 }
