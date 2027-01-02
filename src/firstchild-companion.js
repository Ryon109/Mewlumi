// A visual companion only: derives identity from the canonical protected cat.
let firstChildCompanionFrame=0,firstChildCompanionRoot=null,firstChildCompanionObserver=null;
let firstChildArrivalTimer=0,firstChildArrivalRoute='',firstChildArrivalReady='',firstChildCompanionSignature='',firstChildSpriteKey='',firstChildResident=null;
function queueFirstChildCompanion(){
 if(!firstChildCompanionObserver){
  firstChildCompanionObserver=new MutationObserver(queueFirstChildCompanion);
  firstChildCompanionObserver.observe(document.body,{childList:true});
  for(const id of ['panel','cover','modal','field']){
   const el=$(id);if(el)firstChildCompanionObserver.observe(el,{childList:id==='panel'||id==='modal',attributes:id==='cover'||id==='field',attributeFilter:id==='cover'?['hidden']:id==='field'?['class']:undefined})
  }
  window.addEventListener('resize',queueFirstChildCompanion,{passive:true});
  document.addEventListener('visibilitychange',queueFirstChildCompanion)
 }
 if(!firstChildCompanionFrame)firstChildCompanionFrame=requestAnimationFrame(()=>{firstChildCompanionFrame=0;updateFirstChildCompanion()})
}
function updateFirstChildCompanion(){
 const c=[...st.home,...st.port].find(isFirstChild);
 const blocked=!c||missionIsAway(c.id,st)||st.pendingBirth||document.hidden||$('qiOpening')||q('.planetRide')||turning;
 const modalOpen=!$('cover').hidden;
 const fieldSelected=page==='pin'&&creek.active()&&creek.followerId()===c?.id;
 const resident=page==='port'&&c?[...document.querySelectorAll('.portGarden .portCat')].find(el=>el.dataset.v===String(c.id)):null;
 const actual3D=window.mewRoom?.roster?.some(x=>x.id===c?.id);
 const hide=!c||missionIsAway(c.id,st)||st.pendingBirth||page==='home'||fieldSelected||actual3D;
 const route=page+'|'+(page==='pin'?st.world:'')+'|'+(c?.id||'');
 const wait=effectsReduced()?0:300;
 if(firstChildResident!==resident){
  firstChildResident?.classList.remove('firstchild-arrival','firstchild-pending');
  firstChildResident=resident;
  if(resident&&!hide){resident.classList.add('firstchild-pending');firstChildArrivalReady=''}
 }
 if(blocked||hide){
  clearTimeout(firstChildArrivalTimer);firstChildArrivalTimer=0;firstChildArrivalRoute='';firstChildArrivalReady='';
  if(firstChildCompanionRoot)firstChildCompanionRoot.hidden=true;
  if(resident&&!hide)resident.classList.add('firstchild-pending');
  firstChildCompanionSignature='';
  if(blocked&&!hide&&(turning||q('.planetRide')||$('qiOpening'))){firstChildArrivalTimer=setTimeout(queueFirstChildCompanion,100)}
  return
 }
 if(firstChildArrivalRoute!==route){clearTimeout(firstChildArrivalTimer);firstChildArrivalTimer=0;firstChildArrivalRoute=route;firstChildArrivalReady=''}
 if(firstChildArrivalReady!==route){
  if(firstChildCompanionRoot)firstChildCompanionRoot.hidden=true;
  if(resident)resident.classList.add('firstchild-pending');
  if(!firstChildArrivalTimer)firstChildArrivalTimer=setTimeout(()=>{firstChildArrivalTimer=0;firstChildArrivalReady=route;queueFirstChildCompanion()},wait);
  return
 }
 if(resident){
  if(firstChildCompanionRoot)firstChildCompanionRoot.hidden=true;
  if(resident.classList.contains('firstchild-pending')){resident.classList.remove('firstchild-pending','firstchild-arrival');void resident.offsetWidth;resident.classList.add('firstchild-arrival');setTimeout(()=>resident.classList.remove('firstchild-arrival'),850)}
  return
 }
 if(modalOpen){if(firstChildCompanionRoot)firstChildCompanionRoot.hidden=true;return}
 if(!firstChildCompanionRoot){
  const el=document.createElement('aside');el.id='firstChildCompanion';el.setAttribute('aria-hidden','true');
  el.innerHTML='<div class="fcPlatform"></div><div class="fcContact"></div><div class="fcPortal"></div><div class="fcCat"><img class="fcOpen" alt=""><img class="fcBlink" alt=""><img class="fcWag" alt=""><span class="fcSleep">z z</span></div><span class="fcSpark">✦</span>';
  document.body.append(el);firstChildCompanionRoot=el
 }
 const el=firstChildCompanionRoot,key=JSON.stringify([c.id,c.o]);
 if(key!==firstChildSpriteKey){
  el.querySelector('.fcOpen').src=portSprite(c);
  el.querySelector('.fcBlink').src=portSprite(c,true);
  el.querySelector('.fcWag').src=portSprite(c,false,true);
  firstChildSpriteKey=key
 }
 let anchor='page',left='',top='',size='42px';
 if(page==='pin'){
  anchor='field';
  const board=$('field').getBoundingClientRect(),game=$('game').getBoundingClientRect(),r=creek.active()?board:game;
  if(!r.width||!r.height){el.hidden=true;return}
  // Stand on the low side bank, clear of the center companion controls and timer.
  const dimension=Math.min(42,Math.max(30,r.width*.105));
  size=dimension+'px';left=Math.round(r.right-dimension-6)+'px';top=Math.round(r.bottom-dimension-5)+'px'
 }else if(page==='port'){
  const r=$('panel').getBoundingClientRect(),dimension=42;
  size=dimension+'px';left=Math.round(r.left+r.width*.08)+'px';top=Math.round(r.top+r.height*.75-dimension)+'px';
 }else if(page==='box'&&q('.missionPaper')){
  const r=q('.missionPaper').getBoundingClientRect(),dimension=40;size=dimension+'px';
  if(matchMedia('(min-width:768px) and (orientation:landscape)').matches){const panel=$('panel').getBoundingClientRect();left=Math.round(r.left-dimension-37)+'px';top=Math.round(Math.min(panel.bottom-dimension-14,r.top+Math.min(320,(r.left-panel.left)*.60)-dimension))+'px'}else{left=Math.round(r.right-dimension-9)+'px';top=Math.round(Math.max(70,r.top-dimension-9))+'px'}
 }else{
  const r=$('panel').getBoundingClientRect(),dimension=40;
  left=Math.round(r.right-dimension-8)+'px';top=Math.round(r.bottom-dimension-9)+'px';size=dimension+'px';
 }
 el.dataset.anchor=anchor;el.style.left=left;el.style.top=top;el.style.setProperty('--fcSize',size);
 el.hidden=false;
 const signature=key+'|'+route+'|'+anchor;
 if(firstChildCompanionSignature!==signature){
  firstChildCompanionSignature=signature;
  el.classList.remove('fcArrive');void el.offsetWidth;el.classList.add('fcArrive')
 }
}
