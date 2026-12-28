// The slip is a joke about this visit. No account history or saved data.
const topics=[['财运','Money'],['事业','Work'],['姻缘','Love'],['出行','Travel']];
function memories(){
 return {dips:0,wet:false,rides:0,pending:null,pass:false,slip:null,recent:[]}
}
function observe(m,g,swimming){
 if(swimming&&!m.wet&&!(g.time<m.lastDip+2)){
   m.dips++;m.lastDip=g.time
 }
 m.wet=swimming;
 if(g.plumAt!=null)m.wine=g.plumAt
}
function reading(m,g,s,i,cash,hour,work){
 const rows=[];
 // Insert the most specific observations first. Keep a short memory so
 // that drawing again with the same wallet can reveal a different joke.
 const line=(id,zh,en)=>rows.push({id,text:[zh,en]});
 const tipsy=g.plumAt!=null&&g.time>=g.plumAt&&g.time-g.plumAt<12;
 if(tipsy)line('tipsy','你面前有两个我，莫慌哈。他不收钱，我才收。','See two of me? Relax. Only one of us takes payment.');
 if(i===0){
   if(cash<=24)line('poor','你这个财运嘛……幸好我先收了卦钱。','Your luck with money? Good thing I charge up front.');
   if(g.emptyBottles)line('empties','财星就在你手头。空瓶瓶拿去退，莫说我算得不准哈。','You’re holding a small fortune. Go return those empty bottles.');
   if(s.crash>1)line('repair','你命里有笔横财。修车厂老板说，那笔是他的。','I see a windfall. Your mechanic says it’s his.');
   if(g.creel?.size)line('angler','财运要靠钓。你倒是开张了，就看锦江里头哪条鱼带了钱包。','You’ve landed a catch. Now find the fish that brought its wallet.');
   if(g.plumVisits||m.wine!=null)line('tab','今晚上你的钱会开花。开在江风酒馆那棵青梅树上。','Tonight your money blossoms on the plum tree at Jiangfeng Tavern.');
   if(cash>=100000)line('rich','你手头这么宽裕，咋个还来问我？凳子让给你，你给我算一盘。','With that much money, you take the stool. Read my fortune for a change.');
   if(m.rides)line('fare','你最划算的投资是摇摇车。坐一趟，来回车票都有了。','A kiddie ride is your best investment. One fare covers the return trip.');
   line('payday','下个月有两笔钱同时到账。一笔工资，一笔是到账提醒里的余额。','Two sums arrive next payday. Your salary, then the balance in the same text.');
   line('ask','你问得正是时候。刚才有六个蓉币从你这儿转运到我这儿。','Excellent timing. Six Rongbi just changed their luck by moving into my pocket.');
   line('rain','今天宜存钱。下回想算财运，把这六个蓉币揣回去，就算存起了。','Next time, keep the six Rongbi in your pocket. You’ll be saving already.');
 }
 if(i===1){
   if(work||g.stamps)line('badge','你都打了卡还跑到九眼桥。天府三街那头，有颗鼠标在替你加班。','Clocked in and already here? Your mouse is working overtime on Tianfu Third Street.');
   if(g.paidLeave>0||g.espresso>0)line('coffee','我看你气色好得很。等咖啡劲过了，再来摸一回脉。','What energy! Come back for a second reading when the coffee wears off.');
   if(s.rides)line('cab','你有当领导的命。这一趟趟跑下来，哪个上车不喊你一声师傅？','A born leader. Every passenger you’ve picked up calls you boss.');
   if(g.aided)line('aid','你帮过人，有贵人运。下回开会，有人帮你把麦关了。','You’ve helped others. Someone will return the favor by muting you in a meeting.');
   if(g.goals||g.baskets)line('ball','你在球场上会得分，下次开会接到锅，记得传球。','You can score on court. Next time blame comes your way in a meeting, pass it on.');
   if(m.rides)line('rock','你坐摇摇车那个架势跟上班一模一样。忙了半天，还在原地。','You ride like you work. All that motion and still in the same place.');
   if(g.fitness)line('gym','练过的就是不一样。老板给你画的饼，你都能拿来当杠铃片了。','All that training paid off. You can bench-press your boss’s promises now.');
   line('week','你命里头有道坎，周一迈上去，周五才下得来。','There’s a bump in your path. You hit it on Monday and get over it on Friday.');
   line('urgent','你最近会收到三个字，影响你一整晚。改一哈。','A tiny message will change your whole evening. “One small edit.”');
   line('desk','你适合在软件园坐北朝南。背后是墙，老板看不到屏幕。','Choose a south-facing desk at the software park. Wall behind you, screen out of sight.');
 }
 if(i===2){
   if(s.greet)line('friend','你都把人家喊起一路走了，还来问我有没得缘分？问旁边那个嘛。','You’ve already invited someone along. Ask them about your chances!');
   if(m.rides)line('seat','姻缘还差一步。你倒是有车了，问题是摇摇车只有一个座。','So close. You’ve got a ride, but that toy only seats one.');
   if(s.crash)line('contact','你的联系方式给出去没有？我说保险公司以外。','Have you given anyone your number yet? Besides the insurance company.');
   if(g.creel?.size)line('hook','别人等心上人回消息，你等浮漂动。哪个先动嘛？','They wait for a text. You wait for a bite. Which came first?');
   if(g.plumVisits||m.wine!=null)line('plum','有个青梅等过你。你倒好，把人家一口喝了。','A sweet plum was waiting for you. You drank it.');
   if(g.baskets)line('basket','你投篮都敢出手，约人吃火锅咋个还要我帮你起头呢？','You can take a shot on court. Why am I the one asking your date to hotpot?');
   line('table','命里有个等你的人。前头串串摊，喊你好几遍了，四十二号。','Someone’s waiting for you. The skewer stand has called your number three times.');
   line('love','你命头里有桃花。沿河走到头，路牌上写的龙泉驿。','I see peach blossoms in your future. Follow the signs to Longquanyi.');
   line('share','下一顿火锅点鸳鸯锅。有没得对象另说，两种锅底先成双。','Order a split hotpot next time. At least the broths will be a pair.');
 }
 if(i===3){
   if(s.crash)line('brake',s.crash===1?'五行一样不缺，单单缺个刹车。':'撞了'+s.crash+'回，五行倒是齐全。单单缺个刹车。',s.crash===1?'All five elements are there. Only the brakes are missing.':s.crash+' crashes on the books. All five elements are present. Only the brakes are missing.');
   if(m.dips)line('water','下水'+m.dips+'回了。你这个八字水旺得很，过河还是走桥嘛。',m.dips+' dips so far. Your water element is strong. Try the bridge next time.');
   if(m.rides)line('panda','摇摇车坐了'+m.rides+'趟，还没出九眼桥？恭喜，方向对了，车选错了。','Still in Jiuyan after '+m.rides+' kiddie ride'+(m.rides===1?'':'s')+'? Right direction, wrong vehicle.');
   if(s.races)line('race','你这个跑比赛的命，最怕的是最后一圈。朋友说，帮我绕个路嘛。','As a racer, fear the last lap. That’s when a friend asks for a detour.');
   if(s.drift>15)line('curve','你的路本来挺直。看你漂移那个样子，是自己把它走弯了。','Your road was straight until you decided to drift down it.');
   if(s.meters>2000)line('miles','你开了'+Math.floor(s.meters/1000)+'公里才来问路？到我这儿算是找到地方停车了。','You drove '+Math.floor(s.meters/1000)+' km before asking? At least you found parking.');
   if(g.hotelWake)line('sleep','睡到自然醒是好事。你避开了早高峰，赶上了晚高峰。','Sleeping in paid off. You skipped the morning rush and caught the evening one.');
   line('bridge','朋友说在九眼桥桥头等你。先问哪个头，再问哪座桥。','Meeting at the end of Jiuyan Bridge? Ask which end. Then ask which bridge.');
   line('bank','我给你指条明路。安顺廊桥亮起灯的那条，够明了噻。','I see a bright path. Anshun Bridge with all the lights on.');
   line('north','宜往南走。等你走到江边，把地图翻正再看一眼哈。','Head south. Once you reach the water, turn your map the right way up.');
 }
 if(hour<5)line('dawn','都这个点了，把明天的事交给明天。哎呀，已经明天了。','Leave it till tomorrow. Hold on, it’s already tomorrow.');
 const slip=rows.find(v=>!m.recent.includes(v.id))||rows.find(v=>v.id!==m.recent[0]);
 return {...slip,topic:i}
}
