// A visit uses one deterministic placement for both illustration and collision.
let sites=village.landmarks, stakeIndex=0;
function villageSites(seed){
 const random=stream(seed),slots=village.landmarks.slice(0,4);
 for(let i=slots.length-1;i>0;i--){
  const j=Math.floor(random()*(i+1));[slots[i],slots[j]]=[slots[j],slots[i]]
 }
 const placed=[];
 for(const [i,p] of village.landmarks.entries()){
  const slot=slots[i]||p, obstacles=[...village.blooms,...placed.map(a=>[a.x,a.y,a.r])];
  // Reserve a ball-width corridor plus clearance between all adjacent targets.
  let x=slot.x,y=slot.y;
  for(let k=0;k<20;k++){
   const u=slot.x+Math.round((random()-.5)*24),v=slot.y+Math.round((random()-.5)*22);
   if(u-p.r<62||u+p.r>378||obstacles.some(([a,b,r])=>Math.hypot(u-a,v-b)<p.r+r+30))continue;
   x=u;y=v;break
  }
  placed.push({...p,x,y})
 }
 return placed
}
function enterVillage(renew){
 const bag=st.shuttle;
 if(!bag.seed||renew){
  bag.seed=nextKey()||1;
  // Move at least one house across the hill on the next visit.
  for(let n=0;renew&&n<24;n++){
   const h=villageSites(bag.seed)[0];
   if(Math.hypot(h.x-sites[0].x,h.y-sites[0].y)>90)break;
   bag.seed=bag.seed%4294967295+1
  }
  if(!foreign&&!fault)persist()
 }
 sites=villageSites(bag.seed);stakeIndex=0;layout(firstPlanet)
}
function chooseLamp(roll){
 for(const [factor,weight] of village.lamps){if(roll<weight)return factor;roll-=weight}
 return 2
}
function beginRound(b,bag,stake){
 if(b.shuttle.id||b.shuttle.settled||!village.stakes.includes(stake)||stake>threadTotal(bag.loose))return false;
 const paid=zeroThreads();
 // Spend from the fullest spool, never unweave finished yarn.
 for(let i=0;i<stake;i++){
  const j=bag.loose.indexOf(Math.max(...bag.loose));paid[j]++;bag.loose[j]--
 }
 const id=Math.max(bag.last?.id||0,bag.rounds)+1;
 bag.last={id,stake,factor:0};Object.assign(b.shuttle,{id,stake,paid});return true
}
// Only a first contact with the bridge can settle the five lamps. Award before animating.
function lightBridge(f,bag,roll){
 if(f.factor||f.settled||bag&&(bag.last?.id!==f.id||bag.last.factor))return;
 f.factor=chooseLamp(roll);
 f.extra=f.stake?f.stake*f.factor:Math.min(village.limit-f.earned-1,f.factor-1);
 if(bag){
  bag.last.factor=f.factor;
  if(f.stake)f.paid.forEach((n,i)=>{f.woven+=bankThread(bag,i,n*f.factor)});
  else f.woven+=bankThread(bag,0,f.extra)
 }
 const target=village.lamps.findIndex(a=>a[0]===f.factor);
 f.draw={time:0,index:0,steps:15+target}
}
function spinLamps(b,h){
 const f=b.shuttle,d=f.draw;
 d.time+=h;
 const i=Math.min(d.steps,Math.floor(d.steps*(1-Math.pow(1-sat(d.time/1.8),1.65))));
 if(i!==d.index){
  d.index=i;
  if(orb===b){
   fx(i===d.steps?'handleCoins':'pluck_001',i===d.steps?.5:.2,1+(i%5)*.11);
   if(i===d.steps)boom(CX,90,'#ffcb57',18+f.factor*2)
  }
 }
 if(d.time>=2.42){f.draw=null;if(orb===b)updateScore(b)}
}
// Only the first-wish table uses these counters. All amounts are integer thread points.
const zeroThreads=()=>[0,0,0,0,0];
const threadTotal=mix=>mix.reduce((n,x)=>n+x,0);
const emptyBasket=()=>({loose:zeroThreads(),yarn:[],rounds:0,best:0});
function readBasket(value){
 if(value==null)return emptyBasket();
 const valid=v=>Array.isArray(v)&&v.length===5&&v.every(n=>Number.isSafeInteger(n)&&n>=0&&n<=village.cost);
 if(!valid(value.loose)||threadTotal(value.loose)>=village.cost||!Array.isArray(value.yarn)||
    value.yarn.some(m=>!valid(m)||threadTotal(m)!==village.cost))throw Error('fiber count');
 const bag={loose:value.loose.slice(),yarn:value.yarn.map(m=>m.slice()),rounds:bounded(value.rounds,1e9),best:bounded(value.best,1e9)};
 if(value.seed)bag.seed=bounded(value.seed,4294967295);
 if(value.birthSeed)bag.birthSeed=bounded(value.birthSeed,4294967295);
 if(value.birthCat){
  if(!bag.birthSeed||!bag.yarn.length)throw Error('locked recipe');
  bag.birthCat=parseCat(value.birthCat);
  if(bag.birthCat.o.wish!==weightedWish(bag.yarn[0],stream(bag.birthSeed)()))throw Error('locked wish');
 }
 if(value.last){
  const {id,stake,factor}=value.last;
  if(!Number.isSafeInteger(id)||id<1||id>1e12||!village.stakes.includes(stake)||factor!==0&&!village.lamps.some(a=>a[0]===factor))throw Error('invalid receipt');
  bag.last={id,stake,factor}
 }
 return bag
}
function newFlight(){
 return {stake:0,factor:0,extra:0,draw:null,found:zeroThreads(),marks:zeroThreads(),diversity:0,hits:0,flips:0,confirmed:0,earned:0,woven:0,settled:false,lastShade:-1,sparks:[]}
}
// Keep exact recipes. Never round five colors separately or drop the excess from a hit.
function bankThread(basket,color,n){
 let made=0;
 while(n>0){
  const take=Math.min(n,village.cost-threadTotal(basket.loose));
  basket.loose[color]+=take;n-=take;
  if(threadTotal(basket.loose)===village.cost){
   basket.yarn.push(basket.loose);basket.loose=zeroThreads();made++
  }
 }
 return made
}
function threadYield(b){
 const f=b.shuttle;
 // Diminishing score and contact rewards keep an idle ball below the active target.
 const contacts=f.diversity+Math.min(3,Math.floor(f.hits/8));
 const combo=Math.min(3,Math.floor(Math.sqrt(b.peak)/2));
 const score=Math.min(8,Math.floor(10*b.score/(b.score+11700)));
 const saves=Math.min(14,Math.floor(1.2*f.confirmed)+b.returns);
 return Math.min(village.limit-(f.stake?0:f.extra),contacts+combo+score+saves)
}
function scoreThread(b,k,g,x,y,points){
 const f=b.shuttle;
 if(f.settled)return;
 const main=g>=0,color=main?g:village.blooms[k-village.landmarks.length][3];
 if(main&&!f.marks[color])f.diversity++; // Each newly struck shade contributes at least one point.
 f.hits++;f.confirmed=f.flips; // A return only pays on another contact.
 if(main){
  f.marks[color]++;
  if(b.charged>b.age){b.returns++;b.charged=0;points+=600}
 }
 b.score+=points;
 if(main&&sites[k].art==='bridge'&&!f.factor){
  lightBridge(f,orb===b?st.shuttle:null,Math.random()*100)
 }
 const n=main?Math.max(0,threadYield(b)-f.earned):0;
 if(n>0){f.lastShade=color;f.found[color]+=n;f.earned+=n}
 if(orb!==b)return;
 if(n>0)f.woven+=bankThread(st.shuttle,color,n);
 if(n>0||f.draw)persist();
 if(typeof threadBurst==='function')threadBurst(b,k,x,y,color,n,points);
 updateScore(b)
}
function launchShuttle(force){
 puffs=[];notes=[];lastRound=null;power=0;locked=false;
 const b=spawn(firstPlanet,clamp(force,.08,1)),bag=st.shuttle;
 const before={loose:bag.loose.slice(),last:bag.last};
 if(!beginRound(b,bag,village.stakes[stakeIndex]))return toast('纖維不足，請調低投入量。');
 if(!persist()&&(foreign||b.shuttle.stake)){
  Object.assign(bag,before);stakeIndex=0;meter();
  return toast(foreign?'請重新整理進度':'無法存檔，本局未扣纖維，可改用免費發射。')
 }
 stakeIndex=0;orb=b;
 meter();fx('maximize_005',.55)
}
function closeFlight(b,basket){
 const f=b.shuttle;if(f.settled)return false;
 f.settled=true;basket.rounds++;
 f.record=b.score>basket.best;basket.best=Math.max(basket.best,b.score);
 return true
}
function landShuttle(b){
 if(!closeFlight(b,st.shuttle))return;
 lastRound=b;save();renderBoard(0);
 fx(b.shuttle.woven?'handleCoins':'confirmation_002',.52);
 showHarvest(b)
}
