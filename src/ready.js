// Optional media comes after this script. No network or audio permission is needed to play.
function mountMascot(){
 const el=$('mascot-image');
 el.onerror=()=>{el.onerror=null;el.src=fallbackPortrait(base)};
 el.src='./assets/images/mascot.webp';
}
function init(){
 if(TEST_BUILD){const badge=document.createElement('div');badge.className='testStockBadge';badge.textContent='測試版 · 獨立存檔';document.body.append(badge)}
 document.querySelectorAll('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon));
 setLevels();collect();go(st.pending?'pin':'port');
 if(st.pendingBirth&&st.pending){creek.recoverBirth(st.pending)}
 else if(st.pending){
  const c=finishBirth([0,0,0,0,0]);profile(c,true);toast('已找回上一球的星糰喵。')
 }
 if(!st.pendingBirth&&location.hash.startsWith('#gift='))unbox(location.hash);
 window.addEventListener('hashchange',()=>{if(!orb&&!st.pendingBirth&&location.hash.startsWith('#gift='))unbox(location.hash)});
 if(fault)toast('此視窗暫時無法存檔。仍可遊玩，離開前請匯出進度。',5000);
 bindLifecycle();missionStartTimer();
 document.documentElement.classList.add('playing');$('boot').hidden=true;
 requestAnimationFrame(safeSky);
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mountMascot,{once:true});
 else mountMascot()
}
try{init();qiOpening(false)}catch(e){
 console.error('Mewlumi could not start',e);
 $('boot-title').textContent='彈珠檯啟動失敗';
 $('boot-message').textContent='請重新載入，或使用專案本機伺服器或 GitHub Pages 開啟。';
 $('boot-note').textContent='如果還是開不了，請用瀏覽器重新開啟。';
 $('retry').hidden=false
}

// Original narration text and scene timing (Qi-zh-TW.srt, 25 seconds).
// The final quote is already printed on the finished film; keep it accessible
// without painting a redundant second copy over the original storybook banner.
const qiOpeningCaptions=[
 [0.50,4.45,'第一顆星亮起時，祈也醒了。'],
 [5.25,9.55,'窗邊，一個孩子許了願。\n「希望阿嬤不再孤單。」'],
 [10.30,14.55,'祈把這個小小的願望，\n織進了五色毛線裡。'],
 [15.25,19.55,'從那天起，阿嬤的窗邊，\n多了一隻星糰喵。'],
 [20.65,24.85,'讓每一個心願，都有溫柔相伴。',true]
];

// A temporary modal keeps the game and the settings panel intact during playback.
function qiOpening(replay){
 if($('qiOpening'))return;
 const layer=document.createElement('dialog');
 layer.id='qiOpening';
 layer.setAttribute('aria-label','星糰喵：星願奇蹟');
 layer.dataset.stage=replay?'film':'cover';
 layer.innerHTML=`<div class="qiBook">
  <section class="qiChoice">
   <h1>星糰喵<span> ✦ </span>星願奇蹟</h1>
   <p class="qiStory">傳說心願會化成發亮的毛線。<br>祈說，下一隻星糰喵，正在等你。</p>
   <p class="qiDisclaimer">SWL 原創虛構故事・AI 輔助製作<br>進度存於此瀏覽器，換裝置前請先匯出。</p>
   <div class="qiDecisions"><button id="qiMusic">♫ 開啟音樂</button><button id="qiSilent">靜音進入</button></div>
  </section>
  <div class="qiCaptionBox" aria-hidden="true" hidden><span class="qiCaptionWords"></span></div>
  <div class="qiCaptionRead" aria-live="polite" aria-atomic="true"></div>
  <aside role="status" hidden>影片暫時無法播放，請點選跳過。</aside>
  <button id="qiSkip" hidden>跳過 ›</button>
 </div><div class="qiMist">✦　 ⋆　 ✧　 ✦</div>`;
 document.body.append(layer);syncFrames();
 const book=layer.firstElementChild,skip=$('qiSkip'),message=book.querySelector('aside');
 const caption=book.querySelector('.qiCaptionBox'),captionText=caption.firstElementChild,captionRead=book.querySelector('.qiCaptionRead');
 let currentCue=null;
 function updateCaption(){
  if(!video||closing)return;
  const cue=qiOpeningCaptions.find(([from,to])=>video.currentTime>=from&&video.currentTime<to)||null;
  if(cue===currentCue)return;
  currentCue=cue;caption.hidden=!cue||!!cue[3];
  captionText.textContent=cue&&!cue[3]?cue[2]:'';
  captionRead.textContent=cue?cue[2]:'';
 }
 function clearCaption(){currentCue=null;caption.hidden=true;captionText.textContent='';captionRead.textContent=''}
 let video=null,closing=false,watchdog=null;const canSkip=replay||st.openingSeen===true;
 const block=e=>{if(e.key==='Escape'){e.preventDefault();if(!skip.hidden)finish()}e.stopPropagation()};
 layer.addEventListener('keydown',block);
 layer.oncancel=e=>{e.preventDefault();if(!skip.hidden)finish()};
 if(layer.showModal)layer.showModal();else layer.setAttribute('open','');
 function release(){
  clearTimeout(watchdog);clearCaption();if(!video)return;
  video.onplaying=video.onerror=video.onended=video.onwaiting=video.onstalled=video.ontimeupdate=video.onseeked=null;
  video.pause();video.removeAttribute('src');video.load();video.remove();video=null
 }
 function finish(){
  if(closing)return;
  closing=true;clearCaption();skip.disabled=true;
  if(!replay){st.openingSeen=true;persist()}
  const delay=matchMedia('(prefers-reduced-motion: reduce)').matches?40:440;
  layer.classList.add('qiTurn');fx('bookFlip1',.42);
  setTimeout(()=>{
   release();layer.dataset.stage='ending';setLevels();layer.classList.add('qiReveal');
   if(!replay){
    setMusicScene(page);
    if(!st.tutorialDone&&!st.born&&!st.pending&&!st.boxes&&!st.firstWish&&
       !st.shuttle.yarn.length&&!st.shuttle.loose.some(Boolean)&&st.world===firstPlanet&&
       $('cover').hidden&&!location.hash.startsWith('#gift='))qiGuide();
    else if(!st.born&&!st.pending&&st.onboardingStage===1&&$('cover').hidden)qiPortWelcome()
   }
   setTimeout(()=>{layer.close?.();layer.remove();syncFrames()},delay+80)
  },delay)
 }
 function play(){
  layer.dataset.stage='film';
  book.querySelector('section').hidden=true;
  skip.hidden=!canSkip;if(canSkip)skip.focus({preventScroll:true});
  video=document.createElement('video');
  video.muted=vol.mute;video.defaultMuted=vol.mute;video.volume=Math.min(1,vol.music*2.5);video.playsInline=true;setLevels();
  video.setAttribute('playsinline','');video.setAttribute('webkit-playsinline','');
  video.setAttribute('aria-label','祈與星願之書。讓每一個心願，都有溫柔相伴。');
  book.prepend(video);
  const failed=()=>{if(!closing){clearCaption();message.hidden=false;skip.hidden=false}};watchdog=setTimeout(failed,14000);
  video.onerror=failed;const waiting=()=>{clearTimeout(watchdog);watchdog=setTimeout(failed,10000)};video.onwaiting=video.onstalled=waiting;
  video.onplaying=()=>{clearTimeout(watchdog);message.hidden=true;video.classList.add('qiPlaying');updateCaption()};
  video.ontimeupdate=video.onseeked=updateCaption;
  video.onended=finish;
  video.src='./assets/video/Mewlumi-Qi-Opening.mp4';
  try{video.play()?.catch(failed)}catch{failed()}
 }
 function enter(mute){
  if(closing||layer.dataset.stage!=='cover')return;
  layer.dataset.stage='chosen';
  vol.mute=mute;setLevels();persist();
  if(!mute)audioStart();
  play()
 }
 skip.onclick=finish;
 if(replay)play();
 else{
  $('qiMusic').onclick=()=>enter(false);
  $('qiSilent').onclick=()=>enter(true);
  (vol.mute?$('qiSilent'):$('qiMusic')).focus({preventScroll:true})
 }
}

