/* @include render/lawn-surface.js */
/* @include render/lawn-grass.js */
/* @include gameplay/play-stats.js */

// Compile the linear-output shader seen by the reflection camera and the
// main world pass. Prepare only nearby families on supporting hardware.
// Avoid a synchronous link on browsers without parallel shader compilation.
function warmWorld(...meshes){
 if(!renderer.extensions.has('KHR_parallel_shader_compile'))return;
 const save=renderer.getRenderTarget();
 worldColors(()=>{
   try{
     renderer.setRenderTarget(refl);
     for(const m of meshes)if(m)renderer.compile(m.isMaterial?new T.Mesh(cube,m):m,mirror,scene);
     renderer.getContext().flush()
   }finally{renderer.setRenderTarget(save)}
 })
}
// Linking a KHR program is asynchronous, but the first draw also discovers
// every uniform and attribute. Resolve a single already-linked program per
// build slice, before large atlas/vertex uploads enter the driver queue.
const completedLinks=new WeakSet();
let nextLink=0;
function primeProgram(){
 if(performance.now()<nextLink||!renderer.extensions.has('KHR_parallel_shader_compile'))return;
 nextLink=performance.now()+7;
 if(StreetStart.inputPending())return;
 for(const p of renderer.info.programs||[]){
   if(completedLinks.has(p)||!p.program||!p.isReady?.())continue;
   p.getUniforms?.();p.getAttributes?.();completedLinks.add(p);
   break
 }
}
/* @include ui/world-stream.js */
/* @include ui/world-warm.js */
/* @include ui/street-arrival.js */
Online.init();difficulty=1;
addEventListener('park-viewport',()=>{
 prev=performance.now();pauseFrameDirty=true;
 if(!StreetStart.ready)return;
 cancelInput();Angling.release();Subway.releasePad();
 if(window.parkViewport.blocked&&(capturedMouse()||requesting))leaveLook(true)
});
if(Online.hosted){
 // Only a menu guard exists before mode selection. No player coordinates,
 // admission or world changes are emitted until a real frame is ready.
 guard={awaitStart:true};paused=true;gate='pause';
 // The game loop takes over on the first frame. Menus stay usable in the meantime.
 requestAnimationFrame(function launchInput(){
   if(StreetStart.ready||StreetGraphics.aborted)return;
   if(gate==='auth'||gate==='pause'||gate==='phone')Controller.poll(1/60);
   requestAnimationFrame(launchInput)
 });
 if(firstVisit==='page-settings'){
   const selected=StreetStart.settings();
   StreetStart.cover('options');openMenu('settings');
   await selected
 }else if(firstVisit==='online'||firstVisit==='arena')Online.login(firstVisit==='arena')
}
if(window.parkMobileDevice&&StreetStart.mode==='online'){
 // Keep admission and the keyboard responsive before a valid ticket.
 // Do not let time spent in a menu affect deterministic city creation.
 const savedSeed=seed;
 window.parkPicture?.settle();
 window.parkAwaitLogin?.();
 await StreetStart.waitForLogin();
 window.parkPicture?.arm();
 window.parkBuildCity?.();
 seed=savedSeed
}
if(!StreetGraphics.building())return;
StreetStart.begin();
if(window.parkDistricts){
 const spawn=StreetStart.spawn||courtStart;
 window.parkDistricts.target(spawn.x,spawn.z)
}
warmStreetAudio(firstVisit);
window.siegeBoot(81,'加载地标和材质');await window.siegePaint();
if(!StreetGraphics.building())return;
warmPanels();CharacterView.boot(People.of(initialAppearance,true,{}),window);await StreetStart.yieldToUI();
if(!StreetGraphics.building())return;
// Both the AA resolve and the reflection pass consume linear colour.
// Compiling another copy of the whole city for sRGB stalls first play.
if(renderer.extensions.has('KHR_parallel_shader_compile')){
 // A hard stop or an impact can create the first road mark at speed.
 // Compile its instanced material with the surrounding street.
 treadBatch??=makeTreadBatch();
 const flat=new T.InstancedMesh(cube,shadowMat,1),tintShadow=new T.InstancedMesh(cube,shadowMat,1);
 tintShadow.instanceColor=new T.InstancedBufferAttribute(new Float32Array(3),3);
 // Boards use the same mapped shader on signs and instanced service bays.
 // Only compile the program. No sign pixels, instances or places are added.
 const sign=new T.MeshBasicMaterial({map:shadows.texture,toneMapped:false});
 const panel=new T.InstancedMesh(cube,sign,1);panel.setColorAt(0,col.setHex(0xffffff));
 const film=new T.InstancedMesh(cube,new T.MeshBasicMaterial({transparent:true,depthWrite:false,side:T.DoubleSide}),1);
 film.setColorAt(0,col.setHex(0xffffff));
 warmWorld(scene,GaragePlus.shaderMesh(),CDRoads.pavement(),Longquan.face(),shadowMat,flat,tintShadow,sign,panel,film);
 fineEdges.warm();
 for(const b of handMeshes)if(!b.instanceColor)b.setColorAt(0,col.setHex(0xffffff));
 renderer.compile(hands,hcam);
 CabView.warm()
}
await StreetStart.yieldToUI();await StreetStart.slice(grainSteps());
StreetStart.checkpoint(0,window.parkLanguage?.en?'Facades':'楼宇立面');
await StreetStart.slice(districtTextures());
StreetStart.checkpoint(1);
window.siegeBoot(82,'解压地图 0%');await window.siegePaint();
window.parkStep?.('mapStart');
await CDData.load((stream,size,prior,total)=>window.siegeInflate(stream,size,'解压地图',82,5,prior,total));
window.parkStep?.('mapReady');
StreetStart.checkpoint(2);window.siegeBoot(87,'定位城市地标');
await StreetStart.yieldToUI();
// Flight equips a pack. Treat it as a distinct thumbnail to avoid
// creating a new renderer on the first frame after leaving the car.
CharacterView.prefetch(People.of({...initialAppearance,fly:true},true,{}));
await StreetStart.yieldToUI();
if(typeof CDPlaces!=='undefined'){await StreetStart.slice(CDPlaces.initSteps(true));await StreetStart.yieldToUI();CDPlaces.warm()}
StreetStart.checkpoint(3);window.siegeBoot(88,'铺设道路和河流');
await StreetStart.yieldToUI();await CDRoads.initAsync();
window.parkStep?.('roadsReady');
StreetStart.checkpoint(4);window.siegeBoot(89,'生成地形');
await StreetStart.yieldToUI();await initTerrainAsync();await StreetStart.yieldToUI();ridgeLine();Peak.preheat();
// Ground clips read channelMask. Its texture becomes available in initTerrain.
if(renderer.extensions.has('KHR_parallel_shader_compile'))warmWorld(scene,Peak.layer());
function simulate(t,elapsed=t){
 if(Subway.active()){
   if(!(paused||hudPause)||liveOverlay()){now+=t;sim+=t;Saturday.tick(t,true);Subway.step(t)}
   return
 }
 if(gate==="home"){sim+=t;now+=t;return}
 if((paused||hudPause)&&!liveOverlay()||Online.active&&!Online.me.hp)return;
 if(vehicle?.bumperRide){now+=t;sim+=t;BumperPark.tick(t);return}
 if(race?.cup){
   GrandPrix.tick(t);
   if(race?.cup&&!race.finished){CityLife.raceTick(t);raceFlow(race,t);if(!race.online)walkTown(t)}
   return
 }
 now+=t;
 if(director)direct(t);
 cool=max(0,cool-t);if(!director&&!gate)tickInput(t);
 const s=slow?t*.26:t;
 sim+=s;
 ChengduHomes.tick(s);WalkupLife.tick();Workday.tick();
 if(typeof SkateStreet!=='undefined')SkateStreet.update();
 PlazaFlocks.tick();flyEffects(s);updateVortex(s);Interior.flush();updateFalls(s);simulateFlow(s);if(!Online.arena){carMotion(s);if(typeof VehicleAssist!=='undefined')VehicleAssist.tick(s);walkTown(s)}if(!Online.arena||!ArenaFlight.airborne){controlHero(s);tickDiving(s)}circuit(t);if(guard)battleTick(s,elapsed);else if(!director){if(vehicle?.rig||libre.ready.some(x=>x>0))fleetTick(s);if(vehicle?.rig)smokeDamage(vehicle,s)}
 if(typeof GarageWear!=='undefined')GarageWear.step(s);if(typeof Streetscape!=='undefined')Streetscape.tick(s);
 Secrets.tick(s);
 if(typeof courtTick==='function')courtTick(s);
 Leisure.stepBottles(s);
 if(guard&&!guard.awaitStart&&!guard.ended&&!Online.arena&&!director&&!viewer)ClothesMarket.tick(vehicle||player);
 CityLife.tick(s);BottleFlip.tick(s);CakeCart.tick(t);Christmas.tick(t);Xiangqi.tick(t);
 QuayJobs.tick(t);Busk.tick(t);
 if(typeof StreetPlay!=='undefined')StreetPlay.tick(s);
 EarCare.tick(s);
 Saturday.tick(s);
 if(typeof RideEvents!=='undefined')RideEvents.tick(s);
 runDebris(s);burn(s);runEffects(s);shaking*=exp(-s*4.63);kick*=exp(-s*8.3);lifting*=exp(-t*9);
 if(typeof StreetTrophy!=='undefined')StreetTrophy.tick(s);
}
function display(t,managed=false){
 if(!managed&&WorldStream.moving&&!capturing)return;
 populateView(t,managed);
 if(Subway.interior?.())Subway.renderInside();else render();
 drawInterface()
}
function populateView(t,managed=false){
 if(Subway.active()&&Subway.prepare(t))return;
 const target=vehicle||player;
 Longquan.prepare?.(target.x,target.z);Peak.prepare?.(target.x,target.z);
 viewCamera(t);if(Online.arena)ArenaFlight.camera(t);clearCanopy();daylight();
 CDRoads.update(camera.position.x,camera.position.z,camera.position.y,managed);
 if(typeof CDPlaces!=='undefined')CDPlaces.update(camera.position.x,camera.position.z,camera.position.y,managed&&!capturing);
 for(const b of moving)b.mesh.count=0;
 CDRoads.brt.draw();
 if(typeof CDPlaces!=='undefined')CDPlaces.schools?.doorman?.();
 drawGarden();if(typeof drawBalls==='function')drawBalls();renderTown();shadowsUnder();drawEffects();if(typeof GarageWear!=='undefined')GarageWear.draw();if(!race?.circuit&&!Circuits.practice())drawInvaders();drawFires();drawServices();if(typeof RideEvents!=='undefined')RideEvents.draw();drawFlow();StreetNav.draw();guideBlock();birds();PlazaFlocks.draw();flyBanners();drawPulses();raceView();diveView();lampHalos();Daylife.draw();Junctions.draw();if(typeof LaneArt!=='undefined')LaneArt.draw();if(typeof Streetscape!=='undefined')Streetscape.draw();Secrets.draw();if(typeof FlightPark!=='undefined')FlightPark.draw();
 if(typeof parkRealDraw==="function")parkRealDraw(t);
 if(typeof expoRealDraw==="function")expoRealDraw(t);
 if(typeof fountainsDraw==="function")fountainsDraw();
 if(typeof northGateDraw==="function")northGateDraw();
 Interior.draw();Angling.draw();OrbTeam.draw();InteractFX.draw();Online.draw();RaceProtection.draw();
 ClothesMarket.draw();CityLife.draw();CityLife.campus.draw();MatchCorner.draw();BottleFlip.draw();CakeCart.draw();Christmas.draw();PebbleSpots.draw();Xiangqi.draw();
 if(typeof StreetPlay!=='undefined')StreetPlay.draw();
 QuayJobs.draw();Busk.draw();QuayDrift.draw();
 if(typeof SchoolChalk!=='undefined')SchoolChalk.draw();
 EarCare.draw();
 if(typeof Hotpot!=='undefined')Hotpot.draw();
 if(typeof MaltCandy!=='undefined')MaltCandy.draw();
 if(typeof CityGym!=='undefined')CityGym.draw();
 if(typeof CDPlaces!=='undefined')CDPlaces.coaster?.draw(model);
 Saturday.draw();CampusCS.draw();BumperPark.draw(t);
 if(!Online.active&&!HospitalNet.sites.length)HospitalNet.draw();
 if(typeof SkateStreet!=='undefined')SkateStreet.draw();
 if(typeof Plunger!=='undefined')Plunger.draw();
 if(typeof SkateArt!=='undefined')SkateArt.shadows();
}
function drawInterface(){
 if(typeof StreetPlay!=='undefined')StreetPlay.paint();
 if(gate==='pebble'){if(typeof SceneKeys!=='undefined')SceneKeys.paint();return PebbleGame.paint()}
 if(gate==='quayDrift'){SceneKeys.paint();return QuayDrift.paint()}
 if(gate==='phone')Online.photoFrame();
 if(gate!=='angling'&&gate!=='mahjong'&&gate!=='bottle'&&gate!=='cake'&&gate!=='quayJobs'&&gate!=='quayFun'&&gate!=='busk'){
   if(!Online.arena||Arena.live)drawHand();drawHUD()
 }
 Xiangqi.paint();CityLife.paint();StreetKick.paint();
 if(typeof BallTouch!=='undefined')BallTouch.paint();
 if(frame%6===1)updateSound();updateSites()
 Christmas.paint();Saturday.paint();CampusCS.paint();BumperPark.paint();
 if(typeof SceneKeys!=='undefined')SceneKeys.paint();
 if(typeof SkateHud!=='undefined')SkateHud.paint();
 if(Subway.active())Subway.paint()
}
function stepGame(t,paint=true,elapsed=t,managed=false){
 if(managed)WorldStream.mark(0);
 const n=max(1,ceil(t*60));for(let k=0;k<n;k++)simulate(t/n,elapsed/n);
 if(managed)WorldStream.mark(1);
 if(paint)display(t,managed)
}
let lastHudPaint=-1e4;
function loop(stamp){
 requestAnimationFrame(loop);
 const start=performance.now(),raw=stamp-prev,t=min(.0833,max(.00001,raw*.001));prev=stamp;
 if(StreetGraphics.aborted)return;
 if(StreetGraphics.waiting){
   if(!capturing&&Online.active)Online.tick(t);
   return
 }
 if(!StreetStart.ready){
   // Login and mode selection remain usable. Do not render a partially
   // reconstructed scene or emit movement until the new guard exists.
   if(gate==='auth'||gate==='pause'||gate==='phone')Controller.poll(1/60);
   return
 }
 if(!capturing)ParkRadio.pump(); // Keep score time through all panel-only frames.
 // The assembly follows the game clock even if its courtyard is culled,
 // a panel is open or the player is inside a transit or sports activity.
 SchoolSafety.tick();
 if(!capturing)Online.tick(t);
 if(!capturing)Controller.poll(t);
 if(!capturing)globalThis.ParkStats?.tick();
 if(!capturing)guardStreetCurtains();
 if(!capturing)reconcileCapture();
 if(gate||paused||!vehicle)WorldStream.pause(!!(gate||paused));
 Xiangqi.reconcile();
 if(gate!=='pebble')PebbleGame.reset();
 if(gate!=='quayDrift')QuayDrift.reset();
 if(gate!=='riverLamp')RiverLamp.reset();
 if(!capturing)QuayFun.tick();
 if(gate!=='hotpot'&&typeof Hotpot!=='undefined')Hotpot.reset();
 if(gate!=='malt'&&typeof MaltCandy!=='undefined')MaltCandy.reset();
 if(gate==='clothes'&&!capturing)ClothesShop.update();
 if(gate==='dessert'&&!capturing)ChengduStalls.dessert.update();
 if(!capturing&&CampusCS.active()){CampusCS.frame(t);return}
 // Do not advance a solo run while the player cannot see it. Network
 // matches, admission, the loader and server clocks keep running normally.
 if(window.parkViewport?.blocked&&!Online.active)return;
 if(gate==='workshop'&&!capturing){MotorNet.workshop.step();return}
 if(!capturing&&WorldStream.waiting(start))return;
 if(!capturing&&StreetArrival.tick())return;
 // Paint a new backdrop after the loading screen is removed, on resize,
 // and when returning to a paused tab. Never tick the simulation to do it.
 if(!capturing&&paused&&gate==='pause'&&pauseFrameDirty&&!document.hidden){
   pauseFrameDirty=false;display(.001)
 }
 if(!capturing&&paused&&gate==='phone'&&!liveOverlay()&&!viewer&&!document.hidden&&(Online.phoneRepaint()||pauseFrameDirty)){
   pauseFrameDirty=false;display(0)
 }
 if(gate==='xiangqi'&&!capturing){Xiangqi.step(t);return}
 if(gate==='pebble'&&!capturing){PebbleGame.step(t);display(t);return}
 if(gate==='quayDrift'&&!capturing){QuayDrift.step(t);display(t);return}
 if(gate==='riverLamp'&&!capturing){RiverLamp.step(t,max(0,raw*.001));return}
 if(gate==='hotpot'&&!capturing){Hotpot.step(t);return}
 if(gate==='christmas'&&!capturing){Christmas.paint();return}
 if(gate==='malt'&&!capturing){MaltCandy.step(t);return}
 if(gate==='angling'&&!capturing){Angling.step(t);display(t);return}
 if(gate==='mahjong'&&!capturing){Mahjong.step(t);return}
 if(gate==='landlord'&&!capturing){Landlord.step(t);return}
 if(gate==='dice'&&!capturing){Dice.step(t);return}
 if(gate==='club'&&!capturing){Club.step(t);return}
 if(gate==='tennis'&&!capturing){Tennis.step(t);return}
 if(viewer&&!capturing){viewer.t+=t;sim+=t;display(t)}else if((!paused||liveOverlay())&&!capturing){
   if(!hudPause||Subway.active()||liveOverlay()){
     const drawn=frame;
     stepGame(WorldStream.stepTime(t),true,clamp(raw*.001,0,.5),true);
     if(frame!==drawn&&!gate&&!paused&&!document.hidden&&!WorldStream.moving){
       window.parkPicture?.frame(raw);
       window.parkSceneFrame?.(raw)
     }
   }
   else if(stamp-lastHudPaint>=120){lastHudPaint=stamp;display(0)}
 }
 // Keep streaming outside all physics and render passes. Never let a
 // delayed mesh draw consume gameplay RNG or take over a busy frame.
 if(!capturing){
   WorldStream.mark(2);WorldStream.spare(start,raw);
   const cpu=performance.now()-start;
   WorldStream.sample(start,cpu);
   if(Online.connected&&!gate&&!paused&&!viewer&&!hudPause&&!document.hidden&&!window.parkViewport?.blocked)
     ZoneNet.sampleFrame(raw,cpu)
 }
 budgetTick(raw,performance.now()-start);
}
StreetStart.checkpoint(5);window.siegeBoot(90,'生成建筑和街区');await window.siegePaint();
// Completion markers follow actual city tasks, independent of yield count.
// Preserve the deterministic world seed even if UI callbacks run in between.
let sampledRoad=false;
{
 let last=90,progress=90,roadPending=lightScene&&!!(MobileScene||window.parkDesktop&&recoveryScene);
 for(const _ of citySteps((p,title,detail)=>{progress=p;StreetStart.cityPass(p,detail);window.siegeBoot(p,title)})){
   if(StreetGraphics.aborted)return;
   primeProgram();
   if(floor(progress)>last){
     last=floor(progress);
     const state=seed;await window.siegePaint();seed=state
   }else await StreetStart.yieldToUI()
   // Understory owns the final paint. Drop the full canvas before mountain
   // collision, the building index and the arrival meshes compete for it.
   if(roadPending&&Understory.loaded()){
     roadPending=false;
     sampledRoad=await shrinkRoadMap(uniforms.roadMap.value)
   }
 }
}
window.parkStep?.('blocksReady');
StreetStart.checkpoint(11);initialTownSeed=seed;
beginGame(false,0,true,false,true);
if(Online.hosted){guard.awaitStart=true;await StreetStart.yieldToUI()}
else{closeSheet(false);leaveLook(false)}
Tennis.index();Subway.index(true);Circuits.index(true);
// Preserve both full and short landmark names inside travel and arrival messages.
UI.locations([...districts,...parkDestinations,...CDPlaces.marks],MetroMap.stops,RoadReal.roads);
// Reading the server's coordinates does not consume a welcome or step
// the simulation. A missing / cancelled ticket keeps the normal spawn.
let primedAt=null;
async function primeArrival(){
 const focus=StreetStart.spawn||player;
 if(primedAt&&primedAt.x===focus.x&&primedAt.z===focus.z&&primedAt.y===focus.y)return;
 const {x,y,z}=focus,first=!primedAt;
 if(!CDTerrain.inBounds(x,z))return;
 await WorldStream.prime?.(focus);
 const jump=!first&&abs(primedAt.x-x)+abs(primedAt.z-z)>610;
 primedAt={x,y,z};
 Longquan.prepare?.(x,z,true);
 Peak.prepare?.(x,z);
 floorAt(x,y+.2,z);
 obAt(x,y+.06,z,.32,1.7);
 const mobile=!!window.parkMobileDevice;
 const n=CDRoads.plan(x,z,y+1.73,true)+CDPlaces.arrival(x,z,0,mobile);
 // A late login can replace the preview before the first live frame.
 while(jump&&WorldStream.retireForJump(x,z))await StreetStart.yieldToUI(true);
 const nearby=left=>{
   const part=(n-left)+' / '+n;
   StreetStart.checkpoint(11,part);
   if(first&&mobile&&n)window.siegeBoot(95.9+.1*(n-left)/n,'准备出生点附近 '+part)
 };
 while(CDRoads.priority){
   const left=CDRoads.pump(performance.now()+6,true);
   nearby(left+CDPlaces.arrival(x,z,0,mobile));
   await StreetStart.yieldToUI()
 }
 while(!mobile&&Horizon.needed?.(x,z)){Horizon.pump(performance.now()+6,x,z);await StreetStart.yieldToUI()}
 let left;
 while((left=CDPlaces.arrival(x,z,performance.now()+5,mobile))){
   nearby(left);await StreetStart.yieldToUI()
 }
 if(n)nearby(0);
 CDRoads.update(x,z,y+1.73,true);CDPlaces.update(x,z,y+1.73,mobile)
 if(GaragePlus.prepareBodies)await StreetStart.slice(GaragePlus.prepareBodies(x,y+1.73,z))
}
if(!StreetGraphics.building())return;
await primeArrival();
if(!StreetGraphics.building())return;
window.parkStep?.('arrivalReady');await StreetStart.yieldToUI();
StreetStart.checkpoint(12);
window.siegeBoot(96,'准备场景材质');await window.siegePaint();
await StreetStart.yieldToUI();
if(!StreetGraphics.building())return;
const pacedArrival=lightScene&&!!window.parkAppleMobile;
// Full-size uploads also serve as the fallback for an unavailable shrink canvas.
function readRoad(ctx,y,h){
 PebbleSpots.terrain(ctx,y,h);sampledRoad=y+h===roadTexture.height
}
// The city and the source canvases are complete here. Restart an interrupted
// copy from its first row. A completed CPU road mask survives context loss.
async function uploadArrivalTextures(valid=StreetGraphics.building,initial=true){
 if(renderer.initTexture){
   const atlases=['imageMap','facadeMap','extraMap','channelMask','roadMap'].map(name=>uniforms[name]?.value).filter(t=>t?.isTexture&&!t.isRenderTargetTexture);
   for(const [i,tex] of atlases.entries()){
     if(initial)await StreetStart.settle();
     if(!valid())return false;
     await uploadDistrict(tex,!sampledRoad&&tex===uniforms.roadMap.value?readRoad:null,valid);
     if(!valid())return false;
     // Avoid queuing several large maps behind the same pending shader
     // compile. A fence yields the UI and does not change texture detail.
     if(tex.image?.width*tex.image?.height>=3800000){
       await settleGraphics(120);
       if(!valid())return false
     }
     if(initial){
       StreetStart.checkpoint(12,(i+1)+' / '+atlases.length);
       window.siegeBoot(96+2*(i+1)/atlases.length,'准备场景材质 '+(i+1)+' / '+atlases.length);
     }
     await StreetStart.yieldToUI(true)
   }
 }
 if(!valid())return false;
 if(!sampledRoad){await StreetStart.slice(PebbleSpots.bake());sampledRoad=true}
 return valid()
}
StreetGraphics.prepareLive(async valid=>{
 if(!valid()||!StreetStart.ready)return;
 renderer.setRenderTarget(null);
 if(!await uploadArrivalTextures(valid,false))return;
 await settleGraphics(450)
});
// Split both the initial view and dirty-world replacement into the same
// measured passes. Do not start the simulation between any of them.
async function renderArrivalFrame(){
 if(!StreetGraphics.building())return false;
 await primeArrival();
 if(!StreetGraphics.building())return false;
 // Avoid competing with pending atlas copies on low-memory Apple devices.
 // Yield only during a covered initial/dirty arrival, never between live frames.
 if(pacedArrival)await settleGraphics(120);
 if(!StreetGraphics.building())return false;
 await finishPrograms();
 if(!StreetGraphics.building())return false;
 if(pacedArrival){
   window.parkStep?.('programsDone',true);
   await StreetStart.yieldToUI(true)
 }
 // Preview only this camera pass at the remembered address. Account state,
 // effects, server damage and equipment are applied by receive() after built.
 const saved={x:player.x,y:player.y,z:player.z,a:player.a,p:player.p};
 const preview=StreetStart.spawn;
 if(preview&&CDTerrain.inBounds(preview.x,preview.z))Object.assign(player,preview,{p:-.08});
 try{populateView(.015,true)}finally{if(preview)Object.assign(player,saved)}
 if(pacedArrival)window.parkStep?.('viewBuilt',true);
 for(const [i,pass] of [shadowPass,reflectionPass,cameraPass].entries()){
   window.siegeBoot(98+i/3,['绘制阴影','绘制倒影','绘制街区'][i]);
   await StreetStart.yieldToUI(true);await StreetStart.settle();
   if(!StreetGraphics.building())return false;
   pass();
   if(!StreetGraphics.building())return false;
   StreetStart.checkpoint(14+i);
   if(i===0)window.parkStep?.('shadowReady',pacedArrival);
   if(pacedArrival&&i===1)window.parkStep?.('mirrorReady',true);
   if(pacedArrival&&i<2)await settleGraphics(96)
 }
 window.siegeBoot(99,'准备界面和音效');await StreetStart.yieldToUI(true);
 if(!StreetGraphics.building())return false;
 drawInterface();
 return StreetGraphics.building()
}
let texturesReported=false;
if(!await StreetGraphics.firstFrame(async()=>{
 if(!await uploadArrivalTextures())return false;
 if(!texturesReported){texturesReported=true;window.parkStep?.('texturesReady',pacedArrival)}
 StreetStart.checkpoint(13);window.siegeBoot(98,'准备首帧');
 if(!await renderArrivalFrame())return false;
 // Submit every pass and wait for the GPU without blocking the login UI.
 await settleGraphics(750);
 if(!StreetGraphics.building())return false;
 window.siegeBoot(100,'街区就绪');await window.siegePaint();
 return StreetGraphics.building()
}))return;
if(!StreetGraphics.building())return;
window.parkStep?.('frameReady');
TownSound.warm();
StreetStart.builtCity();
window.parkStep?.('cityReady');
if(!Online.hosted){StreetStart.game();entryMenu()}
else if(StreetStart.mode==='resume')startSoloStreet();
function startSoloStreet(){
 StreetStart.game();guard.awaitStart=false;pauseParent='';hudPause=false;
 if(!desktopHost&&!touchUI&&mouseMode&&!padActive&&!navigator.userActivation?.isActive){closeSheet();reconcileCapture()}
 else resumeGame();
 enterSoloBoost()
}
// A dirty run really must rebuild its destructible world. Use the same
// deterministic sequence while the user can already choose a mode; never
// keep a partially destroyed shell or share the previous account's state.
async function rebuildLobby(){
 if(capturing||!Online.hosted||!StreetStart.ready){
   beginGame(false,0,true);closeSheet(false);leaveLook(false);return
 }
 StreetArrival.clear();WorldStream.reset();primedAt=null;StreetStart.rebuild();
 const status=window.siegeBoot;
 const steps=eraseRun(false,(p,title,detail)=>{
   StreetStart.cityPass(p,detail);
   status(clamp((p-90)*15,0,90),title)
 });
 paused=true;gate='pause';guard={awaitStart:true};
 status(0,'生成建筑和街区');
 // A room may close while a previously playable street is restoring its
 // graphics. Hold the new city's promise until it can draw its own frame.
 if(StreetGraphics.waiting)await StreetGraphics.resumed();
 if(StreetGraphics.aborted)return;
 await StreetStart.yieldToUI(true);
 await StreetStart.slice(steps);
 setHour();setupRun(false,0,true,false,true);guard.awaitStart=true;
 StreetStart.checkpoint(11);status(92,'准备出生点附近');
 await StreetStart.yieldToUI();await primeArrival();
 StreetStart.checkpoint(13);status(98,'准备首帧');
 await StreetStart.yieldToUI();
 if(!await renderArrivalFrame())return;
 status(100,'街区就绪');
 if(!StreetGraphics.building())return;
 StreetStart.builtCity();
 if(StreetStart.mode==='resume')startSoloStreet();
 prev=performance.now()
}
requestAnimationFrame(loop);
document.addEventListener('visibilitychange',()=>{
 WorldStream.pause();
 if(document.hidden){Controller.unfocus();suspendInput();if(ac)ac.suspend().catch(()=>{})}
 else{pauseFrameDirty=true;prev=performance.now();if(ac&&soundOn)ac.resume().catch(()=>{})}
});
