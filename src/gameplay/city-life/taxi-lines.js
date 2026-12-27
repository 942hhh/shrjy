// An opening or a situational remark is a bilingual pair. A story holds
// two pairs spoken by the same driver, first the setup and then the punchline.
const taxiLines={
 drivers:[
  {id:'coder',greetings:[
    ['我姓余，以前写程序，改需求改到转行。','Yu here. One last change request and I changed careers.'],
    ['余师傅，原先在软件园敲键盘。现在敲方向盘。','I’m Yu. I traded my keyboard for a steering wheel.'],
    ['我姓余，坐稳哈。导航出错归我老同事管。','Yu here. Blame my old team if the map acts up.']
   ],stories:[
    ['昨天载到以前的产品经理。','My old product manager caught my cab yesterday.','他说先开，目的地后面再补。','He said to start driving. Destination to follow.'],
    ['当年我提离职，老板喊我再带个新人。','When I quit, I had to train my replacement.','我带他考了个驾照。','I took him for driving lessons.'],
    ['以前修一个毛病，要加三天班。','I used to spend three nights fixing a bug.','现在胎扎了，五分钟就能找到钉子。','Now I can find the nail in a tyre in five minutes.'],
    ['软件园那阵，每天开晨会。','Back at the park we had a stand-up every day.','唯一站得住脚的，就是我的黑眼圈。','My eye bags were the only thing that held up.'],
    ['师傅我最怕听到“顺便”两个字。','The two words I dread most? “While you’re…”','上回顺便接个人，接到双流去了。','“While you’re out, pick me up.” At the airport.'],
    ['我做梦都在加班，早上想通了。','I worked overtime in my sleep. So I got clever.','把梦写进了工时表。','I put the dream on my timesheet.'],
    ['你晓得我为啥喜欢跑单不？','Know why I like driving a cab?','每个需求后头，都有个明确的终点。','Every request comes with an actual endpoint.'],
    ['我屋头那个路由器，名字叫年终奖。','My home Wi-Fi is called Annual Bonus.','每个房间都搜得到，就是连不上。','Full bars everywhere. Nobody can get it.'],
    ['我给车里装了个语音助手。','I installed a voice assistant in here.','我说“回家”，它导航到公司了。','I said “Home.” It took me to the office.'],
    ['离职前我给他们留了份交接文档。','I left a handover manual at my old job.','第一页是附近十家能睡午觉的店。','Page one lists ten places to take a nap.']
   ]},
  {id:'chef',greetings:[
    ['蒲师傅，开过馆子。你吃了没得？','Pu here. Used to run a diner. Eaten yet?'],
    ['我姓蒲。车里头有股花椒味，职业病。','I’m Pu. That peppercorn smell is my old job.'],
    ['坐好哈，蒲师傅带路，饿了喊我报菜名。','Chef Pu at the wheel. Hungry? I know the menu.']
   ],stories:[
    ['我那馆子以前有一道招牌菜，叫随便。','My old diner had a dish called Whatever.','两口子一来，起码先点两份。','Couples always ordered two.'],
    ['我妈说冰箱里给我留了点甜的。','Mum said she’d left me a sweet treat.','我翻了半天，一碗甜水面。','It was a bowl of sweet noodles. With chilli.'],
    ['外地朋友说他吃得来微辣。','A visitor swore he could handle mild.','吃完站门口，给他妈打了个平安电话。','He rang his mum afterward to say he was alive.'],
    ['我跟老板学了三年，才学到蛋炒饭的精髓。','It took three years to learn the secret of fried rice.','油要舍得，蛋要自己数。','Plenty of oil. Count your own eggs.'],
    ['我家狗一听见我磨刀就摇尾巴。','The dog wagged its tail when I sharpened my knife.','现在我一打开外卖软件，它就叹气。','Now it sighs when I open the delivery app.'],
    ['有回客人投诉，鱼香肉丝没得鱼。','A guest asked where the fish was in fish-fragrant pork.','我说你等到，我去隔壁借条鱼看着你吃。','I borrowed a goldfish to watch him eat.'],
    ['有家店的老板承诺，难吃不要钱。','A diner offered refunds for bad food.','结账时我才晓得，裁判是他妈。','His mum was the judge.'],
    ['成都人约饭，一般先讨论吃啥。','In Chengdu we always debate what to eat.','讨论完了，排的火锅都叫到号了。','By then our hotpot table is ready.'],
    ['我那锅卤水熬了八年，比我还值钱。','My eight-year broth was worth more than me.','店转了，老板留了汤，没留我。','The new owner kept the broth and let me go.'],
    ['以前有碗面，吃了一口我就想起初恋。','One bite of noodles brought back my first love.','说好了不放葱，又忘了。','I said no spring onions. Forgot again.']
   ]},
  {id:'tiles',greetings:[
    ['我姓胡，名字起得好，牌打得撇。','I’m Hu. A lucky name wasted on a lousy player.'],
    ['喊我老胡嘛，今天牌友放假，我来上班。','Old Hu here. No mahjong game today, so I’m working.'],
    ['胡师傅，座位随便坐，今天不用定缺。','Hu here. Pick a seat. No tiles to discard today.']
   ],stories:[
    ['我家有张麻将桌，用了十五年。','My mahjong table is fifteen years old.','上面四个人，只有我还在还贷款。','Four players. Guess who’s still paying it off.'],
    ['我跟朋友说，打牌图个开心。','I tell my friends I play for fun.','他们三个确实开心得很。','All three of them have a wonderful time.'],
    ['有天朋友喊我去打一圈，我说手气不好。','My friends asked me over. I said I was out of luck.','他说晓得，所以才喊你。','“We know. That’s why we called.”'],
    ['我爸传给我一招，叫见好就收。','Dad taught me to quit while I’m ahead.','学了二十年，还没逮到机会用。','Twenty years now. Still waiting to try it.'],
    ['我家闺女说，她要研究概率。','My daughter wants to study probability.','她拿我打牌的数据，说样本有问题。','She used my scores. Said the sample was biased.'],
    ['我最近学会了看人脸色。','I’ve learned to read faces.','三个人一起笑，我就晓得我打错了。','Three smiles mean I played the wrong tile.'],
    ['楼下茶馆今天给我发了个奖。','The tea house gave me an award today.','说我连续三年支持小微企业。','Three years of supporting small businesses.'],
    ['人家说我打牌有格局。','They say I see the big picture at mahjong.','自己糊不到，也要成全一桌人。','If I can’t win, I help everyone else.'],
    ['老婆说我一坐上牌桌就不认时间。','My wife says I lose all sense of time at the table.','冤枉哦，我听到清洁车就晓得六点了。','I know it’s six when the street sweepers come.'],
    ['连输八盘，我说换个风水宝地。','Eight losses. Time for a change of scenery.','他们把我从东边抬到了西边。','They moved my chair to the other side.']
   ]},
  {id:'dance',greetings:[
    ['我姓周，广场舞领队，今天负责领路。','Zhou here. Dance captain off duty. I’ll lead the way.'],
    ['喊我老周嘛。白天接客，晚上排舞。','Call me Zhou. Fares by day, dance practice by night.'],
    ['周师傅，莫紧张，今天只转弯，不转圈。','Zhou here. We’ll take turns today, no pirouettes.']
   ],stories:[
    ['队头那个嬢嬢说，她跳舞从不数拍子。','Our best dancer never counts the beat.','她说看我就行，跟我反到跳。','She watches me and does the opposite.'],
    ['前天排个一字长蛇阵，跳到一半散了。','Our dance line broke up halfway through practice.','才发现队尾七个是排队买锅盔的。','Seven at the back were queuing for flatbread.'],
    ['我们队招新人，要求特别低。','Our dance team only has one entry requirement.','左右分得清就能当副队长。','Know left from right? You’re vice captain.'],
    ['我教我爸跳舞，喊他先放松。','I told Dad to relax during dance class.','他拉了把椅子直接坐下了。','He pulled up a chair and sat down.'],
    ['以前我们队跟隔壁队抢地盘。','We used to compete for space with another troupe.','后来合并了，现在抢前排。','We merged. Now we fight over the front row.'],
    ['我们有个高难度动作，全队蹲下去。','We’ve got one very advanced move. We all squat.','第二个高难度动作，站起来。','The next one is getting back up.'],
    ['昨天练舞，音箱突然没电了。','The speaker died halfway through practice.','隔壁楼有个娃儿，整首都给我们哼完了。','A kid upstairs hummed the rest from memory.'],
    ['我家娃儿说，跳舞要拿出气场。','My kid said we needed more stage presence.','第二天，队友一人带了把蒲扇。','Next day everybody brought a giant fan.'],
    ['新买的队服，亮得很。','Our new uniforms really shine.','大雾天出门，队友隔两条街就认到我了。','They spotted me two streets away in the fog.'],
    ['前排的人说我节拍拖后。','The front row says I’m always a beat behind.','我站到下一排，刚刚好。','I moved back one row. Perfect timing.']
   ]},
  {id:'cat',greetings:[
    ['我姓罗。座位上有根猫毛？那是我老板的。','I’m Luo. The cat hair on that seat belongs to my boss.'],
    ['罗师傅，屋头养了两只猫，出来养活自己。','Luo here. Two cats at home. Working to feed myself.'],
    ['喊我小罗哈。猫都睡了，轮到我上班。','Call me Luo. When the cats clock off, I clock in.']
   ],stories:[
    ['我装了个摄像头，看猫白天在屋头干啥子。','I got a camera to see what the cat does all day.','它坐在镜头跟前，监工我。','It sits at the lens and supervises me.'],
    ['猫看病，医生喊它莫紧张。','The vet told my cat to relax.','单子开出来，又转过来喊我莫紧张。','Then I saw the bill. He told me the same thing.'],
    ['我买了个猫窝，带阳台的。','I bought a cat condo with a balcony.','它喜欢得很，住在包装盒里守了一夜。','Loved it. Spent all night guarding it from the box.'],
    ['我家猫一听零食袋响，跑得飞快。','My cat comes running when it hears a packet.','我现在吃薯片，要先把自己关厕所。','I eat my crisps locked in the bathroom now.'],
    ['喊我家猫握个手，要喂两颗冻干。','Two treats to get my cat to shake hands.','它喊我开个门，拿眼睛看我一下就行。','One look and I open the door for free.'],
    ['去年猫从阳台跑了，我贴了寻猫启事。','My cat went missing. I put up posters.','去贴第二张，它在后头跟到看。','At the second one, it was reading over my shoulder.'],
    ['朋友说，让猫晓得屋头哪个做主。','A friend said to show my cat who’s boss.','我把房产证给它看，它把爪子按上去了。','I showed it the deed. It signed with a paw.'],
    ['我陪猫在诊所减肥，天天一起走。','The cat and I went walking for its diet.','它胖了一斤，我瘦了五斤。全程我抱的。','It gained one pound. I lost five carrying it.'],
    ['你看车上这个小铃铛，是我家猫的。','See this little bell? It used to be the cat’s.','它嫌吵，我一说不要，它倒是同意得快。','It hated the noise. Now I have to wear it.'],
    ['儿子问我，猫为啥不用上班？','My son asked why our cat never goes to work.','我说它有我们。娃儿沉默了。','“It’s got us.” He went very quiet.']
   ]},
  {id:'night',greetings:[
    ['我姓唐。放心，这车白天照得出影子。','Tang here. Don’t worry. This cab casts a shadow.'],
    ['唐师傅，专跑夜班。大白天我也讲鬼故事。','Night driver Tang. I tell ghost stories by day too.'],
    ['我姓唐，爱看悬疑片。你是今天的证人。','I’m Tang. Mystery fan. You’re my witness today.']
   ],stories:[
    ['昨晚半夜，后排突然有人喊了声“师傅”。','Last night a voice in the empty back said “Driver.”','上个乘客手机忘车上了，通话还没挂。','A passenger left their phone. Still on a call.'],
    ['有一回上夜班，导航突然喊我掉头。','One night the GPS told me to turn back.','掉完它说“你回来啦”。娃儿录的。','Then it said “You’re back!” My kid recorded that.'],
    ['朋友劝我莫看恐怖片，影响睡眠。','A friend said scary films were ruining my sleep.','我换成了房贷账单，通宵都没睡。','I tried my mortgage statement. Up all night.'],
    ['我屋头有个钟，每到三点自己走快一刻。','At three the clock at home jumps fifteen minutes.','我妈怕我迟到，半夜起来调的。','Mum gets up at night to keep me punctual.'],
    ['上回一个客人下车，说昨晚梦到我了。','A passenger said I’d been in his dream.','我问他，那一单的钱你结了没嘛？','I asked if he’d paid for that trip.'],
    ['有人问我，空车跑夜路最怕遇到啥？','What frightens me most on an empty night run?','天亮，车还是空的。','Sunrise. And the cab’s still empty.'],
    ['昨天深夜，楼道头传来一阵磨刀声。','At midnight I heard a blade being sharpened.','楼下卖面的起来备菜了，我也起来排队了。','Noodle shop prepping. I got up to queue.'],
    ['我看悬疑片，从来不猜哪个是凶手。','I never try to guess the killer in a mystery.','我只想晓得，他们在市中心哪儿停的车。','I want to know where they parked downtown.'],
    ['我给自己想好一句墓志铭。','I’ve picked the words for my tombstone.','师傅在此休息，请勿催单。','Driver resting. Please stop calling.'],
    ['前天半夜，后视镜里有双眼睛盯到我。','Two eyes stared at me in the mirror at midnight.','红灯停下来才看清，那是我自己的黑眼圈。','At the lights I recognised my own eye bags.']
   ]},
  {id:'radio',greetings:[
    ['我姓贺，欢迎收听本车唯一的电台。','He here. Welcome to the cab’s only radio station.'],
    ['贺师傅开播咯。听众朋友，坐稳哈。','Driver He is live. Buckle up, dear listener.'],
    ['我姓贺，原来搞广播。今天是移动直播间。','I’m He. Former radio host, now a mobile studio.']
   ],stories:[
    ['我当主播那阵，半夜接到热线电话。','A listener rang my midnight radio show.','他说你小声点，我妈明天要早起。','“Keep it down. Mum’s up early tomorrow.”'],
    ['我做过一期节目叫《如何拒绝别人》。','I did a show called Learning to Say No.','领导喊我再录三期，我说要得。','Boss asked for three more. I said sure.'],
    ['以前有人点歌送给暗恋的人。','A listener wanted a dedication for his crush.','没说名字，只报了车牌。是我的车。','He only gave her number plate. It was my cab.'],
    ['给大家播报一条失物招领。','A quick lost-and-found announcement.','本人丢失八小时睡眠，捡到的原地补起。','Eight hours of sleep missing. Rest if found.'],
    ['主持人最怕直播突然没声音。','Our worst fear on air was dead silence.','有天我嗓子哑了，收听率涨了。','The day I lost my voice, ratings went up.'],
    ['听众来信问，怎么让家里人认真听他说话。','A listener asked how to get the family’s attention.','我说你先把无线网密码改了嘛。','I said to change the Wi-Fi password.'],
    ['本台刚收到一条最新消息。','Breaking news from our studio.','我妈问我，两小时前那条消息咋还不回。','Mum asks why I haven’t answered the last message.'],
    ['以前电台有奖竞猜，问成都有好多座桥。','Our quiz asked how many bridges Chengdu has.','我爸说，看你问哪一天。','Dad said it depends which day you ask.'],
    ['我主持过一档相亲节目，配成了一对。','My dating show found one perfect match.','男嘉宾和我的导播。','A guest and my producer.'],
    ['有一阵，节目结尾我总说“明天见”。','I used to sign off with “See you tomorrow.”','然后听众在楼下守起，喊我兑现。','A fan waited outside to hold me to it.']
   ]},
  {id:'angler',greetings:[
    ['魏师傅。后备箱有鱼竿，鱼还在锦江头。','Wei here. Rod in the boot. Fish still in the river.'],
    ['我姓魏，钓了十年鱼，专长是等。','I’m Wei. Ten years fishing. My specialty is waiting.'],
    ['喊我老魏嘛。今天收竿早，出来接个活。','Old Wei here. Packed up the rods early for a shift.']
   ],stories:[
    ['昨天钓了条这么长的鱼。','Yesterday I caught a fish this long.','开车莫比划哈，反正它越讲越长。','Hands on the wheel. It grows with each telling.'],
    ['我有个秘密钓点，绝对没得人打扰。','I have a secret spot. Nobody ever disturbs me.','鱼也懂礼貌，十年都没打扰过我。','Very polite fish too. Ten quiet years.'],
    ['我钓鱼从来不空手回家。','I never come back from fishing empty-handed.','河边那家菜市场，给我办了张会员卡。','The riverside fishmonger gave me a loyalty card.'],
    ['一只白鹭天天站我旁边，盯到水头看。','An egret stands next to me every day.','昨天它叼了条鱼放我脚边，像在教我。','Yesterday it brought me a fish. A tutorial, I think.'],
    ['老婆问我，鱼和她掉进水头我先捞哪个。','My wife asked who I’d save first, her or a fish.','都结婚十年了，她还不晓得我捞不到鱼。','Ten years married. Has she ever seen me catch one?'],
    ['新买的鱼竿，说能承受八十斤。','My new rod can lift ninety pounds.','昨天头盘开张，拉起来一辆单车。','First catch yesterday. A bicycle.'],
    ['有回钓鱼，旁边围了七八个人。','Eight people gathered around my fishing chair.','我还以为有大货，结果我坐到公交站了。','I’d set up at a bus stop.'],
    ['专家说钓鱼要保持绝对安静。','They say you need perfect quiet to fish.','我憋了一天，现在就等你上车。','I saved up a whole day’s chatter for this ride.'],
    ['我说这地方鱼多，朋友问我咋个晓得。','I said the river was full of fish. How do I know?','这几年我放进去的饵，够养一镇子了。','I’ve put in enough bait to feed a small town.'],
    ['今天一开竿就有鱼咬钩。','I had a bite the moment I cast today.','我太激动了，把手机抄起来接了。','Got so excited I answered my phone instead.']
   ]}
 ],
 city:[
   ['我娃儿作文写，爸爸每天接触很多成功人士。','My kid wrote that I meet successful people daily.','他说下班早到能赶上晚饭的，都算。','Anyone who makes it home for dinner counts.'],
   ['有人问成都哪里适合发呆。','Someone asked where to daydream in Chengdu.','我说要风景就去公园，要工资就去开会。','For views, the park. For pay, a meeting.'],
   ['我在家族群发了一张雪山照片。','I sent the family chat a photo of the snowy peaks.','我妈回我，山都看得见了，咋还看不见你？','Mum said, “I can see the hills. Where are you?”'],
   ['年轻人上车说，师傅我想静静。','A lad asked me for a quiet ride.','我从东站忍到南站，憋出个口腔溃疡。','I kept quiet from East to South. Sprained my tongue.'],
   ['我第一次去春熙路，说在熊猫底下见。','I said I’d meet my friend under the panda.','到了才晓得，三百个人都约在熊猫底下。','So did three hundred other people.'],
   ['昨天车上遗了把伞，等了半天没人认。','Yesterday nobody claimed the umbrella in the cab.','一落雨，来了四个失主。','One drop of rain and it had four owners.'],
   ['我妈学会共享定位过后，安逸得很。','Mum learned to share locations. Very handy.','我绕一圈躲堵车，她打电话喊我顺路买菜。','Any detour and she rings with a shopping list.'],
   ['有个小伙儿一路给对象打电话，说他在开会。','A guy told his date he was stuck in a meeting.','他下车关门，我差点喊了声散会。','When he got out, I nearly said “Meeting adjourned.”'],
   ['在成都约人喝茶，最重要的是先问清楚。','Always check the details of a Chengdu tea date.','喝一杯，还是喝到他孙子放学？','One cup, or until the grandkids get out of school?'],
   ['上次载个游客，说想看看真正的成都生活。','A visitor wanted to see real life in Chengdu.','我让他帮我看一哈，菜市场门口能不能停。','I had him look for parking by the market.'],
   ['我这个人有规划，每月存一笔旅游基金。','Every month I put money aside for travel.','上回出远门，全捐给停车场了。','Last trip the car park got the whole fund.'],
   ['你说成都哪个地方最有耐心？','Most patient place in town?','人民公园。你不走，茶碗比你还坐得住。','People’s Park. Your teacup will outlast you.'],
   ['我以前喜欢抄近路，有次省了整整三公里。','A shortcut once saved me three kilometres.','多花了四十分钟。','Only cost me forty extra minutes.'],
   ['有客人问我，成都的太阳按啥子排班。','A fare asked who schedules the sunshine here.','我说可能是兼职，出勤看心情。','Part-time job. It comes in when it feels like it.'],
   ['我家娃儿第一次单独坐地铁，坐过头了。','My kid missed his metro stop on his first solo trip.','回来还怪我，平时到站都是我喊他。','Blamed me. I usually wake him up.'],
   ['朋友说别老跑车，出去看看世界。','A friend said I should get out and see the world.','第二天我把导航缩到最小。','Next day I zoomed all the way out.'],
   ['有回乘客给我画了张路线图。','A passenger drew me a map once.','三个路口，四家串串，五个油点子。','Three junctions. Four skewer shops. Five grease spots.'],
   ['昨天遇到个老同学，硬说我一点没变。','An old classmate said I hadn’t changed at all.','上学迟到找不到路，现在靠找路吃饭。','I got lost at school. Now I find roads for a living.'],
   ['小区门口新开了家健身房，人人办卡。','Everyone joined the new gym downstairs.','开业第二天，电梯门口排长队。','Next day there was a queue for the lift.'],
   ['我家阳台养了盆葱，说是实现买菜自由。','I grow spring onions to save on groceries.','为了用完这盆葱，我买了三条鱼。','I had to buy three fish just to use them up.']
 ],
 change:[
   ['改到那边去啊？好嘛，人生也该有这个键。','New stop? I wish life had that button.'],
   ['要得，方向改了，刚才那截故事还算数哈。','New direction. Same storyteller.'],
   ['临时改主意啊？我当年结婚咋没得这胆量。','A change of heart? Wish I’d tried that at my wedding.']
 ],
 close:[
   ['快拢了，手机钥匙摸一哈，莫留纪念品。','Nearly there. Phone, keys. No souvenirs for me.'],
   ['就快拢了哈，今天这截书先讲到这儿。','Almost there. End of today’s chapter.'],
   ['看一哈座位缝，那个位置最容易存钱。','Check the seat crack. It’s a great savings account.']
 ],
 queue:[
   ['堵到这个份上，蚂蚁过街都要让我们先走。','Even the ants are waving us through.'],
   ['排队就当喝茶嘛，缺个盖碗，时间管够。','Tea break. No tea, but plenty of break.'],
   ['车子没动，导航那个到达时间倒跑得快。','We’re still here. Our ETA is racing ahead.']
 ],
 rain:[
   ['成都一下雨，伞就从共享变成失踪。','Rain in Chengdu turns shared umbrellas into missing ones.'],
   ['我才洗了车。这个雨，算我请的。','Just washed the cab. This rain is on me.'],
   ['这雨一下，我阳台那床被子又要重修了。','My quilt just failed Outdoor Drying again.']
 ],
 late:[
   ['夜里车少，烤串味儿一路追得凶。','Quiet streets. The barbecue smell is gaining on us.'],
   ['半夜还在跑的，除了我就是我脑壳里的事。','Still running tonight? This cab and my thoughts.'],
   ['都这个点了，你说吃宵夜叫加餐还是早饭？','At this hour, is supper technically breakfast?']
 ],
 park:[
   ['软件园头的灯亮得很，每盏都在等一个“行”。','Every office light here is waiting for one last OK.'],
   ['软件园这个地方，咖啡比打卡机上班还早。','At Software Park, coffee clocks in before anyone else.'],
   ['D区那位说关机就下来，系统更新了俩钟头。','A D Zone fare said “Coming.” Then came two hours of updates.']
 ],
 mall:[
   ['环球中心把海都搬来了，耍一趟还要找半天车。','An ocean inside Global Center. Cars still lost at sea.'],
   ['在环球中心找个人，我建议两边都先吃饱。','Meeting at Global Center? Eat before you start looking.']
 ],
 towers:[
   ['双子塔要是有一边忘了亮灯，像不像眨眼睛？','Would one dark twin tower count as a wink?'],
   ['双子塔倒映在湖头，拍一张，四栋楼都齐了。','Add the reflections and the twins become quadruplets.']
 ],
 station:[
   ['南站接人最怕听到一句，我在出口。哪个嘛？','South Station. “I’m at the exit.” Which one?'],
   ['南站这儿送过好多人，最舍不得走的是行李箱。','Suitcases are always the last to leave at South Station.']
 ],
 school:[
   ['四中门口那个文具店，我光路过就想起作业。','Just passing Shishi makes me remember my homework.'],
   ['遇到四中的娃儿问题目，我说先等我毕业。','A Shishi kid asked me about maths. Give me a few years.']
 ],
 square:[
   ['天府广场地铁口多，我跟朋友见面靠报柱子。','So many metro exits here. We meet by pillar number.'],
   ['到了天府广场，外地人看景，本地人看出口。','Tianfu Square. Visitors take photos. Locals find exits.']
 ],
 tunnel:[
   ['一下穿，导航安静了，轮到我发言。','The GPS goes quiet down here. My turn.'],
   ['这底下信号断了，你回去就说老板电话没接到。','No signal down here. Perfect excuse to miss work calls.']
 ],
 bridge:[
   ['一上高架，感觉离买得起的房子又远了一点。','Up on the flyover, even farther from affordable housing.'],
   ['桥上风大，刚才那句牛皮应该吹得够远。','Nice breeze up here. That tall tale should travel far.']
 ]
};
