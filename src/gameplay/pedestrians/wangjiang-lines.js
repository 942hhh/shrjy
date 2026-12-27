// The words belong to the person on screen. No greeting or punchline
// assumes the observer has spoken, entered a course, or done anything.
const WangjiangTalk=(()=>{
 const lines={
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
     ['老师说划重点，我笔没水了。','Halfway through the key points my pen ran dry.'],
     ['喷泉都歇了，还在讲最后一点。','The fountain clocked off. Still on that last slide.'],
     ['跟着人流来上课，跟错了专业。','I followed the crowd to class. Wrong major.']
   ],
   stadium:[
     ['创高跑了两公里，定位还在起点。','Two kilometres in. My GPS is at the start.'],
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
     ['宿舍四个闹钟，叫醒了隔壁。','Four alarms. Only the next room woke up.'],
     ['昨晚说好早睡，聊到早上。','We talked all night about sleeping earlier.'],
     ['小白龙走了，早八也走了。','There goes the shuttle. And my eight o’clock.']
   ],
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
