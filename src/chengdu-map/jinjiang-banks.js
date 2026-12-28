 // Surveyed reaches use the coping of the water ribbon. Through the
 // software park the same fence follows the dry side of the 2 m mask.
 // Only the little park splines need an index of their own. The active
 // collision objects and fracture keys belong to the streamed mesh.
 const JinjiangBanks=(()=>{
   const old=new Map(),access=new Map();
   function index(map,x,z,r,value){
     for(let i=floor((x-r)/step);i<=floor((x+r)/step);i++)
       for(let j=floor((z-r)/step);j<=floor((z+r)/step);j++){
         const k=id(i,j);
         if(!map.has(k))map.set(k,[]);
         map.get(k).push(value)
       }
   }
   function* prepare(channels){
     // Reserve even the two fallback shifts of each berth. The occupancy
     // of a boat or the order in which two tiles arrive cannot move a gap.
     for(const q of JinjiangBoats.shoreSlots())index(access,q.x,q.z,15,q);
     // The main channel and fork are named explicitly. Lake ordering
     // depends on the district build and has no bearing on the shore.
     for(const p of channels)for(const side of [-1,1]){
       let a,off=0;
       for(let i=0;i<p.length;i++){
         const [x,z]=shoreCurve(p,i,-side*(p[i][2]*.5+1.61)),b=[x,0,z];
         if(a){
           const dx=x-a[0],dz=z-a[2],len=hypot(dx,dz);
           if(len>1&&len<17&&x>west+3&&x<east-3&&z>north+3&&z<coast-3){
             const u=x-dx*.5,v=z-dz*.5,s={a,b,side,off,len};
             (tile(u,v).bankWalks??=[]).push(s);
             index(old,u,v,len*.5+5,s)
           }
           off+=len
         }
         a=b;
         if((i&255)===255)yield
       }
     }
   }
   function quay(x,z){
     // Anshun and Wangjiang already have stone railings, stairs and
     // intentionally open bays on both sides of the promenade.
     return x>840&&x<1528&&z> -11248&&z< -10701||x>1215&&x<1499&&z> -9540&&z< -9455
   }
   function reserved(x,z,old){
     if(old){
       // Karts, the launch ramp, the carts and both ends of the sprint.
       if(x> -265&&x< -110&&z>252&&z<430)return true;
       if(typeof Regatta!=='undefined')for(const q of Regatta.courses){
         if(abs(q.origin.x-x)<12&&abs(q.origin.z-z)<12||abs(q.exit[0]-x)<9&&abs(q.exit[2]-z)<9)return true
       }
     }else if(quay(x,z))return true;
     const landings=access.get(cell(x,z));
     if(landings)for(const q of landings)if((q.x-x)**2+(q.z-z)**2<13.5**2)return true;
     return false
   }
   function clear(x,z,nx,nz,park){
     if(reserved(x,z,park))return false;
     if(park){
       if(ranStep(x,z)||ranStep(x+1.24*nx,z+1.24*nz)||ranStep(x-3.52*nx,z-3.52*nz)!==1||
          bridgeTop(x,z)>-.2||FlightPark.clearway(x,z))return false
     }else{
       if(!CDTerrain.plain(x,z)||water(x,z)||water(x+1.4*nx,z+1.4*nz)||!water(x-2.15*nx,z-2.15*nz))return false;
       const q=fine.get(cell(x,z));
       if(!q)return false;
       for(const b of q.ways)if(nearCurve(b,x,z,footWidth(b)+1.15)){
         const y=height(b,x,z);
         if(y>-.42&&y<2.85)return false
       }
       for(const p of q.piers)if((x-p.x)**2+(z-p.z)**2<(p.w+1.25)**2)return false
     }
     return !places().blocked?.(x,.05,z,.63,1.5,.3)
   }
   function span(g,s,lod,side,lo,hi,a,b,end){
     const [x,y,z]=a,[X,,Z]=b,first=g.index.length;
     g.quad([x,y+.96,z],[X,y+.96,Z],[X,y+1.08,Z],[x,y+1.08,z],0x396566);
     if(lod===3){
       // A cap and double-sided webs remain readable from overhead.
       // Cross the posts at 45 degrees so neither face lies on a rail.
       const d=hypot(X-x,Z-z),co=(X-x)/d,si=(Z-z)/d,h=y+1.08,U=si*.047,V=co*.047;
       g.quad([x-U,h,z+V],[X-U,h,Z+V],[X+U,h,Z-V],[x+U,h,z-V],0x78928a);
       g.quad([x,y+.58,z],[X,y+.58,Z],[X,y+.64,Z],[x,y+.64,z],0x678a86);
       function post(t){
         const u=mix(x,X,t),v=mix(z,Z,t);
         for(const sign of [-1,1]){
           const p=(co+sign*si)*.055,q=(si-sign*co)*.055;
           g.quad([u-p,y,v-q],[u+p,y,v+q],[u+p,y+1.03,v+q],[u-p,y+1.03,v-q],0x507975)
         }
       }
       post(.075/d);
       if(end)post(1-.075/d)
     }
     CityProps.rail(g,first,s,side,lo,hi,a,b,true)
   }
   function run(g,s,lod,side,a,b,park){
     const dx=b[0]-a[0],dz=b[2]-a[2],length=hypot(dx,dz);
     if(length<1.1)return;
     const nx=-side*dz/length,nz=side*dx/length,n=max(1,round(length/3.12));
     const at=t=>[a[0]+t*dx,a[1],a[2]+t*dz];
     let last=null;
     for(let i=0;i<=n;i++){
       const lo=s.len*i/n,hi=s.len*(i+1)/n;
       let first=null;
       // One pedestrian-width gap per short walk, aligned by distance
       // along a reach. Crossing a segment or LOD seam preserves the gate.
       const shoulder=!park&&(!i&&s.prev&&s.half>s.prev.half+.43||i===n-1&&s.next&&s.half>s.next.half+.43);
       if(i<n&&!shoulder&&floor((s.off+lo+1)/48)===floor((s.off+hi+1)/48)){
         const p=at(i/n),q=at((i+1)/n);
         if(clear(p[0],p[2],nx,nz,park)&&clear(q[0],q[2],nx,nz,park)&&
            clear((p[0]+q[0])*.5,(p[2]+q[2])*.5,nx,nz,park))first=[lo,hi,p,q]
       }
       if(last)span(g,s,lod,side,...last,!first);
       last=first
     }
   }
   const urban=name=>name==='锦江'||name==='府河'||name==='南河'||name==='府南河';
   // The coping is visible even across a gate. Match its true mitred
   // ends independently of the active rail mesh or a broken section.
   function coping(q,x,z){
     for(const s of q.water){
       if(!urban(s.r.name))continue;
       if(s.mouth){
         if(!quay(x,z)&&RiverMouths.coping(s.mouth,x,z))return .17;
         continue
       }
       const v=across(s,x,z);
       if(abs(v)<s.half||abs(v)>s.half+2.1||quay(x,z))continue;
       const u=along(s,x,z);
       if(u<v*(s.x1*s.co+s.z1*s.si)||u>s.len+v*(s.x2*s.co+s.z2*s.si))continue;
       for(const b of q.ways)if(nearCurve(b,x,z,footWidth(b)+.05)&&abs(height(b,x,z))<.42)return 0;
       return .17
     }
     return 0
   }
   function survey(g,s,lod){
     if(!urban(s.r.name))return;
     if(s.mouth){
       for(const e of s.mouth.banks)run(g,s,lod,e.side,RiverMouths.edge(e,0,.61),RiverMouths.edge(e,1,.61),false);
       return
     }
     for(const side of [-1,1]){
       const w=side*(s.half+.61),a=strip(s,0,w,.17),b=strip(s,s.len,w,.17);
       // A stepped quay needs a return wall and space to turn from the
       // narrow edge onto the wider one, just like a flight of steps.
       if(s.next&&!s.next.mouth&&s.next.half!==s.half){
         const u=s.half*side,v=s.next.half*side;
         g.quad(strip(s,s.len,u,-2.3),strip(s,s.len,v,-2.3),
           strip(s,s.len,v,.17),strip(s,s.len,u,.17),0x968e7d)
       }
       if((b[0]-a[0])*s.co+(b[2]-a[2])*s.si<=1)continue;
       // Outside the urban corridor a long run of reeds needs no barrier.
       if((s.z>coast||s.z< -17200)&&!nearest((a[0]+b[0])*.5,(a[2]+b[2])*.5,0,84))continue;
       run(g,s,lod,side,a,b,false)
     }
   }
   function* park(g,t,lod){
     let count=0;
     for(const s of t.bankWalks){
       run(g,s,lod,s.side,s.a,s.b,true);
       if(++count%32===0)yield
     }
   }
   function hit(rows,x,y,z,r,h,detail){
     if(y>=1.25||y+h<=0)return false;
     if(!rows)rows=old.get(cell(x,z));
     if(!rows)return false;
     const radius=r+.063;
     for(const s of rows){
       if(s.k===-1&&!s.mouth&&abs(abs(across(s,x,z))-s.half)>.9+radius)continue;
       const parts=CityProps.railParts(s);
       if(!parts)continue;
       for(const o of parts){
         if(o.dead||abs(x-o.x)>o.w*.5+radius||abs(z-o.z)>o.d*.5+radius)continue;
         const {a,b,side}=o.edge;
         if(y>=a[1]+1.08||y+h<=a[1])continue;
         const dx=b[0]-a[0],dz=b[2]-a[2],t=clamp(((x-a[0])*dx+(z-a[2])*dz)/(dx*dx+dz*dz));
         const u=a[0]+t*dx,v=a[2]+t*dz;
         if((x-u)**2+(z-v)**2<radius*radius)return detail?roadFace(s,x,z,u,v,dx,dz,side,false,o):true
       }
     }
     return false
   }
   return {prepare,survey,park,hit,coping}
 })();
