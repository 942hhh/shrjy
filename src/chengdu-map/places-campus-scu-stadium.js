// Three outdoor pitches. The western and southern grounds also have
// separate asphalt straights, two semicircles and staggered starting marks.
function goal(x,z,a,side){
 const {wall,bar}=campusFrame(x,z,a),done=schools.fixture(ivory),first=model.hit.length;
 for(const s of [-1,1]){
   wall(s*3.66,0,.146,.143,.072,2.627,ivory);
   bar(s*3.66,1.748,.107,.104,.072,2.51,ivory);
   bar(s*3.66,.878,.108,1.761,2.412,2.54,ivory)
 }
 wall(0,0,7.41,.155,2.477,2.63,ivory);
 wall(0,1.78,7.39,.057,.106,2.505,0x607260,mirrorGlass);
 const net=()=>{
   for(let j=-14;j<=14;j++)bar(j*.252,1.75,.019,.083,.107,2.53,ivory);
   for(let j=0;j<10;j++)bar(0,1.75,7.267,.08,.148+.258*j,.177+.258*j,ivory)
 };
 // The active net must disappear and repair with its posts. Keep the
 // decorative nets on the other pitches in the close-up batch.
 if(side)net();else fine(net);
 done();
 if(side){
   const [X,Z]=world(x,z),post=model.hit[first].accessory;
   return {s:side,x:X,z:Z,poles:post?[post]:[]}
 }
}
function field(x,z,a,track=true,tag=''){
 const {pos}=frame(x,z,a),chalk=0xf3ecd7;
 const paint=(u,v,w,d,y=.164,c=chalk)=>patch(...pos(u,v),w,d,y,c,0,a);
 if(track){
   const r=36.5,l=42.2,n=7,q=1.173;
   const oval=(u,v,y,c)=>{
     for(const s of [-1,1]){
       const start=a+(s<0?PI:0);
       paint(s*(u+v)/2,0,v-u,l*2,y,c);
       ring(...pos(0,s*l),y,u,v,c,0,32,1,start,start+PI)
     }
   };
   oval(0,r,.105,0x518065);
   oval(r,r+n*q,.117,0xae493f);
   paint(-r-n*q/2,0,q*n,l*2+30,.122,0xae493f);
   fine(()=>{
     for(let j=0;j<=n;j++){
       const x=r+j*q;
       oval(x-.057,x+.057,.147,chalk);
       paint(-x,0,.109,l*2+30,.149);
       if(j!==n){
         for(const s of [-1,1])paint(-x-q*.5,s*(l+13.14),q,.141);
         paint(x+q*.5,38.23-4.87*j,q,.15)
       }
     }
   });
   campusPlan().track=[...at(x,z),r+n*q*.5,l,a,n*q]
 }else paint(0,0,80,127,.103,0x529068);
 const w=track?31:33,d=51,turf=.132,ends=[];
 campusPlan().pitch=[...at(x,z),cos(a),sin(a),w,d,track];
 for(let i=0;i<16;i++)paint(0,(i-7.5)*d/8,w*2+1,d/8+.001,turf,i%2?0x558d53:0x639958);
 paint(0,0,w*2,.152);
 ring(...pos(0,0),.169,9.056,9.218,chalk,0,32);
 ring(...pos(0,0),.177,0,.226,chalk,0,8);
 for(const s of [-1,1]){
   paint(w*s,0,.157,d*2);
   paint(0,s*d,w*2,.157);
   for(const [r,v] of [[20.16,16.5],[9.151,5.5]]){
     paint(0,s*(d-v),r*2,.154);
     for(const q of [-1,1])paint(r*q,s*(d-v*.5),.156,v)
   }
   ring(...pos(0,s*(d-11)),.173,0,.218,chalk,0,8);
   const start=a-s*half;
   ring(...pos(0,s*(d-11)),.172,9.075,9.207,chalk,0,17,1,start-.923,start+.923);
   const end=goal(...pos(0,s*d),a+(s>0?0:PI),tag?s:0);
   if(end)ends.push(end)
 }
 if(tag)campusPlan().football={ends,width:w,turf,tag};
 campusPlan().grounds.push([...at(x,z),w*2+2,d*2+3,a,'#538d59'])
}
function hoops(x,z,n,m,a=0){
 const {pos}=frame(x,z,a);
 surface(x,z,n*16.73,m*30.86,.111,0x9b4b3c,0,a);
 campusPlan().grounds.push([...at(x,z),n*16.73,m*30.86,a,'#967560']);
 for(let j=0;j<m;j++)for(let i=0;i<n;i++){
   const [u,v]=pos(16.73*(i-(n-1)/2),30.86*(j-(m-1)/2));
   schools.basketball(u,v,a,(i+j)%2?0x55968b:0x499494)
 }
}
function swimming(x,z,a=0){
 const {wall,bar,pos}=frame(x,z,a);
 surface(x,z,53.29,30,.113,0xdad8c9,paver,a);
 surface(x,z,50,24,.146,0x389dbb,water,a);
 for(const s of [-1,1]){
   const done=schools.fixture(ivory);
   wall(0,s*12.26,50.06,.51,.099,.27,ivory);
   for(let i=-4;i<4;i++){
     bar(0,i*3,49.96,.123,.141,.22,i===-4?ivory:i%3?0xefca4a:0x3882bc);
     const v=i*3+1.51;
     wall(s*25.72,v,.315,.412,.083,.608,0x396075);
     bar(s*25.72,v,.81,.71,.59,.72,ivory);
     bar(s*22.4,v,.149,1.35,.138,.169,0x2f6a8a)
   }
   done()
 }
 campusPlan().ponds.push([...at(x,z),50,24,a])
}
function flood(x,z,a){
 const [u,v]=at(x,z),done=schools.fixture(0x697177,'pillar');
 const {wall,bar}=frame(x,z,a);
 wall(0,0,.746,.766,.013,1.54,grey);
 drum(u,v,1.51,18.35,.245,.177,0x54646a,0,7);
 diskHit(u,v,.222,1.51,18.4);
 wall(0,0,4.26,.52,17.21,19.65,ink);
 for(let i=-2;i<=2;i++)for(let j=-1;j<=1;j++)bar(i*.809,.27,.687,.188,18.06+j*.723,18.68+j*.723,0xfff2c8,whiteLight);
 done()
}
// The four pointed shells extend past the glass foyer. Roof contacts use
// the same tessellation as the white skin, down to each concave return.
function arena(x,z){
 const [u,v]=at(x,z),{wall,bar,face,label,pos}=frame(x,z);
 const dome=roofShape(u,v,99,101,12,0),blue=0x197793,white=0xd4dde0;
 const N=48,steps=7;
 function shell(i,j){
   const a=twice*i/N,f=j/steps,peak=(1+cos(4*a))*.5,r=f*(33.7+15.4*peak);
   return [u+r*cos(a),31-18.6*f*f+11.3*peak*f*f*f,v+r*sin(a)]
 }
 const lower=([x,h,z])=>[x,h-.849,z];
 for(let i=0;i<N;i++){
   for(let j=0;j<steps;j++){
     const A=shell(i,j),B=shell(i+1,j),C=shell(i+1,j+1),D=shell(i,j+1);
     const tint=j===0?0x5794ad:i%6===0?0xb1c0ca:white;
     quad(A,B,C,D,tint);dome(A,B,C,D);
     if(i%3===0)rod(lower(A),lower(D),.208,ink,0,4);
     if(j===steps-1){
       quad(D,C,lower(C),lower(D),0x788897);
       rod(C,D,.26,0xf3f2e7,0,5);
       rod(lower(C),lower(D),.099,blue,0,4)
     }
   }
 }
 // The inclined ribs join the two pairs of entry arches to four corners.
 const ground=0xf3d398;
 wall(0,0,53.14,53.14,-.11,.151,0x307ba1);
 bar(0,0,24,34,.158,.166,ground);
 for(const f of [-1,1]){
   for(const x of [-24,24])wall(x,24*f,.798,.798,.021,13.2,white);
   for(const side of [-1,1]){
     const a=side*half+(f>0?0:half),F=frame(x,z,a);
     F.wall(0,26.4,52.46,.392,4.51,13.47,0x7898a3,pane);
     F.wall(0,25.8,32,.366,13.2,19.16,0x557583,pane);
     F.wall(0,26.74,35.8,.88,4.25,5.52,blue);
     for(let k=-3;k<=3;k++){
       const Y=24.98-abs(k)*1.49;
       F.wall(3.65*k,25.84,3.638,.335,19.14,Y,0x476d7a,pane);
       F.bar(3.65*k+1.78,26.01,.144,.124,18.83,Y,ivory)
     }
     for(let i=0;i<4;i++)F.bar(0,26.84,47.9,.285,11.18+.44*i,11.39+.44*i,0x8ca1a6);
     F.bar(0,26.89,36.2,.78,10.24,10.69,white);
     F.wall(0,29.9,31.9,6.97,4.16,4.53,white);
     F.label('四川大学体育馆',0,33.43,12.4,4.32,1.22,0xfce9a5);
     F.bar(0,33.22,32.39,.37,3.638,5.038,blue);
     for(const s of [-1,1]){
       F.wall(s*16.126,26.4,20.26,.392,.013,4.51,white);
       F.wall(s*6.4,29.15,.51,6.2,.089,4.38,blue);
       for(const k of [0,1,2,3]){
         const d=8.1+k*4.86;
         F.bar(s*d,26.68,.291,.371,4.8,k>1?13.63:18.89,white)
       }
       const edge=(w,y,d)=>{
         const [X,Z]=F.pos(s*w,d);
         return [X,y,Z]
       };
       rod(edge(17.16,.12,29.6),edge(15,14.51,32.61),.586,white,0,7);
       rod(edge(15,14.51,32.61),edge(6.42,22.5,42.8),.379,white);
       F.wall(s*17.16,29.6,1.48,1.84,.074,2.64,blue);
       for(let k=-1;k<=1;k++){
         F.face(s*11.32+k*2.42,26.61,2.31,.211,3.751,0x3a5760,pane);
         F.bar(s*11.32+k*2.42,26.65,.064,.124,.27,3.73,ivory)
       }
       // Paired stairs lead to the west terrace above the lobby.
       if(f>0&&side>0){
         const n=24,run=11.75,rise=4.53/n;
         F.wall(s*21.65,29.77,8.68,6.43,4.152,4.53,white);
         F.wall(s*20.56,27.36,.68,.7,.064,4.17,white);
         F.wall(s*15.97,29.78,3.26,6.47,4.154,4.531,blue);
         for(let i=0;i<n;i++){
           const t=33.04+run*(1-(i+.5)/n),H=(i+1)*rise;
           F.wall(s*21.63,t,8.39,run/n+.01,.011,H,0xcfc7bf);
           F.bar(s*21.63,t+.17,8.33,.125,H,H+.014,0x93918b);
           if(i%3===0)for(const w of [17.62,25.49])F.bar(s*w,t,.107,.107,H,H+.91,ink)
         }
         for(const w of [17.62,25.49]){
           rod(edge(w,.932,44.79),edge(w,5.516,33.01),.087,ivory);
           F.bar(s*w,30.09,.146,5.92,5.392,5.534,white)
         }
       }
       for(let j=0;j<5;j++){
         F.wall(s*15.42,20.91+j*.811,15.03,.819,.042,.564+j*.324,0x8b928b);
         F.bar(s*15.42,20.93+j*.811,15.03,.61,.56+j*.324,.825+j*.324,j<2?0xe1922b:j===2?0x297b96:0xc03c33)
       }
     }
   }
   bar(0,9*f,9,.139,.172,.181,ivory);
   bar(f*4.5,0,.132,18,.172,.181,ivory);
   bar(0,3*f,9,.135,.176,.189,ivory);
   wall(f*5.13,0,.093,.093,.152,2.68,blue)
 }
 bar(0,0,10.5,.046,2.38,2.52,ivory);
 for(let j=0;j<6;j++)bar(0,0,10.2,.038,1.53+.14*j,1.565+.14*j,ink);
 fine(()=>{
   for(let j=-28;j<=28;j++)bar(j*.18,0,.02,.037,1.5,2.43,ink)
 });
 // A glazed oculus and its ring of radial beams are visible from the floor.
 drum(u,v,27.42,27.84,6.92,7.1,0x2f789b,pane,28);
 for(let i=0;i<18;i++){
   const a=twice*i/18;
   rod([u,27.417,v],[u+7*cos(a),27.417,v+7*sin(a)],.092,ink,0,4);
   if(i%3===0)rod([u+6.38*cos(a),27.51,v+6.38*sin(a)],[u+8*cos(a),30.39,v+8*sin(a)],.129,ink,0,4)
 }
}
function stands(x,z,a=0){
 const {wall,bar}=frame(x,z,a),roof=0xc0ccca;
 wall(-5.34,0,.362,49.87,.084,6.27,0xbab9a9,lattice);
 for(const s of [-1,1])wall(-1.54,s*24.7,8.04,.348,.037,3.57,0xaba496);
 for(let j=0;j<11;j++){
   // Each aisle has a step halfway up the neighbouring seat riser.
   const x=5.071-j*.889,y=.162+j*.359;
   wall(x,0,.889,48.8,.015,y,0xafaf9d);
   for(const k of [-2,0,2]){
     wall(x-.192,k*11.1,.443,2,.014,y+.176,0xc7c4b9)
   }
   for(const k of [-3,-1,1,3]){
     bar(x-.048,k*5.54,.517,8.57,y,y+.159,(j+k+4)%6===0?ivory:j<5?0x337ea1:0xc54635);
     fine(()=>{
       for(let i=-5;i<=5;i++)bar(x-.296,k*5.54+i*.765,.148,.624,y+.143,y+.433,j<5?0x236689:0xb43a2f)
     })
   }
 }
 for(const t of [-2,-1,0,1,2]){
   wall(-4.9,t*11.63,.57,.59,.053,10.91,0x80888b);
   bar(.38,t*11.63,11.05,.38,10.62,10.91,ink)
 }
 wall(.57,0,12.05,50.31,10.91,11.24,roof);
 for(let i=-4;i<=4;i++)bar(i*1.31,0,.18,49.98,11.149,11.51,ivory)
}
