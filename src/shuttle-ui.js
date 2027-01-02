// Shared counts and colors for the HUD, harvest receipt, guide and basket.
function yarnMark(i){
 const t=village.fibers[i];
 return '<svg viewBox="0 0 32 30" aria-hidden="true" stroke="'+t.ink+'" stroke-linecap="round" stroke-width="1.6" fill="none">'+
   '<path d="M18 25Q27 21 29 26"/><circle cx="14" cy="14" r="11.8" fill="'+t.color+'"/>'+
   '<path d="M4 11Q9 12 14 25M8 7Q18 12 21 23M5 8Q15 14 18 25M10 8Q15 4 19 4M14 10Q19 6 22 6M17 13Q20 9 24 10M20 16Q24 12 26 13"/>'+
   '<path d="M6 9Q8 5 13 5" stroke="#fff9e3" stroke-width="2.2"/></svg>'
}
function shades(values,kind=''){
 return '<div class="shades">'+village.fibers.map((t,i)=>
  '<div style="--shade:'+t.ink+'" title="'+t.place+' · '+t.name+'">'+yarnMark(i)+'<span>'+t.name+'</span><b>'+(kind==='places'?t.place:values[i])+'</b></div>'
 ).join('')+'</div>'
}
function threadBar(mix){
 return '<div class="threadBar" aria-hidden="true">'+mix.map((n,i)=>
  '<i style="background:'+village.fibers[i].color+';width:'+(100*n/village.cost)+'%"></i>'
 ).join('')+'</div>'
}
function basketHeader(){
 const spools=village.fibers.map((t,i)=>'<span title="'+t.name+'"><i style="--crop:'+((362+i*47.45)*100/721)+'%"></i><b></b></span>').join('');
 $('resources').innerHTML='<button id="spools" data-act="basket" aria-label="開啟五色毛線籃">'+spools+'</button>'
}
function villageMeter(){
 const b=orb;
 $('right').classList.toggle('inFlight',!!b);
 $('planet').innerHTML='<strong>初願星</strong><small>微光村莊</small>';
 $('meter').innerHTML='<div id="stake">'+btn('−','less')+'<span id="spend"></span>'+btn('＋','more')+'</div>'+
  '<div id="loom"><span id="progressText">編織</span> <strong id="looseNow"></strong> / '+village.cost+threadBar(st.shuttle.loose)+'</div>';
 $('fire').innerHTML='<span>發射</span>';
 $('wind').innerHTML=icon('wind')+'<span id="gust"></span>';
 const helper=q('.help');helper.dataset.act=b?'pause':'help';helper.textContent=b?'Ⅱ':'?';
 helper.title=b?'暫停':'怎麼玩';helper.setAttribute('aria-label',helper.title);
 for(const [i,el] of $('stake').querySelectorAll('button').entries())el.setAttribute('aria-label',i?'增加投入纖維':'減少投入纖維');
 updateVillage(b)
}
function changeStake(delta){
 if(orb||locked)return;
 const to=clamp(stakeIndex+delta,0,village.stakes.length-1);
 if(village.stakes[to]>threadTotal(st.shuttle.loose))return toast('下一檔需 '+village.stakes[to]+' 束，先免費發射收集纖維吧！');
 stakeIndex=to;updateVillage(null);
 if(to===1&&delta>0)toast('發射扣投入量，撞橋按倍率返還。沒撞到不退。',3200)
}
function updateVillage(b){
 const prev=lastRound?.shuttle?lastRound:null,bag=st.shuttle,f=b?.shuttle;
 $('score').textContent=num(b?.score??prev?.score??0);
 $('label').textContent=b||!prev?'本局分數':'上局分數';
 $('best').textContent=num(bag.best);
 $('combo').textContent=b?.combo>1?b.combo+' 連擊':'';
 $('gust').textContent='風 ×'+(b?b.wind:2);$('wind').disabled=!b||!b.wind||!!f?.draw;
 $('looseNow').textContent=threadTotal(bag.loose);
 $('progressText').textContent=f?.woven?'織好 '+f.woven+' 球':'編織';
 const amount=village.stakes[stakeIndex];
 $('spend').textContent=f?(f.draw?'星橋跑燈中':f.factor?'收集 +'+f.earned+'　星橋 +'+f.extra:'本局 +'+f.earned+' 束'):('投入 '+amount+' 束');
 const controls=$('stake').querySelectorAll('button');
 controls[0].disabled=!!f||!amount;controls[1].disabled=!!f||stakeIndex===village.stakes.length-1;
 const values=$('spools').querySelectorAll('b'),bars=$('meter').querySelectorAll('.threadBar i');
 bag.loose.forEach((n,i)=>{
  if(values[i].textContent!==String(n)){
   values[i].textContent=n;bars[i].style.width=(n/village.cost*100)+'%'
  }
  values[i].parentElement.classList.toggle('fresh',f?.lastShade===i)
 })
}
function basketView(){
 const bag=st.shuttle,mix=bag.loose,count=bag.yarn.length;
 popup(title('毛線籃','已織好 '+num(count)+' 顆毛線球')+
  (TEST_BUILD?'<div class="testSupply"><b>測試總庫存（含已織毛線球）</b>'+shades(totalStock(bag))+btn('測試補滿五色999','testSupply','pill')+'</div>':'')+
  '<p>下一球還差 <b>'+(village.cost-threadTotal(mix))+'</b> 束生活纖維</p>'+threadBar(mix)+shades(mix)+
  (count?'<h3>最近織好的毛線球</h3>'+shades(bag.yarn[count-1]):'<p>再收一點毛絮，新朋友就快來了！</p>')+
  '<p>每 '+village.cost+' 束就能編織星糰喵，多的會留著。</p><div class="row">'+(count?btn('編織星糰喵','creekBirth','gold'):'')+btn('怎麼玩','creekMenu','pill')+btn('回溪谷','close','gold')+'</div>','weft')
}
function villageGuide(){
 popup(title('星梭彈珠','初願星　・　微光村莊')+
  '<div class="instructions"><p><b>發射</b>　點發射，或往下拉木柄再放手。按住發射鍵或空白鍵可蓄力。</p>'+
  '<p><b>接球</b>　點左右半邊撥木板，或按 A、D 及方向鍵。風車亮時點它吹風，也能按風或 W 救球，每局兩次。按 Ⅱ 或 P 暫停。</p>'+
  '<p><b>收信</b>　撞村裡的五封信收纖維。花和蘑菇只計分，連擊和回擊會讓下一封信帶回更多纖維。每 '+village.cost+' 束織一球。</p></div>'+
  shades(null,'places')+
  '<div class="instructions"><p><b>星橋</b>　首次撞木橋跑燈。免費局送 1 束參加，額外加倍率減一束，整局最多 '+village.limit+' 束。</p>'+
  '<p><b>加碼</b>　發射前用 ＋ 選 '+village.stakes.slice(1).join('、')+' 束。發射即扣，先取最多的顏色。命中返還投入量乘倍率，另計一般收集。未撞橋或中途離開不退投入，已收纖維會保留。</p></div>'+
  '<p>'+village.lamps.map(([m,w])=>m+'× '+w+'%').join('　')+'</p><div class="row">'+btn(orb?'繼續遊戲':'知道了','close','gold')+'</div>','weft')
}
function showHarvest(b){
 const f=b.shuttle,bag=st.shuttle,total=threadTotal(bag.loose),net=f.earned+f.extra-f.stake;
 const text=f.factor?(f.stake?f.stake+' 束 × '+f.factor+' 倍':'免費星橋 × '+f.factor)+'　+'+f.extra+' 束':'本局沒有撞到星橋';
 popup(title(f.woven?'織好 '+f.woven+' 顆毛線球！':fullShuttle(f)?'星梭滿載回來了！':'星梭回來了',
   (f.record?'新紀錄　':'')+num(b.score)+' 分　・　最高 '+b.peak+' 連擊')+
   '<h3>本局淨收 '+(net>=0?'+':'')+net+' 束</h3><p>一般收集 +'+f.earned+'　投入 −'+f.stake+'<br>'+text+'</p>'+shades(f.found)+
   '<div class="threadTitle"><span>毛線球 × '+num(bag.yarn.length)+'</span><strong>下一球 '+total+' / '+village.cost+'</strong></div>'+threadBar(bag.loose)+
   '<p>'+(foreign?'另一分頁已更新進度，本局請先匯出存檔。':fault?'目前無法自動存檔，離開前請匯出進度。':'還差 '+(village.cost-total)+' 束就能織成下一球。')+'</p>'+
   '<div class="row">'+btn('回村莊','close','pill')+btn('再玩一局・免費','again','gold')+'</div>','weft')
}
let turning=false;
function turnRoute(k,after=null){
 if(turning||!navItems.some(x=>x[0]===k))return;if(k===page){if(!$('cover').hidden)closeModal();after?.();return}if(st.pendingBirth&&k!=='pin')return;if(orb){pauseGame();return}
 if(page==='pin'&&k!=='pin'&&creek.active()&&creek.roundActive())return creek.home(k);
 closeModal(false);cancelInputs();turning=true;queueFirstChildCompanion();const leaf=$('leafTurn');leaf.classList.add('turning');fx('bookFlip1',.42);
 const ms=matchMedia('(prefers-reduced-motion: reduce)').matches?0:380;
 setTimeout(()=>{go(k);leaf.classList.add('turned')},ms);
 setTimeout(()=>{turning=false;queueFirstChildCompanion();leaf.className='';syncFrames();after?.()},ms*2+30)
}
function turnHome(confirm=false,target='port'){
 if(turning||page!=='pin'||st.pendingBirth||!navItems.some(x=>x[0]===target))return;
 if(orb&&!confirm){
  popup(title('翻頁回星願港？','本局會結束，已收纖維保留，投入不退回。')+'<div class="row">'+btn('繼續玩','close','pill')+btn('收梭回星願港','leave','gold')+'</div>','weft');return
 }
 if(orb)settle();
 closeModal();cancelInputs();turning=true;queueFirstChildCompanion();
 const leaf=$('leafTurn');
 leaf.classList.add('turning');fx('bookFlip1',.48);
 const ms=matchMedia('(prefers-reduced-motion: reduce)').matches?0:380;
 setTimeout(()=>{go(target);leaf.classList.add('turned')},ms);
 setTimeout(()=>{turning=false;queueFirstChildCompanion();leaf.className=''},ms*2+30)
}
