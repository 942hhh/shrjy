 // The same centre lines and 350 x 40 mm section drive both tyre
 // probes and geometry. Regular walk contacts stay on the paved floor.
 const campusBumps=(()=>{
   const groups=[],rows=[null],profile=[[0,.04],[.052,.04],[.104,.03],[.147,.015],[.175,0]];
   const ends=.136;
   function zone(x,z){
     for(let i=0;i<groups.length;i++){
       const g=groups[i];
       if(x>=g.left&&x<=g.right&&z>=g.top&&z<=g.bottom)return g
     }
   }
   function section(d){
     for(let i=1;i<profile.length;i++){
       const [r,h]=profile[i];
       if(d<=r){
         const [p,k]=profile[i-1];
         return k+(h-k)*(d-p)/(r-p)
       }
     }
     return 0
   }
   function level(p,x,z,w){
     const X=x-p.x,Z=z-p.z,d=Z*p.c-X*p.s;
     let u=X*p.c+Z*p.s,h=section(abs(d));
     // At a low frame rate a tyre may skip the entire strip. Resolve
     // one partial compression, never a teleport or a second kick.
     if(h<.035&&abs(d)<2&&abs(w.X-x)<2&&abs(w.Z-z)<2){
       const dx=w.X-x,dz=w.Z-z,delta=dz*p.c-dx*p.s;
       if(d*(d+delta)<0&&abs(delta)<2&&abs(delta)>.175){
         const crest=.04*min(.9,.35/abs(delta))-(w.wasBump||0);
         if(crest>h){u-=(dx*p.c+dz*p.s)*d/delta;h=crest}
       }
     }
     return !h||abs(u)>=p.r?0:h*min(1,(p.r-abs(u))/ends)
   }
   function wheel(x,y,z,w){
     if(abs(y)>.012)return;
     const g=zone(x,z);
     if(!g)return;
     for(let i=0;i<g.rows.length;i++){
       const p=g.rows[i],X=x-p.x,Z=z-p.z;
       if(abs(X)>p.r+2||abs(Z)>p.r+2||abs(Z*p.c-X*p.s)>2.18)continue;
       w.campusRow=p.id;
       w.bump=level(p,x,z,w);
       if(w.bump)w.treadLift=p.y+.012-y;
       return
     }
   }
   // Tyre loads were sampled before movement. The chassis and visible
   // wheel travel need the contact after movement, against that same row.
   function moved(w,x,y,z){
     const p=rows[w.campusRow];
     const d=(z-p.z)*p.c-(x-p.x)*p.s;
     const start=(w.Z-p.z)*p.c-(w.X-p.x)*p.s;
     w.bump=abs(y)>.012||min(d,start)>.175||max(d,start)<-.175?0:level(p,x,z,w);
     return w.bump
   }
   function lift(c){
     const w=c.wheels;
     if(!w?.length||!c.grounded||!zone(c.x,c.z))return 0;
     let total=0;
     for(let i=0;i<w.length;i++)if(w[i].campusRow&&w[i].bump)
       total+=w[i].bump*((w.length===2||w.length===3&&i===0)?.5:.25);
     return total
   }
   // Local cross axes, shared by the concrete, rubber and approaches.
   const southAngle=atan2(2,142),southStop=197;
   const west=[
     [-7,330,8.28,.091],[-5-(southStop-181)/71,southStop,8.28,.091,southAngle],
     [-598,-725,9.64,.099,half],[-493,-725,9.64,.099,half],[-394,-725,9.64,.099,half],
     [99-82/113,-15,9.68,.091,-atan2(2,113)],
     [97,-103,9.68,.091],[97,-299,9.68,.091],[97,-406,9.68,.091],[97,-516,9.68,.091],
     [-79,-87,7.58,.092,half],[79,-87,7.58,.092,half]
   ];
   const east=[[-8,99,3.76,.076],[12.14,99,3.76,.076]];
   const westSigns=[[-1.67,337,0,5],[-1.42,306,southAngle,20],[-605,-718.9,half,5],[-571.38,-718.9,half,20]];
   const eastSigns=[[-5.21,103.67,0,5],[15.41,103.67,0,5]];
   function centreLines(){
     const t=(southStop-251.22)/cos(southAngle);
     for(const [a,b] of [[-69.5,t-.29],[t+.29,69.5]]){
       const d=(a+b)/2;
       for(const k of [-1,1])patch(-5.94+k*.17-d*sin(southAngle),251.22+d*cos(southAngle),
         .103,b-a,.103,0xe3be62,0,southAngle)
     }
   }
   function rubber(x,z,r,y,a){
     const c=cos(a),s=sin(a),dark=0x232628,amber=0xefb22e;
     const pt=(u,d,h)=>[x+c*u-s*d,y+h,z+s*u+c*d];
     const n=2*round((r-ends)/.505-.5)+1,w=2*(r-ends)/n;
     const edge=r-ends;
     for(let i=0;i<n;i++){
       const left=i*w-edge,right=left+w,m=(left+right)/2;
       const col=i%2?dark:amber;
       const crown=profile[1][0];
       quad(pt(left,-crown,.04),pt(left,crown,.04),pt(right,crown,.04),pt(right,-crown,.04),col);
       for(const k of [-1,1])for(let j=1;j<profile.length-1;j++){
         const [d,h]=profile[j],[e,q]=profile[j+1];
         const l=k>0?left:right,b=k>0?right:left;
         quad(pt(l,k*d,h),pt(l,k*e,q),pt(b,k*e,q),pt(b,k*d,h),col)
       }
       fine(()=>{
         const rib=i%2?0x4b4e4b:0xc38d2a;
         for(const k of [-1,1]){
           // Recessed fasteners, tread grooves and the two reflectors.
           const u=m+k*w*.32;
           for(const [d,h,t] of [[.033,.045,0x383a3b],[.016,.048,0xa1a7a9]])
             quad(pt(u-d,-d,h),pt(u-d,d,h),pt(u+d,d,h),pt(u+d,-d,h),t);
           for(const side of [-1,1]){
             const l=m+k*.016,b=m+k*.084,d=side;
             quad(pt(l,.084*d,.04),pt(l,.097*d,.038),
               pt(b,.071*d,.042),pt(b,.058*d,.044),rib)
           }
           if(i%2===0)quad(pt(m-.068,k*.109,.035),pt(m-.068,k*.14,.024),
             pt(m+.068,k*.14,.024),pt(m+.068,k*.109,.035),0xe4dab1,light)
         }
       })
     }
     for(const k of [-1,1]){
       const inner=(d,h)=>pt(k*edge,d,h),tip=d=>pt(k*r,d*.53,-.003);
       quad(inner(-.052,.04),inner(.052,.04),tip(.052),tip(-.052),dark);
       for(const s of [-1,1])for(let j=1;j<profile.length-1;j++){
         const [d,h]=profile[j],[e,q]=profile[j+1];
         quad(inner(s*d,h),inner(s*e,q),tip(s*e),tip(s*d),dark)
       }
     }
   }
   // Solid metal back, a narrow rolled rim, then the red and white
   // face. Numeral strokes stay legible without a new lettering atlas.
   function post(x,z,a,speed){
     const c=cos(a),s=sin(a),first=target.i.length,grey=0x929da1;
     const p=(u,h,d)=>[x+c*u-s*d,2.31+h,z+s*u+c*d];
     const circle=(r,ang,d)=>p(r*cos(ang),r*sin(ang),d);
     drum(x,z,0,.29,.139,.121,0x646e75,0,8);
     drum(x,z,.284,2.53,.061,.052,grey,0,8);
     for(const y of [2.16,2.46])box(x-s*.069,z+c*.069,.376,.054,y-.026,y+.026,0x606e75,0,a);
     for(let i=0;i<28;i++){
       const u=i*twice/28,v=(i+1)*twice/28;
       const A=circle(.401,u,.139),B=circle(.401,v,.139);
       const C=circle(.401,u,.092),D=circle(.401,v,.092);
       const E=circle(.334,u,.139),F=circle(.334,v,.139);
       quad(A,C,D,B,grey);quad(C,p(0,0,.092),D,null,0x7d888e);
       quad(A,B,F,E,0xd32f27);quad(E,F,p(0,0,.139),null,0xfffcee)
     }
     // Adjacent strokes share a mitre, without overlapping faces.
     function digit(center,line,loop=false){
       const n=line.length,normals=[],scale=speed===5?1.14:.92;
       for(let i=0;i<n;i++){
         const [x,y]=line[i],[u,v]=line[(i+1)%n],l=hypot(u-x,v-y);
         normals.push([(y-v)/l,(u-x)/l])
       }
       const verts=[];
       for(let i=0;i<n;i++){
         const [x,y]=line[i],k=(i+n-1)%n;
         const [a,b]=normals[!loop&&i===0?0:k];
         const [c,d]=normals[!loop&&i===n-1?k:i];
         const t=.032/(1+a*c+b*d);
         verts.push([-1,1].map(sign=>p((center+x+sign*t*(a+c))*scale,(y+sign*t*(b+d))*scale,.149)))
       }
       for(let i=0;i<(loop?n:n-1);i++){
         const [A,B]=verts[i],[C,D]=verts[(i+1)%n];
         quad(A,C,D,B,0x202227)
       }
     }
     if(speed===5){
       digit(0,[[.107,.16],[-.076,.16],[-.092,.008],[-.038,.04],[.036,.04],
         [.083,.01],[.105,-.04],[.105,-.096],[.078,-.144],[.026,-.169],[-.04,-.169],[-.09,-.14],[-.107,-.096]])
     }else{
       digit(-.139,[[-.088,.073],[-.081,.113],[-.056,.147],[-.02,.163],[.022,.163],[.063,.143],
         [.084,.105],[.084,.065],[.067,.021],[-.085,-.104],[-.085,-.161],[.098,-.161]]);
       digit(.139,Array.from({length:16},(_,i)=>[.087*cos(twice*i/16),.166*sin(twice*i/16)]),true)
     }
     if(typeof CityProps==='undefined')return diskHit(x,z,.087,0,2.55);
     const [X,Z]=world(x,z),[U,V]=world(x-s*.115,z+c*.115);
     const disc=CityProps.body(U,2.31,V,.802,.802,.065,grey,-model.angle-a);
     CityProps.tag(target,first,'sign',X,0,Z,.157,2.55,grey,disc)
   }
   function* draw(){
     const site=model.uestc;
     if(site.crossings)return;
     const g=site.crossings={rows:[],posts:[],left:Infinity,right:-Infinity,top:Infinity,bottom:-Infinity};
     groups.push(g);
     for(const [u,v,w,y,a=0] of model.avenue===83?west:east){
       const [x,z]=world(u,v),angle=model.angle+a,r=w/2;
       const row={id:rows.length,u,v,x,z,r,y,a,c:cos(angle),s:sin(angle)};
       g.rows.push(row);rows.push(row);
       g.left=min(g.left,x-r-6);g.right=max(g.right,x+r+6);
       g.top=min(g.top,z-r-6);g.bottom=max(g.bottom,z+r+6);
       rubber(u,v,r,y,a);
       yield
     }
     for(const [u,v,a,speed] of model.avenue===83?westSigns:eastSigns){
       const [x,z]=world(u,v);
       g.posts.push({u,v,x,z,a,speed});post(u,v,a,speed)
     }
   }
   return {wheel,moved,lift,draw,centreLines}
 })();
