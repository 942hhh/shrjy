// Site frame in metres, clockwise from east. Each public hall has its
// own angle, floor count, entrance side, usable apron and repair address.
// A courtyard is intentionally not part of a building's collision hull.
const retired=new Set([
 'l-192.-296.1q','l-194.-295.4u','l-192.-295.1k','l-42.-212.52','l87.-621.1l',
 'l-230.-280.1s','l-228.-274.5y','l-443.-194.4a','l-502.-917.5r','l580.-92.4k','l536.-1157.0r',
 'l-305.-467.6l','l-305.-467.3z','l-305.-465.60','l-305.-465.59','l-302.-466.1n','l-302.-467.4g',
 'l-130.-542.70','l-237.-373.0e','l-31.-583.3g','l-260.-294.14','l-259.-294.06','l-259.-295.02',
 'l-259.-296.3w','l-258.-295.5a','l492.-129.2b','l493.-130.1r',
 'l-391.-215.39','l-389.-215.66','l-339.-447.4v','l-339.-448.58','l-70.-164.2p'
]);
const catalogue=[
 [200,'成都大悦城','大悦城','大悦路 · 水庭、玻璃钻石与三面露台',
  -6136,-9436,44.6,364,184,38,'joy',0xf1ede3,0x2d8d7a,0x3a636e,
  ['武侯大悦城','成都大悦城购物中心','大悦路518号','Chengdu Joy City'],
  [[0,-45,300,53,5,0,87],[-121,35,72,86,4,1,0],[121,35,72,86,4,3,0]]],
 [201,'宜家家居 · 成都高新','高新宜家','益州大道北段 · 蓝色展厅与室外钢梯',
  -1336,-6770,2.2,174,245,25,'home',0x1259a4,0xffce23,0x326286,
  ['宜家成都高新商场','宜家高新店','宜家南门店','火车南站宜家','IKEA Chengdu Gaoxin'],
  [[0,13,122,107,3,2,73]]],
 [202,'宜家家居 · 成都成华','成华宜家','将军碑路 · 旗阵、双层车库与楼上餐厅',
  2798,-19866,15.4,178,224,31,'home',0x11539a,0xffcb18,0x2a5f82,
  ['宜家成都成华商场','宜家成华店','北门宜家','IKEA Chengdu Chenghua'],
  [[-9,0,100,182,4,3,22]]],
 [203,'武侯万达广场','武侯万达','聚龙路 · 铜色折框与双馆步行街',
  -7315,-8852,-28.8,196,344,34,'galleria',0x664439,0xc68b57,0x41647b,
  ['成都武侯万达','万达广场武侯店','聚龙路万达','Wuhou Wanda Plaza'],
  [[0,-91,108,125,4,0,55],[0,92,108,125,5,2,0]]],
 [204,'双流万达广场','双流万达','星空路二段 · 飞翼雨棚和浅金鳞片',
  -14159,-6185,0,194,311,32,'wing',0xf5eadb,0xcc9958,0x527383,
  ['成都双流万达','万达广场双流店','星空路万达','Shuangliu Wanda Plaza'],
  [[0,0,112,275,4,1,32]]],
 [205,'蜀都万达广场','蜀都万达','成灌东路 · 白色曲墙与三座高楼',
  -16029,-29340,20.7,352,208,87,'ripple',0xebe9e5,0x977252,0x2c435f,
  ['成都蜀都万达','郫县万达','郫都万达','Shudu Wanda Plaza'],
  [[0,-8,300,80,4,2,47]]],
 [206,'龙泉驿万达广场','龙泉万达','永安路 · 琥珀格窗与红灯笼',
  18584,-2926,-28.6,167,205,32,'lantern',0xc89a5b,0x67392c,0x344950,
  ['成都龙泉驿万达','万达龙泉店','龙泉万达','Longquanyi Wanda Plaza'],
  [[0,1,101,165,4,3,27]]],
 [207,'青白江万达广场','青白江万达','青白江区 · 双塔和波浪形灯带',
  17158,-37002,.2,348,133,105,'river',0xe0d5c7,0xcc7f49,0x426685,
  ['成都青白江万达','万达广场青白江店','青白江万达购物中心','Qingbaijiang Wanda Plaza'],
  [[-72,0,155,80,4,2,19],[80,-22,133,34,4,2,18]]],
 [208,'青羊万达广场','青羊万达','日月大道 · 层层金色门框',
  -9739,-14907,2.5,228,123,40,'amber',0x544839,0xeec177,0x427687,
  ['成都青羊万达','日月大道万达','万达广场青羊店','Qingyang Wanda Plaza'],
  [[28,-4,154,74,5,0,19]]],
 [209,'龙湖西宸天街','西宸天街','花照壁西顺街 · 绿植露台与弧形玻璃',
  -4152,-17313,-32.4,247,145,36,'terrace',0xe9dfcd,0x578048,0x327486,
  ['龙湖成都西宸天街','花照壁西顺街399号','金牛西宸天街','Xichen Paradise Walk'],
  [[16,4,185,82,5,2,27]]],
 [210,'龙湖金楠天街','金楠天街','晋阳路 · 台阶状立面和内街',
  -7573,-11891,-19.8,153,156,34,'canyon',0xe8d6bf,0xa67450,0x456372,
  ['龙湖成都金楠天街','金楠街','晋阳路天街','Jinnan Paradise Walk'],
  [[9,-17,117,61,4,2,28],[42,32,50,27,3,3,12]]],
 [211,'龙湖北城天街','北城天街','五块石路 · 喇叭花广场与折线长廊',
  -950,-18634,32.2,224,470,79,'trumpet',0xd6bf9e,0x8f3735,0x414e5e,
  ['龙湖成都北城天街','五块石路1号','喇叭花广场','Beicheng Paradise Walk'],
  [[12,-106,61,178,4,1,14,-24],[7,103,69,178,4,1,16,23]]],
 [212,'武侯吾悦广场','武侯吾悦','武侯大道顺江段 · 珍珠白曲面和石铺广场',
  -8289,-9466,-29,151,275,37,'pearl',0xe7e4e1,0x866755,0x627688,
  ['成都武侯新城吾悦广场','吾悦广场武侯店','武侯大道顺江段77号','Wuhou Wuyue Plaza'],
  [[0,56,99,72,5,0,37]]],
 [213,'龙泉驿吾悦广场','龙泉吾悦','桃都大道 · 双排长街和餐饮外摆',
  15748,-4100,24.4,410,178,36,'arcade',0xd6c5b3,0xb34c36,0x3e606d,
  ['成都龙泉驿吾悦','吾悦广场龙泉驿店','书房站','桃都大道888号','Longquanyi Wuyue Plaza'],
  [[0,0,287,61,5,0,37],[5,-64,345,25,4,0,16]]],
 [214,'新光天地 · 成都','温江新光天地','光华大道三段 · 金色灯墙与花坛',
  -20576,-15710,32,205,345,43,'lightbox',0xc8af86,0xf1bf58,0x4b4745,
  ['新光天地成都','温江新光天地','光华公园','光华大道三段1599号','Shin Kong Place Chengdu'],
  [[0,-28,109,164,6,2,56]]],
 [215,'成都时代奥特莱斯','时代奥特莱斯','双楠大道 · 露天双街与尖顶钟楼',
  -12483,-6868,-39.4,230,304,38,'outlet',0xd39d7c,0x99533a,0x4d5a5a,
  ['双流时代奥特莱斯','双流奥莱','成都时代奥莱','Times Outlets Chengdu'],
  [[-18,-11,30,200,2,1,24],[36,-11,29,191,2,3,0],[8,121,96,25,2,2,0]]],
 [216,'蛟龙港 · 海滨城购物中心','海滨城','蛟龙大道 · 蓝色高楼之间的拱门和水族长窗',
  -15726,-7008,-6.5,108,172,32,'ocean',0xd1a374,0xae743d,0x3a647f,
  ['海滨城购物中心','双流海滨城','蛟龙港海滨城','Seaside City Chengdu'],
  [[0,-5,64,45,4,0,59]]],
 [217,'鹏瑞利青羊广场','鹏瑞利青羊','光华北三路 · 银色弧幕和开放式前庭',
  -10812,-14292,7.8,161,155,30,'shell',0xd2d0cf,0x7f3638,0x527281,
  ['成都鹏瑞利青羊广场','青羊鹏瑞利','光华北三路55号','Perennial Qingyang Mall'],
  [[4,-19,69,76,4,1,38]]],
 [218,'仁和新城购物中心','仁和新城','府城大道西段 · 玻璃双塔下的层叠门廊',
  -2214,-5207,-1.8,251,171,118,'stepped',0xcdc6ba,0x906339,0x4e636b,
  ['仁和新城高新店','高新仁和','府城大道西段505号','Renhe Spring Mall'],
  [[-14,-20,190,44,5,2,29]]]
];
const locations=[],cells=new Map(),cell=(x,z)=>Math.floor(x/512)*1024+Math.floor(z/512);
function replaced(key,b){
 if(retired.has(key))return true;
 const nearby=b&&cells.get(cell(b.x,b.z));
 return !!nearby&&mallInteriors.overlap(nearby,b)
}
function reserve(x,z,w,d,a=0){
 const [X,Z]=world(x,z),A=a+model.angle,r=hypot(w,d)/2+22;
 const p={x:X,z:Z,c:cos(A),s:sin(A),r,w:w*.5+1.27,d:d*.5+1.27};
 model.envelopes.push(p);
 for(let i=Math.floor((X-r)/512);i<=Math.floor((X+r)/512);i++)
   for(let j=Math.floor((Z-r)/512);j<=Math.floor((Z+r)/512);j++){
     const k=i*1024+j;
     if(!cells.has(k))cells.set(k,[]);
     cells.get(k).push(p)
   }
}
// The entrance of any rotated wing is still at (0, 0) in this frame.
// Positive v points out of the door. +u runs along the frontage.
function edge(h,side=h.side){
 const a=h.a-side*half,c=cos(a),s=sin(a),l=side%2?h.d:h.w,d=(side%2?h.w:h.d)/2;
 const at=(u,v)=>[h.x+c*u-s*(d+v),h.z+s*u+c*(d+v)];
 const point=(u,y,v)=>{const [x,z]=at(u,v);return [x,y,z]};
 const panel=(u,v,w,d,b,t,col,m=0,solid=false)=>box(...at(u,v),w,d,b,t,col,m,a,solid);
 const line=(u,v,w,d,y,col,m=0)=>schools.patch(...at(u,v),w,d,y,col,m,a);
 const face=(u,v,w,y,b,col,m=0)=>schools.trim(...at(u,v),w,y,b,col,m,a);
 return {a,l,at,point,panel,line,face}
}
function* sections(){
 for(const [id,name,short,hint,X,Z,angle,W,D,H,style,wall,accent,tint,aliases,halls,distance] of catalogue){
   place(id>=260?1000+id:id,name,X,Z,W,D,angle*PI/180,H,310,2050);
   const site=model;
   site.retailId=id;
   site.retail=[];site.envelopes=[];site.paved=site.infill=true;
   site.detailReserve=(x,z,r)=>site.envelopes.some(p=>{
     const u=x-p.x,v=z-p.z;
     return abs(u*p.c+v*p.s)<p.w+r&&abs(v*p.c-u*p.s)<p.d+r
   });
   locations.push(site);
   for(let j=0;j<halls.length;j++){
     const [x,z,w,d,n,side,depth,turn=0,span]=halls[j],a=turn*PI/180;
     const key='a'+(id*100+j+1),step=style==='home'?6.08:5.16;
     const h={id,j,x,z,w,d,a,n,side,depth,key,style,wall,accent,tint,step,H:n*step};
     const f=edge(h),portal=min(9.6,f.l*.284);
     if(!j){
       const range=distance||({200:79,201:58,202:30,203:42,204:44,205:56,206:34,207:27,208:23,209:29,
                     210:31,211:21,212:44,213:52,214:63,215:21,216:46,217:35,218:39})[id];
       const [u,v]=f.at(0,min(9.3,depth*.54)),[tx,tz]=f.at(0,0);
       const [cx,cz]=f.at(id===200?8:id===201?-11:-range*.19,id===200?113:range);
       const frame=id===215?[9,-16,13.6,8,6.4,78,64]:
         id===270?[36,-6,7.82,60,7.23,-28,78]:
         id===273?[-18,57,20.92,-2,18.3,26,82]:
         [cx,cz,id===200?31:min(h.H*.86,range*.43),tx,h.H*.43,tz,range<32?72:61];
       mark(81000000+id-1600,name,short,hint,h.H*.73,u,v,frame,.21,0,x,z);
       marks[marks.length-1].aliases=aliases;
       if(id===207)freightBay(f)
     }
     reserve(x,z,w,d,a);
     if(depth){if(id>=260)moreCourt(h,f,span);else court(h,f)}
     segment(key,()=>{
       const parking=id===201?1:id===202?2:0;
       const links=id>=260?retailLinks(h):id===201?[3]:id===200&&j?[side]:[];
       const room=mallInteriors.space(x,z,w,d,{a,levels:n,step,portal,skin:false,parking,
         links,linkLevel:id>=260?2:1,tint,trim:parking?0xd8d9d8:wall,roof:parking?0xb4b6b8:0x8e8479});
       if(parking)homeStore(h,room,parking);
       else if(id>=260)moreElevation(h,room,links);
       else elevation(h,room)
     });
     site.retail.push({x,z,w,d,a,key});yield
   }
   if(id===200){jewelHouse();yield}
   if(id===201){collectionHall();yield}
 }
 localShopping()
}
function drawMap(g,x,z,rx,rz,alpha,tone){
 if(alpha<=0)return;
 for(const site of locations){
   if(abs(site.x-x)>rx+site.rx||abs(site.z-z)>rz+site.rz)continue;
   g.save();g.globalAlpha*=alpha;g.translate(site.x,site.z);g.rotate(site.angle);
   for(const h of site.retail){
     if(plots.get(h.key)?.lots[0]?.down)continue;
     g.save();g.translate(h.x,h.z);g.rotate(h.a);
     g.fillStyle=tone||'#b29c88';g.fillRect(-h.w*.5,-h.d*.5,h.w,h.d);
     if(!tone){g.fillStyle='#85aeb9';g.fillRect(-h.w*.133,-h.d*.114,h.w*.266,h.d*.228)}
     g.restore()
   }
   g.restore()
 }
}
