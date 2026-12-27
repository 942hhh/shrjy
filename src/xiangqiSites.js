// Keep the open side facing the footpath. Red sits at local +Z.
// A visitor stops beside the board without occupying a seat or blocking a door.
const XiangqiSites=[
 {id:'d4',name:'软件园 D4 西门',en:'D4 West Gate',x:-159.5,y:0,z:175.5,a:-.06},
 {id:'people',name:'人民公园北门',en:"People’s Park North Gate",x:-1630,y:.069,z:-12873,a:Math.PI},
 {id:'guixi',name:'桂溪生态公园',en:'Guixi Eco Park',x:-831,y:0,z:-2608,a:-1.84},
 {id:'jiuyan',name:'九眼桥丝管路',en:'Jiuyan Riverside',x:1076,y:.114,z:-11075,a:1.32},
 {id:'jiaozi',name:'交子公园湖畔',en:'Jiaozi Park Lakeside',x:-444,y:0,z:-4637,a:Math.PI},
 {id:'tea',type:'street',name:'浣溪茶府门外',en:'Huanxi Teahouse',x:-689.94,y:0,z:-728.34,a:-2.398},
 {id:'tianxiang',type:'street',name:'天祥广场',en:'Tianxiang Plaza',x:-680.42,y:0,z:-1434.56,a:-1.602},
 {id:'tianfu5',type:'street',name:'天府五街',en:'Tianfu 5th Street',x:-1479.64,y:0,z:240.62,a:-0.901},
 {id:'century',type:'street',name:'世纪城',en:'Century City',x:-898.82,y:0,z:-1597.64,a:-0.118},
 {id:'tianren',type:'street',name:'天仁路',en:'Tianren Road',x:-443.6,y:0,z:-6786.56,a:-1.666},
 {id:'ximian',type:'street',name:'洗面桥横街',en:'Ximianqiao Lane',x:-2355.38,y:0,z:-11075.94,a:-2.053},
 {id:'hongxing',type:'street',name:'红星路二段',en:'Hongxing Road',x:575.62,y:0,z:-12866.5,a:2.632},
 {id:'yahe',type:'street',name:'雅和北一路',en:'Yahe North 1st Road',x:-167.2,y:0,z:2914.4,a:0.018},
 {id:'wuhou',type:'street',name:'武侯祠南门',en:'Wuhou Shrine South Gate',x:-2482.46,y:0,z:-11445.9,a:2.01},
 {id:'chunxi',type:'street',name:'春熙路中山广场',en:'Chunxi Road',x:135.58,y:0,z:-12624.82,a:-0.56},
 {id:'dongjiao',type:'street',name:'东郊记忆南门',en:'Eastern Suburb South Gate',x:4500.36,y:0,z:-13976.38,a:-0.942},
 {id:'longfor',type:'street',name:'龙湖时代天街',en:'Longfor Paradise Walk',x:-14608.72,y:0,z:-23149.16,a:2.477},
 {id:'tiexiang',type:'street',name:'铁像寺水街',en:'Tiexiang Water Street',x:-2486.08,y:0,z:-1918.86,a:-2.88},
 {id:'jinniu',type:'street',name:'金牛万达',en:'Jinniu Wanda Plaza',x:-66.56,y:0,z:-15949.76,a:1.192},
 {id:'jinhua',type:'street',name:'锦华万达',en:'Jinhua Wanda Plaza',x:1895.84,y:0,z:-8805.08,a:-1.559},
 {id:'centurypeaks',type:'street',name:'世纪峰景',en:'Century Peaks',x:404.1,y:0,z:-1739.24,a:1.347},
 {id:'dayuan',type:'park',name:'大源中央公园',en:'Dayuan Central Park',x:-2524.86,y:0,z:-991.34,a:-0.985},
 {id:'wangjianglou',type:'park',name:'望江楼公园',en:'Wangjianglou Park',x:1730.8,y:0,z:-9875.34,a:-1.614},
 {id:'nanhu',type:'park',name:'南湖公园',en:'South Lake Park',x:-2140.42,y:0,z:4663.44,a:-1.602},
 {id:'tianfu',type:'park',name:'天府公园',en:'Tianfu Park',x:20.54,y:0,z:10989.14,a:-1.91},
 {id:'zhudao',type:'park',name:'竹岛公园',en:'Bamboo Island Park',x:-120.16,y:0,z:497.18,a:-1.561},
 {id:'wetlands',type:'park',name:'兴隆湖湿地公园',en:'Xinglong Wetland Park',x:-65.08,y:0,z:15326.28,a:0.712},
 {id:'meadow',type:'park',name:'南段绿道',en:'Southern Greenway',x:391.84,y:0,z:12438.18,a:-1.885},
 {id:'dufu',type:'park',name:'杜甫草堂',en:'Du Fu Cottage',x:-4558.2,y:0,z:-13219.6,a:-2.593},
 {id:'jiangtan',type:'park',name:'江滩公园',en:'Jiangtan Park',x:473.1,y:0,z:-1644.82,a:-1.656},
 {id:'gxwest',type:'park',name:'桂溪西园咖啡馆',en:'Guixi West Café',x:-1188.08,y:0,z:-2286.94,a:0.732},
 {id:'gxeast',type:'park',name:'桂溪东园驿站',en:'Guixi East Rest Stop',x:-364.34,y:0,z:-2575.24,a:1.062},
 {id:'calla',type:'bank',name:'马蹄莲桥',en:'Calla Lily Bridge',x:154.02,y:0,z:313.18,a:-1.553},
 {id:'jincheng',type:'bank',name:'锦城湖东岸',en:'Jincheng Lake East Bank',x:-1765.08,y:0,z:-2799.38,a:2.749},
 {id:'cclake',type:'bank',name:'世纪城湖畔',en:'Century City Lake',x:-397.2,y:0,z:-2124.2,a:2.749},
 {id:'yuanda',type:'bank',name:'远大江湾',en:'Yuanda Riverbend',x:-735.2,y:0,z:807.44,a:-1.571},
 {id:'rainbow',type:'bank',name:'南河彩虹桥',en:'Nanhe Rainbow Bridge',x:-1782.68,y:0,z:-11840.76,a:0.393},
 {id:'jineast',type:'bank',name:'锦江东岸',en:'Jin River East Bank',x:488.8,y:0,z:-2549.6,a:2.749},
 {id:'greenway',type:'bank',name:'锦江绿道',en:'Jin River Greenway',x:-197.42,y:0,z:-913.34,a:0},
 {id:'huayang',type:'bank',name:'华阳河畔',en:'Huayang Riverside',x:-1809.42,y:0,z:2069.38,a:0.785},
 {id:'newjiu',type:'bank',name:'新九眼桥南岸',en:'New Jiuyan South Bank',x:1430.92,y:0.114,z:-9459.16,a:1.588},
 {id:'anshun',type:'bank',name:'安顺廊桥',en:'Anshun Bridge',x:918.32,y:0.114,z:-11131.16,a:1.178},
 {id:'binjiang',type:'bank',name:'滨江东路',en:'Binjiang East Road',x:1394.54,y:0.114,z:-10905.42,a:-2.749},
 {id:'south',type:'bank',name:'南湾灯塔',en:'South Bay Lighthouse',x:-1.78,y:0,z:18877.32,a:-2.356},
 {id:'uestc',type:'bank',name:'电子科大东湖',en:'UESTC East Lake',x:-13853.9,y:0,z:-22724.56,a:-1.178}
].map(q=>({...q,px:q.x-2.4*Math.cos(q.a),pz:q.z+2.4*Math.sin(q.a),yaw:Math.atan2(Math.cos(q.a),Math.sin(q.a))}));

// A group stays for the whole visit. Seeding by the street opening time
// keeps every viewer, collision query, map pin and room on the same schedule.
XiangqiSites.open=(q,seed)=>{
 if(!q.type)return true;
 let n=seed|0;
 for(let i=0;i<q.id.length;i++)n=Math.imul(n^q.id.charCodeAt(i),16777619);
 n=Math.imul(n^(n>>>16),0x7feb352d);n=Math.imul(n^(n>>>15),0x846ca68b);
 const chance=q.type==='park'?.58:q.type==='bank'?.39:.22;
 return ((n^(n>>>16))>>>0)/4294967296<chance
};
