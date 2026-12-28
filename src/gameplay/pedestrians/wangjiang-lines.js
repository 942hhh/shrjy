// The words belong to the person on screen. No greeting or punchline
// assumes the observer has spoken, entered a course, or done anything.
const WangjiangTalk=(()=>{
 const lines={
   visitor:[
     ['来望江之前，以为每天都能望江。','I thought Wangjiang meant a river view every day.'],
     ['以前翻墙出去耍，现在刷脸进不来。','Used to hop the wall to get out. Now my face won’t get me back in.'],
   ],
   gate:[
     ['大红门前一站，红底证件照有了。','Free red backdrop for my ID photo!'],
     ['约的北门，室友又去了小北门。','I said North Gate. My roommate went to Little North Gate.'],
     ['照片年年拍，毕业再议。','Annual graduation photo. Still working on the degree.']
   ],
   mingde:[
     ['明德楼前拍了三年，还差个毕业。','Three years of grad photos. Just the degree left.'],
     ['租的学士服到了，学分还在路上。','My gown got here before my credits did.'],
     ['我妈说拍正面，我说楼还是我？','Mum wants a front view. Of me or the building?']
   ],
   lecture:[
     ['海纳百川，导师只收三个。','The sea takes a hundred rivers. My adviser takes three students.'],
     ['这门课我已经有感情了，第三次见面了。','This course and I go way back. Third time together.'],
     ['老师说划重点，我笔没水了。','Halfway through the key points my pen ran dry.'],
     ['喷泉都歇了，还在讲最后一点。','The fountain clocked off. Still on that last slide.'],
     ['跟着人流来上课，跟错了专业。','I followed the crowd to class. Wrong major.']
   ],
   stadium:[
     ['读了四年，最熟的还是九眼桥。','Four years here and I know Jiuyan Bridge best.'],
     ['八百米跑完，灵魂还差一圈。','Finished the 800. My soul is a lap behind.'],
     ['跑了一圈，刚好赶上食堂收摊。','A lap just in time to miss dinner.']
   ],
   avenue:[
     ['银杏黄了，选的课也黄了。','The ginkgos turned gold. My elective fell through.'],
     ['文华大道走完，早八都下课了。','Made it down Wenhua. My eight o’clock class is over.'],
     ['以为培根路有培根，白饿一路。','I took Bacon Road hoping for actual bacon.']
   ],
   clock:[
     ['钟声传了百米，没传进我寝室。','That bell carries for miles. Just not to my bunk.'],
     ['钟有两吨，我的眼皮也有。','Two tonnes of bronze. My eyelids weigh about that.'],
     ['铃还没响，食堂的队都排好了。','The lunch queue beat the bell again.']
   ],
   pond:[
     ['等趟小白龙，腿已经下课了。','Waiting for the White Dragon shuttle. My legs are done.'],
     ['来听荷的，光听见肚子叫。','Came to listen to the lotus. All I hear is my stomach.'],
     ['盯了半天，鱼比我会摸鱼。','Even the fish are better at slacking off.']
   ],
   history:[
     ['校史写了一墙，我的简历才一行。','A wall of history. One line on my CV.'],
     ['镇馆之宝？我大一的起床计划。','A rare relic? My first-year morning routine.'],
     ['毕业照里总算找到我爸了。','Finally spotted Dad in the graduation photos.']
   ],
   museum:[
     ['展柜里缺一本我的全新高数。','My untouched calculus book belongs in a case.'],
     ['论文也快到出土的年纪了。','My thesis is nearly old enough to excavate.'],
     ['说是看展，进门先找盖章的。','I came for the exhibits and went straight for the stamps.']
   ],
   dorm:[
     ['宿舍四个闹钟，只叫醒了隔壁。','Four alarms. Only the next room woke up.'],
     ['昨晚说好早睡，聊到早上。','We talked all night about sleeping earlier.'],
     ['小白龙走了，早八也走了。','There goes the shuttle. And my eight o’clock.']
   ],
   photos:[
     ['她喜欢成熟的？来，露个发际线。','She likes mature guys? Show me that hairline.'],
     ['她说想找个成熟一点的，我把发际线给她看了。','She wanted someone more mature. I showed her my hairline.'],
     ['再往左点。好，前任出画了。','A little left. Good, your ex is out of shot.']
   ],
   runner:[
     ['我在江安谈的恋爱，搬到望江就成异地恋了。','We met at Jiang’an. Moving to Wangjiang made it long-distance.'],
     ['跑了五圈了。食堂那队还是没动。','Five laps. The lunch line hasn’t moved.'],
     ['八百米我跑第二，走马灯跑第一。','I came second in the 800. My life flashed by first.']
   ],
   lawn:[
     ['你们人呢？','Where is everybody?', '四个闹钟，只叫醒了隔壁。','Four alarms. Only the next room woke up.'],
     ['你的论文写到哪一步了？','How far along is your thesis?', '已经开始感谢父母了。','I’ve started thanking my parents.'],
     ['早八帮我答个到！','Cover for me at eight!', '老师喊你上去讲呢。','You’re up next to present.']
   ],
   cat:[
     ['猫都留校了，我还在投简历。','The cat got a job on campus. I’m still sending out CVs.'],
     ['它叫巨难抓，我导师也是。','They call her Hard to Catch. My adviser too.'],
     ['我占的座，它先毕业了。','I saved the seat. She graduated first.']
   ],
   clockDate:[['我喊她在钟下面等我。','I told her to wait under the bell.']],
   clockGone:[['喂？你还没到嘛？！','Hello? You’re not here yet?!']],
   shunt:[['嚯！三厢变两厢了！','Whoa! That sedan’s a hatchback now!']],
   stuck:[['遇得到你哦！','Just my luck, running into you!']],
   evacuation:[['不可抗力','Force majeure!']],
   zhou:[
     ['今年应该能毕业了。','This ought to be the year I graduate.'],
     ['我跟导师之间最大的分歧，是他觉得我能毕业。','My adviser thinks I’ll graduate. We disagree.'],
     ['又送走一届。','Another class gone.'],
     ['导师说快了。','My adviser said “soon.”'],
     ['这个娃儿的辅导员是我师弟。','That freshman’s adviser was a year below me.'],
     ['一百二十周年那个横幅还是我挂的。','I put up the banner for the 120th anniversary.'],
     ['你又来了？我还在。','You’re back? I’m still here.']
   ],
   wet:[['刚来川大的时候，这棵树还没得我高。','That tree was shorter than me when I came to SCU.']],
   late:[['导师还没睡，我哪敢睡。','My adviser’s still awake. How could I sleep?']],
   researchHit:[['……那我的数据喃？','…What about my data?']],
   researchDown:[['等哈，这算不算不可抗力？','Wait. Does this count as force majeure?']],
   backup:[['导师说他有备份。','My adviser says he has a backup.']],
   dragon:[
     ['我等的小白龙，咋还喷火喃！','I called a shuttle! Why is it breathing fire?'],
     ['这趟小白龙，我走路算了！','I’ll skip this dragon and walk!']
   ]
 };
 const keys=['gate','gate','gate','gate','mingde','lecture','clock','history','pond','stadium'];
 const photos=['mingde','pond','stadium','avenue'];
 function line(key,i=floor(sim/29)){
   const rows=lines[key];return rows[i%rows.length]
 }
 function student(n,dragon){
   const id=Number(n.walkHome?.slice(5));
   const key=dragon?'dragon':(id>=40?photos[id-40]:keys[id])||'avenue';
   const lang=Number(window.parkLanguage.en),i=floor(sim/29)+n.id;
   const s=line(key,i)[lang];return s===locals.quote?line(key,i+1)[lang]:s
 }
 return {line,student}
})();
