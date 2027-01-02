function companionThrowPose(drop,side,time){
 const age=time-drop.at,play=age>=0&&age<.595;
 if(!play)return {play:false,age,x:52};
 const travel=sm(sat(age/.19)),back=sm(sat((age-.30)/.30));
 const x=mix(mix(52,clamp(drop.x,52,368),travel),52,back);
 const grab=sm(sat(age/.24)),throwP=sm(sat((age-.31)/.285)),throwX=side==='left'?43:377;
 return {play,age,x,grab,throwP,bx:age<.31?mix(drop.x,x+15,grab):mix(drop.x+15,throwX,throwP),by:age<.31?mix(drop.y??542,518,grab):mix(518,126,throwP)-64*Math.sin(Math.PI*throwP)}
}
// Scenery is cached on a second canvas. Coordinates, collisions and clock belong to Engine.
function creekArt(){
 const fiber=new Image(),ground=new Image(),image=new Image(),bg=$('valley'),cv=$('current'),smallMotion={get matches(){return effectsReduced()}};
 const cream='#fff0d2',gold='#ffda91',mist='#e5d9e7',palette=['#b7e2f9','#c1e5bc','#ffc6ca','#e0c9ff','#ffe1a4'];
 let feltCached=false,k=1,portX=32,ready=false,levelHeight=Engine.FIELD_H,upperHeight=Engine.FIELD_UPPER;
 const brush=(g,id,x,y,w,h,angle=0,alpha=1)=>{
  const [u,v,a,b]=creekFrames[id];h=h||Math.abs(w)*b/a;
  if(alpha!==1||angle||w<0){
   g.save();g.translate(x,y);g.rotate(angle);g.globalAlpha*=alpha;
   if(w<0)g.scale(-1,1);
   g.drawImage(image,u,v,a,b,-Math.abs(w)/2,-h/2,Math.abs(w),h);g.restore()
  }else g.drawImage(image,u,v,a,b,x-w/2,y-h/2,w,h)
 };
 function stamp(id){
  const [x,y,w,h]=creekFrames[id],c=document.createElement('canvas');c.width=w;c.height=h;
  c.getContext('2d').drawImage(image,x,y,w,h,0,0,w,h);return c
 }
 const birthArt={stone:new Image(),stroke:new Image()};
 const mouseImages=Object.fromEntries(['idle','run','carry','flee'].map(p=>[p,new Image()]));
 const sweet=new Image();let sweetRequested=false,sweetFailed=false,lastLayout=null;
 const icons=[],felt=makeCascade(fiber,ground,brush,label,birthArt),stampPart=felt.pic;
 function load(cb){
  let pending=5;
  birthArt.stone.onload=birthArt.stroke.onload=fiber.onload=image.onload=ground.onload=()=>{
   if(--pending)return;
   for(let i=0;i<5;i++)icons.push(stamp('orb'+i).toDataURL());
   for(const part of ['paper','night'])document.body.style.setProperty('--creek-'+part,'url('+stamp(part).toDataURL()+')');
   ready=true;cb()
  };
  fiber.src='./assets/images/fiber.webp';ground.src='./assets/images/felt.webp';
  fiber.onerror=ground.onerror=image.onerror=()=>{$('loadingCreek').innerHTML='找不到溪谷圖集，請重新解壓縮完整檔案。'};
  image.src='./assets/images/creek.webp';for(const [pose,im] of Object.entries(mouseImages))im.src='./assets/images/mouse-'+pose+'.webp';birthArt.stone.src='./assets/images/birth-stone.webp';birthArt.stroke.src='./assets/images/birth-stroke.webp'
 }
 function label(g,v,x,y,sz=14,color=cream,align='center',maxW=420){
  g.save();g.textAlign=align;g.textBaseline='middle';
  g.font='700 '+Math.max(sz,12.7/k)+'px MewlumiRound,"PingFang TC",sans-serif';
  g.lineWidth=3.4;g.strokeStyle='#302133bd';g.strokeText(v,x,y,maxW);g.fillStyle=color;g.fillText(v,x,y,maxW);g.restore()
 }
 // Match backing pixels so the static pass can be copied without filtering.
 const plate=document.createElement('canvas');
 function layout({w,h,x,y,scale,dpr,seed,levelHeight:height=Engine.FIELD_H,upperHeight:upper=Engine.FIELD_UPPER,planetIndex=0}){
  lastLayout={w,h,x,y,scale,dpr,seed,levelHeight:height,upperHeight:upper,planetIndex};
  levelHeight=height;upperHeight=upper;
  k=scale;portX=Math.max(36,32/k);
  cv.width=Math.round(420*k*dpr);cv.height=Math.round(levelHeight*k*dpr);
  bg.width=Math.round(w*dpr);bg.height=Math.round(h*dpr);
  if(!ready)return;
  const g=art(bg,w,h);
  if(planetIndex===0||!feltCached){felt.cache(seed);feltCached=true;}
  if(planetIndex===1&&!sweetRequested){sweetRequested=true;sweet.onload=()=>{if(lastLayout?.planetIndex===1&&page==='pin'&&st.world===1){layout(lastLayout);syncFrames()}};sweet.onerror=()=>{sweetFailed=true};sweet.src='./assets/images/sweet-dream.webp'}
  plate.width=cv.width;plate.height=Math.ceil(cv.height*upperHeight/levelHeight);
  const still=art(plate,420,690);
  still.setTransform(cv.width/420,0,0,cv.height*upperHeight/(levelHeight*690),0,0);
  if(planetIndex===0)felt.backdrop(still,0);else if(planetIndex===1&&sweet.naturalWidth)still.drawImage(sweet,0,0,420,690);else planetPaper(still,planetIndex,seed);
  // Fill safe areas with an out-of-focus extension of the current set.
  const m=Math.max(w/420,h/levelHeight)*1.12;
  g.fillStyle=planetIndex===2?'#222d4b':planetIndex===1?'#9e655d':'#443627';g.fillRect(0,0,w,h);
  g.save();g.filter='blur('+Math.round(18*dpr)+'px)';g.globalAlpha=.66;
  if(planetIndex===0)g.drawImage(ground,w/2-m*210,h/2-m*415,m*420,m*1740);else g.drawImage(plate,w/2-m*210,h/2-m*345,m*420,m*690);g.restore();
  // Extend the forest beyond the touch area, even on tall devices with a notch.
  g.save();g.translate(x,y);g.scale(k,k);
  const above=y/k,below=(h-y)/k-levelHeight;
  g.shadowColor='#100c1288';g.shadowBlur=7;g.shadowOffsetY=4;
  function edges(d,bottom){
   if(d<=1)return;
   g.save();
   if(bottom){g.translate(420,levelHeight);g.rotate(Math.PI)}
   const grad=g.createLinearGradient(0,-d,0,14);
   grad.addColorStop(0,'#2a291f');grad.addColorStop(.82,'#28202a');grad.addColorStop(1,'#2d1f2888');
   g.fillStyle=grad;g.fillRect(-2,-d-4,424,d+18);
   // Felt foliage cut from the storyboard, drawn once per layout.
   for(let j=0;j<5;j++){
    const cx=j*114-13,cy=-d*.39-47+Math.sin(j*5)*13;
    stampPart(g,'bush',cx,cy,j%2?196:-184,.13*Math.cos(j));
   }
   g.shadowBlur=2;
   for(let j=0;j<4;j++){
    stampPart(g,'leaves',56+106*j,-d-2+Math.min(20,d*.15),j%2?-181:175,.07*Math.sin(j*8));
   }
   for(let j=0;j<22;j++){
    const px=j*167%416,py=-d*(.13+(j*13%23)/27);
    brush(g,'twinkle',px,py,j%5?3:9,0,.27,.68)
   }
   for(const j of [0,1]){
    stampPart(g,'leaves',j?400:20,-d*.57,j?-161:161,j?.7:-.7);
    if(d>44)stampPart(g,'flower',j?366:36,-d*.56,29,.23)
   }
   g.restore()
  }
  if(planetIndex===0){edges(above,false);edges(below,true)}g.restore()
 }
 // One organic paper set per destination; no per-frame texture composition.
 function planetPaper(g,p,seed){
  const r=stream(seed^0x439e7e),night=p===2;
  g.fillStyle=stops(g,0,690,night?['#242947','#3e5970','#496d72','#284859']:['#c99fbc','#f3bfbe','#e8b58c','#c38964']);g.fillRect(0,0,420,690);
  if(night){glow(g,210,62,115,'#a7d6ed6a');oval(g,210,62,34,34,'#fcf2c2');oval(g,226,47,33,33,'#323d5e')}
  for(let row=0;row<4;row++){
   const c=(night?['#445875','#426977','#4d7574','#3e6769']:['#ce9ca4','#e6ad99','#e7b882','#c9946c'])[row];
   g.save();g.shadowColor='#151f3560';g.shadowOffsetY=5;g.shadowBlur=7;
   g.beginPath();g.moveTo(0,690);
   for(let x=0;x<=420;x+=6)g.lineTo(x,110+row*45+Math.sin(x*.018+row*1.7)*24);
   g.lineTo(420,690);g.closePath();g.fillStyle=c;g.fill();g.restore()
  }
  // Woven low-contrast grain drawn only into the cached canvas; seeded edge foliage.
  for(let i=0;i<3200;i++){const x=r()*420,y=r()*690;bar(g,x,y,x+2+r()*3,y+r()*2,.65,night?(i%2?'#b3d7c419':'#172b4e22'):'#ffe5b429')}
  if(night){
   const river='M210 115Q172 199 241 254T185 369T225 504T192 687';for(const [w,c] of [[84,'#264b65'],[76,'#527e93'],[66,'#89b8bd'],[3,'#d9e7d366']])path(g,river,null,c,w);
  }
  for(let side of [-1,1])for(let i=0;i<11;i++){
   const x=210+side*(177+r()*29),y=118+i*50+r()*19;
   g.save();g.shadowColor='#182c3566';g.shadowOffsetY=4;g.shadowBlur=4;
   if(night){pine(g,x,y,40+r()*55,i%2?'#314b59':'#355f64','#263b50',false);pine(g,x+side*16,y+27,24+r()*33,'#537d75','#284959',false)}
   else{stampPart(g,'flower',x,y,28+r()*26);stampPart(g,'bush',x,y+18,55+r()*28)}
   g.restore();
   if(night){for(let j=0;j<4;j++){const xx=x-side*r()*32,yy=y-r()*30;glow(g,xx,yy,9,'#e6ef9d99');oval(g,xx,yy,1.8,1.8,'#fff4b5')}}
  }
  if(night){for(let i=0;i<35;i++){const x=r()*420,y=r()*110;spark(g,x,y,2+r()*3,.8,'#e4f6da')}}
 }
 function planetPeg(g,p,index){
  const {x,y,r}=p;g.save();g.shadowColor='#32203588';g.shadowOffsetY=3;g.shadowBlur=3;
  if(index===1){oval(g,x,y+1,r,r,'#bb6c58','#fff1cd',1.4);oval(g,x-1,y-2,r*.81,r*.73,'#f4b390','#f9d8bb',1.1);for(let i=0;i<4;i++)oval(g,x+Math.cos(i*2.4)*r*.52,y+Math.sin(i*2.4)*r*.52,1.7,1.7,'#fff2d0')}
  else{path(g,'M'+x+' '+(y-r)+'L'+(x+r*.82)+' '+y+'L'+x+' '+(y+r)+'L'+(x-r*.82)+' '+y+'Z','#8dbbbf','#d3ece3',1.5);bar(g,x,y-r,x,y+r,1,'#d6f5e5');glow(g,x,y,r*1.3,'#99efe54a')}
  g.restore()
 }
 function planetMechanics(g,s,t){
  if(s.planet.kind==='slow')for(const z of s.planet.zones){
   g.save();g.globalAlpha=.38;oval(g,z.x,z.y,z.rx,z.ry,'#fff1e8','#e3b3ca',2);
   for(let j=0;j<8;j++){const a=j*Math.PI/4;oval(g,z.x+Math.cos(a)*z.rx*.68,z.y+Math.sin(a)*z.ry*.6,z.rx*.31,z.ry*.36,'#ffe9ee')};g.restore();
   g.save();g.setLineDash([4,5]);oval(g,z.x,z.y,z.rx,z.ry,null,'#8d506b',1.9);g.restore();
   label(g,'棉糖雲・緩速',z.x,z.y-z.ry+9,12,'#fff4e4','center',110);
  }
  if(s.planet.kind==='portal')for(let i=0;i<s.planet.zones.length;i++){
   const z=s.planet.zones[i],r=z.r;glow(g,z.x,z.y,43,'#b5a0ff99');oval(g,z.x,z.y,r+4,r+4,'#435280','#f4e3ff',2);
   oval(g,z.x,z.y,r,r,'#332b66','#b7a0ed',2);g.save();g.translate(z.x,z.y);g.rotate(t*.38+i*Math.PI);
   for(let j=0;j<3;j++){g.rotate(TAU/3);path(g,'M0 -14 Q20 -8 0 2 Q-10 8 -3 12',null,'#d9c4ff',2)}
   g.restore();label(g,'月門 '+(i+1),z.x,z.y-r-12,13,'#f8e3ff','center',75)
  }
 }
 function road(g,a,pending){
  let pts=a.points;if(pts.length<2||a.total<1)return;
  g.save();g.globalAlpha*=pending?.86:Math.min(1,2*(a.ttl??1));
  g.beginPath();pts.forEach(({x,y})=>g.lineTo(x,y));
  g.strokeStyle='#ffbf723f';g.lineWidth=8;g.stroke();
  g.strokeStyle='#ffe09a';g.lineWidth=2.6;g.stroke();
  const p=Engine.samplePath(a,a.total);brush(g,'arrow',p.x,p.y,14,14,Math.atan2(p.uy,p.ux)-Math.PI/2);g.restore()
 }
 function marble(g,b){
  const r=b.echo?(b.burst?14:12):19;
  if(b.trail.length){
   g.save();
   for(let j=-1;j<=1;j++){
    g.beginPath();g.moveTo(b.x,b.y+j*2);
    for(const p of b.trail)g.lineTo(p.x,p.y+j*2);
    g.strokeStyle=['#f4abaf66','#ffdfa999','#b4dafa66'][j+1];g.lineWidth=2.4;g.stroke()
   }g.restore()
  }
  glow(g,b.x,b.y,r*2,'#ffdc885e');
  if(b.dye!=null)glow(g,b.x,b.y,39,Engine.COLORS[b.dye]+'bb');
  if(b.echo){g.save();g.globalAlpha=.75;brush(g,'shell',b.x,b.y,r*2.2,r*2.2);g.restore();oval(g,b.x,b.y,r*.95,r*.95,null,'#e5f9edb9',1.15);brush(g,'shine',b.x-r*.35,b.y-r*.52,r*.72)}else stampPart(g,'orb',b.x,b.y,r*2.36,Math.sin(b.age*4)*.35); 
 }
 function gateFalls(g,s){
  const now=s.time+(s.drainTime||0)+(s.visualTail||0);
  for(const v of s.gateVisuals||[]){
   const duration=smallMotion.matches?.18:.34,age=now-v.at;if(age<0||age>=duration)continue;
   const u=sm(sat(age/duration)),x=mix(v.x,(v.index+.5)*35,u),y=mix(v.y,v.train?657:640,u),radius=(v.echo?13:19)*(1-.76*u);
   g.save();g.globalAlpha=1-u*.9;
   if(!smallMotion.matches){glow(g,x,y,21*(1-u)+6,'#ffd890a0');for(let i=0;i<4;i++)brush(g,'twinkle',x+Math.sin(i*2.4)*u*17,y-9-u*15+i*3,3*(1-u)+1,0,i,.6)}
   if(v.echo){brush(g,'shell',x,y,radius*2.2,radius*2.2);oval(g,x,y,radius*.95,radius*.95,null,'#e5f9edb9',1)}else stampPart(g,'orb',x,y,radius*2.36,.3*u);g.restore()
  }
 }
 function arrivals(g,s){
  const u=clamp((s.time-50)/.85,0,1),dx=(1-u)*(420+86);
  for(let i=0;i<6;i++)brush(g,'track',i*85+42,659,86,9);
  g.save();g.translate(dx,0);
  brush(g,'train',-40,622,-78,68);
  for(let i=0;i<12;i++){
   const x=i*35+17.5,n=s.wagons[i],lit=s.time-50>i*.055,hot=n>1&&lit;
   if(i===s.landing){glow(g,x,630,56,"#ffeb96");brush(g,'twinkle',x,580,28)}else if(hot||lit&&s.time<51.1)glow(g,x,608,30,'#ffdc8c6f');
   brush(g,hot?'hot':'car',x,631,34.8,49);
   if(hot)brush(g,'twinkle',x,592+2*Math.sin(s.time*4),14);
   label(g,'×'+n,x,hot?575:592,hot?18:13,hot?gold:mist,'center',32)
  }
  g.restore()
 }
 function gates(g,s,t){
  s.gates.forEach((n,i)=>{
   const x=i*35+17.5,hot=n===3,type=s.reserve?.lanes[i],mint=type==='charge';
   stampPart(g,'slot2',x,593,35.6,0,72);
   if(hot){glow(g,x,595,25,mint?'#81e2b39c':'#ffaf419c');glow(g,x,610,20,mint?'#92f0c1ba':'#ffd776ba')}
   brush(g,hot?'lamp1':'lamp0',x,628,14);
   if(hot){
    glow(g,x,615,23,mint?'#8cf0c45c':'#ffcf655c');
    brush(g,'twinkle',x+4*Math.sin(t*2+i),605+6*Math.cos(t*2+i),8)
   }
   if(mint){g.beginPath();g.arc(x,628,5,0,Math.PI*2);g.fillStyle='#a3edce';g.fill()}
   if(mint||type==='boost'){
    brush(g,mint?'ball':'twinkle',x,584,19,19);label(g,mint?'＋2':'＋3',x,604,14,mint?'#a3edce':gold,'center',30)
   }else label(g,'+1',x,583,14,'#dfc7af','center',29)
  });
  const f=s.gateFlash;if(f&&s.time-f.at<.65){const x=f.index*35+17.5,a=1-(s.time-f.at)/.65,c=f.kind==='charge'?'#8cffe1':f.kind==='release'?'#ffdc70':'#fff3cd';g.save();g.globalAlpha=a;glow(g,x,609,f.kind==='release'?57:39,c);for(let j=0;j<5;j++){const d=1-a;brush(g,'twinkle',x+Math.sin(j*2.4)*20*d,607-Math.cos(j*2.4)*25*d,8+8*a)}g.restore()}
 }
 let gazeX=0,gazeY=0,last=0;
 let mouseFallback=null;
 function drawMouseFallback(g,x,y,w,flip){
  if(!mouseFallback){
   const c=mouseFallback=document.createElement('canvas');c.width=c.height=176;const h=art(c,176,176);
   // Same soft paper/fibre visual language as the game's companion sprites.
   h.save();h.shadowColor='#251d2b88';h.shadowBlur=5;path(h,'M118 124 Q164 138 163 104 Q161 92 150 92',null,'#836664',6);h.restore();
   oval(h,72,68,24,25,radial(h,66,61,32,'#b29798','#51424c','#2d2832'),'#5c5058',2);
   oval(h,116,63,23,24,radial(h,110,57,33,'#b4999d','#594952','#332e37'),'#5d5059',2);
   oval(h,90,113,54,47,radial(h,69,92,68,'#6a6470','#39363f','#221f28'));
   oval(h,42,120,18,14,radial(h,35,116,21,'#82737a','#48404a','#342a38'));
   h.save();h.beginPath();h.ellipse(90,113,54,47,0,0,TAU);h.clip();const r=stream(841);h.lineCap='round';
   for(let i=0;i<2800;i++){const xx=30+r()*120,yy=68+r()*95,dx=(r()-.55)*2.6,dy=(r()-.5)*3;bar(h,xx,yy,xx+dx,yy+dy,.6,i%3===0?'#bcb2b130':i%2?'#17132132':'#827a8633')}
   h.restore();
   oval(h,68,116,6,7,'#150f19');oval(h,66,114,1.8,2,'#fff5ca');oval(h,28,119,5,4,'#d4a0a4');
   for(let i=0;i<3;i++)bar(h,33,121+i,11,116+i*6,.85,'#c3abb1');oval(h,77,150,10,5,'#43353f');oval(h,116,149,10,5,'#473b45');
  }
  g.save();g.translate(x,y);if(flip)g.scale(-1,1);g.drawImage(mouseFallback,-w/2,-w/2,w,w);g.restore()
 }
 function drawMouse(g,s,t){
  const m=s.mouse;if(!m||!['active','shoo','stolen','retreated'].includes(m.status))return;
  const active=m.status==='active',age=s.time-m.changedAt,reduce=smallMotion.matches;
  const u=clamp(age/.85,0,1),leave=active?0:sm(sat((u-(m.status==='shoo'?.27:0))/.73));
  const x=m.x+m.side*leave*96,y=m.y+(reduce?0:Math.sin(t*8)*1.5)-leave*14,
   pose=active?(Math.floor(age*3)%2?'run':'idle'):m.status==='stolen'?'carry':'flee',im=mouseImages[pose],width=active?71:68;
  g.save();g.globalAlpha=active?1:1-leave*.8;oval(g,x,y+23,26,5,'#281f2b76');
  if(active){oval(g,x,y+4,34,32,null,'#fff0af9c',1.8);const remain=clamp((m.deadline-s.time)/3.8,0,1);g.beginPath();g.arc(x,y+4,35,-Math.PI/2,-Math.PI/2+TAU*remain);g.strokeStyle='#ffc96f';g.lineWidth=3;g.stroke()}
  if(im?.naturalWidth){const h=width*im.naturalHeight/im.naturalWidth;g.save();g.translate(x,y+20-h/2);if((active&&m.side<0)||(!active&&m.side>0))g.scale(-1,1);g.drawImage(im,-width/2,-h/2,width,h);g.restore()}
  else drawMouseFallback(g,x,y,width,(active&&m.side<0)||(!active&&m.side>0));
  if(m.status==='stolen'&&!mouseImages.carry?.naturalWidth)stampPart(g,'orb',x-m.side*13,y-6,24,.15);
  if(active){label(g,'小黑鼠！',clamp(x,59,361),y-43,15,'#fff4c4','center',120);label(g,Math.ceil(Math.max(0,m.deadline-s.time))+' 秒 · 點我趕走',clamp(x,67,353),y+38,12,'#ffe0a0','center',134)}
  else if(age<.6){const msg=m.status==='shoo'?'趕走囉！':m.status==='stolen'?'星梭被偷走！':'溜走囉';label(g,msg,clamp(x,65,355),y-35,14,'#ffefb0','center',130)}
  g.restore()
 }
 function follow(g,s,t,draw,starPos){
  const b=s.balls.find(b=>!b.echo),path=draw||b?.rail?.path||s.arrows.at(-1);
  const target=starPos||draw?.points.at(-1)||(b?.rail?b:path?.points.at(-1))||b||{x:210,y:345};
  const dt=Math.min(.1,Math.max(0,t-last));last=t;
  const gain=1-Math.exp(-dt*11);
  gazeX+=gain*(clamp((target.x-210)/154,-1,1)-gazeX);
  gazeY+=gain*(clamp((target.y-554)/350,-1,.3)-gazeY);
  const busy=s.skillNotice>0&&!s.train,drop=s.dropToy;
  const toss=drop&&!s.train?companionThrowPose(drop,s.side,s.time):{play:false,age:99,x:52};
  let {play,age,x}=toss;const train=s.train&&s.time<51.4,shoo=s.mouse?.status==='shoo';
  let y=497-(busy?Math.abs(sin(t*7))*5:0)-(train?8*Math.abs(sin(t*7)):0);
  if(shoo){const m=s.mouse,u=clamp((s.time-m.changedAt)/.85,0,1),travel=u<.47?sm(u/.47):1-sm((u-.47)/.53);play=false;x=mix(52,m.x-(m.side>0?27:-27),travel);y=mix(497,m.y+4,travel)-(smallMotion.matches?0:Math.abs(sin(u*PI*2))*8)}
  if(isFirstChild(s.follower)&&!smallMotion.matches){
   // Do not start the entrance clock mid-turn; only draw after the scene is visible.
   if(turning)return;
   if(s.firstChildArrivalAt==null)s.firstChildArrivalAt=performance.now()+300;
   const u=(performance.now()-s.firstChildArrivalAt)/720;
   if(u<0)return;
   if(u<1){
    g.save();g.globalAlpha=Math.sin(Math.PI*clamp(u,0,1));glow(g,x,y+29,35,'#ffe3ad9e');oval(g,x,y+29,28,8,null,'#fff5c7',2.6);g.restore();
    if(u<.19)return;
    y-=Math.sin(Math.PI*clamp((u-.19)/.81,0,1))*16;
   }
  }
  oval(g,x,y+29,22,5,'#292a315e');
  s.companionPose={x,y:y+6};
  const readySkill=!shoo&&s.running&&!s.train&&s.skillEnergy>=Engine.SKILL_MAX&&!s.skillRequested;
  glow(g,x,y,33,(busy||readySkill)?'#ffcc73b2':'#fff1d434');
  if(busy||train)for(let j=0;j<5;j++)brush(g,'twinkle',x+cos(t*2+j)*30,y+sin(t*2+j)*17,7);
  
  if(s.follower.id==='trial.0'){
   g.save();g.translate(x,y+31);g.scale(play?1+.10*sin(age*13):1,train?1.13:1+.017*Math.sin(t*2.88));
   oval(g,0,1,39,7,'#2813276a');stampPart(g,'tail',-28,-21,34,.35*Math.sin(t*3.2));
   stampPart(g,'cat',8+2*gazeX,-33+2*gazeY,72,.15*gazeX+(play?.16*sin(age*12):.03*Math.sin(t*2.2)));g.restore()
  }else kitty(g,s.follower.o,x,y,27,train?.2:play?-.15*Math.sin(age*11):0,gazeX*.17+(play?.18*sin(age*13):0),t%4.9>4.76,false,gazeX,gazeY);
  if(play){
   const {grab,throwP,bx,by}=toss;g.save();
   if(age<.31){
    oval(g,x+8+11*grab,y+20-4*grab,8,12,s.follower.o.fleece,'#b4997e88',1,-.6);
    if(age>.17)oval(g,x+19,y+27,9,10,s.follower.o.fleece,'#b4997e88',1,.35)
   }else{
    // Magic trail visually returns the same shuttle to the active launch arch.
    g.globalAlpha=.72;
    for(let i=0;i<7;i++){
     const u=Math.max(0,throwP-i*.08),tx=mix(drop.x+15,s.side==='left'?43:377,u),ty=mix(518,126,u)-64*Math.sin(Math.PI*u);
     brush(g,'twinkle',tx,ty,8-i*.65,0,.2*i,1-i*.12)
    }
    g.globalAlpha=1
   }
   glow(g,bx,by,23,'#ffe19c6a');stampPart(g,'orb',bx,by,25,age*9);g.restore()
  }
  if(readySkill){
   const hx=x+(s.follower.id==='trial.0'?-23:16),hy=y-31,phase=smallMotion.matches?0:t*4;
   glow(g,hx,hy,28+5*Math.sin(phase),'#ffe8a0bc');
   g.save();g.beginPath();g.arc(hx,hy,13+3*Math.sin(phase),0,2*Math.PI);g.strokeStyle='#ffe7a0';g.lineWidth=2;g.stroke();g.restore();
   for(let j=0;j<4;j++)brush(g,'twinkle',hx+Math.cos(phase+j*1.57)*21,hy+Math.sin(phase+j*1.57)*17,9,0,phase);
   const cx=clamp(x>220?x-90:x+89,77,343),cy=y-25;
   g.save();g.translate(cx,cy);g.fillStyle='#654454e5';g.strokeStyle='#ffdf9c';g.lineWidth=1.5;g.beginPath();g.moveTo(-73,-18);g.lineTo(74,-19);g.lineTo(70,18);g.lineTo(-68,18);g.closePath();g.fill();g.stroke();
   label(g,'願星之力滿了！',0,-7,15,'#fff0a8','center',137);label(g,'點貓咪施放',0,9,12,'#ffe1b2','center',128);g.restore()
  }
  if(s.skillCard&&!s.train)drawSkillCard(g,s,x,y);

 }
 function drawSkillCard(g,s,x,y){
  const card=s.skillCard,age=s.time-card.at;
  if(age<0||age>1.75)return;
  const u=sat(age/.26),alpha=age<.22?sm(sat(age/.14)):1-sm(sat((age-1.26)/.49));
  const pulse=smallMotion.matches?1:1+.18*Math.sin(u*Math.PI);
  const cx=clamp(x>220?x-91:x+94,86,334),cy=y-42-7*sm(u),c=card.color;
  g.save();g.globalAlpha*=alpha;g.translate(cx,cy);g.scale(pulse,pulse);
  glow(g,0,0,79,c+'76');
  if(!smallMotion.matches)for(let i=0;i<8;i++){
   const a=i*Math.PI/4+age*.65,r=33+Math.min(26,age*44);
   brush(g,'twinkle',Math.cos(a)*r,Math.sin(a)*r*.51,6+i%3*2,0,a,.82)
  }
  // Hand-cut layered ribbon with wish-stone tint and a golden outline.
  const grad=g.createLinearGradient(0,-24,0,25);grad.addColorStop(0,'#fff2cc');grad.addColorStop(.38,c);grad.addColorStop(1,'#69485f');
  g.beginPath();g.moveTo(-82,-14);g.lineTo(-67,-27);g.lineTo(68,-26);g.lineTo(84,-12);g.lineTo(74,24);g.lineTo(-72,23);g.closePath();g.fillStyle=grad;g.fill();g.strokeStyle='#fff0b9';g.lineWidth=2.4;g.stroke();
  g.beginPath();g.moveTo(-69,-19);g.lineTo(69,-18);g.lineTo(72,17);g.lineTo(-72,18);g.closePath();g.fillStyle='#49334ee6';g.fill();
  brush(g,'twinkle',-73,-24,18,0,age*1.9);brush(g,'twinkle',74,-24,16,0,-age*2);
  label(g,'喵！願星之力',0,-10,11,'#ffecc9','center',128);
  label(g,card.text,0,6,19,c,'center',132);g.restore()
 }
 function arrival(g,s){
  const a=s.intro,side=a.side==='left'?-1:1;
  const spot=f=>{
   const p=sm(sat(f/.93));
   return {x:210+side*((210-portX)*p-39*sin(p*PI)),y:mix(339,Math.max(94,78/k),p)-42*sin(p*PI)}
  };
  const v=spot(a.p);
  // Last glints fall inside the chosen arch, at the physics engine launch point.
  const enter=sm(sat((a.p-.84)/.16));
  v.x=mix(v.x,210+side*167,enter);v.y=mix(v.y,126,enter);
  if(!smallMotion.matches){
   g.save();g.globalCompositeOperation='lighter';
   for(let i=0;i<77;i++){
    const f=(i+.5)/77,pt=spot(a.p-f*.58);
    if(a.p<f*.58)continue;
    const w=f*31;
    g.globalAlpha=Math.sqrt(1-f)*sat((1-a.p)*5);
    brush(g,'twinkle',pt.x+w*sin(i*28),pt.y+w*cos(i*17),i%5===0?13:5,0,a.p*3)
   }
   g.restore();
   glow(g,v.x,v.y,48,'#ffe3a59e');
   brush(g,'ball',v.x,v.y,51-22*sm(a.p))
  }
  return v
 }
 function header(g,s,t){
  const timer=Math.ceil(60-s.time),collected=spinYield(s.colors,s.mul,s.hits,!!s.reserve).total,unpaid=s.receipt?0:collected;
  stampPart(g,'shelf',135,31,235);
  for(let i=0;i<5;i++)label(g,s.colors[i],41+i*32,60,14,cream,'center',31);
  label(g,(s.running&&threadTotal(st.shuttle.loose)+unpaid>=100?'100':Math.min(100,threadTotal(st.shuttle.loose)+unpaid))+'/100',221,60,13,cream,'center',57);
  label(g,timer===60?'01:00':'00:'+String(timer).padStart(2,'0'),309,27,24,timer<=10?gold:cream,'center',83);
  label(g,s.running?'收成 +'+collected:s.planet.name,307,55,14,collected>=Fiber.goal?gold:cream,'center',95);
  brush(g,'pause',388,32,36);
  const wait=s.train&&!s.finalLaunch&&s.time>=Engine.TRAIN_READY;
  for(const i of [0,1]){
   const x=i?377:43,y=117;
   const prompt=(!s.running&&!s.intro)||wait;
   const selected=s.intro?s.intro.side:s.side;
   const side=i?'right':'left';
   const burst=s.releaseQueue?.length>0,pre=s.intro?.side===side||s.finalAt!=null&&s.finalSide===side||s.running&&!s.train&&!s.balls.some(b=>!b.echo)&&selected===side||burst;
   const lit=prompt||pre||(!s.train&&(selected==='right')===!!i);
   const pulse=.5+.5*Math.sin(7*t);
   g.save();g.globalAlpha=lit?1:.63;stampPart(g,'arch',x,y,(i?-1:1)*(prompt?84:77));g.restore();
   if(lit){glow(g,x+(i?-8:8),97,pre?52+10*pulse:33+8*pulse,pre?'#ffe2a8ee':'#ffb61bb2');brush(g,'twinkle',x+(i?-27:27),87+7*pulse,8+pulse*5)}
   if(pre&&!smallMotion.matches)for(let j=0;j<7;j++){const a=t*5+j*2.4,r=12+((t*30+j*7)%27);brush(g,'twinkle',x+cos(a)*r,107+sin(a)*r,5+j%3*3)}
   if(prompt){g.save();g.globalAlpha=.92;glow(g,x,179,31,'#ffe0a975');brush(g,'arrow',x,178+7*pulse,62,62,Math.PI);g.restore()}

  }
  if(s.train){
   label(g,s.landing>=0?'第 '+(s.landing+1)+' 車廂　×'+s.mul+'　等待結算':s.finalLaunch?'最後一球！':wait?'最後一球！':'列車進站中',210,674,17,gold)
  }else{
   if(s.running){
    label(g,s.fever?'引導 ∞':'引導 '+s.energy+'/5',106,548,14);
    label(g,s.fever?'FEVER  '+Math.ceil(s.fever)+'s':'FEVER  '+s.charge+'/12',308,548,14,s.fever?gold:cream)
   }else if(!s.intro)label(g,'點拱門出發',217,540,17,cream)
   label(g,s.follower.name,139,652,15,cream,'center',122);
   for(let i=0;i<6;i++)brush(g,'pip',88+21*i,672,24,13,0,s.skillEnergy>i?1:.25);
   brush(g,'orb'+s.companion,229,659,22);
   label(g,Engine.SKILLS[s.companion],288,660,15,cream,'center',86);
   if(!s.running&&!s.intro)label(g,'換夥伴 ›',375,660,13,gold,'center',67);else label(g,s.skillEnergy+'/6',370,660,14,gold)
  }
 }
 function feverGold(g,s,t,card=false){
  if(!s.fever||s.train)return;
  const reduced=smallMotion.matches,age=s.time-(s.feverCardAt??s.time),pulse=reduced?.5:.5+.5*Math.sin(t*5.8);
  if(card){
   if(age<0||age>1.6)return;const alpha=Math.min(1,age*10,(1.6-age)*3),scale=reduced?1:1+.16*Math.sin(Math.min(1,age*3)*Math.PI);
   g.save();g.translate(210,154);g.scale(scale,scale);g.globalAlpha=alpha;
   glow(g,0,0,108,'#ffc94eaa');const grad=g.createLinearGradient(0,-30,0,30);grad.addColorStop(0,'#fff9b7');grad.addColorStop(.36,'#ffd050');grad.addColorStop(1,'#b67029');
   g.beginPath();g.moveTo(-106,-16);g.lineTo(-81,-31);g.lineTo(81,-31);g.lineTo(106,-16);g.lineTo(92,27);g.lineTo(-92,27);g.closePath();g.fillStyle=grad;g.fill();g.strokeStyle='#fff3b1';g.lineWidth=3;g.stroke();
   g.beginPath();g.moveTo(-89,-18);g.lineTo(89,-18);g.lineTo(82,19);g.lineTo(-82,19);g.closePath();g.fillStyle='#714226';g.fill();
   g.shadowColor='#fdd274';g.shadowBlur=9;label(g,'FEVER！',0,-3,30,'#ffec9e','center',163);g.shadowBlur=0;
   brush(g,'twinkle',-94,-25,24,0,t*1.2);brush(g,'twinkle',94,23,23,0,-t*1.2);g.restore();return
  }
  // Glints confined to the edges leave aim lines and bubbles fully readable.
  g.save();const a=.12+.11*pulse;
  for(const right of [false,true]){
   const grad=g.createLinearGradient(right?420:0,0,right?380:40,0);
   grad.addColorStop(0,'rgba(255,205,76,'+(a+.16)+')');grad.addColorStop(1,'rgba(255,209,100,0)');
   g.fillStyle=grad;g.fillRect(right?380:0,104,40,466)
  }
  g.strokeStyle='rgba(255,227,135,'+(.46+.21*pulse)+')';g.lineWidth=2;g.strokeRect(7,105,406,465);
  if(!reduced)for(let j=0;j<18;j++){
   const side=j%2,x=side?404-(j*11)%21:16+(j*11)%21,y=105+(j*39+t*31)%455;
   brush(g,'twinkle',x,y,5+j%4*2,0,t*.9+j,.48+.22*pulse)
  }
  g.restore()
 }
 function growingBubble(g,s,q){
  const {p,scale,alpha}=Engine.bubbleAppearance(s,q,smallMotion.matches);
  if(p>=1){felt.bubble(g,q.c,q.x,q.y,q.r);return}
  const color=Engine.COLORS[q.c],heart=1-p;
  // A visible soft ring marks the real collision area even during the tiny wool-seed stage.
  g.save();g.globalAlpha*=heart*.42;g.beginPath();g.arc(q.x,q.y,q.r,0,Math.PI*2);
  g.strokeStyle=color;g.lineWidth=1.2;g.stroke();glow(g,q.x,q.y,q.r*1.7,color+'80');g.restore();
  // A few drifting flecks converge on the existing hitbox, rather than teleporting a collectible.
  g.save();g.globalAlpha*=heart*.82;
  for(let i=0;i<4;i++){
   const u=sm(sat(p*1.5-i*.12)),a=i*2.4,spread=(1-u)*6;
   const x=mix(q.appearX??q.x,q.x,u)+Math.cos(a)*spread,y=mix(q.appearY??q.y,q.y,u)+Math.sin(a)*spread;
   brush(g,'twinkle',x,y,4+i%2*2,0,a,.7)
  }g.restore();
  g.save();g.globalAlpha*=alpha;felt.bubble(g,q.c,q.x,q.y,q.r*scale);g.restore()
 }
 function juiceTargets(g,s,t){
  if(!s.juice||s.train)return;
  const route=s.bubbles.filter(q=>q.route);
  if(route.length){
   g.save();g.setLineDash([5,6]);g.strokeStyle=Engine.COLORS[route[0].c];g.lineWidth=3;g.globalAlpha=.65*Engine.bubbleAppearance(s,route[0],smallMotion.matches).p;g.beginPath();route.forEach((q,i)=>i?g.lineTo(q.x,q.y):g.moveTo(q.x,q.y));g.stroke();g.restore();
   for(const q of route){const view=Engine.bubbleAppearance(s,q,smallMotion.matches);g.save();g.globalAlpha*=view.p;glow(g,q.x,q.y,31,Engine.COLORS[q.c]+'70');g.beginPath();g.arc(q.x,q.y,q.r+5,0,Math.PI*2);g.strokeStyle='#fff3c9';g.lineWidth=1.8;g.stroke();g.restore()}
  }
  const k=s.juice.knot;
  if(k){
   const pulse=smallMotion.matches?0:Math.sin(t*5);
   glow(g,k.x,k.y,61,'#ffc15caa');
   stampPart(g,'orb',k.x,k.y,50,.3*pulse);
   brush(g,'twinkle',k.x,k.y,36+3*pulse);
   g.save();g.beginPath();g.arc(k.x,k.y,27+2*pulse,0,Math.PI*2);g.lineWidth=2.5;g.strokeStyle='#ffeb9a';g.stroke();g.restore();
   label(g,'星光結',k.x,k.y-34,14,gold,'center',98)
  }
 }
 function juiceNotice(g,s,t){
  if(!s.juice||s.train||!s.running)return;
  const j=s.juice;
  for(let i=0;i<3;i++){
   const x=176+i*34,y=548;
   glow(g,x,y,13,i<j.streak?Engine.COLORS[j.streakColor]+'bb':'#27213250');
   brush(g,'twinkle',x,y,15,15,0,i<j.streak?1:.35)
  }
  const b=j.banner;
  if(b){
   const u=1-b.ttl/1.7,r=28+u*115;
   if(!smallMotion.matches){
    g.save();g.globalAlpha=Math.max(0,1-u);g.strokeStyle=b.color;g.lineWidth=3;
    g.beginPath();g.arc(b.x,b.y,r,0,Math.PI*2);g.stroke();
    for(let i=0;i<15;i++){const a=i*2*Math.PI/15,u2=r*(.66+(i%3)*.16);brush(g,'twinkle',b.x+Math.cos(a)*u2,b.y+Math.sin(a)*u2,8+i%3*4)}
    g.restore()
   }
   
  }
 }
 let trayKey='';
 const tray=document.createElement('canvas');
 function reserveTray(g,s,t){
  const r=s.reserve;if(!r)return;
  const y=upperHeight,signal=r.signal,age=signal?s.time-signal.at:99;
  g.save();g.translate(0,y);
  const trayState=[cv.width,cv.height,upperHeight,k,r.count,r.closed,s.train,signal?.kind,age<1.4,document.fonts?.status].join('/');
  if(signal?.kind==='charge'&&age<.48){trayKey='';drawTray(g)}
  else{
   if(trayState!==trayKey){
    tray.width=cv.width;tray.height=Math.ceil(92*cv.height/levelHeight);
    drawTray(art(tray,420,92));trayKey=trayState
   }
   g.drawImage(tray,0,0,420,92)
  }
  g.restore();
  function drawTray(g){
  g.fillStyle='#2d3027';g.fillRect(0,0,420,Engine.FIELD_H-y);
  g.drawImage(ground,0,2300,960,120,0,0,420,92);g.fillStyle='#28312ada';g.fillRect(0,0,420,92);
  // Reuse a strip of the original wooden gate rather than inventing new art.
  const [u,v,w,h]=feltAtlas.slot2;g.drawImage(fiber,u,v,w,Math.min(18,h),0,0,420,7);
  const mint='#a3edce';
  label(g,s.train?'蓄能槽已關閉':r.closed?'末段收槽 · 槽已關閉':'星梭蓄能槽',98,18,17,r.closed?'#b7bca9':cream,'center',205);
  label(g,r.closed?'— / 8':r.count+' / 8',265,18,17,r.count===8?gold:mint,'center',78);
  for(let i=0;i<8;i++){
   const x=20+i*38;g.beginPath();g.roundRect(x-17,31,34,42,8);g.fillStyle='#3d4031';g.fill();g.strokeStyle='#ac997772';g.lineWidth=1.5;g.stroke();
   const flying=signal?.kind==='charge'&&age<.48&&i>=signal.before&&i<signal.before+signal.count&&!smallMotion.matches;
   if(i<r.count&&!flying){glow(g,x,52,28,r.count===8?'#ffd5779f':'#86d3b780');stampPart(g,'orb',x,52,29)}
   else{g.beginPath();g.arc(x,52,13,0,Math.PI*2);g.setLineDash([2,4]);g.strokeStyle='#d8cf9b66';g.stroke();g.setLineDash([])}
  }
  let hint=s.train?'最後一球 · ×1／×3／×5':r.closed?'剩餘時間繼續蒐集纖維':r.count===8?'滿囉！點一下放一顆':signal?.kind==='prepare'?'星梭要出發囉！':signal?.kind==='release'&&age<2?'星梭解放 ×'+signal.count+'！':'點槽放一顆　✦　剩 16 秒收槽';
  if(signal?.kind==='empty'&&age<1.4&&!r.closed)hint='蓄能槽空 · 繼續累積';
  label(g,hint,155,83,12,r.count===8?gold:mint,'center',305);
  }
  if(signal&&age>=0&&age<1.05){
   if(signal.kind==='charge'&&signal.count&&!smallMotion.matches){
    for(let i=0;i<signal.count;i++){const p=sat((age-i*.065)/.36);if(p>=1)continue;const x=mix((signal.index+.5)*35,20+(signal.before+i)*38,sm(p)),yy=mix(604*upperHeight/690,y+52,sm(p));glow(g,x,yy,24,'#a5ffd68e');stampPart(g,'orb',x,yy,26)}
   }
   if(signal.kind==='prepare'&&!smallMotion.matches){for(let i=0;i<signal.count;i++){const p=sm(sat(age/.6)),sx=20+i*38,ex=i%2?377:43;const xx=mix(sx,ex,p),yy=mix(y+52,119*upperHeight/690,p);glow(g,xx,yy,18,'#ffe2a86a');brush(g,'twinkle',xx,yy,10)}}
   if(signal.kind==='release'){
    const a=1-age/1.05;g.save();g.globalAlpha=a;glow(g,210,y+39,95,'#ffcf7b80');
    if(!smallMotion.matches)for(let i=0;i<signal.count;i++){const sx=20+i*38,ex=i%2?377:43,p=sm(sat(age/.68));let xx=mix(sx,ex,p),yy=mix(y+52,119,p);brush(g,'twinkle',xx,yy,13,13,age*4)}
    g.restore()
   }
  }
 }
 // Cached cut-paper lettering; existing wool texture is clipped inside the glyphs.
 let goPaper;
 function goCard(g,t){
  if(!goPaper){
   goPaper=document.createElement('canvas');goPaper.width=360;goPaper.height=160;
   const c=goPaper.getContext('2d'),mask=document.createElement('canvas');mask.width=360;mask.height=160;
   const m=mask.getContext('2d');
   for(const [i,ch] of [...'GO!'].entries()){
    const x=[83,185,269][i],y=[75,76,77][i],ang=[-.11,.06,.13][i];
    for(const v of [c,m]){
     v.save();v.translate(x,y);v.rotate(ang);v.font='900 101px MewlumiRound, sans-serif';v.textAlign='center';v.textBaseline='middle';v.lineJoin='round';
     if(v===c){v.strokeStyle='#653c3d';v.lineWidth=19;v.strokeText(ch,0,9);v.fillStyle='#ad7256';v.fillText(ch,0,9);v.strokeStyle='#9e6144';v.lineWidth=15;v.strokeText(ch,0,0);v.strokeStyle='#fff0cb';v.lineWidth=10;v.strokeText(ch,0,-2);v.fillStyle=['#eebd83','#f6d79d','#f5b8a6'][i];v.fillText(ch,0,-2)}
     else{v.fillStyle='#fff';v.fillText(ch,0,-2)}v.restore()
    }
   }
   m.globalCompositeOperation='source-in';m.drawImage(stampPartTexture(),0,0,360,160);
   c.globalAlpha=.23;c.drawImage(mask,0,0);c.globalAlpha=1;
  }
  g.save();g.translate(210,178+4*sin(t*4));const z=1+.035*sin(t*4);g.scale(z,z);g.globalAlpha=.91;g.drawImage(goPaper,-105,-47,210,94);g.restore();
  for(let i=0;i<5;i++){const a=i*2.4+t*.35;brush(g,'twinkle',210+cos(a)*102,177+sin(a)*33,5+5*(.5+.5*sin(t*3+i)),0,a,.65)}
 }
 function stampPartTexture(){const [x,y,w,h]=feltAtlas.bookwool,c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').drawImage(fiber,x,y,w,h,0,0,w,h);return c}
 function birthPage(g,s){
  const tr=s.birthTransition;if(!tr)return;
  const a=tr.age,H=levelHeight,enter=tr.kind==='enter',middle=enter?1.18:.52,begin=enter?.62:0,end=enter?1.78:1.12;
  if(enter&&a<1.25){
   const f=sm(sat(a/.82)),cy=H*.46;
   g.save();g.fillStyle='rgba(37,24,42,'+(.34*f)+')';g.fillRect(0,0,420,H);
   glow(g,210,cy,98,'#ffedc0bf');
   for(let i=0;i<25;i++){
    const col=i%5;if(!tr.w.recipe[col])continue;
    const u=sm(sat((a-i%5*.033)/.79)),angle=i*2.4+u*4.7;
    const x=mix(35+col*33+(i%3)*35,210+cos(angle)*22,u),y=mix(50+(i%5)*H*.135,cy+sin(angle)*19,u);
    brush(g,'orb'+col,x,y,18+8*sin(i*3)**2,0,angle,.83);brush(g,'twinkle',x+8,y-6,6,0,angle,.85)
   }g.restore()
  }
  if(a<begin)return;
  const progress=a<middle?sm(sat((a-begin)/(middle-begin))):1-sm(sat((a-middle)/(end-middle)));
  if(progress<=0)return;
  const x=420-(420+H*.24)*progress;
  g.save();
  for(let j=0;j<7;j++){const y=H*(j+.5)/7;glow(g,x+H*.12,y,130+45*progress,'#ffe9d2b3')}
  // Diagonal curling leaf, with front and folded edge from the existing paper atlas.
  g.beginPath();g.moveTo(x-H*.24,0);g.lineTo(420,0);g.lineTo(420,H);g.lineTo(x,H);g.closePath();g.clip();
  g.fillStyle='#f4d9b7';g.fillRect(0,0,420,H);brush(g,'paper',210,H/2,440,H+20);
  const grad=g.createLinearGradient(Math.max(-100,x-75),0,Math.max(-99,x+110),0);
  grad.addColorStop(0,'#704e4caa');grad.addColorStop(.3,'#ffe9c9');grad.addColorStop(.7,'#f8dcb5');grad.addColorStop(1,'#fff0d100');g.fillStyle=grad;g.fillRect(x-100-H*.24,0,220+H*.24,H);
  g.restore();
  for(let i=0;i<12;i++){const yy=(i*83+24)%H,xx=x-H*.24*(1-yy/H)+12*sin(i+a*7);if(xx>0&&xx<420)brush(g,'twinkle',xx,yy,6+i%4*3,0,a,.7)}
 }
 function paint(s,t,drawing){
  if(!ready)return;
  const g=art(cv,420,levelHeight);g.clearRect(0,0,420,levelHeight);
  const motion=smallMotion.matches?0:t;
  const b=null,scroll=0;
  if(s.loom.winding){g.save();felt.weaving(g,s);g.restore();birthPage(g,s);return}
  g.save();g.scale(1,upperHeight/690);g.beginPath();g.rect(0,0,420,690);g.clip();
  g.save();g.resetTransform();g.drawImage(plate,0,0);g.restore();
  g.save();g.translate(0,-scroll);
  if(scroll<636){
   if(s.planetIndex===0)felt.scene(g,motion);else planetMechanics(g,s,motion);
  feverGold(g,s,motion);
  if(!smallMotion.matches)for(let i=0;i<16;i++)brush(g,'twinkle',18+(i*179)%382,59+(i*43)%460,3+i%5,0,0,.44+.33*Math.sin(i+motion*1.7));
  const idle=!s.running&&!s.finished;
  const fade=s.intro?sm(sat((s.intro.p-.08)/.77)):(idle?0:1);
  const demo=[[88,224,2],[326,220,0],[308,328,4],[114,405,1],[295,460,3]];
  for(const p of s.pegs){
   g.globalAlpha=1;
   if(idle&&((p.y>=459&&p.y<=530&&(p.x>335||p.x<85))||demo.some(([x,y])=>Math.hypot(x-p.x,y-p.y)<39)||Math.hypot(p.x-210,p.y-354)<55||p.y>519))g.globalAlpha=fade;
   const size=2*p.r+.8;
   if(s.planetIndex===0)stampPart(g,'peg',p.x,p.y,size*1.23);else planetPeg(g,p,s.planetIndex);
   if(p.moving)brush(g,'twinkle',p.x,p.y-3,9)
  }
  g.globalAlpha=1-fade;
  if(idle)for(const [x,y,i] of demo){
   felt.bubble(g,i,x,y+2*Math.sin(motion+i),23)
  }
  g.globalAlpha=fade;
  if(fade)juiceTargets(g,s,motion);
  if(fade)for(const q of s.bubbles){
   growingBubble(g,s,q)
  }
  g.globalAlpha=1;
  if(s.train&&!b)arrivals(g,s);else gates(g,s,t);gateFalls(g,s);
  if(!smallMotion.matches)felt.paintDrops(g,s,t);
  for(const a of s.arrows)road(g,a,false);
  if(drawing)road(g,drawing,true);
  for(const b of s.balls){if(b.rail)road(g,b.rail.path,false);marble(g,b)}
  if(idle){
   g.save();g.globalAlpha=1-sm((s.intro?.p||0)/.35);
   const x=210,y=339+3*Math.sin(motion*2);
   g.save();
   const trail=g.createLinearGradient(112,407,x,y);
   trail.addColorStop(0,'#ffbda100');trail.addColorStop(1,'#ffe6bd');
   g.strokeStyle=trail;g.shadowColor='#ffb079';g.shadowBlur=6;
   for(let j=-1;j<=1;j++){g.beginPath();g.moveTo(112,407+7*j);g.bezierCurveTo(146,340+j*6,167,401+6*j,x,y);g.lineWidth=1.6;g.stroke()}
   g.restore();
   if(!s.intro){glow(g,x,y,49,'#fdd99d77');stampPart(g,'orb',x,y,64)}
   label(g,s.planet.name,210,388,25,cream);
   label(g,s.planetIndex===0?'一起去收毛絮吧！':s.planet.mechanic+'・一起去收毛絮！',210,417,15,gold);g.restore()
  }
  if(!b)header(g,s,motion);
  juiceNotice(g,s,motion);
  const spot=s.intro?arrival(g,s):null;
  drawMouse(g,s,motion);follow(g,s,t,drawing,spot);
  feverGold(g,s,motion,true);
  if((!s.running&&!s.intro&&!s.finished)||(s.train&&!s.finalLaunch&&s.time>=Engine.TRAIN_READY)){
   goCard(g,motion)
  }else if(s.card&&s.time-s.card.at<1.45){
   const u=s.time-s.card.at,a=Math.min(1,u*9,(1.45-u)*2.5);
   g.save();g.translate(210,151-9*Math.sin(Math.min(1,u*4)*Math.PI));g.scale(1+.09*Math.sin(Math.min(1,u*4)*Math.PI),1);g.globalAlpha=.74*a;
   g.beginPath();g.moveTo(-148,-20);g.lineTo(142,-24);g.lineTo(153,20);g.lineTo(-147,25);g.closePath();g.fillStyle='#594555';g.fill();
   label(g,s.card.text,0,0,29,s.card.color,'center',295);g.restore()
  }
  if(!b)for(const e of s.events.slice(-4)){
   const a=Math.min(1,e.ttl*2),x=clamp(e.x,48,372);
   g.save();g.globalAlpha=a;
   if(!smallMotion.matches)for(let i=0,n=Math.min(10,4+Math.floor(s.combo/4));i<n;i++){
    const angle=i*Math.PI*2/n,dist=7+(26+Math.min(20,s.combo))*(1.1-e.ttl);
    brush(g,'twinkle',e.x+dist*Math.cos(angle),e.y+dist*Math.sin(angle),4+2*(i%2))
   }
   if(!e.text.includes('移動木樁')&&!e.text.startsWith('FEVER')&&!e.text.startsWith('星梭解放')&&!e.text.startsWith('最後一球')&&!e.text.startsWith('末段解放')&&!e.text.startsWith('星梭分裂')&&!e.text.startsWith('同色連鎖')&&!Engine.SKILLS.some(name=>e.text.startsWith(name)))label(g,e.text,x,e.y-9,14,cream,'center',Math.min(x,420-x)*2);
   g.restore()
  }
  }
  g.restore();
  g.restore();
  reserveTray(g,s,t);birthPage(g,s);
 }
 return {layout,load,paint,icons}
}
