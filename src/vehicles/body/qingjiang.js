// Cab-over dropside. The ladder frame, tailboard, cab glazing and rack
// sit on one sprung chassis. Only the near driver door owns a hinge.
const qingjiangBodies=[],qingjiangPin=[-.994,0,-2.787];
function qingjiangFront(g,close){
 // The shoulder folds back under the wraparound screen. Lenses and
 // the two horizontal grille bars stand proud of the curved face.
 function row(y,z,w){
   const half=[[.68,.002],[.88,.017],[.96,.046],[.994,.106],[1,.189]];
   return [...half.slice().reverse().map(([u,d])=>[-w*u,y,z+d]),[0,y,z],
                  ...half.map(([u,d])=>[w*u,y,z+d])]
 }
 const bands=[[.376,-2.866,.95],[.418,-2.967,.995],[.631,-2.963,1.005],
   [.675,-2.909,1.002],[.741,-2.949,1.008],[1.163,-2.937,1.005],
   [1.471,-2.916,.996],[1.54,-2.924,.993]];
 let prev;
 for(const args of bands){
   const next=row(...args);
   if(prev)g.link(prev,next,args[0]===.675?carbon:body);
   prev=next
 }
 g.box(0,.763,-2.671,1.47,.708,.486,iron);
 g.box(0,1.151,-2.567,1.617,.591,.476,carbon);
 g.box(0,1.48,-2.925,1.68,.048,.034,ink);
 // Two shallow grooves, a satin insert and small contrasting fasteners.
 g.face([[-.708,1.072,-2.948],[.708,1.072,-2.948],[.639,.709,-2.966],
         [-.639,.709,-2.966]],0x8896a0,alloy);
 for(const y of [.811,.963]){
   const w=y>.9?1.331:1.279;
   g.box(0,y,-2.969,w,.109,.017,black);
   g.box(0,y+.047,-2.983,w+.042,.029,.016,silver,alloy);
   if(close)for(let j=-8;j<=8;j++)g.box(j*.071,y-.009,-2.982,.012,.067,.012,0x46545a)
 }
 for(const s of both){
   // The amber upper lens narrows toward the outer shoulder.
   const lens=(arr,z,col,mat=0)=>g.face(arr.map(([u,y])=>[s*u,y,z+.013*(u-.7)]),col,mat);
   lens([[.654,.683],[.944,.687],[.948,1.312],[.83,1.301],[.712,1.084]],-2.947,carbon);
   lens([[.676,.71],[.923,.712],[.922,1.284],[.84,1.274],[.733,1.068]],-2.954,0xdfe7ea,alloy);
   lens([[.706,.737],[.904,.737],[.904,1.059],[.757,1.049]],-2.962,bright,led);
   lens([[.764,1.113],[.905,1.11],[.905,1.253],[.856,1.246]],-2.961,indic);
   g.box(s*.846,.526,-2.954,.186,.104,.023,iron);
   g.box(s*.846,.53,-2.969,.139,.065,.017,0xffeeca,led);
   g.box(s*.467,.525,-2.977,.304,.111,.028,ink);
   if(close){
     g.disc(s*.829,.848,-2.97,.084,.021,0xb7cfde,2,alloy,14,.06);
     g.box(s*.831,1.01,-2.974,.149,.039,.019,0xffedce,led);
     for(let j=0;j<3;j++)g.box(s*.877,1.139+j*.041,-2.972,.061,.009,.013,0xffde94);
     g.box(s*.68,1.409,-2.931,.284,.019,.027,0x334154);
     g.box(s*.629,.453,-2.969,.047,.018,.016,grey)
   }
 }
 g.box(0,.528,-2.982,.454,.155,.019,0x2369aa);
 if(close)districtTag(g,47,.528,-2.997,-1,0xe2f3ff)
}
function qingjiangSide(g,v,s,close){
 const p=(u,y,z)=>[s*(u+.994),y,z-2.787];
 const box=(a,b,c,...args)=>g.box(...p(a,b,c),...args);
 const field=[p(0,1.502,.026),p(0,1.731,.984),p(0,1.731,1.191),p(0,2.313,1.191),p(0,2.313,.149)];
 v.face(field,0x405367,pane);
 g.rail([...field,field[0]],.046,.047,carbon);
 box(-.023,1.182,.598,.089,.617,1.195,body);
 const skin=[p(.019,1.47,.012),p(.019,1.71,.983),p(.019,1.71,1.187),p(.019,1.47,1.187)];
 g.face(skin,body);
 g.face(skin.map(([x,y,z])=>[x-.071*s,y,z]),carbon);
 box(.023,1.167,1.047,.028,.234,.091,carbon);
 box(.039,1.171,1.049,.029,.195,.031,silver);
 box(-.012,1.982,1.211,.057,.819,.069,body);
 if(close){
   box(.006,1.924,.273,.039,.796,.025,ink);
   box(.029,1.376,.349,.025,.053,.195,indic);
   box(-.089,1.302,.582,.129,.068,.469,carbon);
   box(-.157,1.339,.569,.032,.043,.152,silver);
   g.pipe(p(.032,1.433,.06),p(.032,1.613,.862),.012,.018,0xa5c6d4)
 }
}
function qingjiangCab(g,v,k,level){
 const close=!level,door=new MeshKit(k.L),glass=new MeshKit(k.L);
 serviceCab(g,v,drivingProfiles[47],47,k,level);
 qingjiangFront(g,close);
 qingjiangSide(door,glass,-1,close);
 qingjiangSide(g,v,1,close);
 g.box(0,.914,-2.023,1.924,.127,1.633,iron);
 g.box(0,1.308,-1.237,1.998,.893,.086,body);
 g.box(0,2.291,-1.236,1.986,.186,.087,body);
 const rear=[[-.528,1.727,-1.233],[.528,1.727,-1.233],[.528,2.224,-1.233],[-.528,2.224,-1.233]];
 v.face(rear,0x344b5a,pane);
 g.rail([...rear,rear[0]],.061,.057,carbon);
 for(const s of both){
   const X=s*.992;
   g.box(s*.767,1.984,-1.239,.467,.506,.085,body);
   g.box(X,1.675,-1.392,.094,1.488,.398,body);
   g.box(X,2.372,-1.926,.081,.109,1.467,body);
   g.box(X,1.227,-2.79,.089,.671,.04,carbon);
   g.pipe([X,1.465,-2.783],[X,2.326,-2.639],.066,.064,body);
   // Double brackets join the upper arm and window sill to the mirror.
   const a=s*1.169;
   g.rail([[X,2.368,-2.614],[a,2.329,-2.812],[a,1.676,-2.812],[X,1.54,-2.74]],.036,.032,ink);
   g.box(a,2.057,-2.824,.171,.347,.109,carbon,matte,-s*.185);
   g.box(a,2.059,-2.762,.15,.317,.018,mirror,0,-s*.185);
   g.box(a,1.777,-2.819,.158,.141,.112,carbon);
   g.box(a,1.781,-2.755,.138,.116,.017,mirror,0,-s*.225);
   g.box(s*.87,.651,-2.517,.249,.509,.503,body);
   g.box(s*.991,.585,-2.527,.039,.232,.435,black);
   g.box(s*.937,.467,-2.528,.159,.037,.453,silver);
   const n=close?13:8;
   const arch=Array.from({length:n+1},(_,i)=>[s*.972,.402+.478*sin(i*PI/n),-1.68-.494*cos(i*PI/n)]);
   g.rail(arch,.119,.095,carbon);
   g.rail(arch.map(([x,y,z])=>[x+s*.025,y+.045,z]),.053,.046,body);
   g.box(s*.814,.368,-1.183,.383,.491,.036,ink);
   if(close){
     for(let j=0;j<3;j++)g.box(s*1.046,1.298+j*.068,-1.402,.017,.031,.216,iron);
     g.box(s*.674,2.41,-2.725,.184,.046,.073,ink);
     g.box(s*.674,2.421,-2.765,.138,.035,.025,0xffb54b)
   }
 }
 if(close){
   // Low divider, parking lever and a wheel visible through the cab.
   g.box(0,1.127,-1.836,.428,.354,.729,carbon);
   g.pipe([-.146,1.239,-1.951],[-.116,1.55,-1.996],.034,.031,iron);
   g.disc(-.116,1.539,-1.996,.053,.063,black,1,0,8);
   const point=a=>[-.493+.215*cos(a),1.587+.129*sin(a),-2.319-.167*sin(a)];
   g.rail(Array.from({length:17},(_,j)=>point(j*PI/8)),.031,.031,ink);
   for(const a of [0,PI,PI*1.5])g.pipe(point(a),[-.493,1.587,-2.319],.042,.031,ink);
   for(let j=0;j<4;j++)g.box(0,2.471,-2.399+.27*j,1.63,.022,.047,body)
 }
 return {door:door.batch(24),side:glass.batch(24,true),pin:qingjiangPin}
}
// Three shallow steel dropsides. Their inner faces are below the rear
// window, so the sightline through the cab and rack remains clear.
function qingjiangBed(g,level){
 const close=!level,far=level===2;
 g.box(0,.598,.073,1.017,.265,5.521,iron);
 g.box(0,.937,.914,2.076,.153,4.152,body);
 g.box(0,1.017,.915,1.96,.021,4.075,0x81929f);
 g.box(0,1.211,-1.116,2.022,.387,.049,body);
 g.box(0,1.211,2.948,2.003,.391,.044,body);
 if(!far){
   for(const z of [-1.68,1.68])g.disc(0,.389,z,.093,1.665,carbon,0,0,10);
   g.disc(0,.392,1.68,.164,.417,iron,0,0,10);
   for(let j=0;j<9;j++)g.box((j-4)*.212,1.031,.915,.029,.012,4.061,0x60717e);
   for(let j=0;j<5;j++)g.box((j-2)*.392,1.939,-1.115,.034,1.021,.038,body);
   for(let j=0;j<3;j++)g.box(0,1.086+j*.122,2.974,1.896,.038,.023,body);
   g.box(0,1.415,2.955,1.982,.047,.066,body)
 }
 g.box(0,2.488,-1.116,1.844,.049,.047,body);
 for(const s of both){
   g.rail([[s*1.009,.94,-1.116],[s*1.009,2.187,-1.116],
       [s*.906,2.488,-1.116],[s*.746,2.488,-1.116]],.071,.066,body);
   g.box(s*1.003,1.207,.913,.049,.39,4.039,body);
   g.box(s*.731,.737,2.841,.52,.199,.147,ink);
   g.box(s*.729,.753,2.926,.206,.124,.033,stop);
   g.box(s*.562,.753,2.926,.105,.124,.034,rLamp);
   g.box(s*.899,.753,2.926,.117,.124,.034,indic);
   g.box(s*.782,.427,2.159,.492,.551,.049,black);
   if(far)continue;
   g.box(s*1.012,1.413,.906,.077,.047,4.044,body);
   for(let j=0;j<3;j++)g.box(s*1.032,1.079+j*.117,.914,.017,.033,3.982,body);
   for(let j=0;j<7;j++){
     const z=-1.083+j*.666;
     g.box(s*1.034,1.217,z,.039,.421,.057,body);
     if(j===6)continue;
     g.box(s*1.043,.944,z+.327,.013,.068,.391,0xf2f1e2);
     g.box(s*1.051,.944,z+.422,.005,.071,.181,0xcf3b36);
     if(close){
       g.box(s*1.048,1.027,z+.113,.021,.083,.064,iron);
       g.disc(s*1.038,.865,z+.289,.037,.028,0x91a2ac,0,alloy,9,.022);
       g.box(s*1.041,.899,z+.289,.03,.031,.023,silver);
       g.disc(s*1.049,1.021,z+.113,.019,.096,silver,2,alloy,8)
     }
   }
   g.box(s*.793,.825,1.677,.45,.056,1.092,carbon);
   g.box(s*.721,.539,-.401,.369,.507,.921,s<0?0x718592:carbon);
   g.box(s*.769,.541,.472,.39,.461,.709,s<0?iron:0x6c7e83);
   for(let j=0;j<2;j++){
     const z=-.75+j*1.421;
     g.box(s*.912,.621,z,.044,.476,.053,grey);
     g.box(s*.983,.4+j*.204,-.021,.054,.066,1.997,0xac3436);
     g.box(s*1.013,.4+j*.204,-.021,.011,.049,1.796,0xf4efd6);
     for(let d=0;d<3;d++)g.box(s*1.022,.4+j*.204,-.607+d*.577,.01,.05,.303,0xbb363a);
     if(close){
       g.box(s*.733,.552,-.676+j*.506,.404,.527,.035,iron);
       g.box(s*.966,.579,.315+j*.336,.037,.124,.086,0xa5b9bc);
       g.box(s*.696,.447,2.686+j*.139,.084,.539,.107,iron)
     }
   }
   g.box(s*.935,1.215,2.973,.072,.333,.027,ink);
   g.box(s*.934,1.213,2.989,.046,.274,.012,0xbc3638);
   g.box(s*.694,.377,2.879,.387,.062,.024,0xe6e8e2);
   g.box(s*.836,.923,2.976,.278,.083,.023,0xd42c29);
   if(close){
     g.box(s*.739,1.432,-1.076,.365,.089,.042,0xc93334);
     g.box(s*.719,1.244,2.981,.051,.339,.021,body);
     g.box(s*.576,.941,2.974,.203,.06,.027,0xefefea);
     g.disc(s*.792,.614,2.451,.053,.664,grey,2,0,10,.04);
     g.box(s*.714,.311,2.187,.296,.021,.014,0x485967)
   }
 }
 g.box(0,.379,2.822,1.928,.102,.081,0xad3131);
 g.box(0,.727,2.863,.456,.158,.049,0x2369aa);
 if(!far){
   g.box(0,.383,2.871,.391,.067,.015,0xe6e5db);
   g.box(0,.935,2.981,.562,.056,.022,0xcc3032);
   districtTag(g,47,.727,2.895,1,0xe2f3ff)
 }
}
function qingjiangModel(level){
 const k=trucks[47],g=new MeshKit(k.L),v=new MeshKit(k.L);
 qingjiangBed(g,level);
 let parts=null;
 if(level===2){
   g.box(0,1.127,-2.059,1.976,.754,1.821,body);
   g.box(0,1.909,-2.046,1.938,.822,1.604,0x304356);
   g.box(0,2.358,-2.021,1.983,.194,1.616,body);
   g.box(0,.574,-2.704,1.966,.377,.523,body);
   g.box(0,.929,-2.967,1.331,.248,.029,iron);
   for(const s of both)g.box(s*.829,.956,-2.968,.201,.448,.026,led)
 }else parts=qingjiangCab(g,v,k,level);
 return {...parts,g:g.batch(24),v:v.batch(24,true)}
}
function drawQingjiang(c){
 if(c.dead||c===vehicle&&!viewer&&!director&&(modeCam===1||c.nearLens))return;
 const q=camera.position,d=(q.x-c.x)**2+(q.y-c.y)**2+(q.z-c.z)**2;
 const level=c===vehicle||d<39**2?0:d<112**2?1:2;
 const model=qingjiangBodies[level]??=qingjiangModel(level);
 const hp=StreetDamage.mask(c)?1:c.hullMax?clamp(c.hull/c.hullMax):1;
 heavyMotion(c,model,level,hp)
}
