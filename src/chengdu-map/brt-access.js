 // Pedestrian links have their own surveyed clearances. A broad median
 // takes flights between the decks. A pinched median needs a crossing
 // above the traffic and a return stair beside the lower street.
 const BrtAccess=(()=>{
   // Direct routes: end, kerb extension, half width, skew, slope,
   // landing offset and bank. A signed kerb extension ends on the walk.
   const stairs={
     4451485758:[[-1,-14.28],[1,12.81]],
     4451485772:[[-1,-17.22],[1,15.12]],
     4451485771:[[-1,-18.06,.88,0,.53]],
     4451485774:[[-1,12.18],[1,-10.29]],
     4451485749:[[1,-18.9]],
     4451485762:[[-1,-20.16,.76]],
     5800181784:[[-1,11.76]],
     1305816722:[[-1,12.6],[1,-11.34]],
     4451485753:[[-1,-7.98]],
     5800160599:[[1,-2.73]],
     4451485754:[[1,4.2,.76,-.288],[1,-3.57,.91,0,.48,0,1]],
     4451485755:[[-1,4.2],[-1,-7.14,.88,.256,.48,0,1]],
     4451485770:[[-1,-1.47,.88,-.064]],
     4451485775:[[1,-7.14,.75,-.1]],
     4451485761:[[-1,2.31,.88,-.128]],
     4451485750:[[1,-3.15,.75,-.1,.58,.31]],
     4451485766:[[-1,12.6],[1,-13.44]],
     4451485768:[[-1,13.86],[1,-14.49]],
     4451485757:[[-1,13.44,.64]],
     4451485763:[[-1,16.38],[1,-12.18]],
     4451485752:[[-1,-14.7],[1,17.43]]
   };
   // Overpasses: end, street-side stair direction, span station,
   // tower position and two local offsets to the nearest pavement.
   const crossings={
     4451485773:[1,1,36,-30,10.11],
     4451485756:[1,-1,34.5,18,-4.44],
     5800181786:[1,1,36,-26.5,9.48,2.56],
     4548211615:[-1,1,39,28.5,-7.59,-.34],
     4451485767:[-1,-1,34.5,-29,13.26,-2.98],
     4451485769:[1,1,37.5,19.5,2.13],
     5800181785:[-1,1,36,-34,-5.825]
   };
   // Side concourses connect the higher middle landings to the far
   // pavement. Each entry gives the landing, tower axis, transverse
   // offset, tree clearance shift and offsets to the pavement.
   const halls={
     4451485774:{'-1':[3,-1,-38.05,1,9.06],1:[3,1,32.15,-5.75,-7.59]},
     4451485762:{'-1':[3,-1,38.3,1.75,7.59]},
     5800181784:{'-1':[3,-1,-30.4,-7.5,7.59,.34]},
     1305816722:{1:[2,-1,31.1,.5,-7.38]},
     4451485750:{1:[3,1,27.7,0,-6.33]},
     4451485766:{'-1':[3,-1,-35.05,-4.25,8.01],1:[3,-1,32.7,-5.5,-8.22]}
   };
   const lerp=(a,b,t)=>({x:mix(a.x,b.x,t),y:mix(a.y,b.y,t),z:mix(a.z,b.z,t)});
   const span=(a,b)=>hypot(b.x-a.x,b.z-a.z);
   function plan(b,boarding,rail){
     const {co,si}=b;
     const local=(u,v,y)=>({x:b.x+co*u-si*v,z:b.z+si*u+co*v,y});
     const origin=p=>[(p.x-b.x)*co+(p.z-b.z)*si,(p.z-b.z)*co-(p.x-b.x)*si];
     const paths=b.paths=[],parts=b.walkways=[],posts=b.supports=[];
     const piers=(u,v,h,width=.245)=>posts.push({...local(u,v,0),h,width});
     function slab(p,q,r,s,style,turn=0){
       parts.push({p,q,r,s,style,turn});
       boarding(p,q,r,true);boarding(p,r,s,true)
     }
     function edge(p,q,base){
       const n=max(1,round(span(p,q)/3.56));
       for(let j=0;j<n;j++)rail(b,lerp(p,q,j/n),lerp(p,q,(j+1)/n),base)
     }
     // P and Q are a cross-section on the same level, R and S the
     // next. A landing joins the ends of the two stair stringers.
     function strip(u,v,h,x,z,y,w,base,open){
       const p=local(u,v-w,h),q=local(u,v+w,h);
       const r=local(x,z+w,y),s=local(x,z-w,y);
       slab(p,q,r,s,abs(h-y)>.12?'flight':'pad');
       if(open!==-1)edge(p,s,base);
       if(open!==1)edge(q,r,base);
       if(open)return open===1?[q,r]:[p,s]
     }
     function route(sign,r,k){
       const j=sign<0?0:8,port=b.banks[k],p=port.post[j];
       const [u,v]=origin(p),h=port.back[j].y;
       const path={sign,r,port,p,j,points:[local(u,v,h)]};
       paths.push(path);
       return {u,v,h,path}
     }
     const w=.825;
     function approach(path,x,z,h,side,len,shift=0){
       const edge=z+side*Math.sign(len),end=x+shift,w=.815;
       if(b.id===5800181785){
         // The street frontage west of North Station is already built
         // up. Round its eastern corner instead of cutting through it.
         const turn=z+len,far=x+15.44,stop=-19.065;
         const P=(i,j)=>local(i,j,h);
         slab(P(x-w,edge),P(x+w,edge),P(x+w,turn+w),P(x-w,turn+w),'path');
         slab(P(x-w,turn+w),P(x-w,turn-w),P(far+w,turn-w),P(far+w,turn+w),'path');
         slab(P(far-w,turn+w),P(far+w,turn+w),P(far+w,stop),P(far-w,stop),'path');
         path.points.push(P(x,turn),P(far,turn),P(far,stop));
         return
       }
       slab(local(x-w,edge,h),local(x+w,edge,h),local(end+w,z+len,.086),local(end-w,z+len,.086),'path');
       path.points.push(local(end,z+len,.086))
     }
     function tower(path,U,y,d,center,link,shift){
       const points=path.points,s=Math.sign(center);
       const count=ceil(y/3.51),rise=(y-.072)/count,stair=rise/.511;
       const depth=stair+2*w;
       const far=U+d*depth;
       // Two flights per storey. The landing has a rail across the unused
       // half on the roof, with an opening on the street at the bottom.
       for(let i=0;i<=count;i++){
         const e=i%2?-d:d,dir=i%2?-s:s;
         const x=i%2?far:U,z=center+dir*w,height=y-rise*i;
         const P=(dx,dz)=>local(x+dx*e,center+s*dz,height);
         slab(P(-w,-2*w),P(w,-2*w),P(w,2*w),P(-w,2*w),i===count?'entry':'pad');
         if(i<count)edge(P(-w,-2*w),P(-w,2*w));
         if(i)edge(P(-w,-2*w),P(w,-2*w));
         edge(P(-w,2*w),P(w,2*w));
         if(!i)edge(P(w,-2*w),P(w,0));
         if(i)points.push(local(x,center-dir*w,height));
         if(i===count){
           const a=x-e*w,f=a-e*1.12,g=center-dir*w;
           path.entry=local(x,g,height);
           path.tower=true;path.face=-e;path.beacon=local(a-e*.092,g,height);
           slab(local(a,g-w,height),local(a,g+w,height),local(a-e*2,g+w,height),local(a-e*2,g-w,height),'entry');
           points.push(local(f,g,height));
           approach(path,f,g,height,w,link,shift);
           break
         }
         strip(x+e*w,z,height,x+e*(w+stair),z,height-rise,.769);
         points.push(local(x,z,height),local(x+e*w,z,height),local(x+e*(w+stair),z,height-rise))
       }
       for(const dir of [-1,1]){
         piers(U-d*w,center+dir*2*w,y-.25);
         piers(far+d*w,center+dir*2*w,y-rise-.25)
       }
     }
     function concourse(main,U,v,y,left,right,[,d,center,shift,link,du]){
       const s=Math.sign(center),end=abs(center-v)-2*w;
       const P=(u,z)=>local(U+u,v+s*z,y);
       const h=3.13,l=1.56,r=5.816;
       slab(left,right,P(w,l),P(-w,l),'pad');
       edge(left,P(-w,l));edge(right,P(w,l));
       slab(P(-h,l),P(h,l),P(h,r),P(-h,r),'hall',-main.sign);
       for(const i of [-1,1]){
         edge(P(i*w,l),P(i*h,l));
         edge(P(i*h,l),P(i*h,r));
         edge(P(i*h,r),P(i*w,r));
         edge(P(i*w,r),P(i*w+shift,end))
       }
       slab(P(-w,r),P(w,r),P(shift+w,end),P(shift-w,end),'passage');
       const path={...main,branch:true,points:[...main.points.slice(0,-1),P(0,0),P(0,l),P(0,r),P(shift,end)]};
       paths.push(path);
       tower(path,U+shift,y,d,center,link,du)
     }
     for(const row of stairs[b.id]||[]){
       const [sign,link,r=.91,skew=0,slope=.48,offset=0,k=0]=row;
       const {u,v,h,path}=route(sign,r,k);
       const count=ceil(h/3.45),run=(h-.072)/slope/count;
       let x=u,z=v,y=h;
       const hall=halls[b.id]?.[sign];
       function stretch(length,drop,shift=0,opening){
         const i=x+length*sign,j=z+length*skew+shift,l=y-drop;
         const outline=strip(x,z,y,i,j,l,r,null,opening);
         path.points.push(local(i,j,l));
         if(outline){
           const [left,right]=sign>0?outline:outline.reverse();
           concourse(path,(x+i)*.5,(z+j)*.5,l,left,right,hall)
         }
         x=i;z=j;y=l
       }
       stretch(1.66,0,offset);
       for(let i=1;i<=count;i++){
         stretch(run,slope*run);
         if(i===count)break;
         // Over a lower road, carry the landing on the side beams.
         const first=b.id===4451485775||b.id===4451485761?3:b.id===4451485750?4:1;
         if(i>=first)piers(x+sign*.78,z+.78*skew,y-.264,.332);
         stretch(1.56,0,0,hall?.[0]===i?Math.sign(hall[2]):0)
       }
       path.entry=local(x,z,y);
       // A flush stone apron leaves the through pavement unobstructed.
       x+=sign*1.99;
       const a=local(x-sign*1.99,z-r,y),c=local(x-sign*1.99,z+r,y);
       slab(a,c,local(x+sign*.881,z+r,y),local(x+sign*.881,z-r,y),'entry');
       path.points.push(local(x,z,y));
       approach(path,x,z,y,r,link)
     }
     const crossing=crossings[b.id];
     if(!crossing)return;
     const [sign,d,line,center,link,du]=crossing;
     b.crossing=sign;
     // The two overlapping carriageway outlines turn together on the
     // Wukuaishi approach. Follow their common seam for the first rise.
     const skew=b.id===4451485756?.027:0;
     const r=skew?.663:.741,{u,v:start,h,path}=route(sign,r,0);
     const pole=5.49,y=h+pole,U=line*sign,s=Math.sign(center);
     const run=(abs(U-u)-w-2.82)*.5;
     let a=u,level=h,v=start;
     const points=path.points;
     function ascend(l,dh){
       strip(a,v,level,a+sign*l,v+skew*l,level+dh,r,h);
       a+=sign*l;level+=dh;v+=skew*l;
       points.push(local(a,v,level))
     }
     ascend(1.39,0);ascend(run,pole*.5);ascend(1.43,0);ascend(run,pole*.5);
     const m=U-sign*w,n=U+sign*w,outer=center-2*w*s;
     slab(local(m,v-s*w,y),local(n,v-s*w,y),local(n,v+s*w,y),local(m,v+s*w,y),'pad');
     slab(local(m,v+s*w,y),local(n,v+s*w,y),local(n,outer,y),local(m,outer,y),'bridge');
     edge(local(m,v-s*w,y),local(n,v-s*w,y));
     edge(local(m,v+s*w,y),local(m,outer,y));
     edge(local(n,v-s*w,y),local(n,outer,y));
     points.push(local(U,v,y));
     // A bearing across the median seam rests just below both decks.
     // On the west station approach the decks slope away from the stop.
     const foot=local(U,v,y);
     let below=h;
     for(const road of fine.get(cell(foot.x,foot.z))?.ways||[]){
       if(!nearCurve(road,foot.x,foot.z,.98))continue;
       const base=height(road,foot.x,foot.z);
       if(abs(h-base)<1.47)below=min(below,base)
     }
     b.centerPier={...foot,bottom:below-.098};
     tower(path,U,y,d,center,link,du)
   }
   function closeEnd(b,port,j,rail){
     const lip=port.lip[j],back=port.back[j],post=port.post[j],w=span(lip,back);
     if(w<=1.214)return;
     const path=b.paths?.find(o=>o.p===post);
     const lo=1.212/w;
     if(!path)return rail(b,lerp(lip,back,lo),back);
     const mid=span(lip,post)/w,p=mid-path.r/w,q=mid+path.r/w;
     if(p>lo)rail(b,lerp(lip,back,lo),lerp(lip,back,p));
     if(q<1)rail(b,lerp(lip,back,q),back)
   }
   function drawHall(g,p,q,r,s,lod,a,turn){
     const frame=0x4d7382,brass=0xf0b246,stone=0xe7e6d7,lamp=0xfff6c8;
     const P=(u,v,h)=>V(lerp(lerp(p,q,u),lerp(s,r,u),v),h);
     function V(o,h){return [o.x,o.y+h,o.z]}
     function piece(u,v,h,w,d,t,c,style=0){
       const [x,y,z]=P(u,v,h);
       box(g,x,y,z,w,t,d,a,c,style)
     }
     const wall=(u,h,k,c)=>g.quad(P(u,0,h),P(u,1,h),P(u,1,k),P(u,0,k),c);
     const fascia=(v,h,k,c)=>g.quad(P(0,v,h),P(1,v,h),P(1,v,k),P(0,v,k),c);
     // The roof and the four fixed columns stream and repair in pairs.
     for(const u of [.012,.988]){
       for(const v of [.021,.979]){
         const first=g.index.length;
         piece(u,v,0,.169,.169,2.948,frame);
         if(v<.5){
           const l=u<.5?0:.5,t=l+.5;
           g.quad(P(l,0,2.743),P(t,0,2.743),P(t,1,2.743),P(l,1,2.743),stone);
           g.quad(P(l,0,2.946),P(t,0,2.946),P(t,1,2.946),P(l,1,2.946),0x7e9daa);
           if(lod===3)g.quad(P(l+.23,.073,2.721),P(l+.27,.073,2.721),
             P(l+.27,.927,2.721),P(l+.23,.927,2.721),lamp,-3)
         }
         const [x,y,z]=P(u,v,0),[X,Y,Z]=P(u<.5?.25:.75,.5,2.843);
         const roof=v<.5?CityProps.body(X,Y,Z,3.13,.203,4.256,stone,-a):null;
         CityProps.tag(g,first,'stop',x,y,z,.169,2.948,frame,roof)
       }
     }
     for(const u of [0,1]){
       wall(u,.039,.756,frame);
       wall(u,2.455,2.949,frame);
       fascia(u,2.691,2.951,frame);
       if(lod===3){
         wall(u,.756,.824,brass);
         for(const v of [.25,.5,.75])piece(u,v,.829,.068,.072,1.704,frame)
       }
     }
     // Suspended wayfinding above the open gates. Both panels point
     // toward the ascending flight, which reverses at the far landing.
     const sign=g.index.length;
     piece(.5,.5,2.172,2.36,.142,.435,0x146e73);
     for(const d of [-1,1]){
       piece(.5+d*.119,.5,2.6,.056,.058,.156,frame);
       if(lod!==3)continue;
       const tip=(u,h)=>P(.5+u*turn/6.26,.5+d*.019,h);
       for(const k of [-1,1]){
         const x=k*.746;
         g.quad(tip(x-.216,2.368),tip(x+.13,2.368),tip(x+.13,2.433),tip(x-.216,2.433),lamp,-3);
         for(const j of [-1,1]){
           const h=2.401+j*.138;
           g.quad(tip(x-.028,h),tip(x+.056,h),tip(x+.211,2.401),tip(x+.127,2.401),lamp,-3)
         }
       }
       const v=.5+d*.019;
       piece(.5,v,2.284,.365,.015,.259,stone);
       piece(.5,v+d*.0026,2.383,.303,.014,.114,0x174455);
       for(const k of [-1,1]){
         piece(.5+k*.018,v,2.244,.053,.015,.043,frame);
         piece(.5+k*.018,v+d*.0026,2.311,.063,.014,.046,lamp,-3)
       }
     }
     const [X,Y,Z]=P(.5,.5,2.172);
     CityProps.tag(g,sign,'sign',X,Y,Z,.081,.437,frame,
       CityProps.body(X,Y+.218,Z,2.36,.435,.142,0x146e73,-a));
     // Static open fare gates. Leave the middle accessible lane clear.
     for(const u of [.13,.357,.643,.87]){
       const first=g.index.length;
       piece(u,.497,0,.273,1.184,.892,0x9ba7ad);
       piece(u,.497,.89,.292,1.253,.13,0x324955);
       if(lod===3){
         for(const side of [-1,1]){
           piece(u,.5+side*.11,1.022,.214,.238,.049,0x143e47);
           piece(u,.5+side*.111,1.074,.152,.09,.014,0x3cbbbe,-3);
           piece(u,.497+side*.142,.687,.154,.018,.062,0x4ade87,-3)
         }
         piece(u,.497,.162,.282,1.199,.052,brass)
       }
       const [x,y,z]=P(u,.497,0),shape=CityProps.body(x,y+.513,z,.288,1.026,1.239,0x9ba7ad,-a);
       CityProps.tag(g,first,'stop',x,y,z,.273,1.026,frame,shape)
     }
   }
   function draw(g,b,lod){
     const {co,si}=b,a=atan2(si,co),fine=lod===3;
     const metal=0x426272,tint=0x1e797c,cream=0xdedecf,lamp=0xffedaf;
     const V=(p,h=0)=>[p.x,p.y+h,p.z];
     for(const {p,q,r,s,style,turn} of b.walkways){
       const stairs=style==='flight',bridge=style==='bridge'||style==='passage';
       const lo=style==='entry'||style==='path';
       const gauge=bridge?.454:lo?.102:.291;
       const left=(k,h)=>V(lerp(p,s,k),h),right=(k,h)=>V(lerp(q,r,k),h);
       const band=(u,z,h,c,sty=0)=>g.quad(left(u,h),right(u,h),right(z,h),left(z,h),c,sty);
       if(fine&&stairs){
         // Split at each riser. The walkable plane passes through the
         // centre of each tread, so the visual error is half a riser.
         const n=ceil(abs(p.y-s.y)/.174),dh=(s.y-p.y)/n;
         for(let i=0;i<n;i++){
           const u=i/n,t=(i+1)/n;
           const P=(f,w)=>[mix(p.x,s.x,f),p.y+dh*w,mix(p.z,s.z,f)];
           const Q=(f,w)=>[mix(q.x,r.x,f),p.y+dh*w,mix(q.z,r.z,f)];
           const tread=(u,t,c)=>g.quad(P(u,i+.5),Q(u,i+.5),Q(t,i+.5),P(t,i+.5),c);
           const head=dh<0?t:u,x=head+(dh<0?-.126:.126)/n;
           tread(dh<0?u:x,dh<0?x:t,0xc9cabb);
           tread(min(head,x),max(head,x),i%4===0||i===n-1?0xf7bc44:0xe6e6dd);
           g.quad(P(u,i?i-.5:i),Q(u,i?i-.5:i),Q(u,i+.5),P(u,i+.5),0x76838a)
         }
         g.quad(V(s),V(r),V(r,-dh*.5),V(s,-dh*.5),0x76838a)
       }else g.quad(V(p),V(q),V(r),V(s),bridge?0xbac2bd:0xc5bfb2,-16);
       if(!lo)g.quad(V(p,-gauge),V(q,-gauge),V(r,-gauge),V(s,-gauge),metal);
       for(const [u,v] of [[p,s],[q,r]]){
         const c=lo?0x9d9b8e:cream;
         g.quad(V(u,-gauge),V(v,-gauge),V(v,stairs?.103:0),V(u,stairs?.103:0),c);
         if(lo||!fine)continue;
         const x=(u.x-v.x)/span(u,v),z=(u.z-v.z)/span(u,v);
         const rib=(o,h)=>[o.x-z*.014,o.y+h,o.z+x*.014];
         g.quad(rib(u,-.159),rib(v,-.159),rib(v,-.071),rib(u,-.071),tint)
       }
       if(fine&&!stairs&&style!=='path'){
         band(.097,.145,.014,0xe6ae49);band(.847,.898,.014,0xe6ae49)
       }
       if(fine&&style==='path'){
         const mark=(l,h)=>g.quad(V(lerp(p,q,l),.014),V(lerp(p,q,h),.014),
           V(lerp(s,r,h),.014),V(lerp(s,r,l),.014),0xe6ad4c);
         mark(.419,.46);mark(.48,.52);mark(.54,.581)
       }
       if(style==='hall')drawHall(g,p,q,r,s,lod,a,turn);
       if(!bridge)continue;
       // Trussed footbridge above the inner lanes. Leave the view out
       // over both carriageways open between the diagonal frames.
       g.quad(V(p,2.673),V(q,2.673),V(r,2.673),V(s,2.673),0x8aadb4);
       g.quad(V(p,2.564),V(q,2.564),V(r,2.564),V(s,2.564),0xc1d4cf);
       for(const [x,z] of [[p,s],[q,r]]){
         g.quad(V(x,2.443),V(z,2.443),V(z,2.7),V(x,2.7),metal);
         const n=ceil(span(x,z)/2.616);
         for(let i=0;i<=n;i++){
           const u=lerp(x,z,i/n);
           box(g,u.x,u.y-.226,u.z,.112,2.84,.118,a,metal);
           if(!fine||!i)continue;
           const v=lerp(x,z,(i-1)/n),l=i%2?2.505:.01,k=i%2?.01:2.505;
           g.quad(V(v,l),V(v,l+.161),V(u,k+.161),V(u,k),0x698387)
         }
       }
       const c=lerp(p,q,.5),d=lerp(s,r,.5);
       g.quad(V(lerp(p,c,.92),2.53),V(lerp(c,q,.08),2.53),
         V(lerp(d,r,.08),2.53),V(lerp(s,d,.92),2.53),lamp,-3)
     }
     if(b.centerPier){
       const {x,z,y,bottom}=b.centerPier,first=g.index.length;
       const shaft=0x889da3,top=y-.567,h=top-bottom;
       box(g,x,bottom-.282,z,1.089,.286,2.038,a,metal);
       box(g,x,bottom,z,.413,h+.048,.413,a,shaft);
       box(g,x,bottom,z,.63,.594,.63,a,metal);
       box(g,x,top,z,1.497,.297,1.614,a,metal);
       if(fine){
         box(g,x,bottom+.591,z,.5,.16,.5,a,0xe7b448);
         box(g,x,top-.31,z,.77,.327,.892,a,shaft)
       }
       CityProps.tag(g,first,'pillar',x,bottom,z,.452,h,shaft,
         CityProps.body(x,top+.15,z,1.497,.297,1.614,metal,-a))
     }
     for(const {x,z,width:w,h} of b.supports){
       const first=g.index.length;
       box(g,x,0,z,w,h+.035,w,a,0x8c989b);
       box(g,x,0,z,w*1.64,.42,w*1.64,a,metal);
       if(fine)box(g,x,.421,z,w*1.28,.107,w*1.28,a,0xe7b448);
       CityProps.tag(g,first,'pillar',x,0,z,w,h,0x8c989b)
     }
     for(const path of b.paths){
       const p=path.beacon||path.entry,w=path.tower?.748:path.r,sign=path.face||path.sign;
       const place=(h,u,v=0)=>[p.x+co*sign*u-si*v,p.y+h,p.z+si*sign*u+co*v];
       const beam=(u,v,h,l,d,t,c,style=0)=>{
         const q=place(h,u,v);box(g,q[0],q[1],q[2],l,t,d,a,c,style)
       };
       for(const s of [-1,1]){
         const first=g.index.length,x=place(0,0,w*s);
         beam(0,w*s,0,.142,.132,2.913,metal);
         beam(0,w*s,.852,.156,.142,.168,0xf3b739);
         if(s<0){
           beam(.07,0,2.397,.364,w*2+.222,.519,tint);
           beam(.069,0,2.877,.561,w*2+.289,.094,cream);
           if(fine){
             beam(.04,0,2.353,.202,w*1.73,.034,lamp,-3);
             // A bus pictogram and chevrons are legible from either
             // pavement without another place name or a floating pin.
             beam(.258,0,2.499,.024,.394,.326,cream);
             beam(.273,0,2.611,.017,.32,.143,0x174455);
             for(const k of [-1,1]){
               beam(.282,k*.128,2.539,.018,.065,.041,lamp,-3);
               beam(.266,k*.115,2.462,.014,.055,.046,metal);
               const j=k*w*.616;
               g.quad(place(2.627,.259,j-.138),place(2.73,.259,j),
                 place(2.666,.259,j),place(2.563,.259,j-.138),lamp,-3);
               g.quad(place(2.73,.259,j),place(2.627,.259,j+.138),
                 place(2.563,.259,j+.138),place(2.666,.259,j),lamp,-3)
             }
           }
         }
         const q=place(2.66,.07);
         CityProps.tag(g,first,'stop',x[0],x[1],x[2],.146,2.92,metal,
           s<0?CityProps.body(q[0],q[1],q[2],.364,.519,w*2+.222,tint,-a):null)
       }
     }
   }
   return {plan,closeEnd,draw}
 })();
