 // The marked heat ends at the crest. Leave a short, drivable bend
 // through the saddle so the road continues past the last timing line.
 const drive=[],yards=[],gates=[];
 function passLane(){
   if(drive.length)return;
   for(const p of path)drive.push(p);
   const start=path.at(-1);
   function bend(ax,az,bx,bz,cx,cz,drop,n){
     const p=drive.at(-1),px=p.x-start.x,pz=p.z-start.z;
     for(let i=1;i<=n;i++){
       const t=i/n,u=1-t,k=u*u*u,l=3*t*u*u,m=3*t*t*u,r=t*t*t;
       const x=start.x+px*k+ax*l+bx*m+cx*r,z=start.z+pz*k+az*l+bz*m+cz*r;
       const prev=drive.at(-1),s=prev.s+hypot(x-prev.x,z-prev.z);
       const y=mix(p.y,start.y-drop,t*t*(3-2*t));
       drive.push({x,z,y,s,a:atan2(x-prev.x,prev.z-z)})
     }
   }
   bend(31,16,21,57,62,87,3.7,55);
   bend(90,107.5,124,126,159,134,8.7,56)
 }
 // The through lanes continue between the same two white lines even
 // through the wider staging bays, lay-by and eastern turning circle.
 function halfRoad(s){
   const entry=smooth(1,35,s)*(1-smooth(94,140,s));
   const summit=smooth(length-141,length-98,s)*(1-smooth(length-44,length-3,s));
   const tip=drive.at(-1)?.s;
   return 3.8+3.8*max(entry,summit,tip?smooth(tip-45,tip-22,s):0)
 }
 function railOffset(s){
   // Keep the exit to the old timber lookout at its surveyed position.
   return 5.14+3.09*(1-smooth(16,63,abs(s-3780)))
 }
 // Move naturally higher ground towards the mountain side of the road.
 // Look uphill along the normal rather than deciding by turn direction.
 // Never cut into a second leg of the pass across a tight switchback.
 function* cutBanks(shoulder,target){
   const {x0,z0,W,height,dist,signed,arc}=grid;
   const heights=new Float32Array(path.length*2);
   for(let i=0;i<path.length;i++){
     const p=path[i];
     if(p.s<170||abs(p.s-3780)<75||p.s>length-155)continue;
     for(const side of [-1,1]){
       const x=p.x+side*38*cos(p.a),z=p.z+side*38*sin(p.a);
       if(!land(x,z)||abs(value(grid,x,z,arc)-p.s)>31||value(grid,x,z,dist)<31)continue;
       const rise=ground(x,z)-p.y;
       const saddle=smooth(5950,6350,p.s);
       heights[2*i+(side>0)]=smooth(2.7-1.25*saddle,7.2-3.74*saddle,rise)
         *min(15.8,rise*.91+1.38+.89*saddle)
     }
   }
   for(let m=0;m<shoulder.length;m++){
     if(m%4096===0)yield;
     const k=shoulder[m],p=passSlot(grid.pages,k),d=dist[p],s=arc[p];if(d>35||d<13.5)continue;
     const i=round(s*(path.length-1)/length)*2+(signed[p]>0);
     const rise=(heights[i-8]+heights[i-4]+2*heights[i]+heights[i+4]+heights[i+8])/6;
     if(!(rise>1))continue;
     const x=x0+k%W*stride,z=z0+floor(k/W)*stride;
     const lip=18.9+sin(.1*s)+.53*sin(.37*s+.13*x+.27*z);
     const h=rise*smooth(12.82,lip,d)*(1+.034*sin(.26*s)+.046*sin(.54*s));
     height[k]=mix(height[k],max(height[k],target[p]+h),1-smooth(19,35,d))
   }
 }
 function gradeYards(){
   const {x0,z0,W,height,dist,arc}=grid;
   const planted=new Map();
   function bench(x,z,y,a,w,d,fade=11,station=null){
     const c=cos(a),t=sin(a),r=hypot(w,d)+fade*1.5;
     yards.push({x,z,c,t,w,d});
     const i0=ceil((x-r-x0)/stride),i1=floor((x+r-x0)/stride);
     const j0=ceil((z-r-z0)/stride),j1=floor((z+r-z0)/stride);
     for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){
       const dx=x0+i*stride-x,dz=z0+j*stride-z;
       const u=abs(c*dx+t*dz)-w,v=abs(c*dz-t*dx)-d;
       const k=j*W+i,p=passSlot(grid.pages,k);
       if(max(u,v)>fade||station!==null&&abs(arc[p]-station)>50)continue;
       // On a tight hairpin, blend only the nearer of two terraced
       // houses. A second distant building cannot pull a porch downhill.
       const delta=max(u,v);
       if((planted.get(k)?.delta??Infinity)<delta)continue;
       const original=planted.get(k)?.h??height[k];
       const edge=station===null?1:smooth(9,12.72,dist[p]);
       height[k]=mix(original,y,edge*(1-smooth(0,fade,hypot(max(0,u),max(0,v)))));
       planted.set(k,{h:original,delta})
     }
   }
   const c=cos(.48),t=sin(.48);
   bench(23529-23*c-10*t,88-23*t+10*c,304.9,.48,44,32,25);
   const homes=typeof CDPlaces!=='undefined'&&CDPlaces.passYards||[];
   for(const site of homes){
     const {x,z,y,a,w,d}=site;
     let gap=Infinity,at=null;
     for(const p of path){
       const dist=(x-p.x)**2+(z-p.z)**2;
       if(dist<gap){gap=dist;at=p}
     }
     const side=Math.sign((x-at.x)*cos(at.a)+(z-at.z)*sin(at.a));
     gates.push({s:at.s,side,x,z,c:cos(a),t:sin(a)});
     yards.push({x:(x+at.x)*.5,z:(z+at.z)*.5,c:cos(a),t:sin(a),w:3.3,d:sqrt(gap)*.5});
     bench(x,z,y,a,w/2+3.75,d/2+4.1,10.5,at.s)
   }
   // A high shoulder can cross a 4 m triangle and emerge through the
   // outer end of a 10 cm porch. Trim only the vertices touching that
   // apron, keeping the same 9 m protected road strip as bench().
   function fitPorch({x,z,y,a,w,d}){
     const c=cos(a),t=sin(a),front=d*.5+2.5,edge=w*.5+.38;
     function seat(u,v){
       const X=x+c*u-t*v,Z=z+t*u+c*v,high=ground(X,Z)-y-.08;
       if(high<=0)return;
       // Use value()'s triangle split. Share the cut by barycentric
       // weight, so a corner barely touching a vertex barely moves it.
       const m=(X-x0)/stride,n=(Z-z0)/stride,i=floor(m),j=floor(n);
       const k=i+j*W,r=m-i,b=n-j;
       const keys=[k,k+W+1,k+(r>b?1:W)],weights=[1-max(r,b),min(r,b),abs(r-b)];
       let sum=0;
       for(let p=0;p<3;p++){
         if(dist[passSlot(grid.pages,keys[p])]<9)weights[p]=0;
         sum+=weights[p]*weights[p]
       }
       if(sum<1e-6)return;
       // A shared vertex stays above the base of the neighbouring slab.
       for(let p=0;p<3;p++)if(weights[p]){
         const id=keys[p];
         height[id]-=min(max(0,height[id]-y+.25),high*weights[p]/sum)
       }
     }
     const steps=ceil(edge*10);
     for(let j=0;j<=steps;j++)seat(edge*(2*j/steps-1),front);
     for(const side of [-1,1])for(let j=1;j<=20;j++)seat(side*edge,front-.2*j)
   }
   for(const site of homes)fitPorch(site)
 }
 function yardAt(x,z,margin=0){
   for(const p of yards){
     const a=x-p.x,b=z-p.z;
     if(abs(a*p.c+b*p.t)<p.w+margin&&abs(b*p.c-a*p.t)<p.d+margin)return true
   }
   return false
 }
