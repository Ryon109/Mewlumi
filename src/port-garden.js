// Starwish Port: one lightweight CSS paper stage; saved cats supply all appearance and identity.
const portSlots=[
 {x:35,y:54,size:15,path:'wander',dx:14},
 {x:58,y:58,size:15,path:'sleep',dx:0},
 {x:25,y:73,size:17,path:'sleep',dx:0},
 {x:13,y:48,size:13,path:'box',dx:0},
 {x:58,y:44,size:11,path:'idle',dx:0},
 {x:45,y:40,size:10,path:'idle',dx:0},
 {x:44,y:63,size:14,path:'play',dx:10},
 {x:66,y:49,size:12,path:'wander',dx:-11},
 {x:54,y:79,size:18,path:'wander',dx:12},
 {x:49,y:92,size:18,path:'play',dx:-10}
];
const portSpriteCache=new Map();
function portHash(text){let h=2166136261;for(const c of String(text)){h=Math.imul(h^c.charCodeAt(0),16777619)}return h>>>0}
function portRoster(cats){return cats.slice(0,10).map((c,i)=>{
 const slot=portSlots[i],seed=portHash(c.id),size=bodyScaleFor(c.o);
 // Assign stable small actions to each space; no random genetic changes.
 const sleepy=slot.path==='sleep'||slot.path==='idle'&&[0,3].includes(c.nature);
 const motion=slot.path==='idle'&&c.nature===2?'play':slot.path;
 return {c,slot,index:i,seed,size:slot.size*size,motion,sleepy}
})}
function drawPortSprite(canvas,c,closed,wag){
  const g=art(canvas,240,240),seed=portHash(c.id);
  kitty(g,c.o,111,138,85,0,0,closed,false,0,0,wag?.16:0);
  const pixels=g.getImageData(0,0,240,240),a=pixels.data;
  const original=new Uint8ClampedArray(a);
  function noise(x,y){return ((Math.imul((x+1)^seed,73856093)^Math.imul(y+1,19349663))>>>0)%101/100-.5}
  // Fine short felt fibres, gentle warm volume and irregular hair edge derived from
  // this cat's own image. Keep the original markings; never recolour or re-roll.
  for(let y=1;y<239;y++)for(let x=1;x<239;x++){
   const i=(y*240+x)*4,alpha=a[i+3],grain=noise(x,y),coarse=noise(x>>1,y>>1);
   if(alpha>20){
    const nx=(x-111)/90,ny=(y-138)/90,rr=nx*nx+ny*ny;
    const body=rr<1.3&&y>56;
    const light=body?(.93 + .11*Math.max(0,1-Math.hypot(nx+.32,ny+.43))-.10*Math.max(0,ny)+.024*Math.sin(y*.16)):1;
    const d=grain*19+coarse*15+2.5*Math.sin(x*2.7+y*1.8);
    for(let k=0;k<3;k++)a[i+k]=clamp(original[i+k]*light+d+(k===0?2:0),0,255);
    if(alpha<254)a[i+3]=clamp(alpha+grain*34,0,255);
   }else if(grain>.28){
    for(const d of [-4,4,-960,960]){
     const j=i+d;if(original[j+3]>205){
      a[i]=original[j];a[i+1]=original[j+1];a[i+2]=original[j+2];a[i+3]=70+Math.round(80*grain);break
     }
    }
   }
  }
  g.putImageData(pixels,0,0)
}
function portSprite(c,closed=false,wag=false){
 const key=JSON.stringify([c.id,c.o,closed,wag]);
 if(portSpriteCache.has(key))return portSpriteCache.get(key);
 let url;
 try{
  // The same canonical paper portrait function draws all of the coat, palette and print genes.
  // Render once to a shared small 2D texture, with a subtle felt-fibre grain. Never instantiate WebGL.
  const canvas=document.createElement('canvas');canvas.width=canvas.height=240;
  drawPortSprite(canvas,c,closed,wag);url=canvas.toDataURL('image/png');
 }catch(e){}
 if(!url||url==='data:,')url=fallbackPortrait(c.o);
 if(portSpriteCache.size>=36)portSpriteCache.delete(portSpriteCache.keys().next().value);
 portSpriteCache.set(key,url);return url
}
// Only trusted drawing functions go into the worker. Genes travel as structured data.
let cancelSprites=null;
function hydrateGarden(cats){
 const jobs=[];
 for(const [selector,closed,wag] of [['.portOpen',false,false],['.portShut',true,false],['.portWag',false,true]]){
  for(const el of document.querySelectorAll('.portGarden .portCat')){
   const c=cats.find(v=>v.id===el.dataset.v);if(!c)continue;
   const key=JSON.stringify([c.id,c.o,closed,wag]);
   if(!portSpriteCache.has(key))jobs.push({img:el.querySelector(selector),key,c,closed,wag})
  }
 }
 if(!jobs.length)return;
 let worker,url,timer,stopped=false,busy=false;
 function release(){worker?.terminate();worker=null;if(url)URL.revokeObjectURL(url);url=null}
 function cancel(){stopped=true;clearTimeout(timer);release();document.removeEventListener('visibilitychange',pump)}
 cancelSprites=cancel;
 function finish(src){
  if(stopped)return;
  const {img,key}=jobs.shift();
  if(!portSpriteCache.has(key)&&portSpriteCache.size>=36)portSpriteCache.delete(portSpriteCache.keys().next().value);
  portSpriteCache.set(key,src);if(img.isConnected)img.src=src;
  busy=false;pump()
 }
 function pump(){
  if(stopped||busy)return;
  if(!jobs.length){cancel();cancelSprites=null;return}
  if(document.hidden)return;
  busy=true;
  const {c,closed,wag}=jobs[0];
  if(worker)worker.postMessage({c,closed,wag,spots:c.o.shape?spotsFor(c.o):null});
  else timer=setTimeout(()=>finish(portSprite(c,closed,wag)),24)
 }
 try{
  if(typeof OffscreenCanvas!=='undefined'&&typeof Worker!=='undefined'){
   const code=['"use strict";const {sin,cos,PI}=Math,TAU=2*PI,starCols='+JSON.stringify(starCols)+';',
    'const art='+art+',clamp='+clamp+';',portHash,drawPortSprite,kitty,oval,path,paint,star,shadow,gradient,radial,
    'let points;function spotsFor(){return points}',
    'onmessage=async({data:d})=>{try{points=d.spots;const c=new OffscreenCanvas(240,240);drawPortSprite(c,d.c,d.closed,d.wag);postMessage(new FileReaderSync().readAsDataURL(await c.convertToBlob()))}catch{postMessage(null)}}'].join('\n');
   url=URL.createObjectURL(new Blob([code],{type:'text/javascript'}));worker=new Worker(url);
   worker.onerror=e=>{e.preventDefault();release();busy=false;pump()};
   worker.onmessage=e=>{if(e.data)finish(e.data);else{release();busy=false;pump()}}
  }
 }catch{release()}
 document.addEventListener('visibilitychange',pump);pump()
}
function portGardenMarkup(cats,total=cats.length,away=0,defer=false){
 const residents=portRoster(cats);
 const slots=residents.map(({c,slot,index,seed,size,motion,sleepy})=>{
  const delay=-(seed%700)/100,period=4.5+(seed%370)/100;
  const preview=defer?fallbackPortrait(c.o):null;
  const sprite=(closed,wag)=>defer?(portSpriteCache.get(JSON.stringify([c.id,c.o,closed,wag]))||preview):portSprite(c,closed,wag);
  const open=sprite(false,false),shut=sprite(true,false),wag=sprite(false,true);
  const name=safe(c.name),label=safe(c.name+'，'+traitSummary(c.o)+'，'+personal[c.nature]+'，'+bodySizeLabel(c.o));
  return '<button type="button" class="portCat port-'+motion+(sleepy?' isSleep':'')+'" data-act="profile" data-slot="'+index+'" data-v="'+safe(c.id)+'" aria-label="'+label+'" title="'+label+'" style="--px:'+slot.x+'%;--py:'+slot.y+'%;--sz:'+size.toFixed(2)+'%;--dx:'+slot.dx+'%;--delay:'+delay+'s;--period:'+period+'s;z-index:'+Math.round(20+slot.y*2)+'">'+
    '<span class="portCatShadow" aria-hidden="true"></span><img draggable="false" class="portOpen" src="'+open+'" alt=""><img draggable="false" class="portWag" src="'+wag+'" alt=""><img draggable="false" class="portShut" src="'+shut+'" alt="">'+
    '<span class="portSleep" aria-hidden="true">z z</span><img class="portToy" src="./assets/images/port-yarn.webp" alt="">'+
    '<span class="portMeow" aria-hidden="true">喵♪</span><span class="portCatName">'+name+(c.origin===-1?'・✦ 初願之子':'')+'</span></button>'
 }).join('');
 // CSS, not game timers, animates the sky. The stage contains no fictional cats even when empty.
 const stars=Array.from({length:18},(_,i)=>'<i style="left:'+((17+i*43)%95+2)+'%;top:'+((3+i*17)%28+2)+'%;--blink:'+(-(i%7)*.71)+'s;--glow:'+((i%3)+2)+'px"></i>').join('');
 const full=total>=10;
 return '<section class="portGarden" aria-label="星願港等候庭園">'+
 '<div class="portBackdrop" aria-hidden="true"></div><div class="portSky">'+stars+
 '<button type="button" class="portTrainEntry" data-act="portTrain" aria-label="搭乘背景星願列車"><img class="portTrain" src="./assets/images/port-train.webp" alt=""><span>星願列車 ›</span></button></div>'+
 '<div class="portWater" aria-hidden="true"><i></i><i></i><i></i></div>'+
 '<div class="portNature" aria-hidden="true"><img class="portFoliage f1" src="./assets/images/port-foliage.webp" alt=""><img class="portFoliage f2" src="./assets/images/port-foliage.webp" alt=""><img class="portFoliage f3" src="./assets/images/port-foliage.webp" alt=""></div>'+
 '<header class="portGardenHead"><div><small>✦ 星願港 ✦</small><h2>等候庭園</h2><span class="portCount">'+total+' / 10 隻'+(away?' ・'+away+' 出遊中':'')+(full?' ・庭園住滿囉':'')+'</span></div>'+btn(icon('box')+' 收禮物','import','portGift')+'</header>'+
 '<button type="button" class="portHouseEntry" data-act="portHome" aria-label="進入星願小屋"><i></i><span>小屋</span></button>'+
 '<button class="portTouch pond" data-act="portTouch" data-v="pond" aria-label="點一下魚池" title="魚池"></button><button class="portTouch leaves" data-act="portTouch" data-v="leaves" aria-label="摸摸葉子" title="葉子"></button><button class="portTouch lamp" data-act="portTouch" data-v="lamp" aria-label="點亮星願燈" title="星願燈"></button><button class="portTouch watering" data-act="portTouch" data-v="watering" aria-label="拿水壺澆花" title="澆花"></button>'+
 '<div class="portResidents" role="group" aria-label="在庭園等候的星糰喵">'+slots+'</div>'+
 '<img class="portBoxLip" src="./assets/images/port-box-lip.webp" alt="" aria-hidden="true" '+(residents.some(v=>v.motion==='box')?'':'hidden')+'> '+
 (!residents.length?'<div class="portEmpty"><h3>'+(away?'小旅人正在出遊':'庭園正在等第一位小旅人')+'</h3><p>'+(away?'牠們很快就會回到星願港。':'等你編織出新的星糰喵，牠就會在這裡生活。')+'</p>'+(away?jump('查看旅途','box','portLeaf'):'<small>✦ 點背景的星願列車出發</small>')+'</div>':'')+
 '<div class="portGardenFoot">'+btn('<img src="./assets/images/port-notice-felt.webp" alt=""><span>委託公告欄</span>','missionBoard','portLeaf sceneProp noticeProp')+btn('<img src="./assets/images/port-travel-basket-felt.webp" alt=""><span>自由出遊</span>','missionDetail','portLeaf sceneProp outingLeaf basketProp','outing|outing')+jump('<img src="./assets/images/port-mailbox-felt.webp" alt=""><span>星願箱</span>','box','portLeaf sceneProp mailProp')+'</div></section>'
}
// Connected safe spots around paths, beds and wooden platforms. Cats travel briefly
// between unoccupied neighbours without inventing or mutating any saved characters.
const portNeighbors=[[3,6,7],[7,4],[6,8,3],[0,2,5],[5,7],[3,4],[0,2,7,8],[0,1,4,6],[2,6,9],[8]];
function portChooseSlot(index,occupied,nature,random){
 const options=portNeighbors[index].filter(i=>!occupied.has(i));
 if(!options.length)return index;
 const preferred=options.filter(i=>[0,3].includes(nature)?['sleep','box','idle'].includes(portSlots[i].path):[1,5].includes(nature)?['play','wander'].includes(portSlots[i].path):true);
 const pool=preferred.length?preferred:options;return pool[Math.floor(random*pool.length)%pool.length]
}
let portQiUntil=0,portNextQiRoll=0,portTicker=null,portTick=0,portFinish=null,portNextMeow=0,portNextButterfly=0;
function stopPortMotion(){cancelSprites?.();cancelSprites=null;clearInterval(portTicker);clearTimeout(portFinish);portTicker=portFinish=null;clearTimeout(portHomeTimer);portHomeTimer=null}
function rollPortQi(random=Math.random,now=Date.now()){
 if(now<portNextQiRoll)return false;portNextQiRoll=now+180000;
 if(random()>=.08)return false;portQiUntil=now+35000;return true
}
function mountPortQi(){
 const garden=q('.portGarden');if(!garden||Date.now()>=portQiUntil)return;
 if(garden.querySelector('.portQiVisitor'))return;
 const b=document.createElement('button');b.type='button';b.className='portQiVisitor';b.dataset.act='portQiTalk';b.setAttribute('aria-label','祈來庭園拜訪');b.innerHTML='<img src="'+qiAvatar+'" alt="紙片祈"><span>祈來了 ✦</span>';garden.append(b)
}
function portQiTalk(){
 if(Date.now()>=portQiUntil)return;
 const lines=['今天的花開得很漂亮呢。','我不是來檢查的啦，只是來看看小旅人。','不要一直摸星糰喵，牠們也要休息喔。','你的星願，我有好好收著。'];
 fx('glass_001',.21);toast('祈：「'+lines[Math.floor(Math.random()*lines.length)]+'」',3000)
}
function renderPortGarden(){
 stopPortMotion();$('panel').innerHTML=portGardenMarkup(st.port.filter(c=>!missionIsAway(c.id,st)),st.port.length,st.port.filter(c=>missionIsAway(c.id,st)).length,true);hydrateGarden(st.port);portTick=0;mountPortQi();
 portNextButterfly=performance.now()+1800;portNextMeow=performance.now()+6500;
 portTicker=setInterval(portMoveOne,3400)
}
function setPortPose(el,c,index,walking=false){
 const s=portSlots[index],m=s.path==='idle'&&c.nature===2?'play':s.path;
 el.dataset.slot=String(index);
 for(const prop of ['wander','sleep','box','idle','play','moving'])el.classList.remove('port-'+prop);
 el.classList.add('port-'+(walking?'moving':m));
 el.classList.toggle('isSleep',!walking&&(s.path==='sleep'||s.path==='idle'&&[0,3].includes(c.nature)));
 el.style.setProperty('--px',s.x+'%');el.style.setProperty('--py',s.y+'%');
 el.style.setProperty('--sz',(s.size*(bodyScaleFor(c.o))).toFixed(2)+'%');el.style.setProperty('--dx',s.dx+'%');
 el.style.zIndex=String(Math.round(20+s.y*2))
}
function portAmbient(garden,cats,now,random=Math.random,reduced=false){
 if(!reduced&&now>=portNextButterfly){
  portNextButterfly=now+6500+random()*12500;
  if(garden.querySelectorAll('.portButterfly').length<2){
   const butterfly=document.createElement('span');butterfly.className='portButterfly';
   if(random()<.5)butterfly.classList.add('rtl');
   butterfly.style.setProperty('--flyY',(25+random()*40).toFixed(1)+'%');
   butterfly.style.setProperty('--flyDuration',(5+random()*4).toFixed(1)+'s');
   butterfly.style.setProperty('--wing',['#ffcea3','#dcbbff','#ffe9a7','#b2e3d0'][Math.floor(random()*4)]);
   butterfly.innerHTML='<i></i><b></b>';garden.querySelector('.portNature').append(butterfly);
   butterfly.addEventListener('animationend',()=>butterfly.remove(),{once:true})
  }
 }
 if(now>=portNextMeow){
  portNextMeow=now+9000+random()*14000;
  const awake=cats.filter(el=>!el.classList.contains('isSleep'));
  if(awake.length&&ac&&!vol.mute&&ac.state==='running'){
   const el=awake[Math.floor(random()*awake.length)],c=st.port.find(v=>v.id===el.dataset.v);
   if(c){voice('meow7',c.o,true);el.classList.remove('talking');void el.offsetWidth;el.classList.add('talking')}
  }
 }
}
function portMoveOne(){
 if(page!=='port'||document.hidden||!$('cover').hidden)return;
 const garden=q('.portGarden');if(!garden){stopPortMotion();return}if(Date.now()>=portQiUntil)garden.querySelector('.portQiVisitor')?.remove();
 const cats=[...garden.querySelectorAll('.portCat')],reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 portAmbient(garden,cats,performance.now(),Math.random,reduced);
 if(!cats.length||reduced)return;
 const el=cats[portTick++%cats.length],c=st.port.find(v=>v.id===el.dataset.v);
 if(!c)return;const old=+el.dataset.slot,occupied=new Set(cats.filter(v=>v!==el).map(v=>+v.dataset.slot));
 const next=portChooseSlot(old,occupied,c.nature,stream(portHash(c.id)^portTick)());
 if(next===old)return;
 setPortPose(el,c,next,true);garden.querySelector('.portBoxLip').hidden=!cats.some(v=>+v.dataset.slot===3);
 clearTimeout(portFinish);portFinish=setTimeout(()=>{if(el.isConnected)setPortPose(el,c,next,false)},1650)
}

function portPack(id){
 if(!st.port.some(c=>c.id===id)||st.port.some(c=>c.id===id&&c.origin===-1))return;
 if(!selectedBox.includes(id)){
  if(selectedBox.length>=5){turnRoute('box');toast('星願箱已滿，先取出一隻吧。');return}
  selectedBox.push(id)
 }
 turnRoute('box')
}

let portHomeTimer=null;
function enterPortHome(){
 const house=q('.portHouseEntry');if(page!=='port'||!house||portHomeTimer!==null)return;
 house.classList.add('entering');fx('glass_001',.35,1.05);
 portHomeTimer=setTimeout(()=>{portHomeTimer=null;if(page==='port')turnRoute('home')},280)
}

// Touch-only garden ambience. No rewards, timers are bounded and no persistent drawing loop.
let portFxAt=0;
function portTouch(k){
 if(page!=='port'||!$('cover').hidden||performance.now()-portFxAt<180)return;portFxAt=performance.now();
 const g=q('.portGarden');if(!g)return;const b=g.querySelector('.portTouch.'+k);if(!b)return;
 if(k==='pond'){fx('glass_001',.16,1.4);for(let i=0;i<7;i++){const e=document.createElement('i');e.className='portTapBubble';e.style.cssText='left:'+(26+i*8)+'%;top:'+(55+(i%3)*6)+'%;--delay:'+(i*.09)+'s';b.append(e);setTimeout(()=>e.remove(),1050+i*90)}}
 else if(k==='leaves'){const f=g.querySelector('.portFoliage.f1');f?.classList.remove('portTapSway');void f?.offsetWidth;f?.classList.add('portTapSway');fx('cloth2',.16);for(let i=0;i<5;i++){const e=document.createElement('i');e.className='portTapStar';e.textContent='✦';e.style.cssText='left:'+(20+i*13)+'%;top:'+((i%2)*15)+'%;--delay:'+(i*.07)+'s';b.append(e);setTimeout(()=>e.remove(),950)}}
 else if(k==='watering'){
  fx('glass_001',.20,.85);b.classList.remove('portPour');void b.offsetWidth;b.classList.add('portPour');
  for(let i=0;i<9;i++){const e=document.createElement('i');e.className='portWaterDrop';e.style.cssText='left:'+(18+i*6)+'%;top:'+(40+(i%3)*6)+'%;--delay:'+(i*.065)+'s;--dropX:'+((i-4)*9)+'px;';b.append(e);setTimeout(()=>e.remove(),1250+i*65)}
  for(let i=0;i<4;i++){const star=document.createElement('i');star.className='portWaterBloom';star.textContent='✦';star.style.cssText='left:'+(10+i*20)+'%;top:82%;--delay:'+(i*.12+.52)+'s;';b.append(star);setTimeout(()=>star.remove(),1250+i*120)}
 }
 else{b.classList.remove('portTapGlow');void b.offsetWidth;b.classList.add('portTapGlow');fx('glass_001',.22,1.2)}
}
