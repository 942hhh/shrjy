 // Preserve every published road address. The outer pass may only adjust
 // a control on an outer road, or append a new link after the old buckets.
 function outerApproaches(){
   const rows=CDData.outer?.roads;
   if(!rows?.length)return;
   const points=id=>rows[id-80000].pts;
   function set(id,i,x,z,y=0){
     const pts=points(id);
     pts[i<0?i+pts.length:i]=[x,z,y]
   }
   // The east bridge at the underpass runs north. Its companion runs
   // south and both ramp ends have the same direction as their bridge.
   if(points(96390)[0][1]<points(96390).at(-1)[1])points(96390).reverse();
   // The last 11 m lay past the two intersecting carriageways.
   set(81409,1,-13684.2,-36734.4);
   set(81409,2,-13631.1,-36734.6);
   set(81409,3,-13622.2,-36734.6);
   // Local slip roads share the adjoining stop line at grade.
   // The through streets have a short overlap at the old clip. Keep
   // every segment slot; redistribute just the duplicate span.
   set(81149,0,128.8,-26971.3);
   set(81149,1,123.5,-26987.5);
   set(81150,-1,19.5,-26974.6);
   set(81150,-2,23.2,-26981.7);
   set(83643,-1,12843.1,-20270.3);
   set(83643,-2,12912.4,-20244.6);
   set(83649,0,12844.1,-20262.4);
   set(83649,1,12913.2,-20236.2);
   set(83647,0,12843.1,-20270.3);
   set(83647,1,12844.1,-20262.4);
   // The park service spur stops at the existing courtyard drive.
   // The opposite end meets only the protected pedestrian greenway.
   set(94199,-2,8899.9,-24049.9);
   set(94199,-1,8896.4,-24047.9);
   set(87054,0,-13470.9,-13389.1);
   set(91559,0,-8933.7,-26910.1);
   set(82713,-1,-13030.4,-7823.1);
   set(90157,-1,274.8,19865.5);
   set(90158,0,281.3,19853.4);
   set(87001,0,-362.5,18714.2);
   set(91756,0,-407,18650.9);
   set(82362,0,2220.9,18111.6);
   set(80929,0,-9650,9097.4);
   // Two-way roads 82461 and 82462 overlap opposite ends of 14691.
   // Keep its complete alignment and the lateral access at the bend.
   set(82461,-1,-9749.1,-26536.3);
   set(82462,0,-9905.6,-26499.1);
   // Wanshi Road 20279 already covers the first 20.8 m in this
   // direction. Start at its end to keep every original lane address.
   set(86046,0,2642.6,-27384.6);
   set(94456,-1,9807.1,-30667.3);
   set(94366,0,12053,-28850.3);
   // The ramp starts on its own level at the existing terminal return,
   // then climbs beside the Hanrong expressway before the upper split.
   set(93878,0,24641.7,-39078.5);
   set(93878,1,24610,-39073.1,1.65);
   set(93878,2,24577,-39045,5.82);
   set(93878,3,24549,-39009.6,9.9);
   set(93878,4,24535,-38989.5,12.08);
   set(85547,0,-11113.7,16875.5);
   set(94535,-1,15025.2,-35361.9);
   set(94536,0,14979.1,-35397.3);
   set(82658,-1,-11111,16864);
   // Do not provide a through path into the closed central carriageway.
   // Both exposed approaches should reach the ground at the gate.
   for(const id of [85537,82663])for(const p of points(id))p[2]=0;
   set(91911,-1,-10732.17,-6012.96,.375);
   // Bring the open side down on its own alignment. Do not invent a
   // connection to the restricted spur beyond the bridge.
   for(const [j,h] of [0,.84,1.7,2.65,3.34].entries())points(96948)[j][2]=h;
   // Leave room in the two-way apron for the elevated service turnaround.
   set(93649,1,-12284.4,-1317.9,5.79);
   set(93649,2,-12282.5,-1308.2,5.33);
   set(93649,3,-12280.5,-1298.2,5.04);
   set(93652,0,-12262.1,-1302.2,5.1);
   set(93652,1,-12263.4,-1308.5,5.33);
   set(93652,2,-12264.7,-1314.1,5.61);
   set(93652,3,-12265.8,-1319.5,5.91);
   set(93652,4,-12266.3,-1324.9,6.22);
   set(93652,5,-12265.7,-1329.1,6.48)
 }
 function outerJoins(){
   if(!CDData.outer?.roads.length)return;
   function lane(id,width,pts,kind='tertiary',name='',bridge=false,link=true){
     const roads=pts.map(([x,z,y=0])=>[x,z,y]);
     connect({id:98000+id,name,width,kind,pts:roads,oneway:true,lanes:width>=7?2:1,
       link,bridge,tunnel:false,layer:bridge?1:0,outer:true,postSurvey:true},false);
     return roads
   }
   // The old Shudu carriageways are at grade. Drop outside their
   // shoulders before merging, leaving the BRT in the median clear.
   lane(0,5.2,[[21797.9,-5894.5,14.4],[21720,-5966,13.7],[21695,-5989,12.7],
     [21600,-6037,8.15],[21484,-6075,1.2],[21441,-6085],[21306,-6095]],'trunk','蜀都大道',true);
   lane(1,5.2,[[21302,-6058],[21420,-6026],[21473,-6009,2.1],[21548,-5985,6.3],
     [21647,-5930,11.75],[21704,-5905,13.6],[21783,-5875.6,14.4]],'trunk','蜀都大道',true);
   lane(2,4.8,[[21232.9,-6045],[21266,-6042.5],[21302,-6058]],'secondary');
   // East bank of the Pi River. Carry the two approaches down onto
   // the far bank. The game turn is clear of the river and bridge rail.
   lane(3,7.9,[[21336.5,-31784.9,6.72],[21366,-31762.6,5.33],[21391,-31743.1,3.2],
     [21430,-31708.4,.4],[21452.2,-31688.4]],'tertiary','',true,false);
   lane(4,7.9,[[21462.6,-31700.1],[21440,-31719,.45],[21401,-31753,3.2],
     [21367,-31779,5.45],[21339.9,-31801.4,6.715]],'tertiary','',true,false);
   lane(5,6,[[21452.2,-31688.4],[21455.2,-31686.7],[21458.8,-31686.3],[21462,-31687.6],
     [21464.4,-31690.4],[21465.1,-31693.8],[21464.5,-31697.1],[21462.6,-31700.1]],'tertiary','回转车道');
   // Keep both airport service roads on the same level at the apron.
   // A 9.4 m centreline radius and a 6.4 m deck leave the rear wheel
   // inside the kerb while the nose takes the outside of the bend.
   lane(6,6.4,[[-12280.5,-1298.2,5.04],[-12279.03,-1294.83,5.048],[-12276.39,-1292.28,5.055],
     [-12272.97,-1290.93,5.063],[-12269.3,-1291,5.07],[-12265.93,-1292.47,5.077],
     [-12263.38,-1295.11,5.085],[-12262.03,-1298.53,5.093],[-12262.1,-1302.2,5.1]],'service','回转车道',true);
   lane(7,4,[[18098.1,-31533.6,.39],[18099,-31536.1,.24],[18098.1,-31538.8,.12],
     [18095.7,-31540.2,.065],[18093.2,-31539.9,.065]],'residential','回转车道');
   lane(8,4.2,[[-10700.5,-5697,.57],[-10714,-5689.6],[-10726,-5681.8],[-10741.2,-5679.8],
     [-10745.7,-5676.8],[-10747.5,-5672.8],[-10747.1,-5667.3]],'service','',false,false);
   // Ordinary surface streets crossing the old southern district cut.
   lane(9,11,[[-9650,14697.6],[-9541,14770],[-9438.4,14838.7]],'primary','',false,false);
   lane(10,11,[[-9430.2,14828.9],[-9532,14760],[-9650,14680.3]],'primary','',false,false);
   lane(11,8,[[-9650,-2316.6],[-9568.6,-2326.6],[-9495,-2335],[-9416.3,-2349.6]],'primary','大件路文星段',false,false);
   lane(12,8,[[-9416.3,-2349.6],[-9498,-2345.5],[-9571.5,-2340.8],[-9650,-2331.7]],'primary','大件路文星段',false,false);
   lane(13,6,[[-9650,-2309.2],[-9637.9,-2311],[-9493.8,-2327.3],[-9410,-2332.6]]);
   lane(14,6,[[-9423.5,-2366.5],[-9568.3,-2353.9],[-9650,-2343.1]]);
   lane(15,6,[[-9650,-843.8],[-9592,-830.7],[-9560,-833]],'tertiary','航枢二路',false,false);
   lane(16,6,[[-9560,-833],[-9596,-841.8],[-9650,-854.3]],'tertiary','航枢二路',false,false);
   lane(17,5.2,[[-9650,3762.1],[-9621,3724.1],[-9595.4,3688.6]],'motorway');
   lane(18,5.2,[[-9650,4744.5],[-9610.6,4750.2]],'trunk');
   lane(19,5.2,[[-9589.8,4737.1],[-9650,4694]],'trunk');
   lane(20,5.2,[[-9650,4752],[-9604.6,4769.3],[-9500,4815.8],[-9400.9,4859]]);
   lane(21,5.2,[[-9381.2,4828.8],[-9494.6,4778.7],[-9583.9,4723.1],[-9650,4693.4]]);
   lane(22,6,[[-9650,-3359.5],[-9596.3,-3364.9]],'secondary');
   lane(23,4.8,[[-9650,-3342.7],[-9596.3,-3364.9]],'secondary');
   lane(24,4.8,[[12414.4,-22676.8],[12304.9,-22725.6]]);
   lane(25,4.8,[[-20955.9,-1808],[-20969.6,-1818.4],[-20975.7,-1836.2]],'secondary');
   // Only the last game turn is artificial. The two surveyed Huanglong
   // carriageways terminate side by side here.
   lane(26,5.8,[[-11774.3,15197],[-11775.6,15200.9],[-11775,15205],[-11772.7,15208.3],
     [-11769,15210.2],[-11765,15210.4],[-11761.6,15208.6],[-11760.1,15205.7]],'secondary','回转车道');
   lane(27,5.2,[[22243.1,-11607.933333333332],[22324.8,-11597.8],[22424.3,-11592.6]],'primary');
   lane(28,5.2,[[-9650,4762.1],[-9604.6,4769.3]]);
   // Complete the paired Science City roadways and their local approaches
   // west of X061. Both terminate before the Chengdu-Zunyi motorway.
   lane(29,8,[[6003.8,18078],[5525,17987],[4940,17871],[4530,17791],[4363,17760.7]],'primary','科学城中路',false,false);
   lane(30,8,[[4360.6,17769.5],[4527.2,17801.6],[4937.7,17881.5],[5523,17998.5],[5963.4,18080.8]],'primary','科学城中路',false,false);
   lane(31,5.2,[[6052.7,18074.6],[5548,17979],[5037,17877],[4804,17832],[4530,17791]]);
   lane(32,5.2,[[4527.2,17801.6],[4772,17863.5],[5069,17919],[5422,17991],[5915.6,18084.1]]);
   lane(33,5.2,[[4363,17760.7],[4350.6,17758.2],[4341.4,17759.2],[4337.7,17762.1],
     [4337.8,17765.8],[4340.5,17769.4],[4344.8,17770.3],[4351.2,17769.2],[4360.6,17769.5]],'primary','回转车道');
   // Two-way landings. Match both the original bridge width and the
   // exact height at which its final deck span ends.
   function landing(id,ref,pts){
     const road=CDData.outer.roads[ref-80000];
     connect({...road,id:98000+id,link:false,oneway:false,outer:true,postSurvey:true,pts},false)
   }
   landing(34,81022,[[-1178.7,18527.8,7.12],[-1212,18510,3.58],[-1246,18491,0]]);
   landing(35,89137,[[-22621.9,-19322.3,0],[-22628.5,-19317.9,0],[-22651.8,-19302.2,2.745]]);
   landing(36,92562,[[-16172.3,-4385.3,0],[-16199.3,-4384.8,1.64],[-16210.5,-4378.8,2.6]]);
   landing(37,87108,[[6035,-42667.4,0],[6044.7,-42669.9,.56]]);
   landing(38,92684,[[-16172.9,7960.2,0],[-16188.8,7948.5,0],[-16212.4,7937,1.39],[-16220.5,7933.1,1.795]]);
   // Restore the paired streets clipped by the older south survey. Use
   // the road's own end for the new side and the original intersection
   // for the city side. Negative signs mark lanes headed out of the city.
   function seam(index,code,width,controls){
     const ref=CDData.outer.roads[abs(code)-80000],p=ref.pts.at(code<0?0:-1);
     const points=[p,...controls];
     lane(index,width,code<0?points.reverse():points,ref.kind,ref.name,false,false)
   }
   seam(39,80272,9.2,[[-9586,5206],[-9386.9,4864.7]]);
   seam(40,-80273,9.2,[[-9400.9,4859]]);
   seam(41,-80336,11.6,[[-9580,-2717.1]]);
   seam(42,80342,11.6,[[-9591.7,-2710.8]]);
   seam(43,-83668,7.9,[[-9618,-2699],[-9591.7,-2710.8]]);
   seam(44,82630,7.9,[[-9615,-2691],[-9587,-2702]]);
   seam(45,-85414,5.2,[[-9591.7,-2710.8]]);
   seam(46,85414,5.2,[[-9613,-2683],[-9587,-2702]]);
   seam(47,-80962,11.6,[[-9443.9,-32.3]]);
   seam(48,80977,8.6,[[-9136.9,812.1]]);
   seam(49,80933,7.9,[[-9492,6976],[-9349,7029],[-9106,7101],[-8835.2,7154]]);
   seam(50,-82653,7.9,[[-9486,6961],[-9343,7014],[-9102,7085],[-8833.2,7140.9]]);
   seam(51,-83095,7.9,[[-9406,6331.9]]);
   seam(52,83096,7.9,[[-9392.8,6340.6]]);
   seam(53,82346,5.2,[[-9619,9139],[-9585.4,9147.1]]);
   seam(54,82348,7.9,[[-9497,10108],[-9408,10107],[-9323.2,10111.9]]);
   seam(55,-83676,8.4,[[-9531,10096],[-9316.2,10095.7]]);
   seam(56,82366,9.2,[[2408.4,17699.5]]);
   seam(57,-83696,7.9,[[-9395.3,-1219]]);
   seam(58,87332,7.9,[[-9398,-1209.3]]);
   seam(59,-93156,9.2,[[-9611.1,11380.6]]);
   seam(60,93157,9.2,[[-9596.2,11382.8]]);
   seam(61,-80920,7.9,[[-9397,1164],[-9313.4,1220.9]]);
   seam(62,82615,7.9,[[-9431,1208],[-9333.4,1269.7]]);
   seam(63,-82616,7.9,[[-9327,2515.3]]);
   seam(64,90485,7.9,[[-9332.4,2524.7]]);
   seam(65,80239,7.9,[[-9600,2922.6]]);
   seam(66,-90486,7.9,[[-9606.7,2918.8]]);
   seam(67,80966,7.9,[[-9563.7,-2077.4]]);
   seam(68,-83678,7.9,[[-9565.2,-2086.8]]);
   seam(69,-80939,7.9,[[-9311.6,-343.7]]);
   seam(70,83671,7.9,[[-9316.1,-333.1]]);
   // The existing flyover on Shengwucheng Middle Road already rises
   // over the through lanes. Join the two ramp noses on their own grade.
   seam(71,-82665,9.2,[[-9343,12398],[-9217,12452],[-9052,12535],[-8676,12737],
     [-8285,12958],[-8170,13021],[-8134,13036],[-8103.7,13045.5,1.08]]);
   seam(72,86424,9.2,[[-9359,12409],[-9225,12464],[-8845,12660],[-8380,12924],
     [-8237,13007],[-8185,13043],[-8162,13067],[-8147.2,13078.7]]);
   // Dongshan Avenue reaches the village cross street on the level
   // before the canal bridge. The local connector rejoins Wachang Road.
   seam(73,82655,8.5,[[8534.1,17655.1]]);
   seam(74,-92845,8.5,[[8512.9,17670]]);
   function street(index,width,name,points,kind='unclassified'){
     const pts=points.map(([x,z,y=0])=>[x,z,y]);
     connect({id:98000+index,width,name,kind,link:false,bridge:false,tunnel:false,
       pts,oneway:false,lanes:2,layer:0,outer:true,postSurvey:true},false);
     return pts
   }
   street(75,6.6,'',[[8512.9,17670],[8534.1,17655.1],[8555,17652],[8607,17632],[8617,17604],
     [8653,17576],[8740,17563],[8830,17533],[8877,17533],[8896,17541],[8969,17652],
     [8983,17662],[9098.8,17661.5]]);
   // Huanbai Avenue climbs north to the old Hezong intersection.
   seam(76,86163,7.2,[[16164,5258],[16233,5157],[16993,4175],[17244,3752],
     [17330,3594],[17375,3460],[17473,2962],[17530,2756],[17623,2455],[17637.5,2388.5]]);
   seam(77,-92912,7.2,[[16156,5253],[16226,5151],[16986,4169],[17236,3747],
     [17322,3590],[17366,3458],[17464,2960],[17521,2753],[17615,2452],[17631.2,2384]]);
   seam(78,-86163,7.2,[[15270,8984],[15229,9056],[15179,9128],[15139,9168],[15042.4,9221.4]]);
   seam(79,92912,7.2,[[15262,8981],[15192,9100],[15126,9168],[15038.4,9214.2]]);
   // The narrow road under the two motorway decks shares a single
   // undivided section. Pass north of the existing courtyard walls.
   street(80,7.2,'环山大道',[[14475.7,9714],[14474,9700],[14484,9686],[14514,9684],
     [14538,9682],[14572,9661],[14608,9652],[14632,9634],[14671,9591],
     [14707,9555],[14727,9526,-.55],[14740.2,9505.1,-.55],[14753,9487],[14770,9485],[14794,9492],
     [14806,9487],[14831,9459],[14860,9424],[14896,9380],[14925,9339],[14980,9255],[15038.4,9214.2],[15042.4,9221.4]],'primary');
   street(81,5.4,'',[[15911.4,-29563.4],[15907,-29553],[15907.5,-29550],
     [15910,-29549],[15925.4,-29555.8]],'service');
   // The airport boulevard stops on each side of the established Xiling
   // landscape. Adapt the two ends as turning bays outside the reserve,
   // leaving the real-world alignment through the mountain disconnected.
   lane(82,6.2,[[-11620,1685.4],[-11608.05,1658.88],[-11607.48,1656.39],
     [-11607.9,1653.87],[-11609.25,1651.7],[-11611.33,1650.22],[-11613.83,1649.64],
     [-11616.35,1650.06],[-11618.52,1651.42],[-11620,1653.5]],'secondary','回转车道',false,false);
   lane(83,6.2,[[-11100,-279.9],[-11111.86,-243.57],[-11112.14,-241.15],
     [-11111.49,-238.81],[-11109.98,-236.9],[-11107.86,-235.71],[-11105.45,-235.42],
     [-11103.1,-236.07],[-11101.19,-237.58],[-11100,-239.7]],'secondary','回转车道',false,false);
   // The west end of Shuanghua Road meets the same Xiling boundary.
   // Other pairs are short service streets between divided carriageways.
   // Fit each curve to both surveyed ends, without changing through lanes.
   function turn(index,from,to,kind='service'){
     const path=CDData.outer.roads[from-80000].pts,head=path.at(-2),a=path.at(-1);
     const b=CDData.outer.roads[to-80000].pts[0],dx=b[0]-a[0],dz=b[1]-a[1];
     const length=hypot(a[0]-head[0],a[1]-head[1]);
     const u=(a[0]-head[0])/length,v=(a[1]-head[1])/length;
     const along=u*dx+v*dz,offset=v*dx-u*dz,radius=offset*.5;
     const pts=[a];
     // Round the short cross street, merging its two ends tangentially.
     for(let i=1;i<8;i++){
       const t=i/8,d=sin(PI*t)*max(3.8,radius)+along*t*t*(3-2*t);
       const w=radius*(1-cos(PI*t));
       pts.push([a[0]+d*u+w*v,a[1]+d*v-w*u])
     }
     pts.push(b);
     lane(index,min(6.2,max(4.6,offset-.2)),pts,kind,'回转车道',false,false)
   }
   turn(84,83680,82652,'tertiary');
   turn(85,87141,85433);
   turn(86,86881,82271);
   turn(87,87101,86432);
   turn(88,89464,86779);
   turn(89,94532,94533);
   turn(90,86918,86917);
   turn(91,86941,86940);
   turn(92,86943,86942);
   turn(93,91465,91466);
   turn(94,91459,91460);
   turn(95,91547,91548);
   turn(96,93160,94883);
   seam(97,-83162,7.1,[[-9474,11872],[-8811,12105],[-8695,12150],
     [-8622,12184],[-8246.5,12377.3]]);
   seam(98,86436,7.1,[[-9475,11881],[-8816,12113],[-8699,12158],
     [-8626,12192],[-8249.8,12383.7]]);
   seam(99,95863,6.4,[[-9483.8,10845]]);
   seam(100,-95864,6.4,[[-9482.9,10840.7]]);
   seam(101,93475,6.2,[[-9108,8083],[-9092.5,8104]]);
   seam(102,-93476,6.2,[[-9109,8075],[-9082.4,8080.5]]);
   seam(103,80958,7.9,[[-9233.2,8639]]);
   seam(104,-80971,7.9,[[-9243.8,8612.9]]);
   seam(105,84906,7.9,[[-9473.1,14946.1]]);
   seam(106,-85219,7.9,[[-9513.9,14929.2]]);
   // Dajian Road follows the western edge of the protected terrain.
   // The local arms meet Airport East 4th Street before the detour.
   seam(107,-96016,6.8,[[-10891,-1932],[-10916,-1939],[-10935.3,-1963.8]]);
   seam(108,96017,6.8,[[-10893,-1950],[-10935.3,-1963.8]]);
   // Restore the short split just before the airport underpass and
   // the three service entrances sharing longer, unbroken strips.
   seam(109,-81824,6.6,[[-9583.9,4723.1]]);
   seam(110,80560,4.2,[[10228.2,-30731]]);
   const petrol=street(111,4.2,'',[[-18799.3,-3736.5],[-18797.1,-3719.7]],'service');
   const forecourt=street(112,4.2,'',[[-18971.1,-3714.6],[-18969.3,-3697.7]],'service');
   const service=lane(113,4.2,[[23125.9,16509.8],[23117.4,16490.7],[23116.7,16473.7]],'service','',false,false);
   // Closed approaches and elevated loading bays stop before the edge.
   // Flags belong to the final longitudinal segment, never the whole road.
   for(const code of [82657,-82658,-82663,85534,-85535,85537,-96948,91915,
      -87201,87331,87263,-87264,95992,-96943,94753,95993,
      -86689,88589,-89884,89885,-92846,92847,-94074,
      84943,-90591,92198,96623,96626,96636,-96637,96639,96835,97128,-97133]){
     const id=abs(code),atStart=code<0;
     const p=CDData.outer.roads[id-80000].pts.at(atStart?0:-1);
     const s=fine.get(cell(p[0],p[1]))?.ways.find(v=>v.r.id===id&&(atStart?v.a:v.b)===p);
     if(s)s.outerStop=atStart?-1:1
   }
   // A lane already terminating on an unbroken city segment needs
   // a directed graph split only. Preserve its surface and traffic slot.
   function tie(p,host){
     const s=fine.get(cell(p[0],p[1]))?.ways.find(s=>s.r.id===host&&dist(s,p[0],p[1])<.51&&abs(height(s,p[0],p[1])-p[2])<.13);
     if(!s)return;
     slipJoins.push([s.a,p,s.r,s.r.oneway],[p,s.b,s.r,s.r.oneway]);
     return s
   }
   tie(CDData.outer.roads[8266].pts[0],12974);
   tie(CDData.outer.roads[8219].pts.at(-1),13049);
   tie(CDData.outer.roads[7353].pts[0],13048);
   tie([-22621.9,-19322.3,0],80190);
   tie(petrol[1],80944);
   tie(forecourt[1],80944);
   tie(service[0],86664);
   tie(CDData.outer.roads[7054].pts[0],13519);
   tie(CDData.outer.roads[11559].pts[0],14709);
   tie(CDData.outer.roads[11913].pts[0],13032);
   const inLane=CDData.outer.roads[1617].pts.at(-1),outLane=CDData.outer.roads[1618].pts[0];
   const shulong=tie(inLane,19159);
   tie(outLane,19159);
   if(shulong)slipJoins.push([inLane,outLane,shulong.r,true]);
   // The joining street reaches Longdu Road 4.2 m east of the survey
   // split already used downstream. Keep both junctions on the same strip.
   const start=CDData.outer.roads[2713].pts.at(-1);
   const end=CDData.outer.roads[7353].pts[0];
   const host=tie(start,13048);
   if(host)slipJoins.push([start,end,host.r,true]);
   tie(CDData.outer.roads[14367].pts.at(-1),20306)
 }
 // Both the guard and contact disc use the same end section. Carry the
 // footing half a metre beyond the last centreline point. This keeps the
 // lane itself open while the front bumper meets the concrete face.
 // The two adjacent gate mouths at the Shuanghuang interchange are
 // only 3.6 m apart. Keep both openings clear of the neighbouring road.
 // Trim only the shared shoulder at the 82663/85535 split. Preserve
 // the complete opposite shoulder of the closed entrance.
 const outerStopShift=s=>s.r.id===85535?-.33:0;
 const outerStopHalf=s=>s.r.id===85534?s.half-.42:s.half+outerStopShift(s);
 function outerStopDraw(g,s,lod){
   const side=s.outerStop,p=side<0?s.a:s.b,w=outerStopHalf(s),d=outerStopShift(s);
   const x=p[0]+side*s.co*.49-s.si*d,z=p[1]+side*s.si*.49+s.co*d,a=atan2(s.si,s.co);
   box(g,x-side*s.co*.19,p[2]-.16,z-side*s.si*.19,.68,.18,w*2,a,0x878785);
   box(g,x,p[2]+.02,z,.34,.58,w*2,a,0xb2afa4);
   box(g,x,p[2]+.60,z,.30,.38,w*2,a,0x2e322f);
   if(lod<2)return;
   for(let u=-w+.16;u<w-.55;u+=1.05){
     const px=x-s.si*u-side*s.co*.17,pz=z+s.co*u-side*s.si*.17;
     const at=(t,h)=>[px-s.si*t,p[2]+h,pz+s.co*t];
     g.quad(at(0,.62),at(.33,.62),at(.55,.96),at(.22,.96),0xf6c34d,0,.55,.34)
   }
 }
 function outerStopHit(s,x,y,z,r,h,step,detail){
   const side=s.outerStop,p=side<0?s.a:s.b;
   if(y+step>=p[2]+.98||y+h<=p[2]-.16)return false;
   const d=outerStopShift(s),u=p[0]+side*s.co*.49-s.si*d,v=p[1]+side*s.si*.49+s.co*d;
   const w=outerStopHalf(s),across=clamp((z-v)*s.co-(x-u)*s.si,-w,w);
   const X=u-s.si*across,Z=v+s.co*across;
   if((x-X)**2+(z-Z)**2>=(r+.17)**2)return false;
   return detail?roadFace(s,x,z,X,Z,-s.si,s.co,-side):true
 }
