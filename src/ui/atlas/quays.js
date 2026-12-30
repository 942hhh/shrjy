// Keep walking destinations separate from the old bridge, tavern and
// photo pins. A quiet stage remains discoverable outside its show hours.
const AtlasQuays=(()=>{
 function mount(extra){
   if(Online.arena)return;
   const lang=window.parkLanguage.en?1:0;
   function place(id,site,a,b,names,help,words,kind='other',pitch=-.17){
     const {x,z,y=0}=site,title=names[lang];
     const d=extra(id,kind,title,title,x,z,a,b,help[lang],site.alive||null,y);
     d.aliases=[...names,...words];d.quayWalk=true;d.feet=y+.046;d.yaw=atan2(x-a,b-z);d.pitch=pitch;
     const s=sin(d.yaw),c=cos(d.yaw);
     d.shot=[a-3.2*s+1.4*c,b+3.2*c+1.4*s,y+2.37,x,z,y+1.15,52];
     return d
   }
   const deck=place(1988,{x:967.2391,z:-11116.2788,y:.184,alive:()=>!CDPlaces.frontages.get('a15775')?.lots[0]?.down},
     966.1164,-11116.6734,['廊桥里 · 临江酒桌','Anshun · Riverside table'],
     ['落座看锦江，傍晚有客人来碰杯。青梅酒在江风酒馆吧台。','Sit by the river. Guests arrive at dusk. Plum wine is sold at Jiangfeng Tavern.'],
     ['廊桥里','临江酒桌','临水酒吧','安顺廊桥外摆','河边喝酒','Riverside table','Anshun patio'],'other',-.39);
   deck.shot=[966.4,-11124.4,2.27,966.7,-11115.7,1.62,63];
   place(1990,BuskScore.site,1059.05,-11089.7,['丝管路 · 音乐大篷车','Siguan Road · Street stage'],
     ['上台打鼓、弹吉他或打赏乐队 · 白天排练，18:00 开夜场','Play drums or guitar, or tip the duo · Rehearsals by day, night set from 18:00'],
     ['九眼桥演奏','街头表演','街头卖唱','乐队','架子鼓','打鼓','敲鼓','吉他','打赏','节奏','drums','guitar','busking','music truck']);
   place(1991,{x:1186.3,y:.08,z:-11003.5},1185,-11002.2,['九眼桥 · 算命摊','Jiuyan · Fortune teller'],
     ['选个话题，听师傅摆两句 · 每签 6 蓉币','Pick a topic and get a playful reading · 6 Rongbi'],
     ['算命先生','抽签','求签','算卦','fortune telling'], 'other',-.27);
   place(1992,{x:1098.38,y:.08,z:-11051.8},1099,-11053.2,['江风酒馆 · 摇摇车','Jiangfeng · Coin ride'],
     ['熊猫、龙龙任选 · 每趟 2 蓉币','Panda or dragon · 2 Rongbi per ride'],
     ['投币摇摇车','摇摆车','熊猫摇摇车','龙龙摇摇车','Panda ride','Dragon ride','kiddie ride'], 'other',-.36);
   place(1993,{x:955.044,y:.079,z:-11387.062},958.341,-11383.302,['兰桂坊 · 川剧变脸','Lan Kwai Fong · Face changing'],
     ['18:00–23:00 竖招牌旁看演出','18:00–23:00 · Watch by the vertical sign'],
     ['变脸表演','川剧表演','Sichuan opera'], 'other',-.085);
   place(1994,{x:1130,y:.08,z:-11059.1},1128.57,-11055.8,['丝管路 · 锦江夜话','Siguan Road · River banter'],
     ['19:00–01:00 在江边听两岸接话，往酒吧街走看舞步','19:00–01:00 · Hear calls across the water, then head to the bars for dancing'],
     ['隔江喊话','两岸喊话','隔空喊话','跳舞','nightlife'], 'other',-.075);
   for(const q of QuayDrift.courses){
     const id={jiuyan:1995,wangjiang:1996,park:1997}[q.id];
     const area=q.name[0].split(' ')[0];
     place(id,q,q.x-sin(q.yaw)*1.55,q.z+cos(q.yaw)*1.55,
       ['板凳漂流 · '+q.name[0],'Stool race · '+q.name[1]],
       ['找岸边的方格旗选漂具 · 稳住重心再冲刺','Pick a float by the checkered flag · Balance before sprinting'],
       ['漂流赛','锦江漂流','塑料板凳','带薪摸鱼凳','Rose 门板','洗脚盆','老门板','板凳漂流赛','漂流'+area,area+'漂流','river drift','stool drift'],'other',-.24)
   }
   if(typeof RiverLamp!=='undefined'){
     const l=RiverLamp.site;
     place(l.pin,l,l.x+1.76*sin(l.a),l.z+1.76*cos(l.a),
       ['府南河轶闻 · 雾中旧灯','Funan River · Lost Reel'],
       ['九眼桥边找旧放映机，沿河点亮五段旧影 · 免费','Find the projector on Jiuyan quay. Light up five lost scenes · Free'],
       ['轶闻','府南河','雾中旧灯','九眼桥轶闻','旧放映机','老灯片','Funan','Lost Reel','projector'],'other',-.18)
   }
   const angle=.39;
   if(Online.solo&&!Online.active&&typeof Regatta!=='undefined'&&Regatta.practice){
     const q=Regatta.practice.origin;
     place(Regatta.practice.pin,q,q.x-sin(q.a)*1.55,q.z+cos(q.a)*1.55,
       ['九眼桥 · 快艇绕门赛','Jiuyan · Speedboat slalom'],
       ['单人免费 · 五艇从江天路绕门穿过安顺廊桥 · 无奖金','Solo practice · Slalom with four rivals through Anshun Bridge · Free, no prizes'],
       ['九眼桥快艇','九眼桥快艇赛','快艇练习','快艇绕门赛','安顺廊桥赛艇','Jiuyan speedboat','Speedboat practice'],'other',-.10)
   }
   const bank=place(1998,{x:1101,z:-11071},1101,-11071,
     ['九眼桥 · 锦江寻物','Jiuyan · River finds'],
     ['向江心抛竿，留意鱼以外的收获','Cast out into the river. You may reel in more than fish.'],
     ['九眼桥钓鱼','九眼桥钓点','车钥匙','高跟鞋','九眼桥扎啤杯','扎啤杯','啤酒杯','Jiuyan beer mug','lost and found','fishing'],'fish',-.14);
   bank.yaw=angle;bank.x+=12*sin(angle);bank.z-=12*cos(angle);
   bank.shot=[1094,-11062,6,bank.x,bank.z,.2,56]
 }
 return {mount}
})();
