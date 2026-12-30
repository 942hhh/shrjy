// Filters affect storage only. A shortcut always refers to the same saved
// cell, and the reserved action at 9 is never a drop target.
const groupOrder=['arms','tools','road','craft','wear','orbs'];
let shelfGroup='';
function group(id){
 if(!id)return '';
 if(id.startsWith('path-')||id==='slot-2'||id==='slot-3'||id==='slot-4'||id==='plunger-0')return 'arms';
 if(id.startsWith('car-')){
   const i=+id.slice(4);
   return i>=200||i>=15&&i<=17?'craft':'road'
 }
 if(id==='pact')return 'craft';
 if(id.startsWith('wear-')&&id!=='wear-med')return 'wear';
 if(id.startsWith('orb-'))return 'orbs';
 return 'tools'
}
const largePack=g=>!Online.active&&(g.rushMode||g.packCells.length>50);
function shelf(rows){
 const names=[txt('全部','All'),txt('武器','Arms'),txt('道具','Tools'),txt('车辆','Road'),
   txt('水空','Sea & air'),txt('穿戴','Wear'),txt('伙伴','Pals')];
 const categories=['',...groupOrder].map((id,i)=>
   '<button type="button" data-category="'+id+'" aria-pressed="'+(id===shelfGroup)+'">'+names[i]+'</button>').join('');
 return rows.slice(0,10).join('')+
   '<div class="packTabs" role="group" aria-label="'+txt('物品分类','Filter storage')+'">'+categories+'</div>'+
   '<div id="packShelf">'+rows.slice(10).join('')+
   '<div class="packEmpty">'+txt('这一类都在快捷栏或身上了','No other items in storage')+'</div></div>'
}
function selectGroup(g,button){
 const host=$('packShelf');
 if(!host||!button)return;
 shelfGroup=button.dataset.category;
 for(const el of $('packGrid').querySelectorAll('[data-category]'))el.setAttribute('aria-pressed',String(el===button));
 for(const el of host.querySelectorAll('[data-cell]')){
   el.hidden=!!shelfGroup&&group(g.packCells[+el.dataset.cell])!==shelfGroup
 }
 host.scrollTop=0;
 const first=host.querySelector('[data-cell][data-go]:not([hidden])');
 showInfo(g,first?+first.dataset.cell:0)
}
function redrawGrid(g){
 const host=$('packGrid'),top=$('packShelf')?.scrollTop||0;
 host.closest?.('.packWindow')?.classList.toggle('largePack',!!largePack(g));
 host.innerHTML=cells(g);
 const list=$('packShelf');
 if(list)list.scrollTop=top
}
// Short model badges distinguish cars that share a body silhouette.
const carBadges={
 4:['山雀','4×4'],5:['楔光','GT'],6:['澜影','V'],7:['云岭','SUV'],8:['公交','Bus'],9:['挖掘机','Digger'],
 10:['救援车','Rescue'],11:['战车','Tank'],12:['警车','Police'],13:['救护车','Medic'],14:['消防车','Fire'],
 15:['破浪','Wave'],16:['阿帕奇','Apache'],17:['隼翼','Jet'],
 100:['轿车','Sedan'],101:['出租车','Taxi'],102:['赤焰','Blaze'],103:['皮卡','Pickup'],
 115:['单车','Bike'],116:['踏板车','Scooter'],120:['赛摩','Sport'],121:['巡航','Cruiser'],
 122:['F1','F1'],123:['小旋风','Kart'],124:['云庭 S','Sky S'],125:['星幕','LWB'],126:['U8','U8'],
 127:['流光 3','Halo 3'],128:['海湾 SU','SU'],129:['绯羽 8','S8'],130:['星河','ME'],131:['钧座','Regent'],
 132:['电光 E','Kart E'],133:['赤星','100'],135:['面包车','Van'],136:['货三轮','Cargo'],137:['客三轮','Trike'],
 138:['碰碰车','Bump'],139:['渣土车','Tipper'],200:['锦江','Sport'],201:['皮划艇','Kayak'],
 202:['木筏','Raft'],203:['木船','Row'],204:['游艇','Yacht']
};
function modelBadge(id){
 if(!id?.startsWith('car-'))return '';
 const row=carBadges[id.slice(4)];
 return row?'<span class="packModel" translate="no">'+txt(...row)+'</span>':''
}
function stepCell(el,code){
 const buttons=Array.from($('packGrid').querySelectorAll('[data-cell]:not([hidden])'));
 const at=buttons.indexOf(el);
 if(at<0)return;
 const down=code==='ArrowDown',up=code==='ArrowUp';
 if(!up&&!down)return buttons[(at+buttons.length+(code==='ArrowRight'?1:-1))%buttons.length];
 // The quick row always has nine slots. A small touch screen can wrap
 // storage more tightly without changing the saved cell indices.
 const cols=parseInt(getComputedStyle($('packGrid')).getPropertyValue('--packCols'),10)||10;
 const col=at<9?at:(at-9)%cols,row=at<9?0:1+Math.floor((at-9)/cols);
 const rows=1+Math.ceil((buttons.length-9)/cols);
 const next=(row+rows+(down?1:-1))%rows;
 return buttons[next===0?Math.min(8,col):Math.min(buttons.length-1,9+(next-1)*cols+Math.min(cols-1,col))]
}
