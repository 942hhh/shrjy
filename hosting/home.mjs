// Standalone front page. Only the in-browser play link enters the
// client shell. These assets are independent of the city package.
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {Script} from 'node:vm';
const read=(name,encoding)=>readFileSync(new URL(name,import.meta.url),encoding);
const scenes=[
  ['sunset','锦江 · 夕照快艇','Sunset on the Jin River'],
  ['dragon','天府软件园 · 骑龙穿城','Dragon flight over the Software Park'],
  ['street','街头 · 送餐途中','A delivery on the streets of Chengdu'],
  ['kayak','锦江 · 划船','Paddling on the Jin River'],
  ['campus','校园 · 月夜','Campus by moonlight'],
  ['map','成都 · 城市地图','Chengdu city map'],
  ['stones','草地 · 抓石子','Five stones on the lawn'],
  ['phone','江上 · 公司专线','Taking a work call on the water'],
  ['moon','锦江 · 夜航','A night cruise on the Jin River']
];
const story=[
  ['《守护天府》里的成都','Explore Chengdu in Guardians of Tianfu'],
  ['支持多人在线游玩，也可以单机爽玩','Meet up online or have the whole city to yourself.'],
  ['推荐PC版、PC浏览器、或者至少iPad','For the best experience, use the PC app, a desktop browser or at least an iPad.'],
  ['没事可闲逛、可打卡、可打怪、可借车、可改车、可赛车、可锦江玩快艇、可飞机、可骑龙','Explore, take photos, fight monsters, borrow a car, tune it up and race. Speed down the Jin River, fly a plane or ride a dragon.'],
  ['全场景可破坏（会自动维修和恢复）','The environment is destructible throughout the game (damage is automatically repaired).'],
  ['可打工、可打骚扰电话、可跑网约车、可外卖、可跑腿、可摆摊卖蛋烘糕','Get a job, make cold calls, drive for hire, deliver meals, run errands or sell Chengdu egg pancakes.'],
  ['有钱了可麻将、可火锅、可钓鱼、可掏耳朵、可买小吃','Spend your pay on mahjong, hot pot, fishing, ear cleaning or street snacks.'],
  ['很有钱还可以买枪、买车、买房、买商铺','Save up for guns, cars, apartments or your very own shop.'],
  ['哈哈哈，但bug还有点多，在迭代中','Ha, there are still quite a few bugs. We’re working on them!'],
  ['欢迎建议，也欢迎有空有token的朋友一起整','Suggestions are welcome. Got time and tokens? Come build with us!']
];
export function homePages(version){
  if(!/^\d+\.\d+\.\d+$/.test(version))throw Error('Invalid version');
  function picture(name){
    const data=read(name+'.webp');
    if(data.toString('ascii',12,16)!=='VP8 ')throw Error('Expected a compressed WebP for '+name);
    const hash=createHash('sha256').update(data).digest('hex');
    return {file:'vista-'+hash.slice(0,16)+'.webp',hash,data}
  }
  const pictures=folder=>scenes.map(([name])=>picture('scenes/'+folder+name));
  const group=null;
  const files=pictures(''),small=pictures('small/');
  const iconUrl=name=>'/'+name+'?v='+createHash('sha256').update(read('icons/'+name)).digest('hex').slice(0,16);
  const icons={icoUrl:iconUrl('favicon.ico'),logoUrl:iconUrl('dragon.svg'),appleUrl:iconUrl('apple-touch-icon.png')};
  const template=read('home.html','utf8'),download=read('pc-download.js','utf8');
  function render(en){
    const copy=story.map(row=>row[+en]);
    function paragraph(s){
      const phrases=en?s:s.replace(/[^、]+、?/g,t=>'<span>'+t+'</span>');
      return '<p>'+phrases+'</p>'
    }
    const gallery=scenes.map((row,i)=>['/'+files[i].file,row[1+en],'/'+small[i].file]);
    const platform='Windows 10 / 11 · x64';
    const labels={
      ...icons,
      lang:en?'en':'zh-CN', title:en?'Guardians of Tianfu':'守护天府', name:en?'Guardians of ':'守护',place:en?'Tianfu':'天府',
      toggle:en?'简体中文':'English', other:en?'zh-CN':'en', url:en?'/':'/?lang=en', launch:en?'/?play=1&amp;lang=en':'/?play=1',
      get:en?'Download for PC':'PC版下载', recommend:en?'Recommended':'推荐', version,
      platform,pcSubtitle:en?platform:'性能最佳，运行稳定',
      tap:en?'Play on TapTap':'TapTap 游玩', solo:en?'For phones · Solo only':'手机首选 · 暂限单人',
      play:en?'Play online':'网页直接玩', web:en?'In your browser':'无需安装',
      groupCode:group?'/'+group.file:'',join:en?'WeChat':'加交流群',groupTitle:en?'WeChat group':'微信交流群',
      scan:en?'Scan to join our WeChat group':'扫码加入交流群',close:en?'Close':'关闭',
      gallery:en?'Game screenshots':'游戏截图',prev:en?'Previous screenshot':'上一张',
      next:en?'Next screenshot':'下一张',pause:en?'Pause slideshow':'暂停轮播',
      heading:copy[0],description:copy[1],story:copy.slice(1).map(paragraph).join('\n'),
      scenes:JSON.stringify(gallery),cover:gallery[0][0],first:gallery[0][1],compact:gallery[0][2],download
    };
    const page=template.replace(/\{\{#group\}\}([\s\S]*?)\{\{\/group\}\}/g,group?'$1':'');
    const result=page.replace(/\{\{(\w+)\}\}/g,(_,key)=>{
      if(!Object.hasOwn(labels,key))throw Error('Unknown homepage field '+key);
      return labels[key]
    });
    if(/city-[0-9a-f]+\.js|__VISIT_PROOF__|park-package|<script[^>]*\bsrc=/.test(result))throw Error('Game source on the homepage');
    for(const m of result.matchAll(/<script>([\s\S]*?)<\/script>/g))new Script(m[1]);
    return result
  }
  return {files,small,group,cn:render(false),en:render(true)}
}
