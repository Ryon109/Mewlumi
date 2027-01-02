const navItems=[['pin','星球'],['port','星願港'],['home','小屋'],['yarn','編織屋'],['box','星願箱']];
let page='pin',homeID=null,task=null,closeTask=null,toastTime,roll=0,restoreData=null,storyTimer=0,slide=0;
const btn=(txt,act,cl='',value='')=>'<button class="'+cl+'" data-act="'+act+'" data-v="'+safe(value)+'">'+txt+'</button>';
const jump=(title,key,cl='')=>btn(title,'go',cl,key);
const title=(h,s='')=>'<div class="title"><h2>'+h+'</h2><p>'+s+'</p></div>';
function toast(s,ms=2000){clearTimeout(toastTime);$('alert').textContent=s;$('alert').classList.add('up');toastTime=setTimeout(()=>$('alert').classList.remove('up'),ms)}
function hud(){
 syncEffects();
 const onField=page==='pin'&&isStoryPlanet(st.world);
 document.body.classList.toggle('firstWish',onField);document.body.dataset.page=page;
 if(onField)$('resources').replaceChildren();
 else $('resources').innerHTML=[['yarn',st.balls,'星塵毛球','yarn'],['fluff',st.fluff,'星塵毛','yarn'],['gem',st.boxes,'星願碎片','map']].map(([i,n,h,k])=>'<button title="'+h+'" data-act="'+(k==='map'?'map':'go')+'" data-v="'+k+'">'+icon(i)+'<span>'+h+'</span><b>'+n+'</b></button>').join('');
 q('nav').innerHTML=navItems.map(([k,n])=>jump(icon(k)+n+(k==='port'?'<small>'+(st.port.length||'')+'</small>':k==='box'&&st.missionBook?.cards.some(r=>!r.read)?'<small>✦</small>':''),k,page===k?'on':'')).join('');
 if(page==='pin'&&!onField)meter();queueFirstChildCompanion()
}
function popup(html,cls='',callback=null){
 closeModal(false);if(typeof creek!=='undefined')creek.cancel();closeTask=callback;$('modal').className=cls;delete $('modal').dataset.profileCat;$('modal').innerHTML=btn(icon('close'),'close','x')+html;$('cover').hidden=false;
 $('modal').scrollTop=0;q('#modal .x').setAttribute('aria-label','關閉');cancelInputs();syncFrames();queueFirstChildCompanion()
}
function closeModal(resume=true){
 if(resume&&$('modal').classList.contains('recipeLock'))return;
 clearTimeout(storyTimer);if(closeTask)closeTask();closeTask=null;$('cover').hidden=true;$('modal').innerHTML='';task=null;
 if(resume)syncFrames();queueFirstChildCompanion()
}
function go(k){
 if(st.pendingBirth&&k!=='pin')return;
 if(orb){pauseGame();return}
 if(k==='pin'&&isStoryPlanet(st.world))creek.visit();
 closeModal(false);stopRoom();stopPortMotion();cancelInputs();page=k;setMusicScene(k);$('panel').hidden=k==='pin';$('game').hidden=k!=='pin';$('panel').innerHTML='';$('panel').scrollTop=0;
 hud();
 if(k==='pin'&&isStoryPlanet(st.world))creek.resize();
 else if(k==='pin'){sizeTable();paintBoard(st.world);renderBoard(0)}
 else if(k==='home')home();
 else if(k==='port')port();
 else if(k==='yarn')workshop();
 else if(k==='box')missionInbox();
 syncFrames();queueFirstChildCompanion()
}
function catButtons(list,act,sel=[],emptyText=''){
 return list.map(c=>btn(portrait(c.o,120)+'<b>'+safe(c.name)+'</b>'+(isFirstChild(c)?'<span class="firstChildBadge">✦ 初願之子</span>':'')+'<small>'+safe(lookName(c.o))+'</small>',act,'tile '+(sel.includes(c.id)?'chosen':''),c.id)).join('')||'<p>'+emptyText+'</p>'
}
function port(){rollPortQi();missionRefresh(false);renderPortGarden()}

function share(c){
 if(isFirstChild(c))return toast('初願之子是專屬夥伴，不可送出。');
 popup(title('小小星願','只分享「'+safe(c.name)+'」這一隻。你的夥伴會留在原地。')+portrait(c.o,126)+'<input id="wish" maxlength="68" value="願你每天都有一點點小幸運。" aria-label="祝福語"><textarea id="out" readonly rows="3" aria-label="分享碼"></textarea><div class="row">'+btn('複製分享碼','copy','gold')+(/^https?:/.test(location.protocol)?btn('複製連結','url','pill'):'')+'</div><p>好友在星願港選「收下禮物」，貼上分享碼即可。私人網頁請搭配遊戲檔分享。</p>');
 const refresh=()=>$('out').value=encodeGift(c,$('wish').value);$('wish').oninput=refresh;refresh()
}
async function copy(url){
 let s=(url?location.href.split('#')[0]+'#gift=':'')+$('out').value;
 try{await navigator.clipboard.writeText(s);toast('已複製'+(url?'連結':'分享碼'))}
 catch{let a=$('out'),prev=a.value;a.value=s;a.select();let ok=false;try{ok=document.execCommand('copy')}catch{}if(ok){a.value=prev;toast('已複製')}else{toast('已選取文字，請長按或按 Ctrl+C 複製。');a.onblur=()=>{a.value=prev}}}
}
function unbox(data){
 try{
 let [c,msg]=decodeGift(data);popup(title('一份給你的星願')+portrait(c.o,172)+'<h2>'+safe(c.name)+'</h2><p class="letter">'+safe(msg)+'</p>'+btn('迎接到星願港','accept','gold'));task=()=>receive(c)
 }catch{toast('分享碼不完整，請確認有複製到整段。')}
}
let draft;
function custom(){
 if(st.magic)return toast('這份星願已經實現。');
 if(st.boxes<6)return toast('還需要 '+(6-st.boxes)+' 枚碎片。');
 if(st.port.length===10)return toast('請先在星願港留一個空位。');
 draft=prepareCat();let o=draft.o;
 popup(title('這一頁，換你來寫','專屬星糰喵只能創造一次，按下確認後會抵達星願港。')+'<div id="draft"></div><input maxlength="12" aria-label="名字" id="nick" value="'+draft.name+'"><div class="fields">'+[['coat','花色',coats],['shape','斑點',prints],['star','星星',stars],['nature','個性',personal]].map(([k,t,a])=>'<label>'+t+'<select data-k="'+k+'">'+a.map((n,i)=>'<option value="'+i+'" '+(i===(k==='nature'?draft.nature:o[k])?'selected':'')+'>'+n+'</option>').join('')+'</select></label>').join('')+
 [['fleece','底毛'],['patchA','花色 A'],['patchB','花色 B'],['pad','肉球'],['left','左眼'],['right','右眼']].map(([k,t])=>'<label>'+t+'<input type="color" data-k="'+k+'" value="'+o[k]+'"></label>').join('')+['amount','whiskLength','fluff','earTilt','eyeSize','lid'].map(k=>'<label>'+schema[k][0]+'<input type="range" min="'+schema[k][1]+'" max="'+schema[k][2]+'" step="'+schema[k][3]+'" data-k="'+k+'" value="'+o[k]+'"></label>').join('')+'</div>'+btn('確認誕生','make','gold'),'wide');
 let paint=()=>$('draft').innerHTML=portrait(o,132);paint();
 q('.fields').oninput=e=>{let k=e.target.dataset.k;if(!k)return;let v=e.target.value;if(k==='nature')draft.nature=+v;else o[k]=v.startsWith('#')?v:+v;o.odd=o.left!==o.right;o.spA=o.patchB;o.spB=o.patchA;o.tint=themes.length;paint()}
}
function settings(){
 popup(title('星願之書',''+(foreign?'其他分頁已變更進度，請先匯出再重新整理':fault?'目前無法自動存檔':'進度自動保存在這個瀏覽器'))+
 routeLinks()+'<label class="effectsSetting"><input id="effectsToggle" type="checkbox" '+(st.effectsEnabled!==false?'checked':'')+'> 顯示裝飾特效（關閉可節省資源）</label><div class="volume">'+[['music','背景音樂'],['fx','遊戲音效'],['cat','貓咪聲音']].map(([k,n])=>'<label>'+n+'<input type="range" data-vol="'+k+'" min="0" max="100" value="'+Math.round(vol[k]*100)+'"><output>'+Math.round(vol[k]*100)+'%</output></label>').join('')+'</div><div class="row">'+btn('試聽音效','audition','pill')+btn('音效出處','credits','pill')+'</div><div class="seam"></div><div class="row">'+btn('匯出進度','export','gold')+btn('匯入存檔','load','pill')+'</div><p>換裝置或清除瀏覽資料前，請先匯出 .mewsave。</p><div class="row">'+btn('遊戲說明','help','pill')+btn('重看開場','qiReplay','pill')+btn('重看新手教學','qiTutorialReplay','pill')+btn('星願繪本','story','pill')+btn('星球圖鑑','planetDex','pill',st.world)+btn('願星技能','qiSkills','pill')+btn('小屋互動指南','qiRoom','pill')+'</div><div class="seam"></div>'+btn('清除本地紀錄','resetProgress','danger'),'routeBook');
 $('effectsToggle').onchange=e=>{st.effectsEnabled=e.target.checked;syncEffects();persist()};
 q('.volume').oninput=e=>{let el=e.target;vol[el.dataset.vol]=+el.value/100;vol.mute=false;el.nextElementSibling.value=el.value+'%';setLevels();queueSettings()}
}
function credits(){
 popup(title('聲音收藏','點一下，聽聽這些來自 Kenney 的 CC0 音效。')+'<small id="loaded">讀取音效中…</small><div class="row">'+Object.entries(cueNames).map(([k,v])=>btn(v,'cue','pill',k)).join('')+'</div><p><a href="https://opengameart.org/content/interface-sounds" target="_blank" rel="noopener">Interface Sounds</a>　·　<a href="https://opengameart.org/content/50-rpg-sound-effects" target="_blank" rel="noopener">RPG Sounds</a>　·　<a href="https://creativecommons.org/publicdomain/zero/1.0/" target="_blank" rel="noopener">CC0 1.0</a></p><p>場景配樂 Sunlight on the Attic Floor、A Room For Falling Stars 為玩家提供；五段貓聲沿用原始遊戲，公開發行前請確認各自授權。</p>'+btn('回到設定','settings','pill'))
 Promise.all(Object.keys(cueNames).map(k=>loadClip(k))).then(a=>{if($('loaded'))$('loaded').textContent='遊戲音效已載入 '+a.filter(b=>b&&b.duration>0).length+' / 15'})
}
const cueNames={click_003:'按鈕',switch_002:'擋板',pluck_001:'彈釘',drop_002:'蘑菇',glass_001:'星星',confirmation_002:'誕生',bong_001:'小屋',maximize_005:'發射',select_003:'月亮',open_002:'風',bookFlip1:'翻頁一',bookFlip2:'翻頁二',cloth2:'搓毛球',bookClose:'封箱',handleCoins:'回禮'};
function story(){
 st.book=1;persist();
 popup('<div class="pages"><div id="paper"></div></div><h2 id="line"></h2><div class="spread"><span id="pagenum"></span>'+btn('略過','close','pill')+'</div>','story',()=>setMusicScene(page));setMusicScene('story');slide=0;flip()
}
function flip(){
 if(!$('paper'))return;
 const lines=['你的小願望，我有聽到喔。','來，把星塵織成一顆毛線球吧。','看！星糰喵來陪你了。','你的心願，終會實現。','這一頁，換你來寫。'];
 if(slide===5){closeModal();return}
 fx(slide%2?'bookFlip1':'bookFlip2',.41);
 $('paper').innerHTML='<div class="pop">'+(slide===0?icon('star'):slide===1?icon('yarn'):slide===2?portrait(base,168):slide===3?icon('box'):icon('heart'))+'</div><i class="leaf"></i>';
 $('line').textContent=lines[slide];$('pagenum').textContent=++slide+' / 5';storyTimer=setTimeout(flip,2000)
}
$('loadFile').onchange=async e=>{
 let f=e.target.files[0];if(!f)return;e.target.value='';
 const dialog=q('.volume');
 try{
  if(f.size>130000)throw Error();
  const candidate=parseSave(JSON.parse(await f.text()));
  if(!dialog?.isConnected||orb)return;
  popup(title('載入星願之書','會覆蓋目前進度。這份存檔有 '+candidate.port.length+' 隻在港口、'+candidate.home.length+' 隻住在小屋，已派送 '+candidate.boxes+' 箱。')+btn('確定匯入','accept','gold'));
  task=()=>{
   // Keep the existing session intact until the replacement has actually been written.
   if(!commitSave(candidate,true))return toast(foreign?'其他分頁已變更進度，請重新整理後再匯入。':'無法寫入，原進度已保留。',6000);
   clearTimeout(settingsTimer);settingsTimer=0;
   st=candidate;Object.assign(vol,st.vol);
   lastRound=null;selectedBox=[];wish='';
   if(st.pending)finishBirth([0,0,0,0,0]);
   setLevels();go('pin');
   toast(fault?'已匯入，最新變更請另外匯出。':'已載入存檔')
  }
 }catch{toast('無法讀取，請選擇有效的星願之書。')}
}
