// Qi narrates the storybook routes and the same real game rules used in the engine.
function routeLinks(){
 return '<div class="routeLinks">'+[['port','星願港','火車與任務'],['home','星願小屋','抱抱與摸摸'],['yarn','編織屋','毛絮與編織'],['box','星願箱','旅途來信']].map(([k,n,d])=>btn('<i>'+icon(k)+'</i><b>'+n+'</b><small>'+d+'</small>','go','routeTile'+(k===page?' here':''),k)).join('')+btn('<i>🚂</i><b>星球列車</b><small>搭車去冒險</small>','portTrain','routeTile')+'</div>'
}
function routeHub(){
 popup(title('星願之書','想翻到哪一頁？')+routeLinks()+'<div class="row">'+btn('遊戲設定','settings','pill')+btn('星球圖鑑','planetDex','pill',st.world)+btn('祈的指南','qiBirthSecret','pill')+'</div>'+btn('回到這一頁','close','gold'),'routeBook')
}
function qiPanel(heading,line,body='',actions=''){
 popup('<div class="qiChapter"><div class="qiTalk"><img class="qiSpeaker" src="'+qiAvatar+'" alt="紙片祈"><div><small>祈 ✦</small><h2>'+heading+'</h2><p>'+line+'</p></div></div>'+body+'<div class="row">'+actions+'</div></div>','qiJourney')
}
function qiPortWelcome(){
 qiPanel('這裡是星願港！','想去哪個星球，都從這裡搭車。初願星的站長幫你留下第一份心願，快去看看！注意不要搭到送養的列車喔。','<img class="qiJourneyArt" src="./assets/images/port-train.webp" alt="星願列車">',btn('前往星願列車','portTrain','gold'))
}
function portTrainMenu(){
 qiPanel('星願列車・目的地','每顆星球有不同機關與毛色。先領初願之子；在初願星單局收成 12 束，解鎖甜夢星，再於甜夢星收成 16 束，解鎖幽光星。','<div class="railBoard">'+worlds.map(([n,t,desc],i)=>'<button type="button" class="railTicket '+(trainStatus(i,st)!=='前往 ›'?'locked':'')+'" data-act="boardTrain" data-v="'+i+'" '+(trainStatus(i,st)!=='前往 ›'?'disabled':'')+'><span class="railNo">'+String(i+1).padStart(2,'0')+'</span><span><b>'+safe(n)+'</b><small>'+safe(i>st.unlocked?'尚未開放':t)+'</small></span><span>'+ safe(trainStatus(i,st))+'</span></button>').join('')+'</div>',btn('再看看星願港','go','pill','port'))
}
function boardTrain(index){
 if(!worlds[index]||trainStatus(index,st)!=='前往 ›')return toast('這個目的地還沒開放喔。');
 if(st.pendingBirth)return toast('先幫剛誕生的星糰喵找個家。');
 if(page==='pin'&&creek.active()&&creek.roundActive())return creek.home('port');
 if(orb){pauseGame();return}
 if(page!=='port'){turnRoute('port',()=>portTrainMenu());return}
 st.world=index;if(index===firstPlanet&&!st.born&&st.tutorialDone)st.onboardingStage=2;persist();
 planetTravel(index,()=>{if(index===firstPlanet&&!st.born&&!st.pending)qiFirstClaim();else toast('✦ 抵達 '+worlds[index][0]+'！')})
}
function qiFirstClaim(){
 if(st.born)return qiBirthSecret();if(st.pending)return;
 if(page!=='pin'||st.world!==firstPlanet){turnRoute('port',portTrainMenu);return}
 qiPanel('歡迎來到初願星！','初願星是苔蘚綠的田園村莊，有星麥麵包、初願毛絮和祈願風車。祈偷偷準備了一球毛線給你，這是你的第一個心願。不用打滿 100 束，直接領第一隻星糰喵吧。','<img class="qiJourneyArt" src="'+qiArt[7]+'" alt="星願毛線"><label>許下你的星願<input id="qiFirstWish" maxlength="52" placeholder="寫下心願，或悄悄藏在心裡…"></label><p>初願之子是專屬夥伴，不占小屋名額，也不會被永久送養。</p>',btn('許下星願，開始編織','qiClaimNow','gold')+btn('誕生的秘密','qiBirthSecret','pill'))
}
function qiBirthSecret(){
 qiPanel('貓咪誕生的秘密','普通冒險收集 100 束五色纖維，就能織一顆毛線球。不同星球會誕生不同毛色、配色與花紋。初願之子是例外，什麼模樣都有可能！它永遠是你的專屬夥伴。','<img class="qiJourneyArt" src="'+qiArt[8]+'" alt="星糰喵誕生"><p>先翻星球圖鑑，看看這顆星球有哪些特徵。沒遇到的會留下剪影，別把毛毛當成集點贈品喔。</p>',btn('翻開星球圖鑑','planetDex','gold',st.world)+btn('認識貓咪技能','qiSkills','pill')+(!st.born&&page==='pin'?btn('領初願之子','qiFirstClaim','pill'):''))
}
function qiSkillGuide(){
 qiPanel('每隻喵都有願星之力','去初願星前可以在暫停選擇同行夥伴。願星之力滿了就點亮貓咪施放，部分情況也會自動觸發。千萬別叫牠加班，牠會裝睡。','<div class="qiSkillList">'+Engine.SKILLS.map((s,i)=>'<article style="--wish:'+Engine.COLORS[i]+'"><span>✦</span><div><b>'+safe(Engine.NAMES[i]+'・'+s)+'</b><small>'+safe(Engine.SKILL_DESC[i])+'</small></div></article>').join('')+'</div>',btn('知道了','close','gold')+btn('誕生的秘密','qiBirthSecret','pill'))
}
function qiAfterBirth(){
 qiPanel('牠有名字，也有自己的個性！','港口的每一隻貓都是你親手編織的。點牠可以看願望、個性、技能、改名字，接適合的委託或帶回小屋。初願之子只會出遊，不會永久送養。','',btn('看看小屋','go','gold','home')+btn('看看願星技能','qiSkills','pill')+btn('留在港口','close','pill'))
}
const roomPersonalityTips=['只想融化在地板上，放慢節奏陪牠。','常常小跳、跑去玩玩具，精力充沛。','喜歡靠近你，溫柔摸摸會很開心。','容易縮起來，給牠一點空間和時間。','常到處巡邏、假裝不在乎。','喜歡觀察窗外、聞聞新東西。'];
function qiRoomGuide(step=0){
 if(!Number.isInteger(step)||step<0||step>2)step=0;
 const words=[
 ['小屋有六種小個性','牠們跟你同住、自己走動、睡覺、玩耍。有時候也會互相搶玩具，我只是旁觀者，不是裁判。'],
 ['輕輕摸摸就好','選摸摸模式，手指慢慢來回滑過貓咪。牠舒服時會呼嚕；連點、摸太快或太久可能會生氣。記得讓牠休息！'],
 ['抱抱、放下、一起玩','按住貓咪往上拖，就能抱起來；放開讓牠回到地上。拉扯手腳、尾巴或抱太久會不舒服，放開就好。互動轉盤也能選逗貓棒、雷射筆或玩具。']
 ];
 const [heading,line]=words[step];
 qiPanel(heading,line,step===0?'<div class="qiPersonalityList">'+personal.map((p,i)=>'<article><b>'+safe(p)+'</b><small>'+safe(roomPersonalityTips[i])+'</small></article>').join('')+'</div>':'<img class="qiJourneyArt" src="'+qiArt[step===1?8:9]+'" alt="祈的小屋繪本">',step<2?btn('下一句 ›','qiRoomNext','gold',step+1):btn('去摸摸星糰喵！','qiRoomDone','gold'))
}
let resetBackupRequested=false;
function resetProgressPrompt(){
 resetBackupRequested=false;
 popup(title('清除這台裝置的遊戲紀錄？','這會清除本瀏覽器此遊戲的貓咪、星願、委託、明信片、圖鑑與進度。不能反悔；只有你自己保留的備份才能還原。')+
 '<p class="resetWarning">祈：先把星願之書備份好，不然我真的找不回來喔。</p>'+
 '<div class="row">'+btn('① 匯出 .mewsave 備份','resetExport','gold')+'</div><label class="resetCheck"><input id="resetConfirmBox" type="checkbox" disabled> 我已確認備份已下載並保存，了解清除無法復原。</label><label>② 輸入「清除紀錄」<input id="resetPhrase" autocomplete="off" maxlength="12" placeholder="清除紀錄" disabled></label><div class="row">'+btn('取消','settings','pill')+btn('③ 確認永久清除','resetCommit','danger')+'</div>','resetModal');
 const refresh=()=>{q('[data-act="resetCommit"]').disabled=!(resetBackupRequested&&$('resetConfirmBox').checked&&$('resetPhrase').value.trim()==='清除紀錄')};
 $('resetConfirmBox').onchange=$('resetPhrase').oninput=refresh;refresh()
}
function resetExport(){
 const result=persist();if(!result&&foreign)toast('此分頁不是最新的紀錄；請先匯出後重新整理。');
 download('Mewlumi-清除前備份-'+new Date().toISOString().slice(0,10)+'.mewsave',JSON.stringify(st),'application/json');
 resetBackupRequested=true;$('resetConfirmBox').disabled=$('resetPhrase').disabled=false;
}
function resetCommit(){
 if(!resetBackupRequested||!$('resetConfirmBox')?.checked||$('resetPhrase')?.value.trim()!=='清除紀錄')return;
 const next=empty();next.vol={...vol};if(!commitSave(next,true))return toast('清除失敗，舊紀錄已保留。請重新整理再確認。');
 st=next;clearTimeout(settingsTimer);settingsTimer=0;resetBackupRequested=false;
 try{localStorage.removeItem('mewlumi.follower')}catch{}
 // Prevent pagehide or a pending room timer from writing the old progress back.
 stopRoom();stopPortMotion();location.replace(location.href.split('#')[0])
}

function beginFirstWish(){
 if(turning||st.born||st.pending||page!=='pin')return;
 const phrase=$('qiFirstWish')?.value.trim().slice(0,52)||'';
 closeModal(false);turning=true;queueFirstChildCompanion();cancelInputs();const mist=document.createElement('div');mist.className='wishMagic';mist.innerHTML='<span>✦　✧　✦</span><i></i>';document.body.append(mist);fx('glass_001',.52);fx('bookFlip1',.26);
 const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
 setTimeout(()=>{turning=false;queueFirstChildCompanion();weave(null,phrase);mist.classList.add('leaving');setTimeout(()=>mist.remove(),reduce?40:430)},reduce?20:620)
}
function planetTravel(index,arrive){
 if(turning)return;closeModal(false);turning=true;queueFirstChildCompanion();cancelInputs();const layer=document.createElement('div');
 layer.className='planetRide';layer.setAttribute('role','status');layer.setAttribute('aria-label','列車前往'+worlds[index][0]);
 const green=index===firstPlanet?'#a7bd75':worlds[index][4];
 layer.style.setProperty('--ridePlanet',green);
 layer.innerHTML='<div class="rideStars">'+Array.from({length:22},(_,i)=>'<i style="left:'+((i*37+7)%98)+'%;top:'+((i*23+9)%97)+'%;--shine:'+(i%3+1)+'px"></i>').join('')+'</div><div class="ridePlanet"></div><div class="rideTrack"></div><img class="rideTrain" alt="" src="./assets/images/port-train.webp"><div class="rideCaption">星願列車　✦　前往 '+safe(worlds[index][0])+'</div><div class="rideFog"></div>';
 document.body.append(layer);fx('bookFlip1',.42);
 const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
 setTimeout(()=>{layer.classList.add('arriving');fx('glass_001',.31)},reduce?20:1140);
 setTimeout(()=>{go('pin');layer.classList.add('leaving')},reduce?50:1840);
 setTimeout(()=>{turning=false;queueFirstChildCompanion();layer.remove();syncFrames();arrive?.()},reduce?110:2450)
}
