// A separate upstream reach, available on foot in solo play. Keep the
// approach square to the middle span. The first gate is beyond the deck.
function jiuyanRegatta(){
 const x=1276.5,z=-10908,y=.08,a=.95;
 const river=[
   [0,1328.042,-10913.202],[28,1311.343,-10935.677],[55,1295.24,-10957.35],
   [82,1279.137,-10979.023],[108.7,1264.5,-11001.4],[144.7,1243.85,-11030.85],
   [181,1217,-11055.3],[211.7,1191.3,-11072.1],[242.3,1165.9,-11089.1],
   [296,1117,-11111.4],[348.4,1067.5,-11128.7],[400.9,1018,-11146.3]
 ].map(p=>[...p,62]);
 const gates=[[0,0],[97,0,9],[166,-3,8],[242,3,8],[330,0,8]];
 const [q]=regattaTracks({river,surface:-1.141,stops:[[x,z,x,z],[1087,-11081,1085.5,-11077.2]],
   courses:[['九眼桥','九眼桥 → 丝管路',0,330,gates,[[30,80,-8,8]]]]});
 q.zones[0][1]=y;q.exit[1]=.08;
 return {...q,id:'river1989',pin:1989,practice:true,booth:a,
   get name(){return window.parkLanguage.en?'Jiuyan · Speedboat practice':'九眼桥 · 快艇练习赛'},
   get caption(){return window.parkLanguage.en?'Jiuyan Bridge → Siguan Road':'九眼桥 → 丝管路'}}
}
