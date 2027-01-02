const TEST_BUILD=typeof MewlumiPlaytest!=='undefined'&&MewlumiPlaytest===true;
const SAVE=TEST_BUILD?'mewlumi.pinball.test-stock.01':'mewlumi.pinball.01',personal=['融化懶鬼','彈跳過動兒','社牛貼貼怪','害羞縮縮球','傲嬌巡邏長','好奇寶寶'],nick=['月餅','奶霜','栗子','年糕','松露','雪球','波波','小滿','豆花','芝麻','柚子','雲朵','小麥','糖糖','蹦米','棉花','啵啵','星砂','焦糖','金桔','麻糬','米香','糯糯','拿鐵','可可','小福','麻花','寶寶','蜜柑','茶茶','琥珀','芋泥'];
function testStockBasket(){const b=emptyBasket();b.yarn=Array.from({length:49},()=>[20,20,20,20,20]);b.loose=[19,19,19,19,19];return b}
function totalStock(b){return b.loose.map((n,i)=>n+b.yarn.reduce((sum,r)=>sum+r[i],0))}
// Starwish commission ledger. Keep live cats and immutable photo snapshots distinct.
const MISSION_NPCS=Object.freeze([
 {id:'akuri',name:'信差阿栗',place:'星願郵局',title:'寄不出去的信',wish:[0,2],count:1,duration:60,souvenir:'信封貼紙',plan:'郵差小帽',request:'有一封信放在桌上好久了。我想請一位溫柔的星糰喵陪我寫完。',daily:'郵局今天收到了好多星願信，願意來陪我整理嗎？'},
 {id:'milu',name:'麵包師米露',place:'暖暖麵包坊',title:'重新亮起的烤爐',wish:[1,4],count:1,duration:60,souvenir:'小麵包紀念品',plan:'麵包抱枕',request:'烤爐好久沒有亮了。能請一位勇敢的小旅人來陪我重新開張嗎？',daily:'今天要試做新麵包，徵求一位小小香味監工！'},
 {id:'mori',name:'森爺爺',place:'木屋',title:'窗邊的空椅子',wish:[0,2],count:2,duration:120,souvenir:'木刻小椅子',plan:'窗邊毛氈坐墊',request:'這兩張椅子空著好久了。不曉得有沒有兩位小夥伴，願意來聽爺爺說故事？',daily:'爺爺今天在做新椅子，來陪我待一個下午吧。'},
 {id:'lulu',name:'小旅人露露',place:'日出山丘',title:'山丘另一邊',wish:[1,4],count:1,duration:60,souvenir:'小指南針',plan:'旅行小圍巾',request:'山丘那邊的太陽聽說很漂亮，但我不太敢自己去。可以找個夥伴陪我嗎？',daily:'今天的風剛剛好，來一起看看新的風景吧！'},
 {id:'noah',name:'燈塔守護者諾亞',place:'晚星燈塔',title:'為誰點亮的燈',wish:[3,4],count:2,duration:120,souvenir:'永不熄滅的小燈',plan:'星星小夜燈',request:'如果有兩位小星糰喵願意陪我守夜，就不怕海面上沒有光了。',daily:'海邊的星星好多，和我一起把它們記在明信片上吧。'}
]);
const OUTING_PLACE=Object.freeze({id:'outing',name:'自由小旅人',place:'初願星・秘密小徑',title:'自由出遊',wish:[0,1,2,3,4],count:1,duration:90,request:'把今天留給小小的冒險吧！踏上列車，看看會遇見什麼。'});
const missionNpc=id=>id==='outing'?OUTING_PLACE:MISSION_NPCS.find(n=>n.id===id);
const missionKinds=['main','daily','outing'],missionTemporary=kind=>kind==='daily'||kind==='outing';
const missionCandidates=(value,kind)=>kind==='outing'?[...value.port,...value.home]:value.port;
const missionOutingToday=(book,id,now=Date.now())=>!!book.outings?.[missionDay(now)]?.includes(id);

const missionWishes=['安樂','探索','羈絆','意義','成長'];
const missionCopy=x=>JSON.parse(JSON.stringify(x));
function missionDay(t=Date.now()){const d=new Date(t);return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')}
function emptyMissionBook(){return {v:1,seq:0,mainDone:[],active:[],cards:[],stamps:{},plans:[],daily:{},outings:{}}}
function parseMissionBook(raw,port,home){
 if(raw==null)return emptyMissionBook();
 if(raw.v!==1||!Array.isArray(raw.mainDone)||!Array.isArray(raw.active)||!Array.isArray(raw.cards)||raw.active.length>3||raw.cards.length>40)throw Error('missions');
 const known=id=>MISSION_NPCS.some(n=>n.id===id),unique=list=>[...new Set(list.filter(known))],book=emptyMissionBook();
 book.seq=bounded(raw.seq,1e9);book.mainDone=unique(raw.mainDone);book.plans=unique(Array.isArray(raw.plans)?raw.plans:[]);
 for(const n of MISSION_NPCS){const s=bounded(raw.stamps?.[n.id],999);if(s)book.stamps[n.id]=s}
 if(raw.daily&&typeof raw.daily==='object')for(const [d,ids] of Object.entries(raw.daily).filter(([d,ids])=>/^\d{4}-\d{2}-\d{2}$/.test(d)&&Array.isArray(ids)).sort().slice(-14))book.daily[d]=unique(ids);
 if(raw.outings&&typeof raw.outings==='object')for(const [d,ids] of Object.entries(raw.outings).filter(([d,ids])=>/^\d{4}-\d{2}-\d{2}$/.test(d)&&Array.isArray(ids)).sort().slice(-14))book.outings[d]=[...new Set(ids.filter(id=>typeof id==='string'&&/^\w[\w-]{0,26}$/.test(id)))].slice(-100);
 const ids=new Set(),busy=new Set(),portIds=new Set(port.map(c=>c.id)),homeIds=new Set(home.map(c=>c.id));
 for(const a of raw.active){
  if(!a||!/^m-[\w-]{1,90}$/.test(a.id)||ids.has(a.id)||(!known(a.npc)&&a.npc!=='outing')||!missionKinds.includes(a.kind)||(a.kind==='outing')!==(a.npc==='outing')||!Array.isArray(a.cats)||a.cats.length<1||a.cats.length>2||!Number.isFinite(a.sentAt)||!Number.isFinite(a.dueAt)||a.dueAt<a.sentAt)throw Error('mission active');
  const cats=a.cats.map(parseCat),def=missionNpc(a.npc);if(cats.length!==(a.kind==='main'?def.count:1))throw Error('mission cat count');
  for(const c of cats){const inPort=portIds.has(c.id),inHome=homeIds.has(c.id);
   if(busy.has(c.id)||(a.kind==='outing'?(!inPort&&!inHome):inHome||(a.kind==='daily'?!inPort:inPort))||a.kind==='main'&&isFirstChild(c))throw Error('mission cat identity');busy.add(c.id)}
  if(a.kind==='main'&&book.mainDone.includes(a.npc))throw Error('mission already complete');
  ids.add(a.id);const day=/^\d{4}-\d{2}-\d{2}$/.test(a.day||'')?a.day:missionDay(a.sentAt);
  if(a.kind==='outing')book.outings[day]=[...new Set([...(book.outings[day]||[]),cats[0].id])];
  book.active.push({id:a.id,npc:a.npc,kind:a.kind,cats,sentAt:Math.floor(a.sentAt),dueAt:Math.floor(a.dueAt),day,blessing:String(a.blessing||'').slice(0,64)});
 }
 for(const r of raw.cards){
  if(!r||r.v!==1||r.artVersion!==3||!/^m-[\w-]{1,90}$/.test(r.deliveryId)||ids.has(r.deliveryId)||(!known(r.missionId)&&r.missionId!=='outing')||(r.kind==='outing')!==(r.missionId==='outing')||!Array.isArray(r.cats)||r.cats.length<1||r.cats.length>5||!Number.isInteger(r.seed)||!Number.isFinite(r.sentAt))throw Error('mission letter');
  const cats=r.cats.map(parseCat);if(new Set(cats.map(c=>c.id)).size!==cats.length)throw Error('letter duplicate cats');
  ids.add(r.deliveryId);book.cards.push({v:1,artVersion:3,deliveryId:r.deliveryId,missionId:r.missionId,seed:r.seed>>>0,sentAt:Math.floor(r.sentAt),blessing:String(r.blessing||'').slice(0,64),cats,kind:missionTemporary(r.kind)?r.kind:'main',read:r.read===true});
 }
 return book
}
function missionIsAway(id,value){return !!value?.missionBook?.active.some(a=>missionTemporary(a.kind)&&a.cats.some(c=>c.id===id))}
function missionSent(id,value){return !!value?.missionBook?.active.some(a=>a.kind==='main'&&a.cats.some(c=>c.id===id))||!!value?.missionBook?.cards.some(r=>r.kind==='main'&&r.cats.some(c=>c.id===id))}
function missionAvailable(book,npc,kind,now){
 if(!missionNpc(npc)||!missionKinds.includes(kind)||(kind==='outing')!==(npc==='outing')||book.active.length>=3||kind!=='outing'&&book.active.some(a=>a.npc===npc))return false;
 if(kind==='outing')return true;
 return kind==='main'?!book.mainDone.includes(npc):book.mainDone.includes(npc)&&!(book.daily[missionDay(now)]||[]).includes(npc)
}
function isFirstChild(c){return c?.origin===-1}
function regularHomeCount(value){return value.home.filter(c=>!isFirstChild(c)).length}
function homeCanFit(c,value=st){return !!c&&(isFirstChild(c)||regularHomeCount(value)<3)}
function missionSelectValid(value,npc,kind,ids,now){
 const def=missionNpc(npc),book=value.missionBook||emptyMissionBook();
 if(!def||!missionAvailable(book,npc,kind,now)||!Array.isArray(ids)||ids.length!==(kind==='main'?def.count:1)||new Set(ids).size!==ids.length)return false;
 const cats=ids.map(id=>missionCandidates(value,kind).find(c=>c.id===id&&!missionIsAway(id,value)));
 if(cats.some(c=>!c)||kind==='main'&&cats.some(isFirstChild)||kind==='outing'&&missionOutingToday(book,ids[0],now))return false;
 return missionTemporary(kind)||cats.some(c=>def.wish.includes(c.o.wish))
}
function missionDepart(value,npc,kind,ids,blessing,now=Date.now()){
 if(!missionSelectValid(value,npc,kind,ids,now))return null;
 const def=missionNpc(npc),book=missionCopy(value.missionBook||emptyMissionBook()),day=missionDay(now);
 const cats=ids.map(id=>missionCopy(missionCandidates(value,kind).find(c=>c.id===id)));
 const id='m-'+kind+'-'+npc+'-'+(++book.seq).toString(36)+'-'+Math.floor(now).toString(36);
 const dueAt=now+(kind==='main'?def.duration:90)*1000;
 if(kind==='outing'){book.outings??={};book.outings[day]=[...(book.outings[day]||[]),ids[0]];for(const d of Object.keys(book.outings).sort().slice(0,-14))delete book.outings[d]}
 if(kind==='daily'){book.daily[day]=[...(book.daily[day]||[]),npc];for(const d of Object.keys(book.daily).sort().slice(0,-14))delete book.daily[d]}
 book.active.push({id,npc,kind,cats,sentAt:now,dueAt,day,blessing:String(blessing||'').slice(0,64)});
 return {...value,missionBook:book,port:kind==='main'?value.port.filter(c=>!ids.includes(c.id)):value.port.slice()}
}
function missionComplete(value,now,capture){
 const old=value.missionBook||emptyMissionBook(),due=old.active.filter(a=>a.dueAt<=now);if(!due.length)return null;
 const book=missionCopy(old),returning=new Map();
 for(const a of due){
  if(book.cards.some(r=>r.deliveryId===a.id))continue;
  const receipt=capture({deliveryId:a.id,missionId:a.npc,cats:a.cats,sentAt:a.dueAt,blessing:a.blessing});
  book.cards.push({...receipt,kind:a.kind,read:false});
  if(a.kind==='main'){if(!book.mainDone.includes(a.npc))book.mainDone.push(a.npc)}
  else{if(a.kind==='daily')book.stamps[a.npc]=Math.min(999,(book.stamps[a.npc]||0)+1);
   for(const c of a.cats)returning.set(c.id,a.kind==='outing'?1:2)}
 }
 book.cards=book.cards.filter(r=>r.kind==='main').concat(book.cards.filter(r=>missionTemporary(r.kind)).slice(-25)).sort((a,b)=>a.sentAt-b.sentAt);
 book.active=book.active.filter(a=>a.dueAt>now);
 const returned=c=>returning.has(c.id)?{...c,bond:Math.min(100,c.bond+returning.get(c.id))}:c;
 return {...value,missionBook:book,port:value.port.map(returned),home:value.home.map(returned)}
}
function missionRedeemPlan(value,npc){
 const book=missionCopy(value.missionBook||emptyMissionBook());if(!MISSION_NPCS.some(n=>n.id===npc)||book.plans.includes(npc)||(book.stamps[npc]||0)<3)return null;
 book.stamps[npc]-=3;book.plans.push(npc);return {...value,missionBook:book}
}

const empty=()=>({v:1,planetProgress:true,effectsEnabled:true,...(TEST_BUILD?{testMode:true}:{}),shuttle:TEST_BUILD?testStockBasket():emptyBasket(),firstWish:'',unlocked:0,bests:[0,0,0,0,0,0],balls:8,fluff:0,port:[],home:[],world:0,boxes:0,born:0,magic:false,infused:null,accrue:Date.now(),pending:null,stamp:0,book:0,seen:0,seenColors:0,seenPrints:0,gifts:[],missionBook:emptyMissionBook(),weaving:emptyWeaving()});
const safe=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const bounded=(x,max)=>Math.max(0,Math.min(max,Math.floor(Number(x)||0)));
function newCat(o){
 let id=nextKey().toString(36)+'-'+o.key.toString(36);
 return {id,o,name:nick[nextKey()%nick.length],nature:nextKey()%6,bond:0}
}
function parseCat(c){
 if(!c||typeof c.name!=='string'||!/^\w[\w-]{0,26}$/.test(c.id)||!Number.isInteger(c.o?.key)||c.o.key<0||c.o.key>4294967295)throw Error('cat');
 let o=sanitize(c.o);if(o.coat>8||o.star>4||Object.values(o).some(z=>typeof z==='number'&&!Number.isFinite(z)))throw Error('look');
 return {origin:Number.isInteger(c.origin)?clamp(c.origin,-1,5):null,score:bounded(c.score,1e9),id:String(c.id),name:c.name.slice(0,15),o,nature:bounded(c.nature,5),bond:bounded(c.bond,100)}
}
function recordFeatures(value){
 for(const c of [...value.port,...value.home,...(value.pendingBirth&&value.pending?[value.pending]:[])]){
  value.seen|=1<<c.o.coat;value.seenColors|=1<<c.o.tint;value.seenPrints|=1<<c.o.shape
 }
 return value
}
function parseSave(d){
 if(d?.testMode===true&&!TEST_BUILD)throw Error('test save not valid for production');
 if(d?.v!==1||!Array.isArray(d.port)||!Array.isArray(d.home)||d.port.length+(d.pending?1:0)>10||d.home.length>5)throw Error('save');
 let a=empty();a.shuttle=readBasket(d.shuttle);a.port=d.port.map(parseCat);a.home=d.home.map(parseCat);if(d.pending){a.pending=parseCat(d.pending);if(d.pendingBirth===true)a.pendingBirth=true;}
 let ids=[...a.port,...a.home,...(a.pending?[a.pending]:[])].map(c=>c.id);if(a.shuttle.birthCat)ids.push(a.shuttle.birthCat.id);if(new Set(ids).size!==ids.length)throw Error('duplicate');
 for(let [k,m] of Object.entries({fluff:99,balls:99,boxes:1e7,born:1e9,world:5,accrue:Date.now(),seen:511,seenColors:33554431,seenPrints:63,stamp:1e15,book:1}))a[k]=bounded(d[k],m);
 a.bests=worlds.map((_,i)=>bounded(d.bests?.[i],1e9));
 a.unlocked=bounded(d.unlocked,5);
 if(d.unlocked==null)a.unlocked=Math.min(5,a.boxes);
 if(!d.planetProgress){a.bests[0]=Math.max(a.bests[0],a.shuttle.best||0);if(a.born&&a.shuttle.best>=planetUnlockGoal[0])a.unlocked=Math.max(a.unlocked,1)}
 a.planetProgress=true;a.effectsEnabled=d.effectsEnabled!==false;
 a.firstWish=typeof d.firstWish==='string'?d.firstWish.slice(0,52):'';
 a.world=Math.min(a.unlocked,a.world);a.magic=d.magic===true;
 if(d.infused)a.infused=sanitize(d.infused);
 a.gifts=Array.isArray(d.gifts)?d.gifts.filter(x=>typeof x==='string'&&x.length<28).slice(-24):[];
 a.missionBook=parseMissionBook(d.missionBook,a.port,a.home);
 a.weaving=parseWeaving(d.weaving,[...a.home,...a.port].map(c=>c.id));
 // Validation must not change live settings while an import is only being previewed.
 if(d.openingSeen===true)a.openingSeen=true;
 if(d.tutorialDone===true)a.tutorialDone=true;
 if(Number.isInteger(d.onboardingStage)&&d.onboardingStage>=1&&d.onboardingStage<=3)a.onboardingStage=d.onboardingStage;
 if(d.roomGuideSeen===true)a.roomGuideSeen=true;
 a.vol={...vol,mute:!!d.vol?.mute};
 for(const k of ['music','fx','cat'])if(Number.isFinite(d.vol?.[k]))a.vol[k]=sat(d.vol[k]);
 return recordFeatures(a)
}

// Synchronous v1 storage boundary. The host owns the key and the last observed bytes.
// A stale tab must not overwrite newer data, including after a page-cache restore.
function createSaveSlot(getStorage){
 let previous,unreadable=false;
 return {
  load(){
   previous=getStorage().getItem(SAVE)??null;
   if(previous===null)return empty();
   unreadable=true;
   const loaded=parseSave(JSON.parse(previous));
   unreadable=false;
   return loaded
  },
  current(){
   if(previous===undefined)throw Error('Save unavailable');
   return (getStorage().getItem(SAVE)??null)===previous
  },
  write(value,replace=false){
   if(unreadable&&!replace)throw Error('Invalid save preserved');
   if(!this.current())return false;
   if(JSON.stringify(value)===previous)return true;
   const stamp=Date.now(),raw=JSON.stringify({...value,stamp});
   getStorage().setItem(SAVE,raw);
   previous=raw;unreadable=false;value.stamp=stamp;
   return true
  }
 }
}
const progressSlot=createSaveSlot(()=>localStorage);
let st=empty(),fault=false,foreign=false,settingsTimer=0;
try{st=progressSlot.load();Object.assign(vol,st.vol)}catch{fault=true}
function effectsReduced(){return st.effectsEnabled===false||matchMedia('(prefers-reduced-motion: reduce)').matches}
function syncEffects(){document.body.classList.toggle('effectsOff',st.effectsEnabled===false)}
function saveConflict(){
 if(!foreign)toast('其他分頁已變更進度。請先匯出本頁進度，再重新整理。',8000);
 foreign=true;
 return false
}
function checkProgress(){
 if(foreign)return;
 try{if(!progressSlot.current())saveConflict()}catch{fault=true}
}
window.addEventListener('storage',e=>{
 if(e.key===SAVE||e.key===null)checkProgress()
});
function commitSave(value,replace=false){
 if(foreign)return false;
 try{
  if(!progressSlot.write(recordFeatures(value),replace))return saveConflict();
  fault=false;
  return true
 }catch{
  if(!fault)toast('無法自動存檔，離開前請匯出進度。',6000);
  fault=true;
  return false
 }
}
function queueSettings(){
 clearTimeout(settingsTimer);
 settingsTimer=setTimeout(flushSettings,250)
}
function flushSettings(){if(settingsTimer)persist()}
function persist(){
 clearTimeout(settingsTimer);settingsTimer=0;
 st.vol=vol;
 return commitSave(st)
}
function save(){persist();hud()}
function collect(){
 let t=Date.now(),residentCats=st.home.filter(c=>!missionIsAway(c.id,st)),n=residentCats.reduce((v,c)=>v+4+Math.floor(c.bond/20),0);
 if(!n||t<st.accrue){st.accrue=t;return}
 let u=3600000/n,v=Math.floor((t-st.accrue)/u);
 if(v){const draft={...st,fluff:Math.min(99,st.fluff+Math.min(48,v)),accrue:st.accrue+Math.floor(u*v),weaving:weaveShed(st,residentCats,v)};if(commitSave(draft)){st=draft;hud()}}
}
function findCat(id){return [...st.port,...st.home].find(c=>c.id===id)}
function move(id,toHome){
 if(missionIsAway(id,st))return toast('牠正在出遊，等牠回家再搬動喔。');
 if(toHome&&!homeCanFit(findCat(id)))return toast('小屋已滿，先送一隻回星願港。');
 if(!toHome&&st.port.length>=10)return toast('星願港滿了，先派送一箱吧。');
 let list=toHome?st.port:st.home,j=list.findIndex(c=>c.id===id);if(j<0)return;
 collect();let [c]=list.splice(j,1);(toHome?st.home:st.port).push(c);st.accrue=Date.now();homeID=toHome?id:null;save();closeModal();turnRoute(toHome?'home':'port')
}
function sendBox(ids){
 if(new Set(ids).size!==5||ids.length!==5||!st.balls||ids.some(id=>!st.port.find(c=>c.id===id)||isFirstChild(findCat(id))||missionIsAway(id,st)))return false;
 st.port=st.port.filter(c=>!ids.includes(c.id));st.boxes++;st.balls=Math.min(99,st.balls+7);save();return true
}
function encodeGift(c,msg){
 let buf=new TextEncoder().encode(JSON.stringify([1,c.id,c.name,c.nature,Object.keys(base).map(k=>c.o[k]),msg,c.o.wish??null]));
 return 'MEW1-'+btoa(String.fromCharCode(...buf)).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')
}
function decodeGift(s){
 s=s.trim().split('#gift=').pop();if(!/^MEW1-[A-Za-z0-9_-]{50,4000}$/.test(s))throw Error('format');
 let [v,id,name,nature,arr,msg,wish]=JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(s.slice(5).replace(/-/g,'+').replace(/_/g,'/')),x=>x.charCodeAt(0))));
 if(v!==1||!Array.isArray(arr)||arr.length!==Object.keys(base).length||typeof msg!=='string'||typeof id!=='string')throw Error('gift');
 let o=Object.fromEntries(Object.keys(base).map((k,i)=>[k,arr[i]]));
 if(Number.isInteger(wish)&&wish>=0&&wish<5)o.wish=wish;
 return [parseCat({id,name,nature,o,bond:0}),msg.slice(0,80)]
}
function receive(c){
 if(st.port.length>=10)return toast('星願港已滿，請先騰出空位。');
 if(findCat(c.id)||st.gifts.includes(c.id)||missionSent(c.id,st))return toast('這隻星糰喵已經來過囉。');
 st.port.push(c);st.gifts.push(c.id);st.gifts=st.gifts.slice(-24);st.seen|=1<<c.o.coat;save();clearHash();closeModal();turnRoute('port');fx('confirmation_002')
}
function clearHash(){if(location.hash.startsWith('#gift='))try{history.replaceState(null,'',location.href.split('#')[0])}catch{}}
function download(name,data,type){
 let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([data],{type}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)
}


function replenishTestStock(){
 if(!TEST_BUILD)return;
 if(st.pending||st.shuttle.birthCat||orb||page==='pin'&&isStoryPlanet(st.world)&&!creek.canRestock())return toast('先完成本局或目前的編織，再補給喔。');
 const stock=testStockBasket(),shuttle={...st.shuttle,loose:stock.loose,yarn:stock.yarn};
 delete shuttle.birthSeed;delete shuttle.birthCat;const next={...st,shuttle,testMode:true};
 if(!commitSave(next))return toast('補給沒有儲存，原進度保留。');
 st=next;hud();basketView();toast('五色生活纖維補給各999束！')
}
