const red=0xed1426,ice=0xf7ffff,blue=0x1479ff,gold=0xffaf20,pine=0x08583f;
const at=(f,x,y,z,p=0,r=0,a=0)=>BModel.frame(f,x*1000,y*1000,z*1000,p,r,a);
const ball=(f,x,y,z,w,h,d,c,lit=0)=>model(f,x,y,z,w,h,d,c,lit,0,0,0,loose);
const tube=(f,x,y,z,w,h,c,p=0,r=0,lit=0)=>model(f,x,y,z,w,h,w,c,lit,0,p,r,wheel);
let cones;
function cone(f,x,y,z,w,h,c,r=0){
 cones??=new Batch(new T.CylinderGeometry(.017,.5,1,12),64,true);
 model(f,x,y,z,w,h,w,c,0,0,0,r,cones)
}
function festiveHat(f){
 cone(f,.042,.217,0,.563,.49,red,-.23);
 tube(f,0,.023,0,.625,.12,ice);
 ball(f,.102,.435,0,.16,.16,.16,ice)
}
function snowCan(f){
 tube(f,0,.13,0,.105,.25,0x079ac5);
 for(const y of [.02,.238])tube(f,0,y,0,.109,.024,red);
 for(const y of [.005,.219,.254])tube(f,0,y,0,.111,.009,ice);
 tube(f,0,.268,0,.083,.025,0xcad5e1);
 tube(f,0,.29,0,.048,.028,red);
 for(let i=0;i<3;i++)model(f,0,.135,.053,.009,.08,.005,ice,7,0,0,i*PI/3)
}
// The grip follows the wrist. The tip lags during contact and overshoots
// in recovery. Overlapping air chambers keep the folded edge sealed.
function inflatable(f,hammer,bend=0){
 tube(f,0,.013,0,.105,.34,blue);
 ball(f,0,-.148,0,.15,.105,.15,ice);
 const steps=abs(bend)>.03?9:5,len=(hammer?1.13:1.19)/steps;
 let tip=at(f,0,.144,0);
 for(let i=0;i<steps;i++){
   const q=i/steps,w=hammer?.141:.16+.13*q;
   if(hammer){
     // Bow the handle in the swing plane, keeping the head on the wrist axis.
     const arc=j=>.455*cos(PI*j/(steps-1))-.218;
     tip=at(tip,0,0,0,bend*(arc(i)-(i?arc(i-1):0)))
   }else tip=at(tip,0,0,0,-bend*(.14+q*2.1)/steps,bend*.43/steps);
   tube(tip,0,len*.5,0,w,len+.025+(i?abs(bend)*.025:0),i%2?ice:blue);
   tip=at(tip,0,len,0)
 }
 if(!hammer){ball(tip,0,0,0,.281,.241,.28,ice);return}
 // Turn the striking faces into the swing plane. As the flexible neck
 // folds, keep the mallet upright for the downward blow.
 const press=min(1,abs(bend)*.72);
 tip=at(f,0,0,0,-HPI*press-.174*bend,0,HPI*press).copyPosition(tip);
 if(press&&bend>0){
   const axis=V(1,0,0).transformDirection(tip);
   const vertical=V(0,1,0);
   const turn=new T.Quaternion().setFromUnitVectors(axis,axis.clone().lerp(vertical,press).normalize());
   const anchor=V().setFromMatrixPosition(tip);
   tip.premultiply(M().makeRotationFromQuaternion(turn)).setPosition(anchor)
 }
 tube(tip,0,0,0,.48,.81,ice,0,HPI);
 for(const q of [-1,1]){
   ball(tip,q*.407,0,0,.262,.478,.478,ice);
   tube(tip,q*.342,0,0,.494,.047,0x50bfff,0,HPI);
   tube(tip,q*.283,0,0,.49,.014,blue,0,HPI)
 }
}
function heldPose(item,time){
 const strike=item!==2&&time>=0&&time<.51;
 const flex=strike?sin(time*PI/.32)*exp(-max(time-.2,0)*6):0;
 return {p:item===2?.06:.17+1.78*flex,bend:2.02*flex,r:item===2?0:.2-.29*flex,arm:item===2?-1.35:-.84-.89*flex}
}
// Apply to a transient copy. Character codes and saved gear stay intact.
function costume(o,hero,style){
 const id=hero?session===guard&&inside()&&state?.suit:o.festive?.suit;
 if(!(id>=4))return style;
 if(id<=6)return {...style,hat:id,band:false,helmet:false,bag:0,cap:red};
 return {...style,turkey:true,hat:0,bag:0,shirt:null,top:1,coat:0x117258,pants:0x182645,shoe:0x47263a}
}
function turkey(head,body,lod){
 const roast=0xe67821,skin=0xff9c32,bone=0xfff4cc;
 const box=(f,x,y,z,w,h,d,c,r=0)=>model(f,x,y,z,w,h,d,c,0,0,0,r);
 ball(head,0,.059,0,.725,.646,.705,roast);
 ball(head,0,.075,.049,.699,.605,.671,skin);
 for(const q of [-1,1]){
   const leg=at(head,q*.205,.218,-.067,.12,-q*.52);
   ball(leg,0,.09,0,.264,.381,.266,0xb64712);
   ball(leg,0,.114,.019,.249,.365,.253,roast);
   ball(leg,0,.236,0,.14,.203,.157,roast);
   tube(leg,0,.36,0,.069,.149,bone);
   for(const a of [-1,1])ball(leg,a*.033,.435,0,.088,.087,.099,bone);
   const wing=at(head,q*.307,-.052,0,.52,q*.34);
   ball(wing,0,0,0,.192,.299,.368,0xc55014);
   ball(wing,q*.033,-.005,.055,.165,.229,.283,roast);
   ball(head,q*.128,.065,.362,.046,.067,.04,0x452113);
   if(!lod){
     ball(head,q*.121,.078,.381,.012,.012,.01,ice);
     ball(head,q*.173,-.008,.332,.077,.026,.029,0xf0702b)
   }
 }
 for(let i=-2;i<=2;i++)ball(head,i*.022,-.025+.006*i*i,.374,.031,.021,.015,0x8f3614);
 tube(body,0,.431,.01,.616,.128,red);
 for(const q of [-1,1])box(body,q*.097,.42,.323,.18,.129,.075,red,q*.23);
 ball(body,0,.42,.363,.1,.1,.093,gold)
}
function pose(o,hero,head,face){
 const equipped=hero&&holding();
 const info=hero?(wearing()||equipped?{item:equipped?chosen:-1,hat}:null):o.festive;
 if(!info)return;
 if(info.hat){face.cap=0;face.covered=true;festiveHat(at(head,0,.176,0))}
 if(info.item<0)return;
 const item=info.item,{p,bend,r,arm}=heldPose(item,sim-(hero?swing:o.swing));
 return (q,f,art,s,lod)=>{
   if(q!==-1)return;
   const shoulder=at(f,-.354,.358,0,arm,-.19);
   const elbow=at(shoulder,0,-.263,0,-.66);
   const hand=at(elbow,0,-.25,0);
   art.upper(s,shoulder,lod);art.lower(s,elbow,lod);art.palm(s,hand,q,lod);
   const grip=at(hand,0,0,0,p-arm+.66,r);
   if(item===2){
     snowCan(at(grip,0,-.092,0));
     if(!hero&&o.spray&&!o.flight&&blip(o,player)<30){
       const t=o.spray,start=V(0,.206,0).applyMatrix4(grip);
       const f=trs(M(),start.x,start.y,start.z,1,1,1);
       for(let j=0;j<88;j++){
         const k=(sim*2.4+j*.618)%1,r=(.016+.21*k)*(.62+.38*sin(j*5)),a=j*2.4+sim;
         const w=.023+.051*k;
         ball(f,k*(t.x-start.x)+r*cos(a),k*(t.y+1.39-start.y)+r*sin(a)+.36*k*(1-k),k*(t.z-start.z)+r*sin(3*a),w,w,w,j%6?ice:0x84d7ff,7)
       }
     }
   }else inflatable(grip,item===1,bend);
   return true
 }
}
function effects(n){
 if(n.flight){
   const t=sim-n.flight.time,q=t/.36;
   if(q>=1)return;
   const f=trs(M(),n.flight.x,1.52,n.flight.z,1,1,1,atan2(camera.position.x-n.flight.x,camera.position.z-n.flight.z));
   for(let i=0;i<16;i++){
     const a=i*TAU/16,k=.26+q*(i%2?.94:.62);
     model(f,k*sin(a),k*cos(a),sin(i*13)*.21,.077*(1-q),(.22+i%3*.24)*(1-q),.074,i%3?0xff8b15:ice,7,0,0,-a)
   }
 }else if(sim-n.snow<3){
   const f=trs(M(),n.x,n.y,n.z,1,1,1,n.a);
   for(let j=0;j<30;j++){
     const a=j*2.4,r=.26+.078*sin(j*7),w=(.072+.05*cos(j))*clamp(3-sim+n.snow);
     ball(f,sin(a)*r,1.26+.473*cos(j*7),cos(a)*r,w,w*.85,w,ice,7)
   }
 }
}
function drawToy(){
 const cam=camera.matrixWorld;
 let nozzle;
 if(modeCam===0){
   const k=Math.tan(camera.fov*PI/360),u=min(.25,.29*k*camera.aspect);
   const f=at(cam,u,-k*.514,-.52,-.16,.17);
   model(f,.024,-.114,.185,.143,.142,.39,0x17334f,0,0,.53);
   model(f,0,-.031,.079,.16,.145,.107,0x273440,0,0,.38);
   if(chosen===2){
     const can=at(f,0,-.106,0);
     snowCan(can);nozzle=V(0,.291,-.018).applyMatrix4(can);
     model(f,.048,.17,.01,.052,.062,.067,0xefab77);
     model(f,.022,.203,0,.084,.037,.041,0xffbc86);
   }else{
     const {p,r,bend}=heldPose(chosen,sim-swing);
     inflatable(at(f,0,0,0,-p-.28,r-.38),chosen===1,-bend)
   }
   for(let i=0;i<4;i++)model(f,.024,.068-.035*i,.047,.115,.031,.062,0xf6b67f,0,.12)
 }
 if(chosen!==2||sim-jet>.147)return;
 const v=forward(player.a,player.p),start=nozzle||V(player.x,player.y+1.56,player.z).addScaledVector(v,.63).add(V(.44*cos(player.a),0,.44*sin(player.a)));
 const end=target?V(target.x,target.y+1.194,target.z):start.clone().addScaledVector(v,5.6);
 const jetFrame=trs(M(),start.x,start.y,start.z,1,1,1);
 for(let i=0;i<285;i++){
   const t=(sim*2.37+i*.618)%1,a=i*2.39+sim,r=(.017+t*.28)*(.57+.48*cos(i*7));
   const w=(.009+.041*t)*(.89+.54*sin(i*83)),p=start.clone().lerp(end,t).sub(start);
   ball(jetFrame,p.x+r*cos(a),p.y+r*sin(a)+.19*t*(1-t),p.z+r*sin(a*.34),w,w,w,i%6?ice:0x92daff,7)
 }
}
function stamp(){
 const tile=document.createElement('canvas');tile.width=1024;tile.height=156;
 const g=tile.getContext('2d');g.fillStyle='#064638';g.fillRect(0,0,1024,156);
 g.strokeStyle='#ffc76a';g.lineWidth=6;g.strokeRect(5,5,1014,146);
 g.textAlign='center';g.textBaseline='middle';g.fillStyle='#fff4ca';
 g.font='900 90px "Microsoft YaHei",sans-serif';g.fillText('✦   很 棒 的 充 气 棒   ✦',512,79,966);
 const map=new T.CanvasTexture(tile);map.colorSpace=T.NoColorSpace;
 sign=new T.Mesh(new T.PlaneGeometry(3.53,.54),new T.MeshBasicMaterial({map,toneMapped:false}));
 scene.add(sign)
}
// The locked counter stays visible and solid while the market is packed up.
function drawStall(){
 const y=groundAt(X,Z-1.4,.4)+.02;
 const f=trs(M(),X,y,Z,1,1,1,PI);
 if(!sign)stamp();
 sign.visible=true;sign.position.set(X,y+2.525,Z-1.18);sign.rotation.y=PI;
 vendor.y=y;personMesh(vendor);
 const box=(...args)=>model(f,...args);
 box(0,.51,0,4.4,.92,1.44,0x991623);
 box(0,.935,0,4.59,.126,1.63,0xd69d63);
 box(0,.776,.74,4.4,.105,.05,gold);
 box(0,.213,.74,4.4,.146,.05,pine);
 for(const q of [-1,1]){
   for(const v of [-1,1])tube(f,q*2.12,1.72,v*.655,.076,1.94,0x784323);
   for(let i=0;i<13;i++){
     const x=(i-6)*.37;
     box(x,2.76,q*.54,.372,.12,1.25,i%2?0xffedd3:red,0,0,q*.35);
     if(q>0){
       box(x,2.406,1.108,.371,.293,.08,i%2?ice:red);
       ball(f,x,2.27,1.109,.393,.179,.092,i%2?ice:red)
     }
   }
 }

 for(let j=-12;j<=12;j++){
   const x=j*.19;
   ball(f,x,2.133+.059*cos(x*2.9),1.12,.096,.127,.096,[0xffaf19,0xff4020,0x46ffbe,ice][(j+12)%4],7);
   ball(f,x*.91,.492+.132*cos(x*4.7),.79,.081,.081,.081,gold,7)
 }
 for(let i=0;i<6;i++){
   const x=-1.84+i*.213;
   inflatable(at(f,x,1.05,-.108,0,.36-.082*i),false);
 }
 box(-1.34,1.13,0,1.38,.32,.54,pine);
 box(-1.34,1.286,0,1.41,.051,.56,gold);
 for(let i=0;i<3;i++)for(let j=0;j<5;j++)snowCan(at(f,-.45+j*.192,1.007+i*.063,.52-i*.234));
 for(const x of [.69,1.36,2.03])festiveHat(at(f,x,1.045,.45));
 for(const x of [1.21,1.97])inflatable(at(f,x,.76,-.44,0,x>1.5?-.45:.15),true);
 // Three oversized sample bats fan out from a lit display bin.
 for(let j=-1;j<=1;j++){
   const bat=at(f,-3.62+j*.31,.58,0,0,-j*.168);
   bat.scale(V(1.8,j===0?2.17:1.72,1.8));
   inflatable(bat,false)
 }
 tube(f,-3.62,.42,0,1.46,.84,red);
 for(const h of [.11,.81])tube(f,-3.62,h,0,1.5,.09,gold);
 for(let i=0;i<14;i++){
   const a=i*TAU/14;
   ball(f,-3.62+sin(a)*.74,.47,cos(a)*.74,.115,.115,.115,i%2?ice:gold,7)
 }
}
