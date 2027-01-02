// Pools are discrete, so even a dyed ball cannot silently import a locked coat.

const allTraits={coats:coats.map((_,i)=>i),colors:themes.map((_,i)=>i),prints:prints.map((_,i)=>i),stars:stars.map((_,i)=>i)};
function prepareCat(){
 let o=rollLook(base,false,false),c=newCat(o);o.dot=0;
 c.origin=st.born===0?-1:st.world;
 for(let j=0;j<16&&findName(c.name);j++)c.name=nick[nextKey()%nick.length];
 return c
}
const findName=n=>[...st.port,...st.home].some(c=>c.name===n);
function applyTraits(c,genes,dye){
 const o=c.o,rng=stream(o.key+882),bag=c.origin===-1?allTraits:pools[c.origin];
 const choose=(list,offset)=>list[(Math.floor(list.length*rng())+offset)%list.length];
 o.coat=choose(bag.coats,genes[0]);o.shape=choose(bag.prints,genes[1]);
 o.star=choose(bag.stars,genes[2]);o.amount=clamp(o.amount+genes[1],6,22);
 const tint=choose(bag.colors,genes[0]);
 themeFor(o,tint,tint===0?null:rng);
 if(dye&&c.origin!==-1){
  if(bag.colors.includes(dye.tint)){
   themeFor(o,dye.tint);
   for(let k of ['fleece','patchA','patchB','spA','spB'])o[k]=dye[k]
  }else{
   const tone=linear(dye.patchA);
   const delta=i=>len(minus(tone,linear(themes[i][2])));
   themeFor(o,[...bag.colors].sort((a,b)=>delta(a)-delta(b))[0],rng)
  }
  if(bag.stars.includes(dye.star))o.star=dye.star
 }
 o.odd=rng()<Math.min(.90,.16+.14*genes[3]);
 o.left=choose(iris,genes[3]);o.right=o.odd?choose(iris.filter(x=>x!==o.left),0):o.left;
 c.nature=(c.nature+genes[4])%personal.length;
 return c
}
// Select exactly from the five-color recipe. No zero-weight color can win.
function weightedWish(weights,r){
 let v=r*threadTotal(weights);
 for(let i=0;i<5;i++){v-=weights[i];if(v<0)return i}
 return weights.findLastIndex(n=>n>0)
}
// Swaps consume only unreserved loose fibers; every color is conserved.
function recipeSwap(bag,draft){
 const old=bag.yarn[0];
 if(!old||!Array.isArray(draft)||draft.length!==5||draft.some(n=>!Number.isInteger(n)||n<0||n>100)||threadTotal(draft)!==100)return null;
 const moved=draft.reduce((sum,n,i)=>sum+Math.max(0,n-old[i]),0);
 const loose=bag.loose.map((n,i)=>n+old[i]-draft[i]);
 if(moved>10||loose.some(n=>n<0))return null;
 return {loose,moved}
}
function lockYarnRecipe(draft){
 const bag=st.shuttle,swap=recipeSwap(bag,draft);
 if(foreign||st.pending||st.port.length>=10||!swap)return false;
 if(bag.birthCat)return swap.moved===0;
 const seed=bag.birthSeed||nextKey()||1,win=weightedWish(draft,stream(seed)());
 const c=prepareCat();applyTraits(c,[0,0,0,0,0],null);
 c.o.wish=win;c.o.star=[1,4,0,2,3][win];
 const shuttle={...bag,loose:swap.loose,yarn:[draft.slice(),...bag.yarn.slice(1)],birthSeed:seed,birthCat:parseCat(c)};
 const next={...st,shuttle,vol};
 if(!commitSave(next))return false;
 st=next;hud();return true
}
function recipeView(confirm){
 const bag=st.shuttle,original=bag.yarn[0].slice();let draft=original.slice(),donor=-1;
 popup('<h2>編織配方</h2><p>共 100 束，可交換最多 10 束。</p><div id="recipeRows"></div><div class="row"><button id="recipeReset" class="pill">恢復原配方</button><button id="recipeConfirm" class="gold">確認配方</button></div><details class="planetDex"><summary>星球圖鑑</summary><div id="recipeDex"></div></details>','crease recipeLock');
 function render(){
  const swap=recipeSwap(bag,draft);
  $('recipeRows').innerHTML='<p>已調整 '+swap.moved+' / 10 束　・　願望石機率</p>'+Engine.NAMES.map((n,i)=>{
   const d=draft.slice();if(donor>=0&&donor!==i){d[donor]--;d[i]++}
   const can=donor>=0&&donor!==i&&!!recipeSwap(bag,d);
   return '<div class="recipeRow"><span class="recipeDot" style="background:'+Engine.COLORS[i]+'"></span><b>'+n+'</b><strong>'+draft[i]+'%</strong><small>剩 '+swap.loose[i]+'</small><button type="button" data-donor="'+i+'" aria-label="選擇換出 '+n+'" aria-pressed="'+(donor===i)+'" '+(!draft[i]?'disabled':'')+'>−</button><button type="button" data-receive="'+i+'" aria-label="換入 '+n+'" '+(!can?'disabled':'')+'>＋</button></div>'
  }).join('')+'<p>先選 −，再按其他顏色的 ＋。</p>';
  $('recipeRows').querySelectorAll('[data-donor]').forEach(b=>b.onclick=()=>{donor=+b.dataset.donor;render()});
  $('recipeRows').querySelectorAll('[data-receive]').forEach(b=>b.onclick=()=>{const i=+b.dataset.receive;if(donor<0||i===donor)return;const d=draft.slice();d[donor]--;d[i]++;if(recipeSwap(bag,d)){draft=d;if(!draft[donor])donor=-1;render()}});
 }
 $('recipeReset').onclick=()=>{draft=original.slice();donor=-1;render()};
 $('recipeConfirm').onclick=()=>{if(lockYarnRecipe(draft)){closeModal(false);confirm()}else toast('配方尚未儲存，請再試一次。')};
 render();mountPlanetDex($('recipeDex'),st.world)
}
function consumeYarnCat(recipe,win,seed){
 const bag=st.shuttle;
 if(foreign||st.pending||st.port.length>=10||bag.birthSeed!==seed||!bag.yarn.length||bag.yarn[0].some((n,i)=>n!==recipe[i]))return null;
 if(weightedWish(recipe,stream(seed)())!==win)return null;
 const c=bag.birthCat||prepareCat();if(!bag.birthCat)applyTraits(c,[0,0,0,0,0],null);
 // Keep original fur/pattern pool + geometry; only the tail Wish Stone is recipe-weighted.
 c.o.wish=win;c.o.star=[1,4,0,2,3][win];
 const shuttle={...bag,yarn:bag.yarn.slice(1)};delete shuttle.birthSeed;delete shuttle.birthCat;
 const next={...st,shuttle,pending:c,pendingBirth:true,born:st.born+1,seen:st.seen|(1<<c.o.coat),vol};
 if(!commitSave(next))return null;
 st=next;hud();return c
}
// Commit the complete genetic identity before displaying it; choose its destination later.
function placeNewborn(id,toHome,name){
 const original=st.pending,c=original?{...original,name:typeof name==='string'&&name.trim()?name.trim().slice(0,12):original.name}:null;
 if(foreign||!st.pendingBirth||!c||c.id!==id)return false;
 if(toHome&&!homeCanFit(c)){toast('小屋已滿，先到星願港等候吧。');return false}
 if(!toHome&&st.port.length>=10){toast('星願港已滿。');return false}
 if(toHome)collect();
 const next={...st,pending:null,vol,...(toHome?{home:[...st.home,c],accrue:Date.now()}:{port:[...st.port,c]})};
 if(next.onboardingStage===2&&c.origin===-1)next.onboardingStage=3;
 delete next.pendingBirth;if(!commitSave(next))return false;
 st=next;hud();return true
}
function prepareFirstNewborn(phrase){
 if(foreign||st.born||st.pending||st.port.length>=10)return null;
 const c=prepareCat();applyTraits(c,[0,0,0,0,0],null);
 const next={...st,tutorialDone:true,firstWish:phrase,pending:c,pendingBirth:true,born:st.born+1,seen:st.seen|(1<<c.o.coat),vol};
 if(!commitSave(next))return null;
 st=next;hud();return c
}
let lastRound=null;
function finishBirth(genes,round=null){
 const c=st.pending;if(!c)return null;
 if(c.origin==null)c.origin=st.born?st.world:-1;
 applyTraits(c,genes,st.infused);
 c.score=round?.score||0;
 if(round){
  const i=round.world,n=kinds(round),unlock=n>=3&&i===st.unlocked&&i<worlds.length-1;
  const fur=Math.min(99-st.fluff,3,round.returns||0);
  st.fluff+=fur;
  lastRound={fur,id:c.id,world:i,score:c.score,peak:round.peak,genes:[...genes],n,unlock,record:c.score>st.bests[i]};
  st.bests[i]=Math.max(st.bests[i],c.score);
  if(n>=3)st.balls=Math.min(99,st.balls+1);
  if(unlock)st.unlocked=i+1
 }
 st.pending=null;st.infused=null;st.port.push(c);st.born++;st.seen|=1<<c.o.coat;save();return c
}
function firstCompanionLink(){
 if(st.world!==firstPlanet)return jump('發射心願毛球','pin','gold');
 return page==='pin'&&!st.born?btn('領取初願之子','qiFirstClaim','gold'):btn('搭乘星願列車','portTrain','gold')
}
function weave(force,phraseDraft=null){
 popup('<div class="cap">✦　第一個心願　✦</div><h2>編織你的心願</h2>'+
 '<canvas id="thread" aria-label="左右滑動，捲起心願毛線" width="720" height="306"></canvas>'+
 '<p>第一隻星糰喵，什麼模樣都有可能。<br>在毛線上來回滑動，把心願織成一顆球。</p>'+
 (phraseDraft===null?'<input aria-label="你的心願" id="firstWish" placeholder="寫下心願，或悄悄放在心裡…" maxlength="52">':'<p class="wished">「'+safe(phraseDraft||'藏在心裡的小願望')+'」</p><input id="firstWish" type="hidden" value="'+safe(phraseDraft)+'">')+
 '<div class="row">'+btn(force===null?'編織第一個心願':'編織並發射','weave','gold')+'</div><details class="planetDex"><summary>星球圖鑑</summary><div id="firstDex"></div></details>','weaving',()=>setMusicScene(page));
 setMusicScene('birth');mountPlanetDex($('firstDex'),st.world);
 let el=$('thread'),g=art(el,360,153),amount=0,from,launched=false;
 function draw(k){
  g.clearRect(0,0,360,153);glow(g,180,85,79,'#ffd469b3');
  g.save();g.setLineDash([3,6]);oval(g,180,75,65,64,null,'#e9a15d',1.4);g.restore();
  let line='M9 126Q34 92 60 117T102 115T171 94';
  path(g,line,null,'#a33b5d',5.3);path(g,line,null,'#ffad8d',3);
  g.save();g.translate(180,75);g.rotate(k*PI*4);yarn(g,0,0,25+33*k);g.restore();
  for(let j=0;j<7;j++)star(g,180+cos(j*TAU/7)*101,76+sin(j*TAU/7)*62,j<k*7?10:6,j<k*7?'#ffbd39':'#ffe8bd',5,'#db9450',1.1)
 }
 draw(0);el.onpointerdown=e=>{from=e.clientX;capture(el,e)};
 el.onpointermove=e=>{
  if(from==null||launched)return;
  let old=amount;amount=Math.min(1,amount+Math.abs(e.clientX-from)/Math.max(320,el.clientWidth*1.65));from=e.clientX;
  if(Math.floor(amount*7)>Math.floor(old*7))fx('cloth2',.57,1+amount*.25);
  draw(amount);if(amount===1)q('[data-act=weave]').textContent=force===null?'迎接初願之子':'發射心願毛球'
 };
 el.onpointerup=el.onpointercancel=()=>from=null;
 task=()=>{
  if(launched)return;launched=true;
  const started=performance.now(),start=amount;fx('cloth2',.67);let phrase=$('firstWish').value.trim().slice(0,52);
  function wind(t){
   if(!el.isConnected)return;
   let k=sm((t-started)/425);draw(mix(start,1,k));
   if(k<1)return requestAnimationFrame(wind);
   closeModal();
   if(force===null){
    if(foreign||st.born||st.pending||st.port.length>=10)return;
    const first=prepareFirstNewborn(phrase);if(first){go('pin');creek.recoverBirth(first)}return
   }
   st.firstWish=phrase;launch(force,true)
  }
  requestAnimationFrame(wind)
 }
}
function launch(force=.72,woven=false){
 if(page!=='pin'||orb||!$('cover').hidden||st.pending)return;
 if(foreign)return toast('另一個分頁正在玩，請重新整理後再發射。');
 if(st.world===firstPlanet)return launchShuttle(force);
 if(st.port.length>=10){turnRoute('box');toast('星願港滿了，派送後就有空間囉。');return}
 if(!st.balls){free();return}
 if(!st.born&&!woven)return weave(force);
 puffs=[];notes=[];st.pending=prepareCat();st.balls--;lastRound=null;
 orb=spawn(st.world,clamp(force,.08,1));power=0;locked=false;
 save();fx('maximize_005',.55)
}
function settle(){
 if(!orb)return;
 const b=orb;orb=null;puffs=[];notes=[];pad=[0,0];
 if(b.shuttle)return landShuttle(b);
 const c=finishBirth(b.genes,b);if(!c)return;
 renderBoard(0);fx('confirmation_002',.54);profile(c,true)
}
function profile(c,born=false){
 if(!c)return;
 if(missionIsAway(c.id,st)){const a=missionBook().active.find(a=>a.cats.some(x=>x.id===c.id));popup(title(safe(c.name)+'・旅途中','稍後就會回到原本的地方，牠的名額仍為牠保留。')+portrait(c.o,132)+'<p data-mission-clock="'+a.dueAt+'">旅途中 '+missionClock(a.dueAt)+'</p>'+jump('查看星願箱','box','gold'),'missionModal');return;}
 const local=st.home.some(x=>x.id===c.id),portDetail=page==='port'&&!local&&!born,r=born&&lastRound?.id===c.id?lastRound:null,first=c.origin===-1;
 const source=first?'心願毛線':c.origin==null?'星願旅人':worlds[c.origin][0];
 const detail=r?'<div class="receipt"><b>'+(r.record?'新紀錄　':'')+num(r.score)+' 分</b>　最高 '+r.peak+' 連擊<br>點亮 '+r.n+' / 5 種機關'+(r.n>=3?'　毛球 +1':'')+(r.fur?'<br>星願回擊　星塵毛 +'+r.fur:'')+'</div>':'';
 const cue=r?.unlock?btn('前往'+worlds[r.world+1][0],'world','gold',r.world+1):'';
 const back=local?btn('回星願港','return','pill',c.id):!homeCanFit(c)?jump('小屋已滿，管理室友','home','pill'):btn('帶回小屋','adopt','pill',c.id);
 popup('<div class="cap">✦　'+(born?(first?'你的心願，變成了一隻星糰喵':'新夥伴抵達星願港'):source)+'　✦</div>'+
 (portDetail?'<div id="portPreviewStage" class="portDetail3D"><span>等牠過來…</span></div><button id="portPreviewTurn" class="pill portPreviewTurn" type="button" hidden>轉個身 ↻</button>':'<div class="reveal">'+(born?icon('yarn'):'')+portrait(c.o,188)+'</div>')+
 '<h2>'+safe(c.name)+'</h2><p>'+safe(traitSummary(c.o))+'<br>'+personal[c.nature]+' ・ '+bodySizeLabel(c.o)+'</p>'+
 '<div class="badges">'+(first?'<span class="firstChildBadge">✦ 初願之子・專屬</span>':'')+'<span>'+coats[c.o.coat]+'</span><span>'+(Number.isInteger(c.o.wish)?['安樂','探索','羈絆','意義','成長'][c.o.wish]+'願望石':stars[c.o.star]+'星')+'</span><span>'+(c.o.odd?'異色瞳':'同色瞳')+'</span></div>'+
 (first?'<p class="protectedNote">初願之子永久陪伴，不可送養・不占小屋名額。</p>':'')+(first&&st.firstWish?'<p class="wished">「'+safe(st.firstWish)+'」</p>':'')+
 '<div class="qiSkillBadge"><b>✦ '+Engine.SKILLS[tailAbility[c.o.star]]+'</b><small>'+Engine.SKILL_DESC[tailAbility[c.o.star]]+'</small></div>'+detail+'<div class="row">'+back+btn('取名字','rename','pill',c.id)+(born||first?'':btn('送給朋友','share','pill',c.id))+(page==='port'&&!local?btn('接委託','missionBoard','gold',c.id):'')+(!born&&missionSelectValid(st,'outing','outing',[c.id],Date.now())?btn('自由出遊','missionDetail','gold','outing|outing|'+c.id):!born&&missionOutingToday(missionBook(),c.id)?'<small>今天已出遊 ✦</small>':'')+'</div>'+
 (born?'<div class="row">'+(st.port.length>=10?jump('前往星願箱','box','gold'):btn('再玩一球','close',cue?'pill':'gold')+cue)+'</div>':''),born?'profile born':'profile',portDetail?clearPortPreview:born?()=>setMusicScene(page):null);
 $('modal').dataset.profileCat=String(c.id);
 if(portDetail)mountPortCatPreview(c);
 if(born)setMusicScene('birth');
 if(born)setTimeout(()=>{if(q('.profile.born'))voice('kitten',c.o,true)},570)
}
// The build embeds the two authoritative JSON catalogs for online and offline play.
const dexCache=new Map();
function dexPreview(kind,i,found){
 const key=found?kind+':'+i:'unknown';
 if(!dexCache.has(key)){
  const o={...base,coat:kind==='coats'&&found?i:1,shape:kind==='prints'&&found?i:0};
  themeFor(o,kind==='colors'&&found?i:0);
  dexCache.set(key,portrait(o,64))
 }
 return dexCache.get(key)
}
function mountPlanetDex(el,index){
 function show(){
  const pool=pools[index];
  el.innerHTML='<div class="dexNav"><button aria-label="上一顆星球" id="dexPrev" '+(index===0?'disabled':'')+'>‹</button><b>'+worlds[index][0]+'</b><button aria-label="下一顆星球" id="dexNext" '+(index===worlds.length-1?'disabled':'')+'>›</button></div>'+
   [['coats','毛色',coats,st.seen],['colors','配色',themes.map(t=>t[0]),st.seenColors],['prints','花紋',prints,st.seenPrints]].map(([kind,label,names,mask])=>
    '<h3>'+label+'</h3><div class="dexGrid">'+pool[kind].map(i=>{const found=!!(mask&(1<<i));return '<div class="dexTrait '+(found?'':'unseen')+'">'+dexPreview(kind,i,found)+'<small>'+ (names[i]+(found?'　✓':'　未發現'))+'</small></div>'}).join('')+'</div>').join('')+
   '<p>初願之子不受星球基因池限制。尚未發現的花色會留下一個剪影，等你親自揭開。</p>';
  el.querySelector('#dexPrev').onclick=()=>{if(index>0){index--;show()}};
  el.querySelector('#dexNext').onclick=()=>{if(index<worlds.length-1){index++;show()}}
 }
 show()
}
function planetDex(index=st.world,fromMap=false){
 popup('<h2>星球圖鑑</h2><div id="dexBody" class="planetDex"></div>'+btn(fromMap?'返回星圖':'返回',fromMap?'map':'close','pill'),'crease');
 mountPlanetDex($('dexBody'),index)
}
function mapView(){
 popup(title('奇蹟星系',st.world===firstPlanet?'在微光村莊收集生活纖維，每 100 點織成一球。':'在最新星球的一球內點亮三種機關，就能打開下一站。')+btn('星球圖鑑','planetDex','pill',st.world)+btn('願星技能','qiSkills','pill')+
 '<div class="worlds">'+worlds.map(([n,t,desc,a,b],i)=>btn('<i class="planetdot" style="--tint:'+b+'"></i><strong>'+n+'</strong><small>'+(i>st.unlocked?'尚未解鎖':t)+'</small><small>'+desc+'</small><small>'+(i>st.unlocked?'或用 '+i+' 枚碎片解鎖':'最佳 '+num(i===firstPlanet?st.shuttle.best:st.bests[i]))+'</small>','world','world '+(i===st.world?'chosen':'')+(i>st.unlocked?' dim':''),i)).join('')+'</div><p>已派送 '+st.boxes+' 箱　・　誕生 '+st.born+' 隻　・　發現 '+st.seen.toString(2).replace(/0/g,'').length+' / 9 花色</p>'+btn(st.magic?'已寫下專屬星願':st.boxes>=6?'創造專屬星糰喵':'集滿 6 枚碎片，自訂一隻星糰喵','custom','gold'),'wide')
}
