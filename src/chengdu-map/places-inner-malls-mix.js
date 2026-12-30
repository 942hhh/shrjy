// Clear sightlines through both faces of the gallery. The low bands
// and mullions are shared by both views. Only the outside presents a
// field of individually lit dots at night. Index by bay and storey so
// the light art wraps around the shallow bends, including at midspan.
const shader=`
       if(f==255.){
         vec3 code=floor(base*255.+.5)-vec3(72.,128.,145.);
         vec2 q=st.yx+code.yz;
         float theme=code.x*.125;
         float sweep=.66*sin(q.x*.87+theme+.14*clock)+.26*cos(q.x*1.67-.17*clock);
         float trail=q.y-(theme==1.?1.:1.52)-sweep;
         float waves=abs(sin(trail*5.7+sin(q.x*.72+theme)));
         float stripe=abs(fract(st.y*3.)-.5);
         vec2 pixels=q*vec2(21.,22.);
         float speck=length(fract(pixels)-.5);
         float aa=clamp(length(fwidth(pixels))*.19,.035,.48);
         float lamp=1.-smoothstep(.257-aa,.269+aa,speck);
         float fade=smoothstep(73.,152.,d);
         float brightness=night*(.6+.4*cos(trail*3.2))*float(gl_FrontFacing);
         float gold=.5+.5*cos(q.x*2.1-q.y*3.+theme);
         float art=brightness*(.31+.69*(1.-smoothstep(.04,.51,waves)))*mix(lamp,.69,fade);
         vec3 snow=mix(vec3(.19,.61,1.),vec3(.99,.81,.38),smoothstep(.61,.91,gold));
         float seam=1.-smoothstep(.466,.49,stripe);
         float bold=max(abs(st.x-.5)*2.,1.-seam);
         float line=abs(st.x-.224);
         float streak=abs(fract(q.x*.83+q.y*.55)-.5);
         float glare=.025+.061*fresnel+.023*spec;
         float reflection=gl_FrontFacing?.696-.19*fade:.862;
         if(bold<reflection&&line>.013&&streak>glare&&art<.15&&fade<.93)discard;
         vec3 sky=mix(vec3(.14,.225,.305),hazeColor(ref),.44+.38*fresnel);
         c=sky*(.51+.32*day+.12*seam)+spec*.46;
         if(streak<glare)c+=vec3(.12,.189,.197)*day;
         if(line<.011)c=vec3(.68,.76,.75)*(.36+.57*day);
         if(stripe>.491)c*=.59;
         c+=snow*(art*1.68+.081*brightness);
       }else `;
// Each wing meets two of the glazed galleries. The north crossing
// aligns with the endmost shop bays, clear of the central water garden.
function mixLinks(index,halls){
 // Clockwise from the north gallery. Endpoints are relative to each
 // hall face so the two independently destructible halves always meet.
 const spans=[
   [[0,1,56.67],[1,3,-38.81],3,1.17],
   [[1,0,0],[2,2,0],2,-.92],
   [[2,3,0],[3,1,0],3,.71],
   [[3,2,0],[0,0,0],3,1.08]
 ];
 const point=([i,k,u])=>storefront(...halls[i].slice(0,4),0,k).at(u,0);
 return [index,(index+3)%4].map(kind=>{
   const [a,b,decks,bow]=spans[kind],dir=index===kind?1:-1;
   const [start,end]=dir>0?[a,b]:[b,a];
   return {kind,decks,bow:bow*dir,side:start[1],offset:start[2],gap:8.57,courtDoor:index||kind?0:7.2,
     start:point(start),end:point(end)}
 })
}
// A clear span above the public street, supported from the two ends.
// Subdivide the floor where the gallery bends. Place each hit volume
// on its own tangent, with the top exactly level with the shop floor.
function mixGallery({kind,decks,bow,start:[x,z],end:[X,Z]},step){
 const halfSpan=hypot(X-x,Z-z)/2,a=atan2(Z-z,X-x);
 const {at}=mallCourts.frame(x,z,a),count=ceil(halfSpan/5.45);
 const facade=[0x413e3f,0x777d82,0xb2bbc0,0x635745][kind],bead=[0xf3d49a,0xb6e9fb,0xe5ecf9,0xffdf9f][kind];
 const roof=(decks+1)*step-.141;
 function edge(i){
   const t=i/count,u=i===0?(kind===0?-2.02:-1.18):halfSpan*t;
   const v=bow*(.5-.5*cos(t*PI)),r=3.65+.619*(1-t)**2;
   return {r,at:(s,y)=>{const [p,q]=at(u,v+s*r);return [p,y,q]}}
 }
 for(let i=0;i<count;i++){
   const left=edge(i),right=edge(i+1),p=left.at,q=right.at;
   const [x,,z]=p(0,0),[u,,v]=q(0,0),A=atan2(v-z,u-x),L=hypot(u-x,v-z);
   function deck(y,w,c,m=0){
     const lo=y-w;
     quad(p(-1,y),p(1,y),q(1,y),q(-1,y),c,m);
     quad(p(-1,lo),q(-1,lo),q(1,lo),p(1,lo),0xd9d6cd);
     for(const s of [-1,1])quad(p(s,lo),p(s,y),q(s,y),q(s,lo),facade,bronze);
     hit((x+u)/2,(z+v)/2,L+.16,left.r+right.r,lo,y,A)
   }
   deck(roof,.407,0xa39e92);
   if(kind===0)quad(p(-.815,roof+.014),p(.815,roof+.014),q(.815,roof+.014),q(-.815,roof+.014),0x53774c,grass);
   for(const s of [-1,1]){
     rod(p(s,roof+.128),q(s,roof+.128),.186,0xdad6c8);
     const [P,,Q]=p(s,0),[U,,V]=q(s,0);
     hit((P+U)/2,(Q+V)/2,hypot(U-P,V-Q)+.063,.18,step,roof-.33,atan2(V-Q,U-P));
     for(let j=0;j<decks;j++){
       const y=(j+1)*step,Y=j===decks-1?roof-.407:y+step-.44;
       const bay=s>0?2*count-1-i:i,colour=((72+8*kind)<<16)|((128+bay)<<8)|(145+j);
       // Outward winding permits clear views of the court from inside
       // even while the colour wash is active on the street-facing side.
       const [r,t]=s>0?[q,p]:[p,q];
       quad(r(s,y),r(s,Y),t(s,Y),t(s,y),colour,255);
       rod(p(s*.984,y+1.086),q(s*.984,y+1.086),.069,0xc1b8ad,bronze);
       rod(p(s*.981,Y-.2),q(s*.981,Y-.2),.086,bead,whiteLight);
       rod(p(s*1.014,y+.084),q(s*1.014,y+.084),.096,facade);
       if(j===decks-1){
         const [l,h]=i%2?[y,Y]:[Y,y];
         rod(p(s*.95,l),q(s*.95,h),.191,0xd8d6c8)
       }
       fine(()=>{
         // Fine vertical dividers, guide lights and coloured ceiling
         // baffles differentiate the four otherwise continuous walks.
         for(const f of [1/3,2/3]){
           const m=P+(U-P)*f,n=Q+(V-Q)*f;
           rod([m,y,n],[m,Y,n],.058,0x84949a)
         }
         rod(p(s*.784,y+.015),q(s*.784,y+.015),.032,0x8a827a);
         rod(p(s*.53,Y-.133),q(s*.53,Y-.133),.074,bead,light);
         const len=kind===3?.5:kind===0?.35:kind===1?.57:.774;
         rod(p(s*len,Y-.126),p(s*.91,Y-.126),.083,facade);
         rod(p(s*1.015,y-.218),q(s*1.015,y-.218),.045,bead,light)
       })
     }
     rod(p(s,step-.342),p(s,roof+.195),.166,facade,bronze,6);
     if(i===1){
       const [e,,f]=p(s*.887,0);
       block(e,f,.82,.632,.045,step-.421,facade,bronze,a);
       box(e,f,.93,.736,.067,.493,0xc9b9a8,0,a);
       for(const sign of [-1,1])rod([e,step-1.76,f],sign>0?q(s*.867,step-.382):edge(0).at(s*.867,step-.382),.157,facade)
     }
   }
   for(let j=0;j<decks;j++)deck((j+1)*step,.44,0xe4ded1,paver);
   fine(()=>{
     for(let j=0;j<decks;j++){
       const y=j===decks-1?roof-.407:(j+2)*step-.44;
       rod(p(-.96,y-.065),p(.96,y-.065),.094,0xb9b6ad);
       rod(p(0,y-.148),q(0,y-.148),.12,0x424849);
       const mid=p(0,y-.283);
       drum(mid[0],mid[2],y-.315,y-.239,.219,.239,0xffe5b4,whiteLight,8)
     }
   })
 }
}
function mixHall(room,wing,x,z,w,d,links){
 const {step,top:H,levels}=room;
 const clay=[0xaf8864,0xd3b997,0x9f8877,0xaea99d][wing],brass=0x986f45,glow=0xffdda2;
 for(const link of links)mixGallery(link,step);
 for(let k=0;k<4;k++){
   const {along,at,a}=storefront(x,z,w,d,0,k);
   const p=(u,y,v)=>{const [x,z]=at(u,v);return [x,y,z]};
   const court=links.find(l=>l.side===k);
   if(!court){
     // Tall, narrow terracotta blades fold back around a glazed door.
     const main=!wing&&k===3,bay=min(12.5,along*.255);
     for(const q of [-1,1]){
       const span=along/2-bay,u=q*(bay+span/2);
       box(...at(u,.231),span,.451,step+.51,H-.28,clay,0,a);
       const count=ceil(span/2.4);
       fine(()=>{
         for(let j=0;j<count;j++){
           const t=q*(bay+span*(j+.5)/count),v=.48+.31*cos(t*.381);
           box(...at(t,v),.312,.57,step+.53,H-.29,j%4?brass:0xdcbf93,bronze,a+.36*q)
         }
       })
     }
     const size=main?5.71:2.65;
     block(...at(0,size*.5),2*bay,size,4.057,4.41,0x56483e,bronze,a);
     box(...at(0,size),2*bay,.083,4.052,4.15,glow,light,a);
     if(main)for(const q of [-1,1]){
       const u=q*(bay-.5);
       block(...at(u,2.62),.381,5.51,.04,4.1,brass,bronze,a);
       box(...at(u,2.73),.43,5.5,4.39,H,0xdbc090,bronze,a);
       for(let i=1;i<levels;i++){
         const h=i*step+.425;
         quad(p(u,h,5.4),p(u,h+1.5,5.4),p(0,h+1.5,.36),p(0,h,.36),i%2?0x96b2b8:0x638a96,mirrorGlass)
       }
     }
   }else{
     // The shopping street winds between planted terraces. Slabs stop
     // short of the corners and leave a clear gap at every landing.
     const plaza=wing===0&&k===1;
     const count=2*max(5,ceil(along/(plaza?6.2:11))),stride=(along-1.82)/count;
     for(let level=1;level<=levels;level++){
       const y=step*level,t=level/levels;
       const projection=u=>{
         const lip=1.18+(1-t)*1.47+(.65+1.16*(.5+.5*cos(u*.203+wing+level*.67)))*
           (1-.57*cos(u*.098+wing))*sin((u/along+.5)*PI);
         if(!plaza)return lip;
         return lip+max(0,min(1,(46-u)*.119,(68+u)*.114))*(3.84+8.76*(1-t))*(.817+.183*sin(u*.123+t*2.81))
       };
       const gap=level<=court.decks?[6.49,4.9,5.75,5.57][court.kind]:0;
       const low=court.offset-gap,high=court.offset+gap;
       for(let i=0;i<count;i++){
         const edge=stride*(i-count/2),last=edge+stride;
         let u=edge,v=last;
         if(gap&&u<high&&v>low){
           if(u<low)v=low;
           else if(v>high)u=high;
           else continue
         }
         if(v-u<.06)continue;
         const l=projection(u),r=projection(v);
         const a0=p(u,y,l),b0=p(v,y,r),mid=(u+v)*.5;
         quad(a0,p(u,y,.047),p(v,y,.047),b0,0xd6b993);
         quad(p(u,y-.59,l),p(v,y-.59,r),p(v,y-.59,.032),p(u,y-.59,.032),0xb59877);
         quad(p(u,y-.59,l),a0,b0,p(v,y-.59,r),clay,bronze);
         quad(p(u,y-.54,l+.027),p(u,y-.367,l+.027),p(v,y-.367,r+.027),p(v,y-.54,r+.027),glow,light);
         const depth=(l+r)*.5;
         hit(...at(mid,depth/2),v-u+.008,depth,y-.582,y,a);
         if(v-u<.35||plaza&&level<=3&&abs(mid-(level===2?31:9))<3.84)continue;
         const start=p(u,y,l-.198),end=p(v,y,r-.198),dx=end[0]-start[0],dz=end[2]-start[2];
         const angle=atan2(dz,dx),length=hypot(dx,dz);
         const X=(start[0]+end[0])*.5,Z=(start[2]+end[2])*.5;
         hit(X,Z,length,.14,y,y+1.05,angle);
         fine(()=>{
           schools.trim(X,Z,length,y,plaza?.68:1,0x76919a,mirrorGlass,angle);
           box(X,Z,length,.145,y+.983,y+1.063,brass,bronze,angle);
           if(plaza){
             box(X,Z,length,.123,y+.02,y+.18,0xe9c995,light,angle);
             box(X,Z,length,.083,y+.422,y+.527,0xcdae80,bronze,angle)
           }
           if(!plaza&&i%3!==level%3||depth<1.55||v-u<stride*.91)return;
           box(...at(mid,depth-.566),stride*.854,.628,y,y+.53,clay,0,angle);
           for(let j=-2;j<=2;j++){
             const h=y+(plaza?1.201:.82)+.241*sin(j*1.13+u);
             drum(...at(mid+stride*.162*j,depth-.516+j*(r-l)*.162),y+.504,h,.474,.34,
               j%2?0x617d32:0x456641,grass,5)
           }
         })
       }
     }
     for(const q of [-1,1]){
       const X=q*min(12.2,along*.271);
       block(...at(X,1.527),.442,.47,.04,step-.57,0xbb985f,bronze,a);
       for(let j=1;j<=4;j++)box(...at(q*j*1.98,1.539),.32,.32,step-.682,step-.58,glow,whiteLight,a)
     }
   }
   box(...at(0,.019),along+.71,.86,H-.243,H+.238,0xc7b391,bronze,a)
 }
 if(!wing){
   mixEastSteps(step);
   mixRotunda(H)
 }
 if(!wing||wing===1){
   const u=wing?114:-28.5,v=wing?-20:-83,L=wing?23.4:31.3,D=wing?41.6:33.3,h=wing?93:98.75;
   block(u,v,L,D,H,h,0x49687e,office);
   for(const q of [-1,1]){
     for(let i=-3;i<=3;i++)box(u+i*L*.13,v+q*D*.5,.28,.37,H,h,0x97adae,bronze);
     box(u+q*L*.5,v,.462,D+.58,h-2,h+.718,0xa9babc);
     box(u+q*(L*.5+.133),v-D*.369,.143,.221,H+.28,h+1.1,0xffda91,light)
   }
   block(u,v,L+.42,D+.489,h,h+.483,0x94a5a9);
   block(u,v,L-.49,D-.49,h+.483,h+4.39,0xb8a880,15);
   fine(()=>{
     for(const q of [-1,1])for(let j=-8;j<=8;j++)
       box(u+q*(L*.5-.2),v+j*D*.056,.14,.187,h+.417,h+4.44,j%2?0xc4b288:0xfdf0ca,j%2?bronze:light);
     for(let j=H+4;j<h-4;j+=10.25)box(u,v,L+.172,D+.19,j,j+.115,0xb1c3c6,bronze)
   })
 }
 // Two circular skylights punctuate the view from the elevated road.
 if(wing===1||wing===3){
   const X=wing===1?93:x,Z=wing===1?-65:z,R=wing===1?16:18;
   drum(X,Z,H,H+2,R,R,0x785e4d,bronze,24);
   drum(X,Z,H+2,H+2.58,R-.61,R-1.3,0xd4d7ca,0,24);
   ring(X,Z,H+2.602,0,R-3.326,0x70828b,mirrorGlass,24);
   diskHit(X,Z,R,H,H+2.58);
   fine(()=>{
     for(let j=0;j<12;j++)rod([X,H+2.66,Z],pt(X,Z,R-3.326,H+2.66,j*PI/6),.076,0xd2d1cb)
   })
 }
 // The hanging ribbon is over the void in C, away from the stair lane.
 if(wing===2)fine(()=>{
   const point=(i,side)=>{
     const t=i/42,a=t*PI*4.21,r=2.84+.614*cos(a*.71)+side*.438;
     return [x+cos(a)*r,H-.2-(H-6.125)*t+side*.484,z+2.23+sin(a)*r]
   };
   for(let i=0;i<42;i++){
     const u=point(i,-1),v=point(i+1,-1);
     quad(u,v,point(i+1,1),point(i,1),0xc3d4da,bronze);
     rod(u,v,.038,0xffdba1,light)
   }
 })
}
// Alternating outdoor flights rise from the north end of the plaza.
// Each landing turns both into the next flight and the curved terrace.
function mixEastSteps(step){
 const clay=0xd6b993,paint=0x564436,warm=0xffda89;
 const w=3.784,n=ceil(step/.2);
 for(let i=0;i<3;i++){
   const sign=i===1?-1:1,x=sign>0?21.47:25.81,b=i*step,y=b+step;
   const start=-63-sign*7.7,end=-63+sign*7.7,z=end+sign*3.31;
   block(16.95,z,22.3,6.69,y-.45,y,clay);
   block(18.71,z+sign*3.24,18.78,.132,y,y+.96,0x69909a,mirrorGlass);
   block(28.04,z,.144,6.61,y,y+.96,0x69909a,mirrorGlass);
   box(18.71,z+sign*3.24,18.78,.18,y+.96,y+1.04,paint,bronze);
   box(28.04,z,.182,6.61,y+.96,y+1.04,paint,bronze);
   for(let j=0;j<n;j++){
     const h=b+(j+1)*step/n,v=start+(j+.5)*15.4/n*sign;
     block(x,v,w,15.4/n+.018,h-.356,h,clay);
     fine(()=>schools.patch(x,v-.218*sign,w-.18,.071,h+.012,warm,light))
   }
   for(const s of [-1,1]){
     const u=x+s*w/2;
     quad([u,b,start],[u,b+1.029,start],[u,y+1.029,end],[u,y,end],0x69909a,mirrorGlass);
     rod([u,b+1.04,start],[u,y+1.04,end],.112,paint);
     rod([u,b,start],[u,y,end],.23,paint);
     rod([u,b+.145,start],[u,y+.145,end],.066,warm,light);
     for(let j=0;j<7;j++){
       const t=(j+.5)/7,H=b+step*t;
       hit(u,start+15.4*sign*t,.12,15.4/7,H-.46,H+1.31)
     }
   }
 }
 for(const z of [-49.52,-76.47]){
   const h=step*(z>-60?3:2);
   for(const x of [16.96,27.28]){
     block(x,z,.653,.791,.05,h-.412,0x817569,bronze);
     box(x,z,.82,.95,.054,.409,0xdfcab5)
   }
 }
 for(const z of [-24,-6,9]){
   block(8.24,z,.65,.65,.04,step-.52,0xa78c69,bronze);
   box(8.24,z,.85,.85,.05,.29,0x5d5753)
 }
}
// The round head of the original wing is prominent from the viaduct.
// The glazed arc is clipped to the outside corner of the retail box.
function mixRotunda(h){
 const x=-76.7,z=15.2,r=17.48,frame=0x403e40,n=24;
 const face=(i,H,R=r)=>pt(x,z,R,H,(40+190*i/n)*PI/180);
 for(let j=0;j<n;j++){
   const p=face(j,5.28),q=face(j+1,5.28),a=atan2(q[2]-p[2],q[0]-p[0]);
   quad(p,face(j,h),face(j+1,h),q,0x517786,15);
   hit((p[0]+q[0])/2,(p[2]+q[2])/2,hypot(q[0]-p[0],q[2]-p[2]),.368,5.28,h,a);
   rod(p,face(j,h),.14,frame);
   fine(()=>{
     for(let k=0;k<=18;k++){
       const y=5.31+1.389*k;
       rod(face(j,y,r+.126),face(j+1,y,r+.126),k%4?.062:.179,k%4?frame:0x96704b)
     }
   })
 }
 drum(x,z,h,h+1.188,r+.17,r+.28,frame,bronze,36);
 drum(x,z,h+1.188,h+1.76,r+.28,r+.35,0xbba886,bronze,36);
 ring(x,z,h+1.782,0,r-1.42,0xa7b7bb,mirrorGlass,36);
 diskHit(x,z,r+.31,h,h+1.76);
 fine(()=>{
   for(let j=0;j<4;j++)rod([x,h+1.816,z],pt(x,z,r-1.413,h+1.816,j*half),.112,0xbeb9ad)
 })
}
function mixGarden(){
 const {island,seatSlats,shade}=mallCourts;
 model.paved=true;
 // Three adjoining courts in the block's frame. The narrow east and
 // west service lanes still lead to their original turning heads.
 const pave=(x,z,X,Z,c)=>schools.patch((x+X)/2,(z+Z)/2,X-x,Z-z,.048,c,paver);
 pave(1.5,-112,68.5,26,0xc2d0d2);
 pave(-49,26,102,95,0xc6d0cf);
 pave(68.5,19,102,26,0xc6d0cf);
 // Keep the asphalt visible right through the east loading entrance,
 // including the end of the north spur and the turning head.
 const edge=[[129,19],[102,19],[102,95],[129,95],[129,54.58],[104.07,61.71],
   [102.76,57.14],[111.83,54.54],[106.28,34.25],[110.87,32.99],[116.41,53.23],[129,49.62]]
   .map(([u,v])=>[u,.048,v]);
 for(const [i,j,k] of [[5,3,4],[6,7,8],[9,10,11],[9,0,1],[3,5,2],[0,9,11],
   [2,5,6],[8,9,1],[1,2,6],[6,8,1]])quad(edge[i],edge[j],edge[k],null,0xc0c5c4,paver);
 pave(-50,95,52,107,0xb6c7cc);
 pave(-6,107,52,183,0xbdcbd0);
 // The tide is visible from the viaduct even before the small
 // hexagonal stones arrive. Basalt and pearl interrupt blue aggregate.
 ribbonWalk([[26,-108],[40,-77],[28,-42],[41,-16],[21,19],[16,32],[25,60],[16,91],[33,128],[17,177]],
   13,0x95bfc8,.061,0xc3dbd9,2.74);
 fine(()=>{
   const tones=[0xe0ddd3,0xcdd3ce,0xb1c2c5,0x95bbca,0x79afc4,0x65a4be,0x5c94b1];
   const r=1.173,h=r*.8660254;
   for(let i=-32;i<=55;i++){
     const x=i*1.5*r;
     for(let j=-53;j<=88;j++){
       const z=(2*j+i%2)*h;
       if(z<27.4?(x<3||x>67||z< -110):z>93.6?(x< -4||x>50||z>181):x< -47)continue;
       const wave=27+11.69*cos(z*.079+.7)+6.45*sin(z*.045);
       const edge=min(abs(x-wave),abs(hypot((x+6)*.71,z-55)-15)+2);
       const scatter=sin(i*47.23+j*91.76);
       if(edge>14.385+scatter*4.19)continue;
       const tone=tones[min(6,max(0,round(5.37-.34*edge+scatter*1.56)))];
       const p=k=>pt(x,z,r-.016,.076,k*PI/3);
       quad(p(0),p(1),p(2),p(3),tone);
       quad(p(3),p(4),p(5),p(0),tone)
     }
   }
 });
 for(const [x,z,r,h,k] of [[14,-104,3.6,9,4],[57,-61,2.1,8,3],[22,-15,2.5,7.5,1],
   [58,1,3.26,7.7,2],[19,12,2.24,7.35,3],[74,50,2.88,8.41,1],[68,78,3,8.75,3],
   [-31,76,2.5,7.1,1],[38,104,3.43,8.5,4],[3,159,2.71,7.5,3],[42,156,2.28,7.1,5]]){
   island(x,z,r,h,k);
   seatSlats(x,z+r+.872,.075,4.24)
 }
 for(const [x,z] of [[86,39],[86,45],[86,51],[80,69],[80,75],[80,81],[8,117],[8,123],[8,129]])
   shade(x,z,half,(x+z)%3?0xd2a467:0xa87543);
 for(const [x,z] of [[116,25],[121,47],[116,71],[116,89]]){
   island(x,z,2.46,7.7,2);
   seatSlats(x-3.3,z,half,5.04)
 }
 for(const z of [-34,-30,-26,-22]){
   shade(11.41,z,half,0xd29128,1.79);
   shade(15.63,z,half,0xd29128,1.79)
 }
 for(const [x,z,r,f] of [[11,94,5.9,1],[18,89,4.28,1],[6,103,3.42,0],[22,93,2.71,0]]){
   ring(x,z,.086+.004*f,0,r,f?0x5964ae:0x8685b5,0,20);
   if(f)ring(x+.34,z-.371,.097,0,r*.22,0xe7e2db,0,16)
 }
 mixFountain(-5,55)
}
function mixFountain(x,z){
 const rim=0xf2ece1,blue=0x669ca9;
 const point=(i,r,y)=>{
   const a=i*twice/36,k=1+.137*cos(3*a+.24)-.116*sin(a*2);
   return [x+18.1*k*r*cos(a),y,z+10.41*k*r*sin(a)]
 };
 for(let i=0;i<36;i++){
   quad([x,.102,z],point(i,1,.102),point(i+1,1,.102),null,blue,water);
   quad(point(i,1,.105),point(i,1.05,.129),point(i+1,1.05,.129),point(i+1,1,.105),rim,paver)
 }
 for(const [u,v,r,h] of [[-4,1,3.66,7.9],[1.5,2.18,2.69,5.69],[5.4,1.42,1.69,0]]){
   const X=x+u,Z=z+v;
   drum(X,Z,.087,.77,r*.55,r,rim,0,14);
   drum(X,Z,.76,.84,r,r+.04,0xffdb91,whiteLight,14,1,false);
   drum(X,Z,.84,1.14,r+.04,r+.104,rim,0,14);
   ring(X,Z,1.15,0,r-.17,0x729751,grass,14);
   diskHit(X,Z,r,.054,1.15);
   if(h)schools.shadeTree(X,Z,h)
 }
 fine(()=>{
   for(let i=0;i<18;i++){
     const a=twice*(i+.5)/18,rise=1.28+.71*sin(a*3),arc=t=>[x+cos(a)*(14-4*t),.14+rise*4*t*(1-t),z+sin(a)*(7.83-2*t)];
     for(let j=0;j<7;j++)rod(arc(j/7),arc((j+1)/7),.048,0xb3ddeb,jet);
     const [X,,Z]=arc(0);
     ring(X,Z,.128,0,.243,0xffd7a1,whiteLight,6)
   }
 })
}
// A walk-in pavilion below a continuous, rising grass roof. Its entrance,
// roof, lower gallery and supporting walls are removed and repaired together.
function mixIsland(){
 const n=42,deck=0xefe9dc,lip=0xbac0af;
 function station(i){
   const t=i/n;
   const x=48-5.12*sin(PI*t),z=24+55*t,w=11.45+3.44*cos(t*twice);
   const y=.099+5.17*(1-t**1.52);
   return {x,z,w,y,at:(u,h=0)=>[x+w*u,y+h,z]}
 }
 segment('a12205',()=>{
   for(let i=0;i<n;i++){
     const p=station(i),q=station(i+1),lo=i<11?-.47:0;
     const X=(p.x+q.x)*.5,Z=(p.z+q.z)*.5,Y=(p.y+q.y)*.5;
     hit(X,Z,p.w+q.w,q.z-p.z+.014,lo?Y+lo:.034,Y);
     quad(p.at(-.898),q.at(-.898),q.at(.898),p.at(.898),i%4<2?0x679346:0x709e4d,grass);
     if(lo)quad(p.at(-1,lo),p.at(1,lo),q.at(1,lo),q.at(-1,lo),deck);
     for(const side of [-1,1]){
       const a=p.at(side),b=q.at(side),u=p.at(.898*side),v=q.at(.898*side);
       quad(a,b,v,u,deck);
       const edgeA=p.at(side,-min(.272,p.y-.039)),edgeB=q.at(side,-min(.272,q.y-.039));
       quad([a[0],.035,p.z],edgeA,edgeB,[b[0],.035,q.z],lo?0x52747c:lip,lo?mirrorGlass:0);
       quad(a,b,edgeB,edgeA,deck);
       if(lo)hit((a[0]+b[0])*.5,Z,hypot(a[0]-b[0],p.z-q.z)+.056,.284,.042,Y,
         atan2(q.z-p.z,b[0]-a[0]));
       fine(()=>{
         if(i<40)rod(p.at(side*1.006,-.177),q.at(side*1.006,-.177),.057,0xffdfac,light);
         if(lo&&i%2===0)box(a[0],p.z,.183,.165,.04,a[1]-.18,0xbfaa88,bronze)
       })
     }
   }
   const f=station(0),b=station(11);
   block(b.x,b.z,b.w*2,.34,.05,b.y-.38,0xb89675);
   const gap=7.38;
   for(const q of [-1,1]){
     const w=f.w-gap/2;
     block(f.x+q*(f.w-w/2),f.z,w,.22,.056,f.y-.45,0x6d8b95,mirrorGlass);
     block(f.x+q*7.1,f.z+7,3.56,1.69,.054,1.01,0xa3805c);
     box(f.x+q*7.1,f.z+7,3.72,1.79,1.027,1.135,deck)
   }
   block(f.x,f.z,f.w*2,.48,f.y-.46,f.y+.036,deck);
   // The white sculpture follows the grade, with a clear passage
   // below its crown. Rising from the lower edge keeps the view open.
   const arc=station(19),point=i=>{
     const a=PI*i/18;
     return [arc.x-4.69*cos(a),arc.y-.11+4.29*sin(a),arc.z]
   };
   for(let i=0;i<18;i++){
     const p=point(i),q=point(i+1);
     rod(p,q,.274,0xf8f6e4,whiteLight,7);
     hit((p[0]+q[0])*.5,arc.z,q[0]-p[0]+.19,.43,min(p[1],q[1])-.16,max(p[1],q[1])+.169)
   }
   block(b.x,b.z-1.24,11.32,1.34,.06,1.07,0xa9744f);
   box(b.x,b.z-1.24,11.57,1.45,1.071,1.17,deck);
   fine(()=>{
     for(let i=0;i<8;i++){
       const p=station(i+1);
       box(p.x,p.z,p.w*1.58,.124,p.y-.617,p.y-.492,0xffebc5,whiteLight)
     }
     for(const q of [-1,1]){
       for(let j=-2;j<=2;j++){
         const x=f.x+q*7.1+.632*j,z=f.z+7;
         drum(x,z,1.139,1.228,.248,.226,0xefe3d6,0,8);
         drum(x,z,1.23,1.39+.064*cos(j*3),.183,.139,j%2?0xd1a477:0xedbd64,0,8);
         rod([x,3.131,z],[x,4.44,z],.032,0x373536);
         drum(x,z,2.987,3.29,.246,.065,0xffcb77,whiteLight,8)
       }
     }
     box(b.x,b.z-.253,11.04,.16,1.17,2.97,0x36454d);
     for(let i=0;i<3;i++){
       const y=1.27+.54*i;
       box(b.x,b.z-.371,11.12,.51,y,y+.094,0xd7ad79);
       for(let j=-10;j<=10;j++){
         const h=.39-.13*sin(j*1.14+i)**2;
         box(b.x+j*.49,b.z-.421,.289,.238,y+.094,y+.094+h,
           [0xa9453e,0x5b9184,0xe2b16f,0xd9cdad][(i+10+j)%4])
       }
     }
   })
 })
}
