 // Campus motor traffic follows four surveyed, right-offset routes.
 // Keep lane IDs distinct from the normal road index and the G318 slots.
 const wangjiangRoutes=(()=>{
   const data=[
     [[0,27,35],[[186.49,-10102.44],[270.93,-10148.96],[354.2,-10194.87],[400.34,-10110.93],
       [445.56,-10028.56],[275.16,-9938.08],[228.79,-10022.47]]],
     [[27,0,35,4,0,27,35],[[881.05,-10212.16],[1043.12,-10147.49],[987.35,-10014.99],
       [949.05,-9924.04],[1059.26,-9880.14],[997.24,-9721.77],[968.04,-9644.67],
       [945.59,-9523.47],[652.05,-9643.71],[677.81,-9705.21],[703.77,-9770.65],
       [739.58,-9857.57],[791.77,-9985.87],[839.99,-10109.62]]],
     [[0,27,35],[[1360.31,-10366.88],[1467.88,-10323.92],[1392.64,-10138.5],[1283.46,-10183.04]]],
     [[35,0,27,0],[[1139.26,-10109.19],[1234.79,-10071.03],[1340.89,-10028.77],
       [1300.48,-9916.89],[1256.59,-9805.91],[1124.84,-9857.44],[1047.09,-9887.98]]]
   ];
   const colors=[0xbfc6c8,0x394960,0x7aa8ac,0xeff1ea,0x474c4f,0x8f4044,0xedeade];
   const loops=[],start=3180100;
   const near=o=>o.x> -60&&o.x<1716&&o.z> -10620&&o.z< -9270&&abs(o.y)<140;
   // City drivers stop at dead ends and sharp turns. Reserve the inner
   // approach as well as the loop lane, so a car cannot park its nose
   // across a turning driver. Leave the rest of the same GIS road open.
   const shared=new WeakMap();
   function junction([x,z]){
     for(const [,points] of data){
       let [u,v]=points.at(-1);
       for(const [X,Z] of points){
         const dx=X-u,dz=Z-v,t=clamp(((x-u)*dx+(z-v)*dz)/(dx*dx+dz*dz));
         if((x-u-t*dx)**2+(z-v-t*dz)**2<8**2)return true;
         u=X;v=Z
       }
     }
     return false
   }
   function replaces(s){
     if(s.k!==5||s.x<0||s.x>1700||s.z< -10600||s.z> -9270||abs(s.y)>2)return false;
     if(s.original)s=s.original;
     if(!shared.has(s))shared.set(s,junction(s.a)||junction(s.b));
     return shared.get(s)
   }
   function init(){
     if(loops.length||typeof closedRoadLoop==='undefined')return;
     for(const [i,[styles,points]] of data.entries()){
       const speed=[4.92,5.43,4.85,5.18][i],n=points.length;
       const fleet=styles.map((id,j)=>[id,colors[(i*2+j)%colors.length],j+.11+((i+3*j)%5)*.054]);
       const trim=(a,b)=>{
         const dx=b[0]-a[0],dz=b[1]-a[1],t=5/hypot(dx,dz);
         return [a[0]+dx*t,a[1]+dz*t]
       };
       loops.push(closedRoadLoop({firstIndex:start+i*16,speed,fleet,near,ready:()=>ready,
         ground:(x,z)=>contactY(x,z,0),
         trace(add){
           for(let j=0;j<n;j++){
             const a=points[j],b=points[(j+1)%n];
             const from=trim(a,points[(j+n-1)%n]),to=trim(a,b),end=trim(b,a);
             for(let k=0;k<14;k++){
               const t=k/14,u=1-t;
               add(u*u*from[0]+2*t*u*a[0]+t*t*to[0],u*u*from[1]+2*t*u*a[1]+t*t*to[1],0,1,speed)
             }
             const count=ceil(hypot(end[0]-to[0],end[1]-to[1])/1.5);
             for(let k=0;k<count;k++)add(mix(to[0],end[0],k/count),mix(to[1],end[1],k/count),0,1,speed)
           }
         }
       }))
     }
   }
   function get(i){
     if(!Number.isInteger(i)||i<start||i>=start+16*data.length)return;
     init();const route=loops[floor((i-start)/16)];
     return route?.slot(i)?route:null
   }
   function supply(p,first,enter){
     init();
     for(const loop of loops)loop.supply(p,first,enter)
   }
   return {near,get,supply,replaces}
 })();
