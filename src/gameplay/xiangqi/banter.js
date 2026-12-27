// The two old hands still comment from beside the bench if someone sits in.
// Voices 2–4 are the fan, the enamel mug and the office worker.
const neighbours=[
 ['罗大爷','Mr Luo'],['邓师傅','Mr Deng'],['周嬢嬢','Auntie Zhou'],
 ['蒋哥','Jiang'],['小唐','Tang']
];
const phrases={
 idle:[
   [2,'观棋不语真君子。','A gentleman watches in silence.',3,'我晓得。我从背后给他打手势。','I know. I signal behind his back.'],
   [4,'罗大爷，这盘下了好久了？','How long have you two been here?',0,'你来的时候，茶叶都还浮到起的。','When you got here the tea leaves still floated.'],
   [0,'你莫催，我在算后头十步。','Give me time. I’m ten moves ahead.',1,'那你先把头一步赊给我嘛。','Could you spare me the first one?'],
   [3,'哪个说的走一步看三步？','Who said to think three moves ahead?',4,'我。先看老板、主管，最后看门禁。','Me. Boss, manager, then the time clock.'],
   [2,'吃了晌午饭没得嘛？','Have you had lunch?',1,'吃了两个卒。莫催，硬是有点干。','Two pawns. A bit dry, mind you.'],
   [4,'我就看五分钟，回去还要开会。','Five minutes. I’ve got a meeting.',3,'上回你也这么说的。散会了你都还在。','Last time you stayed till it was over.'],
   [2,'你俩一天到黑，家头不找哇？','Both here all day. Nobody misses you?',1,'前头来找过，站你旁边那位就是。','She came looking. She’s beside you.'],
   [0,'昨晚梦到我把你将死了。','I had you in checkmate in my dream.',1,'怪不得你今天来得早，想续个瞌睡。','So you’re here early for a nap.'],
   [3,'你莫挤，我都看不到了。','Move over. I can’t see.',2,'你隔这儿看了三年，还是没看懂。','Three years here and you still can’t.']
 ],
 take:[
   [0,'板凳让你，烂摊子也让你。','Here’s the stool. And the mess.',4,'这交接比我们公司清楚多了。','Best handover I’ve ever seen.'],
   [1,'你来你来，茶我端走哈。','Take over. The tea stays with me.',2,'棋是公家的，枸杞是他私人的。','Shared pieces. Private goji berries.'],
   [3,'刚才站起说随便赢，来嘛。','You said it looked easy. Sit down.',2,'板凳矮了半截，眼光都要变。','Funny how a low stool changes the view.']
 ],
 both:[
   [0,'咦，两个都换下来了。','Well, we’re both off the bench.',1,'莫慌，这哈轮到我们指挥了。','Good. Our turn to give bad advice.'],
   [4,'这下公平了，两边都是新来的。','Two newcomers. A fair fight.',2,'哪儿公平？这边多两个军师。','Fair? This side has two more advisers.']
 ],
 restart:[
   [1,'等哈嘛！刚刚该我赢了！','Hang on! I was about to win!',2,'他上回该赢，还是茶钱两块的时候。','Last time he nearly won, tea cost two yuan.'],
   [4,'棋可以重摆，打卡记录喃？','Reset the board. My time card too?',3,'迟到了就迟到了，莫想得美。','Late is late. Dream on.'],
   [2,'重摆可以，茶钱不倒退哈。','New game, same tea bill.',0,'那我这杯兑点开水，又算头泡。','Top mine up. First brew all over again.'],
   [3,'又重来？那五个卒才领了抚恤金。','Again? We just paid out five pensions.',4,'喊回来上班。钱从下个月扣。','Call them back. Dock next month’s pay.'],
   [0,'咋个？刚才那盘不算嗦？','So that game didn’t count?',1,'算，算一场医疗奇迹。车马全活了。','A medical miracle. Even the horses are back.']
 ],
 offer:[
   [2,'要重来哇？先问对面干不干。','A fresh start? Ask across the table.'],
   [3,'两个人点头才算数哈。','Takes two nods to reset.']
 ],
 decline:[
   [1,'棋子莫收！人家还没过到瘾。','Hands off! We’re still playing.'],
   [2,'人家好不容易占点便宜，接到下。','They’ve finally got an edge. Carry on.']
 ],
 check:[
   [0,'将军！茶端稳点！','Check! Hold that tea steady!'],
   [3,'将军了！哪个喊他出去散步的？','Check! Who let the general out?'],
   [2,'老将，门口有人找！','General! Someone’s at the door!'],
   [4,'将军！这个会必须本人参加。','Check! Attendance is mandatory.']
 ],
 rook:[
   [3,'车没得了！按揭还剩好多？','Lost the car. How much on the loan?',4,'车归对面，月供还是自己的。','They get the car. You get the payments.'],
   [1,'好生生一辆车，咋就送了喃？','Why give away a perfectly good car?',2,'省停车费。你晓得这儿一小时好多？','Saves on parking. Seen the rates here?']
 ],
 horse:[
   [2,'马没了，哪个来拉车？','Horse is gone. Who pulls the cart?',4,'看我做啥子，我今天调休。','Why look at me? It’s my day off.'],
   [0,'哎呀，马都遭吃了。','There goes the horse.',3,'它上回被蹩了腿，今天算办完病退。','Blocked leg last time. Medical retirement today.']
 ],
 gun:[
   [0,'炮都丢了，拿啥子翻盘？','Lost the cannon. What’s left?',3,'旁边还有三张嘴。','Three mouths on the sideline.']
 ],
 pawn:[
   [2,'这娃儿过河没有两步哦。','That lad barely crossed the river.',4,'试用期没过，工牌交了嘛。','Failed probation. Hand in your badge.'],
   [3,'刚刚哪个说的弃卒保车？','Who said sacrifice a pawn for the rook?',4,'每回开会坐最中间那个。','The one who sits at the head of the table.']
 ],
 river:[
   [3,'小兵过河就横起走了。','Across the river, even pawns can go sideways.',4,'我过了锦江就到公司了，腰杆都直不起来。','Across the Jin it’s straight back to my desk.'],
   [2,'过了河就没得回头路了哦。','No turning back across that river.',0,'我晓得，结婚那天也听过这句。','Heard that on my wedding day.']
 ],
 capture:[
   [3,'又少一个。','Another one gone.',4,'通知家属没得？','Has anyone told the family?'],
   [2,'吃慢点，莫噎到。','Slow down. Don’t choke.'],
   [1,'这颗我都没捂热和。','I’d barely warmed that piece up.']
 ],
 win:[
   [2,'赢了赢了！板凳给你签个长期的。','You won! Keep the stool.',4,'看清楚，合同上写的无薪。','Read the contract. It’s unpaid.'],
   [0,'遭了，碰到个真会下的。','Oh dear. A real player.',3,'早就喊你莫把板凳随便借出去。','Told you not to lend out that stool.'],
   [1,'赢得漂亮！明天还来不？','Well played! Coming back tomorrow?',2,'他要把今天输的赢回去，约你加个班。','He wants a rematch. That’s overtime.']
 ],
 loss:[
   [2,'输都输了，莫把茶也输冷了。','A loss is a loss. Drink your tea before it’s cold.',0,'要得，这盘茶还救得活。','Good. The tea can still be saved.'],
   [1,'莫难过，哪个第一次坐这儿都输。','Don’t worry. Everyone loses their first game here.',3,'邓师傅第一次，已经持续了七年。','Deng’s first game is in its seventh year.'],
   [4,'你这盘输得有水平。','That was a very professional loss.',2,'咋个夸喃？连旁边指挥的都闭嘴了。','Even the advisers went quiet.']
 ],
 mate:[
   [3,'赢的端茶，输的洗杯子。','Winner gets tea. Loser washes up.',2,'指挥的喃？水壶给我提起走。','Advisers can carry the kettle.'],
   [4,'下完了？我站的那边又输了。','Over? My side lost again.',0,'下盘你站到对面去嘛。','Stand on their side next time.']
 ],
 draw:[
   [2,'和棋。两个回去都可以说没输。','Draw. Both can go home unbeaten.',4,'同一份周报，两份喜讯。','One report. Two success stories.'],
   [0,'扯平了，哪个给茶钱？','Draw. Who pays for the tea?',1,'各付各的，赢了个寂寞。','Split it. So much for glory.']
 ],
 leave:[
   [0,'板凳还热的，接到下。','Stool’s still warm. I’ll take over.'],
   [1,'去忙嘛，烂摊子我来收。','Off you go. I’ll clean this up.']
 ],
 timeout:[[2,'茶都凉透了，让大爷先帮你走。','Tea’s gone cold. Let him play on.']]
};
function speak(b,kind){
 const pool=phrases[kind],lines=b.lines??=Object.create(null);
 const i=lines[kind]??(b.index*3+b.match.rev)%pool.length;
 lines[kind]=(i+1)%pool.length;
 b.talk={words:pool[i],at:time};b.quiet=time+9.5+((b.match.rev+b.index)%5)
}
function react(b){
 const {state:s,seats,event:e}=b.match;
 const {kind,side}=e;
 if(kind==='move'){
   const last=s.last,w=s.result?.winner;
   if(s.result)return speak(b,w===-1?'draw':seats[w]&&!seats[1-w]?'win':seats[1-w]&&!seats[w]?'loss':'mate');
   if(s.check)return speak(b,'check');
   const p=Math.abs(last.captured);
   if(p===5)return speak(b,'rook');
   if(b.talk&&time-b.talk.at<6.3)return;
   if(p)return speak(b,p===4?'horse':p===6?'gun':p===7?'pawn':'capture');
   if(Math.abs(last.piece)===7&&(last.from<45)!==(last.to<45))return speak(b,'river');
   if(!b.talk||time>=b.quiet)speak(b,'idle')
 }else if(kind==='take')speak(b,seats.every(Boolean)?'both':'take');
 else if(kind==='restart')speak(b,side===-1?'idle':'restart');
 else if(kind==='start')speak(b,'idle');
 else if(kind==='leave'&&s.result&&b.talk&&time-b.talk.at<6.3)return;
 else if(phrases[kind])speak(b,kind)
}
function voice(b){
 if(!b.match)return null;
 if(!b.talk||time>=b.quiet)speak(b,'idle');
 const {words,at}=b.talk;
 const i=time-at<3.25||game?.table===b&&words.length===3?0:3;
 if(time-at>6.5&&game?.table!==b||i>=words.length)return null;
 const speaker=words[i];
 return {speaker,text:tr(words[i+1],words[i+2]),name:tr(...neighbours[speaker])}
}
