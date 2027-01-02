// Coordinates are in table units. All motion, impacts and scoring use the same fixed tick.

const traits=['毛色','花紋','星色','瞳色','個性'],inks=['#ff827c','#67dbbc','#ffd057','#94dfff','#d9a2ff'];
const STEP=1/240,BR=13,CX=220,rails=[[29,505,106,608],[411,505,334,608]];
let tapTime=[0,0],pegs=[],pad=[0,0],held=[false,false],orb=null,power=0,locked=false,puffs=[],notes=[],bgCanvas,gameTime=0;
function layout(p){
 if(p===firstPlanet){
  pegs=sites.map(a=>[a.x,a.y,a.r,a.fiber]).concat(village.blooms.map(([x,y,r])=>[x,y,r,-1]));
  return
 }
 const [i,j,m]=[[0,0,0],[12,13,-5],[-12,-9,8],[10,-14,1],[-9,16,-4],[19,-3,10]][p];
 pegs=[[115+i,185+j,31,0],[325-i,185+j,31,0],[CX,285+m,42,2],[102-i/2,388-j,32,1],[338+i/2,388-j,32,4],[CX,470+m,26,3]];
 for(let [x,y,r=7] of [[220,135,9],[58,265],[382,265],[124,275],[316,275],[169,365],[271,365],[60,463],[380,463],[132,473],[308,473],[167,526],[273,526],[220,564,8]])pegs.push([x,y,r,-1]);
}
function flipper(i,lift=pad[i]){
 let s=i?-1:1,x=CX-114*s,a=.407-lift*.96;
 return [x,608,x+s*91*cos(a),608+91*sin(a)]
}
// The first page reserves space for the spring and the paper tab below it.
function launchSeat(world,load){return (world===firstPlanet?546:583)+load*50}
function spawn(world,power){
 return {shuttle:world===firstPlanet?newFlight():null,x:446,y:launchSeat(world,power),vx:0,vy:0,slow:0,fly:0,age:0,world,power,genes:[0,0,0,0,0],wait:[],wind:2,nudge:0,portal:0,trail:[],score:0,combo:0,peak:0,charged:0,returns:0,last:-5,flip:[0,0],rot:0,rescue:true,reverse:false,sample:[0,0],unstick:0}
}
function boom(x,y,color,n=10){
 for(let i=0;i<n;i++){let a=Math.random()*TAU,v=Math.random()*131+28;puffs.push({x,y,u:sin(a)*v,v:cos(a)*v-48,c:color,t:.38+Math.random()*.28})}
 if(puffs.length>150)puffs.splice(0,puffs.length-150)
}
function popupScore(x,y,label,color='#fff1a0'){notes.push({x,y,label,color,t:.84});if(notes.length>8)notes.shift()}
const kinds=b=>b.genes.filter(Boolean).length;
function hit(b,k,g,x,y){
 if((b.wait[k]||0)>b.age)return;
 b.wait[k]=b.age+(g<0?.19:.24);
 b.combo=b.age-b.last<(b.shuttle?1.1:1.48)?Math.min(99,b.combo+1):1;b.last=b.age;
 b.peak=Math.max(b.combo,b.peak);
 const mult=Math.min(5,1+Math.floor(b.combo/(b.shuttle?4:3)));
 if(b.shuttle)return scoreThread(b,k,g,x,y,mult*(g<0?25:100));
 let points=mult*(g<0?25:g===2?200:100);
 if(g>=0){
  if(b.charged>b.age){
   b.returns++;b.charged=0;points+=600;
   popupScore(CX,554,b.returns<=3?'星願回擊　星塵毛 +1':'星願回擊 +600','#a5fff1');
   fx('confirmation_002',.25,1.45);boom(x,y,'#b8ffee',20)
  }
  const prev=kinds(b),inc=i=>b.genes[i]=Math.min(99,b.genes[i]+1);
  inc(g);if(b.world===5)inc((g+1)%5);
  const count=kinds(b);
  if(prev<3&&count>=3)popupScore(CX,420,'毛球 +1','#fff1bc');
  if(prev<5&&count===5){points+=1500;popupScore(CX,221,'五星連線 +1,500','#fff6c1');boom(CX,230,'#fff2c0',30)}
  boom(x,y,inks[g],14);fx(['drop_002','bong_001','glass_001','select_003','pluck_001'][g],.46,.99+mult*.055);
 }else{fx('pluck_001',.26,1+mult*.08);boom(x,y,'#ffda7d',5)}
 b.score+=points;popupScore(x,y-(g<0?12:30),'+'+points.toLocaleString('en-US'),g<0?'#fff5ca':'#fff');
 updateScore(b);
}
// Resolve a moving bat in its contact frame. The tip travels faster than the hinge.
function capsule(b,line,r,bounce,i=-1,spin=0){
 let [x,y,X,Y]=line,dx=X-x,dy=Y-y,t=sat(((b.x-x)*dx+(b.y-y)*dy)/(dx*dx+dy*dy));
 let u=b.x-x-t*dx,v=b.y-y-t*dy,d=Math.hypot(u,v);
 if(d>=r||!d)return;
 u/=d;v/=d;b.x+=u*(r-d);b.y+=v*(r-d);
 let vn=u*b.vx+v*b.vy;
 if(i>=0&&spin>0&&v<-.12&&b.age>b.flip[i]){
  let lift=(395+394*t)*(b.world===3?1.09:1),s=i?-1:1;
  b.vx=clamp(.26*b.vx+u*354+s*(.78-t)*227,-470,470);
  b.vy=-Math.max(lift,Math.abs(b.vy)*.86);b.flip[i]=b.age+.12;b.charged=b.age+1.85;if(b.shuttle)b.shuttle.flips++;
  boom(b.x,b.y,'#ffe89c',6);updateScore(b);fx('switch_002',.36,1.35);
 }else if(vn<0){b.vx-=(1+bounce)*vn*u;b.vy-=(1+bounce)*vn*v}
}
// Inspect travel every 125 ms in simulation time. Detect small traps and periodic orbits.
function watchTravel(b){
 const f=b.shuttle;
 if(f.draw||b.fly<1||b.age<(f.sampleAt||0))return;
 f.sampleAt=b.age+.125;
 const trail=f.track||(f.track=[]);
 trail.push([b.x,b.y]);if(trail.length>36)trail.shift();
 if(trail.length<12)return;
 const near=(a,c,d)=>Math.hypot(a[0]-c[0],a[1]-c[1])<d;
 const confined=trail.slice(-12).every(a=>near(a,trail.at(-1),39));
 let loop=false;
 for(let k=3;k<=12&&trail.length>=3*k&&!loop;k++){
  loop=true;
  for(let j=1;j<=2*k;j++)if(!near(trail.at(-j),trail.at(-j-k),16)){loop=false;break}
 }
 if(confined||loop)f.trapped=(f.trapped||1.375)+.125;
 else if(!f.trapped||f.trapped<1.5||trail.slice(-8).every(a=>!near(a,f.anchor,68)))f.trapped=0;
 if(!f.trapped){f.stage=0;return}
 const stage=f.stage||0;
 if(f.trapped<[1.5,2.5,4,6][stage])return;
 if(!stage)f.anchor=trail.at(-1);
 const dir=b.x<CX?1:-1;
 b.vx=dir*[90,184,257,93][stage];b.vy=[-150,-250,-410,125][stage];
 if(stage===3){
  b.x=CX;b.y=69;f.track=[];f.trapped=0;b.trail.length=0
 }
 f.stage=(stage+1)%4;
 if(orb===b){
  boom(b.x,b.y,'#fff6ab',8+stage*3);fx('open_002',.3);
  popupScore(clamp(b.x,95,370),b.y-20,stage===3?'星光引路':'微風吹拂')
 }
}
function windReady(b){
 if(!b||b.fly<1||!b.wind||b.nudge>0||b.shuttle?.draw)return false;
 const mill=sites.find(p=>p.art==='mill');
 return Math.hypot(b.x-mill.x,b.y-mill.y)<154
}
const fullShuttle=f=>f.earned+(f.stake?0:f.extra)>=village.limit;
function step(b,h,spin){
 if(b.shuttle?.draw){spinLamps(b,h);return !b.shuttle.draw&&fullShuttle(b.shuttle)}
 let p=b.world;
 if(b.fly<1){
  b.fly=Math.min(1,b.fly+h*(1.14+.59*b.power));let t=b.fly;
  if(t<.57){b.x=446;b.y=mix(launchSeat(b.world,b.power),193,t/.57)}
  else{let a=(t-.57)/.43*PI/2;b.x=250+196*cos(a);b.y=193-138*sin(a)}
  if(t===1){b.vx=-137-392*b.power;b.vy=15+72*(1-b.power)}
  b.rot-=h*10;return false
 }
 b.age+=h;b.nudge-=h;b.portal-=h;
 let rev=p===4&&b.age%5.6>4.48;
 if(rev!==b.reverse){b.reverse=rev;popupScore(CX,235,rev?'重力反轉 ↑':'重力恢復 ↓')}
 let gravity=rev?-615:p===1?486:627,loss=Math.exp(-(p===3?.019:.088)*h);
 b.vy=(b.vy+gravity*h)*loss;b.vx*=loss;
 b.rot+=h*(b.vx*.032+2);b.x+=b.vx*h;b.y+=b.vy*h;
 if(b.x<43){b.x=43;b.vx=Math.abs(b.vx)*.88}
 if(b.x>397){b.x=397;b.vx=-Math.abs(b.vx)*.88}
 // Elliptical canopy, tangent-continuous reflection at the top.
 let a=(b.x-250)/207,dy=Math.sqrt(Math.max(.001,1-a*a)),roof=193-148*dy;
 if(b.y<roof){
  b.y=roof;let nx=-148*a/(207*dy),l=Math.hypot(nx,1),dot=(nx*b.vx+b.vy)/l;
  if(dot<0){b.vx-=1.83*dot*nx/l;b.vy-=1.83*dot/l}
 }
 for(let k=0;k<pegs.length;k++){
   let [x,y,r,g]=pegs[k],u=b.x-x,v=b.y-y,d=Math.hypot(u,v)||.01;
   if(d>=r+BR)continue;
   u/=d;v/=d;b.x=x+u*(r+BR);b.y=y+v*(r+BR);
   let vn=u*b.vx+v*b.vy;
   if(vn>=0)continue;
   let impulse=-vn+(g<0?Math.max(57,-vn*.85):Math.min(560,Math.max(214,-vn*1.04+87)));
   b.vx+=impulse*u+sin(b.age*51+k)*24;b.vy+=impulse*v;
   if(p===1&&g===0){b.vx*=.70;b.vy*=.72}
   hit(b,k,g,x,y)
 }
 if(p===2&&b.portal<=0&&Math.abs(b.y-321)<22&&(b.x<67||b.x>373)){
  boom(b.x,b.y,'#c49afe');b.x=b.x<CX?369:71;b.vx=b.x<CX?195:-195;b.portal=1;hit(b,27,3,b.x,b.y)
 }
 for(let i=0;i<2;i++){
  capsule(b,rails[i],BR+10,.64);
  capsule(b,flipper(i),BR+13,.42,i,spin[i])
 }
 let speed=Math.hypot(b.vx,b.vy);if(speed>908){b.vx*=908/speed;b.vy*=908/speed}
 if(b.shuttle)watchTravel(b);
 else{
 if(speed<49)b.slow+=h;else b.slow=0;
 if(b.slow>.49){b.vx=b.x>CX?-132:132;b.vy=-192;b.slow=0}
 if(b.age>b.unstick){
  if(Math.hypot(b.x-b.sample[0],b.y-b.sample[1])<9&&speed<105){b.vy=-290;b.vx=b.x>CX?-185:185}
  b.sample=[b.x,b.y];b.unstick=b.age+1.3
 }
 }
 if(b.charged&&b.charged<=b.age){b.charged=0;updateScore(b)}
 if(b.age-b.last>(b.shuttle?1.1:1.48)&&b.combo){b.combo=0;updateScore(b)}
 if(b.y>671&&b.rescue&&b.age<4){
   b.rescue=false;b.vy=-638;b.vx=(b.x<CX?1:-1)*155;b.y=571;
   popupScore(CX,540,'貓掌救援！');boom(CX,606,'#ffcf7a',19);fx('bong_001',.48,1.28)
 }
 return !b.shuttle?.draw&&(b.y>687||b.shuttle&&fullShuttle(b.shuttle))
}
function tickPinball(){
 let spin=[0,0];
 for(let i=0;i<2;i++){
  let before=pad[i];pad[i]=sat(before+(held[i]||tapTime[i]>0?13:-9)*STEP);tapTime[i]=Math.max(0,tapTime[i]-STEP);spin[i]=pad[i]-before
 }
 if(orb&&step(orb,STEP,spin))settle()
}
function nudge(){
 if(!orb||orb.shuttle?.draw||orb.fly<1||!orb.wind||orb.nudge>0)return;
 orb.vx+=(orb.x<CX?1:-1)*224;orb.vy=-437;orb.wind--;orb.nudge=.58;fx('open_002',.59);boom(orb.x,orb.y,'#aaf5ff',18);updateScore(orb)
}
