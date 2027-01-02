const num=n=>Number(n).toLocaleString('en-US');
const sigils=[
 '<path d="M9 15C6 29 24 29 21 15" fill="#ffe9c5"/><path d="M2 16C3-2 27-2 28 16Q15 21 2 16Z" fill="#ff8578"/><path d="M10 11h1m6-3h1" stroke="ivory" stroke-width="4"/>',
 '<path d="M6 14V26H24V14L15 5Z" fill="#fff4ce"/><path d="M2 13L15 2 28 13 24 17 15 10 6 17Z" fill="#70e6cf"/><path d="M12 26V19H18V26" fill="#219787"/>',
 '<path fill="#ffcf4e" stroke="#fff1ad" d="M15 2 19 10 28 12 22 19 23 28 15 24 7 28 8 19 2 12 11 10Z"/>',
 '<path d="M14 3A12 12 0 1 0 27 18Q11 20 14 3" stroke="#dbf8ff" fill="#86dcff"/><path d="M22 3L23 7 27 8 23 9 22 13 21 9 17 8 21 7Z" fill="#fff1ab" stroke="none"/>',
 '<path d="M6 14V26H24V14L15 5Z" fill="#ffeed9"/><path d="M2 13L15 2 28 13 24 17 15 10 6 17Z" fill="#d29bfd"/><path d="M12 26V19H18V26" fill="#9964b5"/>'
];
function meter(){
 if(st.world===firstPlanet)return villageMeter();
 const w=worlds[st.world],b=orb;
 $('planet').innerHTML='<div class="planetdot" style="--tint:'+w[5]+'"></div><div><small>'+w[1]+'</small><strong>'+w[0]+'</strong></div><span>星圖 ›</span>';
 $('meter').innerHTML='<div class="traits">'+traits.map((n,i)=>'<div id="t'+i+'" style="--clr:'+inks[i]+'"><b><svg viewBox="0 0 30 30" stroke="#73435b" stroke-width="1" stroke-linejoin="round" stroke-linecap="round">'+sigils[i]+'</svg><small hidden></small></b>'+n+'</div>').join('')+'</div><p id="mission"></p>';
 $('fire').innerHTML=icon(b?'cat':'yarn')+'<span>'+(b?'提早接住':st.port.length>=10?'前往派送':st.balls?'發射毛球':'搓毛球 '+roll+'/3')+'</span>'+(b||!st.balls||st.port.length>=10?'':'<small>−1</small>');
 $('wind').innerHTML=icon('wind')+'星願之風 <span id="gust"></span> <kbd>W</kbd>';
 updateScore(b);
 const helper=q('.help');helper.dataset.act=b?'pause':'help';helper.textContent=b?'Ⅱ':'?';helper.setAttribute('aria-label',b?'暫停':'怎麼玩');helper.title=b?'暫停':'怎麼玩'
}
function updateScore(b){
 if(st.world===firstPlanet)return updateVillage(b);
 const prev=lastRound?.world===st.world?lastRound:null;
 $('score').textContent=num(b?.score??prev?.score??0);
 $('label').textContent=!b&&prev?'上球分數':'本球分數';$('best').textContent=num(st.bests[st.world]);
 $('combo').textContent=b?.combo>1?b.combo+' 連擊':'';
 $('gust').textContent=(b?b.wind:2)+'/2';$('wind').disabled=!b||!b.wind;
 $('mission').textContent=b?(b.charged>b.age?'星願回擊！撞中機關再加 600 分':kinds(b)===5?'五星連線！額外獲得 1,500 分':kinds(b)>=3?'毛球 +1　集滿五種有額外加分':'已點亮 '+kinds(b)+' / 3　再試試其他機關'):st.infused?'這顆毛球沾上了夥伴的顏色。':worlds[st.world][2];
 for(let i=0;i<5;i++){
  let v=b?.genes[i]||0,el=$('t'+i),n=el.querySelector('small');
  el.classList.toggle('lit',v>0);n.hidden=!v;n.textContent=v
 }
}
function help(){
 if(isStoryPlanet(st.world))return creek.menu();
 popup(title('怎麼玩心願彈珠檯？')+'<div class="instructions"><p><b>蓄力發射</b>　按住發射鍵或空白鍵，放開就發射。也能把右側的貓掌往下拉。第一球先用你的心願編織毛線。</p><p><b>接住毛球</b>　按 A、D 或左右方向鍵，也可以點檯面左右兩側或手機上的 L、R。按 W 吹起星願之風，每球兩次。按 P 或 Esc 暫停。</p><p><b>點亮機關</b>　蘑菇影響毛色，綠屋影響花紋，星星影響尾星，月亮影響瞳色，紫屋影響個性。連擊最高五倍分。</p><p><b>星願回擊</b>　撥動擋板彈回毛球，趁球還發著藍光時撞中彩色機關，加 600 分，還能拿一撮星塵毛。每球最多三撮。</p><p><b>星球旅行</b>　單球點亮三種可補一顆球，在最新的星球還能開啟下一站。五種全亮另加 1,500 分。</p><p><b>每一球都有夥伴</b>　落下或提早接住都能誕生。第一隻能抽到全部特徵，之後的毛色、花紋和星色依星球而定。小屋同住上限三隻。</p></div>'+btn(orb?'繼續遊戲':'知道了','close','gold'))
}
function pauseGame(){
 if(!orb||!$('cover').hidden)return;
 cancelInputs();popup(title('稍微歇一下',worlds[orb.world][0]+'　・　'+num(orb.score)+' 分')+'<div class="row">'+btn('繼續遊戲','close','gold')+btn('怎麼玩','help','pill')+'</div><div class="row">'+btn(orb.shuttle?'收回星梭':'提早接住','fire','pill')+'</div>','paused')
}
let suppressFire=0,keySet=new Set();
function cancelInputs(){tapTime=[0,0];locked=false;power=0;held=[false,false];pointers.clear();keySet.clear()}
function flipSide(i){
 const v=[...pointers.values()].some(a=>a.side===i)||[...keySet].some(k=>keySide(k)===i);
 if(v&&!held[i]){tapTime[i]=.082;fx('switch_002',.25,1.46)}
 held[i]=v
}
function release(e){
 const a=pointers.get(e.pointerId);if(!a)return;
 pointers.delete(e.pointerId);
 if(a.side!=null)flipSide(a.side);
 if(a.spring){
  let force=power<.09?.67+Math.random()*.11:power;
  if(a.button)suppressFire=performance.now()+420;
  power=0;locked=false;
  if(e.type==='pointerup'&&$('cover').hidden)launch(force)
 }
}
for(let el of [$('table'),$('vista'),$('fire'),...document.querySelectorAll('.flipper')]){
 el.onpointerdown=e=>{
  if(turning||e.button!==0||page!=='pin'||!$('cover').hidden)return;
  const button=el===$('fire');
  if(button&&(orb||st.world!==firstPlanet&&(!st.balls||st.port.length>=10)))return;
  e.preventDefault();capture(el,e);
  let r=el.getBoundingClientRect(),x=(e.clientX-r.left)*500/r.width,y=(e.clientY-r.top)*760/r.height;
  if(el===$('table')&&orb?.shuttle&&windReady(orb)){
   const mill=sites.find(p=>p.art==='mill');
   if(Math.hypot(x-mill.x,y-mill.y+22)<65){nudge();return}
  }
  if(button||(el===$('table')&&!orb&&x>401&&y>281)){
    if(locked)return;
    locked=button?'button':'pull';power=0;
    pointers.set(e.pointerId,{spring:true,y:e.clientY,h:r.height,button});return
  }
  const side=el.dataset.side!=null?+el.dataset.side:x<(el===$('vista')?250:CX)?0:1;
  pointers.set(e.pointerId,{side});flipSide(side)
 };
 el.onpointermove=e=>{const a=pointers.get(e.pointerId);if(a?.spring&&!a.button)power=sat((e.clientY-a.y)*8.1/a.h)};
 el.onpointerup=el.onpointercancel=el.onlostpointercapture=release;
 el.oncontextmenu=e=>e.preventDefault()
}
window.addEventListener('pointerup',release);
window.addEventListener('pointercancel',release);
for(const el of document.querySelectorAll('.flipper')){
 el.addEventListener('click',e=>{
  if(page==='pin'&&$('cover').hidden&&(e.detail===0||!window.PointerEvent)){
   tapTime[+el.dataset.side]=.082;fx('switch_002',.25,1.46)
  }
 })
}
function keySide(k){return ['ArrowLeft','KeyA'].includes(k)?0:['ArrowRight','KeyD'].includes(k)?1:-1}
window.addEventListener('keydown',e=>{
 if(turning)return;
 if(typeof creek!=='undefined'&&creek.active()&&$('cover').hidden){creek.key(e);return}
 if(e.key==='Escape'&&!e.repeat){if(!$('cover').hidden)closeModal();else pauseGame();return}
 if(q('.weaving')&&!e.repeat&&!e.isComposing&&e.keyCode!==229&&
    (e.code==='Enter'||(e.code==='Space'&&!e.target.matches?.('input,textarea')))&&!e.target.matches?.('button')){
  e.preventDefault();task?.();return
 }
 if(e.target.matches?.('input,textarea,select')||page!=='pin'||!$('cover').hidden)return;
 if(e.code==='Space'&&e.target.matches?.('button.flipper'))return;
 if(['Space','ArrowLeft','ArrowRight'].includes(e.code))e.preventDefault();
 if(e.repeat)return;
 if(e.code==='Space'&&!orb&&!locked)locked='key';
 let j=keySide(e.code);if(j>=0){keySet.add(e.code);flipSide(j)}
 if(e.code==='KeyW')nudge();
 if(e.code==='KeyP')pauseGame()
});
window.addEventListener('keyup',e=>{
 if(e.code==='Space'&&locked==='key'){
  const f=power<.09?.67+Math.random()*.11:power;locked=false;power=0;launch(f)
 }
 let j=keySide(e.code);if(j>=0){keySet.delete(e.code);flipSide(j)}
});
window.addEventListener('blur',()=>{cancelInputs();if(orb)pauseGame()});

function sizeTable(){
 const c=$('table'),width=c.clientWidth||500,d=Math.min(2,window.devicePixelRatio||1);
 const w=clamp(Math.round(width*d*1.16),440,1000);
 if(c.width!==w){c.width=w;c.height=Math.round(w*760/500)}
}
window.addEventListener('resize',()=>{if(typeof creek!=='undefined'&&creek.active()){creek.resize();return}if(page==='pin'){sizeTable();paintBoard(st.world);renderBoard(0)}});
// The parent owns one animation request. The room has its own independent loop.
let clock=null,lag=0,paintTime=0,frame=null,suspended=false,collectTimer=null;
function syncFrames(){
 const active=!suspended&&!$('qiOpening')?.isConnected&&$('cover').hidden&&(page==='pin'||page==='box');
 if(active){
  if(frame===null)frame=requestAnimationFrame(animate)
 }else{
  if(frame!==null)cancelAnimationFrame(frame);
  frame=null;clock=null;lag=0
 }
}
function animate(t){
 frame=null;
 if(suspended||!$('cover').hidden)return;
 const dt=clock===null?0:clamp((t-clock)*.001,0,.08);
 clock=t;gameTime+=dt;
 if(typeof creek!=='undefined'&&creek.active())creek.frame(t,dt);
 else if(page==='pin'){
  if(locked==='key'||locked==='button')power=Math.min(1,power+dt*.92);
  const moving=orb||held[0]||held[1]||pad[0]||pad[1]||tapTime[0]||tapTime[1];
  if(moving){
   lag+=dt;
   while(lag>=STEP){
    lag-=STEP;tickPinball();
    if(!$('cover').hidden)break
   }
  }else lag=0;
  if($('cover').hidden&&(moving||locked||t-paintTime>52)){renderBoard(dt);paintTime=t}
 }else if(page==='box'&&(pulling||gameTime-jolt<1.4))drawBox();
 syncFrames()
}

// Native hosts can use the same suspend/resume boundary as the browser.
function setSuspended(value){
 if(value===suspended)return;
 suspended=value;clock=null;lag=0;
 if(value){
  clearInterval(collectTimer);collectTimer=null;
  cancelInputs();flushSettings();
  if(typeof creek!=='undefined')creek.blur();
  if(orb)pauseGame()
 }else{
  checkProgress();
  if(!foreign)collect();
  startCollection()
 }
 syncFrames()
}
function startCollection(){
 if(collectTimer===null&&!suspended)collectTimer=setInterval(()=>{if(!foreign)collect()},30000)
}
function bindLifecycle(){
 document.addEventListener('visibilitychange',()=>setSuspended(document.hidden));
 window.addEventListener('pagehide',()=>setSuspended(true));
 window.addEventListener('pageshow',()=>setSuspended(document.hidden));
 setSuspended(document.hidden);startCollection()
}
