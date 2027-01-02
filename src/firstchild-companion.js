// A visual companion only: derives identity from the canonical protected cat.
let firstChildCompanionFrame=0,firstChildCompanionRoot=null,firstChildCompanionObserver=null;
let firstChildCompanionSignature='',firstChildSpriteKey='',firstChildResident=null;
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
 const blocked=!c||missionIsAway(c.id,st)||st.pendingBirth||document.hidden||$('qiOpening')||q('.planetRide');
 // The 3D room and actual in-field follower are authoritative seats.
 const modalOpen=!$('cover').hidden;
 const fieldSelected=page==='pin'&&creek.active()&&creek.followerId()===c?.id;
 const resident=page==='port'&&!modalOpen&&c?[...document.querySelectorAll('.portGarden .portCat')].find(el=>el.dataset.v===String(c.id)):null;
 const portraitInModal=modalOpen&&$('modal').dataset.profileCat===String(c?.id);
 const actual3D=window.mewRoom?.roster?.some(x=>x.id===c?.id);
 const hide=blocked||page==='home'||fieldSelected||actual3D||portraitInModal;
 const route=page+'|'+(modalOpen?$('modal').className+'|'+($('modal').querySelector('h2')?.textContent||''):'');
 if(firstChildResident!==resident){
  firstChildResident?.classList.remove('firstchild-arrival');
  firstChildResident=resident;
  if(resident&&!hide)resident.classList.add('firstchild-arrival');
 }
 if(hide||resident){
  if(firstChildCompanionRoot)firstChildCompanionRoot.hidden=true;
  firstChildCompanionSignature=resident&&!hide?'resident:'+route:'';
  return
 }
 if(!firstChildCompanionRoot){
  const el=document.createElement('aside');el.id='firstChildCompanion';el.setAttribute('aria-hidden','true');
  el.innerHTML='<div class="fcPortal"></div><div class="fcCat"><img class="fcOpen" alt=""><img class="fcBlink" alt=""><img class="fcWag" alt=""><span class="fcSleep">z z</span></div><span class="fcSpark">✦</span>';
  document.body.append(el);firstChildCompanionRoot=el
 }
 const el=firstChildCompanionRoot,key=JSON.stringify([c.id,c.o]);
 if(key!==firstChildSpriteKey){
  el.querySelector('.fcOpen').src=portSprite(c);
  el.querySelector('.fcBlink').src=portSprite(c,true);
  el.querySelector('.fcWag').src=portSprite(c,false,true);
  firstChildSpriteKey=key
 }
 let anchor='page',left='',top='',size='';
 if(modalOpen){
  const r=$('modal').getBoundingClientRect();
  anchor='modal';left=Math.round(r.left+5)+'px';top=Math.round(r.top+2)+'px';size='34px'
 }else if(page==='pin'){
  anchor='field';
  if(creek.active()){
   const l=$('threadBag').getBoundingClientRect(),r=$('rest').getBoundingClientRect();
   const board=$('field').getBoundingClientRect(),space=l.top;
   // The illustrated timer occupies the center-right gap; use the foliage above the HUD.
   if(l.width&&r.width&&space>=20){size=Math.min(34,space-2)+'px';left=Math.round(board.left+(board.width-parseFloat(size))/2)+'px';top=Math.round(l.top-parseFloat(size)-1)+'px'}
   else{el.hidden=true;firstChildCompanionSignature='';return}
  }else{
   const board=$('game').getBoundingClientRect();left=Math.round(board.left+6)+'px';top=Math.round(board.top+3)+'px';size='36px'
  }
 }
 el.dataset.anchor=anchor;el.style.left=left;el.style.top=top;el.style.setProperty('--fcSize',size);
 el.hidden=false;
 const signature=key+'|'+route+'|'+anchor;
 if(firstChildCompanionSignature!==signature){
  firstChildCompanionSignature=signature;
  el.classList.remove('fcArrive');void el.offsetWidth;el.classList.add('fcArrive')
 }
}
