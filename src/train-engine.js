const Engine=(()=>{
const W=420,H=690,FIELD_H=420*16/9,FIELD_UPPER=655,TOP=104,DRAIN=610,DT=1/120,DURATION=60,TRAIN_AT=50,TRAIN_Y=610,TRAIN_CAPTURE=631,FEVER_LEN=8,LANES=12,SKILL_MAX=6,TRAIN_READY=50.85,LINE_MAX=120;
const COLORS=['#70ceff','#77e3a0','#ff9ac7','#c69bff','#ffd36c'], NAMES=['安樂','探索','羈絆','意義','成長'],SKILLS=['星願磁場','穿星加速','星梭爆發','記憶連鎖','星願鼓舞'],SKILL_DESC=['吸引附近泡泡 · 藍色泡泡群','短暫穿透障礙 · 綠色泡泡群','召喚 6 顆小星梭 · 粉色泡泡群','周圍泡泡連鎖 · 紫色泡泡群','補充引導線、共鳴 · 金色泡泡群'];
const PLANETS=[
 {name:'初願星',mechanic:'移動木樁',kind:'moving',bg:'#20372f',accent:'#9ddfac',desc:'木樁會左右擺動，改變星梭彈跳路徑。',zones:[]},
 {name:'甜夢星',mechanic:'緩速雲',kind:'slow',bg:'#3a2949',accent:'#f1bce8',desc:'粉紫雲區會降低星梭速度，給你更多時間畫線。',zones:[{x:117,y:233,rx:70,ry:53},{x:290,y:425,rx:73,ry:61}]},
 {name:'幽光星',mechanic:'雙向星門',kind:'portal',bg:'#18223e',accent:'#b2a0ff',desc:'撞到紫光星門會瞬間傳送到另一端，有短暫冷卻。',zones:[{x:77,y:253,r:19},{x:343,y:414,r:19}]},
 {name:'雪眠星',mechanic:'加速冰域',kind:'ice',bg:'#1c3853',accent:'#a5e7ff',desc:'踏入冰域會加速，碰撞反彈更有彈性。',zones:[{x:130,y:301,rx:77,ry:62},{x:284,y:463,rx:76,ry:65}]},
 {name:'幻願星',mechanic:'變向風場',kind:'wind',bg:'#3a2c40',accent:'#ffcc95',desc:'兩條風帶會週期性改變方向，推動星梭左右飄移。',zones:[{y:180,h:76},{y:377,h:84}]}
];
const SOURCES=[{x:57,y:169,name:'信箱',c:2},{x:358,y:206,name:'小屋',c:0},{x:62,y:330,name:'長椅',c:2},{x:347,y:404,name:'書桌',c:4},{x:204,y:449,name:'路燈',c:3},{x:201,y:270,name:'工坊',c:1}];
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x)), len=(x,y)=>Math.hypot(x,y);
function rng(seed){let n=seed>>>0;return()=>{n=(Math.imul(n,1664525)+1013904223)>>>0;return n/4294967296}}
function projectSegment(px,py,p,q){const dx=q.x-p.x,dy=q.y-p.y,L=len(dx,dy);if(L<.0001)return {dist:len(px-p.x,py-p.y),t:0,x:p.x,y:p.y,L};const t=clamp(((px-p.x)*dx+(py-p.y)*dy)/(L*L),0,1),x=p.x+t*dx,y=p.y+t*dy;return {dist:len(px-x,py-y),t,x,y,L};}
function distanceSegment(px,py,a){return projectSegment(px,py,{x:a.x1,y:a.y1},{x:a.x2,y:a.y2}).dist}
function linePath(points,edge=DRAIN-50){
 const pts=[];let total=0;
 for(const raw of points){
  if(!raw||!Number.isFinite(raw.x)||!Number.isFinite(raw.y))continue;
  const p={x:clamp(raw.x,12,W-12),y:clamp(raw.y,TOP+12,edge)};
  if(!pts.length){pts.push(p);continue;}
  const last=pts[pts.length-1],dx=p.x-last.x,dy=p.y-last.y,d=len(dx,dy);
  if(d<1)continue;const step=Math.min(d,LINE_MAX-total);if(step<=0)break;
  pts.push({x:last.x+dx/d*step,y:last.y+dy/d*step});total+=step;
  if(total>=LINE_MAX-.0001)break;
 }
 return {points:pts,total};
}
function closestPath(px,py,a){
 let best=null,offset=0;
 for(let i=1;i<a.points.length;i++){const p=projectSegment(px,py,a.points[i-1],a.points[i]);if(!best||p.dist<best.dist)best={...p,offset:offset+p.t*p.L};offset+=p.L;}
 return best;
}
function samplePath(a,pos){
 let rem=clamp(pos,0,a.total);
 for(let i=1;i<a.points.length;i++){const p=a.points[i-1],q=a.points[i],d=len(q.x-p.x,q.y-p.y);if(rem<=d||i===a.points.length-1){const t=clamp(rem/d,0,1);return {x:p.x+(q.x-p.x)*t,y:p.y+(q.y-p.y)*t,ux:(q.x-p.x)/d,uy:(q.y-p.y)/d}}rem-=d;}
 return null;
}
function create(seed=Date.now(),companion=2,planetIndex=0){
 const planet=PLANETS[clamp(planetIndex|0,0,PLANETS.length-1)],rand=rng(seed),pegs=[];for(let r=0;r<7;r++)for(let c=0;c<5;c++){
  const x=42+c*84+(r%2?21:-3)+(rand()-.5)*29,y=145+r*62+(rand()-.5)*24;
  if(x>21&&x<W-21&&!SOURCES.some(o=>len(x-o.x,y-o.y)<31)&&!(planet.kind==='portal'&&planet.zones.some(z=>len(x-z.x,y-z.y)<41))){
   const rad=9+rand()*3, moving=planet.kind==='moving'&&((r+c)%4===1);
   pegs.push({x,y,r:rad,baseX:x,moving,amp:moving?Math.min(26,x-17,W-x-17):0,phase:rand()*6.28,rate:1.35+rand()*.7,vx:0});
  }
 }
 const s={rand,planet,planetIndex:PLANETS.indexOf(planet),envHits:0,pegs,bubbles:[],arrows:[],balls:[],time:0,running:false,finished:false,paused:false,side:'left',energy:5,regen:0,fever:0,charge:0,colors:[0,0,0,0,0],lastColor:-1,combo:0,comboTTL:0,train:false,wagons:Array(LANES).fill(1),gates:Array(LANES).fill(1),companion:clamp(companion|0,0,4),skillEnergy:0,skillsUsed:0,skillNotice:0,fx:0,clusterSeq:0,clusterPops:0,finalLaunch:false,finalSide:null,gateHits:0,brightHits:0,mul:1,landing:-1,events:[],hits:0,drawn:0,fevers:0,relaunch:0,spawn:0};
 rollGates(s);for(let i=0;i<12;i++)spawnBubble(s,true);return s;
}
// Visual birth metadata is a separate layer: do not move hitboxes, touch RNG or award extra fibre.
function bubbleBirth(s,q,kind='natural',origin=null){
 const ox=origin?.x??q.x,oy=origin?.y??q.y,dx=ox-q.x,dy=oy-q.y,k=Math.min(1,54/Math.max(1,len(dx,dy)));
 q.appearAt=s.time+(s.drainTime||0);q.appearFor=kind==='natural'?.56:kind==='cluster'?.34:.42;
 q.appearX=q.x+dx*k;q.appearY=q.y+dy*k;q.appearKind=kind;return q
}
function bubbleAppearance(s,q,reduced=false){
 const p=reduced||q.appearAt==null?1:clamp((s.time+(s.drainTime||0)-q.appearAt)/q.appearFor,0,1),u=p*p*(3-2*p);
 return {p,scale:.42+.58*u,alpha:.55+.45*u}
}
function spawnBubble(s,initial=false){
 let p,origin;for(let i=0;i<25;i++){
  const o=SOURCES[Math.floor(s.rand()*SOURCES.length)];
  const x=clamp(o.x+(s.rand()-.5)*130,24,W-24),y=clamp(o.y+(s.rand()-.5)*130,123,566);
  const c=s.rand()<.55?o.c:Math.floor(s.rand()*5);
  if(s.loom&&(y<161||y>516||(x<99&&y>298)||(x>325&&y>238&&y<426)))continue;
  if(s.planet.kind==='portal'&&s.planet.zones.some(z=>len(x-z.x,y-z.y)<z.r+15))continue;
  if(s.pegs.some(q=>len(q.x-x,q.y-y)<q.r+14)||s.bubbles.some(q=>len(q.x-x,q.y-y)<27))continue;
  p={x,y,baseX:x,baseY:y,c,phase:s.rand()*6.28,r:s.loom?15:12};origin=o;break;
 }
 if(p)s.bubbles.push(initial?p:bubbleBirth(s,p,'natural',origin));
}
function launch(s,side=s.side,echo=false,x,y,life=8){
 const left=side==='left';
 s.balls.push({x:x??(s.loom?(left?43:377):(left?19:W-19)),y:y??(s.loom?126:TOP+3),vx:(left?1:-1)*(100+s.rand()*30),vy:90,oldX:0,oldY:0,r:8,echo,life,gate:-1,rail:null,portalCD:0,envKey:'',trail:[],stuck:0,age:0,pegGap:0});
}
function start(s,side='left'){s.side=side;s.running=true;launch(s,side);}
function rollGates(s){
 if(s.reserve&&!s.reserve.closed){
  // Draw without replacement: three reserve lanes, two gold wish-energy lanes (no automatic launch).
  const lanes=Array.from({length:LANES},(_,i)=>i);
  for(let i=0;i<5;i++){const j=i+Math.floor(s.rand()*(LANES-i));[lanes[i],lanes[j]]=[lanes[j],lanes[i]]}
  s.reserve.lanes=Array(LANES).fill('normal');
  for(let i=0;i<3;i++)s.reserve.lanes[lanes[i]]='charge';
  for(let i=3;i<5;i++)s.reserve.lanes[lanes[i]]='boost';
  s.gates=s.reserve.lanes.map(x=>x==='normal'?1:3);return;
 }
 if(s.reserve)s.reserve.lanes=Array(LANES).fill('normal');
 s.gates=Array(LANES).fill(1);let count=0;while(count<3){const i=Math.floor(s.rand()*LANES);if(s.gates[i]===1){s.gates[i]=3;count++}}
}
function attachReserve(s){
 s.reserve={count:0,lanes:[],closed:false,charges:0,releases:0,spawned:0,peak:0,retired:0,signal:null};
 rollGates(s)
}
function releaseReserve(s,all=false){
 const r=s.reserve;
 if(!r||!r.count||r.closed||!s.running||s.paused||s.train||s.finished||s.time>=44)return false;
 const n=all?r.count:1,reason=all?'manual-all':'manual-one',before=r.count;
 // Debit exactly once on the input event. Queued launch never spends twice.
 r.count-=n;
 if(s.polish){
  r.signal={kind:'prepare',count:n,before,at:s.time,index:-1,reason};
  (s.releaseQueue??=[]).push({n,at:s.time+.6,index:-1,reason});return true
 }
 return burstReserve(s,n,reason,-1)
}
function burstReserve(s,n,reason,index){
 const r=s.reserve;
 // Keep eight slots available in the live-ball budget. If concurrent powers
 // have saturated it, retire only the oldest temporary echoes, never the main ball or collected fibre.
 while(s.balls.length+n+(s.balls.some(b=>!b.echo)?0:1)>26){
  const old=s.balls.filter(b=>b.echo).sort((a,b)=>b.age-a.age)[0];
  if(!old)break;s.balls=s.balls.filter(b=>b!==old);r.retired++
 }
 r.releases++;r.spawned+=n;r.signal={kind:'release',count:n,before:n,at:s.time,index,reason};
 for(let i=0;i<n;i++){
  const side=i%2?'right':'left',left=side==='left',rank=Math.floor(i/2);
  launch(s,side,true,(left?43:377)+(left?1:-1)*rank*5,126+rank*3,6);
  const b=s.balls.at(-1);b.vx=(left?1:-1)*(96+rank*29);b.vy=62+rank*25;
  b.burst=true;b.reserveEcho=true;b.dye=i%5
 }
 event(s,(reason==='final'?'末段解放':'星梭解放')+' ×'+n,W/2,TOP+84,'#ffe19c');return true
}
function closeReserve(s){
 const r=s.reserve;if(!r||r.closed)return;
 r.closed=true;r.expired=r.count;r.count=0;
 // Unused stock is not fired automatically; it expires with this round at train arrival.
 rollGates(s)
}
function reserveGate(s,index){
 const r=s.reserve;if(!r||r.closed)return;
 const type=r.lanes[index];
 if(type==='charge'){
  const before=r.count;r.count=Math.min(8,r.count+2);const n=r.count-before;
  if(n){r.charges++;r.peak=Math.max(r.peak,r.count)}
  r.signal={kind:'charge',count:n,before,at:s.time,index};
  event(s,n?'蓄星 +'+n:'蓄星已滿', (index+.5)*W/LANES,DRAIN-62,'#a8ffd1');
 }else if(type==='boost'){
  event(s,'願星加成 · 手動放球', (index+.5)*W/LANES,DRAIN-62,'#ffe19c');
 }
}
function select(s,side){s.side=side}
function manualLaunch(s,side){
 if(!s.running||s.paused||!s.train||s.finished||s.finalLaunch||s.time<TRAIN_READY||s.time>=DURATION)return false;
 s.finalLaunch=true;s.finalSide=side;s.side=side;if(s.polish)s.finalAt=s.time+.6;else launch(s,side);event(s,'最後一球！',W/2,TOP+85,'#ffe19c');return true;
}
function gateHit(s,index){
 s.gateFlash={index,kind:s.reserve?.lanes[index]||'normal',at:s.time};
 if(s.loom&&!s.reserve)Fiber.gate(s,index);
 if(s.reserve)reserveGate(s,index);
 const n=s.gates[index];s.gateHits++;if(n===3)s.brightHits++;
 s.skillEnergy=Math.min(SKILL_MAX,s.skillEnergy+n);event(s,'願星 +'+n,(index+.5)*W/LANES,DRAIN-40,n===3?'#ffd46b':'#c7d9ff');
 rollGates(s);
}
function spawnCluster(s,c,b){
 const srcs=SOURCES.filter(o=>o.c===c),source=srcs.reduce((a,o)=>Math.abs(o.y-(b.y+75))<Math.abs(a.y-(b.y+75))?o:a,srcs[0]);
 const cx0=source?(.45*source.x+.55*b.x):b.x,cy0=b.y<450?b.y+82:b.y-65;
 const candidates=[];
 for(let i=0;i<20;i++){
  const x=clamp(cx0+(s.rand()-.5)*128,46,W-46),y=clamp(cy0+(s.rand()-.5)*115,TOP+50,DRAIN-86);
  const clearance=s.pegs.reduce((m,p)=>Math.min(m,len(p.x-x,p.y-y)-p.r),100),crowding=s.bubbles.filter(q=>len(q.x-x,q.y-y)<37).length;
  candidates.push({x,y,score:clearance-.12*len(x-cx0,y-cy0)-crowding*6});
 }
 candidates.sort((a,b)=>b.score-a.score);const {x:cx,y:cy}=candidates[0],id=++s.clusterSeq,phase=s.rand()*6.28;
 // New same-color bubbles are added; never remove existing uncollected fibers.
 for(let i=0;i<7;i++){const angle=(i-1)*Math.PI/3,x=cx+(i?20*Math.cos(angle):0),y=cy+(i?20*Math.sin(angle):0);s.bubbles.push(bubbleBirth(s,{x,y,baseX:x,baseY:y,c,phase,r:10,cluster:id},'cluster',{x:cx,y:cy}));}
 event(s,NAMES[c]+'泡泡群！',cx,cy-30,COLORS[c]);
 return id;
}
function requestSkill(s){
 if(!s.running||s.paused||s.finished||s.train||s.skillEnergy<SKILL_MAX||s.skillRequested)return false;
 s.skillRequested=true;return true
}
function useSkill(s){
 const b=s.balls.find(q=>!q.echo);
 if(!s.running||s.paused||s.finished||s.train||s.skillEnergy<SKILL_MAX||!b)return false;
 s.skillEnergy=0;s.skillRequested=false;s.skillsUsed++;s.skillNotice=2.5;spawnCluster(s,s.companion,b);
 if(!s.polish)event(s,SKILLS[s.companion]+'！',W/2,TOP+66,COLORS[s.companion]);
 if(s.companion===0||s.companion===1||s.companion===3)s.fx=s.companion===1?4:5;
 else if(s.companion===2){for(let i=0,n=s.juice?Math.min(6,Math.max(0,18-s.balls.length)):6;i<n;i++){launch(s,i%2?'left':'right',true,clamp(b.x+(i-2.5)*9,10,W-10),clamp(b.y-14,TOP+10,DRAIN-20),5);const e=s.balls[s.balls.length-1];e.vx=Math.sin(i*Math.PI/3)*205;e.vy=Math.cos(i*Math.PI/3)*130;}}
 else if(s.companion===4){s.energy=5;if(s.fever>0)s.fever=Math.min(FEVER_LEN+2,s.fever+2);else charge(s,6);}
 return true;
}
function addLine(s,points){
 if(!s.running||s.finished||s.paused||s.landing>=0||(!s.fever&&s.energy<1))return false;
 const a=linePath(points,s.train?DRAIN-20:DRAIN-50);if(a.total<15||a.points.length<2)return false;
 if(!s.fever)s.energy--;s.drawn++;s.arrows.push({...a,ttl:3.5});return true;
}
function addArrow(s,x1,y1,x2,y2){return addLine(s,[{x:x1,y:y1},{x:x2,y:y2}]);}
function event(s,text,x,y,c='#fff3af'){s.events.push({text,x,y,c,ttl:1.1})}
function charge(s,n){
 if(s.fever>0)return; s.charge=Math.min(12,s.charge+n);
 if(s.charge>=12){
  s.fever=FEVER_LEN;s.charge=0;s.fevers++;
  const b=s.balls.find(b=>!b.echo);
  if(b&&!s.train&&(!s.juice||s.balls.length<17)){
   launch(s,'left',true,clamp(b.x-12,12,W-12),b.y);
   launch(s,'right',true,clamp(b.x+12,12,W-12),b.y);
  }
  event(s,'FEVER!',W/2,TOP+105,'#ffd46b');
 }
}
function takeBubble(s,q,b,quiet=false){
 const v=s.fever>0?2:1;s.colors[q.c]+=v;if(s.loom)Fiber.collect(s,q,b,v);
 const diff=q.c!==s.lastColor;s.combo=s.comboTTL>0?s.combo+1:1;s.comboTTL=3.6;s.lastColor=q.c;
 if(!quiet)event(s,'+'+v+' '+NAMES[q.c]+(s.combo>1?' · '+s.combo+'連':''),q.x,q.y,COLORS[q.c]);
 charge(s,diff?1:0);
}
function popBubble(s,q,b,direct=true){
 if(!s.bubbles.includes(q))return 0;
 const group=q.cluster?s.bubbles.filter(p=>p.cluster===q.cluster):[q];
 const set=new Set(group);s.bubbles=s.bubbles.filter(p=>!set.has(p));
 const before=s.colors[q.c];for(const p of group)takeBubble(s,p,b,group.length>1);
 if(direct&&s.juice)chainContact(s,q,b);
 if(group.length>1){s.clusterPops++;event(s,'+'+(s.colors[q.c]-before)+' '+NAMES[q.c]+'！',q.x,q.y,COLORS[q.c]);}
 return group.length;
}
// A direct main-ball contact counts once, even if a companion collects a whole cluster.
function chainContact(s,q,b){
 const j=s.juice;
 if(!j||s.train||b.echo)return;
 if(!j.streakTTL||b.guideColor!==q.c){b.guideColor=q.c;b.guideCount=0}
 b.guideCount++;
 j.streak=Math.min(3,b.guideCount);j.streakColor=q.c;j.streakTTL=1.35;
 if(b.guideCount<3)return;
 b.guideCount=0;j.streak=0;
 const before=s.colors[q.c],near=s.bubbles.filter(p=>p.c===q.c&&len(p.x-q.x,p.y-q.y)<190).slice(0,12);
 // Only actual, uncollected same-colour targets are removed; no recursive chain.
 let hits=0;
 for(const p of near){if(!s.bubbles.includes(p))continue;const g=p.cluster?s.bubbles.filter(k=>k.cluster===p.cluster):[p];
  const set=new Set(g);s.bubbles=s.bubbles.filter(k=>!set.has(k));for(const k of g)takeBubble(s,k,b,true);hits+=g.length
 }
 // A small guaranteed fibre echo means success feels rewarding even in an empty neighbourhood.
 for(let i=0;i<3;i++)takeBubble(s,{x:q.x+(i-1)*8,y:q.y,c:q.c},b,true);
 j.chains++;j.chainPops+=hits;j.banner={text:'同色共鳴  ＋'+(s.colors[q.c]-before),color:COLORS[q.c],x:q.x,y:q.y,ttl:1.7};
 event(s,'同色連鎖 ×'+(hits+3),q.x,q.y,COLORS[q.c]);charge(s,3)
}
function routePosition(s,b){
 const preferredX=clamp(b?.x??210,70,350),preferredY=(b?.y??170)<410?clamp((b?.y??170)+60,205,420):300;
 let best=null;
 for(let i=0;i<44;i++){
  const x=clamp(preferredX+(s.rand()-.5)*190,73,347),y=clamp(preferredY+(s.rand()-.5)*130,207,463);
  // A readable short diagonal or gentle arc fits within the existing 120-unit guide length.
  const ax=(s.rand()>.5?1:-1)*(.64+s.rand()*.21),ay=.62;
  const pts=[{x:x-34*ax,y:y-34*ay},{x,y},{x:x+34*ax,y:y+34*ay}];
  const gap=Math.min(...pts.map(p=>Math.min(75,...s.pegs.map(k=>len(p.x-k.x,p.y-k.y)-k.r),...s.bubbles.map(k=>len(p.x-k.x,p.y-k.y)-k.r))));
  const score=gap-.12*len(x-preferredX,y-preferredY);
  if(!best||score>best.score)best={pts,score};
 }
 return best.pts
}
function spawnRoute(s,b){
 const j=s.juice;if(!j||s.train)return false;
 const c=Math.floor(s.rand()*5),id=++j.routeID,pts=routePosition(s,b);
 for(const p of pts)s.bubbles.push(bubbleBirth(s,{...p,baseX:p.x,baseY:p.y,c,phase:id,r:13,route:id,expires:s.time+9},'route',b));
 // Two nearby same-colour neighbours visibly await the chain.
 const p=pts[1];
 for(const side of [-1,1]){
  const x=clamp(p.x+side*78,22,W-22),y=clamp(p.y+side*15,170,516);
  if(!s.bubbles.some(q=>len(x-q.x,y-q.y)<25))s.bubbles.push(bubbleBirth(s,{x,y,baseX:x,baseY:y,c,phase:id,r:12,chainNeighbour:true,expires:s.time+9},'route',p))
 }
 j.nextRoute=s.time+5.5;return true
}
function spawnKnot(s,b){
 const j=s.juice;if(!j||s.train||j.knot||!b)return false;
 const X=clamp(b.x,45,W-45),Y=b.y<420?clamp(b.y+78,200,474):285;
 let best=null;
 for(let i=0;i<38;i++){
  const x=clamp(X+(s.rand()-.5)*130,40,W-40),y=clamp(Y+(s.rand()-.5)*100,185,510);
  const gap=Math.min(60,...s.pegs.map(p=>len(x-p.x,y-p.y)-p.r),...s.bubbles.map(p=>len(x-p.x,y-p.y)-p.r));
  const score=gap-.25*len(x-X,y-Y);
  if(!best||score>best.score)best={x,y,score};
 }
 j.knot={x:best.x,y:best.y,r:21,expires:s.time+8};j.nextKnot=s.time+10.5;return true
}
function hitKnot(s,b){
 const j=s.juice,k=j?.knot;
 if(!k||b.echo||s.train||s.balls.length>=18||len(b.x-k.x,b.y-k.y)>k.r+b.r)return false;
 j.knot=null;j.bursts++;
 const n=Math.min(7,Math.max(0,18-s.balls.length));
 for(let i=0;i<n;i++){
  const a=i*Math.PI*2/7;
  launch(s,i%2?'right':'left',true,clamp(k.x+Math.cos(a)*12,12,W-12),clamp(k.y+Math.sin(a)*12,TOP+12,DRAIN-18),5.5);
  const e=s.balls.at(-1);e.vx=Math.cos(a)*200;e.vy=Math.sin(a)*160-45;e.burst=true;e.dye=i%5;
 }
 j.spawned+=n;j.banner={text:'星梭分裂！  ＋'+n+' 球',color:'#ffdb87',x:k.x,y:k.y,ttl:1.7};
 // Spawn the reward target nearby; the balls themselves still determine what is collected.
 spawnCluster(s,Math.floor(s.rand()*5),b);
 event(s,'星梭分裂！',k.x,k.y,'#ffe19c');charge(s,4);return true
}
function updateJuice(s,dt){
 const j=s.juice;if(!j||s.train)return;
 j.streakTTL=Math.max(0,j.streakTTL-dt);if(!j.streakTTL)j.streak=0;
 if(j.banner){j.banner.ttl-=dt;if(j.banner.ttl<=0)j.banner=null}
 s.bubbles=s.bubbles.filter(q=>!q.expires||q.expires>s.time);
 if(j.knot&&j.knot.expires<=s.time)j.knot=null;
 const b=s.balls.find(q=>!q.echo);
 if(b&&s.time>=j.nextRoute&&!s.bubbles.some(q=>q.route))spawnRoute(s,b);
 if(b&&s.time>=j.nextKnot&&!j.knot)spawnKnot(s,b)
}
// Small optional encounter. Independent random stream preserves the existing
// placement and reward RNG. Only the main, still-running star shuttle is eligible.
const mouseEligible=b=>!!(b&&!b.echo&&b.gate<0&&b.y<DRAIN-43&&b.age>=.2);
function attachMouse(s,seed){
 const random=rng((seed^0x7a91ce35)>>>0),planned=random()<.25,side=random()<.5?-1:1;
 s.mouse={status:planned?'waiting':'done',spawnAt:10+random()*21,side,x:side<0?76:344,y:side<0?405:323,deadline:0,changedAt:0,stolen:0};return s.mouse
}
function shooMouse(s){
 const m=s.mouse;if(!m||m.status!=='active'||!s.running||s.paused||s.train||s.finished||s.time>=m.deadline)return false;
 m.status='shoo';m.changedAt=s.time;return true
}
function tickMouse(s){
 const m=s.mouse;if(!m||m.status==='done')return;
 if(s.train||s.finished||s.time>=44){m.status='done';return}
 if(m.status==='waiting'){
  if(s.time>35){m.status='done';return}
  if(s.time>=m.spawnAt&&s.balls.some(mouseEligible)){m.status='active';m.changedAt=s.time;m.deadline=s.time+3.8}
  return
 }
 if(m.status==='active'&&s.time>=m.deadline){
  const i=s.balls.findIndex(mouseEligible);
  if(i>=0){const b=s.balls[i];m.stolen=1;m.stolenX=b.x;m.stolenY=b.y;s.balls.splice(i,1);s.relaunch=s.polish?.6:.23;s.dropToy=null;m.status='stolen'}
  else m.status='retreated';
  m.changedAt=s.time;
 }else if(['shoo','stolen','retreated'].includes(m.status)&&s.time-m.changedAt>=.85)m.status='done'
}
function beginTrain(s){
 if(s.train)return;if(s.mouse)s.mouse.status='done';if(s.reserve){s.reserve.closed=true;s.reserve.count=0;s.reserve.signal=null}s.train=true;s.skillRequested=false;s.releaseQueue=[];s.finalAt=null;if(s.juice){s.juice.knot=null;s.juice.banner=null;s.juice.streak=0;s.bubbles=s.bubbles.filter(q=>!q.route&&!q.chainNeighbour)}s.balls=[];s.arrows=[];s.relaunch=0;s.fever=0;s.fx=0;s.finalLaunch=false;
 let a=Math.floor(s.rand()*LANES),b=(a+1+Math.floor(s.rand()*(LANES-1)))%LANES;
 s.wagons[a]=3;s.wagons[b]=5;
 event(s,'星願列車到站！',W/2,DRAIN-50,'#ffe6a0');
}
function finish(s,index=-1){
 if(s.finished)return;if(s.mouse)s.mouse.status='done';s.finished=true;s.running=false;s.landing=index;s.mul=index>=0?s.wagons[index]:1;
 s.balls=[];s.arrows=[];
}
function windDirection(s,index=0){return (Math.floor(s.time/2.8)+index)%2===0?1:-1;}
function environment(s,b){
 const p=s.planet;
 if(p.kind==='slow'||p.kind==='ice'){
  const inside=p.zones.some(z=>((b.x-z.x)/z.rx)**2+((b.y-z.y)/z.ry)**2<1);
  if(inside)return {key:p.kind,scale:p.kind==='slow'?.48:1.35,ax:0};
 }
 if(p.kind==='wind'){
  const i=p.zones.findIndex(z=>b.y>=z.y&&b.y<=z.y+z.h);
  if(i>=0)return {key:'wind'+i,scale:1,ax:windDirection(s,i)*235};
 }
 return {key:'',scale:1,ax:0};
}
function moveObstacles(s){if(s.planet.kind!=='moving')return;for(const p of s.pegs)if(p.moving){p.x=p.baseX+Math.sin(s.time*p.rate+p.phase)*p.amp;p.vx=Math.cos(s.time*p.rate+p.phase)*p.amp*p.rate;}}
function tryPortal(s,b){
 if(s.planet.kind!=='portal'||b.portalCD>0||b.rail||b.gate>=0)return false;
 const portals=s.planet.zones,i=portals.findIndex(p=>len(b.x-p.x,b.y-p.y)<p.r+b.r*.5);
 if(i<0)return false;const dst=portals[1-i];b.x=dst.x;b.y=dst.y+dst.r+b.r+8;b.vy=clamp(Math.abs(b.vy),80,240);b.portalCD=1.35;b.trail=[];s.envHits++;
 event(s,'星門傳送！',dst.x,dst.y,'#c8b4ff');return true;
}
function update(s,dt){
 if(!s.running||s.paused||s.finished)return;
 // Keep the displayed clock at 00:00, but honour the final launch and let the existing ball drain.
 const remaining=Math.max(0,DURATION-s.time);
 s.time=Math.min(DURATION,s.time+dt);
 if(s.reserve&&s.time>=DURATION)s.drainTime=(s.drainTime||0)+Math.max(0,dt-remaining);
 const simNow=s.time+(s.drainTime||0);
 if(s.polish&&s.releaseQueue?.length){for(const q of s.releaseQueue.filter(q=>q.at<=s.time))burstReserve(s,q.n,q.reason,q.index);s.releaseQueue=s.releaseQueue.filter(q=>q.at>s.time)}
 if(s.polish&&s.finalAt!=null&&simNow>=s.finalAt){s.finalAt=null;launch(s,s.finalSide)}
 if(s.reserve&&s.time>=44-1e-8&&s.time<TRAIN_AT)closeReserve(s);if(s.time>=TRAIN_AT)beginTrain(s);tickMouse(s);moveObstacles(s);
 if(s.time>=DURATION&&(!s.reserve||(!s.finalLaunch||s.finalAt==null&&!s.balls.some(b=>!b.echo)))){finish(s,s.landing);return}
 if(s.gateVisuals?.length)s.gateVisuals=s.gateVisuals.filter(v=>simNow-v.at<.4);
 if(s.landing>=0)return;
 s.skillNotice=Math.max(0,s.skillNotice-dt);if(s.fever>0)s.fever=Math.max(0,s.fever-dt);s.fx=Math.max(0,s.fx-dt);for(const b of s.balls)if(b.echo)b.life-=dt;s.balls=s.balls.filter(b=>!b.echo||b.life>0);
 s.regen+=dt;if(s.regen>=1.45){s.regen-=1.45;s.energy=Math.min(5,s.energy+1)}
 s.comboTTL=Math.max(0,s.comboTTL-dt);if(!s.comboTTL)s.combo=0;
 for(const a of s.arrows)a.ttl-=dt;s.arrows=s.arrows.filter(a=>a.ttl>0);
 for(const e of s.events){e.ttl-=dt;e.y-=dt*24}s.events=s.events.filter(e=>e.ttl>0);
 updateJuice(s,dt);
 s.spawn+=dt;if(s.spawn>(s.loom?1.4:.72)){s.spawn=0;if(s.bubbles.length<(s.loom?7:12))spawnBubble(s)}
 for(const q of s.bubbles){q.x=q.baseX+Math.sin(s.time*1.6+q.phase)*4;q.y=q.baseY+Math.cos(s.time*1.2+q.phase)*5}
 for(const b of [...s.balls]){
  if(!s.balls.includes(b))continue;

  b.age+=dt;b.oldX=b.x;b.oldY=b.y;b.portalCD=Math.max(0,b.portalCD-dt);
  const env=environment(s,b),step=dt*env.scale;
  if(!b.echo&&env.key&&b.envKey!==env.key){s.envHits++;if(env.key==='slow')event(s,'緩速',b.x,b.y,'#f1bce8');else if(env.key==='ice')event(s,'冰域加速',b.x,b.y,'#b0ebff');else if(env.key.startsWith('wind'))event(s,'星風',b.x,b.y,'#ffd3a0');}
  b.envKey=env.key;
  if(b.rail){
   const tangent=samplePath(b.rail.path,b.rail.pos);const travel=tangent?clamp(280+115*tangent.uy,165,330):280;
   b.rail.pos=Math.min(b.rail.path.total,b.rail.pos+travel*step);const p=samplePath(b.rail.path,b.rail.pos);
   if(p){b.x=p.x;b.y=p.y;b.vx=p.ux*travel;b.vy=p.uy<0?Math.max(-135,p.uy*travel):p.uy*travel;}
   if(b.rail.pos>=b.rail.path.total-.0001)b.rail=null;
  }else{
  b.vy+=380*step;b.vx+=env.ax*step;
  if(s.polish&&!s.train&&b.gate<0){
   let nearest=null,best=Infinity;for(const q of s.bubbles){const d=len(q.x-b.x,q.y-b.y),range=b.r+q.r+15;if(d<range&&d>0.01&&d<best){best=d;nearest=q}}
   if(nearest){const a=110*clamp((b.r+nearest.r+15-best)/15,0,1);b.vx+=(nearest.x-b.x)/best*a*step;b.vy+=(nearest.y-b.y)/best*a*step}
  }
  const speed=len(b.vx,b.vy),max=env.key==='ice'?410:(s.fever?365:330);if(speed>max){b.vx*=max/speed;b.vy*=max/speed}
  b.x+=b.vx*step;b.y+=b.vy*step;
  if(b.x<b.r){b.x=b.r;b.vx=Math.abs(b.vx)*.94}
  if(b.x>W-b.r){b.x=W-b.r;b.vx=-Math.abs(b.vx)*.94}
  if(b.y<TOP+b.r){b.y=TOP+b.r;b.vy=Math.abs(b.vy)}
  b.escape=Math.max(0,(b.escape||0)-dt);
  if(!b.escape)for(const p of s.pegs){
   if(!b.echo&&s.companion===1&&s.fx>0)break;
   const dx=b.x-p.x,dy=b.y-p.y,d=len(dx,dy),r=b.r+p.r;
   if(d<r){
    const nx=d>.0001?dx/d:0,ny=d>.0001?dy/d:-1,dot=(b.vx-(p.vx||0))*nx+b.vy*ny;
    b.x=p.x+nx*(r+.2);b.y=p.y+ny*(r+.2);
    if(dot<0){const rebound=env.key==='ice'?2.02:1.86;b.vx-=rebound*dot*nx;b.vy-=rebound*dot*ny;b.vx+=(s.rand()-.5)*19;if(p.moving&&!b.echo){s.envHits++;event(s,'移動木樁',b.x,b.y,'#b4e5a2');}}
   }
  }
  tryPortal(s,b);
  if(!b.echo)for(let i=s.arrows.length-1;i>=0;i--){
   const a=s.arrows[i],hit=closestPath(b.x,b.y,a);
   if(hit&&hit.dist<b.r+8&&b.gate<0){
    b.rail={path:a,pos:hit.offset};b.x=hit.x;b.y=hit.y;
    s.arrows.splice(i,1);s.hits++;event(s,'沿線滑行！',b.x,b.y,'#a8fff5');charge(s,3);break;
   }
  }
  } // free fall / line-follow branch
  if(s.juice)hitKnot(s,b);
  for(const q of [...s.bubbles]){
   if(!s.bubbles.includes(q))continue;
   if(len(b.x-q.x,b.y-q.y)<b.r+q.r+(!b.echo&&s.companion===0&&s.fx>0?65:0)){
    const n=popBubble(s,q,b);
    if(n&&!b.echo&&s.companion===3&&s.fx>0){
     const near=s.bubbles.filter(p=>len(p.x-q.x,p.y-q.y)<83).slice(0,7);
     let count=0;for(const p of near)count+=popBubble(s,p,b,false);
     if(count)event(s,'連鎖 ×'+(count+n),q.x,q.y,'#d4a5ff');
    }
   }
  }
  if(!s.train&&b.y>DRAIN-43){
   if(b.gate<0)b.gate=clamp(Math.floor(b.x/(W/LANES)),0,LANES-1);
   const gx=(b.gate+.5)*W/LANES;b.x+=(gx-b.x)*Math.min(1,dt*23);b.vx=0;b.vy=Math.max(105,b.vy);
  }
  // The illustrated wagon mouth is at y=610, with its seat at y=631.
  // Lock the lane at the mouth; do not settle until the ball is inside the wagon.
  if(s.train&&s.reserve&&!b.echo&&b.y>=DRAIN){
   if(b.gate<0)b.gate=clamp(Math.floor(b.x/(W/LANES)),0,LANES-1);
   const gx=(b.gate+.5)*W/LANES;b.x+=(gx-b.x)*Math.min(1,dt*23);b.rail=null;b.vx=0;b.vy=Math.max(105,b.vy)
  }
  if(b.y>(s.train&&s.reserve&&!b.echo?TRAIN_CAPTURE:DRAIN)){
   // A visual tail only: the ball is removed and scored exactly as before.
   (s.gateVisuals??=[]).push({x:b.x,y:b.y,index:b.gate>=0?b.gate:clamp(Math.floor(b.x/(W/LANES)),0,LANES-1),train:s.train,echo:b.echo,at:simNow});
   if(s.gateVisuals.length>24)s.gateVisuals.shift();
   s.balls=s.balls.filter(q=>q!==b);
   if(!b.echo){
    const ix=b.gate>=0?b.gate:clamp(Math.floor(b.x/(W/LANES)),0,LANES-1);
    if(s.train){if(s.finalLaunch&&s.time>=TRAIN_READY){if(!s.loom||s.reserve){s.gateFlash={index:ix,kind:'train',at:s.time};finish(s,ix);}
     else{s.landing=ix;s.mul=s.wagons[ix];s.arrows=[];s.events=[]}
     break;}}
    else{if(s.polish)s.dropToy={x:b.x,y:542,at:s.time};gateHit(s,ix);s.relaunch=s.polish?.6:s.skillEnergy>=SKILL_MAX?0:.23;}
   }
  }
  if(!s.finished&&s.balls.includes(b)){
   if(len(b.vx,b.vy)<32)b.stuck+=dt;else b.stuck=0;
   // Detect repeated rebounds in a small pocket even when speed never drops.
   if(!b.anchor||b.rail||len(b.x-b.anchor.x,b.y-b.anchor.y)>38)b.anchor={x:b.x,y:b.y,t:simNow};
   if(!b.rail&&simNow-b.anchor.t>1.6){
    b.anchor=null;b.vx=b.x<W/2?120:-120;b.vy=160;b.escape=.42;b.stuck=0;
   }
   if(!b.rail&&(b.stuck>.6||b.age>13)){b.vx=(s.rand()<.5?-1:1)*145;b.vy=140;b.stuck=0;b.age=0;}
   if(!b.trail.length||len(b.x-b.trail[0].x,b.y-b.trail[0].y)>10){b.trail.unshift({x:b.x,y:b.y});b.trail.length=Math.min(b.trail.length,10)}
  }
 }
 if(!s.finished&&!s.train&&!s.balls.some(b=>!b.echo)){s.relaunch-=dt;if(s.relaunch<=0)launch(s,s.side)}
 if(!s.finished&&!s.train&&s.skillEnergy>=SKILL_MAX&&(!(s.polish&&s.reserve)||s.skillRequested))useSkill(s);
}
return {W,H,FIELD_H,FIELD_UPPER,TOP,DRAIN,TRAIN_CAPTURE,DT,DURATION,TRAIN_AT,TRAIN_READY,LANES,SKILL_MAX,LINE_MAX,COLORS,NAMES,SKILLS,SKILL_DESC,PLANETS,SOURCES,bubbleBirth,bubbleAppearance,environment,moveObstacles,windDirection,tryPortal,create,start,attachReserve,releaseReserve,closeReserve,select,manualLaunch,requestSkill,useSkill,gateHit,addArrow,addLine,linePath,closestPath,samplePath,spawnCluster,popBubble,update,launch,finish,beginTrain,attachMouse,shooMouse,tickMouse,mouseEligible,distanceSegment,takeBubble,charge,spawnRoute,spawnKnot,hitKnot,chainContact};
})();
