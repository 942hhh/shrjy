 // Visual road furniture only. Never feed the posted numbers to traffic,
 // handling or race timing. Different decks retain independent profiles.
 const SpeedSigns=(()=>{
   const ring=/^[东西南北]三环路[一二三四五]段$/;
   const surface=/^[一二]环路[东西南北][一二三四五]段$|^[东西南北]三环路[一二三四五]段辅[道路]$/;
   const streets=new Set(['双桥路','新华大道双林路','天府三街','天府四街']);
   function limit(s){
     const {r}=s,name=r.name;
     if(s.inside||s.taper||s.guidance||s.sectionLanes||r.traced||r.link||!name||
         r.lanes<2||r.lanes>5||2*s.half-.68<2.67*r.lanes)return 0;
     if(name==='二环高架路'||name==='成温高架路'||name==='神仙树高架路')
       return r.oneway&&min(s.y,s.y+s.dy)>3.8?80:0;
     if(name==='天府大道辅道')return s.z>=5740&&s.z<10480&&abs(s.x)<800?50:0;
     if(name.startsWith('天府大道')&&axialStreet(s)&&s.z> -7530&&s.z<seaStart-325&&r.lanes>=3)return 80;
     if(/^梓州大道(南[一二]段)?$/.test(name)&&s.k===1&&r.lanes>=3)return 80;
     if(name==='科华南路'&&max(s.y,s.y+s.dy)<-.6)return 80;
     // Third Ring express sections are signed by lane. A single roadside
     // roundel would give the outer lane a misleading number.
     if(ring.test(name))return s.k===1&&r.oneway&&r.lanes===4?100:0;
     if(surface.test(name)||streets.has(name))return 60;
     return 0
   }
   function straight(s,u,value){
     // Moving off a curve can take several short survey segments.
     const reach=value>=80?45:32;
     for(const key of ['prev','next']){
       let d=key==='prev'?u:s.len-u;
       for(let q=s[key];q&&d<reach;q=q[key]){
         if(s.co*q.co+s.si*q.si<.9848)return false;
         d+=q.len
       }
     }
     return true
   }
   // Check the whole painted row plus the approach to a crossing, even
   // when its centre and its two kerbs occupy different 64 m cells.
   function clear(s,x,y,z){
     const w=s.half-.66,pad=14,dx=abs(s.co)*pad+abs(s.si)*w,dz=abs(s.si)*pad+abs(s.co)*w;
     for(let i=floor((x-dx)/step);i<=floor((x+dx)/step);i++)
     for(let j=floor((z-dz)/step);j<=floor((z+dz)/step);j++){
       const q=fine.get(id(i,j));if(!q)continue;
       for(const b of q.ways){
         if(b===s||b===s.next||b===s.prev||abs(height(b,x,z)-y)>1.65)continue;
         const c=abs(s.co*b.co+s.si*b.si),t=abs(s.co*b.si-s.si*b.co);
         const u=along(b,x,z),radius=c*pad+t*w;
         if(u< -radius||u>b.len+radius)continue;
         if(abs(across(b,x,z))<widthAt(b,u)+w*c+pad*t)return false
       }
     }
     return true
   }
   function post(s,u,value){
     if(!s.r.oneway&&value!==30||value===100||s.y<0||s.y+s.dy<0||
       s.board!==undefined&&abs(s.len*.5-u)<17)return;
     const spacing=s.k<=2?36:54;
     if(abs((s.off+u)%spacing-spacing*.5)<4)return;
     const raised=s.y>1&&s.y+s.dy>1;
     if(!raised&&(s.y||s.dy)||raised&&!edgeHere(s,1,u,1.5))return;
     const h=s.y+u*s.dy/s.len,v=s.half+(raised?.033:.87);
     const [x,y,z]=strip(s,u,v,h);
     if(occupied(x,z,1,true)||tianfuWalkArea(x,z)||typeof MetroMap!=='undefined'&&MetroMap.reserved?.(x,z,1,true))return;
     const q=fine.get(cell(x,z));
     if(!q||q.ways.some(b=>b!==s&&nearCurve(b,x,z,1)&&height(b,x,z)>y-2.2&&height(b,x,z)<y+5.4))return;
     if(!raised&&q.water.some(b=>nearCurve(b,x,z,1)))return;
     return {x,y:y+(raised?.043:0),z,value}
   }
   function* prepare(){
     const seen=new Map();
     function close(s,x,y,z,value){
       const a=floor(x/384),b=floor(z/384),gap=value>=80?361:291;
       for(let i=a-1;i<=a+1;i++)for(let j=b-1;j<=b+1;j++){
         const rows=seen.get(id(i,j));if(!rows)continue;
         for(const q of rows)if(q.value===value&&abs(q.y-y)<6&&s.co*q.s.co+s.si*q.s.si>.53&&
            (x-q.x)**2+(z-q.z)**2<gap*gap)return true
       }
       return false
     }
     function place(s,value){
       // The road shader already paints an arrow at v = 17 mod 78. Keep
       // that phase, the dashes and the tunnel lights completely intact.
       const middle=round((s.off+s.len*.5)/8);
       for(let j=0;j<13;j++){
         const tick=middle+(j%2?-(j+1)*.5:j*.5),v=tick*8,u=v-s.off;
         if(u<9||u>s.len-9||abs((v+19)%78-36)<10)continue;
         // Leave the passenger bay at the middle of the west Third Ring
         // service road clear. Try the next normal marking and post together.
         if(s.r.id===13309&&s.off===0&&abs(u-s.len*.5)<5)continue;
         const [x,y,z]=strip(s,u,0,s.y+s.dy*u/s.len);
         if(close(s,x,y,z,value)||!straight(s,u,value)||!clear(s,x,y,z))continue;
         const key=id(floor(x/384),floor(z/384));
         if(!seen.has(key))seen.set(key,[]);
         seen.get(key).push({x,y,z,value,s});
         // The highest digit is per lane on the Third Ring. The innermost
         // red bus lane of the Second Ring is skipped by the shader.
         const type=value===50?0:value===60?1:value===80?2:3;
         const pole=post(s,u,value);
         if(pole)s.speedPost=pole;
         // Alternate pole-only sites with paint and paired reminders.
         // A segment is shorter than 384 m. Fit one local position in the
         // unused whole multiples of 32 m above a road's half width.
         if(!pole||s.netIndex%4)s.speedInk=(1+type+4*(tick%48))*32;
         return
       }
     }
     for(let i=0;i<segments.length;i++){
       if((i&2047)===2047)yield;
       const s=segments[i];
       // A paired roundel at the eastbound entrance. Keep the reminder
       // local to this kerb, without extending it to parallel streets.
       if(s.r.id===15930&&s.r.name==='玉林东路'&&s.off===0&&s.co>.95&&s.len>39){
         const p=post(s,18.5,30);
         if(p)s.speedPost=p;
         continue
       }
       if(s.k<1||s.k>4||s.k===4&&s.r.name!=='天府大道辅道'||s.len<18||s.len>=374)continue;
       const value=limit(s);
       if(value)place(s,value)
     }
   }
   function disc(g,x,z,h,co,si,rad,value){
     for(const v of [-.19,.19])box(g,x-co*.085,h+v,z-si*.085,.074,.06,rad*1.23,atan2(si,co),0x687579);
     // A closed, metal back stays plain for oncoming traffic. The face
     // and its edge share the ordinary contact and destruction record.
     const n=24,base=g.xyz.length/3;
     for(let j=0;j<n;j++){
       const u=cos(j*TAU/n),v=sin(j*TAU/n),r=u*rad;
       for(const t of [.174,.118]){
         g.xyz.push(x-si*r-co*t,h+v*rad,z+co*r-si*t);
         g.attr.push(u,v,t>.15?value:-value,-59)
       }
     }
     for(let j=0;j<n;j++){
       const p=base+j*2,q=base+((j+1)%n)*2;
       if(j>0&&j<n-1)g.index.push(base,p,q,base+1,q+1,p+1);
       g.index.push(p,p+1,q,q,p+1,q+1)
     }
   }
   function draw(g,s){
     const {x,y,z,value}=s.speedPost,{co,si}=s,paired=value===30;
     const a=atan2(si,co),first=g.index.length,rad=paired?.438:value>=80?.679:.563;
     const h=y+(paired?3.91:y>1?3.19:2.84);
     box(g,x,y,z,.124,h+.28-y,.124,a,0x929da1);
     box(g,x,y,z,.237,.45,.237,a,0x56656a);
     disc(g,x,z,h,co,si,rad,value);
     if(paired){
       disc(g,x,z,h-.93,co,si,rad,1);
       box(g,x-co*.145,h-1.751,z-si*.145,.087,.307,.911,a,0xe6e1d6);
       box(g,x-co*.145,h-1.94,z-si*.145,.087,.167,.911,a,0xfcc33a)
     }
     const low=paired?h-1.94:h-rad,high=h+rad;
     const plate=CityProps.body(x-co*.146,(low+high)/2,z-si*.146,.087,high-low,rad*2,0x9da9aa,-a);
     CityProps.tag(g,first,'sign',x,y,z,.16,h+.28-y,0x929da1,plate)
   }
   return {prepare,draw}
 })();
