 // Distances along the existing wall. +Z always points inland, so the
 // riverside edge, seats and entrance share a single basis on both banks.
 // Keep parcel numbers explicit. Inserting a table elsewhere must never
 // move an existing repair address or a saved opening in a different bar.
 const terracesByBank=[
   // parcel, bank, edge, metres, layout, sign, additional inland setback
   [71,0,0,37.7,1],[72,0,1,11.4,0],[73,0,1,24.6,2,'檐下'],[74,0,1,37.7,1],
   [75,0,2,14.35,3,'廊桥里'],[76,0,3,7.15,3,'桥头小酌'],[77,0,3,24.8,1],
   // Leave the chess table and its approach on Siguan Road in place.
   // Keep a walkable approach between the riverfront willow and the tables.
   [78,0,3,38.1,2,'夜航'],[79,0,4,19.65,2,'弦外',3.2],[80,0,4,38.6,1],
   [81,0,5,11.9,0],[82,0,5,36.9,1],[83,0,6,11.9,0],
   [84,0,8,11.9,1],[85,0,8,25.05,2,'晚八点'],[86,0,9,10.95,1],
   [87,1,1,24.55,0],[88,1,1,42.7,1],[89,1,2,5.9,4,'北岸'],
   [90,1,2,17,1],[91,1,2,48.1,0],[92,1,3,5.35,0]
 ];
 const terraceSeats=[],terraceGuests=[];
 const deckTop=.184,ironwork=0x292931;
 function tavernSeat(id,u,v,a,title,base,guest=0){
   const [x,z]=world(u,v),key='a'+(15700+id);
   // Address the chair, not the whole deck. A shot through the other end
   // of the counter must leave the remaining seats in service.
   const o={x,z,y:base+.443,a:a-model.angle,base,title,key,guest,get dead(){
     const lot=plots.get(key)?.lots[0];
     return !lot||lot.down||lot.ruptures?.some(r=>abs(x-r.x)<=r.r&&abs(z-r.z)<=r.r&&abs(this.y-r.y)<=r.r)
   }};
   if(guest)terraceGuests.push(o);
   else terraceSeats.push(o)
 }
 function installSeats(){
   // streetSeats is cleared whenever the street is rebuilt. Reattach only
   // the input anchors, never regenerate geometry or touch the bar tabs.
   for(const o of terraceSeats){
     const p=addOutdoorSeat(o,o.a,o.title,o.base);
     Object.assign(p,{seatOffset:0,reach:1.64,y:o.base+1.12});
     Object.defineProperty(p,'title',{configurable:true,get(){
       return typeof window!=='undefined'&&window.parkLanguage?.en?
         (o.base===deckTop?'Riverside table':'Patio table'):o.title
     }})
   }
 }
 function timberDeck(w,d,seed){
   const u=w/2,v=d/2,y=deckTop,foundation=y-.37;
   hit(0,0,w,d,foundation,y);
   const wood=[0x99694c,0x86563e,0x906146,0x976547,0x83533a];
   // Adjacent planks meet at an edge. A second complete slab immediately
   // underneath them produces a moving depth pattern in the bridge shot.
   const n=round(d/.27);
   for(let i=0;i<n;i++){
     const a=d*i/n-v,b=d*(i+1)/n-v;
     quad([-u,y,a],[-u,y,b],[u,y,b],[u,y,a],wood[(i+seed)%5])
   }
   for(const s of [-1,1]){
     quad([-u,foundation,s*v],[-u,y,s*v],[u,y,s*v],[u,foundation,s*v],umber);
     quad([s*u,foundation,-v],[s*u,y,-v],[s*u,y,v],[s*u,foundation,v],umber)
   }
 }
 function cafeCanopy(x,z,r,shade,stripe,side){
   // A cantilever leaves the seated first-person view open in all
   // three directions. Its foot stands outside the row of chairs.
   const u=x+side*.979,v=z-1.242;
   diskHit(u,v,.065,deckTop,3.137);
   diskHit(x,z,r*.945,2.33,2.48);
   drum(u,v,deckTop,3.139,.061,.047,ironwork,0,6);
   drum(u,v,deckTop,.256,.163,.145,ironwork,0,6);
   rod([u,3.096,v],[x,3.052,z],.056,ironwork);
   rod([u,2.612,v],[u-side*.273,3.08,v+.347],.04,ironwork);
   for(let i=0;i<8;i++){
     const a=i*PI/4+PI/8,b=a+PI/4,tint=i%2?shade:stripe;
     const A=pt(x,z,r,2.465,a),B=pt(x,z,r,2.465,b);
     quad([x,3.02,z],A,B,null,tint);
     quad(A,B,[B[0],2.33,B[2]],[A[0],2.33,A[2]],tint);
     fine(()=>rod([x,2.76,z],[A[0],2.437,A[2]],.027,ironwork))
   }
   fine(()=>drum(x,z,2.99,3.09,.112,.063,ironwork,bronze,6))
 }
 function cafeChair(id,x,z,dx,dz,title,tint,guest){
   const a=atan2(dx,dz),u=x+dx,v=z+dz;
   const pt=(t,f)=>[u+t*cos(a)+f*dx,v-t*sin(a)+f*dz];
   hit(u,v,.502,.494,deckTop,.663,-a);
   box(u,v,.504,.482,.585,.657,tint,0,-a);
   const [bx,bz]=pt(0,.224);
   block(bx,bz,.485,.072,.711,1.038,tint,0,-a);
   fine(()=>{
     for(const s of [-1,1]){
       for(const t of [-1,1]){
         const [m,n]=pt(s*.169,t*.164),[r,h]=pt(s*.228,t*.217);
         rod([m,.611,n],[r,deckTop,h],.031,ironwork,0,3)
       }
       const [p,q]=pt(s*.216,.222);
       box(p,q,.038,.039,.631,1.065,ironwork,0,-a)
     }
     box(bx,bz,.525,.086,1.036,1.076,ironwork,0,-a)
   });
   tavernSeat(id,u,v,a+PI,title,deckTop,guest)
 }
 function nightTable(id,x,z,seed,title,umbrella,company){
   const roundTop=seed%3!==1,fabric=[0x674837,0x443536,0x463d39,0x966049][seed%4];
   drum(x,z,deckTop,.882,.095,.071,ironwork,0,6,1,false);
   if(roundTop){
     drum(x,z,.854,.923,.553,.553,seed%2?umber:0xb17d55,0,9);
     diskHit(x,z,.546,deckTop,.923)
   }else{
     box(x,z,1.027,.961,.853,.923,0xaa7350);
     hit(x,z,1.027,.961,deckTop,.923)
   }
   for(const s of [-1,1])cafeChair(id,x,z,s,0,title,fabric,company?s:0);
   cafeChair(id,x,z,0,1,title,fabric,0);
   if(umbrella)cafeCanopy(x,z,1.656,seed%3?0xcdb796:0x7c3830,seed%3?0xf0dec1:0xc45640,x>0?1:-1);
   fine(()=>{
     // Two foaming glasses with handles, a bottle and a shared plate.
     for(const s of [-1,1]){
       const u=x+s*.277,v=z+.169*s;
       drum(u,v,.924,1.126,.068,.078,0xd58127,bronze,6,1,false);
       drum(u,v,1.125,1.163,.081,.074,cream,0,6);
       box(u+.081*s,v,.048,.029,.965,1.093,0xe0bf7b,bronze)
     }
     const u=x-.084,v=z-.304,tint=bottleInk[seed%5];
     drum(u,v,.924,1.12,.055,.059,tint,bronze,5,1,false);
     drum(u,v,1.12,1.174,.059,.025,tint,bronze,5,1,false);
     drum(u,v,1.174,1.274,.025,.022,tint,bronze,5);
     drum(u,v,.962,1.035,.064,.064,cream,0,5,1,false);
     drum(x-.062,z+.293,.924,.967,.134,.177,edges,0,7);
     drum(x-.061,z+.291,.969,1.017,.133,.096,0xc17342,0,6)
   })
 }
 function festivalLights(halfWidth,z,seed){
   const span=halfWidth*2,n=round(span/.794),h=t=>3.55-1.35*t*(1-t);
   for(const s of [-1,1]){
     const x=s*halfWidth;
     block(x,z,.136,.136,.171,3.63,ironwork);
     block(x,z,.48,.48,.17,.738,0x704730);
     box(x,z,.54,.54,.732,.8,0xac764c);
     drum(x,z,.8,1.13,.338,.284,0x4a703f,0,7)
   }
   for(let i=0;i<n;i++){
     const t=i/n,T=(i+1)/n,x=span*t-halfWidth,y=h(t);
     rod([x,y,z],[span*T-halfWidth,h(T),z],.024,ironwork);
     if(!i)continue;
     const red=(i+seed)%4===0;
     drum(x,z,y-.246,y-.047,red?.128:.084,red?.117:.067,red?0xe94b26:0xffc964,light,6);
     fine(()=>rod([x,y,z],[x,y-.072,z],.024,ironwork))
   }
 }
 function standingMenu(x,z,glow){
   const timber=0x723f27;
   for(const f of [-1,1]){
     const u=x+f*.344;
     for(const s of [-1,1])rod([u,deckTop,z+.237*s],[u,1.372,z],.054,timber);
   }
   block(x,z,.649,.184,.417,1.322,ironwork);
   box(x,z,.797,.199,1.286,1.364,timber);
   fine(()=>{
     for(const s of [-1,1]){
       sign('鲜啤',x,1.101,z+s*.108,.476,.267,glow,s<0?PI:0);
       for(let n=0;n<3;n++)box(x,z+s*.096,.473-.047*n,.022,.531+.123*n,.562+.123*n,cream)
     }
   })
 }
 function taproom(x,back,w,title,tone,seed){
   const u=w/2,timber=seed%2?0x733f2a:0x3d3430,lip=back-2.77;
   // Rear wall, two piers and an open approach around either end of the
   // bar. Its shelving faces the walk. The second sign faces the lane.
   block(x,back-.18,w,.326,.169,3.329,timber);
   hit(x,back-.569,w-.813,.432,deckTop,2.401);
   block(x,back-1.49,w+.32,3.15,3.23,3.454,ironwork);
   for(const s of [-1,1]){
     const v=x+s*(u-.208);
     block(v,lip,.332,.354,.172,3.262,timber);
     block(v,back-.685,.328,.766,.17,3.254,timber);
     box(v,lip-.184,.167,.039,.392,3.131,tone,light);
     const z=s<0?lip-.227:back+.021;
     box(x,z,w-.43,.147,2.562,3.368,0x301f23);
     sign(title,x,2.973,z+s*.097,title.length*.559,.537,tone,s>0?0:PI);
     box(x,z+s*.102,w-.617,.048,2.58,2.634,tone,light)
   }
   const span=w-3.15,bar=back-2.163;
   block(x,bar,span,.596,deckTop,1.208,timber);
   block(x,bar,span+.241,.79,1.199,1.302,0xaf7041);
   box(x,bar-.333,span,.05,1.062,1.126,tone,light);
   for(let j=0;j<3;j++){
     const y=.968+j*.575;
     box(x,back-.569,w-.813,.432,y-.084,y,umber);
     box(x,back-.784,w-.846,.04,y-.06,y-.014,amber,light);
     fine(()=>bottles(x,back-.588,w-1.09,y,round(w*2.15),seed+j))
   }
   for(const f of [-1,1]){
     const u=x+f*(w*.5-.763);
     drum(u,lip-.29,2.172,2.562,.18,.161,0xee5826,light,8);
     fine(()=>{
       drum(u,lip-.29,2.092,2.172,.085,.185,amber,bronze,6);
       box(u,lip-.29,.038,.038,1.984,2.101,0xc92e21);
       box(u,back-.4,.136,.131,.45,2.993,0x9f603a)
     })
   }
   fine(()=>{
     const n=round(span/.208);
     for(let j=0;j<n;j++)box(x+span*((j+.5)/n-.5),bar-.304,.134,.031,.224,1.056,0x985233);
     for(const s of [-1,1]){
       const u=x+s*.241;
       drum(u,bar,1.302,1.67,.056,.048,gold,bronze,6);
       box(u,bar-.091,.101,.274,1.583,1.653,gold,bronze);
       box(u,bar-.176,.068,.055,1.487,1.762,0x431f16)
     }
     if(span>1.58)bottles(x+span*.336,bar,.68,1.302,3,seed)
   })
 }
 function* terraces(){
   for(const [id,east,k,t,layout,title,setback=0] of terracesByBank){
     const points=east?eastBank:westBank,p=points[k],q=points[k+1];
     const tangent=atan2(q[1]-p[1],q[0]-p[0]),a=tangent+(east?PI:0);
     const w=[6.8,7.1,7.1,10.5,10.5][layout],d=[3.6,3.85,7.6,8.6,3.78][layout];
     const inset=(east?5.13:5.53)+d/2+setback;
     const x=p[0]+cos(tangent)*t-sin(a)*inset,z=p[1]+sin(tangent)*t+cos(a)*inset;
     const name=title||(east?'滨江东路':'丝管路');
     const tone=[amber,0xff976e,neon,0xffbd62,0xf4706e][id%5];
     site(290+id,name+' · 临江外摆',x,z,w+.72,d+.59,a,4.28,81,536);
     model.paved=model.shortPanels=true;
     unit(id,()=>{
       timberDeck(w,d,id);
       frontLight(0,0,layout<2?4.5:6.7,layout<2?.32:.61);
       const small=layout===4,open=layout<2;
       const n=small?1:layout===3?3:2,v=open||small?0:1.91-d*.5;
       if(!open){
         taproom(small?-2.618:0,d*.5-.222,small?4.85:w-.65,title,tone,id);
         standingMenu(small?.446:w*.5-.61,small?-.856:.31,tone)
       }
       if(!small)festivalLights(w*.5-.372,v+1.455,id);
       for(let i=0;i<n;i++){
         const u=small?2.811:(i-(n-1)*.5)*w/n;
         const shade=layout===3?i!==1:layout===2?i===0:layout!==0&&(i+id)%3!==0;
         nightTable(id,u,v,id*3+i,name+' · 临江小坐',shade,!open&&i===0)
       }
     },title?rect(0,0,w,d):null);
     yield
   }
 }
