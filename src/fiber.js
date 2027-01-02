// The automatic spinning shelf runs concurrently with Engine.time.
const Fiber=(()=>{
 const goal=20;
 const count=a=>a.reduce((p,n)=>p+n,0);
 const limit=x=>Math.min(1,Math.max(0,x));
 function attach(s,seed,reserve=false){
  s.juice={nextRoute:.35,nextKnot:3.2,routeID:0,streak:0,streakColor:0,streakTTL:0,chains:0,chainPops:0,bursts:0,spawned:0,knot:null,banner:null};
  const random=stream(seed^0x492b183),l=s.loom={
   random,rounds:0,applied:0,bonus:[0,0,0,0,0],pending:[],
   pushes:0,lastFever:0,board:null,flashes:[],age:0,cycles:0,chains:0,peak:0,notice:0,lastBonus:0
  };
  // The six balls on the edge are the six potential rewards, independent of animation.
  l.stock=Array.from({length:27},()=>Math.floor(random()*5));
  s.pegs=s.pegs.filter(q=>q.y>167&&q.y<525&&
    !(q.x<103&&q.y>432)&&!(q.x<97&&q.y>284&&q.y<385)&&
    !(q.x>324&&q.y>321&&q.y<429)&&!(q.x>362&&q.y>228&&q.y<310));
  
  if(reserve)Engine.attachReserve(s);
  s.bubbles=[];
  const first=[[90,199,2],[330,199,0],[208,225,1],[140,334,4],[298,338,3],[179,487,2],[319,466,0]];
  for(let [x,y,c] of first){
   let best=-Infinity,X=x,Y=y;
   for(let j=0;j<26;j++){
    const a=x+(random()-.5)*64,b=y+(random()-.5)*50;
    let gap=Math.min(65,...[...s.pegs,...s.bubbles,...(s.planet.kind==='portal'?s.planet.zones:[])].map(q=>Math.hypot(q.x-a,q.y-b)));
    let score=gap-.38*Math.hypot(x-a,y-b);
    if(score>best){X=a;Y=b;best=score}
   }
   s.bubbles.push({x:X,y:Y,baseX:X,baseY:Y,c,phase:random()*6.28,r:15})
  }
 }
 function collect(s,q,b,n){
  const l=s.loom;
  if(!l)return;
  l.flashes.push({x:q.x,y:q.y,c:q.c,born:s.time});
  if(l.flashes.length>16)l.flashes.shift();
  b.dye=q.c;
  if(s.reserve)return; // active reservoir credits only real collected fibre
  for(let k=0;k<n;k++)l.pending.push({color:q.c,gate:-1})
 }
 function gate(s,index){
  if(!s.loom)return;
  const l=s.loom;
  for(const v of l.pending)if(v.gate<0)v.gate=index;
 }
 function checkpoint(s){
  const l=s.loom;
  if(s.reserve||!l||l.board||!l.pending.length||(!s.running&&!s.finished))return false;
  if(!s.finished&&!s.train&&l.pending.length<4&&l.age<2.5&&s.fevers===l.lastFever)return false;
  const fever=s.fever>0||s.fevers>l.lastFever;
  const list=l.pending.splice(0);
  for(const q of list)if(q.gate<0)q.gate=Math.max(0,Math.min(11,Math.floor((s.balls[0]?.x??210)/35)));
  l.rounds++;l.lastFever=s.fevers;l.age=0;
  const drops=[];
  for(const q of list){
   const other=drops.length<6?null:drops.find(a=>a.color===q.color);
   if(other)other.n++;else drops.push({...q,n:1})
  }
  // A single reward allocation per cycle. The edge of the shelf always moves down.
  const n=Math.min(6,(fever?4:2)+Math.floor(l.random()*3));
  const off=[0,1,2,3,4,5].slice(0,n);
  l.board={fever,drops,clock:0,phase:'drop',off,stock:l.stock.slice(),bonus:n,start:0};
  return true
 }
 function passed(s){return (s.receipt?.total??0)>=goal}
 function advance(s,dt){
  const l=s.loom;if(!l||s.reserve)return '';
  l.age+=dt;l.notice=Math.max(0,l.notice-dt);
  if(!l.board&&checkpoint(s))return 'drop';
  const b=l.board;if(!b)return '';
  b.clock+=dt;
  if(b.phase==='drop'&&b.clock>(b.fever?.38:.65)){
   b.phase='push';b.clock=0;return 'push'
  }
  if(b.phase==='push'&&b.clock>(b.fever?.42:.70)){
   for(const i of b.off){const c=b.stock[i];l.bonus[c]++;s.colors[c]++}
   l.pushes++;l.lastBonus=b.bonus;l.peak=Math.max(l.peak,b.bonus);l.notice=1.2;
   const keep=b.stock.filter((_,i)=>!b.off.includes(i));
   // The collected wool enters the rear of the existing shelf. Preserve all paid bonuses.
   const added=b.drops.flatMap(q=>Array(q.n).fill(q.color));
   l.stock=[...keep,...added].slice(0,27);
   while(l.stock.length<27)l.stock.push(Math.floor(l.random()*5));
   b.phase='spool';b.clock=0;return 'award'
  }
  if(b.phase==='spool'&&b.clock>(b.fever?.55:.80)){l.board=null;return 'end'}
  return ''
 }
 return {goal,count,passed,attach,collect,gate,checkpoint,advance}
})();
