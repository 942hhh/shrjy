// A presentation fleet on its own busway. It has no player-seat keys,
// traffic leases or saved actor IDs. The two half-frames meet at the joint.
const BrtFleet=(()=>{
 const red=0xe33531,deep=0xa51c24,ivory=0xf9f3db,trim=0xb7c3c9,amber=0xffb039,
   tyre=0x10151a,ink=0x101d26,steel=0x516570,glass=0x467083,sides=[-1,1];
 let shell,rounds,windows,shadow,signs,front,back,joint,person,spare;
 function ready(){
   if(shell)return true;
   if(typeof Batch!=='function'||typeof cube==='undefined'||typeof barrel==='undefined'||
     typeof T==='undefined'||!T.MeshBasicMaterial||!T.PlaneGeometry||!T.CanvasTexture||
     typeof document==='undefined')return false;
   // Separate instance budgets keep a full platform out of the player,
   // street traffic and pedestrian batches even on a crowded frame.
   shell=new Batch(cube,3456,true);
   rounds=new Batch(barrel,182,true);
   windows=new Batch(cube,312,true,false,false,new T.MeshBasicMaterial({
     color:0xffffff,transparent:true,opacity:.39,depthWrite:false
   }));
   if(typeof contact!=='undefined'&&contact.material){
     shadow=new Batch(new T.PlaneGeometry(1,1),48,true,false,false,contact.material);
     shadow.mesh.renderOrder=1
   }
   front=M();back=M();joint=M();person=M();spare=M();
   signs=[true,false].map(inner=>{
     const panel=document.createElement('canvas');
     panel.width=384;panel.height=64;
     const c=panel.getContext('2d',{willReadFrequently:true});
     c.fillStyle='#0c131c';c.fillRect(0,0,384,64);
     c.fillStyle='#ff5e38';c.textAlign='center';c.font='900 61px sans-serif';
     c.fillText(inner?'K1':'K2',62,54);
     c.fillStyle='#ffc04b';c.font='bold 41px "Microsoft YaHei UI",sans-serif';
     c.fillText('快速公交',218,47,182);
     c.strokeStyle='#ffc04b';c.lineWidth=6;
     c.save();c.translate(345,32);c.scale(inner?1:-1,1);
     c.beginPath();c.arc(0,0,20,.12,5.43);c.stroke();
     c.beginPath();c.moveTo(15,-28);c.lineTo(16,-10);c.lineTo(-2,-11);c.fill();
     c.restore();
     c.fillStyle='rgba(5,12,21,.26)';
     for(let i=0;i<64;i+=4)c.fillRect(0,i,384,1);
     const texture=new T.CanvasTexture(panel);
     if(T.SRGBColorSpace)texture.colorSpace=T.SRGBColorSpace;
     return new Batch(new T.PlaneGeometry(1,1).rotateY(PI),24,true,false,false,
       new T.MeshBasicMaterial({map:texture}))
   });
   return true
 }
 // x is to the driver's right, u is forward. The road top is y = 0.
 function block(m,u,x,y,d,w,h,c,t=5,p=0,r=0,a=0,b=shell){
   model(m,x,y,-u,w,h,d,c,t,a,p,r,b)
 }
 function pane(m,u,x,y,d,w,h,p=0){
   block(m,u,x,y,d,w,h,glass,5,p,0,0,windows)
 }
 function board(m,inner,u,x,y,w,h,a=0){
   block(m,u,x,y,1,w,h,0xffffff,5,0,0,a,signs[inner?0:1])
 }
 function rod(m,u,x,y,v,r,h,w,c,t=5){
   const du=u-v,dx=r-x,dy=h-y;
   block(m,(u+v)*.5,(x+r)*.5,(y+h)*.5,hypot(du,dx,dy)+.006,w,w,c,t,
     -atan2(dy,hypot(du,dx)),0,atan2(dx,du))
 }
 const jackets=[0xe8ae44,0x338e9c,0xb13d49,0x5f8e57,0xeee6d9,0x334870,0x865d90];
 function head(m,u,x,y,i,detail){
   const skin=i%2?0xe4a775:0xf4bd90,hair=i%3?0x352928:0x17222d;
   block(m,u,x,y,.236,.237,.253,skin);
   block(m,u-.018,x,y+.119,.26,.267,.089,hair);
   block(m,u-.102,x,y-.006,.095,.254,i%3===1?.34:.19,hair);
   for(const s of sides){
     block(m,u+.12,x+s*.051,y+.012,.01,.027,.029,ink);
     if(!detail)continue;
     block(m,u-.018,x+s*.122,y+.065,.16,.024,.07,hair);
     block(m,u-.017,x+s*.131,y-.011,.047,.026,.069,skin);
     block(m,u+.121,x+s*.051,y+.054,.012,.043,.011,hair)
   }
   if(detail){
     block(m,u+.127,x,y-.019,.026,.046,.039,skin);
     block(m,u+.119,x,y-.067,.011,.061,.013,0x8c5039);
     block(m,u+.089,x-.045,y+.102,.066,.137,.082,hair)
   }
 }
 function seated(m,u,x,i,driver=false){
   const y=driver?.88:.82,c=driver?0x277eb3:jackets[i%jackets.length];
   block(m,u,x,y+.266,.28,.393,.53,c);
   head(m,u+.041,x,y+.714,i,driver);
   block(m,u+.136,x,y+.045,.453,.34,.15,ink);
   if(driver){
     block(m,u+.593,x,y+.121,.38,.51,.33,steel);
     for(const s of sides){
       rod(m,u+.023,x+s*.214,y+.409,u+.34,x+s*.166,y+.224,.109,c);
       rod(m,u+.317,x+s*.166,y+.229,u+.45,x+s*.143,y+.316,.091,0xf3b68e)
     }
     block(m,u+.456,x,y+.324,.379,.379,.066,ink,5,-.5,0,0,rounds)
   }
 }
 // Compact articulated figures are local to a vehicle or its platform.
 // A dwell animates the feet and arms, independently of the world crowd.
 function commuter(x,y,z,a,i,walk,t,near){
   const f=sin(t*8.5+i)*walk,c=jackets[i%jackets.length],scale=.92+i%4*.029;
   const m=trs(person,x,y+.014*abs(f),z,scale,scale,scale,-a);
   block(m,0,0,1.121,.327,.459,.621,c);
   head(m,.012,0,1.601,i,near);
   block(m,-.196,0,1.181,.151,.33,.416,i%2?0x285674:0x614434);
   if(near){
     block(m,.163,0,1.162,.018,.019,.464,ivory);
     block(m,-.276,0,1.092,.047,.284,.136,i%2?0x1c4359:0x553c32);
     block(m,0,0,1.433,.247,.292,.065,ivory)
   }
   for(const s of sides){
     const j=f*s;
     if(near){
       block(m,0,s*.16,1.426,.346,.051,.033,ink);
       rod(m,.179,s*.16,1.445,.159,s*.185,1.039,.043,ink)
     }
     rod(m,0,.111*s,.876,.135*j,.111*s,.453,.168,0x344254);
     rod(m,.135*j,.111*s,.453,.281*j,.111*s,.095+.074*max(0,-j),.137,0x2a3645);
     block(m,.281*j+.053,.111*s,.066+.074*max(0,-j),.252,.163,.126,ink);
     rod(m,0,.269*s,1.363,-.212*j,.272*s,.844,.129,c);
     block(m,-.219*j,.272*s,.806,.124,.114,.125,0xf0b686)
   }
 }
 function wheelEnd(m,u,x,s,y,spin,near,steer){
   // The cylinder's native axis is Y. Apply the tyre width along it
   // before rotating onto the vehicle's transverse axle.
   const hub=(out,r,w,c,t=5)=>block(m,u,x+out*s,y,r,r,w,c,t,0,HPI,steer,rounds);
   hub(0,.94,.292,tyre,4);
   hub(.124,.574,.078,trim);
   if(!near)return;
   hub(.162,.468,.022,steel);hub(.176,.225,.057,trim);
   for(let j=0;j<3;j++)block(m,u,x+.181*s,y,.453,.027,.045,trim,5,spin+j*PI/3,0,steer)
 }
 function runningGear(m,p,u,state,near,road){
   const co=cos(p.a),si=sin(p.a),k=cos(p.pitch)*u;
   const x=m.elements[12]+si*k,z=m.elements[14]-co*k,y=m.elements[13]+u*sin(p.pitch)-.056;
   for(const s of sides){
     const q=road(x+co*s,z+si*s,y,.42,true);
     wheelEnd(m,u,1.009*s,s,.47+(q==null?0:clamp(q-y,-.205,.205)),
       -state.d/.47,near,u===7?-state.steer||0:0)
   }
   if(!shadow||!near)return;
   // Project a short contact patch at each axle. Reusing the ground
   // material keeps its depth bias and camera-relative transform.
   spare.set(co*3.78,si*6.4,0,x,0,Math.tan(p.pitch)*6.4,.91,y+.081,
     si*3.78,-co*6.4,0,z,0,0,0,1);
   shadow.add(spare)
 }
 // Two pairs on the island side. An extra front entrance serves the
 // two staggered roadside platforms on the lower bus bridge.
 function door(m,u,s,f,near){
   block(m,u,1.141*s,.303,1.49,.171,.033,amber);
   if(!near){
     block(m,u,1.198*s,1.367,1.459,.053,2.13,ink);
     block(m,u,1.232*s,1.699,1.301,.013,1.302,glass);
     block(m,u,1.242*s,1.365,.078,.021,2.1,ink);return
   }
   for(const j of sides){
     const v=u+j*.359+(u>8?-1.44:j*.69)*f,x=s*(1.183+.044*f);
     block(m,v,x,.546,.712,.061,.471,deep);
     block(m,v,x,.876,.712,.065,.197,ink);
     block(m,v,x,2.353,.712,.067,.121,ink);
     pane(m,v,x,1.624,.648,.042,1.311);
     for(const z of [-.326,.326])block(m,v+z,x,1.63,.055,.066,1.397,ink);
     block(m,v,x+s*.036,.718,.538,.009,.036,ivory);
     block(m,v,x+s*.039,.57,.174,.012,.062,amber,7)
   }
   block(m,u,1.212*s,2.489,1.44,.036,.048,f>.08?0x65e9bc:0xf09a37,7)
 }
 function panel(m,s,a,b,near,axles){
   const len=b-a,u=(a+b)*.5,x=s*1.157;
   // Leave the real wheel arches hollow down to the rocker panel.
   let start=a;
   function skirt(end){
     const d=end-start;if(d<.018)return;
     const t=(start+end)*.5;
     block(m,t,x,.653,d,.087,.767,red);
     if(near){
       block(m,t,x+s*.048,.333,d,.015,.108,deep);
       block(m,t,x+s*.049,.726,d,.017,.076,ivory)
     }
   }
   for(const z of axles)if(z>a&&z<b){
     skirt(z-.541);start=z+.541;
     block(m,z,x*.72,.663,1.109,.11,.808,ink);
     block(m,z,x,1.068,1.082,.094,.104,red);
     for(const j of sides)block(m,z+j*.453,x,.941,.313,.091,.108,deep,5,.77*j)
   }
   skirt(b);
   block(m,u,x,1.096,len,.097,.143,ink);
   block(m,u,x,2.387,len,.097,.132,ink);
   if(near){
     pane(m,u,x,1.737,len,.044,1.197);
     const count=ceil(len/1.58);
     for(let j=0;j<=count;j++)block(m,a+j*len/count,x,1.735,.076,.091,1.267,ink);
     if(len>1.2)block(m,u,x+s*.037,2.119,len,.031,.049,ink)
   }else block(m,u,x,1.74,len,.081,1.183,0x243f50)
 }
 function coach(m,lead,state,side,inner,near){
   const end=lead?9.918:-7.622,start=lead?.488:-.488,d=abs(end-start),u=(end+start)*.5;
   const axles=lead?[1.5,7]:[-5];
   block(m,u,0,.236,d,2.229,.145,0x39464d);
   block(m,u,0,2.537,d,2.419,.214,red);
   block(m,u,0,2.741,d,2.341,.203,deep);
   block(m,u,0,2.893,d,2.188,.15,trim);
   if(near){
     block(m,u,0,2.446,d,2.263,.052,ivory);
     for(const s of sides){
       block(m,u,s*.564,2.397,d-.16,.107,.055,0xfff1ba,7);
       block(m,u,s*.483,2.212,d-.35,.051,.047,amber);
       for(let j=0;j<(lead?4:3);j++){
         const h=(lead?1:-1)*(.92+j*2.324);
         block(m,h,s*.474,1.271,.042,.039,1.912,amber);
         block(m,h+.546*(lead?1:-1),s*.485,2.081,.046,.038,.268,amber)
       }
     }
   }
   const ac=lead?6.12:-4.21;
   block(m,ac,0,3.093,3.67,1.678,.258,0xadb8b8);
   if(near){
     for(let i=0;i<3;i++){
       const v=ac+(i-1)*1.059;
       block(m,v,0,3.229,.865,.865,.051,steel,5,0,0,0,rounds);
       block(m,v,0,3.26,.205,.205,.036,trim,5,0,0,0,rounds);
       for(let j=0;j<3;j++)block(m,v,0,3.253,.84,.047,.015,trim,5,0,0,j*PI/3)
     }
     block(m,lead?2.39:-1.286,0,3.011,1.27,1.13,.108,0x88989b)
   }
   for(const s of sides){
     if(lead){
       panel(m,s,.488,3.082,near,axles);
       panel(m,s,4.558,s===1?8.092:9.918,near,axles);
       if(s===1)panel(m,s,9.568,9.918,near,axles)
     }else{
       panel(m,s,-7.622,-3.078,near,axles);panel(m,s,-1.602,-.488,near,axles)
     }
     const f=side===s?state.door:0;
     door(m,lead?3.82:-2.34,s,f,near);
     if(lead&&s===1)door(m,8.83,s,f,near);
     block(m,u,s*1.19,2.613,d,.069,.083,ivory);
     if(near){
       block(m,u,s*1.176,2.733,d,.091,.157,red);
       for(const v of lead?[.82,2.63,4.827,7.91]:[-7.33,-3.361,-.833])
         block(m,v,s*1.217,.472,.136,.028,.057,amber,7);
       if(lead){
         block(m,6.108,s*1.187,2.194,1.562,.053,.279,ink);
         board(m,inner,6.108,s*1.217,2.201,1.431,.237,-s*HPI)
       }
     }
   }
   if(!near)return;
   for(const s of sides){
     let i=0;
     for(const v of lead?[1.121,2.154,5.64,6.577,7.49]:[-6.956,-6.141,-5.227,-4.312,-3.52]){
       const x=s*.851;
       const j=(lead?5:2)+(s===1?1:0)+(inner?2:0)+i++;
       block(m,v,x,.745,.467,.467,.12,0x287c90);
       block(m,v-.243,x,1.074,.083,.46,.684,0x296579,5,-.14);
       block(m,v-.29,x,1.441,.074,.433,.071,amber);
       if(j%3!==0)seated(m,v,x,j)
     }
   }
   if(lead)seated(m,8.962,-.617,3,true)
 }
 function face(m,inner,near){
   block(m,9.955,0,.608,.278,2.232,.63,red);
   block(m,10.027,0,.399,.205,2.154,.165,trim);
   block(m,10.103,0,.706,.069,1.315,.221,ink);
   block(m,10.147,0,.624,.035,.476,.142,0x58ac71);
   block(m,10.055,0,.977,.199,2.322,.177,ink);
   block(m,9.979,0,2.474,.227,2.326,.502,ink);
   block(m,9.958,0,2.796,.205,2.213,.153,red);
   board(m,inner,10.103,0,2.456,1.913,.323);
   if(near){
     pane(m,10.013,0,1.649,.064,2.19,1.214,.089);
     block(m,9.608,0,1.012,.526,2.231,.223,steel);
     block(m,10.061,0,1.674,.047,.039,1.242,ink,5,.089);
     for(const s of sides){
       rod(m,10.166,s*.447,1.073,10.109,s*.875,1.429,.036,tyre);
       rod(m,10.107,s*.736,1.322,10.084,s*.276,1.698,.028,tyre);
       rod(m,9.843,1.061*s,2.592,10.062,1.348*s,2.501,.078,ink);
       block(m,10.061,s*1.349,2.173,.174,.168,.702,ink);
       block(m,9.969,s*1.352,2.169,.022,.136,.541,trim)
     }
   }else block(m,10.013,0,1.655,.129,2.195,1.267,0x233c4b,5,.089);
   for(const s of sides){
     block(m,9.97,s*1.126,1.811,.194,.129,1.744,ink,5,.086);
     block(m,9.922,s*1.191,1.812,.103,.066,1.751,red,5,.086);
     block(m,10.105,s*.887,.742,.068,.399,.208,ink,5,0,s*.231);
     block(m,10.152,s*.887,.77,.051,.354,.072,0xfff3c3,7,0,s*.231);
     if(near){
       block(m,10.151,s*1.045,.675,.044,.048,.238,ivory,7,0,-s*.121);
       block(m,10.147,s*.844,.684,.067,.081,.072,ivory,7);
       block(m,10.063,s*.999,2.747,.046,.182,.048,amber,7);
       rod(m,10.135,s*.618,.769,10.149,s*.01,.879,.034,trim)
     }
   }
 }
 function tail(m,inner,state,near){
   block(m,-7.632,0,1.47,.209,2.358,2.365,red);
   block(m,-7.758,0,1.85,.063,2.152,1.39,ink);
   block(m,-7.792,0,1.732,.019,1.981,.918,0x334b58);
   board(m,inner,-7.802,0,2.364,1.429,.236,PI);
   block(m,-7.788,0,.504,.149,2.258,.202,deep);
   block(m,-7.867,0,.63,.025,.487,.141,0x58ac71);
   for(const s of sides){
     block(m,-7.773,s*1.05,1.044,.121,.171,.782,ink);
     block(m,-7.851,s*1.05,1.115,.061,.103,.492,
       state.brake?0xff2812:0x9a1e19,state.brake?7:5);
     if(near)block(m,-7.852,s*1.05,.802,.058,.104,.082,amber,7)
   }
   if(!near)return;
   for(let i=0;i<4;i++)block(m,-7.761,0,.807+i*.078,.068,1.38,.033,ink);
   block(m,-7.771,0,2.655,.048,.987,.049,state.brake?0xff2b16:deep,state.brake?7:5)
 }
 function bellows(p,near){
   const f=p.front,b=p.back,d=atan2(sin(f.a-b.a),cos(f.a-b.a));
   const m=trs(joint,p.x,p.y+.056,p.z,1,1,1,-b.a-d*.5,(f.pitch+b.pitch)*.5);
   block(m,0,0,.25,1.197,1.957,.123,steel);
   block(m,0,0,2.615,1.136,2.18,.399,tyre);
   for(const s of sides){
     // Each side shortens or stretches on the inside or outside of a bend.
     const len=1.081-s*2.301*sin(d*.5);
     block(m,0,s*1.077,1.451,len,.118,2.472,ink);
     if(near)for(let i=-3;i<=3;i++){
       const k=len*i/7;
       block(m,k,s*1.173,1.504,len*.067,.087,2.541,steel)
     }
   }
 }
 function distant(m,lead){
   const d=lead?9.73:7.62,u=lead?5.179:-4;
   block(m,u,0,.702,d,2.349,.914,red);
   block(m,u,0,1.764,d,2.363,1.363,0x1c343f);
   block(m,u,0,2.641,d,2.392,.393,red);
   block(m,u,0,2.897,d-.42,2.116,.179,trim);
   block(m,u,0,.201,d-.83,2.152,.225,tyre);
   block(m,lead?10.079:-7.823,0,.806,.095,1.974,.122,lead?ivory:red,7)
 }
 function rider(state,inner,offset=0){
   const n=jackets.length;
   return (((state.serial||0)+offset)%n+n)%n+(inner?2:4)
 }
 function bus(p,state,inner,side,dist,road,t){
   if(!ready())return;
   const near=dist<80,close=dist<180;
   trs(front,p.x,p.y+.056,p.z,1,1,1,-p.front.a,p.front.pitch);
   trs(back,p.x,p.y+.056,p.z,1,1,1,-p.back.a,p.back.pitch);
   bellows(p,near);
   if(!close){distant(front,true);distant(back,false);return}
   coach(front,true,state,side,inner,near);coach(back,false,state,side,inner,near);
   face(front,inner,near);tail(back,inner,state,near);
   for(const u of [7,1.5,-5])runningGear(u>0?front:back,u>0?p.front:p.back,u,state,near,road);
   if(!near)return;
   const i=rider(state,inner);
   if(state.dwell<0||state.dwell>=3.77){
     const point=CDRoads.brt.doorway(p,3.82,side,.264);
     commuter(point.x,point.y+.365,point.z,point.a,rider(state,inner,-1),0,t,false)
   }
   if(state.dwell<1.07){
     const point=CDRoads.brt.doorway(p,-2.34,side,.264);
     commuter(point.x,point.y+.365,point.z,point.a+side*HPI,i,0,t,false)
   }
 }
 function platform(stop,phase,state,t,inner,dist){
   if(!ready())return;
   const {p,gates,side,narrow,queue}=stop.port;
   const door=state.door,near=dist<57;
   for(const gate of gates){
     // On a narrow island the screen is cantilevered at the yellow
     // strip. Wider islands keep their fence on the old parapet axis.
     const r=stop.port.apron?1.569:gate.r;
     const m=trs(spare,gate.x+side*r*cos(gate.a),gate.y+.365,
       gate.z+side*r*sin(gate.a),1,1,1,-gate.a);
     for(const j of sides){
       const u=j*(.453+.897*door);
       block(m,u,-side*.124,.264,.895,.065,.433,steel);
       block(m,u,-side*.124,.917,.889,.076,.065,trim);
       block(m,u,-side*.125,.489,.898,.073,.046,amber);
       if(near)pane(m,u,-side*.123,.715,.865,.036,.419);
       block(m,u-j*.417,-side*.124,.705,.045,.069,.472,ink);
       block(m,j*.967,0,.521,.107,.156,1.071,trim);
       block(m,j*.967,0,1.085,.086,.128,.064,door>.24?0x43ecaa:0xe88b2b,7)
     }
   }
   if(dist>93)return;
   // The disembarking passenger crosses the rear threshold, joins the
   // queue and boards through the front on the following headway.
   const i=rider(state,inner);
   function walk(u,r,a,index,motion){
     const q=CDRoads.brt.doorway(p,u,side,r);
     const top=r<1.5?null:CDRoads.brt.floorAt(q.x,q.z,q.y+1.57);
     commuter(q.x,top??q.y+.365,q.z,q.a+a,index,motion,t,near)
   }
   const step=clamp((phase-1.07)/2.7);
   if(phase<3.77)walk(3.82,mix(queue,.264,step),-side*HPI,
     rider(state,inner,-1),step>0?.92:0);
   if(phase>=1.07){
     const f=clamp((phase-4.06)/6.59),turn=step<1?side*HPI:f<1?0:-side*HPI;
     walk(mix(-2.34,3.82,f),mix(.264,queue,step),turn,i,step<1||f>0&&f<1?.89:0)
   }
   const h=(inner?3:6)+stop.b.id%jackets.length;
   walk(5.72,queue,-side*(1.26+.13*sin(t*.52)),h,0);
   if(!narrow){
     walk(-4.54,queue,-side*1.67,h+1,0);
     walk(7.61,queue-.08,-side*1.46,h+2,0)
   }
 }
 return {bus,platform}
})();
