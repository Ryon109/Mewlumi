// One settled state per round. Never credit from a dialog, animation or pointer callback.
function spinYield(colors,mul,hits=0,reserve=false){
 const raw=threadTotal(colors)*mul;
 const total=raw?Math.min(30,Math.round(5+(reserve?.74:.64)*Math.sqrt(raw)+Math.min(4,hits*.45))):0;
 const shares=colors.map(n=>raw?total*n*mul/raw:0),out=shares.map(Math.floor);
 let rest=total-threadTotal(out);
 const order=shares.map((n,i)=>i).sort((a,b)=>(shares[b]-out[b])-(shares[a]-out[a]));
 for(let i=0;i<rest;i++)out[order[i]]++;
 return {raw,total,colors:out}
}
function depositTrain(round,bag){
 if(!round.finished||round.receipt)return false;
 const receipt=spinYield(round.colors,round.mul,round.hits,!!round.reserve);
 const allocation=receipt.colors,remaining=allocation.slice(),used=remaining.map(()=>0);
 let made=0;
 // Distribute each colour across exact 100-fibre recipes; preserve all excess.
 for(let j=0;j<receipt.total;j++){
  const i=remaining.map((n,i)=>i).filter(i=>remaining[i]>0).sort((a,b)=>
   (allocation[b]*(j+1)/receipt.total-used[b])-(allocation[a]*(j+1)/receipt.total-used[a]))[0];
  remaining[i]--;used[i]++;made+=bankThread(bag,i,1)
 }
 bag.rounds++;bag.best=Math.max(bag.best,receipt.total);round.receipt={...receipt,made};
 return true
}

// One power per tail star. Store a selection preference separately from the save.
const tailAbility=[2,0,3,4,1];
function creekParty(){
 const cats=[...st.home,...st.port].filter(c=>typeof missionIsAway!=='function'||!missionIsAway(c.id,st));
 if(cats.length)return cats;
 return ['桃桃','小海','芋圓','奶油','橘子'].map((name,i)=>{
  const o={...base,star:i,coat:[1,2,7,0,3][i]};
  themeFor(o,[0,9,4,1,8][i]);
  return {id:'trial.'+i,name,o,guest:true}
 })
}
const creek=(()=>{
 const field=$('field'),scene=$('creek'),artwork=creekArt(),live=$('creekLive');
 let s,seed,party,selected,accumulator=0,gesture=null,view,ready=false,loading=false,blocked=false,lastDraw=-100;
 const active=()=>page==='pin'&&isStoryPlanet(st.world);
 const canPlay=()=>active()&&ready&&!blocked&&!turning&&$('cover').hidden&&!suspended&&!s?.birthTransition&&!s?.resultPending&&!['birth','newborn'].includes(s?.loom.winding?.mode);
 function cancel(){
  gesture=null
 }
 function inputs(){
  const w=s.loom.winding;
  field.classList.toggle('substage',!!w);if(w){$('reserveOne').hidden=true;$('reserveAll').hidden=true;$('mouseTarget').hidden=true;}if(w)$('companionSkill').hidden=true;
  const was=field.classList.contains('winding');field.classList.toggle('winding',!!w);
  if(ready&&was!==!!w)resize();
  $('weaveDex').hidden=!w||['birth','newborn'].includes(w.mode);
  $('rest').setAttribute('aria-label',w?'保留毛線球，離開誕生':'暫停與遊戲說明');
  $('current').setAttribute('aria-label',w?'畫圈捲線，然後撫摸毛線球':'點左或右拱門發射，在星梭前方畫線引導')
 }
 function wind(n){
  const w=s.loom.winding;if(!w)return;
  if(w.mode==='choose'){w.mode='wheel';fx('glass_001',.42);return}
  if(!['roll','pet'].includes(w.mode))return;
  const key=w.mode==='pet'?'pet':'wind',before=Math.floor(w[key]*5);w[key]=sat(w[key]+n+1e-10);
  if(Math.floor(w[key]*5)>before)fx('cloth2',.53,.8+w[key]*.4)
 }
 function startBirth(){
  if(!s||!active()||s.running&&!s.finished||s.intro||s.birthTransition||s.loom.winding||foreign||st.pending||!st.shuttle.yarn.length)return false;
  if(st.port.length>=10){toast('星願港已滿，毛線球已保留。');return false}
  setMusicScene('birth');const bag=st.shuttle;
  if(!bag.birthCat){recipeView(startBirth);s.resetAfterResult=false;return true}
  const recipe=bag.yarn[0].slice(),win=weightedWish(recipe,stream(bag.birthSeed)());
  const weights=recipe.map(v=>v*100/village.cost);let a=-Math.PI/2;
  const sectors=weights.flatMap((v,i)=>{if(!v)return [];const span=v*Math.PI/50,mid=a+span/2;a+=span;return [{i,mid,span}]});
  closeModal(false);s.resetAfterResult=false;cancel();
  const w={mode:'roll',at:0,age:0,wind:0,shown:0,pet:0,win,recipe,seed:bag.birthSeed,weights,sectors};
  s.birthTransition={kind:'enter',age:0,w,switched:false};fx('glass_001',.35,.9);
  live.textContent='毛絮聚集，準備編織。';syncFrames();return true
 }
 function returnBirth(destination=null){s.birthTransition={kind:'return',age:0,switched:false,w:s.loom.winding,destination};cancel();syncFrames()}
 function transitionFrame(dt){
  const tr=s.birthTransition;tr.age+=dt;
  const middle=tr.kind==='enter'?1.18:.52,end=tr.kind==='enter'?1.78:1.12;
  if(!tr.switched&&tr.age>=middle){tr.switched=true;if(tr.kind==='return')clearBirthReveal();s.loom.winding=tr.kind==='enter'?tr.w:null;inputs();fx('open_002',.23,.8)}
  if(tr.age>=end){s.birthTransition=null;if(tr.kind==='return'){s.afterBirth=true;setMusicScene('pin');if(tr.destination)turnRoute(tr.destination,tr.destination==='port'?qiAfterBirth:null)}
   else live.textContent='畫圈捲毛線。'}
 }
 function completeYarn(){
  const w=s.loom.winding;if(!w||w.pet<1||w.done)return;
  w.done=true;const c=consumeYarnCat(w.recipe,w.win,w.seed);
  if(!c){returnBirth();return}
  fx('maximize_005',.55);showNewborn(c,w)
 }
 function showNewborn(c,w){
  w.mode='newborn';w.name=c.name;w.revealReady=false;w.done=true;cancel();
  birthReveal(c,returnBirth,()=>{w.revealReady=true});
 }
 function recoverBirth(c){
  if(!s||!c)return false;
  setMusicScene('birth');const win=Number.isInteger(c.o.wish)?c.o.wish:Math.max(0,[1,4,0,2,3].indexOf(c.o.star));
  const w={mode:'newborn',at:12.65,age:12.65,wind:1,shown:1,pet:1,win,weights:[20,20,20,20,20],sectors:[],done:true};
  s.loom.winding=w;inputs();showNewborn(c,w);syncFrames();return true
 }
 function phaseFrame(dt){
  const w=s.loom.winding;if(!w)return;
  w.age+=dt;
  if(w.mode==='roll'){
   w.shown=Math.min(w.wind,w.shown+dt*.25);
   w.at=Math.min(1.94+w.shown*3.9,w.at+dt*1.45);
   if(w.shown>=1&&w.at>=5.83)w.mode='rise';
  }else if(w.mode==='rise'){
   w.at=Math.min(7.08,w.at+dt*1.1);
   if(w.at>=7.08){w.mode='choose';live.textContent='點一下毛線球，看看願望石。'}
  }else if(w.mode==='wheel'){
   w.at=Math.min(9.56,w.at+dt*.88);
   if(w.at>=9.56){w.mode='pet';fx('glass_001',.42);live.textContent='願望石 '+Engine.NAMES[w.win]+'，請撫摸毛線球'}
  }else if(w.mode==='pet'){
   w.at=Math.min(9.56+w.pet*1.92,w.at+dt*1.25);
   if(w.pet>=1&&w.at>=11.47){w.mode='birth';$('weaveDex').hidden=true;cancel()}
  }else if(w.mode==='birth'&&!w.done){
   w.at=Math.min(12.65,w.at+dt*.9);
   if(w.at>=12.65)completeYarn()
  }else if(w.mode==='newborn'&&w.revealReady){w.at=Math.min(14.8,w.at+dt*1.2)}
 }
 function spinFrame(dt){
  const event=Fiber.advance(s,dt);
  if(event==='push')fx('switch_002',.40,.7);
  if(event==='award'){fx('confirmation_002',.5,1.21);live.textContent='自動收成 '+s.loom.lastBonus+' 點'}
 }
 function visit(){
  seed=nextKey()||1;
  party=creekParty();
  let prior;
  try{prior=localStorage.getItem('mewlumi.follower')}catch{}
  selected=party.find(c=>c.id===prior)||party[0];
  const companion=tailAbility[selected.o.star];
  // Fiber places the starting bubbles and reserves the prop footprints.
  s=Engine.create(seed,companion,st.world);
  Fiber.attach(s,seed,true);Engine.attachMouse(s,seed);s.polish=true;s.follower=selected;accumulator=0;cancel();inputs();
  if(!loading){
   loading=true;
   artwork.load(()=>{ready=true;$('loadingCreek').hidden=true;if(active())resize()})
  }
  live.textContent=s.planet.name+'，點左或右拱門開始。'+s.planet.desc;
  $('talent').disabled=false;describe()
 }
 function resize(){
  if(!active()||!s)return;
  cancel();
  const style=getComputedStyle(scene),w=scene.clientWidth,h=scene.clientHeight;
  const left=parseFloat(style.paddingLeft),top=parseFloat(style.paddingTop);
  const width=w-left-parseFloat(style.paddingRight),height=h-top-parseFloat(style.paddingBottom);
  // Match the approved 9:16 layout, and use extra height on tall phones without stretching the tray.
  const levelHeight=s.loom.winding?747:clamp(420*height/Math.max(width,1),Engine.FIELD_H,840);
  const upperHeight=s.loom.winding?690:Engine.FIELD_UPPER+levelHeight-Engine.FIELD_H;
  const scale=Math.min(width/420,height/levelHeight);
  blocked=width<292||height<480||matchMedia('(orientation: landscape) and (pointer:coarse)').matches;
  $('rotateHint').hidden=!blocked;
  if(blocked){blur();return}
  const x=left+(width-420*scale)/2,y=top+(height-levelHeight*scale)/2;
  view={w,h,x,y,scale,seed,planetIndex:s.planetIndex,levelHeight,upperHeight,dpr:Math.min(matchMedia('(pointer:coarse)').matches?1.5:2.5,devicePixelRatio||1,2400/Math.max(w,h))};
  Object.assign(field.style,{left:x+'px',top:y+'px',width:420*scale+'px',height:levelHeight*scale+'px'});
  const center=y=>100*y*upperHeight/690/levelHeight+'%';
  for(const id of ['west','east'])$(id).style.top=s.loom.winding?'':center(117);
  $('rest').style.top=s.loom.winding?'':center(32);
  $('threadBag').style.top=s.loom.winding?'':center(31);
  $('talent').style.top=s.loom.winding?'':center(663);
  artwork.layout(view);artwork.paint(s,gameTime);syncReserveButtons();syncMouseButton()
 }
 function syncReserveButtons(){
  const one=$('reserveOne'),all=$('reserveAll'),r=s?.reserve;
  const visible=!!(r&&view&&!s.loom.winding&&!s.birthTransition&&!s.train&&!s.finished&&!r.closed);
  one.hidden=all.hidden=!visible;if(!visible)return;
  const can=!!(r.count&&s.running&&!s.intro&&s.time<44);
  one.disabled=all.disabled=!can;
  const center=100*(view.upperHeight+46)/view.levelHeight+'%';
  one.style.top=all.style.top=center;
  one.style.height=Math.max(44,92*view.scale)+'px';
  all.style.height=Math.max(44,58*view.scale)+'px';
  if(one.dataset.stock!==String(r.count)){
   one.dataset.stock=String(r.count);one.setAttribute('aria-label','釋放一顆星梭，現有 '+r.count+' 顆');
   all.setAttribute('aria-label','一次放出 '+r.count+' 顆星梭')
  }
 }
 function activateReserve(all=false){
  if(!canPlay()||!Engine.releaseReserve(s,all))return;
  fx('glass_001',.42,1.12);live.textContent=all?'準備放出全部蓄星！':'準備放出一顆蓄星！';syncReserveButtons()
 }
 function syncMouseButton(){
  const el=$('mouseTarget'),m=s?.mouse,visible=!!(m&&m.status==='active'&&s.running&&!s.train&&!s.finished&&!s.loom.winding&&!s.birthTransition&&view);
  el.hidden=!visible;if(!visible)return;
  el.style.left=100*m.x/420+'%';el.style.top=100*m.y*view.upperHeight/690/view.levelHeight+'%';
  el.style.width=el.style.height=Math.max(44,Math.min(76,65*view.scale))+'px';
 }
 function chaseMouse(){
  if(!canPlay()||!Engine.shooMouse(s))return;
  $('mouseTarget').hidden=true;voice('meow7',s.follower.o,true);fx('glass_001',.35,1.13);
  live.textContent=s.follower.name+' 把小黑鼠趕走了！';artwork.paint(s,gameTime)
 }
 function syncSkillButton(){
  const el=$('companionSkill'),ready=!!(s&&s.running&&!s.train&&!s.finished&&s.mouse?.status!=='shoo'&&s.skillEnergy>=Engine.SKILL_MAX&&!s.skillRequested&&!s.loom.winding&&!s.birthTransition&&view);
  if(el.hidden===ready)el.hidden=!ready;
  if(!ready)return;
  const p=s.companionPose||{x:52,y:497};
  el.style.left=(100*p.x/420)+'%';el.style.top=(100*p.y*view.upperHeight/690/view.levelHeight)+'%'
 }
 function activateSkill(){
  if(!canPlay()||!Engine.requestSkill(s))return;
  $('companionSkill').hidden=true;live.textContent='喵！準備施放願星之力。';
  fx('glass_001',.36,1.18)
 }
 function shoot(side){
  if(!canPlay()||s.loom.winding)return;
  if(s.finished||s.intro)return;
  if(!s.running){
   s.intro={side,p:0,duration:.6};
   $('talent').disabled=true;fx('glass_001',.36,1.1)
  }else if(s.train){
   if(!Engine.manualLaunch(s,side))return;
   fx('maximize_005',.65);live.textContent='最後一球，瞄準亮燈車廂'
  }else if(side!==s.side){Engine.select(s,side);fx('switch_002',.3)}
 }
 function point(e){
  const r=gesture?.bounds||field.getBoundingClientRect();
  return {x:(e.clientX-r.left)*420/r.width,y:(e.clientY-r.top)*(s.loom.winding?747:(view?.levelHeight??Engine.FIELD_H)*690/(view?.upperHeight??Engine.FIELD_UPPER))/r.height}
 }
 function append(e){
  if(!gesture||gesture.id!==e.pointerId)return;
  if(gesture.mode){
   const q=point(e),p=gesture.last,dist=Math.hypot(q.x-p.x,q.y-p.y);
   if(dist<1.4)return;
   gesture.last=q;gesture.travel+=dist;
   if(q.y>256&&p.y>256){
    const w=s.loom.winding;if(w.mode==='pet')w.touch={x:q.x*276/420,y:q.y*491/747};
    const a=p.x-210,b=p.y-525,x=q.x-210,y=q.y-525;
    const angle=Math.abs(Math.atan2(a*y-x*b,a*x+b*y));
    if(w.mode==='roll')wind(Math.max(dist/2600,Math.min(angle/22,dist/1600)));
    else if(w.mode==='pet')wind(dist/1250)
   }
   return
  }
  if(!gesture.drag&&Math.hypot(e.clientX-gesture.x,e.clientY-gesture.y)>8)gesture.drag=true;
  if(!gesture.drag||!s.running||s.train&&!s.finalLaunch)return;
  const last=gesture.points.at(-1),p=point(e);
  if(Math.hypot(last.x-p.x,last.y-p.y)<1||gesture.line?.total>=119.999)return;
  gesture.points.push(p);
  gesture.line=Engine.linePath(gesture.points,s.train?590:560)
 }
 field.onpointerdown=e=>{
  if(!canPlay()||s.intro||gesture||e.button!==0||!['west','east','current'].includes(e.target.id))return;
  const w=s.loom.winding;
  if(w){
   const p=point(e);
   if(w&&p.y<240)return;
   e.preventDefault();field.setPointerCapture(e.pointerId);
   gesture={bounds:field.getBoundingClientRect(),mode:'wind',id:e.pointerId,last:p,down:p,travel:0};
   return
  }
  if(s.landing>=0||point(e).y>690)return;
  const side=e.target.id==='west'?'left':e.target.id==='east'?'right':null;
  if(!side&&(!s.running||s.train&&!s.finalLaunch))return;
  e.preventDefault();field.setPointerCapture(e.pointerId);
  gesture={bounds:field.getBoundingClientRect(),id:e.pointerId,side,x:e.clientX,y:e.clientY,points:[point(e)],drag:false}
 };
 field.onpointermove=append;
 field.onpointerup=e=>{
  if(!gesture||e.pointerId!==gesture.id)return;
  append(e);const a=gesture;
  if(a.mode){
   if(a.travel<7)wind(.1);
   if(s.loom.winding)s.loom.winding.touch=null;
   cancel();return
  }
  cancel();
  if(!canPlay())return;
  if(!a.drag&&a.side)shoot(a.side);
  else if(a.drag&&a.line&&Engine.addLine(s,a.points))fx('open_002',.19,1.26)
 };
 field.onpointercancel=field.onlostpointercapture=e=>{if(gesture?.id===e.pointerId)cancel()};
 field.oncontextmenu=e=>e.preventDefault();
 $('rest').onclick=()=>{if(!canPlay())return;if(s.loom.winding){s.loom.winding=null;setMusicScene('pin');inputs();if(s.receipt)result();else basketView()}else menu()};
 $('weaveDex').onclick=()=>{if(canPlay()&&s.loom.winding)planetDex(st.world)};
 $('threadBag').onclick=()=>{if(canPlay())basketView()};
 $('talent').onclick=()=>{if(canPlay()){if(s.running&&s.skillEnergy>=Engine.SKILL_MAX)activateSkill();else menu()}};
 $('companionSkill').onclick=activateSkill;
 $('mouseTarget').onclick=chaseMouse;
 $('reserveOne').onclick=()=>activateReserve(false);$('reserveAll').onclick=()=>activateReserve(true);
 for(const id of ['west','east'])$(id).onclick=e=>{if(e.detail===0)shoot(id==='west'?'left':'right')};
 function key(e){
  if(!s||!canPlay()||e.repeat||turning||e.ctrlKey||e.metaKey||e.altKey)return;
  if(e.target.matches('button:focus-visible')&&['Space','Enter'].includes(e.code))return;
  if(['Space','Enter','ArrowDown'].includes(e.code)&&s.loom.winding){
   wind(.1);
   e.preventDefault();return
  }
  if(['KeyP','Escape'].includes(e.code))menu();
  else if(['KeyA','ArrowLeft'].includes(e.code))shoot('left');
  else if(['KeyD','ArrowRight'].includes(e.code))shoot('right');
  else if(e.code==='Space')shoot(s.side);
  else return;
  e.preventDefault()
 }
 function blur(){if(active()&&!s?.birthTransition&&!s?.loom.winding&&(s?.running||s?.intro)&&$('cover').hidden)menu()}
 window.addEventListener('blur',blur);
 function colorRow(values){
  if(!values)return '<div class="companions">'+party.map((c,i)=>
   '<button data-act="creekSkill" data-v="'+i+'" aria-pressed="'+(c===selected)+'">'+portrait(c.o,51)+
   '<b>'+safe(c.name)+'</b><small>'+Engine.SKILLS[tailAbility[c.o.star]]+'</small></button>').join('')+'</div>';
  return '<div class="crumbs">'+Engine.NAMES.map((n,i)=>'<span><img alt="" src="'+artwork.icons[i]+'">'+n+' '+values[i]+'</span>').join('')+'</div>'
 }
 const leaf=()=>btn('翻頁回星願港','creekHome','corner','port');
 function menu(){
  if(!active()||!s||!ready||s.birthTransition||s.loom.winding)return;
  if(s.finished){if(s.receipt)return result();return}
  const playing=s.running||!!s.intro;
  const text=playing?'暫停中　·　剩 '+Math.ceil(60-s.time)+' 秒':'第 '+(s.planetIndex+1)+' 關　·　'+s.planet.name;
  popup('<h2>'+text+'</h2>'+
   (playing?colorRow(s.colors):'<p>'+(selected.guest?'還沒有貓咪？先找個朋友陪你玩！':'今天想跟誰一起出發？')+'</p>'+colorRow())+'<p>'+safe(s.planet.mechanic+'：'+s.planet.desc)+'</p>'+
   '<div class="pauseSkill"><small>跟隨夥伴・願星之力</small><b>'+safe(selected.name)+'　·　'+Engine.SKILLS[s.companion]+'</b><p>'+Engine.SKILL_DESC[s.companion]+'</p></div>'+
   btn(playing?'繼續遊戲':'回到星球','creekPlay','primary')+
   '<div class="notes">'+btn(vol.mute?'開啟聲音':'靜音','sound')+btn('毛線籃','basket')+btn('設定・地圖','routeHub')+(!playing?btn('誕生秘密','qiBirthSecret')+btn('願星技能','qiSkills')+(!st.born&&st.world===firstPlanet?btn('領初願之子','qiFirstClaim'): ''):'')+'</div>'+
   '<details class="tips"><summary>怎麼玩？</summary><p>點拱門發球，畫線只引導有梭子核心的本體；空泡泡分身會自動收集毛絮，不計蓄星。</p><p>綠燈存球；點蓄星槽放一顆，按「全放」放出目前全部。剩 16 秒時收槽。金燈增加願星之力，點貓咪施放技能。</p><p>遇到小黑鼠，趕快點牠請夥伴幫忙，不然牠會偷走一顆正在運行的本體星梭。列車到了，記得自己發最後一球。</p></details>'+leaf(),'crease pauseBook');
  const sound=q('#modal [data-act="sound"]');
  sound.onclick=()=>{sound.textContent=vol.mute?'靜音':'開啟聲音'}
 }
 function describe(){
  $('talent').setAttribute('aria-label','更換跟隨夥伴，目前為'+selected.name+'，願望之力為'+Engine.SKILLS[s.companion])
 }
 function choose(i){
  if(s.running||s.finished||s.intro||!party[i])return;
  selected=s.follower=party[i];s.companion=tailAbility[selected.o.star];
  try{localStorage.setItem('mewlumi.follower',selected.id)}catch{}
  const scroll=q('.companions')?.scrollTop||0;
  describe();menu();q('.companions').scrollTop=scroll;artwork.paint(s,gameTime)
 }
 function home(target='port'){
  if(!s.running&&!s.intro&&!(s.finished&&!s.receipt))return turnHome(true,target);
  popup('<h2>翻頁離開這一局？</h2><p>已存的纖維會留下，還沒收成的就沒了喔。</p>'+btn('繼續遊戲','creekPlay','primary')+
   '<div class="notes">'+btn('放棄本局並翻頁','creekLeave','',target)+'</div>','crease')
 }
 function retry(){closeModal();if(s.finished){visit();resize()}}
 function canRestock(){return !!s&&!s.running&&!s.intro&&!s.birthTransition&&!s.loom.winding}
 function hatch(){if(!startBirth())toast('需要一顆完整毛線球與星願港空位。')}
 function resume(){closeModal()}
 function result(){
  cancel();s.loom.winding=null;inputs();
  const b=st.shuttle,{total,made}=s.receipt;
  const won=Fiber.passed(s);
  popup('<h2>'+(won?'大豐收！':'收成囉！')+'</h2><p>'+(s.landing>=0?'列車 ×'+s.mul:'列車到站')+'</p>'+
   '<div class="equation">+'+total+' 束</div>'+colorRow(s.receipt.colors)+
   (s.unlockedNext?'<p class="planet-unlock">✦ 新星球已解鎖：'+safe(worlds[s.planetIndex+1][0])+'！回港搭乘星願列車。</p>':'')+'<p>'+(made?'織好 '+made+' 顆毛線球！　':'')+'下一球 '+threadTotal(b.loose)+' / 100</p>'+threadBar(b.loose)+
   (foreign||fault?'<p>未存入瀏覽器，請匯出備份。</p>'+btn('匯出備份','export','pill'):'')+
   (b.yarn.length?btn('編織星糰喵','creekBirth','primary'):'')+btn('再玩一局','creekAgain','primary')+'<div class="notes">'+btn('毛線籃','basket')+btn('設定','settings')+'</div>'+leaf(),'crease',()=>{
    if(s.finished)s.resetAfterResult=true
   })
 }
 function noticeReady(){
  if(s.yarnNotice||foreign||st.pending)return;
  const preview=spinYield(s.colors,s.mul,s.hits,!!s.reserve);
  if(threadTotal(st.shuttle.loose)+preview.total<village.cost)return;
  s.yarnNotice=true;announce('毛線備妥囉','#ffe7ac');live.textContent='毛線備妥囉，本局結束後就能編織。';
 }
 function announce(text,color='#ffe7ac'){const item={text,color,at:s.time};if(!s.card||s.time-s.card.at>=1.2)s.card=item;else{(s.cardQueue??=[]).push(item);if(s.cardQueue.length>3)s.cardQueue.shift()}}
 function buzz(n){if(!vol.mute)globalThis.navigator?.vibrate?.(n)}
 function step(dt){
  const chains=s.juice?.chains||0,bursts=s.juice?.bursts||0,stored=s.reserve?.signal,energy=s.skillEnergy;
  const train=s.train,hits=s.gateHits,used=s.skillsUsed,pops=s.combo,fevers=s.fevers,old=s.balls.find(b=>!b.echo),speed=old?.vy;
  accumulator+=dt;
  while(accumulator>=Engine.DT&&!s.finished){
   const flash=s.gateFlash,beforeSkill=s.skillsUsed,mouseBefore=s.mouse?.status;Engine.update(s,Engine.DT);accumulator-=Engine.DT;
   if(s.mouse?.status!==mouseBefore){const status=s.mouse?.status;if(status==='active'){fx('pluck_001',.26,1.16);live.textContent='小黑鼠出現了！點牠請夥伴驅趕。'}else if(status==='stolen'){fx('drop_002',.32,.91);live.textContent='小黑鼠偷走一顆星梭，下一顆要來囉。'}else if(status==='retreated'){live.textContent='小黑鼠沒有找到星梭，悄悄跑走了。'}}
   if(s.skillsUsed>beforeSkill){
    s.skillCard={at:s.time,text:Engine.SKILLS[s.companion],color:Engine.COLORS[s.companion]};
    live.textContent=s.follower.name+'：'+s.skillCard.text+'！';
    voice('meow7',s.follower.o,true)
   }
   if(s.gateFlash!==flash){const kind=s.gateFlash.kind;fx('glass_001',.44,kind==='charge'?1.23:kind==='train'?1.13:1.06);if(kind==='release'||kind==='train')buzz(22)}
   if(s.polish&&!s.finished)noticeReady()
  }
  if(!s.reserve)spinFrame(dt);
  if(s.finished){
   cancel();
   if(!s.reserve&&(s.loom.board||s.loom.pending.length))return;
   if(depositTrain(s,st.shuttle)){
    s.unlockedNext=harvestPlanetProgress(st,s.planetIndex,s.receipt.total);
    s.resultStored=!foreign&&persist();s.resultPending=true;s.visualTail=0;
    fx('confirmation_002',.6);live.textContent='本局收集 '+s.receipt.total+' 束';
   }
   if(s.resultPending){
    s.visualTail=(s.visualTail||0)+dt;
    const duration=effectsReduced()?.18:.34,now=s.time+(s.drainTime||0)+s.visualTail;
    if(s.gateVisuals?.some(v=>now-v.at<duration)&&s.visualTail<.4)return;
    s.resultPending=false;
    if(s.resultStored&&st.shuttle.yarn.length&&startBirth())return;
    result();
   }
   return
  }
  if(energy<Engine.SKILL_MAX&&s.skillEnergy>=Engine.SKILL_MAX){live.textContent='願星之力滿了！點貓咪施放。';fx('glass_001',.35,1.28)}
  if(s.card&&s.time-s.card.at>=1.2&&s.cardQueue?.length)s.card={...s.cardQueue.shift(),at:s.time};
  if(s.train&&!train){s.cardQueue=[];s.card=null;announce('最後一球！')}
  if(s.reserve?.signal&&s.reserve.signal!==stored&&s.reserve.signal.kind==='release')announce('星梭爆發 ×'+s.reserve.signal.count);
  if((s.juice?.bursts||0)>bursts)announce('星梭爆發');
  if((s.juice?.chains||0)>chains)announce('同色共鳴',s.juice.banner?.color);
  if(fevers!==s.fevers){s.feverCardAt=s.time;fx('glass_001',.55,1.32)}
  if(s.train&&!train){
   cancel();fx('bong_001',.52,1.42);live.textContent='列車到囉！'
  }else if(s.reserve?.signal&&s.reserve.signal!==stored){
   const r=s.reserve.signal;
   if(r.kind==='release'){buzz(30);fx('maximize_005',.65,1.12);fx('confirmation_002',.45);live.textContent='星梭解放 '+r.count+' 顆！'}
   else if(r.kind==='prepare'){fx('glass_001',.36,.8);live.textContent='星梭準備爆發！'}
   else if(r.kind==='charge'){fx('glass_001',.30,1.25);live.textContent=r.count?'蓄星 +'+r.count+'　'+s.reserve.count+'/8':'蓄星已滿'}
   else live.textContent='蓄能槽空，累積願星技能'
  }else if((s.juice?.bursts||0)>bursts){buzz(30);fx('maximize_005',.65,1.16);fx('bong_001',.32);live.textContent='星梭分裂！大量星梭收集泡泡'}
  else if((s.juice?.chains||0)>chains){buzz(24);fx('confirmation_002',.65,1.28);fx('glass_001',.43,1.35);live.textContent='同色共鳴！附近同色泡泡一起爆開'}
  else if(used!==s.skillsUsed||fevers!==s.fevers){buzz(28);fx('confirmation_002',.47,1.16)}
  else if(hits!==s.gateHits){}
  else if(s.combo>pops){fx('glass_001',.30+Math.min(.19,s.combo*.012),1+Math.min(.65,s.combo*.055));if(s.combo%3===0)buzz(Math.min(24,5+s.combo))}
  else if(old&&old.vy-speed< -60)fx('pluck_001',.23,.92+old.x/1400)
 }
 function frame(t,dt){
  if(!ready||blocked||turning||!s||!$('cover').hidden)return;
  if(s.afterBirth){s.afterBirth=false;if(s.finished&&s.receipt){result();return}}
  if(s.resetAfterResult){visit();resize();return}
  if(s.birthTransition){transitionFrame(dt);}
  else if(s.intro){
   const a=s.intro;
   a.p=Math.min(1,a.p+dt/a.duration);
   if(a.p===1){
    s.intro=null;Engine.start(s,a.side);fx('maximize_005',.43);
    live.textContent='在球前方畫短線，引導星梭'
   }
  }else if(s.loom.winding){phaseFrame(dt);const still=s.loom.winding?.mode==='newborn'&&s.loom.winding.at>=14.8;if(t-lastDraw<(still?250:33))return}
  else if(s.running||s.finished&&(!s.receipt||s.resultPending))step(dt);
  else if(t-lastDraw<50)return;
  artwork.paint(s,gameTime,gesture?.line);syncSkillButton();syncReserveButtons();syncMouseButton();lastDraw=t
 }
 return {visit,cancel,active,followerId:()=>s?.follower?.id,roundActive:()=>!!(s&&(s.running||s.intro||s.resultPending||s.finished&&!s.receipt)&&!s.birthTransition),resize,frame,key,menu,choose,resume,retry,blur,home,hatch,recoverBirth,canRestock,activateSkill,activateReserve}
})();
