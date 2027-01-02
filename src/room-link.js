// Reuse V1's independent camera and animation loop; only instantiate it when the room opens.
let lastPet=-1e4,roomAssets=null;
function loadRoomAssets(){
 if(roomAssets)return roomAssets;
 roomAssets=Promise.all([
  fetch('./src/room.html?v=080weave1').then(r=>{if(!r.ok)throw Error('room HTML');return r.text()}),
  fetch('./assets/models/cat.glb').then(r=>{if(!r.ok)throw Error('room model');return r.arrayBuffer()})
 ]).catch(e=>{roomAssets=null;throw e});
 return roomAssets
}
function stopRoom(){
 purr(false);
 let el=q('.roomFrame');if(el){el.contentWindow?.disposeMewRoom?.();el.remove()}
 window.mewRoom=null
}
function partyView(){
 popup(title('小屋成員　'+regularHomeCount(st)+' / 3'+(st.home.some(isFirstChild)?' ＋ 初願之子':''),'初願之子不占名額。選一位夥伴改名或送回星願港。')+
 '<div class="grid miniParty">'+catButtons(st.home,'profile')+'</div><div class="row">'+jump('去星願港','port','gold')+btn('回小屋','close','pill')+'</div>','wide')
}
async function home(){
 // The protected first child visits the room magically without changing residence or rewards.
 const visitor=st.port.find(c=>isFirstChild(c)&&!missionIsAway(c.id,st)&&!st.home.some(x=>x.id===c.id));
 if(!st.home.length&&!visitor){
  $('panel').innerHTML=title('星願小屋　0 / 3')+'<div class="empty">'+portrait(base,198)+'<h3>誰會是第一位室友？</h3>'+(st.port.length?jump('去星願港挑一隻','port','gold'):firstCompanionLink())+'</div>';return
 }
 const available=[...st.home.filter(c=>!missionIsAway(c.id,st)),...(visitor?[visitor]:[])];
 if(!available.length){$('panel').innerHTML=title('星願小屋','小旅人正在自由出遊，原本的床位仍為牠保留。')+'<div class="empty">'+catButtons(st.home,'profile')+jump('查看旅途','box','gold')+jump('去星願港','port','pill')+'</div>';return}
 const roster=[...available.filter(isFirstChild).slice(0,1),...available.filter(c=>!isFirstChild(c)).slice(0,3)].map(c=>({...c,o:{...c.o,dot:0},bodySize:bodyScaleFor(c.o)}));
 window.mewRoom={roster,fx,voice,purr,playSound,vol,gains,audio:ac,start(){audioStart();return ac},sync(){setLevels();persist()},party:partyView,settings:routeHub,guide:qiRoomGuide,wardrobe:wardrobeRoom,wear:Object.fromEntries(roster.map(c=>[c.id,weaveAppearance(st,c.id)])),
 pet(id){
  let c=findCat(id),now=performance.now();
  if(page!=='home'||!c||!st.home.some(z=>z.id===id)||missionIsAway(id,st)||now-lastPet<1600)return;
  lastPet=now;const color=weaveColorFor(c.o),draft={...st,home:st.home.map(z=>z.id===id?{...z,bond:Math.min(100,z.bond+1)}:z),fluff:Math.min(99,st.fluff+1),weaving:weaveShed(st,[c],1)};if(commitSave(draft)){st=draft;hud();toast(c.name+'　'+WEAVE_COLORS[color].name+'毛絮 +1',950)}
 }};
 const visit=window.mewRoom;
 $('panel').innerHTML=title('星願小屋','正在準備小屋…')+jump('回彈珠檯','pin','pill');
 let roomSource;
 try{
  const assets=await loadRoomAssets();
  if(page!=='home'||window.mewRoom!==visit)return;
  roomSource=assets[0];visit.modelBytes=assets[1];
  if(!roomSource||!visit.modelBytes.byteLength)throw Error('No room data')
 }catch(e){
  if(page!=='home'||window.mewRoom!==visit)return;
  $('panel').innerHTML=title('星願小屋','小屋素材暫時無法讀取。夥伴已保留，請用本機伺服器或 GitHub Pages 重新開啟。')+
   '<div class="grid miniParty">'+catButtons(st.home,'profile')+'</div><div class="row">'+jump('回彈珠檯','pin','gold')+'</div>';
  return
 }
 const room=document.createElement('iframe');
 room.className='roomFrame';room.title='星願小屋';room.srcdoc=roomSource;
 $('panel').replaceChildren(room);if(!st.roomGuideSeen&&!st.pendingBirth)setTimeout(()=>{if(page==='home'&&room.isConnected&&$('cover').hidden)qiRoomGuide()},450)
}

// Transparent newborn layer inside the current weaving page.
let newbornView=null;
function clearBirthReveal(){
 if(!newbornView)return;const {layer,visit,timer}=newbornView;clearTimeout(timer);
 purr(false);if(window.mewRoom===visit)window.mewRoom=null;
 layer.querySelector?.('iframe')?.contentWindow?.disposeMewRoom?.();
 layer.remove();$('field').classList.remove('newborn');newbornView=null
}
async function birthReveal(c,done=()=>{},revealReady=()=>{}){
 clearBirthReveal();
 const layer=document.createElement('section');layer.className='newbornLayer';layer.setAttribute('aria-label','新生星糰喵');
 layer.innerHTML='<div class="newbornInfo">'+(isFirstChild(c)?'<span class="firstChildBadge">✦ 初願之子・專屬夥伴</span><br>':'')+safe(traitSummary(c.o))+'<br>'+safe(personal[c.nature])+'　·　'+bodySizeLabel(c.o)+'<br>'+safe(Number.isInteger(c.o.wish)?['安樂','探索','羈絆','意義','成長'][c.o.wish]+'願望石':stars[c.o.star]+'星')+'</div>'+
 '<div id="birthStage" class="newbornCanvas" aria-label="原地甦醒的3D星糰喵"><span>等一下，牠快醒了…</span></div>'+
 '<button id="birthTurn" class="newbornTurn" type="button" hidden>轉個身 ↻</button>'+
 '<div class="newbornChoices" hidden><p id="birthHint"></p><label class="birthNameLabel">給牠一個名字<input id="birthName" aria-label="星糰喵名字" maxlength="12"></label><button id="birthPort" type="button">去星願港等候</button><button id="birthHome" type="button">帶牠回小屋</button></div>';
 const field=$('field');field.classList.add('newborn');field.append(layer);
 const stage=$('birthStage'),turn=$('birthTurn'),choice=layer.querySelector('.newbornChoices'),hint=$('birthHint'),port=$('birthPort'),home=$('birthHome');
 $('birthName').value=c.name;
 const visit={newborn:c.id,roster:[{...c,o:{...c.o,dot:0},whiskGene:c.o.whiskLength,earGene:c.o.earSize,bodySize:bodyScaleFor(c.o)}],
  fx,voice,purr,playSound,vol,gains,audio:ac,start(){audioStart();return ac},sync(){setLevels()},party(){},pet(){}};
 const token={layer,visit,timer:0};newbornView=token;window.mewRoom=visit;
 let shown=false,placed=false;
 const current=()=>newbornView===token&&layer.isConnected;
 function choices(){
  if(!current()||placed)return;choice.hidden=false;home.disabled=!homeCanFit(c);port.disabled=st.port.length>=10;
  hint.textContent=home.disabled?'小屋已滿，先讓牠在星願港等候吧。':isFirstChild(c)?'初願之子不占小屋名額，亦不可永久送養。':'想讓牠去哪裡呢？'
 }
 function choose(toHome){
  if(!current()||placed)return;
  const first=st.onboardingStage===2&&c.origin===-1;
  if(!placeNewborn(c.id,toHome,$('birthName').value)){choices();return}
  placed=true;clearTimeout(token.timer);port.disabled=home.disabled=turn.disabled=true;
  purr(false);layer.classList.add('departing');done(first?toHome?'home':'port':null)
 }
 port.onclick=()=>choose(false);home.onclick=()=>choose(true);
 function show(){if(!current()||shown)return;shown=true;layer.classList.add('revealed');stage.classList.add('ready');revealReady()}
 visit.rendered=()=>{if(!current())return;show();turn.hidden=false;token.timer=setTimeout(choices,8500)};
 visit.awake=()=>{if(!current())return;clearTimeout(token.timer);choices()};
 visit.unavailable=()=>{if(!current())return;show();turn.hidden=true;setTimeout(()=>{if(current()){stage.innerHTML='<div class="newbornFallback">'+portrait(c.o,180)+'<small>此裝置暫時無法顯示 3D，夥伴已安全保留。</small></div>';choices()}},0)};
 try{
  const [source,model]=await loadRoomAssets();if(!current())return;
  visit.modelBytes=model;
  const style='<style>html,body,main,#view{background:transparent!important}main{inset:0!important;height:100%!important;max-width:none!important;border-radius:0!important}header,aside,#roomMap,#walkpad,.cosmos,.magicmist,#view:after{display:none!important}#intro{background:transparent;color:#fff0d2;text-shadow:0 1px 3px #553e49}</style>';
  const frame=document.createElement('iframe');frame.title='撫摸新生星糰喵';frame.srcdoc=source.replace('</head>',style+'</head>');
  frame.onload=()=>{if(current()&&!shown)visit.unavailable()};
  turn.onclick=()=>frame.contentWindow?.birthTurn?.();
  stage.replaceChildren(frame)
 }catch(e){visit.unavailable()}
}

// Only the selected port resident gets a live 3D instance. The garden remains 2D.
let portPreview=null;
function clearPortPreview(){
 if(!portPreview)return;
 const {visit,stage}=portPreview;portPreview=null;
 if(window.mewRoom===visit){purr(false);window.mewRoom=null}
 stage.querySelector?.("iframe")?.contentWindow?.disposeMewRoom?.();stage.replaceChildren()
}
async function mountPortCatPreview(c){
 clearPortPreview();
 const stage=$('portPreviewStage'),turn=$('portPreviewTurn');if(!stage||!turn)return;
 const visit={newborn:c.id,preview:true,wear:{[c.id]:weaveAppearance(st,c.id)},roster:[{...c,o:{...c.o,dot:0},whiskGene:c.o.whiskLength,earGene:c.o.earSize,bodySize:bodyScaleFor(c.o)}],
  fx,voice,purr,playSound,vol,gains,audio:ac,start(){audioStart();return ac},sync(){setLevels()},party(){},pet(){}};
 const token={visit,stage};portPreview=token;window.mewRoom=visit;
 const current=()=>portPreview===token&&stage.isConnected;
 let rendered=false;
 visit.rendered=()=>{if(!current())return;rendered=true;stage.classList.add('ready');turn.hidden=false};
 visit.unavailable=()=>{if(!current())return;turn.hidden=true;stage.innerHTML=portrait(c.o,132)+'<small>此裝置暫時無法顯示 3D，原有貓咪資料不受影響。</small>'};
 try{
  const [source,model]=await loadRoomAssets();if(!current())return;
  visit.modelBytes=model;
  const style='<style>html,body,main,#view{background:transparent!important}main{inset:0!important;height:100%!important;max-width:none!important;border-radius:0!important}header,aside,#roomMap,#walkpad,.cosmos,.magicmist,#view:after{display:none!important}#intro{background:transparent;color:#fff0d2}</style>';
  const frame=document.createElement('iframe');frame.title='查看 '+c.name+' 的3D星糰喵';frame.srcdoc=source.replace('</head>',style+'</head>');
  frame.onload=()=>{if(current()&&!rendered)visit.unavailable()};
  turn.onclick=()=>frame.contentWindow?.birthTurn?.();stage.replaceChildren(frame)
 }catch(e){visit.unavailable()}
}
