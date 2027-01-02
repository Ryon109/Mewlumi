const fs=require('fs'),vm=require('vm'),assert=require('assert');
const root=require('path').resolve(__dirname,'..');const canvases={};
const document={getElementById:id=>canvases[id]||{},createElement:()=>{},body:{style:{setProperty(){}}},addEventListener(){},hidden:false};
const localStorage={getItem(){return null},setItem(){}};
const c=vm.createContext({console,document,window:{addEventListener(){}},localStorage,performance,matchMedia:()=>({matches:false}),setTimeout,clearTimeout,globalThis:{},crypto:require('crypto').webcrypto});c.globalThis=c;
const read=f=>fs.readFileSync(root+'/src/'+f+'.js','utf8');
const modules=['content.generated','cat','music-scenes','ui','scenery','shuttle','weaving-state','store','train-engine','fiber','spinning','cascade','creek-art'];
for(const m of modules)vm.runInContext(read(m),c,{filename:m});
vm.runInContext(read('creek').split('const creek=(()=>{')[0],c);
vm.runInContext('let page="pin",turning=false;function syncFrames(){};function toast(){};',c);
const x=vm.runInContext(`(()=>{
const a=empty();a.born=1;
const test={locked:trainStatus(1,a),early:harvestPlanetProgress(a,0,11),first:harvestPlanetProgress(a,0,12),secondEarly:harvestPlanetProgress(a,1,15),second:harvestPlanetProgress(a,1,16),third:harvestPlanetProgress(a,2,30),unlocked:a.unlocked,lockedThird:trainStatus(3,a)};
const legacy=empty();delete legacy.planetProgress;legacy.born=1;legacy.shuttle.best=14;legacy.unlocked=0;const migrated=parseSave(legacy);
const previous=empty();previous.born=2;previous.unlocked=4;previous.world=4;
const legacyAccess=parseSave(previous);test.migration=migrated.unlocked;test.legacyAccess=legacyAccess.unlocked;test.legacyWorld=legacyAccess.world;
const slow=Engine.create(10,2,1),z=slow.planet.zones[0];test.slow=Engine.environment(slow,{x:z.x,y:z.y}).scale;
const portal=Engine.create(11,2,2),p=portal.planet.zones[0],ball={x:p.x,y:p.y,r:8,portalCD:0,rail:null,gate:-1,vy:100,trail:[]};test.portal=Engine.tryPortal(portal,ball);test.cooldown=Engine.tryPortal(portal,ball);test.dest=ball.x;
let rounds=[];for(let i=0;i<3;i++){const s=Engine.create(144+i,2,i);Fiber.attach(s,144+i,true);s.polish=true;Engine.start(s);let n=0;while(!s.finished&&n++<11000){if(s.train&&!s.finalLaunch&&s.time>=Engine.TRAIN_READY)Engine.manualLaunch(s,'left');Engine.update(s,Engine.DT)}let bag=empty().shuttle;const first=depositTrain(s,bag),dup=depositTrain(s,bag);rounds.push({i,finished:s.finished,first,dup,total:s.receipt?.total,envHits:s.envHits,conserved:threadTotal(bag.loose)+bag.yarn.length*100===s.receipt?.total})};
test.rounds=rounds;return test
})()`,c);
console.log(JSON.stringify(x,null,2));assert(x.locked.includes('12'));assert(!x.early&&x.first&&!x.secondEarly&&x.second&&!x.third);assert.equal(x.unlocked,2);assert.equal(x.migration,1);assert.equal(x.legacyAccess,4);assert.equal(x.legacyWorld,4);assert.equal(x.slow,.48);assert(x.portal&&!x.cooldown&&x.dest===343);assert(x.rounds.every(r=>r.finished&&r.first&&!r.dup&&r.conserved&&r.total<=30));

console.log('PASS story unlock, v0.8.0 compatible save, 3 simulated completed rounds, conserved fiber, idempotent reward, slow zone and paired portal.');
// The actual train menu and boarding handlers with a small DOM-free UI seam.
vm.runInContext("let orb=null;const btn=(txt,act,cl='',value='')=>'<button data-act='+act+'>'+txt+'</button>';",c);
vm.runInContext(read('journey'),c);
const entry=vm.runInContext(`(()=>{
 let shown='',arrived=-1;page='port';st=empty();st.born=1;let blocked='';
 const original=planetTravel;planetTravel=(i)=>{arrived=i};
 const oldQi=qiPanel;qiPanel=(h,l,body)=>{shown=body};const oldToast=toast;
 toast=(msg)=>{blocked=msg};portTrainMenu();const before=shown;
 boardTrain(2);const wrong=st.world===0&&!!blocked;
 harvestPlanetProgress(st,0,12);portTrainMenu();const after=shown;
 boardTrain(1);
 planetTravel=original;qiPanel=oldQi;toast=oldToast;
 return {wrong,lockedBefore:/data-v="1" disabled/.test(before),unlockedAfter:/data-v="1" >/.test(after),world:st.world,arrived}
})()`,c);
console.log(entry);assert(entry.wrong&&entry.lockedBefore&&entry.unlockedAfter&&entry.world===1&&entry.arrived===1);
console.log('PASS actual train destination handler blocks locked route and commits unlocked selection.');
// Manual reservoir accounting; no automatic full slot, gold gate, or close release.
const reserveManual=vm.runInContext(`(()=>{
 const E=Engine,s=E.create(71,2,0);Fiber.attach(s,71,true);s.polish=true;E.start(s);
 for(let i=0;i<4;i++)E.gateHit(s,s.reserve.lanes.indexOf('charge'));
 E.gateHit(s,s.reserve.lanes.indexOf('boost'));
 const full=s.reserve.count===8&&s.reserve.spawned===0&&!(s.releaseQueue?.length);
 const one=E.releaseReserve(s,false),remaining=s.reserve.count;
 for(let i=0;i<90;i++)E.update(s,E.DT);
 const spawnedOne=s.reserve.spawned;
 const all=E.releaseReserve(s,true),repeated=E.releaseReserve(s,true);
 for(let i=0;i<90;i++)E.update(s,E.DT);
 const spawnedAll=s.reserve.spawned;
 // Another fresh charge before close. Closing retires unused capacity, not additional balls.
 for(let i=0;i<4;i++)E.gateHit(s,s.reserve.lanes.indexOf('charge'));
 s.time=43.999;E.update(s,E.DT);
 const closed=s.reserve.closed&&s.reserve.count===0&&s.reserve.spawned===8&&s.reserve.expired===8&&!E.releaseReserve(s,true);
 // At 59.9 sec the existing last-ball contract allows requested transport to complete.
 s.time=49.999;E.update(s,E.DT);s.time=59.9;
 const last=E.manualLaunch(s,'right');let n=0;while(!s.finished&&n++<5000)E.update(s,E.DT);
 const bag=empty().shuttle,settled=depositTrain(s,bag),dup=depositTrain(s,bag);
 return {full,one,remaining,spawnedOne,all,repeated,spawnedAll,closed,last,finished:s.finished,settled,dup,landing:s.landing,seconds:s.time};
})()`,c);
console.log(reserveManual);
assert(reserveManual.full&&reserveManual.one&&reserveManual.remaining===7&&reserveManual.spawnedOne===1&&reserveManual.all&&!reserveManual.repeated&&reserveManual.spawnedAll===8&&reserveManual.closed&&reserveManual.last&&reserveManual.finished&&reserveManual.settled&&!reserveManual.dup&&reserveManual.landing>=0);
console.log('PASS manual reserve: same 8 capacity, one/all debit once, no gold/full/close auto burst, late final train settled once.');
// Temporary clones keep fibre collisions but cannot follow player guides or earn gate stock.
const echoRegression=vm.runInContext(`(()=>{
 const E=Engine,s=E.create(13,2,0);Fiber.attach(s,13,true);s.polish=true;E.start(s);
 s.pegs=[];s.bubbles=[];const main=s.balls[0];main.x=210;main.y=250;main.vx=0;main.vy=0;
 E.launch(s,'left',true,70,260);const echo=s.balls.at(-1);echo.vx=0;echo.vy=0;
 E.addLine(s,[{x:55,y:258},{x:95,y:275}]);E.update(s,E.DT);const echoNoGuide=!echo.rail&&s.arrows.length===1;
 E.addLine(s,[{x:195,y:250},{x:235,y:260}]);E.update(s,E.DT);const mainGuide=!!main.rail;
 const fiberBefore=s.colors[0];s.bubbles.push({x:echo.x,y:echo.y,baseX:echo.x,baseY:echo.y,c:0,r:15,phase:0});E.popBubble(s,s.bubbles.at(-1),echo);const echoFiber=s.colors[0]>fiberBefore;
 const lane=s.reserve.lanes.indexOf('charge'),stock=s.reserve.count,hits=s.gateHits;
 echo.x=(lane+.5)*35;echo.y=609;echo.vx=0;echo.vy=300;echo.gate=lane;echo.rail=null;E.update(s,E.DT);
 const echoNoStock=s.reserve.count===stock&&s.gateHits===hits&&s.gateVisuals.some(v=>v.echo);
 main.x=(lane+.5)*35;main.y=609;main.vx=0;main.vy=300;main.gate=lane;main.rail=null;E.update(s,E.DT);
 const mainStock=s.reserve.count===stock+2&&s.gateHits===hits+1&&s.gateVisuals.some(v=>!v.echo);
 const saved=empty();saved.effectsEnabled=false;const flag=parseSave(saved).effectsEnabled,legacy=parseSave({...saved,effectsEnabled:undefined}).effectsEnabled;
 return {echoNoGuide,mainGuide,echoFiber,echoNoStock,mainStock,flag,legacy};
})()`,c);
console.log(echoRegression);assert(echoRegression.echoNoGuide&&echoRegression.mainGuide&&echoRegression.echoFiber&&echoRegression.echoNoStock&&echoRegression.mainStock&&echoRegression.flag===false&&echoRegression.legacy===true);
console.log('PASS clone guide/earnings invariants, gate visual separate from physics, effect preference legacy/save.');
// Occasional mouse is deterministic, independent of physics RNG, and never grants a receipt.
const mouseRegression=vm.runInContext(`(()=>{
 const E=Engine,seed=713,base=E.create(seed,2,0),compare=E.create(seed,2,0);
 E.attachMouse(base,seed);const independent=base.rand()===compare.rand();
 const planA=E.attachMouse(E.create(seed,2,0),seed),planB=E.attachMouse(E.create(seed,2,0),seed);
 const stable=JSON.stringify(planA)===JSON.stringify(planB);
 let planned=0;for(let i=1;i<=4096;i++)if(E.attachMouse({},Math.imul(i,0x9e3779b1)).status==='waiting')planned++;
 const newRound=()=>{const s=E.create(seed,2,0);Fiber.attach(s,seed,true);s.polish=true;E.start(s);E.attachMouse(s,seed);Object.assign(s.mouse,{status:'waiting',spawnAt:10});s.time=10;s.balls[0].age=.5;s.balls[0].y=270;E.tickMouse(s);return s};
 const clicked=newRound(),m=clicked.mouse,stock=clicked.reserve.count,before=JSON.stringify(clicked.colors),count=clicked.balls.length;
 const shoo=E.shooMouse(clicked),again=E.shooMouse(clicked);clicked.time=m.deadline+.1;E.tickMouse(clicked);
 const safeClick=shoo&&!again&&m.status==='done'&&clicked.balls.length===count&&clicked.reserve.count===stock&&JSON.stringify(clicked.colors)===before;
 const stolen=newRound();const original=stolen.balls[0];E.launch(stolen,'right',true,200,290);const echo=stolen.balls.at(-1);E.launch(stolen,'right',false,300,240);const second=stolen.balls.at(-1);second.age=.5;
 stolen.time=stolen.mouse.deadline;E.tickMouse(stolen);
 const oneOnly=stolen.mouse.stolen===1&&!stolen.balls.includes(original)&&stolen.balls.includes(echo)&&stolen.balls.includes(second)&&stolen.reserve.count===0&&stolen.gateHits===0&&stolen.colors.every(n=>n===0);
 E.tickMouse(stolen);const noRepeat=stolen.balls.length===2;
 const gated=newRound(),atGate=gated.balls[0];atGate.gate=3;atGate.y=608;E.launch(gated,'left',true,120,200);gated.time=gated.mouse.deadline;E.tickMouse(gated);const retreat=gated.mouse.status==='retreated'&&gated.balls.includes(atGate)&&gated.balls.length===2;
 const empty=newRound();empty.balls=[];empty.time=empty.mouse.deadline;E.tickMouse(empty);const emptySafe=empty.mouse.status==='retreated'&&empty.mouse.stolen===0;
 const late=newRound();E.beginTrain(late);const trainSafe=late.mouse.status==='done'&&!E.shooMouse(late)&&late.balls.length===0;late.time=59.9;const last=E.manualLaunch(late,'left');let n=0;while(!late.finished&&n++<5000)E.update(late,E.DT);
 const bag=emptyBasket(),settle=depositTrain(late,bag),dup=depositTrain(late,bag);
 return {planned,independent,stable,safeClick,oneOnly,noRepeat,retreat,emptySafe,trainSafe,last,finished:late.finished,settle,dup}
})()`,c);
console.log(mouseRegression);assert(mouseRegression.planned/4096>.24&&mouseRegression.planned/4096<.26&&mouseRegression.independent&&mouseRegression.stable&&mouseRegression.safeClick&&mouseRegression.oneOnly&&mouseRegression.noRepeat&&mouseRegression.retreat&&mouseRegression.emptySafe&&mouseRegression.trainSafe&&mouseRegression.last&&mouseRegression.finished&&mouseRegression.settle&&!mouseRegression.dup);
console.log('PASS mouse independent 25%, click once, exactly one eligible timeout theft, echo/gate/no-ball immunity, train cleanup and single settlement.');
