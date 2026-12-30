 // K1 and K2 share their timetable with the platform doors. Distances
 // follow the actual elevated ribbons, not the straight lines between stops.
 const brt=(()=>{
   const spurs=[];
   // At Shuangqiaozi the two-way bus bridge shares both junctions with
   // the *clockwise* carriageway. The other side rises by up to 6.7 m
   // overhead. Join it at grade via the widening median on either end.
   // Append service addresses only after the outer network is complete.
   function joins(){
     if(spurs.length)return;
     function ramp(id,from,to,points){
       const a=segments[from],b=segments[to];
       if(!a||!b)return;
       const pts=[a.a,...points,b.a],first=segments.length;
       connect({id,name:'二环快速公交专用道',kind:'service',bridge:true,lanes:1,
         width:3.68,oneway:true,link:false,tunnel:false,postSurvey:true,pts},false);
       spurs.push(segments.slice(first))
     }
     ramp(98901,107822,45306,[
       [3072,-10900,9.39],[3074.65,-10909,9.93],[3076.4,-10916,9.76],
       [3082.96,-10930,10.15],[3099.12,-10960,11.99],[3115.45,-10990,13.95],
       [3124.97,-11007.2,14.92],[3137.67,-11030,15.3],[3148.8,-11050,15.8],
       [3154.55,-11060,16.22],[3160.2,-11070,16.45]
     ]);
     ramp(98902,45369,108409,[
       [3460.02,-11570,19.27],[3469.7,-11590,18.44],[3478.93,-11610,17.25],
       [3486.48,-11630,16.02],[3489.82,-11640,15.58],[3492.76,-11650,15.39],
       [3496.66,-11660,15.32],[3499.95,-11670,15.25],[3504.42,-11680,15.22],
       [3513.39,-11700,15.22],[3517.76,-11710,15.3],[3522.3,-11720,15.82],
       [3528.2,-11730,15.83],[3535.29,-11740,15.51]
     ]);
     // The bus-only crest of Chengwen instead meets the outer carriageway.
     ramp(98903,104954,41816,[
       [-5134,-13758,8.6],[-5138.74,-13794,8.6],[-5139.24,-13813,9.19],
       [-5139.68,-13824,9.73],[-5140.22,-13833,10.19],[-5141.15,-13843,10.77]
     ]);
     ramp(98904,41859,105021,[
       [-5087.65,-14728,8.87],[-5078.21,-14744,8.69],[-5066.4,-14758,8.6],[-5056.2,-14772,8.6]
     ])
   }
   const lines=[],mod=(a,p)=>(a%p+p)%p;
   const ring=s=>s?.k===1&&s.r.name==='二环高架路'&&s.r.oneway&&!s.r.link;
   function nextSpan(s){
     if(ring(s.next))return s.next;
     const [x,z,y]=s.b;
     return fine.get(cell(x,z))?.ways.find(q=>ring(q)&&q.a[0]===x&&q.a[1]===z&&q.y===y)
   }
   // On the parallel, same-level approaches the two simplified red
   // strips overlap locally. Move each bus towards its own carriageway
   // just enough to preserve the mirrors and the boarding island.
   const northLine=[[-1855,0],[-1790,.39],[-1750,.16],[-1582,.17],[-1550,.83],
     [-1453,1.38],[-1371,.9],[-1282,.22],[-1212,.54],[-1154,1.05],
     [-1120,.68],[-1087,.74],[-1030,0],[-860,0],[-826,.54],[-660,0]];
   const westLine=[[-11496,0],[-11451,1.21],[-11265,.13],[-11210,0]];
   const eastLine=[[-13190,0],[-13050,1.41],[-13028,1.19],[-12981,0]];
   const linkNorth=[[-11719,0],[-11680,.91],[-11667,1.12],[-11650,.96],[-11636,0]];
   const linkSouth=[[-11024,0],[-10980,.64],[-10934,1.16],[-10910,.74],[-10890,0]];
   function path(inner){
     const head=segments[inner?90967:90935],points=[];
     if(!ring(head)||spurs.length!==4)return null;
     // Positive offsets are to the driver's right. The mainline has
     // painted red lanes on the left, the bus-only bridges are two-way.
     function lane(s,u,w){
       const [x,y,z]=strip(s,u,w,s.y+s.dy*u/s.len);
       points.push({x,y,z})
     }
     function main(s,w){
       const row=s.z< -16500?northLine:s.x< -4500?westLine:s.x>3500?eastLine:
         inner&&s.x>3300?linkNorth:inner&&s.x>3000?linkSouth:null;
       if(!row)return lane(s,0,-w);
       const axis=row===northLine?0:1,t=s.a[axis],direction=axis?s.si:s.co;
       let off=0;
       const more=[];
       for(let j=0;j<row.length;j++){
         const [k,v]=row[j],u=(k-t)/direction;
         if(j&&t>=row[j-1][0]&&t<=k){
           const [last,o]=row[j-1];off=mix(o,v,(t-last)/(k-last))
         }
         if(u>.75&&u<s.len-.75)more.push([u,v])
       }
       lane(s,0,-w+off);
       if(direction<0)more.reverse();
       for(const [u,v] of more)lane(s,u,-w+v)
     }
     function append(index,to,back){
       for(;index!==to;index+=back?-1:1){
         const s=segments[index];
         lane(s,back?s.len:0,back?-1.83:1.83)
       }
     }
     function merge(i,skipFirst,skipLast){
       const edge=spurs[i];
       for(let j=1+skipFirst;j<edge.length-skipLast;j++){
         const [x,z,y]=edge[j].a;points.push({x,y,z})
       }
     }
     let s=head;
     do{
       if(!ring(s)||points.length>3600)return null;
       const i=s.netIndex;
       // Approach the branch in the bus lane. Shared graph nodes are
       // on the road axis, not a reason to cut across two traffic lanes.
       if(i===107805&&inner){
         append(45370,45302,true);
         s=segments[108091];continue
       }
       if(i===107822&&!inner){
         lane(s,0,-4.52);
         points.push({x:3071.35,z:-10900,y:9.47},{x:3074.47,z:-10909,y:9.85});
         merge(0,2,0);
         append(45306,45369,false);
         lane(segments[45369],0,1.83);
         merge(1,0,0);
         points.push({x:3541.22,z:-11750,y:15.34});
         s=segments[108409];continue
       }
       if(i===104954&&inner){
         lane(s,0,-4.52);
         merge(2,0,0);
         append(41816,41843,false);
         append(41864,41865,false);
         append(41843,41860,false);
         merge(3,0,0);
         s=segments[105021];continue
       }
       if(i===104989&&!inner){
         lane(s,0,-4.52);
         append(41862,41842,true);
         append(41864,41863,true);
         append(41842,41812,true);
         s=segments[104946];continue
       }
       const w=min((2*s.half-.68)/3,s.half-1.94);
       main(s,w);
       s=nextSpan(s)
     }while(s!==head);
     let length=0;
     for(let j=0;j<points.length;j++){
       const p=points[j],q=points[(j+1)%points.length];
       p.d=length;p.len=hypot(q.x-p.x,q.z-p.z);
       if(p.len<.01||p.len>325)return null;
       length+=p.len
     }
     return {points,length,inner,code:inner?'K1':'K2'}
   }
   function lookup(rows,d){
     let lo=0,hi=rows.length;
     while(hi-lo>1){
       const m=(hi+lo)>>1;
       if(rows[m].d>d)hi=m;else lo=m
     }
     return lo
   }
   function raw(line,d){
     const {points,length}=line,u=mod(d,length),i=lookup(points,u);
     const p=points[i],q=points[(i+1)%points.length],f=(u-p.d)/p.len;
     return {x:mix(p.x,q.x,f),y:mix(p.y,q.y,f),z:mix(p.z,q.z,f)}
   }
   // A short convolution removes heading snaps at surveyed joints. It
   // never averages between different carriageways or different decks.
   function at(line,d){
     const p=raw(line,d),a=raw(line,d-2.8),b=raw(line,d+2.8);
     const x=mix(p.x,(a.x+b.x)*.5,.52),z=mix(p.z,(a.z+b.z)*.5,.52);
     return {x,z,y:mix(p.y,(a.y+b.y)*.5,.37),a:atan2(b.x-a.x,a.z-b.z)}
   }
   function measure(line,b){
     const {points}=line;
     let d=0,score=Infinity;
     for(let i=0;i<points.length;i++){
       const p=points[i],q=points[(i+1)%points.length];
       const f=clamp(((b.x-p.x)*(q.x-p.x)+(b.z-p.z)*(q.z-p.z))/(p.len*p.len));
       const delta=(b.x-mix(p.x,q.x,f))**2+(b.z-mix(p.z,q.z,f))**2;
       if(delta<score){score=delta;d=p.d+p.len*f}
     }
     return d
   }
   const pause=8,doors=[3.82,-2.34],curb=[8.83,...doors];
   // Each half of the articulated vehicle has its own tangent and
   // pitch. Both frames rotate around the same flexible joint.
   function pose(line,d){
     const p=at(line,d),nose=at(line,d+8.9),tail=at(line,d-6.9);
     function heading(a,b){
       const dx=b.x-a.x,dz=a.z-b.z;
       return {a:atan2(dx,dz),pitch:atan2(b.y-a.y,hypot(dx,dz))}
     }
     return {...p,front:heading(p,nose),back:heading(tail,p)}
   }
   function doorway(p,u,side,r=1.48){
     const {a,pitch}=u<0?p.back:p.front,f=cos(pitch)*u;
     return {x:p.x+sin(a)*f+cos(a)*side*r,y:p.y+sin(pitch)*u,
       z:p.z-cos(a)*f+sin(a)*side*r,a}
   }
   // Fit a speed envelope before integrating the schedule. A sharp
   // busway turn is slower than the main deck. Braking begins before
   // the bend, just as it does before an occupied platform.
   function leg(line,stop,next){
     const len=mod(next.d-stop.d,line.length),n=max(2,ceil(len/6)),ds=len/n;
     const rows=stop.rows=[];
     stop.start=line.period;
     let q=null,a=0;
     for(let i=0;i<=n;i++){
       const p=raw(line,stop.d+i*ds);
       stop.x0=min(stop.x0,p.x);stop.z0=min(stop.z0,p.z);
       stop.x1=max(stop.x1,p.x);stop.z1=max(stop.z1,p.z);
       if(q){
         const v=atan2(p.x-q.x,q.z-p.z);
         if(i>1)rows[i-1].v=min(14.72,sqrt(1.57*ds/max(.0001,abs(sin(v-a)))));
         a=v
       }
       q=p;rows.push({u:i*ds,v:0})
     }
     for(let i=1;i<n;i++)rows[i].v=min(rows[i].v,sqrt(rows[i-1].v**2+3.04*ds));
     for(let i=n-1;i>0;i--)rows[i].v=min(rows[i].v,sqrt(rows[i+1].v**2+3.84*ds));
     let t=pause;
     for(let i=0;i<n;i++){
       const r=rows[i],v=rows[i+1].v;
       r.d=t;r.accel=(v*v-r.v*r.v)/(2*ds);t+=2*ds/(v+r.v)
     }
     rows[n].d=t;rows[n].accel=0;
     stop.span=t;line.period+=t
   }
   function sample(stop,t){
     if(t<pause){
       const f=clamp(min((t-.32)/.74,(pause-t-.62)/.74));
       return {d:stop.d,v:0,brake:true,door:f*f*(3-2*f),dwell:t}
     }
     const row=stop.rows[lookup(stop.rows,t)],dt=t-row.d;
     return {d:stop.d+row.u+dt*(row.v+row.accel*dt*.5),v:row.v+dt*row.accel,
       brake:row.accel<-.25,door:0,dwell:-1}
   }
   // Platforms use the same two triangles for the visible top and the
   // walkable surface. Only a few 64 m cells need this additional layer.
   const decks=new Map(),screens=new Map();
   const area=(x,z)=>x>=-5400&&x<=4000&&z<=-8100&&z>=-17400&&
     (x< -3400||x>1480||z< -15100||z> -10600);
   function boarding(a,b,c,flight=false){
     const dx=b.x-a.x,dz=b.z-a.z,ex=c.x-a.x,ez=c.z-a.z;
     const det=dx*ez-dz*ex;
     if(abs(det)<.001)return;
     const u=ez/det,v=-ex/det,w=-dz/det,t=dx/det;
     const nx=u*(b.y-a.y)+w*(c.y-a.y),nz=v*(b.y-a.y)+t*(c.y-a.y);
     const x0=min(a.x,b.x,c.x)-.005,x1=max(a.x,b.x,c.x)+.005;
     const z0=min(a.z,b.z,c.z)-.005,z1=max(a.z,b.z,c.z)+.005;
     const face={a,u,v,w,t,nx,nz,flight,x0,x1,z0,z1};
     for(let i=floor(x0/step);i<=floor(x1/step);i++)
       for(let j=floor(z0/step);j<=floor(z1/step);j++){
         const key=id(i,j);
         if(!decks.has(key))decks.set(key,[]);
         decks.get(key).push(face)
       }
   }
   function surface(face,x,z){
     if(x<face.x0||x>face.x1||z<face.z0||z>face.z1)return null;
     const {a,u,v,w,t,nx,nz}=face;
     x-=a.x;z-=a.z;
     const k=x*u+z*v,h=x*w+z*t;
     return k>=-.0001&&h>=-.0001&&k+h<=1.0001?a.y+x*nx+z*nz:null
   }
   function floorAt(x,z,limit){
     if(limit<0||!area(x,z))return null;
     const faces=decks.get(cell(x,z));
     let best=null;
     if(faces)for(const face of faces){
       const y=surface(face,x,z);
       if(y!=null&&y<=limit&&(best===null||y>best)&&!earth.cut(x,z,y))best=y
     }
     return best
   }
   function rayAt(key,o,d,limit){
     const faces=decks.get(key);if(!faces)return null;
     let hit=null;
     for(const face of faces){
       const {a,nx,nz}=face,rel=d.y-d.x*nx-d.z*nz;
       if(abs(rel)<1e-7)continue;
       const k=(a.y-o.y+(o.x-a.x)*nx+(o.z-a.z)*nz)/rel;
       if(k<=.04||k>=limit)continue;
       const x=o.x+d.x*k,z=o.z+d.z*k,y=surface(face,x,z);
       if(y!=null&&!earth.cut(x,z,y)){
         limit=k;hit={d:k,p:V(x,y,z),n:V(-nx,1,-nz).normalize(),o:terrainSolid}
       }
     }
     return hit
   }
   // A span crossing a door aperture gets clipped locally. Preserve the
   // old 3.6 m subdivision (and its damage addresses) everywhere else.
   function trimRails(s){
     const map=screens.get(s);if(!map)return;
     for(const {side,gaps} of map){
       const key=side<0?'leftWall':'rightWall',out=[];
       for(const [lo,hi] of s[key]){
         const n=max(1,round((hi-lo)/3.6)),unit=(hi-lo)/n;
         let start=lo;
         function add(a,b){if(b-a>.009)out.push([a,b])}
         for(const [left,right] of gaps){
           if(left>=hi||right<=start)continue;
           const i=lo+floor((left-lo)/unit)*unit,j=lo+ceil((right-lo)/unit)*unit;
           add(start,i);add(max(start,i),left);
           add(right,min(j,hi));start=min(j,hi)
         }
         add(start,hi)
       }
       s[key]=out
     }
   }
   function screen(s,side,u){
     return screens.get(s)?.some(row=>side===row.side&&u>=row.begin&&u<=row.end)
   }
   function recessed(s,side,u){
     return s.brtRecess&&screens.get(s)?.some(row=>row.apron&&side===row.side&&u>=row.begin&&u<=row.end)
   }
   // On a narrow median the two parapets would run through the
   // waiting area. Retain their low kerbs beneath the passenger deck
   // and put the pedestrian railing at the actual boarding face.
   function lipRail(b,port){
     const {lip,back,gates}=port;
     const point=i=>{
       const a=lip[i],c=back[i];
       return blend(a,c,.089/hypot(c.x-a.x,c.z-a.z))
     };
     for(let i=0;i<8;i++){
       const a=point(i),c=point(i+1),dx=c.x-a.x,dz=c.z-a.z,len=hypot(dx,dz);
       const gaps=[];
       for(const gate of gates){
         const u=((gate.x-a.x)*dx+(gate.z-a.z)*dz)/len;
         if(u>=-.96&&u<=len+.96)gaps.push([max(0,u-.96),min(len,u+.96)])
       }
       let t=0;
       function add(end){
         if(end>t)rail(b,blend(a,c,t/len),blend(a,c,end/len),true)
       }
       for(const [l,r] of gaps.sort((x,y)=>x[0]-y[0])){add(l);t=r}
       add(len)
     }
   }
   function platformRails(b,port){
     const {side,p,lip,gates,apron}=port;
     if(apron)lipRail(b,port);
     const seen=new Set(),f=sin(p.a),g=-cos(p.a);
     for(const point of lip)for(const s of fine.get(cell(point.x,point.z))?.ways||[]){
       if(seen.has(s))continue;
       seen.add(s);
       if(b.split?s.r.id!==8609&&s.r.id!==8610:!ring(s))continue;
       const forward=s.co*f+s.si*g;
       if(b.split?abs(forward)<.92:forward<.92)continue;
       const edge=forward<0?-side:side;
       const ax=s.a[0]+edge*s.half*s.x1,az=s.a[1]+edge*s.half*s.z1;
       const dx=s.co*s.len+edge*s.half*(s.x2-s.x1),dz=s.si*s.len+edge*s.half*(s.z2-s.z1);
       const scale=s.len/(dx*dx+dz*dz),u=q=>((q.x-ax)*dx+(q.z-az)*dz)*scale;
       const extend=i=>{
         const q=lip[i],d=b.crossing===(i?1:-1)?4.87*b.crossing:0;
         return u({x:q.x+d*b.co,z:q.z+d*b.si})
       };
       const a=extend(0),c=extend(8),begin=min(a,c),end=max(a,c);
       if(end<0||begin>s.len)continue;
       const near=lip.reduce((best,q)=>abs(u(q)-s.len*.5)<abs(u(best)-s.len*.5)?q:best);
       if(abs(height(s,near.x,near.z)-near.y)>1.2||
         abs(across(s,near.x,near.z)-edge*s.half)>2.4)continue;
       const gaps=[];
       for(const gate of gates){
         const k=u(gate);
         if(k>=-.96&&k<=s.len+.96){
           const x=ax+k*dx/s.len,z=az+k*dz/s.len;
           gate.r=side*((x-gate.x)*cos(gate.a)+(z-gate.z)*sin(gate.a));
           gaps.push([k-.96,k+.96])
         }
       }
       if(!screens.has(s))screens.set(s,[]);
       screens.get(s).push({side:edge,begin,end,apron,gaps:gaps.sort((a,b)=>a[0]-b[0])});
       if(apron)s.brtRecess=true;
       // A support query can precede this pass in the offline map reader.
       s.leftWall=s.rightWall=s.returns=undefined
     }
   }
   const fences=new Map(),interchanges=new Map();
   function rail(b,a,c,base=null){
     // Do not squeeze a second post into the same decimetre address.
     const dx=c.x-a.x,dz=c.z-a.z,len=hypot(dx,dz);
     if(len<.105)return;
     const edge={a,c,base,dx,dz,len,x0:min(a.x,c.x)-.046,x1:max(a.x,c.x)+.046,
       z0:min(a.z,c.z)-.046,z1:max(a.z,c.z)+.046};
     b.rails.push(edge);
     for(let i=floor((min(a.x,c.x)-2)/step);i<=floor((max(a.x,c.x)+2)/step);i++)
       for(let j=floor((min(a.z,c.z)-2)/step);j<=floor((max(a.z,c.z)+2)/step);j++){
         const key=id(i,j);if(!fences.has(key))fences.set(key,[]);
         fences.get(key).push(edge)
       }
   }
   function fenceHit(x,y,z,r,h,step,detail){
     if(y+h<0||!area(x,z))return false;
     const key=cell(x,z),list=fences.get(key);
     if(list)for(const edge of list){
       if(x+r<edge.x0||x-r>edge.x1||z+r<edge.z0||z-r>edge.z1)continue;
       const {a,c,base,dx,dz,len}=edge;
       // Above a pinched median the stair rail starts at the top of
       // the plinth. The old kerb still protects the vehicle deck.
       const k=clamp(((x-a.x)*dx+(z-a.z)*dz)/(len*len));
       const level=mix(a.y,c.y,k);
       if(base!=null&&y<(base===true?level-.096:base-.152))continue;
       if(y+h>=level-.14&&y+step<level+1.048&&
         (x-a.x-dx*k)**2+(z-a.z-dz*k)**2<(r+.045)**2&&!earth.cut(x,z,level)){
         const part=CityProps.railAt(edge,1,k*len);
         if(part?.dead)continue;
         return detail?roadFace(edge,x,z,a.x+k*dx,a.z+k*dz,dx,dz,1,false,part):true
       }
     }
     const under=decks.get(key);
     if(under)for(const face of under){
       if(!face.flight)continue;
       const level=surface(face,x,z);
       if(level!=null&&level>y+max(.62,step)&&level<y+h+.277&&!earth.cut(x,z,level))return true
     }
     return false
   }
   const blend=(a,c,k)=>({x:mix(a.x,c.x,k),y:mix(a.y,c.y,k),z:mix(a.z,c.z,k)});
   function extra(b,p,q,r,s,flight=false){
     // A flight has a sloping edge opposite a flat one. Carry the
     // level centreline across instead of folding a single diagonal.
     if(flight){
       const l=blend(p,q,.5),m=blend(s,r,.5);
       b.landings.push([p,q,r,s,l,m]);
       boarding(p,l,m);boarding(p,m,s);boarding(l,q,r);boarding(l,r,m)
     }else{
       b.landings.push([p,q,r,s]);
       boarding(p,q,r);boarding(p,r,s)
     }
   }
   // At Rennan the two parallel stairs pass through the old island,
   // rising in opposite directions to the existing footbridge. Connect
   // only their outside rails where a tread reaches the boarding level.
   function access(b,port,inner){
     const {back}=port,side=inner?-1:1;
     const openings=Array.from({length:8},()=>[]);
     for(const index of inner?[147301,147302]:[147297,147298]){
       const s=segments[index];
       if(s?.r.id!==(inner?22239:22238))continue;
       const u=(back[4].y-s.y-.056)*s.len/s.dy;
       const ends=[u-.936,u+.936];
       interchanges.set(s,{side,ends});
       s[side<0?'leftWall':'rightWall']=undefined;
       function end(t){
         const [x,y,z]=strip(s,t,s.half*side,s.y+s.dy*t/s.len+.056);
         let score=Infinity,n=0,pos;
         for(let i=0;i<8;i++){
           const a=back[i],c=back[i+1],dx=c.x-a.x,dz=c.z-a.z;
           const k=clamp(((x-a.x)*dx+(z-a.z)*dz)/(dx*dx+dz*dz));
           const q=blend(a,c,k),d=(q.x-x)**2+(q.z-z)**2;
           if(d<score){score=d;n=i+k;pos=q}
         }
         return {n,pos,p:{x,y,z}}
       }
       const l=end(ends[0]),r=end(ends[1]);
       extra(b,l.pos,r.pos,r.p,l.p,true);
       rail(b,l.pos,l.p);rail(b,r.pos,r.p);
       for(let i=0;i<8;i++)if(i<r.n&&i+1>l.n)openings[i].push([max(0,l.n-i),min(1,r.n-i)])
     }
     // Small cross-passages at both ends, well above the lower flights.
     openings[0].unshift([0,.39]);openings[7].push([.61,1]);
     for(let i=0;i<8;i++){
       let j=0;
       const point=k=>blend(back[i],back[i+1],k);
       for(const [lo,hi] of openings[i]){
         rail(b,point(j),point(lo));j=hi
       }
       rail(b,point(j),point(1))
     }
   }
   function landingGap(s,side){
     const gate=interchanges.get(s);
     if(gate?.side===side)return gate.ends
   }
   function platform(b){
     const banks=b.banks=[],stairs=b.id===4451485751;
     b.rails=[];b.landings=[];
     for(const line of lines){
       const stop=line.stops.find(o=>o.b===b);
       // North Station keeps a closed fence on the non-stopping side.
       const d=stop?.d??measure(line,b),side=b.split?1:-1,p=pose(line,d);
       const gates=stop?(b.split?curb:doors).map(u=>({...doorway(p,u,side,0),u,r:2.6})):[];
       const dir=sin(p.a)*b.co-cos(p.a)*b.si>0?1:-1;
       const lip=[],back=[],post=[];
       for(let i=0;i<=8;i++){
         const u=(i-4)*43.5/8*dir,q=at(line,d+u),c=cos(q.a)*side,v=sin(q.a)*side;
         // Trace the vehicle while stopped. The ends of the platform
         // follow the curve again outside the two rigid bodies.
         const edge=u>=-7.75&&u<=10.2?doorway(p,u,side):
           {x:q.x+c*1.48,z:q.z+v*1.48,y:q.y};
         edge.y+=.365;lip.push(edge);
         const orig=b.pts[i],other=b.split&&!line.inner;
         const reach=stairs?4.908:3.79;
         const mid=stairs||other?{x:q.x+c*reach,y:q.y+.075,z:q.z+v*reach,upper:false}:orig;
         if(stairs&&(i===2||i===6)){
           const shift=i===2?-.467:.467;
           mid.x+=shift*b.co;mid.z+=shift*b.si
         }
         if(b.split&&line.inner){
           const du=(mid.x-edge.x)*v-(mid.z-edge.z)*c;
           edge.x+=du*v;edge.z-=du*c
         }
         post.push(mid);
         const tail=b.split||stairs?{x:mid.x+c*1.901,y:q.y+.365,z:mid.z+v*1.901}:
           {x:mid.x,y:mid.y+.29,z:mid.z};
         back.push(tail);
         if(i){
           boarding(edge,tail,back[i-1]);boarding(edge,back[i-1],lip[i-1]);
           if(b.split)rail(b,back[i-1],tail)
         }
       }
       const width=hypot(lip[4].x-back[4].x,lip[4].z-back[4].z),narrow=width<2.11;
       const queue=clamp(1.48+width-.46,1.91,narrow?2.07:3.391);
       const apron=!b.split&&!stairs&&b.pts.some(p=>p.w<1.53);
       const port={side,p,gates,lip,back,post,narrow,apron,queue,independent:b.split||stairs};
       if(stop)stop.port=port;
       banks.push(port);
       if(stairs)access(b,port,line.inner)
     }
     BrtAccess.plan(b,boarding,rail);
     for(const port of banks){
       platformRails(b,port);
       for(const j of [0,8])BrtAccess.closeEnd(b,port,j,rail)
     }
     if(stairs)for(const i of [0,8]){
       const a=banks[0].back,c=banks[1].back,j=i?7:1;
       const l=blend(a[i],a[j],.39),r=blend(c[i],c[j],.39);
       extra(b,a[i],c[i],r,l);
       rail(b,a[i],c[i]);rail(b,l,r)
     }
   }
   function* prepare(){
     if(lines.length||brtStops.length!==29)return;
     for(const inner of [true,false]){
       const line=path(inner);
       if(!line)return;
       line.stops=[];line.period=0;
       yield;
       for(const b of brtStops){
         // North Station has two staggered, one-way platforms.
         if(b.id===(inner?5800181785:5800181786))continue;
         const d=measure(line,b),side=b.split?1:-1;
         const stop={b,d,side,x0:Infinity,x1:-Infinity,z0:Infinity,z1:-Infinity};
         line.stops.push(stop);
         if(line.stops.length%7===0)yield
       }
       const list=line.stops.sort((a,b)=>a.d-b.d);
       for(let i=0;i<list.length;i++){
         const stop=list[i];
         leg(line,stop,list[(i+1)%list.length]);
         if(stop.b.id===4451485751)line.phase=stop.start+(inner?1.2:-7.2);
         if(i%4===3)yield
       }
       line.headway=line.period/round(line.period/44);
       lines.push(line)
     }
     for(let i=0;i<brtStops.length;i++){
       platform(brtStops[i]);if(i%4===3)yield
     }
   }
   function draw(){
     if(!ready||lines.length!==2||typeof camera==='undefined'||!camera?.position||
       typeof model!=='function'||typeof M!=='function'||typeof BrtFleet==='undefined')return;
     const {x,y,z}=camera.position;
     if(x< -5900||x>4500||z< -17700||z> -8000||y>690||
       x> -3400&&x<1480&&z> -15100&&z< -10600)return;
     const online=typeof Online==='undefined'?null:Online;
     if(online?.arena)return;
     const stamp=online?.active?online.serverNow:null;
     const clock=Number.isFinite(stamp)?stamp*.001:typeof sim==='number'?sim:0;
     const reach=typeof isTouch!=='undefined'&&isTouch?345:486;
     for(const line of lines){
       const epoch=clock+line.phase;
       for(const stop of line.stops){
         if(x<stop.x0-reach||x>stop.x1+reach||z<stop.z0-reach||z>stop.z1+reach)continue;
         const phase=mod(epoch-stop.start,line.headway);
         const {b,port}=stop;
         // Identify the visit from the same clock as the doors. Riders
         // waiting on the platform keep their coat across the next stop.
         const visit=t=>{
           const state=sample(stop,t);
           state.serial=round((epoch-stop.start-t)/line.headway);
           return state
         };
         const near=hypot(x-port.p.x,z-port.p.z,y-port.p.y);
         if(near<146){
           const tile=tiles.get(id(floor(b.x/tileSpan),floor(b.z/tileSpan))),point=port.post[4];
           if(tile?.level>=2&&tile.mesh?.visible&&!CityProps.at('stop',point.x,point.y+.24,point.z)?.dead&&
             !earth.cut(port.p.x,port.p.z,port.p.y))
             BrtFleet.platform(stop,phase,visit(phase),clock,line.inner,near)
         }
         // The integral number of headways per lap also covers a leg
         // shorter than the headway. Each instant belongs to one leg.
         for(let t=phase;t<stop.span;t+=line.headway){
           const state=visit(t),p=pose(line,state.d);
           const dist=hypot(x-p.x,y-p.y,z-p.z);
           if(dist>reach||earth.active&&[7,1.5,-5].some(u=>{
             const q=doorway(p,u,0,0),dx=cos(q.a),dz=sin(q.a);
             return earth.cut(q.x,q.z,q.y)||earth.cut(q.x-dx,q.z-dz,q.y)||earth.cut(q.x+dx,q.z+dz,q.y)
           }))continue;
           if(dist<80)state.steer=clamp(sin(at(line,state.d+10).a-p.front.a),-.42,.42);
           BrtFleet.bus(p,state,line.inner,stop.side,dist,support,clock)
         }
       }
     }
   }
   return {joins,prepare,at,raw,draw,lines,pose,sample,doorway,trimRails,screen,recessed,floorAt,rayAt,fenceHit,landingGap}
 })();
