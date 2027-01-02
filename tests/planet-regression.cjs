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
