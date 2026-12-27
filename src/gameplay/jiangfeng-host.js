 // The host uses the shop's local counter frame, the same glass dimensions
 // as the player and the same pour clock as the order. No scene update,
 // separate actor or permanent mesh runs away from the counter.
 let apron;
 function pourPlum(p,q){
   const {x,z}=p.o,a=p.a,base=BModel.origin(x*1000,0,z*1000,a);
   const {frame}=BModel,art=People.art,lod=blip(camera.position,p)>15?1:0;
   const outfit=apron??={...BModel.style(WardrobeB.identity({hat:0,hair:4,face:1,top:1,legs:1})),
     coat:0xf6dfc6,trim:0x823721,pants:0x2e2732,shoe:0x231e21,bag:0};
   const t=q?q.age/q.prep:-1;
   const ease=(l,h)=>{const r=clamp((t-l)/(h-l));return r*r*(3-2*r)};
   const fill=ease(.18,.65),lift=ease(0,.22)-ease(.59,.81),pass=ease(.68,1),work=ease(0,.23)-ease(.99,1.44);
   const look=q?.cooking ? .149 : .017*sin(sim*1.82),breathe=.006*sin(sim*2.4);
   const floor=frame(base,0,122,-895+112*work),hip=frame(floor,0,828+1000*breathe);
   const body=frame(hip,0,0,70*work,.064+.19*work),head=frame(body,0,682,10,look,0,q?0:.126*sin(sim*.61));
   art.torso(outfit,body,hip,lod);art.head(outfit,head,sim,{expression:q&&!q.cooking?'talk':'smile',lod});
   const top=art.put(body);
   top(0,94,192,467,592,47,0x16484b);
   top(0,57,223,317,132,27,0x276063);
   for(const s of [-1,1]){
     top(s*162,382,194,63,194,41,0x66371d,1,s*.21);
     top(s*162,329,226,38,38,24,0xe5a55c,1);
     const ankle=V(.165*s,.12,.076*s);
     art.leg(outfit,floor,s,V(.13*s,.714,0),V(.158*s,.419,.094),ankle,frame(floor,165*s,120,s*76),lod)
   }
   const shine=q?0:.116*sin(sim*3.13);
   const angle=-1.97*lift,neck=.239;
   const bx=-.346+.21*lift,by=1.438+.204*lift,bz=-.431+.302*lift;
   for(const s of [-1,1]){
     const reach=ease(.67,.93)-ease(.99,1.38);
     const wrist=s<0?V(bx,by,bz):V(.307+shine-.116*work-.114*reach,1.304+.038*reach,.118*work+.331*reach-.236);
     const shoulder=V(.335*s,1.303+breathe,-.877+.244*work);
     const elbow=V().lerpVectors(shoulder,wrist,.52);
     elbow.x+=s*.128;elbow.y-=.13;
     art.arm(outfit,base,s,shoulder,elbow,wrist,lod)
   }
   const bottle=frame(base,1000*bx,1000*by,1000*bz,0,angle);
   const disk=(f,x,y,z,w,h,c)=>model(f,x,y,z,w,h,w,c,0,0,0,0,wheel);
   disk(bottle,0,0,0,.109,.263,0x185952);
   disk(bottle,0,.081,0,.114,.078,0xffd580);
   disk(bottle,0,.176,0,.057,.13,0x155045);
   disk(bottle,0,neck,0,.075,.031,0xe8ae5e);
   if(!q&&!lod)model(base,.314+shine,1.246,-.217,.31,.039,.186,0xe2be82);
   if(!q?.cooking)return;
   const u=(q.x-x)*cos(a)-(q.z-z)*sin(a),v=(q.x-x)*sin(a)+(q.z-z)*cos(a);
   const handX=u+q.armReach*sin(q.face-a),handZ=v+q.armReach*cos(q.face-a);
   const glass=frame(base,1000*mix(.088,handX,pass),1314+34*pass,1000*mix(-.129,handZ,pass));
   const content=.128*fill;
   disk(glass,0,-.073,0,.138,.028,0x715235);
   disk(glass,0,-.055+content*.5,0,.123,content+.003,0xd4772b);
   disk(glass,0,.091,0,.147,.016,0xffda8f);
   for(const s of [-1,1])model(glass,s*.061,.01,0,.012,.156,.032,0xffd48a,0);
   if(lift>.96){
     const tip=by+neck*cos(angle),level=1.259+content;
     disk(base,bx-neck*sin(angle),(tip+level)*.5,bz,.016,tip-level,0xffb22a)
   }
 }
