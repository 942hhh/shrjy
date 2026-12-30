// A small per-visit trail. Stops are attached to their own display and
// follow the same nearby action selector as benches, shops and board games.
// Inspection never modifies an item, account, photograph or payment state.
const books=new WeakMap();
function registerTrail(){
  function add(key,u,v,reach,zh,en,note,english){
    const [x,z]=globalPoint(u,v);
    stops.push({x,y:1,z,key,reach,kind:'shuTrail',id:stops.length,zh,en,note,english})
  }
  add('a31801',62,0,6.85,'青铜大立人','Standing figure',
    '双手握成空环。绕坡道上二楼，从看台望向神树。','The hands form rings. Take the ramp to see the tree.');
  add('a31802',-3,-5.5,6.42,'纵目面具','Protruding eyes',
    '从侧面看，眼睛伸出面颊，双耳向两边展开。','See the jutting eyes and flared ears in profile.');
  add('a31802',-32,-5.5,6.42,'一号青铜神树','Bronze Tree No. 1',
    '数一数，三层各有三枝。树旁还有一条龙。','Three branches per tier. Find all nine and a dragon.');
  add('a31803',-80,-5.5,6.42,'金杖','Gold staff',
    '金杖上的鱼、鸟和箭，在金沙金冠带上也能找到。','A fish, bird and arrow also adorn a Jinsha gold band.');
  const jinsha=marks.find(m=>m.id===1608);
  if(!jinsha)return;
  // The sun disc is a permanent plaza inlay outside the Jinsha hall.
  const site=sites.find(s=>s.name===jinsha.name);
  if(!site)return;
  jinsha.aliases=[...jinsha.aliases||[],'金沙遗址','金沙太阳神鸟','太阳神鸟','古蜀寻纹','Jinsha Site Museum','Sun and Immortal Birds'];
  stops.push({x:site.x-52*site.t,y:.28,z:site.z+52*site.c,reach:11.8,
    kind:'shuTrail',id:4,zh:'太阳神鸟纹',en:'Sun and birds',
    note:'四只鸟绕日飞翔，和里面十二道光芒的旋向相反。',
    english:'The four birds circle opposite the twelve rays inside.'})
}
function near(person,extend=0){
  if(!person||person.y>1.36||person.y<-.3||person.down||
     person.fly||person.swim||person.stool||!guard||guard.ended||guard.hp<=0||Online.arena||vehicle)return;
  const {x,z}=person;
  if(abs(z-Z)>120&&(!stops[4]||abs(z-stops[4].z)>24))return;
  for(const p of stops){
    if(abs(x-p.x)>p.reach+extend||hypot(x-p.x,z-p.z)>p.reach+extend)continue;
    if(p.id>0&&p.id<4&&(z-p.z)*C-(x-p.x)*S<-.8)continue;
    const owner=p.key&&plots.get(p.key)?.lots[0];
    if(p.key&&(!owner||owner.down||owner.ruptures?.some(r=>
      abs(p.x-r.x)<r.r&&abs(p.z-r.z)<r.r&&abs(1.3-r.y)<r.r)))continue;
    const en=window.parkLanguage.en,book=books.get(guard);
    p.verb=book?.has(p.id)?(en?'Reread':'再看'):(en?'Inspect':'观纹');
    p.title=(en?p.en:p.zh)+' · '+(book?.size||0)+' / '+stops.length;
    return p
  }
}
function read(p){
  if(!p||p!==near(player))return false;
  let book=books.get(guard);
  if(!book){book=new Set();books.set(guard,book)}
  const seen=book.has(p.id),en=window.parkLanguage.en;
  book.add(p.id);
  const next=stops.find(q=>!book.has(q.id));
  const zh=next&&(next.id===4?'金沙遗址':p.id===4?'三星堆':
    ['东厅','中厅','中厅','西厅'][next.id]+' · '+next.zh);
  const where=next&&(next.id===4?'Jinsha':p.id===4?'Sanxingdui':
    ['East','Centre','Centre','West'][next.id]+' · '+next.en);
  const cue=next?(en?'Next · '+where:'下一处 · '+zh):
    (en?'Shu trail complete':'古蜀寻纹 · 已集齐');
  // A reread replaces this label without discarding other activities' tips.
  const box=typeof GameTips==='undefined'?null:GameTips.feed();
  box?.querySelector('[data-kind=shuTrail]')?.remove();
  toast((en?p.english:p.note)+'　'+cue+' '+book.size+'/'+stops.length,4);
  if(box?.lastElementChild)box.lastElementChild.dataset.kind='shuTrail';
  sfx(seen?'click':'chime');
  return true
}
