// The 8 invaders share hit feedback, but have their own silhouettes and motion.
const fauna={
 web:['斑点蛛',29,2.5,1.15,.78,1.78,6,6,0x33215b,0x8246c0,0xff66cb],
 pup:['棘背兽',46,3.78,1.53,.81,2.12,8,8,0x19363c,0x18af8e,0xc8ff67],
 moth:['电翅蜂',41,3.23,1.13,.88,14,7,10,0x282540,0xf2a72e,0x8ffbff],
 glob:['泡沫妖',73,2.64,1.81,1.12,2.43,11,11,0x20465c,0x33d5c3,0xfffd9f],
 ram:['铸角犀',155,2.32,2.75,1.43,12,16,17,0x4e243a,0xd95737,0xffc647],
 shell:['熔岩钳卫',315,1.75,4.81,2.11,5.6,19,27,0x2f253f,0x913661,0xff9250],
 seer:['浮灯水母',112,2.04,3,1.39,21,12,16,0x282251,0x7154de,0x51eeff],
 king:['渊冠 · 沉钟',13600,2.15,17.8,6.2,23,24,250,0x122039,0x146086,0x54ffff]
};
const hides=new Batch(boulder,2850,true),ridges=new Batch(orb,3500,true);
const beastBase=M(),vfxMatrix=M();
const actorsFX=[],rays=[],cargo=[],monsters=[],hazards=[],labels=[],podShots=[];
/* @include creatures/giant-animation.js */

/* @include creatures/monster-models.js */
function monsterShadows(blob){
 for(const n of monsters)if(!n.dead){
   let w=n.radius;blob(n.x,groundAt(n.x,n.z),n.z,w*2.77,w*2.26,-n.a)
 }
}
/* @include render/held-weapons.js */
