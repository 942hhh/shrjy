 // Painted grounds raise the visible surface above the terrain. Keep this
 // separate from collision and read only the permanent, world-space mesh.
 const pavingHeight=(()=>{
   const cells=new Map(),support=new Map(),key=(x,z)=>x*65536+z;
   // Only retain a strip's authored width until its permanent mesh is
   // sealed. Junctions can split a broad face into very narrow pieces.
   const joined=new WeakMap();
   function remember(site,mesh,first){
     if(mesh!==site.base||site.capture||first<0||first>=mesh.i.length)return;
     const spans=joined.get(site);
     if(!spans)joined.set(site,[first,mesh.i.length]);
     else if(spans[spans.length-1]===first)spans[spans.length-1]=mesh.i.length;
     else spans.push(first,mesh.i.length)
   }
   let left=Infinity,right=-Infinity,north=Infinity,south=-Infinity;
   function index(site){
     const general=site.school||site.paved,spans=joined.get(site);
     if(!general&&!spans)return;
     support.clear();
     const {v,i,c}=site.base,changed=new Set();
     if(spans)joined.delete(site);
     let cursor=0;
     for(let k=0;k<i.length;k+=3){
       while(spans&&cursor<spans.length&&k>=spans[cursor+1])cursor+=2;
       // A site without a general ground pass can opt in its public
       // paths. Jump over every other part of the mesh, including shops.
       if(!general){
         if(cursor>=spans.length)break;
         if(k<spans[cursor])k=spans[cursor]
       }
       const group=spans&&cursor<spans.length&&k>=spans[cursor];
       const j=i[k],a=3*j,y=v[a+1];
       if(y<.0299||y>.1511)continue;
       const b=3*i[k+1],d=3*i[k+2];
       if(v[b+1]!==y||v[d+1]!==y)continue;
       // Pavers above the paths belong to buildings and stairs. The
       // infield uses grass in its middle and plain semicircular ends.
       const m=c[4*j+3],wide=group&&m===paver;
       const sod=group&&m===grass&&y<.10;
       if(!general&&!wide&&!sod)continue;
       if(m===paver){if(y>.10)continue}
       else if(m===grass){if(!sod&&Math.abs(y-.114)>.0001)continue}
       else if(m!==0||y<.08)continue;
       const x=v[a],z=v[a+2],ux=v[b]-x,uz=v[b+2]-z,vx=v[d]-x,vz=v[d+2]-z;
       const area=uz*vx-ux*vz;
       // Require an upward face at least 1.2 m across its narrowest
       // altitude. This retains the tighter bends at Shuhua, but drops
       // thin borders, lane markings and the bases of small fixtures.
       if(area<=0||!wide&&area*area<1.44*Math.max(ux*ux+uz*uz,vx*vx+vz*vz,(ux-vx)**2+(uz-vz)**2))continue;
       const x0=Math.min(x,v[b],v[d]),x1=Math.max(x,v[b],v[d]);
       const z0=Math.min(z,v[b+2],v[d+2]),z1=Math.max(z,v[b+2],v[d+2]);
       left=Math.min(left,x0);right=Math.max(right,x1);
       north=Math.min(north,z0);south=Math.max(south,z1);
       const face={x,z,ux,uz,vx,vz,area,y,planted:!!sod||!!site.jiuyan&&m===grass};
       if(wide||sod)face.joined=true;
       for(let X=Math.floor(x0/16);X<=Math.floor(x1/16);X++){
         for(let Z=Math.floor(z0/16);Z<=Math.floor(z1/16);Z++){
           const id=key(X,Z);
           let row=cells.get(id);
           if(!row)cells.set(id,row=[]);
           if(face.joined)row.joined=true;
           row.push(face);changed.add(row)
         }
       }
     }
     // Overlaid paths, courts and the sprint straight cover the base.
     for(const row of changed)row.sort((a,b)=>b.y-a.y)
   }
   function surface(row,x,z){
     for(const f of row){
       const dx=x-f.x,dz=z-f.z,a=f.uz*dx-f.ux*dz,b=f.vx*dz-f.vz*dx;
       if(a>=0&&b>=0&&a+b<=f.area)return f
     }
   }
   function at(x,z,plantedOnly=false,style){
     if(x<left||x>right||z<north||z>south)return 0;
     const row=cells.get(key(Math.floor(x/16),Math.floor(z/16)));
     if(!row)return 0;
     const f=surface(row,x,z);
     if(!f||plantedOnly&&!f.planted)return 0;
     // Only the inset lawn between the paths is closely mown. Keep
     // nearby bank grass and the unpaved lakeside at their normal height.
     if(style&&f.joined&&f.planted)style.trim=true;
     return f.y
   }
   // A decal can span a pavement joint. Interpolate a conservative surface
   // over metre cells instead of switching its entire depth at the centre.
   // The upper two clearances include the running and court lines.
   function sample(x,z){
     const id=key(x,z),stored=support.get(id);
     if(stored!==undefined)return stored;
     let top=0;
     for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++)top=Math.max(top,at(x+i,z+j));
     // Don't let the next court pull a courtyard shadow up to axle
     // height. Cap each node relative to the same surface as the car.
     // A river lawn has no painted lines above it. Keep tyres and
     // contact shadows just above the pressed blades.
     const level=at(x,z);
     const y=level&&at(x,z,true)?level+.024:Math.min(level+.046,top>.10?top+.046:top?top+.012:0);
     support.set(id,y);
     return y
   }
   function decal(x,z){
     if(x<left-2||x>right+2||z<north-2||z>south+2)return 0;
     const u=Math.floor(x),v=Math.floor(z),a=x-u,b=z-v;
     const h=(1-b)*((1-a)*sample(u,v)+a*sample(u+1,v))+
                  b*((1-a)*sample(u,v+1)+a*sample(u+1,v+1));
     // A kerb tip can fall between all four metre samples. Only visit
     // triangles in a cell that received an explicitly partitioned path.
     const row=cells.get(key(Math.floor(x/16),Math.floor(z/16)));
     if(!row?.joined)return h;
     const f=surface(row,x,z);
     if(!f?.joined)return h;
     return Math.max(f.y+.006,Math.min(h,f.y+(f.planted?.024:.046)))
   }
   return {index,at,decal,remember}
 })();
