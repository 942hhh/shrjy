// Shared by the first-person overlay and by both local and remote bodies.
// A model is built around the trigger grip. The stock, fore-end and muzzle
// all follow this one transform, including during a reload or recoil.
const weaponRing=M();
function drawGear(piece,root,inWorld=false,g=guard,lod=0){
 const k=HeldGear.key(g),spec=HeldGear.shape(g),tip=spec.tip,load=HeldGear.loading(g);
 const c=k==='nova'?nova.color:k==='swirl'?0x59f2ec:g.gear.color;
 const ink=0x132031,steel=0x465971,silver=0xb5c0c7,ivory=0xe6ecea,black=0x09111e;
 const wood=0x9f4828,oak=0xe98a41,copper=0xd06833;
 const flash=clamp((g.flash||0)*12),bore=.138;
 const box=(x,y,z,w,h,d,t,lit=false,a=0,p=0,r=0)=>piece(root,x,y,z,w,h,d,t,lit?bright:hard,a,p,r);
 const ring=(x,y,z,r,t,a=0,p=0,spin=0,thickness=.017)=>{
   const n=lod?7:12,step=TAU/n,span=2*r*Math.tan(PI/n)+.003;
   weaponRing.multiplyMatrices(root,trs(localFrame,x,y,z,1,1,1,a,p,spin));
   for(let i=0;i<n;i++){
     const v=step*i;
     piece(weaponRing,r*cos(v),r*sin(v),0,thickness,span,thickness,t,bright,0,0,v)
   }
 };
 // Padded stock and the short aiming channel sit behind the trigger.
 function stock(length,t){
   box(0,.128,.073,.078,.068,.157,steel);
   box(0,.104,length*.64,.096,.11,length*.68,t,false,0,-.128);
   box(0,.084,length,.107,.147,.033,black,false,0,-.114);
   if(!lod)box(0,.115,length*.69,.101,.026,length*.48,steel,false,0,-.128)
 }
 function sight(h,t=steel){
   box(0,h-.048,-.023,.086,.061,.117,t);
   box(0,h-.039,.039,.061,.022,.011,c,true);
   for(const s of [-1,1])box(s*.035,h-.018,-.012,.018,.036,.08,ink)
 }
 if(k!=='swirl'){
   box(0,.006,.002,.078,.191,.091,ink,false,0,-.185);
   box(0,-.086,.02,.087,.027,.103,steel);
   if(!lod){
     box(0,.039,-.073,.035,.023,.101,ink);
     box(0,.063,-.106,.035,.059,.024,ink)
   }
 }
 if(k==='pulse'){
   // Small trapezoid slide and a recessed amber sight.
   const slide=.038*flash;
   box(0,.094,-.074,.096,.068,.271,ink);
   box(0,.149,-.083+slide,.105,.076,.314,ivory);
   box(0,.151,-.238,.086,.069,.067,steel);
   box(0,.15,-.27,.046,.042,.005,black);
   box(0,.141,-.094+slide,.109,.021,.144,c,true);
   box(0,.148,.078+slide,.086,.061,.014,ink);
   box(0,.15,.087+slide,.048,.017,.008,c,true);
   box(0,.196,-.209+slide,.015,.022,.022,c,true);
   for(const s of [-1,1])box(s*.033,.191,.044+slide,.023,.039,.043,steel);
   if(!lod)for(let i=0;i<3;i++)box(0,.149,.047-i*.022+slide,.109,.049,.01,steel,false,0,-.23);
   box(0,-.105-.117*load,.023,.079,.023,.086,c)
 }else if(k==='rapid'){
   // Retractable stock, squared front shroud and straight magazine.
   box(0,.13,-.109,.119,.12,.355,steel);
   box(0,.15,-.12,.124,.052,.322,c);
   box(0,.09,-.216,.127,.074,.148,black);
   box(0,.077,-.109,.09,.067,.106,ink);
   box(0,-.048-.122*load,-.111,.073,.212,.082,black,false,0,.077);
   box(0,-.152-.122*load,-.118,.089,.036,.096,steel);
   box(0,bore,-.331,.071,.069,.154,black);
   box(0,bore,-.398,.094,.093,.12,steel);
   box(0,bore,-.439,.099,.098,.019,c,true);
   box(0,.116,.144,.08,.036,.182,ink);
   box(0,.082,.228,.089,.116,.026,steel);
   box(0,.205,-.052,.076,.038,.091,ink);
   box(0,.207,-.004,.052,.013,.012,c,true);
   if(!lod)for(let j=0;j<4;j++)box(0,.152,-.159-j*.032,.128,.058,.016,ink,false,0,-.23)
 }else if(k==='storm'){
   // Long rifle. Dark receiver, curved magazine and warm furniture.
   stock(.257,wood);
   box(0,.134,-.086,.111,.127,.368,ink);
   box(0,.188,-.112,.087,.048,.344,steel);
   box(0,.145,-.121,.117,.019,.148,c);
   box(0,.118,-.313,.121,.104,.235,wood);
   box(0,.167,-.317,.107,.07,.214,oak);
   box(0,.111,-.402,.127,.127,.04,ink);
   box(0,.02-.135*load,-.137,.081,.151,.105,black,false,0,.057);
   box(0,-.095-.135*load,-.161,.082,.123,.105,ink,false,0,.351);
   box(0,-.156-.135*load,-.189,.094,.027,.115,steel,false,0,.433);
   box(0,bore,-.512,.052,.056,.295,steel);
   box(0,.185,-.469,.041,.035,.183,ink);
   box(0,.173,-.571,.054,.128,.047,ink);
   box(0,.238,-.572,.018,.025,.025,c,true);
   box(0,bore,-.664,.077,.076,.088,ink);
   box(0,bore,-.702,.055,.056,.016,black);
   sight(.258);
   if(!lod)for(let j=0;j<4;j++){
     box(0,.15,-.241-j*.041,.126,.021,.018,ink);
     box(0,.211,-.107-j*.036,.094,.012,.017,black)
   }
 }else if(k==='fan'){
   stock(.233,wood);
   box(0,.114,-.068,.152,.119,.26,steel);
   for(const s of [-1,1]){
     box(.045*s,.155,-.376,.084,.079,.499,ink);
     box(.045*s,.155,-.611,.088,.09,.062,steel);
     box(.045*s,.155,-.642,.059,.059,.004,black);
     box(.045*s,.195,-.414,.024,.009,.332,c)
   }
   const slide=-.276+.085*load;
   box(0,.091,slide,.151,.096,.218,wood);
   if(!lod)for(let j=-2;j<=2;j++)box(0,.091,slide+j*.034,.158,.103,.014,oak);
   for(let j=0;j<3;j++){
     box(-.087,.136,-.129+j*.055,.032,.116,.044,0xc63520);
     box(-.087,.195,-.129+j*.055,.034,.023,.046,0xffc357)
   }
   box(0,.182,-.052,.114,.04,.12,ink);
   box(0,.202,-.588,.017,.022,.028,c,true)
 }else if(k==='bolt'){
   stock(.194,0x205956);
   box(0,.115,-.176,.112,.119,.497,ink);
   box(0,.13,-.219,.12,.036,.457,0x246b62);
   box(0,.076,-.231,.093,.092,.148,steel);
   box(0,.133,-.392,.171,.113,.109,0x237a69);
   for(const s of [-1,1]){
     box(s*.19,.138,-.352,.288,.063,.069,steel,false,-s*.463);
     box(s*.19,.173,-.352,.285,.012,.05,c,true,-s*.463);
     box(s*.345,.138,-.224,.163,.051,.049,ink,false,-s*1.062);
     box(s*.386,.138,-.157,.057,.082,.066,c);
     const back=.018-.305*flash;
     const a=atan2(.157+back,.386);
     box(s*.193,.163,(back-.157)*.5,hypot(.386,.157+back),.011,.011,ivory,false,s*a)
   }
   if(flash<.1){
     box(0,.191+.059*load,-.238,.024,.026,.554,ivory);
     box(0,.191+.059*load,-.536,.064,.042,.064,c,true,.785);
     box(0,.194+.059*load,-.032,.051,.053,.089,c,true)
   }
 }else if(k==='rail'){
   stock(.239,ivory);
   box(0,.126,-.149,.133,.131,.451,ivory);
   box(0,.128,-.165,.142,.069,.394,steel);
   box(0,.135,-.173,.144,.017,.388,c,true);
   box(0,.051,-.227,.11,.057,.178,ink);
   for(const s of [-1,1]){
     box(.059*s,.138,-.488,.052,.069,.393,ink);
     box(.059*s,.174,-.488,.039,.015,.386,c,true);
     box(.073*s,.139,-.678,.065,.088,.159,ivory,false,-.211*s);
     box(.078*s,.186,-.681,.031,.014,.146,c,true,-.211*s)
   }
   box(0,bore,-.546,.019,.023,.401,0xceffff,true);
   box(0,.216,-.049,.079,.071,.21,ink);
   box(0,.217,.059,.065,.051,.009,0x287a95);
   box(0,.222,.066,.041,.018,.007,c,true);
   if(!lod)for(let i=0;i<5;i++)box(0,.197,-.169-i*.033,.094,.012,.018,steel)
 }else if(k==='swirl'){
   // Brace the gravity vortex between the palms, keeping the centre open.
   const x=-.168,y=.139,z=-.216;
   for(const s of [-1,1]){
     box(x+s*.168,.013,0,.074,.157,.081,ink);
     box(x+s*.168,.085,-.072,.078,.092,.227,steel);
     box(x+s*.168,.126,-.144,.06,.052,.157,c,true);
     box(x+s*.192,.177,-.207,.044,.186,.073,ivory,false,0,.22,-s*.29)
   }
   box(x,.052,-.084,.298,.076,.084,ink);
   box(x,.087,-.036,.232,.024,.016,c,true);
   box(x,y,z,.137,.137,.137,0x15405a,false,sim,sim*.43);
   box(x,y,z,.114,.114,.114,0xc2ffff,true,-sim*.84,-sim);
   ring(x,y,z,.131,c,sim,.57,.2);
   ring(x,y,z,.151,0xc2fafa,.17,.93,sim*1.8,.011)
 }else{
   // Common power pack. The machinery beyond it defines each energy source.
   const heavy=k==='shell'||k==='nova',rim=heavy?0x374053:0x2f4560;
   box(0,.129,-.081,heavy?.212:.165,.164,.314,rim);
   box(0,.153,-.117,heavy?.22:.173,.052,.196,c);
   box(0,.122,.079,heavy?.17:.132,.132,.045,ink);
   box(0,.126,.105,.092,.039,.011,c,true);
   box(0,.065,-.199,heavy?.184:.132,.102,.152,ink);
   box(0,.208,-.046,.127,.033,.197,ivory);
   if(k==='glaze'){
     // Six ice fins and a ribbed coolant reservoir.
     box(0,.142,-.272,.142,.148,.301,0x337dad);
     box(0,.14,-.396,.15,.153,.267,c,true);
     for(let j=0;j<6;j++){
       const a=j*TAU/6+sim*.25,dx=cos(a),dy=sin(a);
       box(dx*.101,.14+dy*.101,-.346,.08,.053,.278,ivory,false,0,0,a);
       box(dx*.144,.14+dy*.144,-.414,.054,.03,.21,c,true,0,0,a);
       if(!lod)box(dx*.133,.14+dy*.133,-.476,.056,.058,.091,0x388eb7,false,0,0,a+.79)
     }
     for(let i=0;i<3;i++)box(0,.234,-.045-i*.047,.116,.052,.027,0x4fc7e8)
   }else if(k==='arc'){
     // Insulated copper windings, then two opposing pairs of electrodes.
     box(0,.139,-.282,.111,.12,.302,black);
     for(let j=0;j<4;j++){
       box(0,.145,-.193-j*.051,.19,.195,.026,copper);
       box(0,.145,-.217-j*.051,.163,.178,.013,c,true)
     }
     for(const s of [-1,1]){
       box(s*.137,.144,-.36,.061,.061,.292,ivory,false,-s*.173);
       box(s*.159,.144,-.511,.064,.059,.067,c,true);
       box(0,.143+s*.123,-.359,.048,.063,.263,ink);
       box(0,.143+s*.123,-.483,.053,.07,.066,c,true);
       box(s*.101,.146,-.211,.123,.043,.052,steel)
     }
     if(!lod){
       const a=.44+.18*sin(sim*22);
       for(const s of [-1,1])box(.075*s,.146,-.518,.182,.014,.015,0xf8efff,true,0,0,-a)
     }
   }else if(k==='shell'){
     // Wide open bell, banded tube and detachable drum.
     stock(.21,0x526a59);
     box(0,.151,-.329,.202,.203,.528,0x495644);
     for(let j=0;j<3;j++)box(0,.151,-.253-j*.089,.221,.222,.045,steel);
     box(0,.151,-.552,.258,.261,.123,ink);
     box(0,.151,-.61,.272,.274,.049,c);
     box(0,.151,-.635,.201,.198,.005,black);
     box(0,.166,-.14,.286,.291,.158,0x2f3940);
     for(const s of [-1,1]){
       box(.149*s,.088-.11*load,-.135,.034,.161,.163,steel,false,0,.785);
       box(.168*s,.088-.11*load,-.135,.012,.071,.07,c,false,0,.785)
     }
     sight(.319,ink)
   }else if(k==='rift'){
     // Keep a gap around the dark singularity, including from behind.
     box(0,.114,-.241,.117,.106,.166,0x492776);
     for(const s of [-1,1]){
       box(s*.112,.109,-.248,.087,.093,.252,0x5a3991,false,-s*.287);
       box(s*.141,.163,-.311,.054,.036,.116,c,true,-s*.287)
     }
     box(0,.152,-.451,.161,.164,.162,0x080623,false,sim*.42,sim*.53);
     ring(0,.151,-.452,.146,c,.51*sin(sim),.12,sim,.022);
     ring(0,.151,-.452,.191,0xb96cfc,0,1.16,-.39,.014);
     if(!lod)for(let i=0;i<6;i++){
       const a=sim*1.78+i*TAU/6;
       box(.157*cos(a),.152+.157*sin(a),-.462,.05,.066,.085,0x2e144c,false,0,0,a)
     }
   }else if(k==='orbit'){
     // Two unequal stars moving on one orbit, each with its own trail.
     for(const s of [-1,1]){
       box(.086*s,.094,-.265,.068,.058,.22,0x854322,false,-s*.43);
       box(.153*s,.094,-.41,.071,.064,.157,c,false,-s*.231);
       box(.175*s,.111,-.529,.064,.073,.119,ivory,false,s*.326)
     }
     ring(0,.153,-.428,.161,c,0,.14,-sim,.012);
     for(let j=0;j<2;j++){
       const spin=sim*1.71+j*PI,size=j?.074:.107,tint=j?0xffdf79:0xff861c;
       const n=lod?1:4;
       for(let i=0;i<n;i++){
         const a=spin-i*.33,r=i?.104:.092,d=i?.048-i*.01:size;
         box(r*cos(a),.156+r*sin(a),-.442+.055*sin(a),d,d,d,tint,true,a,0,a)
       }
     }
   }else if(k==='nova'){
     stock(.216,steel);
     box(0,.145,-.225,.247,.237,.219,ink);
     box(0,.145,-.249,.252,.242,.042,c);
     const spin=sim*1.6+g.novaTime*1.9,ready=hasNova(g);
     for(let j=0;j<8;j++){
       const a=spin+j*TAU/8,r=.111+.018*flash,x=r*cos(a),y=.145+r*sin(a);
       box(x,y,-.476,.071,.075,.366,j%2?steel:ivory,false,0,0,a);
       box(x,y,-.397,.078,.081,.047,ready?0x6ffcf4:c,true,0,0,a);
       box(x,y,-.654,.083,.084,.084,ink,false,0,0,a);
       if(!lod)box(x,y,-.696,.049,.047,.008,c,true,0,0,a)
     }
     box(0,.145,-.485,.116,.113,.401,0xffd974,true,0,0,spin);
     box(0,.259,-.064,.166,.072,.153,black);
     for(let j=0;j<5;j++)box(-.06+.03*j,.262,.016,.023,.03,.017,ready||g.trial>j*nova.cap/5?c:steel,true)
   }
 }
 const stars=k==='nova'?nova.crowns:k==='swirl'?0:g.gear.crowns;
 if(!lod&&stars>0){
   for(let j=0;j<stars;j++)box(0,.092,-.009-j*.026,.131,.017,.012,j%2?0xffed99:c,true);
 }
 if(flash&&k!=='swirl'){
   const energy=k==='rift'||k==='rail'||k==='glaze'||k==='arc';
   box(0,bore,-tip-.095*flash,.055,.057,.233*flash,0xffffdb,true);
   for(let i=0;i<3;i++)box(0,bore,-tip-.031,.031,.206*flash,.096,energy?c:0xffb03a,true,0,0,sim*13+i*PI/3)
 }
 if(inWorld)return;
 if(spec.support)drawSupportHand(root,spec.support,k==='swirl');
 glowHand.position.set(k==='swirl'?-.168:0,bore,-.18).applyMatrix4(root);
 glowHand.intensity=.018+flash*.185;
 glowHand.color.setHex(c)
}
