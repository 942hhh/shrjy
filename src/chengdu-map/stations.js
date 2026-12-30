 // Static BRT landmarks. Remeasure both directions locally, since a public
 // stop node can be on a carriageway or in the median. Double-sided stations
 // share a canopy. At Shuangqiaozi the busway follows separate lower decks.
 const brtStops=[];
 function prepareStops(){
   for(const [ref,x,z,name] of brtNodes){
     const anchor=nearest(x,z,null,41,v=>v.r.name==='二环高架路'||v.r.name.includes('快速公交'));
     if(!anchor)continue;
     const {s}=anchor,co=s.co,si=s.si,split=s.r.kind==='service';
     const isRing=b=>b.r.name==='二环高架路';
     const accept=b=>split?b.r.name.includes('快速公交'):isRing(b)&&b.co*co+b.si*si>.85;
     const opposite=b=>isRing(b)&&b.co*co+b.si*si<-.85;
     const pts=[];
     for(let i=0;i<=8;i++){
       const d=43.5*(i/8-.5),a=x+co*d,b=z+si*d;
       const u=nearest(a,b,null,46,accept),v=split?null:nearest(a,b,null,46,opposite);
       if(!u||!split&&!v)break;
       const left=(u.x-a)*(-si)+(u.z-b)*co-u.s.half;
       const right=split?left-3.24:(v.x-a)*(-si)+(v.z-b)*co+v.s.half;
       const offset=(left+right)*.5,median=max(.54,left-right),h=v?max(u.y,v.y):u.y;
       const X=a-si*offset,Z=b+co*offset;
       const upper=fine.get(cell(X,Z))?.ways.some(v=>nearCurve(v,X,Z,4.4)&&height(v,X,Z)>h+1.3&&height(v,X,Z)<h+6.53);
       pts.push({x:X,z:Z,y:h+.075,w:median*.5,upper})
     }
     if(pts.length!==9)continue;
     const p=pts[4],t=tile(p.x,p.z);
     const info={id:ref,name,x:p.x,z:p.z,y:p.y,pts,co,si,split,index:streetNameSlots+brtStops.length};
     brtStops.push(info);(t.stops??=[]).push(info)
   }
 }
 function stationSign(c,b){
   c.save();c.translate(b.index%8*256,floor(b.index/8)*64);
   c.fillStyle='#11475a';c.fillRect(0,0,256,64);
   c.fillStyle='#e59635';c.fillRect(0,56,256,8);
   c.fillStyle='#eeb443';c.font='900 22px sans-serif';c.textAlign='left';
   c.fillText('BRT',7,37,43);c.fillStyle='#fff5e6';
   c.textBaseline='middle';c.textAlign='center';c.font='700 31px "Microsoft YaHei UI",sans-serif';
   c.fillText(b.name.replace(/（.+?）/g,''),152,30,192);c.restore()
 }
 // Replace the planter only along the boarding face. The supporting
 // edge, cutouts, destructible section and collision stay in one place.
 function stationScreen(g,s,lod,side,begin,end,low,high){
   const v=side*s.half,inner=v-side*.041,outer=v+side*.092;
   if(brt.recessed(s,side,(begin+end)*.5)){
     panel(g,s,begin,end,outer,low,low+.213,high,high+.213,0xbab9b2);
     bar(g,s,begin,end,inner,outer,low+.213,high+.213,0x6e7e82);
     return
   }
   panel(g,s,begin,end,outer,low,low+.61,high,high+.61,0xbab9b2);
   panel(g,s,begin,end,v,low+.61,low+1.046,high+.61,high+1.046,0x4d7882);
   bar(g,s,begin,end,inner,outer,low+1.067,high+1.067,0xd8e3de);
   if(lod<3)return;
   panel(g,s,begin,end,inner,low+.327,low+.645,high+.327,high+.645,0x66747b);
   panel(g,s,begin,end,inner-.009*side,low+.561,low+.623,high+.561,high+.623,0xeaa93a);
   panel(g,s,begin,end,inner,low+1.008,low+1.087,high+1.008,high+1.087,0xe9e5cc);
   const n=max(1,round((end-begin)/1.667));
   for(let j=0;j<n;j++){
     const u=mix(begin,end,j/n),[x,y,z]=strip(s,u,v,mix(low,high,j/n));
     box(g,x,y+.381,z,.081,.766,.13,atan2(s.si,s.co),0x99a9ae)
   }
 }
 function station(g,b,lod){
   const {co,si,index}=b,a=atan2(si,co);
   const V=(p,h=0)=>[p.x,p.y+h,p.z];
   const point=(p,r,h,d=0)=>[p.x-r*si+co*d,p.y+h,p.z+r*co+si*d];
   const blend=(p,q,k,h=0)=>[mix(p.x,q.x,k),mix(p.y,q.y,k)+h,mix(p.z,q.z,k)];
   const span=(p,q)=>hypot(p.x-q.x,p.z-q.z);
   const flat=b.id===4451485751,gold=b.id===4451485758,truss=b.id===5800181784;
   const wing=b.id===4451485766,tileRoof=b.id===4451485769;
   const twin=b.id===5800181786||b.id===5800181785;
   const metal=tileRoof?0x6e4031:truss?0x5a5753:0x426071;
   const edge=tileRoof?0x966343:0xbfcacf,yellow=0xf8bd40,lamp=0xfeeeb8;
   const paint=tileRoof?0x414952:flat?0x7096a2:twin?0x6591a1:truss?0x879698:0xa6b5b9;
   const trim=tileRoof?0x9a3529:gold?0xe3a438:truss?0xce6d37:twin?0x9f4b41:0x208483;
   const lift=i=>wing?max(0,abs(i-4)-1)**2*.112:twin?.44-.114*abs(i-4):0;
   const crown=tileRoof?.532:flat||gold?.018:truss?.09:.219;
   function slab(p,q,r,s){
     g.quad(V(p),V(q),V(r),V(s),0xbabbb3,-16);
     g.quad(V(p,-.638),V(q,-.638),V(r,-.638),V(s,-.638),0x888d8f);
     for(const [x,z] of [[p,s],[q,r]])g.quad(V(x),V(z),V(z,-.64),V(x,-.64),0xaab0ad)
   }
   function bank(port){
     const {lip,back}=port;
     for(let i=1;i<=8;i++){
       const p=lip[i],q=back[i],r=back[i-1],s=lip[i-1];
       slab(p,q,r,s);
       // Keep the yellow safety strip and contrasting nosing level
       // with the sloping platform, including split-height stops.
       const w=span(p,q),d=span(s,r);
       const rim=(u,v,h,c)=>g.quad(blend(p,q,u/w,h),blend(p,q,v/w,h),
         blend(s,r,v/d,h),blend(s,r,u/d,h),c);
       rim(.14,.332,.022,yellow);
       if(lod<3)continue;
       rim(.005,.11,.016,0x575f62);rim(.394,.44,.024,0xffedbc);
       if(w>2.02&&d>2.02){
         rim(1.593,1.793,.029,0xeeb94e);
         rim(1.662,1.711,.044,0xd59637)
       }
       const L=(u,h,t)=>{
         const c=blend(p,q,u/w,h),v=blend(s,r,u/d,h);
         return c.map((x,j)=>mix(x,v[j],t))
       };
       for(let j=0;j<13;j++){
         const k=(j+.5)/13;
         g.quad(L(.183,.032,k-.014),L(.29,.032,k-.014),
           L(.29,.032,k+.014),L(.183,.032,k+.014),0xffe8a7)
       }
     }
     for(const i of [0,8]){
       const p=lip[i],q=back[i];g.quad(V(p),V(q),V(q,-.641),V(p,-.641),0x819093)
     }
   }
   function fence(row){
     const {a:p,c:q}=row,first=g.index.length;
     const n=ceil(span(p,q)/1.74);
     g.quad(V(p,.057),V(q,.057),V(q,.232),V(p,.232),metal);
     g.quad(V(p,1.007),V(q,1.007),V(q,1.073),V(p,1.073),edge);
     if(lod===3){
       const m=atan2(q.z-p.z,q.x-p.x);
       g.quad(V(p,.47),V(q,.47),V(q,.521),V(p,.521),metal);
       if(abs(p.y-q.y)>.486){
         // A short inset lamp under the rail picks out the stair at night.
         g.quad(blend(p,q,.297,.963),blend(p,q,.413,.963),
           blend(p,q,.413,1.007),blend(p,q,.297,1.007),lamp,-3)
       }
       for(let j=0;j<=n;j++){
         const [x,y,z]=blend(p,q,j/n);box(g,x,y,z,.061,1.087,.082,m,metal)
       }
     }
     CityProps.rail(g,first,row,1,0,span(p,q),V(p),V(q),true)
   }
   function seat(p,r){
     const pos=(u,h,d,w,t,l,c)=>{const [x,y,z]=point(p,r+u,h,d);box(g,x,y,z,w,t,l,a,c)};
     pos(0,.705,0,2.38,.109,.524,0x668c91);
     pos(-.208,1.07,0,2.38,.23,.108,0x4d707a);
     for(const d of [-.945,.945]){
       pos(0,.275,d,.102,.432,.362,metal);
       pos(-.207,.81,d,.097,.473,.091,edge)
     }
     for(const d of [-.584,0,.584])pos(0,.812,d,.041,.041,.499,edge)
   }
   function sun(p,r){
     const disk=(i,k)=>point(p,r,4.681+k*sin(i),k*cos(i));
     const step=PI/12;
     for(let j=0;j<24;j++){
       const t=j*step;
       g.quad(disk(t,.479),disk(t,.696),disk(t+step,.696),disk(t+step,.479),yellow,-3);
       if(j%2===0)g.triangle(disk(t,.486),disk(t+step,.486),disk(t+step*2,.199),0xe89931)
     }
   }
   function roofPanes(i,r,v,pos,prior,ridge){
     // Split the upper skin at the metal seams and skylight mullions.
     // Off-axis views should never see a second coplanar roof.
     const at=(x,t)=>{
       const h=ridge-crown*x,p=pos(x*r,h),q=prior(x*v,h);
       return [mix(p[0],q[0],t),mix(p[1],q[1],t),mix(p[2],q[2],t)]
     };
     const strip=(x,z,lo,hi,c)=>g.quad(at(x,lo),at(z,lo),at(z,hi),at(x,hi),c);
     const frame=tileRoof?0x252c32:0xdde4df;
     if(tileRoof){
       for(let k=0;k<8;k++){
         strip(k/8,k/8+.024,0,1,frame);
         strip(k/8+.024,(k+1)/8,0,1,k%2?0x414952:0x48505a)
       }
       return
     }
     const l=flat?.126:truss?.14:.295,h=flat?.866:truss?.773:.56;
     strip(0,.043,0,1,frame);
     strip(.043,l,0,1,paint);
     strip(h,.949,0,1,paint);
     strip(.949,1,0,1,wing?0x558c98:gold?0xb78743:frame);
     const n=flat||truss?4:3;
     for(let j=0;j<n;j++){
       const shade=(i+j)%2;
       const tint=flat||truss?shade?0x648d9b:0x729eaa:shade?0x8097a1:0x8b9fa8;
       strip(l,h,j/n,j/n+.017,frame);
       strip(l,h,j/n+.017,(j+1)/n,tint)
     }
   }
   function shelter(posts,ports){
     const offsets=[];
     for(let i=0;i<=8;i++){
       const p=posts[i],q=posts[i-1],old=offsets[i-1],first=g.index.length;
       const pos=(r,h,d)=>point(p,r,h,d);
       const offset=offsets[i]=[-1.865,1.865];
       for(const port of ports){
         const face=port.lip[i],k=(face.x-p.x)*(-si)+(face.z-p.z)*co;
         offset[k<0?0:1]=k+(k<0?-.41:.41)
       }
       // The standard extruded aluminium canopy is shallow enough to
       // pass under the crossing walkway. A few stops have a raised end.
       const rise=lift(i),eave=3.871+rise,ridge=eave+crown,beam=eave-.186;
       const prev=lift(i-1)-rise;
       const available=!p.upper||b.id===4451485767;
       const roof=i&&available&&(!q.upper||b.id===4451485767);
       const exit=b.paths?.find(path=>path.p===p);
       const portal=exit||ports.some(port=>port.apron);
       if(available){
         // Keep the original base address under the threshold. A
         // two-legged end frame leaves the stair centreline clear.
         if(portal){
           const leg=(x,y,z)=>{
             box(g,x,y,z,.113,p.y+beam+.043-y,.099,a,metal);
             if(lod===3){
               box(g,x,y+.638,z,.133,.155,.121,a,yellow);
               box(g,x,p.y+beam-.162,z,.163,.194,.128,a,edge)
             }
           };
           if(exit)for(const s of [-1,1]){
             const [x,y,z]=pos(s*exit.r,.285,0);leg(x,y,z)
           }else for(const {lip,back} of ports){
             const v=blend(lip[i],back[i],.089/span(lip[i],back[i]));leg(...v)
           }
           box(g,p.x,p.y+beam,p.z,.257,ridge-beam-.081,.269,a,metal)
         }else box(g,p.x,p.y+.24,p.z,.258,ridge-.309,.264,a,metal);
         const [x,y,z]=pos((offset[0]+offset[1])/2,beam,0);
         box(g,x,y,z,.218,.139,offset[1]-offset[0],a,edge);
         if(lod===3){
           if(!portal){
             box(g,p.x,p.y+.287,p.z,.386,.439,.367,a,0x63777b);
             box(g,p.x,p.y+3.147+rise,p.z,.292,.14,.292,a,yellow)
           }
           if(gold&&i===4)for(const s of [-1,1]){
             const r=offset[s>0?1:0]*.947;
             sun(p,r);
             const [X,Y,Z]=pos(r,3.871,0);box(g,X,Y,Z,.127,.221,.101,a,metal)
           }
           for(const side of [-1,1]){
             const [u,h,v]=pos(side*.26,3.496+rise,0);
             box(g,u,h,v,.161,.203,.561,a,metal);
             if(tileRoof)box(g,u,h-.128,v,.138,.131,.364,a,edge);
             const fac=offset[side===1?1:0];
             if(i%4===2&&abs(fac)>1.015){
               // At a two-legged frame hang the plate between posts.
               // Let its hangers follow the changing height of the beam.
               const between=portal&&roof,center=between?-2.71875:0;
               const slope=between?prev+q.y-p.y:0,dh=min(0,slope)*.76;
               const v=between?old[side===1?1:0]-fac-(q.x-p.x)*si+(q.z-p.z)*co:0;
               const r=fac-side*.619+v*.5,d=side*2.087;
               const at=(h,u)=>pos(r,h+dh,center+u);
               g.quad(at(2.531,-d),at(2.531,d),at(3.563,d),at(3.563,-d),index,-8,1,1);
               const [X,Y,Z]=pos(r-side*.061,2.478+dh,center);
               box(g,X,Y,Z,4.266,1.139,.096,a,metal);
               for(const k of [-1.57,1.57]){
                 const [u,h,v]=at(3.55,k);
                 box(g,u,h,v,.067,.207+rise-dh-slope*(center+k)/5.4375,.061,a,metal)
               }
             }
           }
           if((i===1||i===7)&&offset[1]-offset[0]>4.59&&!portal)seat(p,.491)
         }
       }
       if(roof)for(let j=0;j<2;j++){
         const r=offset[j],v=old[j],side=j?1:-1;
         const prior=(u,h)=>point(q,u,h+prev);
         if(lod===3)roofPanes(i,r,v,pos,prior,ridge);
         else g.quad(pos(0,ridge),pos(r,eave),prior(v,eave),prior(0,ridge),paint);
         g.quad(pos(r,eave),pos(r,beam),prior(v,beam),prior(v,eave),0xe6e7d7);
         g.quad(pos(r,beam),pos(0,ridge-.174),prior(0,ridge-.174),prior(v,beam),0xbfc7c7);
         if(lod===2)continue;
         g.quad(pos(r+.018*side,beam+.005),pos(r+.018*side,beam+.079),
           prior(v+.018*side,beam+.079),prior(v+.018*side,beam+.005),trim);
         g.quad(pos(r-side*.516,beam-.027),pos(r-side*.658,beam-.027),
           prior(v-side*.658,beam-.027),prior(v-side*.516,beam-.027),lamp,-3);
         if(truss){
           const P=(k,h)=>{
             const q=pos(r,h),w=prior(v,h);
             return q.map((u,n)=>mix(u,w[n],k))
           };
           g.quad(P(0,4.447),P(0,4.522),P(1,4.522),P(1,4.447),metal);
           for(let k=0;k<6;k++){
             const u=k/6,v=(k+1)/6,h=k%2?4.453:eave,z=k%2?eave:4.453;
             g.quad(P(u,h),P(v,z),P(v,z+.067),P(u,h+.067),metal)
           }
         }
       }
       if(g.index.length>first){
         const center=roof?(offset[0]+offset[1]+old[0]+old[1])*.25:0;
         const shade=roof?CityProps.body((p.x+q.x)*.5-center*si,(p.y+q.y+prev+crown)*.5+eave-.093,
           (p.z+q.z)*.5+center*co,span(p,q),.218+crown+abs(prev+q.y-p.y),
           (offset[1]-offset[0]+old[1]-old[0])*.5,paint,-a):null;
         CityProps.tag(g,first,'stop',p.x,p.y+.24,p.z,.26,portal?.051:4.13+rise,metal,shade)
       }
     }
   }
   if(!b.banks){
     // Minimal road-only previews can omit the expansion needed for the
     // moving ring. Their surveyed platforms still remain in the map.
     const shore=s=>b.pts.map(p=>({x:p.x-s*si*p.w,y:p.y+.29,z:p.z+s*co*p.w}));
     bank({lip:shore(1),back:shore(-1)});shelter(b.pts,[]);return
   }
   for(const port of b.banks)bank(port);
   BrtAccess.draw(g,b,lod);
   for(const [p,q,r,s,l,m] of b.landings){
     if(l){slab(p,l,m,s);slab(l,q,r,m)}else slab(p,q,r,s)
   }
   for(const row of b.rails)fence(row);
   // Preserve the two end columns of the pedestrian cross-passages.
   if(b.landings.length)for(const i of [0,8]){
     const p=b.pts[i],first=g.index.length;
     box(g,p.x,p.y+.24,p.z,.249,4.079,.254,a,metal);
     box(g,p.x,p.y+4.28,p.z,.404,.118,1.871,a,metal);
     if(lod===3)box(g,p.x,p.y+4.19,p.z,.298,.102,1.784,a,lamp,-3);
     CityProps.tag(g,first,'stop',p.x,p.y+.24,p.z,.26,4.13,metal)
   }
   if(b.banks[0].independent){
     for(const port of b.banks)shelter(port.post,[port])
   }else shelter(b.pts,b.banks)
 }
