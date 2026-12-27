 // Street terrain uses 2 m cells and a 4-course damage record per
 // address. The four cells around each 4 m survey vertex each own a
 // quarter of its drop. This keeps the same excavated volume as the
 // city solver and lets two adjacent repair crews finish in either order.
 const earth=(()=>{
   const active=new Map();
   let xMin=Infinity,zMin=Infinity,xMax=-Infinity,zMax=-Infinity;
   function touch(v){
     xMin=min(xMin,v.x);xMax=max(xMax,v.x);
     zMin=min(zMin,v.z);zMax=max(zMax,v.z)
   }
   function flush(){
     if(xMin===Infinity)return;
     const x=(xMin+xMax)*.5,z=(zMin+zMax)*.5,r=hypot(x-xMin,z-zMin)+stride*1.5;
     refresh(grid,x,z,r);
     xMin=zMin=Infinity;xMax=zMax=-Infinity
   }
   function reset(){
     if(!active.size)return;
     for(const v of active.values()){grid.height[v.key]=v.base;touch(v)}
     active.clear();flush()
   }
   function vertex(x,z){
     const {x0,z0,W,H}=grid,i=round((x-x0)/stride),j=round((z-z0)/stride);
     // The outer vertices are shared with the flat city seam.
     if(i<=0||j<=0||i>=W-1||j>=H-1)return null;
     const key=i+W*j;
     return active.get(key)||{x:x0+stride*i,z:z0+stride*j,key,base:grid.height[key],cells:[null,null,null,null]}
   }
   const slot=(v,x,z)=>(x>v.x?1:0)+(z>v.z?2:0);
   function commit(v){
     let drop=0;
     for(const c of v.cells)if(c)drop+=c.depth;
     // Always derive the result from the immutable original. Packet
     // order and a restore followed by a late snapshot cannot add drift.
     grid.height[v.key]=v.base-.25*drop;
     if(!drop)active.delete(v.key);else active.set(v.key,v);
     touch(v)
   }
   const shield=(x,z)=>typeof RaceProtection!=='undefined'&&RaceProtection.hit({x,y:650,z},{x:0,y:-1,z:0},800,5.66);
   function apply(x,z,level,depth,send,job){
     const v=vertex(x,z);if(!v||v.base<depth+.135)return;
     const n=slot(v,x,z),old=v.cells[n];
     if(level!==(old?.level??-1)+1)return;
     const c=old||{x,z,h:ground(x,z),hill:true,v,n,road:roadAt(x,z)};
     const h=grid.height[v.key];
     c.level=level;c.depth=depth;v.cells[n]=c;
     commit(v);
     if(send){
       const W=grid.W,H=grid.height;
       for(let j=-1;j<=0;j++)for(let i=-1;i<=0;i++){
         const k=v.key+i+W*j,list=[k,k+W,k+W+1,k+1];
         const top=list.map(q=>q===v.key?h:H[q]),low=list.map(q=>H[q]);
         send(v.x+stride*i,v.z+stride*j,stride,top,low,!level&&turf(top),!level&&c.road,job)
       }
     }
     return c
   }
   function release(c){
     if(c.v.cells[c.n]!==c)return;
     c.v.cells[c.n]=null;commit(c.v)
   }
   function scan(p,r,quiet,bed,write){
     if(!grid||!land(p.x,p.z)||!(r>0)||!Number.isFinite(p.x+p.y+p.z+r))return 0;
     const R=min(9.15,r*(quiet?.74:.57));
     // Sample the entire stroke before lowering any vertices. Otherwise
     // the last quarter of a vertex could get skipped by the same blast.
     const visits=[];
     for(let x=floor((p.x-R)*.5)*2+1;x<=p.x+R+1;x+=2)for(let z=floor((p.z-R)*.5)*2+1;z<=p.z+R+1;z+=2){
       const X=clamp(p.x,x-1,x+1),Z=clamp(p.z,z-1,z+1),d=(X-p.x)**2+(Z-p.z)**2;
       if(d>=R*R)continue;
       const v=vertex(x,z);if(!v||shield(v.x,v.z))continue;
       const first=(v.cells[slot(v,x,z)]?.level??-1)+1;
       const h=ground(X,Z),span=sqrt(R*R-d);
       if(first>3||p.y+span<h-1.11||p.y-span>h+.09)continue;
       visits.push({x,z,slot:0,h,first,span,base:v.base})
     }
     let count=0;
     for(const c of visits)for(let level=c.first;level<4;level++){
       if(c.base<bed[level+1]+.135||p.y-c.span>c.h+bed[c.first]-bed[level]+.09||!write(c,level))break;
       count++;if(quiet)break
     }
     if(count){
       flush();
       dropUnsupported(p,R+stride*1.5)
     }
     return count
   }
   return {scan,apply,release,flush,reset,shield,base:id=>active.get(id)?.base,get active(){return active.size>0}}
 })();
