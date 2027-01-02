(function(){
'use strict';

// content.generated.js
const feltAtlas={"shelf":[2,2,888,213],"hut":[894,2,342,246],"lamp":[1240,2,126,354],"mail":[1370,2,255,303],"mailtrail":[1629,2,195,144],"bench":[2,360,348,258],"threads":[354,360,249,171],"arch":[607,360,237,294],"sails":[848,360,225,177],"mill":[1077,360,201,255],"orb":[1282,360,228,228],"bubble0":[1514,360,180,180],"bubble1":[1698,360,174,174],"bubble2":[2,658,174,174],"w0":[180,658,180,180],"w1":[364,658,264,219],"w2":[632,658,180,180],"w3":[816,658,255,240],"w4":[1075,658,216,216],"press":[2,902,1248,330],"fever":[1254,902,642,237],"peg":[1900,902,78,84],"flower":[2,1236,156,150],"rope0":[162,1236,66,321],"rope1":[232,1236,66,321],"rope2":[302,1236,66,321],"rope3":[372,1236,66,321],"rope4":[442,1236,66,321],"floral":[512,1236,531,237],"bush":[1047,1236,306,216],"lamp2":[1357,1236,87,90],"slot2":[1448,1236,111,285],"sun":[1563,1236,126,126],"cap0":[1693,1236,174,84],"cap1":[1871,1236,174,84],"cap2":[2,1561,174,84],"cap3":[180,1561,174,84],"cap4":[358,1561,174,84],"reel0":[536,1561,234,369],"reel1":[774,1561,234,369],"reel2":[1012,1561,234,369],"reel3":[1250,1561,234,369],"reel4":[1488,1561,234,369],"grove":[2,1934,342,168],"cloud":[348,1934,255,114],"leaves":[607,1934,393,111],"tail":[1004,1934,141,171],"cat":[1149,1934,318,303],"bookblue":[1471,1934,280,300],"booksage":[1755,1934,240,292],"bookrose":[2,2241,212,292],"booklilac":[218,2241,248,296],"bookgold":[470,2241,264,304],"bookgatherL":[738,2241,628,608],"bookgatherR":[2,2853,688,488],"bookwrapL":[694,2853,632,612],"bookwrapR":[1330,2853,596,620],"bookpile":[2,3477,780,444],"bookwool":[786,3477,648,648],"booksails":[1438,3477,224,224],"bookrim":[2,4129,1104,480],"bookstage":[2,4613,1104,1964]};
const creekFrames={"creek":[2,2,210,932],"night":[216,2,70,42],"cloud":[290,2,127,49],"twinkle":[421,2,32,32],"leaves":[457,2,250,171],"hedge":[711,2,123,260],"bush":[838,2,108,51],"hills":[2,938,940,256],"house":[946,938,311,147],"cabin":[1261,938,179,151],"tower":[1444,938,89,79],"blades":[2,1198,121,110],"mill":[127,1198,206,85],"falls":[337,1198,124,138],"river":[465,1198,172,177],"bridge":[641,1198,322,114],"post":[967,1198,142,158],"bench":[1113,1198,154,133],"lamp":[1271,1198,69,161],"port":[1344,1198,168,161],"peg":[2,1379,46,46],"orb0":[52,1379,114,114],"orb1":[170,1379,114,114],"orb2":[288,1379,114,114],"orb3":[406,1379,114,114],"orb4":[524,1379,114,114],"ball":[642,1379,116,116],"shell":[762,1379,116,116],"shuttle":[882,1379,81,81],"shine":[967,1379,43,33],"paper":[1014,1379,118,48],"wool":[1136,1379,62,62],"pause":[1202,1379,64,64],"reel0":[1270,1379,40,47],"reel1":[1314,1379,40,47],"reel2":[1358,1379,40,47],"reel3":[1402,1379,40,47],"reel4":[1446,1379,40,47],"gate0":[2,1499,77,308],"lamp0":[83,1499,42,42],"gate1":[129,1499,77,308],"lamp1":[210,1499,42,42],"star":[256,1499,122,109],"pip":[382,1499,82,39],"car":[468,1499,36,59],"hot":[508,1499,36,59],"train":[548,1499,80,85],"track":[632,1499,170,16],"arrow":[806,1499,29,28]};
const mechanism={"width":768,"height":768,"batSpan":238,"frames":{"channel":[0,0,192,768,96,0],"left":[192,0,384,192,94,82],"right":[192,192,384,192,290,82],"spring":[576,0,128,384,64,0],"glass":[192,384,256,256,128,128],"bobbin":[448,384,192,192,96,96],"push":[192,640,160,96,80,4],"grip":[448,576,160,192,80,119]}};
const firstPlanet=0,village={"planetId":"first-wish","cost":100,"limit":30,"stakes":[0,1,3,5],"lamps":[[2,58],[3,25],[5,12],[10,4],[20,1]],"fibers":[{"id":"ease","name":"安樂","color":"#64cce9","ink":"#236d96","place":"橋上散步"},{"id":"wonder","name":"探索","color":"#81c86d","ink":"#397140","place":"樹洞探險"},{"id":"bond","name":"羈絆","color":"#ff93a6","ink":"#bc435a","place":"迎接家人"},{"id":"meaning","name":"意義","color":"#b59ae8","ink":"#754dac","place":"寄出家書"},{"id":"growth","name":"成長","color":"#ffc751","ink":"#a65c1a","place":"學習磨麥"}],"landmarks":[{"art":"kitty","x":114,"y":174,"r":38,"fiber":2,"size":106},{"art":"cottage","x":330,"y":174,"r":38,"fiber":3,"size":105},{"art":"mill","x":104,"y":395,"r":38,"fiber":4,"size":88},{"art":"hollow","x":337,"y":395,"r":38,"fiber":1,"size":111},{"art":"bridge","x":220,"y":294,"r":41,"fiber":0,"size":112}],"blooms":[[220,119,11,0],[178,224,10,1],[266,222,10,4],[66,279,11,2],[128,294,10,3],[310,294,10,0],[374,270,11,1],[187,391,10,2],[254,391,10,3],[62,487,11,4],[137,484,10,0],[221,470,14,4],[304,484,10,1],[379,487,11,3],[133,539,10,1],[307,539,10,2]]};
const coats=["奶油白","經典三花","銀灰虎斑","暖心橘貓","巧克力賓士","暹羅重點","霧藍灰","焦糖乳牛","玳瑁斑紋"];
const stars=["櫻花粉","星海青","夢境紫","晨曦金","珊瑚橘"];
const starCols=["#f48fb1","#4dd0e1","#b388ff","#ffd54f","#ff8a65"];
const themes=[["經典原色","#fff4e3","#dc883e","#3b292b"],["日曬麥芽","#fff1cc","#eeac51","#865432"],["烏龍拿鐵","#f6ddbe","#b9764f","#633d38"],["栗子可可","#ecb672","#955338","#40252c"],["薰衣草","#e6dcfe","#b7a0dd","#665781"],["黑糖珍珠","#faebd9","#ae9185","#392e37"],["玄米抹茶","#eff1d0","#afbd77","#516d56"],["桑葚牛奶","#ffe4df","#e493af","#834b70"],["蜜桃烏龍","#fff1d9","#ffb397","#b96848"],["薄荷冰沙","#dff8ed","#82c5bb","#386776"],["琥珀蜂蜜","#ffeea7","#e8a038","#874320"],["夜航星海","#b2dafa","#6375a4","#303c5b"],["莓果奶霜","#ffebf7","#eda2c1","#a74664"],["暖灰銀杏","#e9e2d6","#9eabb6","#4c535f"],["焦糖海鹽","#e5f1f1","#d99a68","#476071"],["煙燻玫瑰","#f6d5ca","#ba8592","#66485e"],["海邊日落","#ffe6b1","#f09274","#566399"],["丁香檸檬","#fff2bd","#c2a0d7","#70527b"],["雪松湖畔","#cbe9e1","#779f92","#365160"],["巧克力香蕉","#fff3ac","#cf9061","#644036"],["糖霜芋泥","#f9e8f8","#cdafd2","#725b91"],["覆盆子茶","#f9cab8","#ca616c","#623046"],["孔雀藍莓","#c0e5eb","#65a4bc","#454476"],["藍莓檸檬","#feebbc","#92b7da","#545981"],["奶油蘇打","#f5ebd7","#84cccd","#c37965"]];
const prints=["無斑","圓斑","雲朵斑","豹紋","愛心斑","小花斑"];
const worlds=[["初願星","星光溪谷","淳樸的綠色田園星球。發射星梭，集滿 100 束生活纖維織成一球。","#344a3a","#86a16c","#e3c794"],["甜夢星","蜜糖丘陵","蜜糖丘陵的棉糖雲讓星梭變慢，更有時間畫線。特產：星蜜糖與莓果奶霜。","#512c6a","#d96ea4","#ffc996"],["幽光星","螢火森林","螢火森林的雙向月門會將星梭傳送至另一端。特產：月露花與螢光毛絮。","#112958","#238693","#9ee4b7"],["雪眠星","雲朵港口","阻力小，擋板的回擊更有力。","#192f69","#628ecb","#abe9f9"],["幻願星","流星山谷","星雨倒流時，重力會反轉。","#311b62","#8260b8","#f3a8cd"],["奇蹟星","水晶峰","撞到彩色機關會點亮兩種特徵。","#502761","#bb547e","#ffc773"]];
const isStoryPlanet=i=>Number.isInteger(i)&&i>=0&&i<=2;
const planetUnlockGoal=[12,16];
function harvestPlanetProgress(state,index,total){
 if(!isStoryPlanet(index)||!Number.isInteger(total)||total<0||total>30)return false;
 state.bests[index]=Math.max(state.bests[index]||0,total);
 if(state.born>0&&index===state.unlocked&&index<2&&total>=planetUnlockGoal[index]){state.unlocked=index+1;return true}return false
}
function trainStatus(index,state){
 if(index<=state.unlocked&&state.born>0||index===0)return "前往 ›";
 if(index>2)return "未開放";
 if(!state.born)return "先領初願之子";
 return "前一站單局收成 "+planetUnlockGoal[index-1]+" 束";
}
const pools=[{"coats":[0,1,2,3],"colors":[0,1,2,5,8,10],"prints":[0,1,2],"stars":[0,3,4]},{"coats":[0,1,3,7],"colors":[1,7,8,12,19,20],"prints":[0,1,4],"stars":[0,2,4]},{"coats":[2,4,6,8],"colors":[4,6,9,11,18,22],"prints":[1,3,5],"stars":[1,2,3]},{"coats":[0,2,5,6],"colors":[0,9,11,13,14,18],"prints":[0,1,2,5],"stars":[1,2,3]},{"coats":[1,4,5,8],"colors":[3,4,5,15,16,21],"prints":[1,2,3,4],"stars":[0,2,4]},{"coats":[1,3,5,6,7,8],"colors":[6,10,12,17,19,20,22,23,24],"prints":[2,3,4,5],"stars":[0,1,3,4]}];


// cat.js
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),sat=x=>clamp(x,0,1),mix=(a,b,k)=>a+(b-a)*k,sm=x=>sat(x)**2*(3-2*sat(x));
const plus=(p,q)=>p.map((x,i)=>x+q[i]),minus=(p,q)=>p.map((x,i)=>x-q[i]),times=(p,k)=>p.map(x=>x*k),dot=(a,b)=>a.reduce((x,n,i)=>x+n*b[i],0),len=v=>Math.hypot(...v),unit=v=>times(v,1/Math.max(1e-9,len(v))),cross=([a,b,c],[d,e,f])=>[b*f-c*e,c*d-a*f,a*e-b*d],lerp=(a,b,u)=>a.map((x,i)=>mix(x,b[i],u));
const PI=Math.PI,TAU=2*PI,sin=Math.sin,cos=Math.cos,V=()=>[0,0,0],R=1.012,CY=1.067,NJ=17,NS=NJ-1;
const mobile=typeof matchMedia==='function'&&matchMedia('(pointer:coarse)').matches;


const iris=['#21181b','#78402a','#486254','#506787','#86568d','#a05b26','#23747c','#9a3e54'];
const lines=['#56312b','#53302a','#372c37','#7d391b','#6a3831','#ebc6a0','#29263a','#693a2b','#eac0a0'];
const poses=['站立','趴著','融化','睡覺','長條貓'],moods=['放鬆','厭世','開心','驚訝','好奇','睏了'];
const oldBase={coat:1,seed:0,star:3,fluff:1,round:1,muzzle:.068,rump:.105,mark:true,feet:1,starSize:1,tailSize:1,earSize:1,earSpace:.594,earFront:.466,earTilt:.021,
 mood:0,level:.269,apart:.338,eyeSize:.092,relief:.009,lid:0,left:iris[0],right:iris[0],odd:false,dot:0,smile:1,cheek:.7,texture:.84,whiskLength:.545,thin:.91,droop:.071,autoBlink:true,
 pull:1.58,elastic:1,damp:.73,pendulum:1,armStretch:1.13,whip:1,earSoft:1,tailSwing:.87,tailFlex:1,breath:.82,speed:1,density:mobile?.52:.93};
const base={...oldBase,tint:0,fleece:'#fff4e3',patchA:'#dc883e',patchB:'#3b292b',pad:'#f39d9a',spA:'#854d39',spB:'#edb064',shape:0,key:1431872463,layout:0,spacing:13600,amount:13,spotSize:.136,distort:.34,spotAlpha:.96,split:.45,white:.12,glove:1,mitt:1};
const linear=hex=>hex.match(/[0-9a-f]{2}/ig).map(n=>(parseInt(n,16)/255)**2.2);

const padColors=['#f39d9a','#ffb6c9','#de8184','#885459','#674546','#413844','#bc93bc','#91b8be'];

const names=['麻糬','布丁','米果','奶蓋','可可'];
const nextKey=()=>globalThis.crypto?.getRandomValues?globalThis.crypto.getRandomValues(new Uint32Array(1))[0]:(Math.random()*4294967296)>>>0;
function stream(k){
 let n=k>>>0;
 return ()=>{n=(n+0x6d2b79f5)>>>0;let v=n;v=Math.imul(v^v>>>15,v|1);v^=v+Math.imul(v^v>>>7,v|61);return ((v^v>>>14)>>>0)/4294967296}
}
function tinted(hex,r){
 const f=[0,2,4].map(i=>parseInt(hex.slice(i+1,i+3),16)),v=r()*24-12;
 return '#'+f.map(x=>Math.round(clamp(x+v+r()*16-8,23,255)).toString(16).padStart(2,'0')).join('')
}
function themeFor(o,i,rng=null){
 let [n,...pal]=themes[i];o.tint=i;
 if(rng)pal=pal.map(h=>tinted(h,rng));
 [o.fleece,o.patchA,o.patchB]=pal;
 o.spA=o.patchB;o.spB=o.patchA;
 if(o.coat===4||o.coat===8)o.spA=o.fleece;
}
function lineFor(o){
 if(o.coat===4||o.coat===5||o.coat===8)return o.coat===4?'#492732':'#fff0cf';
 return o.patchB;
}
const patterns=new WeakMap();
function spotsFor(o){
 const id=[o.key,o.layout,o.spacing,o.amount,o.spotSize,o.split,o.shape].join('/');
 const last=patterns.get(o);if(last?.id===id)return last.buf;
 let buf=new Float32Array(22*4),r=stream(o.key),prev=[],layout=stream(o.layout),prior=[];
 // Spacing belongs to the original arrangement. Adjusting radius and paint never resamples centers.
 function sample(i,r,prev,scale){
  let a,b,mark;
  for(let tries=0;tries<17;tries++){
   if(i<2){a=(i?1:-1)*(.27+r()*.70);b=.53+r()*.325}
   else if(i<5){a=(i===3?-1:1)*(.26+r()*.81);b=-.66+r()*.48}
   else {a=TAU*r();b=r()*1.8-.90}
   const h=Math.sqrt(1-b*b);
   mark=[1.012*sin(a)*h,1.012*b,1.012*cos(a)*h];
   if(prev.every(([v,r0])=>len(minus(v,mark))>(r0+scale)*(tries<10?.90:.57)))break;
  }
  prev.push([mark,scale]);return mark;
 }
 for(let i=0;i<o.amount;i++){
   let unit=.67+.64*r(),dist=unit*o.spacing/100000;
   let mark=sample(i,r,prev,dist);
   if(o.layout)mark=sample(i,layout,prior,dist);
   let scale=o.spotSize*unit*(o.shape===2?1.23:1);
   buf.set([...mark,scale*(r()<o.split?-1:1)],4*i);
 }
 patterns.set(o,{id,buf});return buf
}
const cols=new Map();
function pigment(h){if(!cols.has(h)){if(cols.size>400)cols.clear();cols.set(h,linear(h))}return cols.get(h)}
function geneColors(o){
 return {fur0:[...pigment(o.fleece),+!!o.tint],fur1:[...pigment(o.patchA),o.white],fur2:[...pigment(o.patchB),o.mitt],beans:[...pigment(o.pad),o.glove],
 markA:[...pigment(o.spA),0],markB:[...pigment(o.spB),0],spotCtl:[o.shape,o.amount,o.distort,o.spotAlpha],spotBuf:spotsFor(o),
 place:[0,0,0,1],world:[0,0,0,0]};
}
let recent=[];
function rollLook(old,onlySpots=false,save=true){
 let o,k,tries=0;
 do{
   o={...old};o.key=nextKey();const r=stream(o.key),int=n=>Math.floor(n*r()),between=(a,b,d=2)=>+mix(a,b,r()).toFixed(d);
   if(!onlySpots){
    o.coat=int(9);o.seed=int(11);o.star=int(5);
    themeFor(o,1+int(themes.length-1),r);
    o.white=between(.05,.68);o.glove=int(3);o.mitt=between(.91,1.18);o.pad=padColors[int(padColors.length)];
    for(let p of 'fluff round muzzle rump feet starSize tailSize earSize earSpace earFront earTilt level apart eyeSize relief dot cheek texture whiskLength thin droop pendulum earSoft tailSwing tailFlex'.split(' ')){
     let [n,lo,hi,step]=schema[p];o[p]=+clamp(lo+step*Math.round((.11+r()*.76)*(hi-lo)/step),lo,hi).toFixed(3)
    }
    o.odd=r()<.41;o.left=iris[int(iris.length)];o.right=o.odd?iris.filter(x=>x!==o.left)[int(iris.length-1)]:o.left;
    o.mood=[0,0,0,1,2,3,4,5][int(8)];o.lid=[0,.5,.04,0,.22,.76][o.mood];o.smile=[1,.08,1.26,1.62,.83,.47][o.mood];
   }
   o.shape=onlySpots?(o.shape||1):[1,1,2,2,2,3,4,5,1,2][int(10)];
   o.amount=6+int(17);o.spotSize=o.shape===2?between(.135,.237):between(.089,.181);
   o.layout=0;o.spacing=Math.round(o.spotSize*(o.shape===2?123000:100000));
   o.distort=o.shape>=4?between(.03,.17):between(.11,.68);
   o.spotAlpha=between(.59,.97);o.split=between(.19,.84);
   k=[o.coat,o.tint,o.shape,o.amount,o.key].join(':');
   const family=k.split(':').slice(0,3).join(':')+':';
   if(!onlySpots&&tries++<18&&recent.slice(-32).some(v=>String(v).startsWith(family)))continue;
   if(!recent.includes(k))break;
 }while(true);
 if(save)keepLook(o);
 return o
}
function keepLook(o){
 recent.push([o.coat,o.tint,o.shape,o.amount,o.key].join(':'));
 if(recent.length>512)recent.shift();
 try{localStorage.setItem('mochi.recent.v3',JSON.stringify(recent))}catch{}
}
// A single stable, non-rarity body-size readout; uses the existing renderer's seeded scale.
function bodyScaleFor(o){return .81+stream(o.key+914)()*.43}
function bodySizeLabel(o){const s=bodyScaleFor(o);return s<.95?'小小糰':s<1.10?'標準糰':'大大糰'}
function traitSummary(o){return [coats[o.coat],themes[o.tint]?.[0]||'手調毛色',prints[o.shape]||'無斑'].join(' · ')}
function lookName(o){return (o.tint===0?coats[o.coat]:(themes[o.tint]?.[0]||'手調毛色'))+' · '+(o.shape?prints[o.shape]:stars[o.star])}
const schema={
 amount:['斑點數量',1,22,1],spotSize:['斑點大小',.069,.275,.001],distort:['邊緣起伏',0,1,.01],split:['雙色比例',0,1,.01],spotAlpha:['斑點濃度',.15,1,.01],white:['胸口白毛',0,1,.01],mitt:['指尖大小',.84,1.24,.01],
 seed:['斑紋變化',0,10,1],fluff:['蓬鬆度',.33,1.66,.01],round:['身體寬度',.95,1.08,.01],muzzle:['嘴邊肉',0,.12,.005],rump:['屁股弧度',0,.145,.005],
 feet:['腳掌大小',.8,1.24,.01],starSize:['水晶大小',.75,1.28,.01],tailSize:['尾巴粗細',.76,1.34,.01],earSize:['耳朵大小',.84,1.2,.01],earSpace:['耳朵間距',.47,.67,.01],earFront:['耳朵前移',.32,.53,.01],earTilt:['向前摺耳',-.11,.18,.01],
 level:['五官高度',.207,.36,.001],apart:['雙眼間距',.265,.402,.001],eyeSize:['眼睛大小',.068,.12,.001],relief:['眼睛厚度',0,.016,.001],lid:['眼皮遮蔽',0,1,.01],dot:['小白點',0,1.65,.05],smile:['嘴角弧度',-.66,1.3,.01],cheek:['腮紅深淺',0,1,.01],texture:['蠟筆顆粒',.06,1.4,.01],whiskLength:['鬍鬚長度',.10,.96,.005],thin:['鬍鬚粗細',.68,1.27,.01],droop:['鬍鬚垂度',.01,.198,.001],
 pull:['拉長幅度',.7,2.15,.01],elastic:['回彈速度',.55,1.6,.01],damp:['阻尼',.38,1.16,.01],pendulum:['甩動慣性',.2,1.75,.01],armStretch:['四肢拉距',.42,1.56,.01],whip:['鬍鬚延遲',.6,1.85,.01],earSoft:['耳朵柔軟',.74,1.84,.01],tailSwing:['尾巴擺幅',0,1.84,.01],tailFlex:['尾巴柔軟',.75,1.63,.01],breath:['呼吸起伏',0,1.5,.01],speed:['時間倍率',.2,1.5,.05],density:['毛絲密度',.24,1,.01]};
function sanitize(raw){
 if(!raw||typeof raw!=='object'||!Number.isInteger(raw.coat))throw Error('coat');
 let obj={...base};
 for(let [k,v] of Object.entries(base)){
  let x=raw[k];if(typeof x!==typeof v)continue;
  if(typeof v==='boolean')obj[k]=x;
  else if(typeof v==='string'){if(/^#[a-f0-9]{6}$/i.test(x))obj[k]=x}
  else if(Number.isFinite(x)){
   if(schema[k])obj[k]=clamp(['seed','amount'].includes(k)?Math.round(x):x,schema[k][1],schema[k][2]);
   else obj[k]=Math.round(clamp(x,0,{mood:5,coat:8,star:4,shape:5,tint:themes.length,glove:2,key:4294967295,layout:4294967295,spacing:35000}[k]));
  }
 }
 if(Number.isInteger(raw.wish)&&raw.wish>=0&&raw.wish<5)obj.wish=raw.wish;
 if(obj.mood===3)obj.smile=1.62;
 return obj;
}



// starwish-photo-light.js
/* Photo-only lighting presets. No photo/AI regeneration; the original NPC images
 * and saved individual genes remain read-only. All values affect display only. */
(function(root){
'use strict';
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const profiles=Object.freeze({
 // warm desk lamp at the upper left; paper runner reflects rose-brown.
 akuri:{name:'琥珀桌燈',dir:[-.66,-.68,.67],key:[1.10,1.02,.87],ambient:[.96,.85,.75],exposure:.96,contrast:.23,wrap:.14,rim:.11,shadow:[59,33,26],cast:[.30,.10],shadowStrength:.32,groundBounce:.09,blur:.27},
 // orange brick oven behind the baker, amber window fill.
 milu:{name:'烘焙坊暖光',dir:[-.55,-.76,.58],key:[1.11,1.01,.82],ambient:[1.00,.86,.72],exposure:.97,contrast:.22,wrap:.10,rim:.13,shadow:[62,31,22],cast:[.24,.16],shadowStrength:.34,groundBounce:.1,blur:.32},
 // large warm window on the right, soft diffuse bounce from cream upholstery.
 mori:{name:'午後窗光',dir:[.70,-.68,.65],key:[1.08,1.02,.91],ambient:[.94,.89,.80],exposure:.96,contrast:.22,wrap:.17,rim:.12,shadow:[65,40,28],cast:[-.27,.08],shadowStrength:.29,groundBounce:.09,blur:.26},
 // sunrise backlighting and warm green-gold grass reflection.
 lulu:{name:'日出逆光',dir:[.71,-.70,.45],key:[1.15,1.04,.80],ambient:[.90,.86,.72],exposure:.94,contrast:.27,wrap:.14,rim:.19,shadow:[59,51,25],cast:[-.34,.17],shadowStrength:.31,groundBounce:.14,blur:.39},
 // low amber lighthouse fill from left, cool purple twilight from opposite sky.
 'outing-meadow':{name:'花田暖光',dir:[-.45,-.68,.65],key:[1.14,1.04,.83],ambient:[.97,.87,.73],exposure:.94,contrast:.26,wrap:.15,rim:.12,shadow:[75,43,27],cast:[.31,.14],shadowStrength:.35,groundBounce:.13,blur:.34},
 'outing-day':{name:'草地漫射光',dir:[-.52,-.70,.63],key:[1.10,1.05,.88],ambient:[.96,.93,.82],exposure:.96,contrast:.25,wrap:.17,rim:.11,shadow:[56,46,32],cast:[.27,.11],shadowStrength:.34,groundBounce:.15,blur:.35},
 'outing-night':{name:'星夜冷暖光',dir:[-.66,-.52,.57],key:[.98,.99,1.09],ambient:[.75,.78,.92],exposure:.78,contrast:.30,wrap:.15,rim:.17,shadow:[32,28,47],cast:[.29,.12],shadowStrength:.40,groundBounce:.14,blur:.40},
 'outing-moon':{name:'月光與樹洞暖星',dir:[-.58,-.64,.55],key:[1.04,1.00,1.08],ambient:[.78,.81,.94],exposure:.84,contrast:.33,wrap:.13,rim:.16,shadow:[42,35,44],cast:[.30,.13],shadowStrength:.40,groundBounce:.13,blur:.39},
 noah:{name:'燈塔暖光 × 暮色',dir:[-.75,-.44,.55],key:[1.14,.99,.81],ambient:[.81,.85,.97],exposure:.87,contrast:.32,wrap:.11,rim:.17,shadow:[36,27,40],cast:[.30,.13],shadowStrength:.37,groundBounce:.11,blur:.34}
});
const neutral={name:'無場景光影',dir:[-.4,-.6,.7],key:[1.05,1.02,.97],ambient:[.95,.95,.95],exposure:1,contrast:.20,wrap:.15,rim:.07,shadow:[43,35,30],cast:[.13,.09],shadowStrength:.25,groundBounce:0,blur:.15};
function luminance(c){return c[0]*.2126+c[1]*.7152+c[2]*.0722}
function sampleSurface(g,x,y,w){
 // Only inspect the already-loaded background before compositing cats.
 // A robust local mean of the ground pixels captures its color reflection.
 const r=Math.max(5,Math.round(w*.13)),X=Math.round(x),Y=Math.round(y);
 const ww=g.canvas.width,hh=g.canvas.height;
 const l=clamp(X-r,0,ww-1),t=clamp(Y-r*.30,0,hh-1)|0,rgt=clamp(X+r,1,ww),bot=clamp(Y+r*.48,1,hh)|0;
 if(rgt<=l||bot<=t)return [170,145,110];
 const d=g.getImageData(l,t,rgt-l,bot-t).data,colors=[];
 for(let j=0;j<d.length;j+=24){if(d[j+3]<180)continue;let c=[d[j],d[j+1],d[j+2]];colors.push([luminance(c),...c])}
 if(!colors.length)return [170,145,110];
 colors.sort((a,b)=>a[0]-b[0]);const core=colors.slice(Math.floor(colors.length*.15),Math.max(1,Math.ceil(colors.length*.85)));
 return [1,2,3].map(i=>core.reduce((s,c)=>s+c[i],0)/core.length)
}

// A real texture sample from the photograph, used only as a high-pass
// luminance material map. No printed objects, motifs, or source colors are
// transferred; the original cat pigment and individual pattern stay intact.
const texturePoints={akuri:[690,552],milu:[203,349],mori:[705,477],lulu:[548,534],noah:[626,540]};
function sampleTexture(g,id,point=null){
 const [cx,cy]=point||texturePoints[id]||[640,540],N=48,x=clamp(Math.round(cx-N/2),0,g.canvas.width-N),y=clamp(Math.round(cy-N/2),0,g.canvas.height-N);
 const d=g.getImageData(x,y,N,N).data,lum=new Float32Array(N*N),map=new Float32Array(N*N);
 for(let i=0;i<lum.length;i++)lum[i]=d[i*4]*.2126+d[i*4+1]*.7152+d[i*4+2]*.0722;
 let sum=0;
 for(let yy=0;yy<N;yy++)for(let xx=0;xx<N;xx++){
  let q=0,count=0;
  for(let j=-3;j<=3;j++)for(let i=-3;i<=3;i++){q+=lum[clamp(yy+j,0,N-1)*N+clamp(xx+i,0,N-1)];count++}
  const h=lum[yy*N+xx]-q/count;map[yy*N+xx]=h;sum+=h*h;
 }
 const sigma=Math.max(2.3,Math.sqrt(sum/map.length));
 for(let i=0;i<map.length;i++)map[i]=clamp(map[i]/(sigma*2.8),-1,1);
 return {size:N,data:map}
}
function textureValue(tex,x,y){
 if(!tex?.data)return 0;
 const n=tex.size;
 const mirror=i=>{let t=((i%(n*2))+n*2)%(n*2);return t<n?t:2*n-1-t};
 const ix=Math.floor(x),iy=Math.floor(y),fx=x-ix,fy=y-iy,
  a=tex.data[mirror(iy)*n+mirror(ix)],b=tex.data[mirror(iy)*n+mirror(ix+1)],
  c=tex.data[mirror(iy+1)*n+mirror(ix)],d=tex.data[mirror(iy+1)*n+mirror(ix+1)];
 return (a+(b-a)*fx)*(1-fy)+(c+(d-c)*fx)*fy;
}
function forScene(id,surface,enabled=true){const p=enabled?(profiles[id]||neutral):neutral;return {...p,surface:Array.isArray(surface)?surface:[170,145,110]}}
function grade(raw,normal,lighting,material=1){
 const p=lighting||neutral;let [nx,ny,nz]=normal;
 const len=Math.hypot(...p.dir),d=p.dir.map(v=>v/len);
 const diff=clamp((nx*d[0]+ny*d[1]+nz*d[2]+p.wrap)/(1+p.wrap),0,1);
 const faceEdge=clamp((1-nz)*1.45,0,1),rim=faceEdge*Math.pow(clamp(nx*d[0]+ny*d[1]+.12,0,1),2)*p.rim;
 const diffuse=.94-p.contrast*.47+p.contrast*diff*1.17;
 const exposure=p.exposure*diffuse;
 const ground=Array.isArray(p.surface)?p.surface:[170,145,110],lum=luminance(ground)||1;
 const bounce=clamp(ny*.85+.10,0,1)*p.groundBounce;
 return raw.map((v,i)=>{
   const tint=p.ambient[i]+(p.key[i]-p.ambient[i])*(diff*.83+.10);
   const reflected=1+(clamp(ground[i]/lum,.63,1.36)-1)*bounce;
   // Keep dark felt dark; avoid washing out colored individual markings.
   const soft=v*tint*exposure*reflected + rim*(.28+.72*material)*90*(p.key[i]/1.1);
   const toe=material*.012*lum;
   return clamp(soft+toe,0,255);
 })
}
function radialShadow(g,x,y,rx,ry,rgb,strength){
 g.save();g.globalCompositeOperation='multiply';g.translate(x,y);g.scale(1,Math.max(.05,ry/rx));
 const gr=g.createRadialGradient(0,0,0,0,0,rx),c=rgb.join(',');
 gr.addColorStop(0,'rgba('+c+','+strength+')');
 gr.addColorStop(.32,'rgba('+c+','+(strength*.86)+')');
 gr.addColorStop(.66,'rgba('+c+','+(strength*.35)+')');
 gr.addColorStop(1,'rgba('+c+',0)');
 g.fillStyle=gr;g.beginPath();g.ellipse(0,0,rx,rx,0,0,Math.PI*2);g.fill();g.restore()
}
function shadow(g,x,y,w,h,air,p,feet){
 const strength=p.shadowStrength*(air>.08?.55:1);
 const castX=p.cast[0]*w,castY=p.cast[1]*h;
 // Wide cast shadow follows the room's key light. The dark core of the
 // close contact shadow then seats the plush toy into the photograph.
 radialShadow(g,x+castX*.62,y+castY*.55,w*(air>.08?.47:.52),w*.145,p.shadow,strength*.65);
 radialShadow(g,x+castX*.22,y+castY*.18,w*.34,w*.065,p.shadow,strength*1.02);
 if(air<.08){
  // Actual lowest paw/body contact points derived from the rendered silhouette.
  if(Array.isArray(feet)&&feet.length)for(const f of feet)
    radialShadow(g,x-w/2+f.x*w,y-f.y*h+1,w*f.w*.70,w*.035,p.shadow,strength*1.5);
  else radialShadow(g,x,y-1,w*.30,w*.032,p.shadow,strength*1.2);
 }
}
root.MewlumiPhotoLight={profiles,neutral,forScene,sampleSurface,sampleTexture,textureValue,grade,shadow};
})(typeof globalThis!=='undefined'?globalThis:this);


// starwish-photo-sprite.js
/* Photo-only, deterministic felt character renderer. Original game gene
 * palette, markings, individual ID and seed are read only; no random rerolls.
 * Canvas is transparent and self-contained. No WebGL or live render loop.
 */
(function(root){
'use strict';
const TAU=Math.PI*2, PI=Math.PI, sin=Math.sin, cos=Math.cos, clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const starCols=['#f48fb1','#4dd0e1','#b388ff','#ffd54f','#ff8a65'];
const wishCols=['#70ceff','#77e3a0','#ff9ac7','#c69bff','#ffd36c'];
const stream=k=>{let n=k>>>0;return ()=>{n=(n+0x6d2b79f5)>>>0;let v=n;v=Math.imul(v^v>>>15,v|1);v^=v+Math.imul(v^v>>>7,v|61);return ((v^v>>>14)>>>0)/4294967296}};
function hash(v){let h=2166136261;for(const c of String(v))h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0}
function rgb(h){if(!/^#[a-f0-9]{6}$/i.test(h||''))h='#fff4e3';return [1,3,5].map(i=>parseInt(h.slice(i,i+2),16))}
function tone(h,k=1,offset=0){return 'rgb('+rgb(h).map(x=>Math.round(clamp(x*k+offset,0,255))).join(',')+')'}
function oval(g,x,y,rx,ry,fill,stroke=null,w=1,rot=0){g.beginPath();g.ellipse(x,y,Math.abs(rx),Math.abs(ry),rot,0,TAU);if(fill){g.fillStyle=fill;g.fill()}if(stroke){g.lineWidth=w;g.strokeStyle=stroke;g.stroke()}}
function path(g,str,fill,stroke=null,w=1){let p=new Path2D(str);if(fill){g.fillStyle=fill;g.fill(p)}if(stroke){g.strokeStyle=stroke;g.lineWidth=w;g.stroke(p)}return p}
function rag(g,x,y,r,stops){let d=g.createRadialGradient(x,y,0,x,y,r);for(const [p,c] of stops)d.addColorStop(p,c);return d}
function plush(g,x,y,rx,ry,c,rotation=0){g.save();g.translate(x,y);g.rotate(rotation);g.scale(1,ry/rx);let gr=rag(g,-rx*.30,-rx*.50,rx*1.75,[[0,tone(c,1.04,20)],[.47,c],[.82,tone(c,.81)],[1,tone(c,.58)]]);oval(g,0,0,rx,rx,gr);g.restore()}
function star(g,x,y,r,col){g.beginPath();for(let i=0;i<10;i++){let a=PI*i/5,h=i%2?r*.51:r;let X=x+sin(a)*h,Y=y-cos(a)*h;i===0?g.moveTo(X,Y):g.lineTo(X,Y)}g.closePath();g.fillStyle=col;g.fill();g.strokeStyle='#fff6cf';g.lineWidth=2;g.stroke()}
function spotLayout(o){
 let buf=new Float32Array(22*4),r=stream(o.key),prev=[],layout=stream(o.layout),prior=[];
 function sample(i,r,prev,scale){
  let a,b,mark;
  for(let tries=0;tries<17;tries++){
   if(i<2){a=(i?1:-1)*(.27+r()*.70);b=.53+r()*.325}
   else if(i<5){a=(i===3?-1:1)*(.26+r()*.81);b=-.66+r()*.48}
   else {a=TAU*r();b=r()*1.8-.90}
   const h=Math.sqrt(1-b*b);mark=[1.012*sin(a)*h,1.012*b,1.012*cos(a)*h];
   if(prev.every(([v,r0])=>Math.hypot(v[0]-mark[0],v[1]-mark[1],v[2]-mark[2])>(r0+scale)*(tries<10?.90:.57)))break;
  }
  prev.push([mark,scale]);return mark;
 }
 for(let i=0;i<clamp(o.amount||0,0,22);i++){
  let unit=.67+.64*r(),dist=unit*(o.spacing||13600)/100000,mark=sample(i,r,prev,dist);
  if(o.layout)mark=sample(i,layout,prior,dist);
  let scale=(o.spotSize||.136)*unit*(o.shape===2?1.23:1);
  buf.set([...mark,scale*(r()<(o.split??.45)?-1:1)],4*i);
 }
 return buf
}
const poses=Object.freeze({
 greet:{label:'抬爪打招呼',sx:.99,sy:1.01,tilt:-.09,tail:-.12,expression:'happy',lookX:.09,paws:'wave',air:0},
 loaf:{label:'奶油麵包趴',sx:1.07,sy:.88,tilt:0,tail:.50,expression:'blink',lookX:-.08,paws:'loaf',air:0},
 curious:{label:'歪頭好奇',sx:1.00,sy:.98,tilt:.14,tail:-.18,expression:'curious',lookX:-.22,paws:'walk',air:0},
 jump:{label:'開心小跳',sx:.98,sy:1.02,tilt:-.15,tail:.10,expression:'laugh',lookX:0,paws:'jump',air:.16},
 sniff:{label:'探頭聞聞',sx:1.04,sy:.94,tilt:-.09,tail:.35,expression:'sniff',lookX:.23,paws:'reach',air:0},
 sleep:{label:'呼呼大睡',sx:1.06,sy:.87,tilt:.06,tail:.75,expression:'sleep',lookX:0,paws:'loaf',air:0},
 yawn:{label:'打哈欠',sx:.99,sy:1.01,tilt:.05,tail:.36,expression:'yawn',lookX:0,paws:'stretch',air:0},
 roll:{label:'翻肚子撒嬌',sx:1.03,sy:.89,tilt:-.40,tail:.42,expression:'laugh',lookX:0,paws:'roll',air:0},
 reach:{label:'伸爪追星',sx:.99,sy:1.03,tilt:-.13,tail:-.16,expression:'curious',lookX:.21,paws:'reach',air:.055},
 sideeye:{label:'厭世偷瞄',sx:1.05,sy:.90,tilt:.05,tail:.40,expression:'sideeye',lookX:-.30,paws:'walk',air:0}
});
function poseFor(receipt,cat,i){
 const opts={
 akuri:['greet','sniff','loaf','curious','reach'],
 milu:['sniff','greet','curious','loaf','yawn'],
 mori:['sleep','loaf','yawn','roll','curious'],
 lulu:['jump','reach','greet','curious','roll'],
 noah:['curious','loaf','sleep','sideeye','greet']
 }[receipt.missionId]||Object.keys(poses);
 let r=hash(String(receipt.seed)+'|'+receipt.missionId+'|'+cat.id);
 const n=cat.nature;
 let offset=(r+i*2)%opts.length;
 if(n===0||n===3)offset=(r+1)%opts.length;
 if(n===1||n===5)offset=(r+2)%opts.length;
 let pos=(offset+i)%opts.length;const used=new Set((receipt.cats||[]).slice(0,i).map((c,j)=>poseFor({...receipt,cats:(receipt.cats||[]).slice(0,j)},c,j)));while(used.has(opts[pos])&&used.size<opts.length)pos=(pos+1)%opts.length;return opts[pos]
}
function drawBody(g,o,pose,flip,lighting){
 const a=o.fleece||'#fff4e3',b=o.patchA||'#dc883e',d=o.patchB||'#3b292b',p=o.pad||'#f39d9a',coat=o.coat||0,
 s=(Number.isInteger(o.wish)?wishCols[o.wish]:starCols[o.star])||'#ffd54f';
 const base=coat===4||coat===8?d:coat===6?b:a;
 const tailMain=coat===0?a:coat===4||coat===5||coat===8?d:b;
 // Thick soft tail and five petal-like paws supporting the same gene-colored crystal.
 g.save();g.translate(43,29);g.rotate(pose.tail);g.translate(-43,-29);
 g.lineCap=g.lineJoin='round';
 path(g,'M44 34 Q133 23 103 -65 Q89 -93 57 -100',null,tone(tailMain,.72),24*(o.tailSize||1));
 path(g,'M44 32 Q131 18 101 -68 Q89 -91 57 -101',null,tailMain,20*(o.tailSize||1));
 path(g,'M44 26 Q127 14 96 -69 Q88 -91 57 -106',null,tone(tailMain,1.04,14),8);
 let sr=24*(o.starSize||1),sx=57,sy=-112;g.save();g.shadowColor=s;g.shadowBlur=15;star(g,sx,sy,sr,s);g.restore();
 star(g,sx-3,sy-3,7,'#fff8eb');
 for(let j=0;j<5;j++)plush(g,sx+sin((j+.50)*TAU/5)*sr*.69,sy-cos((j+.50)*TAU/5)*sr*.69,4.4,6.2,a,j*TAU/5+.6);
 g.restore();
 // Back feet peek out under body. Front paws are separated and articulated further below.
 if(pose.paws!=='loaf'&&pose.paws!=='roll'){
   plush(g,-67,73,19,17,base,-.18);plush(g,66,73,19,17,base,.20);
 }
 g.save();g.scale((o.round||1),1);
 const er=o.earSize||1;
 for(let z of [-1,1]){g.save();g.translate(z*57,-74);g.scale(z*er,er);g.rotate((pose.expression==='curious'&&z===-1?.13:0)+(o.earTilt||0));
  const c=z<0&&[1,4,5].includes(coat)?d:coat===0?a:b;
  const gr=g.createLinearGradient(-32,-25,30,34);gr.addColorStop(0,tone(c,1.06,10));gr.addColorStop(.70,c);gr.addColorStop(1,tone(c,.7));
  path(g,'M-22 10 Q-15 -35 14 -38 Q29 -37 30 -1 L26 39Z',gr);
  path(g,'M-8 3 Q4 -22 15 -23 Q22 -21 21 4 L17 23Z', '#dd9f9e');g.restore()}
 oval(g,0,0,100,96,base);g.clip();
 // Match the original nine coat patterns and the deterministic spot layout.
 if(coat===1||coat===7||coat===8){oval(g,64,-66,58,68,b);oval(g,-77,-67,55,61,coat===7?b:d);oval(g,-91,61,37,47,b)}
 if(coat===2||coat===3){oval(g,0,-31,133,86,b);for(let z of [-1,0,1])oval(g,33*z,-83,8,40,d,null,1,-z*.28)}
 if(coat===4||coat===5||coat===8)oval(g,0,48,64,94,coat===5?b:a);
 if(coat===5)oval(g,0,-12,60,52,d);if(coat===6)oval(g,0,52,59,63,a);
 if(o.shape){g.globalAlpha=o.spotAlpha??.96;let pts=spotLayout(o);for(let i=0;i<clamp(o.amount||0,0,22)*4;i+=4){
   if(pts[i+2]<0)continue;let h=Math.abs(pts[i+3]*94),X=pts[i]*98,Y=-pts[i+1]*96,col=pts[i+3]>0?o.spB:o.spA;
   if(!/^#[a-f0-9]{6}$/i.test(col||'')||Math.abs(X)<56&&Math.abs(Y+16)<30)continue;
   if(o.shape===4){g.save();g.translate(X,Y);g.scale(h/12,h/12);path(g,'M0 10C-23-5-7-16 0-6C7-16 23-5 0 10',col);g.restore()}
   else if(o.shape===5||o.shape===2){for(let j=0;j<5;j++)oval(g,X+sin(j*TAU/5)*h*.56,Y+cos(j*TAU/5)*h*.54,h*.63,h*.6,col)}
   else oval(g,X,Y,h,h,o.shape===3?null:col,col,o.shape===3?h*.35:1)
  }g.globalAlpha=1}
 // Physical felt-like volume, lit from top left with deep soft occlusion at the lower edge.
 const dl=lighting.dir||[-.45,-.65,.66],hiX=dl[0]*60,hiY=dl[1]*62;
 oval(g,0,0,103,99,rag(g,hiX,hiY,176,[[0,'#fff8eb55'],[.34,'#fff4db1c'],[.53,'#49301f03'],[.69,'#39252622'],[.86,'#2819235c'],[1,'#21131b79']]));
 const bodyShade=g.createLinearGradient(0,-100,0,100);bodyShade.addColorStop(0,'#fff9e814');bodyShade.addColorStop(.47,'#fff4e000');bodyShade.addColorStop(.80,'#4b372217');bodyShade.addColorStop(1,'#291e1735');oval(g,0,0,103,99,bodyShade);
 g.restore();
 let paws=pose.paws,feet=o.feet||1, ps=[
 {x:-47,y:73,rx:18,ry:24,r:.06},{x:47,y:73,rx:18,ry:24,r:-.05}
 ];
 if(paws==='loaf')ps=[{x:-31,y:74,rx:24,ry:18,r:.12},{x:31,y:75,rx:23,ry:18,r:-.12}];
 if(paws==='wave')ps=[{x:-66,y:13,rx:17,ry:24,r:-.49,beans:true},{x:40,y:73,rx:20,ry:24,r:.10}];
 if(paws==='reach')ps=[{x:-54,y:71,rx:22,ry:23,r:-.08},{x:76,y:25,rx:17,ry:23,r:.50,beans:true}];
 if(paws==='walk')ps=[{x:-53,y:77,rx:20,ry:28,r:-.28},{x:48,y:48,rx:18,ry:24,r:.27}];
 if(paws==='stretch')ps=[{x:-57,y:73,rx:20,ry:24,r:-.24,beans:true},{x:48,y:73,rx:19,ry:25,r:.24,beans:true}];
 if(paws==='jump')ps=[{x:-54,y:61,rx:21,ry:26,r:-.34,beans:true},{x:59,y:53,rx:20,ry:26,r:.38,beans:true}];
 if(paws==='roll')ps=[{x:-53,y:40,rx:21,ry:26,r:-.35,beans:true},{x:49,y:45,rx:21,ry:26,r:.35,beans:true}];
 for(let i=0;i<ps.length;i++){let q=ps[i],col=coat===5?d:o.glove>0?a:base;
  g.save();g.translate(q.x,q.y);g.rotate(q.r);g.shadowColor='#50332670';g.shadowBlur=5;g.shadowOffsetY=3;plush(g,0,0,q.rx*feet,q.ry*feet,col);g.shadowColor='transparent';if(q.beans){
   plush(g,0,2,8.9,7.1,p);for(let j=-1;j<=1;j++)plush(g,j*6.8,-8.8+Math.abs(j)*2.3,3.7,4.3,p)
  }g.restore()
 }
 // Facial expression changes are photo-only; preserve eye colors, size and spacing,
 // whisker proportions, nose etc. Expressions follow the scene and natural pose.
 g.save();g.translate(14*pose.lookX,-(o.level||.269)*84); 
 const ink=coat===5||[4,8].includes(coat)?'#f8dcc6':'#563541';
 let e=pose.expression;
 for(let z of [-1,1]){
  let u=z*(o.apart||.338)*100+pose.lookX*7,v=(o.eyeSize||.092)*104,c=z===1&&o.odd?o.right:o.left;c=c||'#21181b';
  if(e==='sleep'||e==='blink'||e==='sniff'){
   path(g,'M'+(u-v)+' 0 q'+v+' '+(e==='sleep'?8:6)+' '+(2*v)+' 0',null,ink,2.8)
  }else if(e==='happy'||e==='laugh'||e==='yawn'){
   path(g,'M'+(u-v)+' 0 q'+v+' '+(e==='yawn'?-7:-11)+' '+(2*v)+' 0',null,ink,3.0);
  }else{
   let ry=v*(e==='curious'?1.12:e==='sideeye'?.49:1.0);
   let clip=e==='sideeye'?.58:Math.min(.34,(o.lid||0)*.45);
   g.save();g.beginPath();g.rect(u-v-5,-ry+ry*clip,2*v+10,3*ry);g.clip();oval(g,u,0,v,ry,c);g.restore();
   if(e==='sideeye')path(g,'M'+(u-v-2)+' '+(-ry*.7)+' l'+(v*2+4)+' -1',null,ink,1.8)
  }
  oval(g,z*52,14,13,5.5,'rgba(238,129,126,'+(0.17+.4*(o.cheek??.7))+')');
  for(let j=0;j<2;j++){let l=clamp(o.whiskLength||.54,.1,.96)*102;
   path(g,'M'+(z*49)+' '+(10+j*8)+' q'+(z*26)+' '+(j*2-2)+' '+(z*l)+' '+(-5+14*j),null,ink,1.15*(o.thin||1))
  }
 }
 const smile=clamp(o.smile??1,-.66,1.3);
 if(e==='yawn'||e==='laugh'){
  let k=e==='yawn'?1.3:1;oval(g,0,23,7.5*k,9.2*k,'#563541');oval(g,0,27,4.5*k,3.2*k,'#e29b9d')
 }else if(e==='curious'||e==='sniff'){oval(g,0,20,3.7,3.8,ink)}
 else if(e==='sideeye')path(g,'M-8 20 Q0 17 8 20',null,ink,2.5)
 else path(g,'M-13 17 Q-7 '+(21+smile*4)+' 0 15 Q7 '+(21+smile*4)+' 13 17',null,ink,2.6);
 path(g,'M-6 9Q0 5 6 9Q6 12 0 16Q-6 13-6 9','#df747c');g.restore()
}
function render(cat,poseName,seed=0,{flip=false,lighting=null}={}){
 let basePose=poses[poseName]||poses.curious,pose=flip?{...basePose,tilt:-basePose.tilt,lookX:-basePose.lookX}:basePose,o=cat.o||{},W=480,H=480,canvas=document.createElement('canvas');canvas.width=W;canvas.height=H;let g=canvas.getContext('2d');
 const L=lighting||root.MewlumiPhotoLight.forScene('mori',[176,154,128],false);
 g.save();g.translate(226,245);g.scale(1.33,1.33);g.rotate(pose.tilt);g.scale(pose.sx,pose.sy);drawBody(g,o,pose,flip,L);g.restore();
 // Multiscale fibres, subtle occlusion and fuzzy silhouette. Photographic
 // texture is non-destructive and derived from the cat's own colors.
 let dat=g.getImageData(0,0,W,H),raw=new Uint8ClampedArray(dat.data),out=dat.data,r=hash(cat.id+'|'+o.key+'|'+seed),rand=stream(r);
 function noise(x,y){let h=(Math.imul(x+1,73856093)^Math.imul(y+1,19349663)^r)>>>0;h=Math.imul(h^(h>>>16),0x45d9f3b);return ((h^(h>>>16))>>>0)/4294967295-.5}
 // Inverse pose transform approximates the round plush body's natural surface
 // normals rather than treating a sprite as a uniformly tinted flat sticker.
 let bounds=[W,H,0,0],ct=cos(pose.tilt),st=sin(pose.tilt),
  Xscale=1.33*pose.sx*(o.round||1)*100,Yscale=1.33*pose.sy*96;
 const starLocalX=43+14*cos(pose.tail)+141*sin(pose.tail),
  starLocalY=29+14*sin(pose.tail)-141*cos(pose.tail),
  starX=226+1.33*(pose.sx*starLocalX*ct-pose.sy*starLocalY*st),
  starY=245+1.33*(pose.sx*starLocalX*st+pose.sy*starLocalY*ct),
  starR=1.33*27*(o.starSize||1),tex=root.MewlumiPhotoLight;

 function normalAt(x,y){
   const u=(x-226)*ct+(y-245)*st,v=-(x-226)*st+(y-245)*ct;
   const nx=u/Xscale,ny=v/Yscale,rr=nx*nx+ny*ny;
   const m=1/Math.max(1,Math.sqrt(rr)),z=Math.sqrt(Math.max(.06,1-rr));
   // rotate the normal into the actual photograph's camera plane (light is fixed in the room)
   return [m*(nx*ct-ny*st),m*(nx*st+ny*ct),z];
 }
 function smoothNoise(x,y,scale){
  const u=x/scale,v=y/scale,ix=Math.floor(u),iy=Math.floor(v),a=u-ix,b=v-iy;
  const t=a*a*(3-2*a),k=b*b*(3-2*b);
  return (noise(ix,iy)*(1-t)+noise(ix+1,iy)*t)*(1-k)+(noise(ix,iy+1)*(1-t)+noise(ix+1,iy+1)*t)*k
 }
 // Larger, coherent fibres read as felt at postcard resolution, not as a flat
 // speckle filter. Warm/cool light and the local tabletop/moss color are sampled
 // without touching the immutable gene snapshot.
 for(let y=4;y<H-4;y++)for(let x=4;x<W-4;x++){
  let i=(y*W+x)*4,a=raw[i+3],n=noise(x,y),n2=smoothNoise(x,y,3);
  if(a>15){
    let normal=normalAt(x,y),pix=[raw[i],raw[i+1],raw[i+2]],lum=(pix[0]+pix[1]+pix[2])/3;
    let material=lum<54?.35:1,grade=root.MewlumiPhotoLight.grade(pix,normal,L,material);
    // The crystal is its own light source, mostly preserving its brilliance.
    let starDist=Math.hypot(x-starX,y-starY)/starR;
    let emission=starDist<1.15?clamp((1.18-starDist)*.82,.06,.83):0;
    // Transfer high-frequency wool texture from the actual photographed set,
    // warped around each spherical body. Low-frequency hues remain gene colors.
    let texX=x*.35+normal[0]*5+((r>>>16)%31),texY=y*.35+normal[1]*4+((r>>>6)%29);
    let photographedTexture=tex.textureValue(L.texture,texX,texY)*22;
    let d=(n*10+n2*12+smoothNoise(x,y,7)*15+smoothNoise(x+88,y+40,17)*17+photographedTexture)*material*(1-emission*.83);
    for(let j=0;j<3;j++)out[i+j]=clamp(grade[j]*(1-emission)+pix[j]*emission+d,0,255);
    if(a<245)out[i+3]=clamp(a+n*24,0,255);
  }else if(n>.11){
    // tiny edge fibres inherit and grade the neighboring real fur pigment.
    for(const offset of [-4,4,-W*4,W*4,-8,8,-W*8,W*8,-12,12,-W*12,W*12]){
     const j=i+offset;if(raw[j+3]>217){
       const c=root.MewlumiPhotoLight.grade([raw[j],raw[j+1],raw[j+2]],normalAt(x,y),L);
       out[i]=c[0];out[i+1]=c[1];out[i+2]=c[2];out[i+3]=noise(x+23,y+3)>.08?86:37;break
     }
    }
  }
  if(out[i+3]>22){bounds[0]=Math.min(x,bounds[0]);bounds[1]=Math.min(y,bounds[1]);bounds[2]=Math.max(x,bounds[2]);bounds[3]=Math.max(y,bounds[3])}
 }
 g.putImageData(dat,0,0);
 // Fine curved needle-felt thread paths, with local lighting (never strokes
 // across the eyes/background). The curl follows the sphere near its edge.
 g.save();g.lineCap='round';
 for(let i=0;i<26000;i++){
  let x=(rand()*W)|0,y=(rand()*H)|0,j=(y*W+x)*4;
  if(x<7||y<7||x>W-8||y>H-8||raw[j+3]<239)continue;
  let lum=(raw[j]+raw[j+1]+raw[j+2])/3,op=.09+rand()*.18;
  if(lum<55)op*=.33;
  const [nx,ny,nz]=normalAt(x,y);
  let tangent=Math.atan2(ny,nx)+PI/2,ang=tangent+(rand()-.5)*(nz*PI*1.9+.6),len=3.1+rand()*8.4;
  const highlight=rand()<.56,shift=highlight?32+rand()*32:-(18+rand()*35);
  let c=[0,1,2].map(k=>clamp(out[j+k]+shift*(highlight?L.key[k]:1),0,255));
  g.lineWidth=.65+rand()*1.20;g.strokeStyle='rgba('+c.map(Math.round).join(',')+','+op+')';
  const dx=cos(ang)*len,dy=sin(ang)*len,b=(rand()-.5)*len*.9;
  // Samples stay inside the silhouette. Face lines retain their intended geometry.
  const ex=clamp(Math.round(x+dx),0,W-1),ey=clamp(Math.round(y+dy),0,H-1);
  if(raw[(ey*W+ex)*4+3]<212)continue;
  g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+dx*.5-sin(ang)*b,y+dy*.5+cos(ang)*b,x+dx,y+dy);g.stroke();
 }g.restore();
 // Short directionally lit wispy strands fringe the felt silhouette naturally.
 g.save();g.lineCap='round';
 const hair=stream(hash(String(r)+'fiber'));
 for(let y=5;y<H-5;y++)for(let x=5;x<W-5;x++){
   let j=(y*W+x)*4;if(raw[j+3]<220||hair()>.68)continue;
   let dx=0,dy=0;
   for(const [i,k] of [[1,0],[-1,0],[0,1],[0,-1]])if(raw[j+(i+k*W)*4+3]<110){dx+=i;dy+=k}
   if(!dx&&!dy)continue;
   let rr=.46+hair()*.70,len=1.45+hair()*5.0,alpha=.22+hair()*.40;
   const edgeKey=clamp((dx*L.dir[0]+dy*L.dir[1])*.20,0,.22);
   const color=[0,1,2].map(k=>Math.round(clamp(out[j+k]+edgeKey*62*L.key[k],0,255)));
   g.lineWidth=rr;g.strokeStyle='rgba('+color.join(',')+','+alpha+')';
   g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+dx*len*.7+hair()-.5,y+dy*len*.7+hair()-.5,x+dx*len,y+dy*len);g.stroke();
 }
 g.restore();
 let [x0,y0,x1,y1]=bounds,m=7,crop=document.createElement('canvas');x0=Math.max(0,x0-m);y0=Math.max(0,y0-m);x1=Math.min(W-1,x1+m);y1=Math.min(H-1,y1+m);
 crop.width=Math.max(1,x1-x0+1);crop.height=Math.max(1,y1-y0+1);crop.getContext('2d').drawImage(canvas,x0,y0,crop.width,crop.height,0,0,crop.width,crop.height);
 const contact=[];
 if(pose.air<.08){
  // Group contiguous solid pixels in the lowest portion of the mask.
  const bottomRaw=bounds[3],cutoff=bottomRaw-11,groups=[];let run=null;
  for(let x=x0;x<=x1;x++){let k=-1;for(let y=bottomRaw;y>=cutoff;y--)if(raw[(y*W+x)*4+3]>170){k=y;break}
   if(k>=0){if(!run)run={l:x,r:x,y:k};else{run.r=x;run.y=Math.max(run.y,k)}}else if(run){groups.push(run);run=null}}
  if(run)groups.push(run);
  for(const f of groups.filter(v=>v.r-v.l>3))contact.push({x:((f.l+f.r)/2-x0)/crop.width,y:(bottomRaw-f.y)/crop.height,w:Math.max(.07,(f.r-f.l+1)/crop.width)});
 }
 return {canvas:crop,pose:poseName,air:pose.air,label:pose.label,contact,groundOffset:(y1-bounds[3])/crop.height};
}
root.MewlumiPhotoSprite={render,poseFor,poses};
})(typeof globalThis!=='undefined'?globalThis:this);


// starwish-photo.js
/* Mewlumi: compact deterministic postcard renderer. No network, no AI calls.
   Host provides original portSprite and bodyScaleFor; photo snapshots are saved
   atomically with the mission delivery, never used to recreate living inventory. */
(function(root){
'use strict';
const scenes=Object.freeze({
  akuri:{name:'信差阿栗',title:'寄不出去的信',crop:[97,165,192,202],colors:['#9b6345','#e6b37f','#583b35'],caption:'牠陪我寫完了那封一直不敢寄出的信。',letter:'今天牠趴在桌上，看著我把信寫完。原來有些話，只是需要一點勇氣。謝謝你送牠來陪我。',stamp:'✉',place:'星願郵局'},
  milu:{name:'麵包師米露',title:'重新亮起的烤爐',crop:[523,126,201,208],colors:['#9b593c','#e9b077','#684133'],caption:'烤爐又暖起來了，還有一個小小的麵包監工。',letter:'今天烤了第一盤麵包。牠盯著烤爐不肯走，好像知道我終於肯重新開始了。',stamp:'♨',place:'暖暖麵包坊'},
  mori:{name:'木匠森爺爺',title:'窗邊的空椅子',crop:[104,692,207,177],colors:['#754f3b','#c99e7a','#493730'],caption:'窗邊的椅子不再空著了。',letter:'今天有小傢伙把木屑弄得到處都是。真奇怪，屋子亂了，心裡倒是沒有那麼空了。',stamp:'❋',place:'森爺爺的木屋'},
  lulu:{name:'小旅人露露',title:'山丘另一邊',crop:[512,632,203,224],colors:['#78805e','#c7bc92','#525b47'],caption:'我們一起看見了山丘另一邊的日出！',letter:'本來走到山腳就想回家，結果牠一直往前看。我們終於一起看見了那片金黃色的天空！',stamp:'✳',place:'日出山丘'},
  outing:{name:'自由小旅人',title:'自由出遊',colors:['#879e89','#edcf9d','#586957'],caption:'一封從秘密小徑寄來的旅途信。',letter:'在新的風景裡發現了一點點幸福。',stamp:'✦',place:'初願星'},
  noah:{name:'燈塔守護者諾亞',title:'為誰點亮的燈',crop:[92,1270,190,195],colors:['#736a58','#b19d7c','#353b52'],caption:'今晚燈塔又亮了，回家的人不再迷路。',letter:'牠們安靜地守在燈塔旁，陪我看著遠遠的船。我第一次覺得，點亮一盞燈也能是一件很幸福的事。',stamp:'✦',place:'晚星燈塔'}
});
function hash(v){let h=2166136261;for(const c of String(v))h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0}
function clone(x){return JSON.parse(JSON.stringify(x))}
function capture({deliveryId,missionId,cats,sentAt=Date.now(),blessing=''}) {
 if(!scenes[missionId]||typeof deliveryId!=='string'||!deliveryId||!Array.isArray(cats)||cats.length<1||cats.length>5||cats.some(c=>!c?.id||typeof c.name!=='string'||!Number.isInteger(c.o?.key))||new Set(cats.map(c=>c.id)).size!==cats.length) throw new Error('Invalid postcard delivery');
 const snapshot=cats.map(c=>clone({id:c.id,name:c.name,o:c.o,nature:c.nature,origin:c.origin??null,bond:c.bond??0}));
 return {v:1,artVersion:3,deliveryId,missionId,seed:hash(deliveryId+'|'+missionId+'|'+snapshot.map(c=>c.id).join('|')),sentAt:Number(sentAt),blessing:String(blessing).slice(0,64),cats:snapshot};
}
function upsert(cards,receipt){
 const list=Array.isArray(cards)?cards:[];
 return list.some(r=>r.deliveryId===receipt.deliveryId)?list:[...list,clone(receipt)];
}
function img(src){return new Promise((ok,fail)=>{const a=new Image();a.onload=()=>ok(a);a.onerror=()=>fail(new Error('Missing postcard scene'));a.src=src})}
function cover(g,im,x,y,w,h){const a=w/h,b=im.width/im.height;let sx=0,sy=0,sw=im.width,sh=im.height;if(b>a){sw=sh*a;sx=(im.width-sw)/2}else{sh=sw/a;sy=(im.height-sh)/2}g.drawImage(im,sx,sy,sw,sh,x,y,w,h)}
const assets=Object.freeze({akuri:'postal-akuri.webp',milu:'postal-milu.webp',mori:'postal-mori.webp',lulu:'postal-lulu.webp',noah:'postal-noah.webp'});
// These five photographs contain only their official NPC. The actual delivered
// individual cats are composited, never re-generated or baked into the location.
const stages={
 akuri:{x:.705,y:.857,span:.46,depth:.10},
 milu:{x:.694,y:.841,span:.47,depth:.09},
 mori:{x:.694,y:.845,span:.39,depth:.088},
 lulu:{x:.677,y:.819,span:.49,depth:.11},
 noah:{x:.690,y:.845,span:.49,depth:.10},
 outing:{x:.694,y:.845,span:.48,depth:.10}
};
function positions(id,n,override=null){
 const s=override||stages[id],x=s.x,y=s.y,d=s.span,z=s.depth;
 if(n===1)return [{x,y,width:s.width||187}];
 if(n===2)return [{x:x-d*.21,y:y-z*.12,width:153},{x:x+d*.21,y,width:153}];
 if(n===3)return [{x:x-d*.34,y:y-z*.2,width:137},{x:x,y:y-z*.30,width:132},{x:x+d*.34,y,width:137}];
 if(n===4)return [{x:x-d*.23,y:y-z*.88,width:117},{x:x+d*.23,y:y-z*.84,width:117},{x:x-d*.30,y,width:128},{x:x+d*.25,y:y+z*.10,width:126}];
 return [{x:x-d*.32,y:y-z,width:103},{x,y:y-z*1.06,width:101},{x:x+d*.32,y:y-z*.9,width:106},{x:x-d*.19,y,width:121},{x:x+d*.20,y:y+z*.06,width:121}];
}
function grain(g,W,H,seed){let n=seed||1;for(let i=0;i<16000;i++){n=(Math.imul(n,1664525)+1013904223)>>>0;let x=n%W;n=(Math.imul(n,1664525)+1013904223)>>>0;let y=n%H;g.fillStyle=i%2?'#fff6df06':'#4d2e2806';g.fillRect(x,y,1,1)}}
async function draw(canvas,receipt,{sceneArt,assetRoot='./assets/images/',spriteRenderer=root.MewlumiPhotoSprite,scaleFor=()=>1,lightingEnabled=true,lightingScene=receipt.missionId,stageOverride=null}={}){
 if(!receipt?.cats?.length||receipt.cats.length>5||!scenes[receipt.missionId]||!spriteRenderer||!root.MewlumiPhotoLight)throw new Error('Invalid postcard renderer input');
 const W=960,H=720;canvas.width=W;canvas.height=H;const g=canvas.getContext('2d');
 const image=sceneArt&&typeof sceneArt!=='string'?sceneArt:await img(sceneArt||assetRoot+assets[receipt.missionId]);cover(g,image,0,0,W,H);
 const pos=positions(receipt.missionId,receipt.cats.length,stageOverride),scene=stageOverride||stages[receipt.missionId],texture=lightingEnabled?root.MewlumiPhotoLight.sampleTexture(g,receipt.missionId,stageOverride?[(scene.x-.11)*W,(scene.y-.055)*H]:null):null;
 // Single capture: pose and expression depend on delivery seed, scene and individual
 // identity. The selected pose does not become a saved gameplay gene.
 let entries=[];
 for(const [i,c] of receipt.cats.entries()){
  if(i)await new Promise(resolve=>setTimeout(resolve,0));
  const cat=clone(c),p=pos[i],pose=spriteRenderer.poseFor(receipt,cat,i),seed=hash(receipt.seed+'|'+cat.id+'|'+pose);
  const flip=(seed&1)===1;
  const scale=Math.max(.83,Math.min(1.19,Number(scaleFor(cat.o))||1)),w=p.width*scale,
   jitterX=((seed>>>4)%9)-4,jitterY=((seed>>>8)%7)-3,x=p.x*W+jitterX,y=p.y*H+jitterY;
  // Local surface color is captured before ANY cats are composited.
  const surface=root.MewlumiPhotoLight.sampleSurface(g,x,y,w),
   lighting={...root.MewlumiPhotoLight.forScene(lightingScene,surface,lightingEnabled),texture};
  const f=spriteRenderer.render(cat,pose,seed,{flip,lighting}),ht=w*f.canvas.height/f.canvas.width;
  entries.push({cat,p,pose,seed,f,w,ht,x,y,lighting});
 }
 entries.sort((a,b)=>a.y-b.y);
 for(const e of entries){
  const {f,x,y,w,ht,lighting}=e;let air=f.air*ht;
  // A real surface-tinted cast shadow plus paw/loaf contact, not a generic
  // drop shadow. Back-row subjects soften by fractions of a pixel.
  root.MewlumiPhotoLight.shadow(g,x,y,w,ht,f.air,lighting,f.contact);
  g.save();g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';
  const depthBlur=lighting.blur+Math.max(0,scene.y*H-y)/H*2.2;
  if('filter' in g)g.filter='blur('+depthBlur.toFixed(2)+'px)';
  g.drawImage(f.canvas,x-w/2,y-ht-air+ht*(f.groundOffset||0)*.85,w,ht);
  g.restore();
 }
 // Sheet-wide photographic finishing, no decorative border over the story.
 let vignette=g.createRadialGradient(W*.51,H*.49,H*.34,W*.51,H*.49,H*.90);vignette.addColorStop(0,'#38251b00');vignette.addColorStop(1,'#38251b24');g.fillStyle=vignette;g.fillRect(0,0,W,H);
 grain(g,W,H,receipt.seed);
 return canvas;
}
root.MewlumiPostcard={scenes,assets,positions,capture,upsert,draw,hash};
})(typeof globalThis!=='undefined'?globalThis:this);


// music-scenes.js
// A single lazy scene music director. The independent music gain still owns the settings slider.
function trackForScene(scene){return scene==='home'?'bgm':scene==='pin'?'bgm-sunlight':'bgm-falling-stars'}
function createMusicDirector({context,load,output}){
 let wanted=trackForScene('pin'),active=null,fading=null,pending=null,epoch=0;
 const fade=.9;
 function stop(item,when){if(!item)return;try{item.source.stop(when)}catch(e){}}
 function ramp(param,t,to,duration){
  if(typeof param.cancelAndHoldAtTime==='function')param.cancelAndHoldAtTime(t);
  else{const v=param.value;param.cancelScheduledValues(t);param.setValueAtTime(v,t)}
  param.linearRampToValueAtTime(to,t+duration)
 }
 function refresh(){
  const ac=context(),bus=output();
  if(!ac||!bus||ac.state==='closed')return Promise.resolve(false);
  if(active?.key===wanted){if(pending){epoch++;pending=null}return Promise.resolve(true)}
  if(pending?.key===wanted)return pending.promise;
  const token=++epoch,key=wanted;
  const promise=Promise.resolve().then(()=>load(key)).then(buffer=>{
   if(token!==epoch||wanted!==key||!buffer||context()!==ac||ac.state==='closed')return false;
   const t=ac.currentTime,source=ac.createBufferSource(),gain=ac.createGain();
   source.buffer=buffer;source.loop=true;source.connect(gain);gain.connect(bus);
   gain.gain.setValueAtTime(0,t);gain.gain.linearRampToValueAtTime(1,t+fade);
   const item={key,source,gain};
   source.onended=()=>{try{source.disconnect();gain.disconnect()}catch(e){}if(fading===item)fading=null;if(active===item)active=null};
   // At most two music sources overlap, and only while the transition fades.
   if(fading)stop(fading,t);
   fading=active;
   if(fading){ramp(fading.gain.gain,t,0,fade);stop(fading,t+fade+.03)}
   active=item;source.start(t);return true
  }).catch(()=>false).finally(()=>{if(pending?.token===token)pending=null});
  pending={key,token,promise};return promise
 }
 return {select(scene){wanted=trackForScene(scene);return refresh()},refresh,
  current:()=>active?.key||null,wanted:()=>wanted}
}


// ui.js
const $=id=>document.getElementById(id),q=s=>document.querySelector(s);
const symbols={
star:'<path fill="#ffd264" d="M16 2 20 11 30 12 23 19 25 29 16 24 7 29 9 19 2 12 12 11Z"/><path d="m16 7-2.6 6-6 .8" stroke="#fff4ba"/>',
gem:'<path fill="#ab96ee" d="M2 12 9 5H23L30 12 16 29Z"/><path d="M3 12H29M9 6 12 12 16 28 20 12 23 6M12 12 16 5 20 12" stroke="#fff4eb"/>',
yarn:'<circle fill="#ff9b89" cx="15" cy="15" r="12"/><path d="M3 15Q9 8 16 4M4 20Q14 9 21 6M6 23Q16 12 24 9M19 13Q22 19 21 25M15 16Q18 21 17 26M11 19 13 26M20 26Q22 31 30 26" stroke="#a94f5b"/><path d="M6 12Q8 7 13 6" stroke="#fff0ce"/>',
fluff:'<path fill="#fff0d3" d="M10 26C2 27 0 17 6 14Q4 6 11 6C14 0 22 3 22 9Q30 8 28 17C34 24 25 30 20 26Q15 32 10 26Z"/><path d="M11 10q1-3 4-3m6 15q3 0 4-3" stroke="#dfab8e"/>',
cat:'<path d="M5 14 4 5Q5 2 12 8Q16 6 20 8Q27 2 28 5L27 14C38 34 -6 34 5 14Z" fill="#fff3dd"/><path fill="#ed9d51" stroke="none" d="M17 8 20 9 27 5 26 15Q18 14 17 8"/><path d="M10 16v2m12-2v2m-9 2q1 2 3 0 2 2 3 0"/>',
home:'<path d="M6 13V27H26V13" fill="#fff2cf"/><path d="m2 14 14-12 14 12-3 3-11-9-11 9Z" fill="#ff967c"/><path d="M12 27v-7a4 4 0 0 1 8 0v7" fill="#89cec1"/>',
box:'<path d="M4 13 15 18 28 13V25L16 30 4 25Z" fill="#e99b6b"/><path fill="#ffdda5" d="m2 9 14-5 14 5v6l-14 5-14-5Z"/><path d="M16 19V29M3 9 16 14 29 9M16 13Q1 4 10 2Q15 1 16 10Q17 1 22 2Q31 4 16 13" fill="#fa8877"/>',
port:'<circle cx="16" cy="15" r="11" fill="#93cfc7"/><path d="M6 12C-6 22 12 24 28 14Q33 10 25 10" fill="none" stroke="#fcc769" stroke-width="3"/><path d="M12 9 15 8M24 24V30M21 27H27"/>',
pin:'<path fill="#79c6c4" d="M4 28V14a12 12 0 0 1 24 0v14Z"/><circle cx="16" cy="11" r="5" fill="#ffe589"/><path d="m8 21 5 3m11-3-5 3" stroke="#fff1d3" stroke-width="4"/>',
book:'<path fill="#fff3d7" d="M2 6Q10 3 16 9 21 3 30 6V26Q21 23 16 29Q10 23 2 26ZM16 9V28"/><path d="M6 12 11 13M6 17 11 18m9-5 6-1" stroke="#ce965b"/>',
wind:'<path d="M3 12H19A5 5 0 1 0 14 7M6 17H26A4 4 0 1 0 23 10M3 22H16A4 4 0 1 1 12 26"/>',
gear:'<path d="m13 3 6 0 1 4 4 2 4-1 3 5-3 3 0 3 2 3-4 5-4-2-3 1-1 4-6 0-1-4-3-2-4 1-3-5 3-3 0-3-2-3 4-5 4 2 3-1Z"/><circle cx="16" cy="16" r="5"/>',
sound:'<path d="M4 12H10L17 6V26L10 20H4ZM21 11Q26 16 21 21M25 7Q34 16 25 25"/>',
mute:'<path d="M4 12H10L17 6V26L10 20H4ZM22 12 30 20M22 20 30 12"/>',
close:'<path d="M8 8 24 24M8 24 24 8"/>',
paw:'<g fill="#ffac98"><path d="M7 22q9-18 18 0c4 10-6 5-9 5s-13 5-9-5Z"/><ellipse cx="5" cy="13" rx="3" ry="4"/><ellipse cx="12" cy="7" rx="3" ry="4"/><ellipse cx="20" cy="7" rx="3" ry="4"/><ellipse cx="27" cy="13" rx="3" ry="4"/></g>',
heart:'<path fill="#fa8f8a" d="M16 28Q-4 14 6 6Q11 3 16 10Q21 3 26 6Q36 14 16 28Z"/>'
};
function icon(id){return '<svg aria-hidden="true" viewBox="0 0 32 32" class="icon" stroke="'+(['gear','close','sound','mute','wind'].includes(id)?'currentColor':'#69464b')+'" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none">'+symbols[id]+'</svg>'}
const art=(c,w,h)=>{let g=c.getContext('2d');g.setTransform(c.width/w,0,0,c.height/h,0,0);g.lineCap=g.lineJoin='round';return g};
function oval(g,x,y,a,b,f,stroke=null,w=1,rotation=0){
 g.beginPath();g.ellipse(x,y,Math.abs(a),Math.abs(b),rotation,0,TAU);paint(g,f,stroke,w)
}
function paint(g,f,s,w=1){if(f){g.fillStyle=f;g.fill()}if(s){g.strokeStyle=s;g.lineWidth=w;g.stroke()}}
function path(g,d,f,s,w=1){const p=new Path2D(d);if(f){g.fillStyle=f;g.fill(p)}if(s){g.lineWidth=w;g.strokeStyle=s;g.stroke(p)}return p}
function bar(g,x,y,X,Y,w,s){g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);paint(g,null,s,w)}
function gradient(g,y,h,a,b){let d=g.createLinearGradient(0,y,0,h);d.addColorStop(0,a);d.addColorStop(1,b);return d}
function radial(g,x,y,r,...cs){let d=g.createRadialGradient(x,y,0,x,y,r);cs.forEach((c,i)=>d.addColorStop(i/(cs.length-1),c));return d}
function shadow(g,s='#18123666',y=4,b=5){g.shadowColor=s;g.shadowBlur=b;g.shadowOffsetY=y}
function star(g,x,y,r,f='#ffdc69',n=5,out='#fff2b0',w=1.3,a=0){
 g.beginPath();for(let i=0;i<n*2;i++){let t=a+PI*i/n,h=i%2?r*(n===4?.25:.52):r;g.lineTo(x+sin(t)*h,y-cos(t)*h)}
 g.closePath();paint(g,f,out,w)
}
function yarn(g,x,y,r){
 g.save();g.translate(x,y);g.scale(r/15,r/15);shadow(g,'#ffcf858a',0,10);
 oval(g,0,0,15,15,radial(g,-4,-7,23,'#ffcab0','#f38676','#ab445b'),'#fff2bf',1.1);shadow(g,'transparent');
 g.clip();for(let k=-3;k<5;k++){g.save();g.translate(k*3.5,0);path(g,'M-22 12 Q-6 -14 18 -17',null,'#9d37497a',1.4);g.restore()}
 path(g,'M-15 2 Q-3 1 2 19L16 16Q7-4-13-9Z','#fa9983','#af4c60',1.2);
 path(g,'M-14 -5Q4-1 9 17M-15-2Q-1 2 5 16',null,'#ce5c62',1.3);path(g,'M-9-9Q-4-14 3-12',null,'#fff1d4',2);g.restore()
}
// Paper portrait for the harbor and GPU-free mode, with the same seeded surface markings.
function kitty(g,o,x,y,r,stretch=0,tilt=0,closed=false,god=false,lookX=0,lookY=0,tailAngle=0){
 g.save();g.translate(x,y);g.rotate(tilt);g.scale(r/100,r/100);
 let a=o.fleece,b=o.patchA,d=o.patchB,p=o.pad,s=(Number.isInteger(o.wish)?['#70ceff','#77e3a0','#ff9ac7','#c69bff','#ffd36c'][o.wish]:starCols[o.star]),coat=o.coat;
 if(god){a='#56509b';d='#212044';b='#8577cb';s='#f6cbff'}
 g.save();g.translate(0,-stretch*83);if(tailAngle){g.translate(45,36);g.rotate(tailAngle);g.translate(-45,-36)}path(g,'M45 36 Q137 20 97 -75 Q87 -99 57 -106',null,d,24);path(g,'M45 32 Q134 16 95 -74 Q85 -95 57 -107',null,b,19);
 let sx=59,sy=-115;shadow(g,s,0,10);star(g,sx,sy,29,s,5,'#fff5c9',3);shadow(g,'transparent');star(g,sx-4,sy-4,8,'#fff5e4',4,null);
 for(let j=0;j<5;j++)oval(g,sx+sin((j+.5)*TAU/5)*18,sy-cos((j+.5)*TAU/5)*18,5,7,a,'#91604e66',.9,j*TAU/5+.6);
 g.restore();
 let ht=96+stretch*45,wt=(o.round||1)*(100-stretch*13),cy=-stretch*39;
 g.save();g.translate(0,cy);g.scale(wt/100,ht/96);
 shadow(g,'#190f3938',6,6);
 for(let z of [-1,1]){g.save();g.scale(z,1);path(g,'M32-72 Q78-126 84-93 L91-30Z',z<0&&[1,4,5].includes(coat)?d:b,'#fff1db',2);path(g,'M53-73Q77-100 78-85L81-50Z','#ed9c9b');g.restore()}
 oval(g,0,0,100,96,coat===4||coat===8?d:coat===6?b:a,'#fff7e5',2.4);shadow(g,'transparent');g.clip();
 if(coat===1||coat===7||coat===8){oval(g,64,-66,58,68,b);oval(g,-77,-67,55,61,coat===7?b:d);oval(g,-91,61,37,47,b)}
 if(coat===2||coat===3){oval(g,0,-31,133,86,b);for(let z of [-1,0,1])oval(g,33*z,-83,8,40,d,null,1,-z*.28)}
 if(coat===4||coat===5||coat===8)oval(g,0,48,64,94,coat===5?b:a);
 if(coat===5)oval(g,0,-12,60,52,d);if(coat===6)oval(g,0,52,59,63,a);
 if(o.shape){g.globalAlpha=o.spotAlpha;let pts=spotsFor(o);for(let i=0;i<o.amount*4;i+=4){
  if(pts[i+2]<0)continue;let h=Math.abs(pts[i+3]*94),X=pts[i]*98,Y=-pts[i+1]*96,col=pts[i+3]>0?o.spB:o.spA;
  if(Math.abs(X)<56&&Math.abs(Y+16)<30)continue;
  if(o.shape===4){g.save();g.translate(X,Y);g.scale(h/12,h/12);path(g,'M0 10C-23-5-7-16 0-6C7-16 23-5 0 10',col);g.restore()}
  else if(o.shape===5||o.shape===2){for(let j=0;j<5;j++)oval(g,X+sin(j*TAU/5)*h*.56,Y+cos(j*TAU/5)*h*.54,h*.63,h*.6,col)}
  else oval(g,X,Y,h,h,o.shape===3?null:col,col,o.shape===3?h*.35:1)
 }g.globalAlpha=1}
 oval(g,0,0,101,98,radial(g,-15,-35,142,'#ffffff24','#fff4dc00','#44212e54'));
 if(god){for(let k=0;k<13;k++)star(g,sin(k*17)*80,cos(k*47)*81,4,'#fff8ce',4,null);star(g,0,-58,19)}
 g.restore();
 for(let z of [-1,1]){let X=z*(47+stretch*44),Y=74-stretch*52;
 if(stretch>.05)oval(g,z*39,90,18,19,a);
 oval(g,X,Y,19,23,gradient(g,Y-21,Y+22,a,b),'#745a562b',1.5,z*stretch*.65);
 if(stretch>.1){oval(g,X,Y+6,10,8,p);for(let j=-1;j<=1;j++)oval(g,X+j*8,Y-4,3.6,4,p)}}
 g.translate(lookX*13,-(o.level*84)-stretch*74+lookY*11);const ink=(coat===5||(coat===3&&parseInt(o.patchA.slice(1,3),16)<144))?'#ffddc3':'#563541';
 for(let z of [-1,1]){let u=z*o.apart*100+lookX*6,v=o.eyeSize*104;
 if(closed||o.mood===2){path(g,'M'+(u-10)+' 0 q10 '+(closed?12:-12)+' 20 0',null,ink,3.4)}
 else{g.save();g.beginPath();g.rect(u-18,-v+v*1.6*o.lid,36,v*2.08);g.clip();oval(g,u,0,v,v*1.09,god?'#ffe497':z===1&&o.odd?o.right:o.left);
 if(!god)oval(g,u-2.3,-2.7,1.6*o.dot,1.8*o.dot,'white');g.restore()}
 oval(g,z*52,15,13,6,'#ff8d8b77');
 for(let j=0;j<2;j++)path(g,'M'+(z*51)+' '+(10+j*9)+' q'+(z*26)+' '+(j*2)+' '+(z*o.whiskLength*102)+' '+(-4+13*j),null,ink,1.2)
 }
 path(g,'M-14 17 Q-8 25 0 15 Q8 25 14 17',null,ink,2.8);path(g,'M-6 9Q0 5 6 9Q6 12 0 16Q-6 13-6 9','#df747c');
 g.restore()
}
function fallbackPortrait(o){
 const fill=o.fleece||'#ffeccf',ear=o.patchA||'#e8a558',star=(Number.isInteger(o.wish)?['#70ceff','#77e3a0','#ff9ac7','#c69bff','#ffd36c'][o.wish]:starCols[o.star])||'#ffc657';
 const svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 110 115"><path d="M9 69L8 28 33 41Q57 34 77 41L102 28 101 69C110 120 0 120 9 69Z" fill="'+fill+'" stroke="#c08155" stroke-width="3"/><path d="M12 37L25 44 12 54ZM98 37 85 44 98 54Z" fill="'+ear+'"/><path d="M55 9L60 21 73 21 63 31 66 43 55 36 44 43 47 31 37 21 50 21Z" fill="'+star+'" stroke="#da9a60"/><g fill="#4c313e"><circle cx="35" cy="67" r="4"/><circle cx="75" cy="67" r="4"/></g><path d="M48 75Q51 81 55 74Q59 81 62 75" fill="none" stroke="#69495c" stroke-width="2.5"/></svg>';
 return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg)
}
function portrait(o,n=118){
 let url;
 try{
  const c=document.createElement('canvas');c.width=2*n;c.height=2*n;kitty(art(c,n,n),o,n*.47,n*.584,n*.403);url=c.toDataURL('image/png')
 }catch(e){}
 if(!url||url==='data:,')url=fallbackPortrait(o);
 return '<img alt="" width="'+n+'" height="'+n+'" src="'+url+'">'
}
function capture(el,e){
 try{el.setPointerCapture?.(e.pointerId)}catch(e){/* The window pointerup handler still releases flippers. */}
}

// CC0 cues are separate, on-demand MP3s, original music and vocalizations stay in a separate bus.
let ac,bank={},vol={music:.24,fx:.68,cat:.64,mute:false},gains={},lastFx={},purrNode;
function loadClip(k){
 if(!ac)return null;
 if(bank[k])return bank[k];
 // Request each recording independently. A missing clip cannot stop a shot.
 return bank[k]=Promise.resolve().then(async()=>{
  const res=await fetch('./assets/audio/'+encodeURIComponent(k)+'.mp3');
  if(!res.ok)return null;
  const bytes=await res.arrayBuffer();
  return new Promise(resolve=>ac.decodeAudioData(bytes,resolve,()=>resolve(null)))
 }).catch(()=>null).then(clip=>{if(!clip)delete bank[k];return clip})
}
const musicDirector=createMusicDirector({context:()=>ac,load:loadClip,output:()=>gains.music});
function setMusicScene(scene){return musicDirector.select(scene)}
function audioStart(){
 if(document.getElementById('qiOpening')?.dataset.stage==='cover')return;
 try{
  if(ac){if(ac.state==='suspended')ac.resume()?.catch(()=>{});musicDirector.refresh();return}
  const Audio=window.AudioContext||window.webkitAudioContext;
  if(!Audio)return;
  ac=new Audio();
  for(let k of ['music','fx','cat']){gains[k]=ac.createGain();gains[k].connect(ac.destination);gains[k].gain.value=0}
  setLevels();
  musicDirector.refresh()
 }catch(e){ac=null;console.warn('Audio unavailable',e)}
}
function setLevels(){
 if(ac)for(let k in gains){const film=document.getElementById('qiOpening')?.dataset.stage==='film';gains[k].gain.setTargetAtTime(vol.mute||film?0:vol[k],ac.currentTime,film?.015:k==='music'?.28:.03)}
 $('sound').innerHTML=icon(vol.mute?'mute':'sound')
}
async function playSound(k,v=1,speed=1,bus='fx',loop=false){
 if(!ac)return;
 let buf=await loadClip(k);if(!buf||ac.state==="closed")return;
 const src=ac.createBufferSource(),mix=ac.createGain();src.buffer=buf;src.playbackRate.value=speed;src.loop=loop;
 src.connect(mix);mix.connect(gains[bus]);mix.gain.value=v;
 if(loop&&bus==='cat'){if(!cozy||purrNode)return;purrNode=src}
 if(k==='kitten')src.start(0,[.07,2.15,4.35,6.5][nextKey()%4],1.6);
 else src.start()
}
function fx(k,v=.44,r=1){
 let now=performance.now();if(now-(lastFx[k]??-500)<54)return;lastFx[k]=now;playSound(k,v,r)
}
let catTime=-1e4,cozy=false;
function voice(k='meow7',o=base,force=false){
 let now=performance.now();if(!force&&now-catTime<1150)return;catTime=now;
 playSound(k,.71,.96+(o.key%13)*.01,'cat')
}
function purr(on){
 cozy=!!on;
 if(on&&!purrNode)playSound('purr',.67,1,'cat',true);
 if(!on&&purrNode){purrNode.stop();purrNode=null}
}
const soundLab={pet:o=>voice('kitten',o),ear:o=>voice('meow7',o),lift:o=>voice('meow3',o),paw:o=>voice('kitten',o),tail:o=>voice('meow7',o),drop:o=>voice('kitten',o),greet:o=>voice('meow7',o),roar:o=>voice('roar1',o,true),stretch:o=>voice('meow3',o),heart:(s,o)=>voice('kitten',o),syncCozy(){}};
for(let key of ['pointerdown','keydown'])window.addEventListener(key,audioStart,true);
document.addEventListener('visibilitychange',()=>{if(!ac)return;if(document.hidden)ac.suspend().catch(()=>{});else ac.resume().catch(()=>{})})



// scenery.js
// Hand-layered paper scenery. Large, static layers only redraw on resize or travel.
const stops=(g,y,h,colors)=>{
 const grad=g.createLinearGradient(0,y,0,h);
 colors.forEach((c,i)=>grad.addColorStop(i/(colors.length-1),c));return grad
};
function glow(g,x,y,r,c){oval(g,x,y,r,r,radial(g,x,y,r,c,c.slice(0,7)+'00'))}
function cloth(g,rng,grain){
 // A small tile avoids reading back large canvases, even when pixel access is restricted.
 g.save();
 try{
  const tile=document.createElement('canvas');tile.width=tile.height=128;
  const ctx=tile.getContext('2d'),m=ctx.createImageData(128,128),b=m.data;
  for(let i=0;i<b.length;i+=4){
   const bright=rng()>.5?255:0;b[i]=b[i+1]=b[i+2]=bright;b[i+3]=Math.floor(grain*rng())
  }
  ctx.putImageData(m,0,0);g.setTransform(1,0,0,1,0,0);
  g.globalCompositeOperation='source-atop';g.fillStyle=g.createPattern(tile,'repeat');
  g.fillRect(0,0,g.canvas.width,g.canvas.height)
 }catch(e){/* Paper texture is optional. */}finally{g.restore()}
}
function safeSky(){
 try{sky()}catch(e){$('sky').hidden=true}
}
function spark(g,x,y,r,a=1,c='#fff5bd'){
 g.save();g.translate(x,y);g.scale(r*.76,r);g.globalAlpha*=a;
 path(g,'M0 -1 Q.09 -.12 1 0 Q.1 .08 0 1 Q-.08 .09 -1 0 Q-.08 -.1 0 -1',c);g.restore()
}
function starscape(g,rnd,w,h,n){
 for(let i=0;i<n;i++){
  let x=rnd()*w,y=rnd()*h,v=rnd(),k=1+rnd()*1.6;
  if(v<.038){glow(g,x,y,k*9,'#ffd78b43');spark(g,x,y,k*3.65,.6+rnd()*.4)}
  else oval(g,x,y,k*.55,k*.55,v<.3?'#fff5ceba':v<.75?'#faf4ff6a':'#fffcd738')
 }
}
function meteor(g,x,y,s){
 let a=g.createLinearGradient(x,y,x+s,y-s*.41);
 a.addColorStop(0,'#ffe9bdee');a.addColorStop(1,'#e9e0ff00');
 path(g,'M'+x+' '+y+'l'+s+' '+(-s*.41)+'L'+(x+3)+' '+(y+1.8)+'Z',a);
 glow(g,x,y,22,'#ffd79480');spark(g,x,y,6)
}
function planetArt(g,x,y,r,c1='#ffc298',c2='#ec849e',c3='#864991',tilt=-.33){
 g.save();g.translate(x,y);g.rotate(tilt);
 glow(g,0,0,r*1.99,c2+'59');oval(g,0,0,r*1.62,r*.41,null,'#f7cb93',r*.105);
 oval(g,0,0,r,r,radial(g,-.33*r,-.56*r,1.64*r,c1,c2,c3),c1,r*.033);
 g.save();g.clip();
 for(let i=0;i<5;i++)oval(g,.16*r,(i*.46-1.65)*r,r*1.7,r*.8,null,i%2?'#fff2b740':'#fff6db1f',r*(i%2?.17:.07));
 g.restore();
 g.beginPath();g.ellipse(0,0,r*1.62,r*.41,0,0,PI);paint(g,null,'#ffc384',r*.109);paint(g,null,'#ffefbd',r*.065);
 spark(g,-.68*r,-.76*r,r*.29);g.restore()
}
function pine(g,x,y,h,col,shade='#1c1c4b55',snow=false){
 g.save();g.translate(x,y);g.scale(h/50,h/50);
 bar(g,0,-10,0,1,3.8,'#543958');
 for(let j=0;j<3;j++){
  g.save();g.translate(0,-j*12);g.scale(1-j*.18,1);
  path(g,'M-15-5L0-27 15-5Q0-1 -15-5Z',col,'#23183744',.8);
  path(g,'M0-27 15-5Q8-4 0-3Z',shade);
  if(snow)path(g,'M-9 -14 L0 -28 10 -14 4 -16 0 -13 -4 -16Z','#e4f4ff');
  g.restore()
 }
 g.restore()
}
function cottage(g,x,y,r,roof,blue=false){
 g.save();g.translate(x,y);g.scale(r/40,r/40);
 shadow(g,'#180d446b',5,7);
 path(g,'M-30 23V-4L-6-31H17L33-4V23Z',blue?'#898ed2':'#ba695e','#503755',1.5);shadow(g,'transparent');
 path(g,'M-30 23V-4L-7-29 15-5V23Z',gradient(g,-19,22,'#fff0b6',blue?'#cbc3df':'#ffbb74'),'#553952',1.5);
 path(g,'M14-22V-38H23V-18Z','#dd8463','#ffcb94',1.5);
 path(g,'M-9 -33H17L39 -4H13Z',roof,'#583759',1.6);
 for(let i=0;i<3;i++)bar(g,-2+i*5,-25+i*7,22+i*5,-25+i*7,1.4,'#5a335b77');
 path(g,'M-36-7L-8-36Q-6-39-4-35L20-7 14-2 -7-25 -31-2Z',roof,'#633449',1.6);
 path(g,'M-36 -7 L-7 -37 H16 L37 -9',null,'#ffe9ba',2);
 path(g,'M-13 23V11A6 6 0 0 1-1 11V23Z','#764257','#fff6bb',1.7);
 for(let a of [-21,7,23]){
  glow(g,a,9,14,'#ffad47aa');oval(g,a,9,4.3,5.9,'#fff19c','#fff5cf',1.7);
  bar(g,a,4,a,14,1.4,'#df823a');bar(g,a-4,9,a+4,9,1.4,'#df823a')
 }
 glow(g,-7,-8,16,'#ffb253ca');oval(g,-7,-8,5.6,5.6,'#fff1a7','#fffbe7',1.6);bar(g,-7,-13,-7,-3,1,'#ee9e65');bar(g,-12,-8,-2,-8,1,'#ee9e65');g.restore()
}
function hills(g,w,h,base,amp,a,b,offset){
 g.beginPath();g.moveTo(-1,h+20);
 for(let i=0;i<=w+5;i+=4)g.lineTo(i,base+amp*(.76*sin(i*.009+offset)+.44*cos(i*.015+offset*.7)));
 g.lineTo(w+4,h+10);g.closePath();paint(g,gradient(g,base-amp,base+amp*2,a,b),'#ffe4d226',1.8)
}
function clouds(g,w,h,y,seed,size,a,b,outline='#ffebda66'){
 let rnd=stream(seed);g.save();g.beginPath();g.moveTo(-200,h+400);
 let x=-140,cy=0;
 while(x<w+190){
  let r=(.54+rnd()*.75)*size;
  let ny=y+size*(.64*sin(x/w*3*PI+.55+seed)+.18*rnd());
  if(x===-140)cy=ny;
  g.lineTo(x,cy);g.bezierCurveTo(x+.04*r,cy-r*.93,x+1.47*r,ny-r*1.12,x+1.66*r,ny);
  x+=1.66*r;cy=ny;
 }
 g.lineTo(x,h+400);g.closePath();shadow(g,'#29204557',5,16);paint(g,gradient(g,y-size*1.4,y+size*.7,a,b),outline,2);
 g.restore()
}
function sky(){
 let c=$('sky'),w=Math.floor(innerWidth),h=Math.floor(innerHeight),d=Math.min(1.45,window.devicePixelRatio||1,2050/w,2200/h);
 if(!w||!h)return;c.width=w*d;c.height=h*d;
 let g=art(c,w,h),rnd=stream(13769),s=clamp(Math.min(w/1420,h/910),.61,1.6);
 g.fillStyle=stops(g,0,h,['#121537','#26245a','#443c84','#9160a0','#feafa0']);g.fillRect(0,0,w,h);
 g.save();g.scale(w/1440,h/910);
 glow(g,295,440,552,'#7955c87a');glow(g,1140,500,560,'#514aab70');
 for(let i=0;i<4;i++){
  let x=60+i*475;
  glow(g,x,741+sin(i)*81,295,'#fab5ae49')
 }
 g.save();g.translate(693,468);g.rotate(-.32);
 for(let i of [0,1,2]){g.setLineDash(i===1?[3,11]:[]);oval(g,0,0,904+i*61,283+i*51,null,i===1?'#fbe5c044':'#fbe5c01b',1.1)}
 g.restore();g.restore();
 starscape(g,rnd,w,h*.87,Math.floor(w*h/1430));
 for(let [x,y,l] of [[.058,.325,149],[.28,.105,95],[.728,.194,166],[.86,.61,95],[.1,.64,86]])meteor(g,w*x,h*y,s*l);
 if(w>900&&h>650){
  planetArt(g,w*.83,h*.134,24*s,'#ffdcac','#ee928c','#a95085');
  planetArt(g,w*.029,h*.51,Math.min(19*s,w*.017),'#cae8f9','#888ed6','#584ea4',.28);
  for(let i=0;i<4;i++){
   let x=w*[.045,.083,.917,.955][i],y=h*[.198,.144,.334,.395][i];
   if(i>1)continue;let from=0;bar(g,x,from,x,y,.8,'#f6cd895e');oval(g,x,y-21,2,2,'#ffd49b');
   star(g,x,y,i%2?8:12,'#ffda8b',4,'#fff4c8',.9)
  }
 }
 g.save();
 if(w/h<1.12){
  const scale=w/1440;g.translate(0,h-scale*910);g.scale(scale,scale)
 }else g.scale(w/1440,h/910);
 clouds(g,1440,910,748,7,85,'#f6b3ac','#ab7ab6');
 clouds(g,1440,910,777,5,74,'#a085c8','#7968b2');
 hills(g,1440,930,809,69,'#575099','#383473',2);
 for(let i=0;i<63;i++){
  let x=rnd()*1440,y=859+sin(x*.011-2)*36;
  pine(g,x,y,47+rnd()*57,'#423d7e')
 }
 hills(g,1440,940,854,62,'#38356b','#2d265f',4);
 for(let side of [0,1]){
  g.save();if(side){g.translate(1440,0);g.scale(-1,1)}
  for(let i=0;i<9;i++)pine(g,15+i*37,826+i*9,62+rnd()*150,'#282659');
  for(let [x,y,r] of [[70,766,48],[134,792,34],[202,810,54],[276,836,23]]){
   glow(g,x,y,98,'#ffb86b4e');cottage(g,x,y,r,r===48?'#bd5666':'#7972b0',r!==48)
  }
  for(let i=0;i<13;i++)pine(g,18+i*24,871+i*4,40+rnd()*106,'#322b63');
  g.restore()
 }
 clouds(g,1440,915,904,9,78,'#67529b','#292454','#a89bd66b');
 for(let i=0;i<120;i++)spark(g,rnd()*1440,729+rnd()*182,1+rnd()*4,.64);
 g.restore();cloth(g,rnd,12)
}
let resizeTimer;
window.addEventListener('resize',()=>{clearTimeout(resizeTimer);resizeTimer=setTimeout(safeSky,120)});


// shuttle.js
// A visit uses one deterministic placement for both illustration and collision.
let sites=village.landmarks, stakeIndex=0;
function villageSites(seed){
 const random=stream(seed),slots=village.landmarks.slice(0,4);
 for(let i=slots.length-1;i>0;i--){
  const j=Math.floor(random()*(i+1));[slots[i],slots[j]]=[slots[j],slots[i]]
 }
 const placed=[];
 for(const [i,p] of village.landmarks.entries()){
  const slot=slots[i]||p, obstacles=[...village.blooms,...placed.map(a=>[a.x,a.y,a.r])];
  // Reserve a ball-width corridor plus clearance between all adjacent targets.
  let x=slot.x,y=slot.y;
  for(let k=0;k<20;k++){
   const u=slot.x+Math.round((random()-.5)*24),v=slot.y+Math.round((random()-.5)*22);
   if(u-p.r<62||u+p.r>378||obstacles.some(([a,b,r])=>Math.hypot(u-a,v-b)<p.r+r+30))continue;
   x=u;y=v;break
  }
  placed.push({...p,x,y})
 }
 return placed
}
function enterVillage(renew){
 const bag=st.shuttle;
 if(!bag.seed||renew){
  bag.seed=nextKey()||1;
  // Move at least one house across the hill on the next visit.
  for(let n=0;renew&&n<24;n++){
   const h=villageSites(bag.seed)[0];
   if(Math.hypot(h.x-sites[0].x,h.y-sites[0].y)>90)break;
   bag.seed=bag.seed%4294967295+1
  }
  if(!foreign&&!fault)persist()
 }
 sites=villageSites(bag.seed);stakeIndex=0;layout(firstPlanet)
}
function chooseLamp(roll){
 for(const [factor,weight] of village.lamps){if(roll<weight)return factor;roll-=weight}
 return 2
}
function beginRound(b,bag,stake){
 if(b.shuttle.id||b.shuttle.settled||!village.stakes.includes(stake)||stake>threadTotal(bag.loose))return false;
 const paid=zeroThreads();
 // Spend from the fullest spool, never unweave finished yarn.
 for(let i=0;i<stake;i++){
  const j=bag.loose.indexOf(Math.max(...bag.loose));paid[j]++;bag.loose[j]--
 }
 const id=Math.max(bag.last?.id||0,bag.rounds)+1;
 bag.last={id,stake,factor:0};Object.assign(b.shuttle,{id,stake,paid});return true
}
// Only a first contact with the bridge can settle the five lamps. Award before animating.
function lightBridge(f,bag,roll){
 if(f.factor||f.settled||bag&&(bag.last?.id!==f.id||bag.last.factor))return;
 f.factor=chooseLamp(roll);
 f.extra=f.stake?f.stake*f.factor:Math.min(village.limit-f.earned-1,f.factor-1);
 if(bag){
  bag.last.factor=f.factor;
  if(f.stake)f.paid.forEach((n,i)=>{f.woven+=bankThread(bag,i,n*f.factor)});
  else f.woven+=bankThread(bag,0,f.extra)
 }
 const target=village.lamps.findIndex(a=>a[0]===f.factor);
 f.draw={time:0,index:0,steps:15+target}
}
function spinLamps(b,h){
 const f=b.shuttle,d=f.draw;
 d.time+=h;
 const i=Math.min(d.steps,Math.floor(d.steps*(1-Math.pow(1-sat(d.time/1.8),1.65))));
 if(i!==d.index){
  d.index=i;
  if(orb===b){
   fx(i===d.steps?'handleCoins':'pluck_001',i===d.steps?.5:.2,1+(i%5)*.11);
   if(i===d.steps)boom(CX,90,'#ffcb57',18+f.factor*2)
  }
 }
 if(d.time>=2.42){f.draw=null;if(orb===b)updateScore(b)}
}
// Only the first-wish table uses these counters. All amounts are integer thread points.
const zeroThreads=()=>[0,0,0,0,0];
const threadTotal=mix=>mix.reduce((n,x)=>n+x,0);
const emptyBasket=()=>({loose:zeroThreads(),yarn:[],rounds:0,best:0});
function readBasket(value){
 if(value==null)return emptyBasket();
 const valid=v=>Array.isArray(v)&&v.length===5&&v.every(n=>Number.isSafeInteger(n)&&n>=0&&n<=village.cost);
 if(!valid(value.loose)||threadTotal(value.loose)>=village.cost||!Array.isArray(value.yarn)||
    value.yarn.some(m=>!valid(m)||threadTotal(m)!==village.cost))throw Error('fiber count');
 const bag={loose:value.loose.slice(),yarn:value.yarn.map(m=>m.slice()),rounds:bounded(value.rounds,1e9),best:bounded(value.best,1e9)};
 if(value.seed)bag.seed=bounded(value.seed,4294967295);
 if(value.birthSeed)bag.birthSeed=bounded(value.birthSeed,4294967295);
 if(value.birthCat){
  if(!bag.birthSeed||!bag.yarn.length)throw Error('locked recipe');
  bag.birthCat=parseCat(value.birthCat);
  if(bag.birthCat.o.wish!==weightedWish(bag.yarn[0],stream(bag.birthSeed)()))throw Error('locked wish');
 }
 if(value.last){
  const {id,stake,factor}=value.last;
  if(!Number.isSafeInteger(id)||id<1||id>1e12||!village.stakes.includes(stake)||factor!==0&&!village.lamps.some(a=>a[0]===factor))throw Error('invalid receipt');
  bag.last={id,stake,factor}
 }
 return bag
}
function newFlight(){
 return {stake:0,factor:0,extra:0,draw:null,found:zeroThreads(),marks:zeroThreads(),diversity:0,hits:0,flips:0,confirmed:0,earned:0,woven:0,settled:false,lastShade:-1,sparks:[]}
}
// Keep exact recipes. Never round five colors separately or drop the excess from a hit.
function bankThread(basket,color,n){
 let made=0;
 while(n>0){
  const take=Math.min(n,village.cost-threadTotal(basket.loose));
  basket.loose[color]+=take;n-=take;
  if(threadTotal(basket.loose)===village.cost){
   basket.yarn.push(basket.loose);basket.loose=zeroThreads();made++
  }
 }
 return made
}
function threadYield(b){
 const f=b.shuttle;
 // Diminishing score and contact rewards keep an idle ball below the active target.
 const contacts=f.diversity+Math.min(3,Math.floor(f.hits/8));
 const combo=Math.min(3,Math.floor(Math.sqrt(b.peak)/2));
 const score=Math.min(8,Math.floor(10*b.score/(b.score+11700)));
 const saves=Math.min(14,Math.floor(1.2*f.confirmed)+b.returns);
 return Math.min(village.limit-(f.stake?0:f.extra),contacts+combo+score+saves)
}
function scoreThread(b,k,g,x,y,points){
 const f=b.shuttle;
 if(f.settled)return;
 const main=g>=0,color=main?g:village.blooms[k-village.landmarks.length][3];
 if(main&&!f.marks[color])f.diversity++; // Each newly struck shade contributes at least one point.
 f.hits++;f.confirmed=f.flips; // A return only pays on another contact.
 if(main){
  f.marks[color]++;
  if(b.charged>b.age){b.returns++;b.charged=0;points+=600}
 }
 b.score+=points;
 if(main&&sites[k].art==='bridge'&&!f.factor){
  lightBridge(f,orb===b?st.shuttle:null,Math.random()*100)
 }
 const n=main?Math.max(0,threadYield(b)-f.earned):0;
 if(n>0){f.lastShade=color;f.found[color]+=n;f.earned+=n}
 if(orb!==b)return;
 if(n>0)f.woven+=bankThread(st.shuttle,color,n);
 if(n>0||f.draw)persist();
 if(typeof threadBurst==='function')threadBurst(b,k,x,y,color,n,points);
 updateScore(b)
}
function launchShuttle(force){
 puffs=[];notes=[];lastRound=null;power=0;locked=false;
 const b=spawn(firstPlanet,clamp(force,.08,1)),bag=st.shuttle;
 const before={loose:bag.loose.slice(),last:bag.last};
 if(!beginRound(b,bag,village.stakes[stakeIndex]))return toast('纖維不足，請調低投入量。');
 if(!persist()&&(foreign||b.shuttle.stake)){
  Object.assign(bag,before);stakeIndex=0;meter();
  return toast(foreign?'請重新整理進度':'無法存檔，本局未扣纖維，可改用免費發射。')
 }
 stakeIndex=0;orb=b;
 meter();fx('maximize_005',.55)
}
function closeFlight(b,basket){
 const f=b.shuttle;if(f.settled)return false;
 f.settled=true;basket.rounds++;
 f.record=b.score>basket.best;basket.best=Math.max(basket.best,b.score);
 return true
}
function landShuttle(b){
 if(!closeFlight(b,st.shuttle))return;
 lastRound=b;save();renderBoard(0);
 fx(b.shuttle.woven?'handleCoins':'confirmation_002',.52);
 showHarvest(b)
}


// physics.js
// Coordinates are in table units. All motion, impacts and scoring use the same fixed tick.

const traits=['毛色','花紋','星色','瞳色','個性'],inks=['#ff827c','#67dbbc','#ffd057','#94dfff','#d9a2ff'];
const STEP=1/240,BR=13,CX=220,rails=[[29,505,106,608],[411,505,334,608]];
let tapTime=[0,0],pegs=[],pad=[0,0],held=[false,false],orb=null,power=0,locked=false,puffs=[],notes=[],bgCanvas,gameTime=0;
function layout(p){
 if(p===firstPlanet){
  pegs=sites.map(a=>[a.x,a.y,a.r,a.fiber]).concat(village.blooms.map(([x,y,r])=>[x,y,r,-1]));
  return
 }
 const [i,j,m]=[[0,0,0],[12,13,-5],[-12,-9,8],[10,-14,1],[-9,16,-4],[19,-3,10]][p];
 pegs=[[115+i,185+j,31,0],[325-i,185+j,31,0],[CX,285+m,42,2],[102-i/2,388-j,32,1],[338+i/2,388-j,32,4],[CX,470+m,26,3]];
 for(let [x,y,r=7] of [[220,135,9],[58,265],[382,265],[124,275],[316,275],[169,365],[271,365],[60,463],[380,463],[132,473],[308,473],[167,526],[273,526],[220,564,8]])pegs.push([x,y,r,-1]);
}
function flipper(i,lift=pad[i]){
 let s=i?-1:1,x=CX-114*s,a=.407-lift*.96;
 return [x,608,x+s*91*cos(a),608+91*sin(a)]
}
// The first page reserves space for the spring and the paper tab below it.
function launchSeat(world,load){return (world===firstPlanet?546:583)+load*50}
function spawn(world,power){
 return {shuttle:world===firstPlanet?newFlight():null,x:446,y:launchSeat(world,power),vx:0,vy:0,slow:0,fly:0,age:0,world,power,genes:[0,0,0,0,0],wait:[],wind:2,nudge:0,portal:0,trail:[],score:0,combo:0,peak:0,charged:0,returns:0,last:-5,flip:[0,0],rot:0,rescue:true,reverse:false,sample:[0,0],unstick:0}
}
function boom(x,y,color,n=10){
 for(let i=0;i<n;i++){let a=Math.random()*TAU,v=Math.random()*131+28;puffs.push({x,y,u:sin(a)*v,v:cos(a)*v-48,c:color,t:.38+Math.random()*.28})}
 if(puffs.length>150)puffs.splice(0,puffs.length-150)
}
function popupScore(x,y,label,color='#fff1a0'){notes.push({x,y,label,color,t:.84});if(notes.length>8)notes.shift()}
const kinds=b=>b.genes.filter(Boolean).length;
function hit(b,k,g,x,y){
 if((b.wait[k]||0)>b.age)return;
 b.wait[k]=b.age+(g<0?.19:.24);
 b.combo=b.age-b.last<(b.shuttle?1.1:1.48)?Math.min(99,b.combo+1):1;b.last=b.age;
 b.peak=Math.max(b.combo,b.peak);
 const mult=Math.min(5,1+Math.floor(b.combo/(b.shuttle?4:3)));
 if(b.shuttle)return scoreThread(b,k,g,x,y,mult*(g<0?25:100));
 let points=mult*(g<0?25:g===2?200:100);
 if(g>=0){
  if(b.charged>b.age){
   b.returns++;b.charged=0;points+=600;
   popupScore(CX,554,b.returns<=3?'星願回擊　星塵毛 +1':'星願回擊 +600','#a5fff1');
   fx('confirmation_002',.25,1.45);boom(x,y,'#b8ffee',20)
  }
  const prev=kinds(b),inc=i=>b.genes[i]=Math.min(99,b.genes[i]+1);
  inc(g);if(b.world===5)inc((g+1)%5);
  const count=kinds(b);
  if(prev<3&&count>=3)popupScore(CX,420,'毛球 +1','#fff1bc');
  if(prev<5&&count===5){points+=1500;popupScore(CX,221,'五星連線 +1,500','#fff6c1');boom(CX,230,'#fff2c0',30)}
  boom(x,y,inks[g],14);fx(['drop_002','bong_001','glass_001','select_003','pluck_001'][g],.46,.99+mult*.055);
 }else{fx('pluck_001',.26,1+mult*.08);boom(x,y,'#ffda7d',5)}
 b.score+=points;popupScore(x,y-(g<0?12:30),'+'+points.toLocaleString('en-US'),g<0?'#fff5ca':'#fff');
 updateScore(b);
}
// Resolve a moving bat in its contact frame. The tip travels faster than the hinge.
function capsule(b,line,r,bounce,i=-1,spin=0){
 let [x,y,X,Y]=line,dx=X-x,dy=Y-y,t=sat(((b.x-x)*dx+(b.y-y)*dy)/(dx*dx+dy*dy));
 let u=b.x-x-t*dx,v=b.y-y-t*dy,d=Math.hypot(u,v);
 if(d>=r||!d)return;
 u/=d;v/=d;b.x+=u*(r-d);b.y+=v*(r-d);
 let vn=u*b.vx+v*b.vy;
 if(i>=0&&spin>0&&v<-.12&&b.age>b.flip[i]){
  let lift=(395+394*t)*(b.world===3?1.09:1),s=i?-1:1;
  b.vx=clamp(.26*b.vx+u*354+s*(.78-t)*227,-470,470);
  b.vy=-Math.max(lift,Math.abs(b.vy)*.86);b.flip[i]=b.age+.12;b.charged=b.age+1.85;if(b.shuttle)b.shuttle.flips++;
  boom(b.x,b.y,'#ffe89c',6);updateScore(b);fx('switch_002',.36,1.35);
 }else if(vn<0){b.vx-=(1+bounce)*vn*u;b.vy-=(1+bounce)*vn*v}
}
// Inspect travel every 125 ms in simulation time. Detect small traps and periodic orbits.
function watchTravel(b){
 const f=b.shuttle;
 if(f.draw||b.fly<1||b.age<(f.sampleAt||0))return;
 f.sampleAt=b.age+.125;
 const trail=f.track||(f.track=[]);
 trail.push([b.x,b.y]);if(trail.length>36)trail.shift();
 if(trail.length<12)return;
 const near=(a,c,d)=>Math.hypot(a[0]-c[0],a[1]-c[1])<d;
 const confined=trail.slice(-12).every(a=>near(a,trail.at(-1),39));
 let loop=false;
 for(let k=3;k<=12&&trail.length>=3*k&&!loop;k++){
  loop=true;
  for(let j=1;j<=2*k;j++)if(!near(trail.at(-j),trail.at(-j-k),16)){loop=false;break}
 }
 if(confined||loop)f.trapped=(f.trapped||1.375)+.125;
 else if(!f.trapped||f.trapped<1.5||trail.slice(-8).every(a=>!near(a,f.anchor,68)))f.trapped=0;
 if(!f.trapped){f.stage=0;return}
 const stage=f.stage||0;
 if(f.trapped<[1.5,2.5,4,6][stage])return;
 if(!stage)f.anchor=trail.at(-1);
 const dir=b.x<CX?1:-1;
 b.vx=dir*[90,184,257,93][stage];b.vy=[-150,-250,-410,125][stage];
 if(stage===3){
  b.x=CX;b.y=69;f.track=[];f.trapped=0;b.trail.length=0
 }
 f.stage=(stage+1)%4;
 if(orb===b){
  boom(b.x,b.y,'#fff6ab',8+stage*3);fx('open_002',.3);
  popupScore(clamp(b.x,95,370),b.y-20,stage===3?'星光引路':'微風吹拂')
 }
}
function windReady(b){
 if(!b||b.fly<1||!b.wind||b.nudge>0||b.shuttle?.draw)return false;
 const mill=sites.find(p=>p.art==='mill');
 return Math.hypot(b.x-mill.x,b.y-mill.y)<154
}
const fullShuttle=f=>f.earned+(f.stake?0:f.extra)>=village.limit;
function step(b,h,spin){
 if(b.shuttle?.draw){spinLamps(b,h);return !b.shuttle.draw&&fullShuttle(b.shuttle)}
 let p=b.world;
 if(b.fly<1){
  b.fly=Math.min(1,b.fly+h*(1.14+.59*b.power));let t=b.fly;
  if(t<.57){b.x=446;b.y=mix(launchSeat(b.world,b.power),193,t/.57)}
  else{let a=(t-.57)/.43*PI/2;b.x=250+196*cos(a);b.y=193-138*sin(a)}
  if(t===1){b.vx=-137-392*b.power;b.vy=15+72*(1-b.power)}
  b.rot-=h*10;return false
 }
 b.age+=h;b.nudge-=h;b.portal-=h;
 let rev=p===4&&b.age%5.6>4.48;
 if(rev!==b.reverse){b.reverse=rev;popupScore(CX,235,rev?'重力反轉 ↑':'重力恢復 ↓')}
 let gravity=rev?-615:p===1?486:627,loss=Math.exp(-(p===3?.019:.088)*h);
 b.vy=(b.vy+gravity*h)*loss;b.vx*=loss;
 b.rot+=h*(b.vx*.032+2);b.x+=b.vx*h;b.y+=b.vy*h;
 if(b.x<43){b.x=43;b.vx=Math.abs(b.vx)*.88}
 if(b.x>397){b.x=397;b.vx=-Math.abs(b.vx)*.88}
 // Elliptical canopy, tangent-continuous reflection at the top.
 let a=(b.x-250)/207,dy=Math.sqrt(Math.max(.001,1-a*a)),roof=193-148*dy;
 if(b.y<roof){
  b.y=roof;let nx=-148*a/(207*dy),l=Math.hypot(nx,1),dot=(nx*b.vx+b.vy)/l;
  if(dot<0){b.vx-=1.83*dot*nx/l;b.vy-=1.83*dot/l}
 }
 for(let k=0;k<pegs.length;k++){
   let [x,y,r,g]=pegs[k],u=b.x-x,v=b.y-y,d=Math.hypot(u,v)||.01;
   if(d>=r+BR)continue;
   u/=d;v/=d;b.x=x+u*(r+BR);b.y=y+v*(r+BR);
   let vn=u*b.vx+v*b.vy;
   if(vn>=0)continue;
   let impulse=-vn+(g<0?Math.max(57,-vn*.85):Math.min(560,Math.max(214,-vn*1.04+87)));
   b.vx+=impulse*u+sin(b.age*51+k)*24;b.vy+=impulse*v;
   if(p===1&&g===0){b.vx*=.70;b.vy*=.72}
   hit(b,k,g,x,y)
 }
 if(p===2&&b.portal<=0&&Math.abs(b.y-321)<22&&(b.x<67||b.x>373)){
  boom(b.x,b.y,'#c49afe');b.x=b.x<CX?369:71;b.vx=b.x<CX?195:-195;b.portal=1;hit(b,27,3,b.x,b.y)
 }
 for(let i=0;i<2;i++){
  capsule(b,rails[i],BR+10,.64);
  capsule(b,flipper(i),BR+13,.42,i,spin[i])
 }
 let speed=Math.hypot(b.vx,b.vy);if(speed>908){b.vx*=908/speed;b.vy*=908/speed}
 if(b.shuttle)watchTravel(b);
 else{
 if(speed<49)b.slow+=h;else b.slow=0;
 if(b.slow>.49){b.vx=b.x>CX?-132:132;b.vy=-192;b.slow=0}
 if(b.age>b.unstick){
  if(Math.hypot(b.x-b.sample[0],b.y-b.sample[1])<9&&speed<105){b.vy=-290;b.vx=b.x>CX?-185:185}
  b.sample=[b.x,b.y];b.unstick=b.age+1.3
 }
 }
 if(b.charged&&b.charged<=b.age){b.charged=0;updateScore(b)}
 if(b.age-b.last>(b.shuttle?1.1:1.48)&&b.combo){b.combo=0;updateScore(b)}
 if(b.y>671&&b.rescue&&b.age<4){
   b.rescue=false;b.vy=-638;b.vx=(b.x<CX?1:-1)*155;b.y=571;
   popupScore(CX,540,'貓掌救援！');boom(CX,606,'#ffcf7a',19);fx('bong_001',.48,1.28)
 }
 return !b.shuttle?.draw&&(b.y>687||b.shuttle&&fullShuttle(b.shuttle))
}
function tickPinball(){
 let spin=[0,0];
 for(let i=0;i<2;i++){
  let before=pad[i];pad[i]=sat(before+(held[i]||tapTime[i]>0?13:-9)*STEP);tapTime[i]=Math.max(0,tapTime[i]-STEP);spin[i]=pad[i]-before
 }
 if(orb&&step(orb,STEP,spin))settle()
}
function nudge(){
 if(!orb||orb.shuttle?.draw||orb.fly<1||!orb.wind||orb.nudge>0)return;
 orb.vx+=(orb.x<CX?1:-1)*224;orb.vy=-437;orb.wind--;orb.nudge=.58;fx('open_002',.59);boom(orb.x,orb.y,'#aaf5ff',18);updateScore(orb)
}


// shuttle-parts.js
// P1. One transparent sheet, eight independent sprites. The original drawings
// stay active while the sheet loads or if an older installation lacks it.
let mechanismSheet=null,mechanismReady=false;
function loadMechanism(){
 if(mechanismSheet)return;
 const sheet=mechanismSheet=new Image();
 sheet.onload=()=>{
  mechanismReady=sheet.naturalWidth===mechanism.width&&sheet.naturalHeight===mechanism.height;
  if(mechanismReady&&page==='pin'&&st.world===firstPlanet)renderBoard(0)
 };
 sheet.src='./assets/images/shuttle-p1.webp'
}
function pieceAt(g,key,x,y,width,height){
 const [u,v,w,h,px,py]=mechanism.frames[key],sx=width/w,sy=height===undefined?sx:height/h;
 g.drawImage(mechanismSheet,u,v,w,h,x-px*sx,y-py*sy,width,h*sy)
}
function starBat(g,side,x,y,X,Y){
 // Both star centres are pivots. Hold the end of the bat on the solver's segment.
 const dx=X-x,dy=Y-y,dir=side?-1:1;
 const len=Math.hypot(dx,dy),scale=len/mechanism.batSpan;
 g.save();g.translate(x,y);g.rotate(Math.atan2(dy*dir,dx*dir));
 bar(g,0,9,dir*len,8,23,'#58322452');
 pieceAt(g,side?'right':'left',0,0,scale*mechanism.frames.left[2]);
 const flash=orb?sat((orb.flip[side]-orb.age)/.12):0;
 const light=.08+.34*pad[side]+.34*flash;
 g.globalAlpha=light;glow(g,0,0,29,'#fff489');
 g.globalAlpha=1;
 if(flash>0)spark(g,dir*len,-10,14*flash,.96,'#fffcec');
 g.restore()
}
function lens(g,b){
 const f=b?.shuttle,hot=b&&b.charged>b.age;
 // The glass is fixed in the light. Only the spool and collected threads turn.
 oval(g,1,5,19,18,'#36163559');
 if(hot)glow(g,0,0,36,'#a8eaff');
 oval(g,0,0,19.8,19.8,radial(g,-3,-4,25,'#68559066','#5a3e78aa','#fff9ddcc'),'#815663',1.45);
 g.save();
 g.rotate(-.51+(b?b.rot*.64:.105*sin(gameTime*2)-power*.19));
 pieceAt(g,'bobbin',0,0,38);
 if(f?.earned){
  // Only wind colours actually collected this round. Leave the wooden caps visible.
  const height=Math.min(11,5+f.earned*.33);
  let y=-height/2;
  for(let j=0;j<f.found.length;j++){
   const count=f.found[j];if(!count)continue;
   const tone=village.fibers[j],h=height*count/f.earned;
   g.fillStyle=tone.color;g.fillRect(-9.5,y,19,h+.16);
   bar(g,-9.1,y+h-.25,9.1,y+h-.25,.54,tone.ink);
   y+=h
  }
  oval(g,-5,-.1,1.4,height*.45,'#fff9df85')
 }
 g.restore();
 pieceAt(g,'glass',0,0,41.6);
 const twinkle=.5+.5*sin(gameTime*4);
 spark(g,-13,-14,3+3*twinkle,.96,'#fffdf1');
 if(hot)spark(g,12,15,5,1,'#fffbca')
}
// Recoil uses flight time. Pauses, redraws and screen changes need no extra timer.
function plungerPose(b,load,ratio){
 const flight=b?b.fly:0;
 let stroke=load;
 if(b){
  const u=sat(flight/.105);
  stroke=b.power*(1-sm(u));
  if(u===1&&flight<.30){
   const k=(flight-.105)/.195;
   stroke=-.16*sin(k*TAU)*(1-k)**2
  }
 }
 const head=launchSeat(firstPlanet,stroke)+23.8*ratio;
 const grip=649+25*stroke;
 return {head,grip,from:head+12*ratio,to:grip-10*ratio}
}
function woodenLauncher(g,b){
 const x=446,z=sectionScale;
 const {head,grip,from,to}=plungerPose(b,power,z);
 g.save();
 pieceAt(g,'channel',x,453,76,246);
 bar(g,x,grip,x,685,11,'#371c1c73');
 bar(g,x,from,x,to,12,'#412327');
 pieceAt(g,'spring',x,from,31,to-from);
 pieceAt(g,'push',x,head,46,26*z);
 pieceAt(g,'grip',x,grip,49,59*z);
 if(!b){
  // Keep the pull cue completely inside the channel, clear of the wind and fire tabs.
  g.translate(x,488);g.scale(1,z);g.textAlign='center';
  if(locked){
   g.font='bold 17px MewlumiRound, sans-serif';g.fillStyle='#fff7bf';
   g.fillText(Math.round(power*100)+'%',0,2);
   glow(g,0,(head-488)/z,33,'#ffe58577')
  }else{
   g.font='700 15px MewlumiRound, sans-serif';g.fillStyle='#ffe9bd';g.fillText('下拉',0,1)
  }
  const dy=11+2*sin(gameTime*4);
  for(let i=0;i<2;i++){
   const y=dy+7*i;
   bar(g,-8,y-3,0,y+1,2.4,'#ffe5a3');bar(g,0,y+1,8,y-3,2.4,'#ffe5a3')
  }
 }else if(b.fly<.24){
  g.globalAlpha=1-b.fly/.24;glow(g,x,head,44,'#ffec97');
  spark(g,x-15,head-12,11);spark(g,x+13,head-21,7)
 }
 g.restore()
}


// village.js
// Cut paper pieces out of the supplied 756×1344 concept at run time.
// These are source coordinates. A finished transparent atlas can replace this table later.
let villageArt,sectionScale=1;
const scraps={
 kitty:[106,655,137,143,'M110 725L130 710L145 681L145 658L163 655L164 678Q205 670 216 694L243 731L237 737L229 734L231 782L220 794L194 794L178 797L143 790L115 771L114 738Z'],
 cottage:[425,315,110,102,'M425 372L444 341Q452 323 466 324L492 325L492 317L512 315L512 324L508 325L510 333L534 370L531 378L525 377L522 395L488 415L472 413L436 408L435 374Z'],
 hollow:[336,562,165,140,'M338 687Q371 663 364 614L350 597L361 596L373 607L372 584L364 580L366 563L379 568L378 588L390 597L385 572Q431 550 464 576L465 606L484 586L495 584L488 600L469 617L480 610L501 609L483 617Q454 652 498 686L473 681L461 697L447 702L429 697L401 695L382 688L368 697L369 683Z'],
 bridge:[334,416,112,67,'M335 448L356 430L358 423L363 423L366 428L385 421L389 416L396 417L395 421L411 421L413 416L418 417L419 425L441 431L445 435L444 453Q408 452 370 482L340 470L342 453Z'],
 mill:[169,278,90,120,'M183 312L211 278L242 312L233 316L235 363L232 393L210 397L179 392L182 359L185 354L191 318Z'],
 sail:[168,257,92,97,'M170 271L184 259L216 296L246 260L259 272L225 309L258 341L246 353L215 319L181 354L168 342L204 307Z'],
 tree:[10,622,136,185,'M64 804Q73 767 62 727Q39 743 31 722Q10 733 14 709Q3 699 26 682Q23 663 41 668Q42 643 55 642Q65 616 89 626Q109 621 114 645Q136 641 137 677Q154 696 135 708Q132 727 112 716Q109 732 95 739Q81 784 109 803L85 800Z'],
 oak:[61,315,95,135,'M91 447Q108 421 94 397Q73 406 73 384Q54 386 70 355L77 349Q76 323 103 318Q116 311 129 333Q151 335 149 358Q163 373 151 382Q140 396 119 397Q111 418 128 448L108 444Z'],
 log:[114,379,119,93,'M114 406L158 395L161 380L173 382L181 405Q235 399 232 457L195 471L171 466L150 449L143 436L122 423Z'],
 petals:[366,719,136,125,'M433 842Q433 784 381 811L390 791L406 786L369 776L393 765L387 753L400 751L398 729L416 735L426 720L437 726Q451 711 455 730L472 723L471 744L484 740L474 759L501 788L478 791L488 810Q441 786 443 842Z'],
 bud:[133,471,69,48,'M139 505L146 500L142 486L149 480L156 484L163 472L174 478L181 486L190 484L194 493L189 499L198 502L192 508L179 510L163 514L150 508Z'],
 mushroom:[476,460,75,90,'M497 543L506 512L502 504Q466 509 481 485Q511 440 541 476Q567 502 521 504L524 520L528 539L521 547Z'],
 cap:[476,460,75,46,'M479 487Q491 465 506 462Q525 457 545 481Q557 496 535 500Q464 514 479 487Z'],
 daisy:[100,455,36,35,'M109 476Q95 469 110 466Q118 445 124 465Q143 463 130 477Q133 489 121 483Q109 495 109 476Z'],
 cloud:[84,180,153,63,'M87 222Q89 213 111 216Q115 193 138 199Q152 162 182 199Q206 191 208 216Q240 215 235 229Q204 243 176 240Q144 234 131 237Q76 242 87 222Z'],
 drain:[311,1210,99,38,'M312 1233Q324 1210 361 1211Q397 1210 409 1232Q356 1263 312 1233Z'],
 bat:[218,1107,111,81,'M221 1118Q232 1099 258 1114L322 1158Q331 1165 327 1182Q320 1199 233 1160Q212 1151 221 1118Z'],
 knob:[669,1150,55,85,'M681 1153L706 1152L708 1186Q733 1200 717 1224Q695 1244 674 1223Q663 1209 686 1189Z'],
 bush:[0,1157,189,187,'M0 1160Q17 1147 30 1177Q68 1183 62 1220Q94 1232 109 1269Q134 1256 149 1285Q174 1271 189 1314L187 1344H0Z']
};
function paperPiece(g,name,x,y,width,flip=false,outline=0){
 if(!villageArt?.naturalWidth)return;
 const piece=scraps[name],[u,v,w,h,d]=piece;
 const mask=piece.mask||(piece.mask=new Path2D(d));
 // Flatten moving pieces once. Rotating a small bitmap is cheaper than clipping the whole book each frame.
 if(!outline&&(name==='sail'||name==='bat'||name==='knob')){
  if(!piece.sprite){
   const c=piece.sprite=document.createElement('canvas');c.width=w;c.height=h;
   const ctx=c.getContext('2d');ctx.translate(-u,-v);ctx.clip(mask);ctx.drawImage(villageArt,0,0)
  }
  g.drawImage(piece.sprite,x-width/2,y-width*h/(2*w),width,width*h/w);return
 }
 g.save();g.translate(x,y);g.scale((flip?-1:1)*width/w,width/w);g.translate(-u-w/2,-v-h/2);
 if(outline){
  shadow(g,'#40270c75',3,5);g.lineWidth=outline*w/width;g.strokeStyle='#fff4cf';g.stroke(mask);shadow(g,'transparent',0,0)
 }
 g.clip(mask);g.drawImage(villageArt,u,v,w,h,u,v,w,h);g.restore()
}
function paperLand(g,L,R){
 const random=stream(91),n=R-L;
 g.fillStyle=stops(g,-110,150,['#9dcfcf','#d2e6dc','#fff0c7','#ffdd97']);g.fillRect(L,-160,n,370);
 glow(g,223,116,204,'#fffbdcec');
 for(let a=L;a<R+50;a+=150+random()*100)paperPiece(g,'cloud',a,random()*85-40,72+random()*82,random()>.5);
 for(let i=0;i<n/10;i++){
  const x=L+random()*n,y=random()*194-72;
  if(i%4)oval(g,x,y,1,1,'#fbffe9');else spark(g,x,y,4+random()*6,.8,'#fffde4')
 }
 // A domed horizon, then distant, overlapping strips of hillside.
 for(let i=0;i<3;i++){
  g.beginPath();g.moveTo(L,870);
  for(let x=L;x<=R+5;x+=4){
   const y=88+31*i+16*sin(x*.013+i*3.7)+11*cos(x*.021+i*1.2)+Math.min(70,(x-225)**2*.00016);
   g.lineTo(x,y)
  }
  g.lineTo(R+6,870);g.closePath();
  paint(g,gradient(g,108+i*38,365,['#9fb6a0','#aec37e','#ced780'][i],['#eee2a4','#bfd48b','#aab666'][i]),'#737c528a',1.3)
 }
 for(let x=L;x<R+100;x+=27+random()*26)paperPiece(g,'oak',x,153+15*sin(x*.015)+Math.min(60,(x-225)**2*.00015),29+random()*43,x>220);
 g.beginPath();g.moveTo(L,850);
 for(let x=L;x<R+7;x+=6)g.lineTo(x,106+Math.min(122,(x-220)**2*.00085)+sin(x*.032)*6);
 g.lineTo(R+7,850);g.closePath();
 paint(g,stops(g,100,805,['#e1d985','#c8ce73','#d5cd76','#a1b765','#769957','#4c7954']),'#8d854f',1.8);
 g.save();g.clip();
 for(let j=0;j<n*1.9;j++){
  const x=L+n*random(),y=110+690*random();
  oval(g,x,y,4+random()*46,random()*11,random()>.5?'#ffeba11c':'#4a761611',null,0,.2*sin(x*.033))
 }
 for(let j=0;j<n*1.9;j++){
  const x=L+n*random(),y=110+650*random();
  if(j%17===0)paperPiece(g,'daisy',x,y,6+random()*9);
  else{
   const c=random()<.42?'#76804075':'#ffed9f8f';
   for(let s of [-1,0,1])bar(g,x+s,y,x+4*s,y-1-random()*3,.9,c)
  }
 }
 g.restore();
 const bridge=sites[4],bx=bridge.x,by=bridge.y;
 const water='M221 108 C210 155 294 174 233 210 S'+(bx-16)+' '+(by-47)+' '+bx+' '+by+' C264 361 398 288 506 356 S570 458 '+(R+42)+' 504';
 g.save();g.clip(new Path2D('M220 106L195 203L0 290V750H'+(R+6)+'V260L277 165L225 106Z'));
 for(const [w,c] of [[44,'#96723d'],[41,'#bd9356'],[36,'#fff1ad'],[31,'#789e90'],[29,'#b5d9c7'],[15,'#cbe1c3'],[2,'#fff7cd']])path(g,water,null,c,w);
 g.restore();
 for(const s of [-1,1]){
  g.save();g.translate(220,0);g.scale(s,1);
  const road='M5 690 C-31 635 72 643 69 592 C66 538 5 545 15 473 S158 459 119 394 C83 331 5 383 -6 294 C16 234 134 245 108 164';
  for(const [w,c] of [[48,'#a38a50'],[46,'#d6ac69'],[39,'#f2d59c'],[28,'#f3d8a1']])path(g,road,null,c,w);
  g.setLineDash([3,14,8,7,4,21]);path(g,road,null,'#aa734945',3);g.setLineDash([]);
  g.restore()
 }
 for(let i=0;i<100;i++){
  const x=220+(random()-.5)*235,y=696-random()*162;
  oval(g,x,y,2+random()*5,2,'#bd7a4138','#79523341',.6)
 }
 // A soft launch trail continues into the sky, with no rigid track.
 const lane='M446 671 Q446 445 446 193 Q445 76 307 60';
 path(g,lane,null,'#fff2b04d',41);
 g.setLineDash([1,15]);path(g,lane,null,'#fffde6db',4);g.setLineDash([]);
 for(let side of [-1,1]){
  const edge=side===1?501:-31;
  for(let j=0;j<(n/2-238)/109;j++){
   const x=edge+side*(j*118+72);
   paperPiece(g,j%2?'tree':'oak',x,196+random()*43,90+random()*84,side===1);
   if(j%3===1)paperPiece(g,'cottage',x,275,85);
   paperPiece(g,j%2?'petals':'mushroom',x+side*18,344+random()*70,46+random()*27,side<0);
   paperPiece(g,j%2?'tree':'oak',x+side*42,439+random()*74,114+random()*71,side===1);
   if(!(j%2))paperPiece(g,'tree',x+side*98,579+random()*72,155+random()*70,side<0);
   paperPiece(g,'bush',x+side*57,783,280+random()*102,side>0)
  }
  paperPiece(g,'oak',edge,218,107,side>0);
  paperPiece(g,'log',edge-19*side,303,85,side>0);
  paperPiece(g,'tree',edge+side*10,431,134,side>0);
  paperPiece(g,'mushroom',edge-17*side,510,64,side<0);
  paperPiece(g,'petals',edge-19*side,598,104,side>0);
  paperPiece(g,'bush',edge+side*24,744,192,side>0);
  paperPiece(g,'petals',side===1?369:76,696,78,side===1)
 }
 paperPiece(g,'drain',220,687,84);
 for(let [x,y,X,Y] of rails){
  const s=x<CX?1:-1;
  for(const [w,c] of [[23,'#704324'],[20,'#b07a42'],[14,'#e2af69'],[8,'#f6cc87']])bar(g,x,y,X,Y,w,c);
  for(let i=0;i<10;i++){
   const u=mix(x,X,i/10),v=mix(y,Y,i/10);
   oval(g,u-11*s,v+12,5,13,i%2?'#93ad53':'#6c923e','#596139',1,s*.7);
   if(i%3===0)paperPiece(g,'daisy',u-12*s,v+11,18)
  }
 }
 for(const [i,[x,y,r]] of village.blooms.entries()){
  oval(g,x,y+r*.8,r,r*.47,'#78583561');
  paperPiece(g,['daisy','cap','bud'][i%3],x,y,i%3?r*3.1:r*2.35,false,2.6)
 }
 for(const p of sites){
  const tone=village.fibers[p.fiber];
  oval(g,p.x,p.y+32,p.r*1.22,11,'#70451e55');
  if(p.art!=='bridge'){
   paperPiece(g,'daisy',p.x+39,p.y+28,14);
   paperPiece(g,'daisy',p.x+47,p.y+23,9)
  }
  if(villageArt.naturalWidth)paperPiece(g,p.art,p.x,p.y+(p.art==='bridge'?5:p.art==='mill'?-8:0),p.size,false,5);
  else{oval(g,p.x,p.y,p.r,p.r,tone.color,tone.ink,2);popupText(g,p.x,p.y,tone.place,tone.ink)}
  // The sealed letters anchor each color to a moment in village life.
  g.save();g.translate(p.x+(p.art==='hollow'?29:p.art==='kitty'?-21:0),p.y+(p.art==='bridge'?29:35));g.rotate(-.09);
  shadow(g,'#50391a80',2,3);path(g,'M-16 -10L16 -10L16 10L-16 10Z','#fff4d4','#815533',1.35);shadow(g,'transparent');
  path(g,'M-15 9L-4 0M15 9L4 0M-16 -10L0 2L16 -10',null,'#b3895f',1.5);
  oval(g,0,1,7.6,7.6,tone.color,tone.ink,1.6);star(g,0,1,5,'#fffada',5,null);g.restore()
 }
 for(let i=0;i<n*.12;i++){
  let x=L+random()*n,y=128+random()*619,r=random()*3;
  glow(g,x,y,9+4*r,'#fff595c2');oval(g,x,y,r*.7,r*.7,'#fffde5')
 }
 cloth(g,random,20)
}
function paintVillage(){
 loadMechanism();
 const cv=$('vista'),box=$('machine').getBoundingClientRect(),area=cv.getBoundingClientRect();
 if(!box.width||!area.width)return;
 if(!villageArt){
  villageArt=new Image();
  villageArt.onload=()=>{if(page==='pin'&&st.world===firstPlanet){paintVillage();renderBoard(0)}};
  villageArt.src='./assets/images/storybook.webp'
 }
 sectionScale=box.width*760/(500*box.height);
 const key=[area.width,area.height,box.width,box.height,st.shuttle.seed,villageArt.naturalWidth].join('/');
 if(cv.dataset.scene===key)return;
 cv.dataset.scene=key;
 const d=Math.min(2,Math.sqrt(4200000/(area.width*area.height)),Math.max(1.35,window.devicePixelRatio||1));
 cv.width=Math.round(area.width*d);cv.height=Math.round(area.height*d);
 const g=art(cv,area.width,area.height),x=box.left-area.left,y=box.top-area.top;
 g.translate(x,y);g.scale(box.width/500,box.height/760);g.imageSmoothingQuality='high';
 paperLand(g,-x*500/box.width-6,(area.width-x)*500/box.width+6)
}
function woodBat(g,i){
 const [x,y,X,Y]=flipper(i);
 if(mechanismReady)return starBat(g,i,x,y,X,Y);
 g.save();g.translate(x,y);g.scale(i?-1:1,1);g.rotate(Math.atan2(Y-y,Math.abs(X-x))-.48);
 if(villageArt.naturalWidth)paperPiece(g,'bat',36,16,110);
 else bar(g,0,0,82,43,25,'#865330');
 g.restore()
}
function sails(g,p,h){
 const y=p.y-27,ready=windReady(orb);
 if(ready)glow(g,p.x,y,82,'#f8ffd7');
 g.save();g.translate(p.x,y);g.rotate(gameTime*.45-h*.65);
 paperPiece(g,'sail',0,0,84);oval(g,0,0,5,5,'#bd8b4e','#703e25',1.5);g.restore();
 if(ready)popupText(g,p.x,y-43,'點風車','#316953')
}
// Use local coordinates so the shuttle stays readable both on the sling and in flight.
function glassShuttle(g,x,y,r,b){
 const f=b?.shuttle,hot=b&&b.charged>b.age;
 g.save();g.translate(x,y);g.scale(r/20,r*sectionScale/20);
 if(mechanismReady){lens(g,b);g.restore();return}
 oval(g,1,6,21,18,'#4c413c48');
 if(hot)glow(g,0,0,36,'#63f3ff');
 oval(g,0,0,20,20,radial(g,-4,-5,27,'#fffdec3b','#efffffa3','#8de4f2ba','#60accf'),'#326783',2.1);
 oval(g,0,0,18.4,18.4,null,'#fffef8',1.8);
 g.save();g.rotate(-.6+sin((b?.rot||gameTime)*.48)*.27);
 // Pierced wooden boat, point at each end, with a spindle and wound threads.
 path(g,'M-17 0Q0 -14 17 0Q0 14 -17 0Z','#e39a48','#673a2a',1.6);
 path(g,'M-12 0Q0 -8 12 0Q0 8 -12 0Z','#703122');
 bar(g,-10,0,10,0,2,'#ffeba8');
 const colors=f?.earned?f.found.map((n,i)=>n?i:-1).filter(i=>i>=0):[0,1,2,3,4];
 if(colors.length){
  const w=f?.earned?Math.min(15,6+.52*f.earned):12;
  g.rotate(.13);
  for(let i=0;i<colors.length;i++){
   const t=village.fibers[colors[i]],u=w*((i+.5)/colors.length-.5),j=w/colors.length;
   bar(g,u,-5,u-.6,5,j+1.2,t.ink);bar(g,u,-5,u-.6,4,j,t.color);
   bar(g,u,-4,u,-2,1,'#ffffdd')
  }
 }
 g.restore();
 path(g,'M-15 -6Q-14 -11 -8 -14M-4 -15L-2 -15',null,'white',3.2);
 path(g,'M8 14Q14 11 15 6',null,'#fcffff',1.9);
 spark(g,13,-13,5,1,'#fff');g.restore()
}
function threadBurst(b,k,x,y,color,n,points){
 const f=b.shuttle,t=village.fibers[color],main=k<village.landmarks.length;
 // Repeated impacts on one landmark should never print on top of each other.
 if(n||main){
  const top=y-(main?38:16);
  notes=notes.filter(a=>Math.abs(a.x-x)>70||Math.abs(a.y-top)>23)
 }
 if(n>0){
  f.sparks.push({x,y,color,at:b.age});
  if(f.sparks.length>6)f.sparks.shift();
  boom(x,y,t.color,8);popupScore(x,y-(main?38:16),t.name+' +'+n,t.ink)
 }else if(main)popupScore(x,y-38,'+'+num(points),t.ink);
 if(main&&f.marks.every(Boolean)&&!f.bloom){
  f.bloom=b.age;boom(CX,350,'#ffbf45',16);popupScore(CX,362,'五色花開！','#925129')
 }
 fx(main?['glass_001','drop_002','bong_001','select_003','pluck_001'][color]:'pluck_001',main?.38:.2,1+.03*Math.min(12,b.combo))
}
function lampRow(g,b){
 const f=b?.shuttle,d=f?.draw;
 const cur=d?d.index%5:village.lamps.findIndex(a=>a[0]===f?.factor);
 const done=f?.factor&&(!d||d.index===d.steps);
 g.save();
 path(g,'M-28 -32 Q230 84 503 -32',null,'#936744',1.65);
 path(g,'M-28 -30 Q230 86 503 -30',null,'#fff4c8',1);
 for(const [i,[m]] of village.lamps.entries()){
  const x=233+(i-2)*85,y=45-(i-2)**2*6,lit=i===cur;
  bar(g,x,y-24-1.2*(i-2)**2,x,y-22*sectionScale,1.5,'#956938');
  if(lit)glow(g,x,y,58,'#ffed78');
  g.save();g.translate(x,y);g.scale(1,sectionScale);g.rotate((i-2)*.052+.025*sin(gameTime*1.5+i));
  if(lit)g.scale(1.18,1.18);
  star(g,0,3,33,'#ad653a88',5,null);
  star(g,0,0,32,gradient(g,-30,32,lit?'#fffed0':'#fff8cf',lit?'#ff9d1a':'#f3cd7c'),5,lit?'#d98216':'#a2703b',1.85);
  g.setLineDash([2,2]);star(g,0,0,27,null,5,'#fffadc',1.45);g.setLineDash([]);
  oval(g,0,-23,2,2,'#ad7c45');g.textAlign='center';g.font='bold 19px MewlumiRound, sans-serif';
  g.fillStyle=lit?'#98431e':'#714224';g.fillText(m+'×',0,7);
  g.restore()
 }
 if(d){
  const str=done?'星橋 ×'+f.factor+'　+'+f.extra+' 束':'星橋亮起了…';
  if(done){
   const k=sat((d.time-1.8)/.62);
   for(let i=0;i<5;i++){
    const x=233+(cur-2)*85,y=45-(cur-2)**2*6;
    g.globalAlpha=1-k;
    path(g,'M'+x+' '+y+'Q'+(x-100+50*i)+' '+(230*k)+' '+sites[4].x+' '+sites[4].y,null,village.fibers[i].color,2.4);
    spark(g,x+(i-2)*55*k,y+k*84,10,1)
   }
   g.globalAlpha=1
  }
  glow(g,230,91,60,'#fff2b4');popupText(g,230,95,str,'#a94a22')
 }
 g.restore()
}
function legacyLauncher(g,b,y){
 bar(g,446,y+20,446,690,13,'#694221');
 bar(g,446,y+20,446,690,7,'#e0aa60');
 for(let i=0;i<9;i++){
  const u=mix(y+25,689,i/9);
  bar(g,434,u+4,458,u-4,7,'#794925');bar(g,434,u+3,458,u-5,4,'#f8cb86')
 }
 bar(g,426,y+20,466,y+20,12,'#774328');bar(g,426,y+18,466,y+18,7,'#edb46b');
 paperPiece(g,'knob',446,693+power*18,45);
 if(!b&&locked)popupText(g,446,482,Math.round(power*100)+'%','#9a4521')
}
function paintFlight(dt){
 const g=art($('table'),500,760),b=orb,t=gameTime;
 g.clearRect(0,0,500,760);
 lampRow(g,b);
 for(let i=0;i<sites.length;i++){
  const p=sites[i],h=b?sat(((b.wait[i]||0)-b.age)/.24):0;
  if(h>0){
   oval(g,p.x,p.y,p.r+12-10*h,p.r+12-10*h,null,village.fibers[p.fiber].color,h*6);
   spark(g,p.x+p.r*.7,p.y-p.r*.74,14,h)
  }
  if(p.art==='mill')sails(g,p,h);
  if(p.art==='bridge'&&!b?.shuttle?.factor){
   const y=p.y-37+2*sin(t*2);
   glow(g,p.x,y,34,'#fff8bd');star(g,p.x,y,14,'#ffd75e',5,'#fffbd5',2);
   spark(g,p.x+11,y-12,8,1,'#fff');
   if(!b){
    g.save();g.translate(p.x,p.y+57);g.rotate(-.05);
    path(g,'M-52 -11Q-8 -13 52 -11L47 0L52 10Q2 13 -52 10L-47 0Z','#fff0bf','#aa7a3f',1.2);
    g.textAlign='center';g.font='bold 14px MewlumiRound, sans-serif';g.fillStyle='#824520';g.fillText('撞星橋・跑燈',0,5);g.restore()
   }
  }
 }
 for(let i=0;i<2;i++)woodBat(g,i);
 for(let i=0;i<16;i++)spark(g,(i*79+26)%436+20,81+(i*237)%560+sin(t+i)*6,4+2*sin(t*2+i),.89,'#fffce9');
 for(let k=0;k<15;k++){
  const x=(57*k+sin(t*.5+k)*9+18)%490,y=132+(52*k+t*3)%520;
  const alpha=.5+.46*sin(t*1.6+k*4);
  glow(g,x,y,14*alpha,'#fff494c5');spark(g,x,y,5+alpha*3,alpha,'#fffce7')
 }
 const y=launchSeat(firstPlanet,power);
 if(mechanismReady)woodenLauncher(g,b);else legacyLauncher(g,b,y);
 if(!b){
  if(locked){
   for(let j=0;j<12;j++){
    const a=j*PI/24;oval(g,250+196*cos(a),193-138*sin(a),3,3,'#fff9d9','#946a36',1)
   }
  }
  glow(g,446,y,42,'#ffe49a99');glassShuttle(g,446,y,24,null);return
 }
 if(!b.shuttle.draw&&dt>0){
  b.trail.push([b.x,b.y]);if(b.trail.length>13)b.trail.shift()
 }
 for(let j=1;j<b.trail.length;j++){
  const [x1,y1]=b.trail[j-1],[x2,y2]=b.trail[j],k=j/b.trail.length;
  g.globalAlpha=k*.75;
  for(let i=0;i<5;i++)bar(g,x1+2*i-4,y1+i,x2+2*i-4,y2+i,2*k+.9,village.fibers[i].color);
  if(j%3===0)spark(g,x1+8*sin(j),y1,5)
 }
 g.globalAlpha=1;
 const f=b.shuttle;
 for(const a of f.sparks){
  const k=(b.age-a.at)/.46;if(k>1)continue;
  g.save();g.globalAlpha=1-k;
  g.beginPath();g.moveTo(a.x,a.y);
  g.quadraticCurveTo((a.x+b.x)/2+25,(a.y+b.y)/2-54,b.x,b.y);
  paint(g,null,'#fffadd',5);paint(g,null,village.fibers[a.color].ink,2.4);g.restore()
 }
 if(f.bloom){
  const age=b.age-f.bloom;
  if(age<2)for(let i=0;i<5;i++){
   const a=i*TAU/5+age*2;
   spark(g,CX+cos(a)*(60+age*80),347+sin(a)*(60+age*80),16,1-age/2,village.fibers[i].color)
  }
 }
 for(const p of puffs){
  p.t-=dt;p.x+=p.u*dt;p.y+=p.v*dt;p.v+=220*dt;
  if(p.t>0)spark(g,p.x,p.y,6,sat(p.t*4),p.c)
 }
 for(const n of notes){
  n.t-=dt;n.y-=45*dt;g.globalAlpha=sat(n.t*4);
  popupText(g,n.x,n.y,n.label,n.color==='#fff1a0'?'#984c37':n.color)
 }
 g.globalAlpha=1;
 if(notes.length&&notes[0].t<=0)notes=notes.filter(n=>n.t>0);
 if(puffs.length&&puffs[0].t<=0)puffs=puffs.filter(p=>p.t>0);
 glassShuttle(g,b.x,b.y,17+7*Math.max(0,1-b.fly*4),b)
}
function popupText(g,x,y,str,c){
 g.font='900 19px MewlumiRound, sans-serif';g.textAlign='center';g.lineWidth=4.8;
 g.strokeStyle='#fffde7';g.fillStyle=c;g.strokeText(str,x,y);g.fillText(str,x,y)
}


// shuttle-ui.js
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
 const ms=effectsReduced()?0:380;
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
 const ms=effectsReduced()?0:380;
 setTimeout(()=>{go(target);leaf.classList.add('turned')},ms);
 setTimeout(()=>{turning=false;queueFirstChildCompanion();leaf.className=''},ms*2+30)
}


// table.js
// Warm layered trim, paper cutouts and brass studs, cached as one background and six movable targets.
const frameD='M9 193 C9 85 99 13 250 13 S491 85 491 193 V677 Q491 741 425 741 H75 Q9 741 9 677Z';
const wellD='M30 193 C30 103 111 30 250 30 S470 103 470 193 V675 Q470 717 425 717 H75 Q30 717 30 675Z';
const sprites=[];
const compactTable=window.matchMedia?.('(max-width:900px),(max-height:585px)')||{matches:false};
function buttonLamp(g,x,y,r,on=true){
 oval(g,x,y+2,r+2,r+2,'#53253b99');
 oval(g,x,y,r,r,on?radial(g,x-1.6,y-r*.55,1.63*r,'#fffce9','#ffdc74','#db6d25'):'#bf7862','#86424b',1);
 if(on){glow(g,x,y,2.8*r,'#ffe07961');oval(g,x-r*.23,y-r*.32,r*.27,r*.27,'#fff9ca')}
}
function brass(g,dark=false){
 return stops(g,0,741,dark?['#da853c','#fdba5f','#8c3e37','#a45637','#794148']:['#fff1bf','#ffd493','#ffc471','#fff1b5','#eb8a4a'])
}
function deck(g,p,w){
 let rnd=stream(76431+p);
 g.fillStyle=stops(g,35,598,[w[3],'#353477',w[4],w[5]]);g.fillRect(0,0,500,755);
 glow(g,220,277,216,'#ffb7ac59');starscape(g,rnd,480,530,284);
 for(let i=0;i<3;i++)meteor(g,70+rnd()*284,84+rnd()*175,47+rnd()*56);
 g.save();g.translate(220,281);g.rotate(-.38);
 g.setLineDash([2,6]);oval(g,0,0,165,82,null,'#fff1d863',1.25);g.setLineDash([]);
 oval(g,0,0,151,153,null,'#fff1d838',1);oval(g,0,0,140,140,null,'#fff1d825',1);
 g.restore();
 clouds(g,456,718,396,31,46,w[5]+'88',w[4]+'99','#fff6de54');
 // Distant mountain peaks and crooked rows of pine trees.
 path(g,'M0 468L85 351 131 394 197 330 253 406 302 336 431 452V716H0Z',gradient(g,335,519,'#a793cd','#59529a'),'#fbdbdd6e',1);
 path(g,'M197 330L185 391 170 386 157 401 112 418Z M302 336L290 406 257 409Z','#5c4d9880');
 path(g,'M174 354L197 330 218 362 193 352 183 364 179 352ZM285 357L302 336 328 360 307 353 300 361 296 352Z','#ffe6e1ad');
 const mint=p===0||p===2;
 const c1=mint?'#558fa2':w[4],c2=mint?'#376384':w[3],c3=mint?'#143655':'#302751';
 hills(g,470,743,434,33,c1,c2,1);
 for(let side of [0,1]){
  g.save();if(side){g.translate(440,0);g.scale(-1,1)}
  for(let i=0;i<14;i++){let x=i*15;pine(g,x,431+x*.34,44+rnd()*75,i%2?c1:c2,'#28275155',p===3)}
  g.restore()
 }
 hills(g,476,732,487,27,c2,c3,3.1);
 for(let i=0;i<18;i++){
  let x=36+rnd()*365,y=509+sin(x*.021)*28;pine(g,x,y,27+rnd()*58,c3,'#221b4845',p===3)
 }
 for(let [x,y,r] of [[82,514,32],[344,525,30],[382,498,19],[136,534,20]]){
  oval(g,x,y+r*.59,r*1.52,7,'#25365c');
  path(g,'M'+(x-r*1.62)+' '+(y+r*.57)+' q'+r*1.4+' -8 '+r*3.1+' -1',null,'#68a09f',4);
  glow(g,x,y,56,'#ffcb7373');cottage(g,x,y,r,x<220?'#cc6353':'#7c7ed5',x>220)
 }
 path(g,'M0 487Q159 632 220 606Q302 607 442 492V751H0Z',gradient(g,501,708,c3,'#211b47'),'#9ccfe680',2);
 starscape(g,rnd,438,694,143);
 for(let side of [0,1]){
  g.save();if(side){g.translate(440,0);g.scale(-1,1)}
  path(g,'M0 474L107 607Q135 663 182 664L169 731H0Z',gradient(g,505,690,'#585492','#372658'),'#241d44',3);
  for(let i=0;i<5;i++)pine(g,31+i*17,683,65+rnd()*59,'#292353');
  
  g.restore()
 }
 clouds(g,470,720,721,17,38,'#a098d6','#554080','#fedcd885');
 // Woven ramp into the star pocket.
 path(g,'M89 152 Q200 -12 413 134',null,'#ffe9b827',1.5);
 for(let i=-2;i<=2;i++){
  let x=CX+i*31,y=89+Math.abs(i)*5;
  star(g,x,y+2,i?10:14,'#98674e',5,'#623550',3);
  star(g,x,y,i?10:14,'#916879',5,'#ffd6a1',1.5)
 }
 if(p===2)for(let x of [47,393]){
  glow(g,x,321,44,'#daa0ffbd');oval(g,x,321,13,28,'#33246f','#d4adff',4);
  oval(g,x,321,9,23,null,'#92fbff',2)
 }
}
function launcher(g){
 path(g,'M419 157 Q452 154 472 183 V740H416Z',gradient(g,150,715,'#39245866','#301d48'));
 path(g,'M446 502 V196 C446 121 390 70 298 58',null,'#dba3bc4d',2);
 g.setLineDash([2,8]);path(g,'M446 498 V196 C446 121 390 70 298 58',null,'#ffe4b1a8',1.8);g.setLineDash([]);
 path(g,'M413 145Q423 146 423 163V723H406V159Q406 144 413 145Z',brass(g),'#844048',4);
 bar(g,410,155,410,714,3,'#fff2b0');bar(g,418,155,418,714,4,'#de8852');
 for(let y=183;y<712;y+=61)buttonLamp(g,414,y,4);
 for(let y=240;y<505;y+=57)path(g,'M435 '+y+'l11-10 11 10',null,'#ffc77eb0',3.8);
 for(let [x,y,X,Y] of rails){
  bar(g,x,y+6,X,Y+6,23,'#5d3046');bar(g,x,y,X,Y,21,'#ffcf7f');bar(g,x,y,X,Y,17,'#fff3b5');
  bar(g,x,y,X,Y,13,'#ec824e');bar(g,x,y-2,X,Y-2,7,'#ffb85d');
  for(let j=1;j<=5;j++)buttonLamp(g,mix(x,X,j/6),mix(y,Y,j/6),3.8)
 }
 for(let i=0;i<2;i++){
  let x=i?364:76;oval(g,x,657,21,21,'#261c46bd','#ca94a3',1.3);
  g.fillStyle='#ffedc6';g.font='bold 21px MewlumiRound, sans-serif';g.textAlign='center';g.fillText(compactTable.matches?(i?'R':'L'):(i?'D':'A'),x,664)
 }
 // Friendly catcher peeking over the lower edge.
 g.save();g.translate(220,720);shadow(g,'#1c102879',6,8);
 path(g,'M-53 5L-52-38Q-51-52-40-46L-21-33Q0-38 21-33L40-46Q51-52 52-38L53 8Z','#ffefcf','#8d5360',3);
 shadow(g,'transparent');
 path(g,'M-53 0L-52-38Q-51-52-40-46L-21-33 -30-15Q-42-4-53 0Z','#583942');
 path(g,'M52 0L52-38Q51-52 40-46L21-33 7-34Q26-9 52 0Z','#ed9953');
 for(let j of [-1,1]){g.save();g.scale(j,1);path(g,'M33-31L44-40 46-22Z','#fba094');oval(g,20,-13,3.6,4.4,'#493148');oval(g,32,-7,5,2.7,'#f7a386');g.restore()}
 path(g,'M-4-13Q0-16 4-13L0-9Z','#e8837e');path(g,'M-7-8Q-4-4 0-9 4-4 7-8',null,'#694454',1.5);g.restore()
}
function paintBoard(p){
 if(p===firstPlanet)return paintVillage();
 const cv=$('cabinet'),scene=p+(compactTable.matches?'-touch':'-keys');
 if(cv.width&&cv.dataset.scene===scene)return;
 layout(p);let w=worlds[p];cv.dataset.scene=scene;cv.width=1000;cv.height=1520;
 let g=art(cv,500,760);bgCanvas=cv;
 g.save();g.translate(0,9);path(g,frameD,brass(g,true),'#4c2644',6);g.restore();
 path(g,frameD,brass(g),'#ffd991',3);
 g.save();g.translate(250,376);g.scale(.975,.984);g.translate(-250,-376);path(g,frameD,null,'#f9af5b',2.6);g.restore();
 let well=path(g,wellD,'#211931','#84404c',9);
 g.save();g.clip(well);deck(g,p,w);launcher(g);
 for(let [x,y,r,k] of pegs)if(k<0){
  oval(g,x,y+3,r+2,r+2,'#180d3e8f');
  if(p===1){
   oval(g,x,y,r+1,r+1,'#f17091','#fff3dc',1.5);
   g.save();g.translate(x,y);
   for(let j=0;j<5;j++){g.rotate(TAU/5);path(g,'M0 0Q-6 -2 -2 -7L1 -7Q-3 -4 0 0','#fff0cb')}
   g.restore()
  }else if(p===3){
   oval(g,x,y,r+1,r+1,'#77ccff','#e9ffff',1.7);star(g,x,y,r-1,'#fff',6,null)
  }else if(p===5){
   g.save();g.translate(x,y);path(g,'M0-10L8-1 0 10 -8-1Z','#ffbb65','#fff7a9',1.6);
   path(g,'M0-10V0L-8-1Z','#fff9c4');path(g,'M0 0H8L0 10Z','#ee7d40');g.restore()
  }else buttonLamp(g,x,y,r+1)
 }
 g.restore();
 path(g,wellD,null,'#ffedac',2.4);
 for(let i=0;i<=24;i++){
  let a=PI*i/24;buttonLamp(g,250-230*cos(a),193-172*sin(a),5.3,i%2===0)
 }
 for(let j=0;j<2;j++)for(let i=0;i<12;i++)buttonLamp(g,j?481:19,227+40*i,4.3,true);
 for(let i=0;i<12;i++)buttonLamp(g,65+i*34,730,4.7,true);
 for(let j of [-1,1]){oval(g,220+j*42,719,14,10,'#fff1d9','#ae6a50',1.5);for(let i=-1;i<=1;i++)bar(g,220+j*42+i*6,720,220+j*42+i*6,725,1.5,'#e5b893')}
 for(let [x,y,r] of [[31,691,12],[469,691,12],[414,151,9],[250,25,22]]){
   oval(g,x,y,r+3,r+3,'#c16a43','#ffe8a9',2);star(g,x,y,r,'#ffce5a',5,'#fff3a9',2);spark(g,x-3,y-3,r*.43)
 }
 cloth(g,stream(982),14);
 for(let i=0;i<6;i++){
   let a=document.createElement('canvas');a.width=a.height=288;let c=art(a,144,144);c.translate(72,72);
   target(c,pegs[i][3],i===1);sprites[i]=a
 }
}
function target(g,k,other){
 let c=inks[k];
 shadow(g,'#26123592',8,12);
 if(k===0){
  path(g,'M-15-6Q-24 10-16 23Q0 34 16 23Q24 10 15-6Z',gradient(g,0,28,'#ebb491','#fff3ca'),'#fff3d8',3.4);
  path(g,'M-33-1C-28-45 26-45 33-1Q33 10 0 5Q-33 10-33-1Z',gradient(g,-33,6,'#ff997e','#d94160'),'#fff0cc',4);
  shadow(g,'transparent');
  path(g,'M-29-2Q-24-31 0-30Q-18-25-24-3Z','#ffce9d');
  for(let [x,y,r] of [[-12,-11,6],[5,-21,5.5],[17,-8,4],[-3,-4,3]])oval(g,x,y,r,r,'#fff4c7');
  for(let j of [-1,1])oval(g,8*j,14,2.1,3,'#603347');
  path(g,other?'M-3 18Q0 22 3 18':'M-3 18 Q0 20 3 18',null,'#603347',1.6)
 }else if(k===1||k===4){
  oval(g,0,3,33,33,'#4a315c','#ffe6ad',3);
  shadow(g,'transparent');oval(g,0,-1,32,32,gradient(g,-29,31,'#fff6d3',c),'#fff3ce',2);
  oval(g,0,0,28,28,k===1?'#247f86':'#834ab4',c,3);
  cottage(g,0,2,33,k===1?'#45c8ae':'#be87e8',true);
  path(g,'M-25 17Q-13 13 0 17T25 17Q21 27 0 30Q-18 29-25 17Z',c,'#fff5de',1.9)
 }else if(k===2){
  oval(g,0,4,44,44,'#b4553b','#ffdd72',3);shadow(g,'transparent');
  oval(g,0,0,43,43,gradient(g,-43,43,'#fffbcc','#ffac35'),'#fff9c5',2);
  oval(g,0,0,37,37,gradient(g,-36,33,'#ee7341','#ffb345'),'#bc522c',2.4);
  for(let j=0;j<18;j++)oval(g,sin(j*TAU/18)*40,cos(j*TAU/18)*40,1.4,1.4,'#fffcc5');
  let d='M-5-33Q0-42 5-33L13-17 31-14Q42-12 34-4L21 9 24 26Q26 36 16 31L0 23 -16 31Q-26 36-24 26L-21 9 -34-4Q-42-12-31-14L-13-17Z';
  shadow(g,'#b33b2e',3,4);path(g,d,gradient(g,-34,31,'#fff9ad','#ffbe22'),'#fff9d2',3);shadow(g,'transparent');
  for(let j of [-1,1]){oval(g,j*10,-1,2.6,3.7,'#6e372e');oval(g,j*15,6,4,2.5,'#ff9760')}
  path(g,'M-4 4Q0 10 4 4',null,'#87442a',2);spark(g,-21,-8,5)
 }else{
  oval(g,0,3,28,28,'#356eae','#abf4ff',2);shadow(g,'transparent');
  oval(g,0,-1,27,27,radial(g,5,4,31,'#5866b4','#274487','#65c8ec'),'#eefeff',2);
  path(g,'M4-19A20 20 0 1 0 18 8Q-6 11 4-19','#ffed90','#fff8c0',1.5);
  path(g,'M-13 0Q-10 4-7 0',null,'#825344',1.6);star(g,12,-8,8,'#edfcff',4,null)
 }
}
function drawBat(g,i){
 let [x,y,X,Y]=flipper(i);
 g.save();g.translate(x,y);g.rotate(Math.atan2(Y-y,X-x));if(i)g.scale(1,-1);
 const d='M0-16L91-11A11 11 0 0 1 91 11L0 16A16 16 0 1 1 0-16Z';
 g.save();g.translate(0,7);path(g,d,'#843f51','#502944',3);g.restore();
 path(g,d,gradient(g,-15,15,...(i?['#8ff1d7','#269eab']:['#ffb19b','#ef516e'])),'#fff1c0',4.4);
 bar(g,10,-9,89,-6,3,'#ffffff85');buttonLamp(g,0,0,10);
 for(let x of [36,51,66])path(g,'M'+x+' -4l5 4 -5 4',null,'#fff4d3',2.2);
 g.restore()
}


// live.js
function renderBoard(dt){
 if(st.world===firstPlanet)return paintFlight(dt);
 const g=art($('table'),500,760),b=orb,t=gameTime;
 g.clearRect(0,0,500,760);
 if(st.world===2){
  for(let x of [47,393])for(let i=0;i<5;i++){
   const f=t*2+i*TAU/5;spark(g,x+10*sin(f),321+23*cos(f),3+sin(t*4),1,'#d2ffff')
  }
 }
 if(st.world===3){
  for(let j=0;j<32;j++)oval(g,51+((j*79+t*5)%345),121+((j*179+t*27)%434),1.65,1.65,'#e4fcffc9')
 }
 if(st.world===4){
  for(let j=0;j<5;j++){
   const f=(t*.36+j*.195)%1;
   g.save();g.globalAlpha=.67*sin(f*PI);meteor(g,143+j*42-f*45,126+f*126,52);g.restore()
  }
 }
 for(let i=0;i<5;i++){
  let x=CX+31*(i-2),y=89+Math.abs(i-2)*5,lit=b?.genes[i];
  if(lit){glow(g,x,y,24,inks[i]+'da');star(g,x,y,i===2?14:10,inks[i],5,'#fff6cf',2)}
  else if(!b){const pulse=Math.max(0,sin(t*2.25-i*.76));glow(g,x,y,17+pulse*7,'#ffe78555');star(g,x,y,i===2?14:10,'#ffe3a1',5,'#fff4d0',1)}
 }
 if(b&&kinds(b)>1){
  g.save();g.setLineDash([5,5]);g.lineDashOffset=-t*26;
  let xyz=pegs.slice(0,6).filter(([x,y,r,k])=>b.genes[k]);
  g.beginPath();for(let [x,y] of xyz)g.lineTo(x,y);
  if(xyz.length>2)g.closePath();paint(g,null,'#ffdb95ad',2);g.restore()
 }
 for(let i=0;i<pegs.length;i++){
  let [x,y,r,k]=pegs[i],pulse=Math.max(0,(b?.wait[i]||0)-(b?.age||0))/.24;
  if(pulse>0){oval(g,x,y,r+20*(1-pulse),r+20*(1-pulse),null,'#fff7b099',pulse*4)}
  if(k<0)continue;
  g.save();g.translate(x,y);let a=1+pulse*.21;
  if(k===2){glow(g,0,0,70+sin(t*3)*4,'#ffd96bb0');g.rotate(sin(t*1.9)*.066)}
  if(b?.genes[k]){glow(g,0,0,64,inks[k]+'cc');oval(g,0,0,r+6.4,r+6.4,null,inks[k],1.6)}
  g.scale(a,a);g.drawImage(sprites[i],-72,-72,144,144);g.restore()
 }
 for(let i=0;i<2;i++)drawBat(g,i);
 let py=618+power*50;
 g.beginPath();for(let i=0;i<11;i++)g.lineTo(i%2?457:435,py+18+(697-py)*i/10);
 paint(g,null,'#b87654',5);paint(g,null,'#ffeaaa',2);
 oval(g,446,py+4,20,23,'#bd5b43','#793e44',2);oval(g,446,py,20,23,gradient(g,py-24,py+24,'#ffffe8','#ffd899'),'#fff2c4',1.7);
 oval(g,446,py+6,10,8,'#ef8074');for(let j=-1;j<=1;j++)oval(g,446+j*10,py-9+4*Math.abs(j),4,5,'#f49082');
 if(!b){
  for(let i=0;i<10;i++){
   let cy=500-i*30;
   oval(g,446,cy,3.1,3.1,i<power*10?'#ffed7d':'#b587ae');
   if(i<power*10)glow(g,446,cy,17,'#ffd766b0')
  }
  if(locked){
   g.font='900 14px MewlumiRound, sans-serif';g.textAlign='center';g.fillStyle='#fff5c9';g.fillText(Math.round(power*100)+'%',446,543);
   glow(g,446,py-34,44,'#ffff97af')
  }
  g.save();g.translate(446,py-35+sin(t*3)*1.6);g.rotate(-power*6.28);
  yarn(g,0,0,17);g.restore()
 }else{
  b.trail.push([b.x,b.y,t]);while(b.trail.length>1&&t-b.trail[0][2]>.115)b.trail.shift();
  g.save();g.beginPath();for(let [x,y] of b.trail)g.lineTo(x,y);
  paint(g,null,'#f6b25c40',8);paint(g,null,'#ffe196b8',2.6);g.restore();
  if(b.reverse){for(let i=0;i<15;i++)spark(g,62+(i*61)%320,570-((t*145+i*51)%450),6)}
  if(b.charged>b.age){
   glow(g,b.x,b.y,36,'#6af9ffc4');oval(g,b.x,b.y,17,17,null,'#a5fff7',2.6);
   for(let i=0;i<4;i++)spark(g,b.x+cos(i*PI/2+t*5)*21,b.y+sin(i*PI/2+t*5)*21,4.7)
  }else if(b.age<.8||b.combo>=3)glow(g,b.x,b.y,33,'#ffeba1ae');
  g.save();g.translate(b.x,b.y);g.rotate(b.rot);yarn(g,0,0,14.5);g.restore()
 }
 for(let p of puffs){
  p.t-=dt;p.x+=p.u*dt;p.y+=p.v*dt;p.v+=205*dt;
  if(p.t>0)spark(g,p.x,p.y,13*p.t,sat(p.t*2.2),p.c)
 }
 puffs=puffs.filter(p=>p.t>0);
 g.save();g.textAlign='center';g.lineWidth=3;g.strokeStyle='#48244e';
 for(let n of notes){
  n.t-=dt;if(n.t<0)continue;let y=n.y-38*(1-n.t),x=n.x;
  g.globalAlpha=sat(n.t*3.1);g.font='900 '+(n.label[0]==='+'?18:22)+'px MewlumiRound, sans-serif';
  g.strokeText(n.label,x,y);g.fillStyle=n.color;g.fillText(n.label,x,y)
 }
 g.restore();notes=notes.filter(n=>n.t>0)
}


// weaving-state.js
// Colored wardrobe fur is a separate material ledger, never the five birth fibers
// or the original legacy fluff used for pinball balls.
const WEAVE_COLORS=Object.freeze([
 {name:'奶霜白',hex:'#f3dfbc',dark:'#d5b991'},
 {name:'焦糖金',hex:'#d5a054',dark:'#a87539'},
 {name:'莓花粉',hex:'#e6a0b2',dark:'#b56e89'},
 {name:'薄荷綠',hex:'#91bbaa',dark:'#5c9586'},
 {name:'暮星藍',hex:'#9a9bbd',dark:'#6c6f99'},
 {name:'可可棕',hex:'#86695c',dark:'#60473e'}
]);
const WEAVE_RECIPES=Object.freeze([
 {id:'bow',name:'小小蝴蝶結',cost:3,kind:1,desc:'胸前一抹毛氈蝴蝶結'},
 {id:'collar',name:'星願領圈',cost:4,kind:2,desc:'帶有縫線的小領圈'},
 {id:'scarf',name:'暖呼呼圍巾',cost:6,kind:3,desc:'冬夜裡溫柔的圍巾'},
 {id:'charm',name:'旅人星星墜',cost:5,kind:4,desc:'把細小的心願掛在身上'}
]);
const weaveRecipe=id=>WEAVE_RECIPES.find(r=>r.id===id);
function emptyWeaving(){return {v:1,fur:WEAVE_COLORS.map(()=>0),items:[],equipped:{},seq:0,shedSeq:0}}
function parseWeaving(raw,ids){
 const base=emptyWeaving(),catIds=new Set(ids);
 if(!raw||raw.v!==1)return base;
 const bound=(v,max)=>Math.max(0,Math.min(max,Math.floor(Number(v)||0)));
 base.fur=WEAVE_COLORS.map((_,i)=>bound(raw.fur?.[i],99));
 base.seq=bound(raw.seq,1e9);base.shedSeq=bound(raw.shedSeq,1e9);
 const itemIds=new Set(),styles=new Set();
 if(Array.isArray(raw.items))for(const item of raw.items.slice(0,96)){
  if(!item||typeof item.id!=='string'||!/^w-[a-z0-9]{1,20}$/.test(item.id)||itemIds.has(item.id)||!weaveRecipe(item.recipe)||!Number.isInteger(item.color)||!WEAVE_COLORS[item.color])continue;
  const style=item.recipe+':'+item.color;if(styles.has(style))continue;
  itemIds.add(item.id);styles.add(style);base.items.push({id:item.id,recipe:item.recipe,color:item.color})
 }
 const used=new Set();
 if(raw.equipped&&typeof raw.equipped==='object')for(const id of catIds){
  const item=raw.equipped[id];if(itemIds.has(item)&&!used.has(item)){base.equipped[id]=item;used.add(item)}
 }
 return base
}
function weaveColorFor(o={}){
 if(!o.tint)return [0,1,4,1,5,5,4,1,5][o.coat]??0;
 const h=String(o.fleece||'').match(/^#([a-f0-9]{6})$/i);if(!h)return 0;
 const rgb=[0,2,4].map(i=>parseInt(h[1].slice(i,i+2),16)),max=Math.max(...rgb),min=Math.min(...rgb);
 if(max<137)return 5;
 const [r,g,b]=rgb;
 if(max-min<25)return max>205?0:4;
 if(r>g+8&&r>b+14&&g>b+12)return max>219&&g>203?0:1;
 if(r>g+12&&b>g-10)return 2;
 if(g>r+6&&g>b-8)return 3;
 if(b>r+4||b>g+6)return 4;
 return max>202?0:5
}
function weavingFor(value){return parseWeaving(value.weaving,[...value.home,...value.port].map(c=>c.id))}
function weaveShed(value,cats,amount){
 const w=weavingFor(value);if(!cats?.length||!Number.isFinite(amount)||amount<1)return w;
 // A bounded loop even after a very long offline session.
 for(let i=0;i<Math.min(48,Math.floor(amount));i++){
  const c=cats[w.shedSeq%cats.length],color=weaveColorFor(c.o);
  w.shedSeq=(w.shedSeq+1)%1e9;w.fur[color]=Math.min(99,w.fur[color]+1)
 }
 return w
}
function weaveCraft(value,recipe,color){
 const w=weavingFor(value),r=weaveRecipe(recipe);
 if(!r||!Number.isInteger(color)||!WEAVE_COLORS[color]||w.fur[color]<r.cost||w.items.some(i=>i.recipe===recipe&&i.color===color))return null;
 const ids=new Set(w.items.map(i=>i.id));
 do{w.seq=(w.seq+1)%1e9}while(ids.has('w-'+w.seq.toString(36)));
 w.fur[color]-=r.cost;w.items.push({id:'w-'+w.seq.toString(36),recipe,color});return w
}
function weaveEquip(value,catId,itemId){
 const w=weavingFor(value);
 if(!value.home.some(c=>c.id===catId))return null;
 if(!itemId){delete w.equipped[catId];return w}
 if(!w.items.some(i=>i.id===itemId))return null;
 // A woven object can only be worn by one cat. Moving it never consumes fur.
 for(const id of Object.keys(w.equipped))if(w.equipped[id]===itemId)delete w.equipped[id];
 w.equipped[catId]=itemId;return w
}
function weaveAppearance(value,id){
 const w=value.weaving,item=w?.items?.find(i=>i.id===w.equipped?.[id]),r=weaveRecipe(item?.recipe),c=WEAVE_COLORS[item?.color];
 return r&&c?{kind:r.kind,hex:c.hex,name:r.name}:null
}


// store.js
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


// port-garden.js
// Starwish Port: one lightweight CSS paper stage; saved cats supply all appearance and identity.
const portSlots=[
 {x:35,y:54,size:15,path:'wander',dx:14},
 {x:58,y:58,size:15,path:'sleep',dx:0},
 {x:25,y:73,size:17,path:'sleep',dx:0},
 {x:13,y:48,size:13,path:'box',dx:0},
 {x:58,y:44,size:11,path:'idle',dx:0},
 {x:45,y:40,size:10,path:'idle',dx:0},
 {x:44,y:63,size:14,path:'play',dx:10},
 {x:66,y:49,size:12,path:'wander',dx:-11},
 {x:54,y:79,size:18,path:'wander',dx:12},
 {x:49,y:92,size:18,path:'play',dx:-10}
];
const portSpriteCache=new Map();
function portHash(text){let h=2166136261;for(const c of String(text)){h=Math.imul(h^c.charCodeAt(0),16777619)}return h>>>0}
function portRoster(cats){return cats.slice(0,10).map((c,i)=>{
 const slot=portSlots[i],seed=portHash(c.id),size=bodyScaleFor(c.o);
 // Assign stable small actions to each space; no random genetic changes.
 const sleepy=slot.path==='sleep'||slot.path==='idle'&&[0,3].includes(c.nature);
 const motion=slot.path==='idle'&&c.nature===2?'play':slot.path;
 return {c,slot,index:i,seed,size:slot.size*size,motion,sleepy}
})}
function drawPortSprite(canvas,c,closed,wag){
  const g=art(canvas,240,240),seed=portHash(c.id);
  kitty(g,c.o,111,138,85,0,0,closed,false,0,0,wag?.16:0);
  const pixels=g.getImageData(0,0,240,240),a=pixels.data;
  const original=new Uint8ClampedArray(a);
  function noise(x,y){return ((Math.imul((x+1)^seed,73856093)^Math.imul(y+1,19349663))>>>0)%101/100-.5}
  // Fine short felt fibres, gentle warm volume and irregular hair edge derived from
  // this cat's own image. Keep the original markings; never recolour or re-roll.
  for(let y=1;y<239;y++)for(let x=1;x<239;x++){
   const i=(y*240+x)*4,alpha=a[i+3],grain=noise(x,y),coarse=noise(x>>1,y>>1);
   if(alpha>20){
    const nx=(x-111)/90,ny=(y-138)/90,rr=nx*nx+ny*ny;
    const body=rr<1.3&&y>56;
    const light=body?(.93 + .11*Math.max(0,1-Math.hypot(nx+.32,ny+.43))-.10*Math.max(0,ny)+.024*Math.sin(y*.16)):1;
    const d=grain*19+coarse*15+2.5*Math.sin(x*2.7+y*1.8);
    for(let k=0;k<3;k++)a[i+k]=clamp(original[i+k]*light+d+(k===0?2:0),0,255);
    if(alpha<254)a[i+3]=clamp(alpha+grain*34,0,255);
   }else if(grain>.28){
    for(const d of [-4,4,-960,960]){
     const j=i+d;if(original[j+3]>205){
      a[i]=original[j];a[i+1]=original[j+1];a[i+2]=original[j+2];a[i+3]=70+Math.round(80*grain);break
     }
    }
   }
  }
  g.putImageData(pixels,0,0)
}
function portSprite(c,closed=false,wag=false){
 const key=JSON.stringify([c.id,c.o,closed,wag]);
 if(portSpriteCache.has(key))return portSpriteCache.get(key);
 let url;
 try{
  // The same canonical paper portrait function draws all of the coat, palette and print genes.
  // Render once to a shared small 2D texture, with a subtle felt-fibre grain. Never instantiate WebGL.
  const canvas=document.createElement('canvas');canvas.width=canvas.height=240;
  drawPortSprite(canvas,c,closed,wag);url=canvas.toDataURL('image/png');
 }catch(e){}
 if(!url||url==='data:,')url=fallbackPortrait(c.o);
 if(portSpriteCache.size>=36)portSpriteCache.delete(portSpriteCache.keys().next().value);
 portSpriteCache.set(key,url);return url
}
// Only trusted drawing functions go into the worker. Genes travel as structured data.
let cancelSprites=null;
function hydrateGarden(cats){
 const jobs=[];
 for(const [selector,closed,wag] of [['.portOpen',false,false],['.portShut',true,false],['.portWag',false,true]]){
  for(const el of document.querySelectorAll('.portGarden .portCat')){
   const c=cats.find(v=>v.id===el.dataset.v);if(!c)continue;
   const key=JSON.stringify([c.id,c.o,closed,wag]);
   if(!portSpriteCache.has(key))jobs.push({img:el.querySelector(selector),key,c,closed,wag})
  }
 }
 if(!jobs.length)return;
 let worker,url,timer,stopped=false,busy=false;
 function release(){worker?.terminate();worker=null;if(url)URL.revokeObjectURL(url);url=null}
 function cancel(){stopped=true;clearTimeout(timer);release();document.removeEventListener('visibilitychange',pump)}
 cancelSprites=cancel;
 function finish(src){
  if(stopped)return;
  const {img,key}=jobs.shift();
  if(!portSpriteCache.has(key)&&portSpriteCache.size>=36)portSpriteCache.delete(portSpriteCache.keys().next().value);
  portSpriteCache.set(key,src);if(img.isConnected)img.src=src;
  busy=false;pump()
 }
 function pump(){
  if(stopped||busy)return;
  if(!jobs.length){cancel();cancelSprites=null;return}
  if(document.hidden)return;
  busy=true;
  const {c,closed,wag}=jobs[0];
  if(worker)worker.postMessage({c,closed,wag,spots:c.o.shape?spotsFor(c.o):null});
  else timer=setTimeout(()=>finish(portSprite(c,closed,wag)),24)
 }
 try{
  if(typeof OffscreenCanvas!=='undefined'&&typeof Worker!=='undefined'){
   const code=['"use strict";const {sin,cos,PI}=Math,TAU=2*PI,starCols='+JSON.stringify(starCols)+';',
    'const art='+art+',clamp='+clamp+';',portHash,drawPortSprite,kitty,oval,path,paint,star,shadow,gradient,radial,
    'let points;function spotsFor(){return points}',
    'onmessage=async({data:d})=>{try{points=d.spots;const c=new OffscreenCanvas(240,240);drawPortSprite(c,d.c,d.closed,d.wag);postMessage(new FileReaderSync().readAsDataURL(await c.convertToBlob()))}catch{postMessage(null)}}'].join('\n');
   url=URL.createObjectURL(new Blob([code],{type:'text/javascript'}));worker=new Worker(url);
   worker.onerror=e=>{e.preventDefault();release();busy=false;pump()};
   worker.onmessage=e=>{if(e.data)finish(e.data);else{release();busy=false;pump()}}
  }
 }catch{release()}
 document.addEventListener('visibilitychange',pump);pump()
}
function portGardenMarkup(cats,total=cats.length,away=0,defer=false){
 const residents=portRoster(cats);
 const slots=residents.map(({c,slot,index,seed,size,motion,sleepy})=>{
  const delay=-(seed%700)/100,period=4.5+(seed%370)/100;
  const preview=defer?fallbackPortrait(c.o):null;
  const sprite=(closed,wag)=>defer?(portSpriteCache.get(JSON.stringify([c.id,c.o,closed,wag]))||preview):portSprite(c,closed,wag);
  const open=sprite(false,false),shut=sprite(true,false),wag=sprite(false,true);
  const name=safe(c.name),label=safe(c.name+'，'+traitSummary(c.o)+'，'+personal[c.nature]+'，'+bodySizeLabel(c.o));
  return '<button type="button" class="portCat port-'+motion+(sleepy?' isSleep':'')+'" data-act="profile" data-slot="'+index+'" data-v="'+safe(c.id)+'" aria-label="'+label+'" title="'+label+'" style="--px:'+slot.x+'%;--py:'+slot.y+'%;--sz:'+size.toFixed(2)+'%;--dx:'+slot.dx+'%;--delay:'+delay+'s;--period:'+period+'s;z-index:'+Math.round(20+slot.y*2)+'">'+
    '<span class="portCatShadow" aria-hidden="true"></span><img draggable="false" class="portOpen" src="'+open+'" alt=""><img draggable="false" class="portWag" src="'+wag+'" alt=""><img draggable="false" class="portShut" src="'+shut+'" alt="">'+
    '<span class="portSleep" aria-hidden="true">z z</span><img class="portToy" src="./assets/images/port-yarn.webp" alt="">'+
    '<span class="portMeow" aria-hidden="true">喵♪</span><span class="portCatName">'+name+(c.origin===-1?'・✦ 初願之子':'')+'</span></button>'
 }).join('');
 // CSS, not game timers, animates the sky. The stage contains no fictional cats even when empty.
 const stars=Array.from({length:18},(_,i)=>'<i style="left:'+((17+i*43)%95+2)+'%;top:'+((3+i*17)%28+2)+'%;--blink:'+(-(i%7)*.71)+'s;--glow:'+((i%3)+2)+'px"></i>').join('');
 const full=total>=10;
 return '<section class="portGarden" aria-label="星願港等候庭園">'+
 '<div class="portBackdrop" aria-hidden="true"></div><div class="portSky">'+stars+
 '<button type="button" class="portTrainEntry" data-act="portTrain" aria-label="搭乘背景星願列車"><img class="portTrain" src="./assets/images/port-train.webp" alt=""><span>星願列車 ›</span></button></div>'+
 '<div class="portWater" aria-hidden="true"><i></i><i></i><i></i></div>'+
 '<div class="portNature" aria-hidden="true"><img class="portFoliage f1" src="./assets/images/port-foliage.webp" alt=""><img class="portFoliage f2" src="./assets/images/port-foliage.webp" alt=""><img class="portFoliage f3" src="./assets/images/port-foliage.webp" alt=""></div>'+
 '<header class="portGardenHead"><div><small>✦ 星願港 ✦</small><h2>等候庭園</h2><span class="portCount">'+total+' / 10 隻'+(away?' ・'+away+' 出遊中':'')+(full?' ・庭園住滿囉':'')+'</span></div>'+btn(icon('box')+' 收禮物','import','portGift')+'</header>'+
 '<button type="button" class="portHouseEntry" data-act="portHome" aria-label="進入星願小屋"><i></i><span>小屋</span></button>'+
 '<button class="portTouch pond" data-act="portTouch" data-v="pond" aria-label="點一下魚池" title="魚池"></button><button class="portTouch leaves" data-act="portTouch" data-v="leaves" aria-label="摸摸葉子" title="葉子"></button><button class="portTouch lamp" data-act="portTouch" data-v="lamp" aria-label="點亮星願燈" title="星願燈"></button><button class="portTouch watering" data-act="portTouch" data-v="watering" aria-label="拿水壺澆花" title="澆花"></button>'+
 '<div class="portResidents" role="group" aria-label="在庭園等候的星糰喵">'+slots+'</div>'+
 '<img class="portBoxLip" src="./assets/images/port-box-lip.webp" alt="" aria-hidden="true" '+(residents.some(v=>v.motion==='box')?'':'hidden')+'> '+
 (!residents.length?'<div class="portEmpty"><h3>'+(away?'小旅人正在出遊':'庭園正在等第一位小旅人')+'</h3><p>'+(away?'牠們很快就會回到星願港。':'等你編織出新的星糰喵，牠就會在這裡生活。')+'</p>'+(away?jump('查看旅途','box','portLeaf'):'<small>✦ 點背景的星願列車出發</small>')+'</div>':'')+
 '<div class="portGardenFoot">'+btn('<img src="./assets/images/port-notice-felt.webp" alt=""><span>委託公告欄</span>','missionBoard','portLeaf sceneProp noticeProp')+btn('<img src="./assets/images/port-travel-basket-felt.webp" alt=""><span>自由出遊</span>','missionDetail','portLeaf sceneProp outingLeaf basketProp','outing|outing')+jump('<img src="./assets/images/port-mailbox-felt.webp" alt=""><span>星願箱</span>','box','portLeaf sceneProp mailProp')+'</div></section>'
}
// Connected safe spots around paths, beds and wooden platforms. Cats travel briefly
// between unoccupied neighbours without inventing or mutating any saved characters.
const portNeighbors=[[3,6,7],[7,4],[6,8,3],[0,2,5],[5,7],[3,4],[0,2,7,8],[0,1,4,6],[2,6,9],[8]];
function portChooseSlot(index,occupied,nature,random){
 const options=portNeighbors[index].filter(i=>!occupied.has(i));
 if(!options.length)return index;
 const preferred=options.filter(i=>[0,3].includes(nature)?['sleep','box','idle'].includes(portSlots[i].path):[1,5].includes(nature)?['play','wander'].includes(portSlots[i].path):true);
 const pool=preferred.length?preferred:options;return pool[Math.floor(random*pool.length)%pool.length]
}
let portQiUntil=0,portNextQiRoll=0,portTicker=null,portTick=0,portFinish=null,portNextMeow=0,portNextButterfly=0;
function stopPortMotion(){cancelSprites?.();cancelSprites=null;clearInterval(portTicker);clearTimeout(portFinish);portTicker=portFinish=null;clearTimeout(portHomeTimer);portHomeTimer=null}
function rollPortQi(random=Math.random,now=Date.now()){
 if(now<portNextQiRoll)return false;portNextQiRoll=now+180000;
 if(random()>=.08)return false;portQiUntil=now+35000;return true
}
function mountPortQi(){
 const garden=q('.portGarden');if(!garden||Date.now()>=portQiUntil)return;
 if(garden.querySelector('.portQiVisitor'))return;
 const b=document.createElement('button');b.type='button';b.className='portQiVisitor';b.dataset.act='portQiTalk';b.setAttribute('aria-label','祈來庭園拜訪');b.innerHTML='<img src="'+qiAvatar+'" alt="紙片祈"><span>祈來了 ✦</span>';garden.append(b)
}
function portQiTalk(){
 if(Date.now()>=portQiUntil)return;
 const lines=['今天的花開得很漂亮呢。','我不是來檢查的啦，只是來看看小旅人。','不要一直摸星糰喵，牠們也要休息喔。','你的星願，我有好好收著。'];
 fx('glass_001',.21);toast('祈：「'+lines[Math.floor(Math.random()*lines.length)]+'」',3000)
}
function renderPortGarden(){
 stopPortMotion();$('panel').innerHTML=portGardenMarkup(st.port.filter(c=>!missionIsAway(c.id,st)),st.port.length,st.port.filter(c=>missionIsAway(c.id,st)).length,true);hydrateGarden(st.port);portTick=0;mountPortQi();
 portNextButterfly=performance.now()+1800;portNextMeow=performance.now()+6500;
 portTicker=setInterval(portMoveOne,3400)
}
function setPortPose(el,c,index,walking=false){
 const s=portSlots[index],m=s.path==='idle'&&c.nature===2?'play':s.path;
 el.dataset.slot=String(index);
 for(const prop of ['wander','sleep','box','idle','play','moving'])el.classList.remove('port-'+prop);
 el.classList.add('port-'+(walking?'moving':m));
 el.classList.toggle('isSleep',!walking&&(s.path==='sleep'||s.path==='idle'&&[0,3].includes(c.nature)));
 el.style.setProperty('--px',s.x+'%');el.style.setProperty('--py',s.y+'%');
 el.style.setProperty('--sz',(s.size*(bodyScaleFor(c.o))).toFixed(2)+'%');el.style.setProperty('--dx',s.dx+'%');
 el.style.zIndex=String(Math.round(20+s.y*2))
}
function portAmbient(garden,cats,now,random=Math.random,reduced=false){
 if(!reduced&&now>=portNextButterfly){
  portNextButterfly=now+6500+random()*12500;
  if(garden.querySelectorAll('.portButterfly').length<2){
   const butterfly=document.createElement('span');butterfly.className='portButterfly';
   if(random()<.5)butterfly.classList.add('rtl');
   butterfly.style.setProperty('--flyY',(25+random()*40).toFixed(1)+'%');
   butterfly.style.setProperty('--flyDuration',(5+random()*4).toFixed(1)+'s');
   butterfly.style.setProperty('--wing',['#ffcea3','#dcbbff','#ffe9a7','#b2e3d0'][Math.floor(random()*4)]);
   butterfly.innerHTML='<i></i><b></b>';garden.querySelector('.portNature').append(butterfly);
   butterfly.addEventListener('animationend',()=>butterfly.remove(),{once:true})
  }
 }
 if(now>=portNextMeow){
  portNextMeow=now+9000+random()*14000;
  const awake=cats.filter(el=>!el.classList.contains('isSleep'));
  if(awake.length&&ac&&!vol.mute&&ac.state==='running'){
   const el=awake[Math.floor(random()*awake.length)],c=st.port.find(v=>v.id===el.dataset.v);
   if(c){voice('meow7',c.o,true);el.classList.remove('talking');void el.offsetWidth;el.classList.add('talking')}
  }
 }
}
function portMoveOne(){
 if(page!=='port'||document.hidden||!$('cover').hidden)return;
 const garden=q('.portGarden');if(!garden){stopPortMotion();return}if(Date.now()>=portQiUntil)garden.querySelector('.portQiVisitor')?.remove();
 const cats=[...garden.querySelectorAll('.portCat')],reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 portAmbient(garden,cats,performance.now(),Math.random,reduced);
 if(!cats.length||reduced)return;
 const el=cats[portTick++%cats.length],c=st.port.find(v=>v.id===el.dataset.v);
 if(!c)return;const old=+el.dataset.slot,occupied=new Set(cats.filter(v=>v!==el).map(v=>+v.dataset.slot));
 const next=portChooseSlot(old,occupied,c.nature,stream(portHash(c.id)^portTick)());
 if(next===old)return;
 setPortPose(el,c,next,true);garden.querySelector('.portBoxLip').hidden=!cats.some(v=>+v.dataset.slot===3);
 clearTimeout(portFinish);portFinish=setTimeout(()=>{if(el.isConnected)setPortPose(el,c,next,false)},1650)
}

function portPack(id){
 if(!st.port.some(c=>c.id===id)||st.port.some(c=>c.id===id&&c.origin===-1))return;
 if(!selectedBox.includes(id)){
  if(selectedBox.length>=5){turnRoute('box');toast('星願箱已滿，先取出一隻吧。');return}
  selectedBox.push(id)
 }
 turnRoute('box')
}

let portHomeTimer=null;
function enterPortHome(){
 const house=q('.portHouseEntry');if(page!=='port'||!house||portHomeTimer!==null)return;
 house.classList.add('entering');fx('glass_001',.35,1.05);
 portHomeTimer=setTimeout(()=>{portHomeTimer=null;if(page==='port')turnRoute('home')},280)
}

// Touch-only garden ambience. No rewards, timers are bounded and no persistent drawing loop.
let portFxAt=0;
function portTouch(k){
 if(page!=='port'||!$('cover').hidden||performance.now()-portFxAt<180)return;portFxAt=performance.now();
 const g=q('.portGarden');if(!g)return;const b=g.querySelector('.portTouch.'+k);if(!b)return;
 if(k==='pond'){fx('glass_001',.16,1.4);for(let i=0;i<7;i++){const e=document.createElement('i');e.className='portTapBubble';e.style.cssText='left:'+(26+i*8)+'%;top:'+(55+(i%3)*6)+'%;--delay:'+(i*.09)+'s';b.append(e);setTimeout(()=>e.remove(),1050+i*90)}}
 else if(k==='leaves'){const f=g.querySelector('.portFoliage.f1');f?.classList.remove('portTapSway');void f?.offsetWidth;f?.classList.add('portTapSway');fx('cloth2',.16);for(let i=0;i<5;i++){const e=document.createElement('i');e.className='portTapStar';e.textContent='✦';e.style.cssText='left:'+(20+i*13)+'%;top:'+((i%2)*15)+'%;--delay:'+(i*.07)+'s';b.append(e);setTimeout(()=>e.remove(),950)}}
 else if(k==='watering'){
  fx('glass_001',.20,.85);b.classList.remove('portPour');void b.offsetWidth;b.classList.add('portPour');
  for(let i=0;i<9;i++){const e=document.createElement('i');e.className='portWaterDrop';e.style.cssText='left:'+(18+i*6)+'%;top:'+(40+(i%3)*6)+'%;--delay:'+(i*.065)+'s;--dropX:'+((i-4)*9)+'px;';b.append(e);setTimeout(()=>e.remove(),1250+i*65)}
  for(let i=0;i<4;i++){const star=document.createElement('i');star.className='portWaterBloom';star.textContent='✦';star.style.cssText='left:'+(10+i*20)+'%;top:82%;--delay:'+(i*.12+.52)+'s;';b.append(star);setTimeout(()=>star.remove(),1250+i*120)}
 }
 else{b.classList.remove('portTapGlow');void b.offsetWidth;b.classList.add('portTapGlow');fx('glass_001',.22,1.2)}
}


// port.js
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


// mission-adventure.js
// Deterministic paper-cut story scenes, rendered only when a postcard opens.
function missionAdventure(r){
 if(r.kind==='outing')return missionFreeAdventure(r);
 const random=stream(r.seed^0x4d574c31),pick=a=>a[Math.floor(random()*a.length)];
 const places=['風鈴花田','星溪小橋','蘑菇森林','月光樹洞','日出草丘','雲朵小徑'];
 const events=['發現一朵比耳朵還大的花','遇見一隻迷路的小鳥','在石頭旁找到閃亮的心願','沿著花瓣留下的腳印散步','和村民一起找到了新風景','追逐一顆淘氣的蒲公英'];
 const times=['晨光','午後','星夜'],p=pick(places),t=pick(times),e=pick(events);
 return {place:p,time:t,event:e,letter:'今天在'+p+'的'+t+'裡，'+r.cats[0].name+e+'。'+['最後舒舒服服打了個盹。','一路喵喵叫，彷彿有好多故事想講。','還帶著滿身星塵回家了。'][Math.floor(random()*3)],index:places.indexOf(p),phase:times.indexOf(t)};
}
function missionAdventureArt(r){
 if(r.kind==='outing')return missionFreeAdventureArt(r);
 const a=missionAdventure(r),random=stream(r.seed^0x1212),c=document.createElement('canvas');c.width=960;c.height=720;const g=c.getContext('2d');
 const colors=[['#edd3ab','#fff1ca','#a2af99','#849e85','#d3bc8c'],['#c7d5d0','#f0e6cb','#a9bb9b','#8cae97','#d3c7a2'],['#252f58','#77789e','#75678e','#555e81','#9c91a6']][a.phase];
 const sky=g.createLinearGradient(0,0,0,440);sky.addColorStop(0,colors[0]);sky.addColorStop(1,colors[1]);g.fillStyle=sky;g.fillRect(0,0,960,720);
 function circle(x,y,r,color){g.fillStyle=color;g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fill()}
 circle(753,115,47,a.phase===2?'#fff1bd':'#fff9d9');
 for(let i=0;i<22;i++){const x=random()*960,y=random()*270,radius=1+random()*3;circle(x,y,radius,a.phase===2?'#fff2b3b0':'#fffef0a0')}
 function paper(col,path){g.save();g.shadowColor='#4935283b';g.shadowBlur=8;g.shadowOffsetY=5;g.fillStyle=col;g.beginPath();path();g.closePath();g.fill();g.restore()}
 for(let i=0;i<3;i++)paper(colors[2+i],()=>{const y=265+i*91;g.moveTo(0,y+40);g.bezierCurveTo(210,y-110,360,y+72,520,y+5);g.bezierCurveTo(730,y-82,830,y+55,1000,y-26);g.lineTo(1000,730);g.lineTo(0,730)});
 paper('#e8d3a4',()=>{g.moveTo(70,720);g.bezierCurveTo(385,564,435,470,527,390);g.lineTo(552,394);g.bezierCurveTo(500,485,520,600,340,720)});
 function tree(x,y,s){paper('#785a53',()=>{g.rect(x-9*s,y-97*s,18*s,100*s)});for(let i=0;i<5;i++)circle(x+(i%3-1)*30*s,y-100*s-Math.floor(i/3)*34*s,(43-i%2*5)*s,['#a5b18d','#8d9d86','#b6bd90'][i%3])}
 for(let i=0;i<7;i++){const x=40+i*62+random()*25,y=360+random()*76;tree(x,y,.55+random()*.46)}
 if(a.index===1){paper('#91b9c1',()=>{g.moveTo(0,440);g.bezierCurveTo(255,400,300,530,535,455);g.lineTo(550,500);g.bezierCurveTo(282,590,210,466,0,510)});paper('#aa8165',()=>{g.moveTo(168,482);g.quadraticCurveTo(263,392,345,480);g.lineTo(345,500);g.quadraticCurveTo(260,426,168,500)})}
 if(a.index===2||a.index===3)for(let i=0;i<5;i++){const x=90+i*79,y=500+random()*60,s=.6+random()*.7;paper('#efe0bc',()=>g.rect(x-8*s,y-35*s,16*s,37*s));paper(['#b37e89','#cf9c80','#a99cb9'][i%3],()=>{g.moveTo(x-37*s,y-25*s);g.quadraticCurveTo(x,y-108*s,x+37*s,y-25*s)})}
 for(let i=0;i<45;i++){const x=random()*960,y=380+random()*322;if(x>520&&y>510&&x<846)continue;const sz=4+random()*9;g.strokeStyle='#687b6a';g.lineWidth=2;g.beginPath();g.moveTo(x,y+sz*2);g.lineTo(x,y);g.stroke();for(let j=0;j<5;j++){const p=j*1.257;circle(x+Math.cos(p)*sz,y+Math.sin(p)*sz,sz*.68,['#d9a9b3','#e3c393','#b6a9d4','#f2e4ca'][i%4])}circle(x,y,sz*.46,'#f0d486')}
 for(let i=0;i<18000;i++){g.fillStyle=i%2?'#fff8e919':'#362b2511';g.fillRect(random()*960,random()*720,1,1)}
 return c.toDataURL('image/png')
}

// Free outings use new curated, coherent scene/event pairs. Existing daily cards
// keep the v0.7.9 generator above so previously collected postcards stay unchanged.
const FREE_LANDMARKS=Object.freeze([
 {place:'風鈴花田',events:['聽見花朵被微風吹得叮叮響','撿到一瓣星星形狀的花瓣'],palette:['#9bba8f','#8aa77d','#c9c98e']},
 {place:'星溪小橋',events:['在小橋旁看小魚吐泡泡','把溪水裡倒映的星星當成新朋友'],palette:['#8daeaa','#78a194','#b1c0a0']},
 {place:'蘑菇森林',events:['在巨大香菇傘下顧起自己的小野餐','發現一朵比耳朵還大的蘑菇'],palette:['#9da883','#789b7d','#bdbe99']},
 {place:'月光樹洞',events:['在老樹洞裡發現星星閃爍的祕密','和樹洞旁的小螢火蟲玩了躲貓貓'],palette:['#a7a19d','#838d91','#adac99']},
 {place:'日出草丘',events:['爬上草丘看遠方的太陽','沿著風留下的金色草浪散步'],palette:['#afbc8a','#8eaa78','#c9cb8f']},
 {place:'雲朵小徑',events:['在棉花般的雲朵旁追逐風車','坐在小徑邊，慢慢看雲朵飄過'],palette:['#a9c1c4','#91aeb9','#d2c9d5']}
]);
function missionFreeAdventure(r){
 const random=stream(r.seed^0x651cb139),index=Math.floor(random()*FREE_LANDMARKS.length),d=FREE_LANDMARKS[index],phase=index===4?0:index===3?2:Math.floor(random()*3);
 const alignedPhase=index===5?0:phase;
 const time=['晨光','午後','星夜'][alignedPhase],eventIndex=Math.floor(random()*d.events.length),event=d.events[eventIndex];
 const ending=['想把這份小小的開心也帶回家。','回程時還在喵喵叫，彷彿有好多故事。','把風景藏進心裡，期待下次再來。'][Math.floor(random()*3)];
 return {place:d.place,time,event,index,phase:alignedPhase,eventIndex,letter:time+'時分，'+r.cats[0].name+'來到'+d.place+'，'+event+'。'+ending}
}
// Curated 4:3 photographic compositions from the existing wool/felt assets.
const FREE_PHOTO_STAGES=Object.freeze([
 {file:'flower-field.webp',x:.51,y:.84,width:225,light:'outing-meadow'},
 {file:'star-creek.webp',x:.48,y:.83,width:190,light:'lulu'},
 {file:'mushroom-forest.webp',x:.49,y:.84,width:225,light:'outing-meadow'},
 {file:'moon-hollow.webp',x:.54,y:.79,width:207,light:'outing-moon'},
 {file:'sunrise-hill.webp',x:.62,y:.87,width:187,light:'lulu'},
 {file:'cloud-path.webp',x:.51,y:.92,width:175,light:'lulu'}
]);
function missionFreePhotoStage(r){
 const a=missionFreeAdventure(r),d=FREE_PHOTO_STAGES[a.index];
 return {...d,x:d.x+(stream(r.seed^0xa31b9f2)()-.5)*.035,span:.42,depth:.09,
  lightingScene:a.phase===2?(a.index===3?'outing-moon':'outing-night'):a.phase===0?d.light:'outing-day'};
}
async function missionFreeAdventureArt(r){
 const a=missionFreeAdventure(r),d=missionFreePhotoStage(r),c=document.createElement('canvas');c.width=960;c.height=720;const g=c.getContext('2d');
 const image=await new Promise((ok,fail)=>{const im=new Image();im.onload=()=>ok(im);im.onerror=()=>fail(new Error('Missing felt outing scene'));im.src='./assets/images/outings/'+d.file});
 const rng=stream(r.seed^0xbdce548c),zoom=1+rng()*.015,dx=(zoom-1)*960*rng(),dy=(zoom-1)*720*rng();
 if(a.phase===2&&a.index!==3)g.filter='brightness(.66) saturate(.78)';
 else if(a.phase===1)g.filter='brightness(1.04) saturate(.91)';
 g.drawImage(image,-dx,-dy,960*zoom,720*zoom);g.filter='none';
 if(a.phase===2&&a.index!==3){
  const wash=g.createLinearGradient(0,0,960,720);wash.addColorStop(0,'#36377165');wash.addColorStop(1,'#51486744');g.fillStyle=wash;g.fillRect(0,0,960,720)
 }else if(a.phase===0&&a.index!==4&&a.index!==5){
  const wash=g.createLinearGradient(0,0,960,720);wash.addColorStop(0,'#ffc68b22');wash.addColorStop(1,'#ffffff00');g.fillStyle=wash;g.fillRect(0,0,960,720)
 }
 if(a.index===3){for(let i=0;i<4+(a.eventIndex?2:0);i++){
  const x=226+rng()*126,y=410+rng()*110,radius=4+rng()*7,halo=g.createRadialGradient(x,y,0,x,y,radius);
  halo.addColorStop(0,'#fff5bbcf');halo.addColorStop(.32,'#ffd68d80');halo.addColorStop(1,'#ffd68d00');g.fillStyle=halo;g.fillRect(x-radius,y-radius,radius*2,radius*2)
 }}
 return c
}
function missionAdventureStamp(canvas,r,a){const g=canvas.getContext('2d');g.save();g.fillStyle='#fff0dbe9';g.strokeStyle='#bca788';g.lineWidth=2;const x=25,y=23,w=296,h=72;g.beginPath();if(g.roundRect)g.roundRect(x,y,w,h,12);else g.rect(x,y,w,h);g.fill();g.stroke();
 g.fillStyle='#634c57';g.font='bold 28px MewlumiRound, sans-serif';g.fillText(a.place,x+15,y+31);g.fillStyle='#886d60';g.font='18px MewlumiRound, sans-serif';g.fillText('✦ '+a.time+' ・ '+missionDay(r.sentAt),x+15,y+56);g.restore()}


// missions.js
// Starwish commissions: a real saved cat travels once; photo rendering is lazy.
const missionArt={akuri:'./assets/images/postal-akuri.webp',milu:'./assets/images/postal-milu.webp',mori:'./assets/images/postal-mori.webp',lulu:'./assets/images/postal-lulu.webp',noah:'./assets/images/postal-noah.webp',outing:'./assets/images/port-train.webp'};
let missionDraft=null,missionTimer=null,missionDrag=null,missionIgnoreClick=0;
const missionBook=()=>st.missionBook||emptyMissionBook();
const missionClock=t=>{let s=Math.max(0,Math.ceil((t-Date.now())/1000));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
function missionCommit(next){if(!next||!commitSave(next))return false;st=next;hud();return true}
function missionRefresh(notify=true){
 const book=missionBook();if(!book.active.some(a=>a.dueAt<=Date.now())||foreign||orb||st.pendingBirth)return false;
 const homeReturning=book.active.some(a=>a.kind==='outing'&&a.dueAt<=Date.now()&&a.cats.some(c=>st.home.some(h=>h.id===c.id)));
 const firstVisitorReturning=book.active.some(a=>missionTemporary(a.kind)&&a.dueAt<=Date.now()&&a.cats.some(c=>isFirstChild(c)&&st.port.some(h=>h.id===c.id)));
 if(homeReturning)collect();
 const next=missionComplete(st,Date.now(),globalThis.MewlumiPostcard.capture);if(homeReturning)next.accrue=Date.now();if(!missionCommit(next))return false;
 if(page==='home'&&(homeReturning||firstVisitorReturning)){stopRoom();home()}
 if(page==='port')renderPortGarden();if(page==='box'&&$('cover').hidden)missionInbox(false);
 if(notify){fx('glass_001',.36);toast('✉ 星願箱收到新的旅途明信片！',3500)}return true
}
function missionBoard(preselect='',forceList=false){
 missionRefresh(false);const book=missionBook(),now=Date.now(),cat=st.port.find(c=>c.id===preselect&&!missionIsAway(c.id,st));
 const eligible=(n,kind)=>!cat||kind==='daily'?true:isFirstChild(cat)?false:n.count===1?missionSelectValid(st,n.id,kind,[cat.id],now):st.port.some(p=>p.id!==cat.id&&!missionIsAway(p.id,st)&&missionSelectValid(st,n.id,kind,[cat.id,p.id],now));
 const listings=MISSION_NPCS.map(n=>{const active=book.active.find(a=>a.npc===n.id),done=book.mainDone.includes(n.id),kind=done?'daily':'main',available=missionAvailable(book,n.id,kind,now);return {n,active,done,kind,available}}).filter(x=>!cat||x.available&&eligible(x.n,x.kind));
 if(cat&&listings.length===1&&!forceList&&!missionSelectValid(st,'outing','outing',[cat.id],now)){const x=listings[0];return missionDetail(x.n.id+'|'+x.kind+'|'+cat.id)}
 popup(title(cat?safe(cat.name)+'・可接委託':'星願港・委託公告欄',cat?'祈：這些是牠現在能出發的委託，旅行籃會先幫你放好。':'每一份心願，都在等一個小小的旅人。')+'<div class="outingNotice"><strong>✦ 不必接委託也能出遊</strong><small>任何星糰喵都能自由探索，每隻每天 1 次・90 秒後回家。</small>'+btn('安排自由出遊','missionDetail','gold','outing|outing|'+(cat?.id||''))+'</div><p class="missionProgress">主線 '+book.mainDone.length+'/5　｜　出遊 '+book.active.length+'/3</p><div class="missionBoard">'+listings.map(({n,active,done,kind,available})=>{
 return '<article class="missionNotice"><img src="'+missionArt[n.id]+'" alt=""><div><small>'+safe(n.place)+' ・ '+(done?'日常委託':'主線委託')+'</small><b>'+safe(done?'今日的小小冒險':n.title)+'</b><p>'+safe(n.name)+'</p>'+(active?'<span data-mission-clock="'+active.dueAt+'">旅途中 '+missionClock(active.dueAt)+'</span>':available?btn(cat?'就接這個！':'看看委託','missionDetail','gold',n.id+'|'+kind+'|'+(cat?.id||'')):'<span>今天的心願已安排</span>')+'</div></article>'
 }).join('')+'</div>'+(cat&&!listings.length?'<p>'+(isFirstChild(cat)?'初願之子是你的專屬夥伴，不能永久送養，但隨時可以安排自由出遊。':'目前沒有適合牠的可用委託。等旅人回來，或找符合願望的夥伴一起出發。')+'</p>':'')+(cat?btn('查看全部委託','missionBoard','pill'):'')+jump('看看星願箱','box','pill'),'missionModal')
}
// Use the real five-fiber palette. Text and icon supplement the colors.
function missionWishBadge(i){
 const f=village.fibers[i];if(!f)return '<span class="missionWish unknown">未知願望</span>';
 return '<span class="missionWish" style="--wish-color:'+safe(f.color)+';--wish-ink:'+safe(f.ink)+'"><i aria-hidden="true"></i>'+safe(f.name)+'願望</span>'
}
function missionMatchInfo(cat,n,kind,chosen=[]){if(missionTemporary(kind))return {matches:true,eligible:true,label:kind==='outing'?'可出遊｜'+(st.home.some(h=>h.id===cat.id)?'小屋':'星願港'):'符合｜任意願望'};
 const matches=n.wish.includes(cat.o.wish),haveMatch=chosen.some(c=>n.wish.includes(c.o.wish));
 return {matches,eligible:matches||n.count>1&&(haveMatch||chosen.length===0),label:matches?'符合願望':n.count>1?(haveMatch?'可搭配同行':'同行需搭配一隻符合者'):'不符合願望'}
}
function missionDetail(v){
 const [id,kind,preselect]=String(v).split('|'),n=missionNpc(id);if(!n)return missionBoard();if(!missionAvailable(missionBook(),id,kind,Date.now())){if(kind==='outing')toast('現在已有 3 位小旅人出發囉。');return missionBoard()}
 missionDraft={npc:id,kind,ids:[],blessing:''};
 if(preselect&&missionCandidates(st,kind).some(c=>c.id===preselect&&!missionIsAway(c.id,st)&&(missionTemporary(kind)||!isFirstChild(c))&&(kind!=='outing'||!missionOutingToday(missionBook(),c.id))))missionDraft.ids=[preselect];
 popup('<img class="missionHero" src="'+missionArt[id]+'" alt="">'+title(n.name,kind==='main'?n.title:kind==='outing'?'初願星・隨機目的地':'日常委託 ・ 今日的小小冒險')+'<div class="missionDialogue"><small>✦ '+safe(n.name)+'</small><p>「'+safe(kind==='daily'?n.daily:n.request)+'」</p></div><p class="missionRequirement">'+(kind==='main'?'需要 '+n.count+' 隻'+(n.count===2?'（至少一隻符合）':'')+'：'+n.wish.map(missionWishBadge).join(' <span class="missionWishOr">或</span> ')+'；完成後牠會留下陪伴 NPC。':kind==='outing'?'任一隻夥伴・每天 1 次・90 秒後回原地。隨機風景與旅途明信片，親密度 +1。':'需要任意 1 隻，出遊後回到星願港。')+'</p><p id="missionMatchStatus" class="missionMatchStatus" role="status"></p><div id="missionBasket" class="missionBasket" aria-label="將星糰喵抱進旅行籃"></div><div id="missionCats" class="missionCats"></div><label>旅途祝福<input id="missionBlessing" maxlength="64" placeholder="一路星光相伴！"></label><div class="row">'+btn('返回公告欄','missionFiltered','pill',preselect||'')+btn('確認出發','missionConfirm','gold')+'</div>','missionModal');missionDrawSelection()
}
function missionDrawSelection(){
 if(!missionDraft||!$('missionBasket'))return;const d=missionDraft,n=missionNpc(d.npc),need=d.kind==='main'?n.count:1;
 const chosen=d.ids.map(id=>missionCandidates(st,d.kind).find(c=>c.id===id)).filter(Boolean);
 $('missionBasket').innerHTML='<div class="missionBasketBack"></div><div class="missionBasketInside">'+(chosen.map(c=>'<button data-act="missionSelect" data-v="'+safe(c.id)+'" aria-label="抱出 '+safe(c.name)+'">'+portrait(c.o,100)+'</button>').join('')||'<span>把小旅人抱進來</span>')+'</div><div class="missionBasketFront">✦　旅行籃　'+chosen.length+'/'+need+'</div>';
 const candidates=missionCandidates(st,d.kind).filter(c=>!missionIsAway(c.id,st)&&!d.ids.includes(c.id)&&(missionTemporary(d.kind)||!isFirstChild(c))&&(d.kind!=='outing'||!missionOutingToday(missionBook(),c.id)));
 const matchCount=candidates.filter(c=>missionTemporary(d.kind)||n.wish.includes(c.o.wish)).length,haveMatch=missionTemporary(d.kind)||chosen.some(c=>n.wish.includes(c.o.wish)),isReady=missionSelectValid(st,d.npc,d.kind,d.ids,Date.now());
 const status=$('missionMatchStatus');if(status){status.classList.toggle('ready',isReady);status.textContent=isReady?'✦ 條件全部符合，可以出發囉！':d.kind==='main'&&!haveMatch&&!matchCount?'港口目前沒有符合願望的星糰喵，可先編織或從小屋送回。':'已選 '+chosen.length+'/'+need+' 隻'+(d.kind==='main'&&!haveMatch?' ・ ✦ 還需要至少一隻對應願望':' ・ 還差 '+Math.max(0,need-chosen.length)+' 隻');}
 const ordered=candidates.slice().sort((a,b)=>Number(missionMatchInfo(b,n,d.kind,chosen).matches)-Number(missionMatchInfo(a,n,d.kind,chosen).matches));
 $('missionCats').innerHTML=ordered.map(c=>{const info=missionMatchInfo(c,n,d.kind,chosen),fiber=village.fibers[c.o.wish],color=fiber?.color||'#a6a1a1';
   return btn(portrait(c.o,90)+'<b>'+safe(c.name)+'</b>'+missionWishBadge(c.o.wish)+'<small class="missionEligibility">'+(info.matches?'✦ ':'')+safe(info.label)+'</small>','missionSelect','missionCat '+(info.matches?'missionFits':info.eligible?'missionCompanion':'missionNotFit'),c.id).replace('data-act=','style="--fit-color:'+safe(color)+'" data-act=')
 }).join('')||(d.kind==='outing'?'<p>今天能出遊的夥伴都已安排，或還在旅途中。明天再來看看吧！</p>':'<p>目前沒有其他在港口的星糰喵，請先編織或從小屋送回。</p>');
 const confirm=$('modal').querySelector('[data-act="missionConfirm"]');if(confirm){confirm.disabled=!isReady;confirm.setAttribute('aria-disabled',String(!isReady))}

 $('missionCats').querySelectorAll('.missionCat').forEach(b=>{b.onpointerdown=missionGrab;b.onpointermove=missionGrabMove;b.onpointerup=missionDrop;b.onpointercancel=missionCancelGrab})
}
function missionChoose(id){if(Date.now()<missionIgnoreClick)return;if(!missionDraft)return;const d=missionDraft,n=missionNpc(d.npc);if(d.ids.includes(id))d.ids=d.ids.filter(v=>v!==id);else{if(d.ids.length>=(d.kind==='main'?n.count:1))return toast('籃子滿囉，先把一隻抱出來。');if(missionCandidates(st,d.kind).some(c=>c.id===id&&!missionIsAway(id,st)&&(missionTemporary(d.kind)||!isFirstChild(c))&&(d.kind!=='outing'||!missionOutingToday(missionBook(),id))))d.ids.push(id)}missionDrawSelection()}
function missionGrab(e){if(e.button!==0)return;missionDrag={id:e.currentTarget.dataset.v,x:e.clientX,y:e.clientY,p:e.pointerId,el:e.currentTarget,ghost:null};e.currentTarget.setPointerCapture(e.pointerId)}
function missionGrabMove(e){const d=missionDrag;if(!d||d.p!==e.pointerId)return;if(!d.ghost&&Math.hypot(e.clientX-d.x,e.clientY-d.y)>9){d.ghost=document.createElement('div');d.ghost.className='missionGhost';d.ghost.innerHTML=d.el.innerHTML;document.body.append(d.ghost)}if(d.ghost){d.ghost.style.left=e.clientX+'px';d.ghost.style.top=e.clientY+'px';e.preventDefault()}}
function missionCancelGrab(){missionDrag?.ghost?.remove();missionDrag=null}
function missionDrop(e){const d=missionDrag;if(!d)return;const z=$('missionBasket')?.getBoundingClientRect(),dragged=!!d.ghost;missionCancelGrab();if(dragged){if(z&&e.clientX>=z.left&&e.clientX<=z.right&&e.clientY>=z.top&&e.clientY<=z.bottom)missionChoose(d.id);missionIgnoreClick=Date.now()+300;e.preventDefault()}}
function missionConfirm(){const d=missionDraft;if(!d)return;if(!missionSelectValid(st,d.npc,d.kind,d.ids,Date.now()))return toast(d.kind==='outing'?'請選擇今天尚未出遊的夥伴。':'請選擇符合委託需求的星糰喵。');d.blessing=$('missionBlessing')?.value.trim()||'一路星光相伴！';const n=missionNpc(d.npc);popup(title('星願列車準備好了',d.kind==='main'?'這次是永久送養，星糰喵會和 '+n.name+' 一起生活，不會回到港口。':d.kind==='outing'?'牠會在 90 秒後回到原本的小屋或庭園，並寄來旅途明信片。':'牠會在 90 秒後回到星願港，並送來明信片。')+'<div class="missionChosen">'+d.ids.map(id=>{const c=findCat(id);return portrait(c.o,116)+' '+safe(c.name)}).join('')+'</div><div class="row">'+btn('再想一下','missionDetail','pill',d.npc+'|'+d.kind)+btn(d.kind==='main'?'確認永久送養':'一起去探險','missionDispatch','gold')+'</div>','missionModal')}
function missionDispatch(){const d=missionDraft;if(!d)return;const leavingHome=d.kind==='outing'&&st.home.some(c=>d.ids.includes(c.id));if(leavingHome)collect();const next=missionDepart(st,d.npc,d.kind,d.ids,d.blessing);if(next&&leavingHome)next.accrue=Date.now();if(!missionCommit(next))return toast('尚未成功安排出發，原進度已保留。');const a=next.missionBook.active.at(-1);missionDraft=null;if(page==='home'&&(a.kind==='outing'||a.cats.some(isFirstChild))){stopRoom();home()}if(page==='port')renderPortGarden();fx('confirmation_002',.55);popup(title('列車出發！','下一封信，有牠的故事。')+'<div class="missionAdoptionFilm"><picture><source media="(prefers-reduced-motion: reduce)" srcset="./assets/images/sendoff/adoption-still.webp"><img src="./assets/images/sendoff/adoption.gif" alt="星願港繪本：星願列車與遠行" onerror="this.onerror=null;this.src=\'./assets/images/sendoff/adoption-still.webp\'"></picture></div><div class="missionSendoffCats">'+a.cats.map(c=>portrait(c.o,66)+'<small>'+safe(c.name)+'</small>').join('')+'</div><p>'+(a.kind==='main'?'帶著你的祝福，前往新的家。':'只是出遊喔！牠還會回到原來的家。')+'</p>'+'<p>預計 '+missionClock(a.dueAt)+' 後抵達。離開遊戲也會繼續旅行。</p>'+(leavingHome?jump('回星願小屋','home','gold'):jump('回星願港','port','gold')),'missionModal')}
function missionInbox(refresh=true){if(refresh)missionRefresh(false);const book=missionBook();$('panel').innerHTML='<section class="missionInbox"><div class="missionPaper">'+title('星願箱','一張明信片，就是一段星光旅程。')+'<p>主線 '+book.mainDone.length+'/5　｜　印章 '+Object.values(book.stamps).reduce((a,b)=>a+b,0)+' 枚</p>'+btn('自由出遊','missionDetail','gold','outing|outing')+btn('接新的委託','missionBoard','pill')+(book.mainDone.length===5?'<p>✦ 五個溫柔心願已完成！下一站到星願列車查看解鎖條件。</p>':'')+'<div class="missionStampRow">'+MISSION_NPCS.map(n=>'<span>'+safe(n.place)+' '+(book.stamps[n.id]||0)+'枚'+(book.mainDone.includes(n.id)?' · '+n.souvenir:'')+'</span>').join('')+'</div><h3>星願列車</h3>'+ (book.active.map(a=>'<p>'+safe(missionNpc(a.npc).name)+' ・ '+a.cats.map(c=>safe(c.name)).join('、')+'　<span data-mission-clock="'+a.dueAt+'">'+missionClock(a.dueAt)+'</span></p>').join('')||'<p>今天沒有正在旅行的星糰喵。</p>')+'<h3>旅途明信片</h3><div class="missionLetters">'+book.cards.slice().reverse().map(r=>btn('<img loading="lazy" src="'+(r.kind==='outing'?'./assets/images/outings/'+missionFreePhotoStage(r).file:missionArt[r.missionId])+'" alt=""><b>'+safe(missionTemporary(r.kind)?missionAdventure(r).place:missionNpc(r.missionId).title)+'</b><small>'+(r.read?'已讀':'✦ 新來信')+' · '+safe(r.cats.map(c=>c.name).join('、'))+'</small>','missionLetter','missionLetter',r.deliveryId)).join('')+'</div><p>印章兌換商品未開放；保留五封主線與最近 25 封日常與自由出遊明信片，可自行下載收藏。</p></div></section>'}
async function missionLetter(id){const r=missionBook().cards.find(c=>c.deliveryId===id);if(!r)return;const n=missionNpc(r.missionId),a=missionTemporary(r.kind)?missionAdventure(r):null,s=globalThis.MewlumiPostcard.scenes[r.missionId];popup(title(a?a.place:n.title,a?a.time+' ・ '+(r.kind==='outing'?'自由出遊':n.name):n.name)+'<canvas id="missionPhoto" class="missionPhoto" width="960" height="720"></canvas><p id="missionPhotoStatus">正在整理旅途照片…</p><p class="letter">'+safe(a?a.letter:s.letter)+'</p><p>給牠的祝福：'+safe(r.blessing)+'</p><p>'+safe(r.kind==='outing'?'回家獎勵：親密度 +1（不計委託、印章）':r.kind==='daily'?'回港獎勵：親密度 +2、地區印章 ×1':'紀念品：'+n.souvenir)+'</p><div class="row">'+btn('下載照片','missionDownload','gold')+btn('複製圖片','missionCopy','pill')+btn('分享照片','missionSharePhoto','pill')+btn('關閉','close','pill')+'</div>','missionModal');const canvas=$('missionPhoto');try{await globalThis.MewlumiPostcard.draw(canvas,r,{sceneArt:a?await missionAdventureArt(r):missionArt[r.missionId],stageOverride:r.kind==='outing'?missionFreePhotoStage(r):null,lightingScene:r.kind==='outing'?missionFreePhotoStage(r).lightingScene:r.missionId,scaleFor:bodyScaleFor,lightingEnabled:true});if(canvas.isConnected){if(r.kind==='outing')missionAdventureStamp(canvas,r,a);canvas.dataset.ready='1';$('missionPhotoStatus').textContent='✦ '+safe(a?a.event:s.caption)}}catch(e){if(canvas.isConnected)$('missionPhotoStatus').textContent='照片暫時無法載入，稍後再試。';console.warn(e)}if(!r.read){const next={...st,missionBook:missionCopy(missionBook())};next.missionBook.cards.find(c=>c.deliveryId===id).read=true;if(missionCommit(next)&&page==='box')missionInbox(false)}}
function missionDownload(){const c=$('missionPhoto');if(!c?.dataset.ready)return toast('照片正在準備中。');c.toBlob(blob=>{if(!blob)return;const u=URL.createObjectURL(blob),a=document.createElement('a');a.href=u;a.download='Mewlumi-旅途明信片.png';a.click();setTimeout(()=>URL.revokeObjectURL(u),1000)},'image/png')}
function missionStartTimer(){if(missionTimer)return;missionTimer=setInterval(()=>{if(document.hidden)return;missionRefresh();document.querySelectorAll('[data-mission-clock]').forEach(el=>el.textContent='旅途中 '+missionClock(Number(el.dataset.missionClock)))},1000)}

function missionPhotoBlob(){const c=$('missionPhoto');if(!c?.dataset.ready){toast('照片正在準備中。');return null}return new Promise((resolve,reject)=>c.toBlob(b=>b?resolve(b):reject(Error('photo unavailable')),'image/png'))}
async function missionCopyPhoto(){const blob=missionPhotoBlob();if(!blob)return;try{if(!navigator.clipboard?.write||!globalThis.ClipboardItem)throw Error();await navigator.clipboard.write([new ClipboardItem({'image/png':blob})]);toast('已複製明信片圖片，可以貼給朋友。')}catch{missionDownload();toast('此瀏覽器不支援複製圖片，已下載 PNG。')}}
async function missionSharePhoto(){const promise=missionPhotoBlob();if(!promise)return;try{const file=new File([await promise],'Mewlumi-旅途明信片.png',{type:'image/png'});if(!navigator.canShare?.({files:[file]})||!navigator.share)throw Error();await navigator.share({files:[file],title:'星糰喵寄來的明信片'})}catch(e){if(e?.name==='AbortError')return;missionDownload();toast('此裝置不支援直接分享，已下載圖片。')}}


// qi-tutorial.js
// Eight story beats with a short, separate practice stage. No full round or reward mutation.
let qiStep=1,qiGuideFrame=0,qiGuideState=null;
const qiArt={1:'./assets/images/qi-guide/step-1.webp',2:'./assets/images/qi-guide/step-2.webp',3:'./assets/images/qi-guide/step-3.webp',4:'./assets/images/qi-guide/step-4.webp',5:'./assets/images/qi-guide/step-5.webp',6:'./assets/images/qi-guide/step-6.webp',7:'./assets/images/qi-guide/step-7.webp',8:'./assets/images/qi-guide/step-8.webp',9:'./assets/images/qi-guide/step-9.webp'};
const qiAvatar='./assets/images/qi-guide/qi.webp';
const qiText=[
 ['嗨，我是祈！','這是初願星。每一個小小的心願，都會化成會發光的毛線。別擔心，看起來很難，我比較擅長偷懶。'],
 ['先收集小小的心願。','五種纖維各有自己的顏色。安樂、探索、羈絆、意義與成長，都是值得守護的願望。'],
 ['挑一邊發射！','星梭從左右拱門出發。今天先練習一顆，不用玩完整局。選你比較有眼緣的那個拱門吧！'],
 ['畫出星願之風。','沿著金色提示，手指畫線把球帶去碰三顆粉紅色毛絮。慢慢來，這不是趕火車比賽。'],
 ['連鎖！太厲害了！','同色毛絮接著收集會觸發連鎖。正式遊戲還有蓄星槽和願星之力；點蓄星槽放一顆，按全放一次放出目前的存球！'],
 ['最後一球上車！','正式遊戲最後十秒星願列車進站。把最後一顆星梭帶到車廂，看看乘上倍率的星光。'],
 ['毛線裡藏著秘密！','平常收滿 100 束就能編織。每顆星球的毛色、配色與花紋都不同，記得到星球圖鑑翻翻。第一隻是我的小禮物，待會帶你去領！'],
 ['噓……牠醒了。','每一隻星糰喵都有自己的花色、尾星、個性和願望。牠們不是道具喔。'],
 ['下一站，星願港！','火車會載你去初願星領第一隻星糰喵。不要把車票吃掉喔，那不是餅乾。']
];
function qiTutorialClose(){if(qiGuideFrame)cancelAnimationFrame(qiGuideFrame);qiGuideFrame=0;qiGuideState=null}
function qiGuide(){qiGuideStep(1)}
function qiGuideFinish(){qiTutorialClose();const first=!st.born&&!st.pending&&!st.onboardingStage;st.tutorialDone=true;if(first)st.onboardingStage=1;persist();closeModal();if(first)turnRoute('port',qiPortWelcome);else toast('從設定可以隨時重看祈的教學。')}
function qiGuideSkip(){qiGuideFinish()}
function qiGuideStep(step,side=0){
 qiTutorialClose();qiStep=step;let [heading,line]=qiText[step-1],content='';
 const row='<div class="qiTalk"><img class="qiSpeaker" src="'+qiAvatar+'" alt="紙片祈"><div><small>祈　✦　新手教學 '+step+'/9</small><h2>'+heading+'</h2><p>'+line+'</p></div></div>';
 if(step===1||step===2||step===5||step===7||step===8||step===9){
  content='<img class="qiGuideArt" src="'+qiArt[step]+'" alt="">'+row;
  if(step===2)content+='<div class="qiFiberLegend">'+village.fibers.map((f,i)=>missionWishBadge(i)).join('')+'</div>';
  if(step===7){content+=btn('下一句 ›','qiTutorialNext','gold',8)}
  else if(step>=8)content+=btn(step===9?'翻頁前往星願港':'下一頁',step===9?'qiTutorialSkip':'qiTutorialNext','gold',step+1);
  else content+=btn('下一句 ›','qiTutorialNext','gold',step+1)
 }else{
  content='<canvas id="qiPractice" width="400" height="350" aria-label="星梭練習板"></canvas>'+row;
  if(step===3)content+='<div class="row">'+btn('↙ 左拱門','qiTutorialLaunch','gold','0')+btn('右拱門 ↘','qiTutorialLaunch','gold','1')+'</div>';
  if(step===4)content+='<p id="qiPracticeProgress">同色毛絮 0 / 3</p>';
  if(step===6)content+='<div class="row">'+btn('發射最後一球！','qiTutorialTrain','gold')+'</div>';
 }
 content+='<button class="qiSkipLesson" data-act="qiTutorialSkip">先跳過教學</button>';
 popup(content,'qiGuideInteractive',qiTutorialClose); 
 if([3,4,6].includes(step)){qiGuideState={step,side,points:[],target:0,down:false,orb:step===4?{x:side?315:85,y:62}:null,progress:0,last:0,trainStart:0};qiPracticeDraw();
 const c=$('qiPractice');if(step===4){
  c.onpointerdown=e=>{if(!qiGuideState)return;qiGuideState.down=true;c.setPointerCapture?.(e.pointerId);qiPracticePoint(e)};
  c.onpointermove=e=>{if(qiGuideState?.down)qiPracticePoint(e)};c.onpointerup=c.onpointercancel=()=>{if(qiGuideState)qiGuideState.down=false}
 }}
}
const qiDemoTargets=[{x:125,y:145},{x:229,y:207},{x:295,y:290}];
function qiPracticePoint(e){
 const d=qiGuideState,c=$('qiPractice');if(!d||!c||d.step!==4)return;const r=c.getBoundingClientRect(),x=clamp((e.clientX-r.left)/r.width*400,10,390),y=clamp((e.clientY-r.top)/r.height*350,10,340);
 d.points.push([x,y]);if(d.points.length>25)d.points.shift();if(d.orb){d.orb.x=x;d.orb.y=y}
 const idx=qiDemoTargets.findIndex((p,i)=>i===d.target&&Math.hypot(p.x-x,p.y-y)<40);
 if(idx>=0){d.target++;fx('glass_001',.42,1+d.target*.09);$('qiPracticeProgress').textContent='同色毛絮 '+d.target+' / 3';if(d.target===3){d.down=false;qiPracticeDraw();setTimeout(()=>{if(qiGuideState===d&&qiStep===4)qiGuideStep(5)},450);return}}
 qiPracticeDraw()
}
function qiPracticeDraw(){
 const c=$('qiPractice'),d=qiGuideState;if(!c||!d)return;const g=c.getContext('2d'),W=400,H=350;g.fillStyle='#536850';g.fillRect(0,0,W,H);
 const light=g.createRadialGradient(195,100,0,195,120,310);light.addColorStop(0,'#b9be89');light.addColorStop(1,'#51694f');g.fillStyle=light;g.fillRect(0,0,W,H);
 function fill(x,y,r,col){g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fillStyle=col;g.fill()}
 for(let i=0;i<34;i++){const x=(i*83+19)%400,y=(i*121+37)%350;fill(x,y,6+i%5,'#78946b');fill(x+3,y-4,3,'#d4c8a1')}
 g.lineCap='round';g.strokeStyle='#9bc5ca';g.lineWidth=45;g.beginPath();g.moveTo(225,0);g.bezierCurveTo(56,115,334,174,172,350);g.stroke();
 function arch(x){g.fillStyle='#795239';g.beginPath();g.roundRect(x-26,15,52,72,23);g.fill();g.fillStyle='#e0a557';g.beginPath();g.roundRect(x-18,22,36,55,17);g.fill();g.fillStyle='#403342';g.beginPath();g.roundRect(x-12,33,24,44,11);g.fill();g.fillStyle='#ffe7a8';g.font='bold 22px MewlumiRound, sans-serif';g.textAlign='center';g.fillText('↓',x,54)}
 arch(70);arch(330);
 for(let i=0;i<8;i++){const x=61+(i%4)*88,y=100+Math.floor(i/4)*128;fill(x,y,11,'#a47543');fill(x,y-3,9,'#f5da98')}
 if(d.step===4){
  g.setLineDash([6,7]);g.strokeStyle='#fff2a5';g.lineWidth=3;g.beginPath();g.moveTo(d.side?315:85,62);for(const p of qiDemoTargets)g.lineTo(p.x,p.y);g.stroke();g.setLineDash([]);
  qiDemoTargets.forEach((p,i)=>{if(i<d.target){fill(p.x,p.y,14,'#ffd37d');return}fill(p.x,p.y,24,'#fff5c987');fill(p.x,p.y,16,'#fca9c1');g.fillStyle='#fffce0';g.font='bold 20px MewlumiRound, sans-serif';g.textAlign='center';g.fillText('✦',p.x,p.y+7)});
  if(d.points.length){g.strokeStyle='#ffeeb2';g.lineWidth=5;g.beginPath();d.points.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.stroke()}
 }
 if(d.step===6){
  g.fillStyle='#694a37';g.fillRect(0,298,W,8);g.fillRect(0,325,W,5);for(let j=0;j<3;j++){g.fillStyle=['#8d739d','#a47a52','#ba885e'][j];g.beginPath();g.roundRect(31+j*113,270,98,55,9);g.fill();g.fillStyle='#ffe5a9';g.font='bold 20px MewlumiRound, sans-serif';g.textAlign='center';g.fillText(['✦','2×','3×'][j],80+j*113,302)}
  if(d.trainStart){let t=Math.min(1,(performance.now()-d.trainStart)/1250);d.orb={x:70+224*t,y:63+228*t};if(t<1)qiGuideFrame=requestAnimationFrame(qiPracticeDraw);else{fx('confirmation_002',.4);setTimeout(()=>{if(qiGuideState===d)qiGuideStep(7)},400)}}
 }
 if(d.orb){fill(d.orb.x,d.orb.y,19,'#ffdf8990');fill(d.orb.x,d.orb.y,13,'#fff3ca');g.fillStyle='#e1aa49';g.textAlign='center';g.font='bold 18px MewlumiRound, sans-serif';g.fillText('✦',d.orb.x,d.orb.y+6)}
}
function qiTutorialTrain(){const d=qiGuideState;if(!d||d.step!==6||d.trainStart)return;d.trainStart=performance.now();fx('maximize_005',.5);qiPracticeDraw()}
function qiTutorialWeave(){qiGuideFinish()}


// journey.js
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
 const reduce=effectsReduced();
 setTimeout(()=>{turning=false;queueFirstChildCompanion();weave(null,phrase);mist.classList.add('leaving');setTimeout(()=>mist.remove(),reduce?40:430)},reduce?20:620)
}
function planetTravel(index,arrive){
 if(turning)return;closeModal(false);turning=true;queueFirstChildCompanion();cancelInputs();const layer=document.createElement('div');
 layer.className='planetRide';layer.setAttribute('role','status');layer.setAttribute('aria-label','列車前往'+worlds[index][0]);
 const green=index===firstPlanet?'#a7bd75':worlds[index][4];
 layer.style.setProperty('--ridePlanet',green);
 layer.innerHTML='<div class="rideStars">'+Array.from({length:22},(_,i)=>'<i style="left:'+((i*37+7)%98)+'%;top:'+((i*23+9)%97)+'%;--shine:'+(i%3+1)+'px"></i>').join('')+'</div><div class="ridePlanet"></div><div class="rideTrack"></div><img class="rideTrain" alt="" src="./assets/images/port-train.webp"><div class="rideCaption">星願列車　✦　前往 '+safe(worlds[index][0])+'</div><div class="rideFog"></div>';
 document.body.append(layer);fx('bookFlip1',.42);
 const reduce=effectsReduced();
 setTimeout(()=>{layer.classList.add('arriving');fx('glass_001',.31)},reduce?20:1140);
 setTimeout(()=>{go('pin');layer.classList.add('leaving')},reduce?50:1840);
 setTimeout(()=>{turning=false;queueFirstChildCompanion();layer.remove();syncFrames();arrive?.()},reduce?110:2450)
}


// birth.js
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
 if(!isStoryPlanet(st.world))return jump('發射心願毛球','pin','gold');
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
 popup(title('奇蹟星系','在星球收集生活纖維，每 100 束織成一球。初願星單局 12 束解鎖甜夢星；甜夢星單局 16 束解鎖幽光星。')+btn('星球圖鑑','planetDex','pill',st.world)+btn('願星技能','qiSkills','pill')+
 '<div class="worlds">'+worlds.map(([n,t,desc,a,b],i)=>btn('<i class="planetdot" style="--tint:'+b+'"></i><strong>'+n+'</strong><small>'+(i>st.unlocked?'尚未解鎖':t)+'</small><small>'+desc+'</small><small>'+(trainStatus(i,st)!=='前往 ›'?trainStatus(i,st):'最佳 '+num(st.bests[i])+(isStoryPlanet(i)?' 束':''))+'</small>','world','world '+(i===st.world?'chosen':'')+(i>st.unlocked?' dim':''),i)).join('')+'</div><p>已派送 '+st.boxes+' 箱　・　誕生 '+st.born+' 隻　・　發現 '+st.seen.toString(2).replace(/0/g,'').length+' / 9 花色</p>'+btn(st.magic?'已寫下專屬星願':st.boxes>=6?'創造專屬星糰喵':'集滿 6 枚碎片，自訂一隻星糰喵','custom','gold'),'wide')
}


// workshop.js

let weavePage='weave',weaveColor=0,weaveCatId='';
const weaveStyles='<style>.weave-tabs{display:flex;gap:9px;margin:8px 0 16px}.weave-tabs button{flex:1;min-height:44px}.weave-tabs .chosen{background:#f1d0a1;color:#65413e}.weave-board{width:min(100%,680px);margin:auto;padding:14px;border:1px dashed #c5a28c;border-radius:19px;background:#fff6e5;box-shadow:0 3px 0 #c58c6942;color:#634749}.weave-board h3{margin:9px 0 5px}.weave-board p{line-height:1.55;margin:7px 0;font-size:13px}.weave-swatches{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;margin:12px 0}.weave-swatches button{display:flex;flex-direction:column;align-items:center;gap:2px;min-width:0;min-height:51px;padding:5px;white-space:normal;border:1px solid #d9b89c;border-radius:12px;background:#fff9ec;box-shadow:none;font-size:11px;color:#624647}.weave-swatch{display:inline-block;width:17px;height:17px;border-radius:50%;background:var(--fur);border:1px solid #88695f55;box-shadow:inset 0 0 2px #fff}.weave-swatches .chosen{outline:2px solid #c88d61;background:#ffecc9}.weave-cards{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.weave-card{display:flex;min-width:0;flex-direction:column;padding:8px;align-items:center;justify-content:space-between;background:#fff9ee;border:1px solid #dfbfa5;border-radius:15px;box-shadow:0 2px 5px #89563d16;min-height:135px;text-align:center}.weave-card svg{height:51px;width:70px;max-width:80%}.weave-card b{font-size:14px}.weave-card small{font-size:11px;color:#876e68;margin:4px 0}.weave-card button{font-size:12px;min-height:40px;padding:5px 10px;width:100%;margin-top:5px}.weave-card button:disabled{opacity:.60;cursor:default}.weave-roster{display:flex;gap:6px;overflow-x:auto;padding:7px 2px}.weave-cat{min-width:82px;display:flex;align-items:center;flex-direction:column;gap:4px;background:#fff8e8;border:1px solid #ddbaa2;border-radius:12px;padding:3px 6px;color:#674949;font-size:12px}.weave-cat img{width:55px;height:55px}.weave-cat.chosen{outline:2px solid #c38a64}.weave-equipped{display:flex;align-items:center;gap:8px;padding:8px;border:1px dashed #d4b89e;background:#f9ebcd;border-radius:13px;font-size:13px}.weave-equipped svg{width:55px;height:40px}.weave-items{max-height:45vh;overflow:auto}.weave-foot{font-size:11px!important;color:#917167}.weave-room-modal .weave-board{padding:9px}.weave-room-modal .weave-items{max-height:36vh}@media(min-width:600px){.weave-swatches{grid-template-columns:repeat(6,1fr)}.weave-cards{grid-template-columns:repeat(3,minmax(0,1fr))}}</style>';
function weaveIcon(recipe,color){
 const r=typeof recipe==='string'?weaveRecipe(recipe):recipe,c=WEAVE_COLORS[color]||WEAVE_COLORS[0],f=c.hex,d=c.dark;
 let shape=r?.kind===1?'<path d="M40 27Q11 5 10 25Q3 47 40 36M44 27Q74 5 75 25Q82 47 44 36Z" fill="'+f+'"/><rect x="36" y="22" width="11" height="16" rx="5" fill="'+d+'"/>':r?.kind===2?'<ellipse cx="42" cy="27" rx="32" ry="12" fill="'+f+'"/><ellipse cx="42" cy="27" rx="23" ry="6" fill="#fff4dd"/><circle cx="42" cy="39" r="7" fill="#e4be78"/>':r?.kind===3?'<path d="M11 20Q42 5 73 20L69 31Q41 44 15 31Z" fill="'+f+'"/><path d="M36 32l-2 19 11 4 4-23M48 31l7 20 10-5-5-17" fill="'+f+'"/><path d="M34 48l10 3m10-2 10-5" stroke="'+d+'"/>':'<path d="M12 16Q42 40 72 16" fill="none" stroke="'+d+'" stroke-width="5"/><path d="M42 30l4 10 11 1-8 7 2 11-9-6-9 6 2-11-8-7 11-1Z" fill="'+f+'"/>';
 return '<svg viewBox="0 0 84 62" aria-hidden="true" stroke="'+d+'" stroke-width="1.6" stroke-linejoin="round">'+shape+'</svg>'
}
function weavePersist(w){
 if(!w)return false;const next={...st,weaving:w};if(!commitSave(next))return false;st=next;if(window.mewRoom)window.mewRoom.wear=Object.fromEntries(st.home.map(c=>[c.id,weaveAppearance(st,c.id)]));hud();return true
}
function weaveFurInventory(w){
 return '<div class="weave-swatches" aria-label="選擇編織色系">'+WEAVE_COLORS.map((c,i)=>'<button type="button" class="'+(weaveColor===i?'chosen':'')+'" data-weave-color="'+i+'" aria-pressed="'+(weaveColor===i)+'"><span class="weave-swatch" style="--fur:'+c.hex+'"></span><b>'+c.name+'</b><small>'+w.fur[i]+' 撮</small></button>').join('')+'</div>'
}
function weaveWorkshopUI(){
 const root=$('panel'),w=weavingFor(st);
 root.innerHTML=weaveStyles+title('星願編織屋','把掉落的小小毛絮，織成每天相伴的衣飾。')+'<div class="weave-tabs"><button type="button" class="gold chosen" id="weaveNewTab">編織衣飾</button><button type="button" class="pill" id="weaveBallTab">原毛球工坊</button></div><section class="weave-board"><h3>彩色毛絮袋</h3><p>小屋夥伴會自然掉毛，摸摸牠也會收集同色系的毛絮。這是衣飾專用的材料，與彈珠纖維、星塵毛球分開。</p>'+weaveFurInventory(w)+'<h3>選一個小配件</h3><div class="weave-cards">'+WEAVE_RECIPES.map(r=>{const has=w.items.some(i=>i.recipe===r.id&&i.color===weaveColor),enough=w.fur[weaveColor]>=r.cost;return '<article class="weave-card">'+weaveIcon(r,weaveColor)+'<b>'+r.name+'</b><small>'+r.cost+' 撮 · '+WEAVE_COLORS[weaveColor].name+'</small><button type="button" class="'+(has?'pill':'gold')+'" data-weave-craft="'+r.id+'" '+(has||!enough?'disabled':'')+'>'+(has?'已編好':enough?'開始編織':'毛絮不足')+'</button></article>'}).join('')+'</div><p class="weave-foot">同款同色只需編織一次；每件配件可換給不同夥伴試戴。</p><div class="row"><button type="button" id="weaveOpenWardrobe" class="gold">我的衣飾 '+w.items.length+'</button>'+jump('回小屋','home','pill')+'</div></section>';
 $('weaveBallTab').onclick=()=>{weavePage='balls';workshop()};
 root.querySelectorAll('[data-weave-color]').forEach(b=>b.onclick=()=>{weaveColor=+b.dataset.weaveColor;weaveWorkshopUI()});
 root.querySelectorAll('[data-weave-craft]').forEach(b=>b.onclick=()=>{const r=weaveRecipe(b.dataset.weaveCraft);if(!weavePersist(weaveCraft(st,r.id,weaveColor)))return toast('毛絮不夠，或已編好這款衣飾。');fx('cloth2',.68);fx('confirmation_002');toast(WEAVE_COLORS[weaveColor].name+'・'+r.name+' 完成！');weaveWorkshopUI()});
 $('weaveOpenWardrobe').onclick=()=>wardrobeRoom()
}
function wardrobeRoom(){
 // Snapshot is always read fresh. Every craft and equip runs through the same save boundary.
 const w=weavingFor(st),cats=st.home.filter(c=>!missionIsAway(c.id,st)),c=cats.find(c=>c.id===weaveCatId)||cats[0];weaveCatId=c?.id||'';
 const selected=w.items.find(i=>i.id===w.equipped[weaveCatId]);
 let html=weaveStyles+title('星願衣櫥','選一位夥伴，把毛絮編成的小衣飾穿上吧。')+'<section class="weave-board">'+(c?'<div class="weave-roster">'+cats.map(cat=>'<button type="button" data-weave-cat="'+safe(cat.id)+'" class="weave-cat '+(cat.id===c.id?'chosen':'')+'">'+portrait(cat.o,54)+'<b>'+safe(cat.name)+'</b></button>').join('')+'</div><div class="weave-equipped">'+(selected?weaveIcon(selected.recipe,selected.color)+'<span>正在穿戴：'+weaveRecipe(selected.recipe).name+'</span><button type="button" class="pill" id="weaveRemove">取下</button>':'<span>目前沒有穿戴衣飾</span>')+'</div>':'<p>先在小屋迎接一位星糰喵，再幫牠挑配件吧。</p>')+'<h3>我的編織衣飾</h3><div class="weave-cards weave-items">'+(w.items.length?w.items.map(i=>{const r=weaveRecipe(i.recipe),holder=Object.keys(w.equipped).find(k=>w.equipped[k]===i.id),own=holder&&findCat(holder);return '<article class="weave-card">'+weaveIcon(r,i.color)+'<b>'+r.name+'</b><small>'+WEAVE_COLORS[i.color].name+(own?' · '+safe(own.name):'')+'</small><button type="button" class="gold" data-weave-equip="'+safe(i.id)+'" '+(!c||selected?.id===i.id?'disabled':'')+'>'+(selected?.id===i.id?'已穿戴':'試戴')+'</button></article>'}).join(''):'<p>還沒織任何衣飾，先到編織屋做一件吧！</p>')+'</div><div class="row">'+(page==='home'?btn('回小屋看試戴','close','gold')+jump('去編織屋','yarn','pill'):jump('回小屋看試戴','home','gold')+btn('關閉','close','pill'))+'</div></section>';
 popup(html,'wide weave-room-modal');
 const root=$('modal');
 root.querySelectorAll('[data-weave-cat]').forEach(b=>b.onclick=()=>{weaveCatId=b.dataset.weaveCat;wardrobeRoom()});
 root.querySelectorAll('[data-weave-equip]').forEach(b=>b.onclick=()=>{if(weavePersist(weaveEquip(st,weaveCatId,b.dataset.weaveEquip))){fx('confirmation_002',.42);wardrobeRoom()}});
 const remove=$('weaveRemove');if(remove)remove.onclick=()=>{if(weavePersist(weaveEquip(st,weaveCatId,null)))wardrobeRoom()};
}
function workshop(){
 if(weavePage==='weave')return weaveWorkshopUI();
 legacyWorkshop();const tabs=document.createElement('div');tabs.className='weave-tabs';tabs.innerHTML=weaveStyles+'<button type="button" class="pill" id="weaveNewTab">編織衣飾</button><button type="button" class="gold chosen">原毛球工坊</button>';
 $('panel').insertBefore(tabs,$('panel').children[1]||null);$('weaveNewTab').onclick=()=>{weavePage='weave';workshop()}
}
let mixID='',knead=0;
function legacyWorkshop(){
 let c=st.home.find(z=>z.id===mixID)||st.home[0];mixID=c?.id||'';
 $('panel').innerHTML=title('毛球工坊','每 3 撮星塵毛，可以搓成 1 顆帶有夥伴配色的毛球。')+
 '<div class="bench"><div id="wool">'+icon('yarn')+'</div><div><h2>星塵毛　'+st.fluff+' 撮</h2><p>'+(st.infused?'下一球會優先選用「'+lookName(st.infused)+'」的色彩。':c?'選一位夥伴，讓新毛球帶上牠的顏色，實際配色仍受星球限制。':'小屋的夥伴會自然掉毛，摸摸牠也能獲得星塵毛。')+'</p>'+
 '<div class="row">'+st.home.map(z=>btn(portrait(z.o,66)+'<small>'+safe(z.name)+'</small>','chooseMix','tile mini '+(c===z?'chosen':''),z.id)).join('')+'</div>'+
 '<div class="row">'+(!st.balls?btn('免費手搓 '+roll+'/3','free','gold'):!st.infused&&c&&st.fluff>=3?btn('搓一搓 '+knead+'/3','rub','gold'):!st.infused?jump(c?'去摸摸牠':'去找一位夥伴',c?'home':'port','pill'):'')+jump('回彈珠檯','pin','pill')+'</div></div></div>';
 let last=null,travel=0;let wool=$('wool');wool.onpointerdown=e=>{capture(wool,e);last=[e.clientX,e.clientY]};
 wool.onpointermove=e=>{if(!last)return;travel+=Math.hypot(last[0]-e.clientX,last[1]-e.clientY);last=[e.clientX,e.clientY];if(travel>66){travel=0;rub()}};
 wool.onpointerup=wool.onpointercancel=()=>last=null;
}
function free(){
 if(st.balls)return;
 fx('cloth2',.68);roll++;if(roll>=3){roll=0;st.balls++;save();toast('搓出一顆星塵毛球！');fx('confirmation_002')}
 if(page==='pin')meter();else if(page==='box')box();else if(page==='yarn')workshop()
}
function rub(){
 if(!st.balls)return free();
 if(st.infused)return toast('先用掉已經染色的球。');
 if(st.fluff<3||!mixID)return toast('需要一位小屋夥伴與 3 撮星塵毛。');
 if(st.balls>=99)return toast('籃子已滿。');
 fx('cloth2',.68);knead++;$('wool').style.transform='rotate('+knead*80+'deg)';
 if(knead===3){knead=0;st.fluff-=3;st.balls++;st.infused={...findCat(mixID).o};save();fx('confirmation_002');toast('新毛球完成！下一球會挑選相近配色。');workshop()}
 else{let b=q('[data-act=rub]');if(b)b.textContent='搓一搓 '+knead+'/3'}
}
let selectedBox=[],wish='',jolt=0;
function box(){
 selectedBox=selectedBox.filter(id=>st.port.some(c=>c.id===id&&!isFirstChild(c)));
 $('panel').innerHTML=title('好運星願箱','選 5 隻，加入 1 顆毛球。拖曳箱內夥伴換位，點一下取出。派送得 8 顆球和 1 枚碎片。')+'<div class="packing"><div><div id="picks" class="grid small">'+catButtons(st.port.filter(c=>!isFirstChild(c)),'pick',selectedBox,'星願港還沒有夥伴。')+'</div><div class="row">'+(st.port.length<5?jump('再孵化 '+(5-st.port.length)+' 隻','pin','gold'):btn('幫我選五隻','quick','pill'))+'</div></div><div class="carton"><canvas id="parcel" width="700" height="454" aria-label="星願箱，可點已裝箱的夥伴移出"></canvas><b id="load"></b><input id="message" maxlength="64" placeholder="寫下一句祝福…" value="'+safe(wish)+'" aria-label="寫下祝福"><div class="row">'+(st.balls?btn('封箱派送','seal','gold'):btn('免費手搓 '+roll+'/3','free','gold'))+'</div></div></div>';
 $('message').oninput=e=>wish=e.target.value;updateBox();
 parcelInput()
}
function pick(id){
 if(!st.port.some(c=>c.id===id&&!isFirstChild(c)&&!missionIsAway(c.id,st)))return toast('初願之子或旅途中的夥伴不能派送。');
 let i=selectedBox.indexOf(id);if(i<0&&selectedBox.length>=5)return toast('箱子滿了，點一下可以取出。');
 if(i>=0)selectedBox.splice(i,1);else selectedBox.push(id);
 jolt=gameTime;fx('drop_002',.56,1+selectedBox.length*.05);updateBox()
}
const slotPos=[[94,91],[179,84],[257,91],[131,124],[217,124]];
function drawBox(){
 if(!$('parcel'))return;
 let g=art($('parcel'),350,227),age=gameTime-jolt,n=selectedBox.length;g.clearRect(0,0,350,227);
 oval(g,175,206,140,12,'#8c51321a');path(g,'M37 148 47 60H302L314 148Z','#b77c51','#83533d',3);
 drawCrowd(g);
 path(g,'M37 149H313L303 206H47Z',gradient(g,141,205,'#ffda96','#df9668'),'#975c44',3);
 path(g,'M37 149L16 170H167L175 149L184 170H335L313 149Z','#ffdfaa','#b67850',2);
 star(g,175,177,22,'#ffb446',5,'#fff4c6',3);if(st.balls)yarn(g,279,125,18);
}
function seal(){
 if(selectedBox.length!==5)return toast('還差 '+(5-selectedBox.length)+' 隻星糰喵。');
 if(!st.balls)return toast('先搓 1 顆毛球。');
 popup(title('確定交給宇宙毛貓神？',''+(selectedBox.some(id=>findCat(id)?.origin===-1)?'裡面有你親手編織的第一隻。':'')+'這 5 隻星糰喵會離開星願港，派送後無法取回。')+'<div class="row">'+selectedBox.map(id=>portrait(findCat(id).o,56)).join('')+'</div><p class="letter">'+safe(wish||'願你的心願，終會實現。')+'</p><div class="row">'+btn('再想想','close','pill')+btn('確認派送','deliver','gold')+'</div>')
}
function deliver(){
 if(!sendBox(selectedBox))return;let msg=wish;selectedBox=[];wish='';roll=0;fx('bookClose');box();
 popup('<canvas id="god" width="640" height="350"></canvas>'+title('第 '+st.boxes+' 份心願，已送達！','星塵毛球 +8　・　星願碎片 +1')+'<p class="letter">'+safe(msg||'你的心願，終會實現。')+'</p>'+btn(st.boxes===6?'寫下專屬星願':'看看奇蹟星系',st.boxes===6?'custom':'map','gold'));
 let g=art($('god'),320,175);kitty(g,base,151,84,57,0,-.12,false,true);path(g,'M129 126 Q148 28 171 126',null,'#995444',4);path(g,'M107 117H193V166H107Z','#efad66','#ac6254',2);star(g,150,141,17);
 for(let i=0;i<10;i++)star(g,35+i*26,54+sin(1.4*i)*38,6,'#ffd26a',4,null);
 setTimeout(()=>fx('handleCoins',.44),410)
}


// The box is a shallow paper stage. Each body is tethered to a seat and can push its neighbors.
let soft=[],pulling=null,tickBox=0;
function syncSoft(){
 let old=soft;
 soft=selectedBox.map((id,i)=>old.find(v=>v.id===id)||{id,x:slotPos[i][0],y:slotPos[i][1]-38,vx:0,vy:128,press:0,angle:0});
 for(let a of soft){a.vx+=(Math.random()-.5)*47;a.vy-=37}
 jolt=tickBox=gameTime
}
function parcelPoint(e){
 let r=$('parcel').getBoundingClientRect();return [(e.clientX-r.x)*350/r.width,(e.clientY-r.y)*227/r.height]
}
function parcelInput(){
 let el=$('parcel');pulling=null;
 el.onpointerdown=e=>{
  let [x,y]=parcelPoint(e),a=soft.slice().reverse().find(b=>Math.hypot(x-b.x,y-b.y)<43);
  if(!a)return;
  e.preventDefault();capture(el,e);pulling={a,x,y,startX:x,startY:y,moved:false};
 };
 el.onpointermove=e=>{
  if(!pulling)return;
  let [x,y]=parcelPoint(e);pulling.x=x;pulling.y=y;
  if(Math.hypot(x-pulling.startX,y-pulling.startY)>5)pulling.moved=true
 };
 el.onpointerup=el.onpointercancel=el.onlostpointercapture=e=>{
  if(!pulling)return;
  let {a,moved,x,y}=pulling;pulling=null;jolt=gameTime;
  if(e.type!=='pointerup')return;
  if(!moved||y<15||x<0||x>350){pick(a.id);return}
  let k=soft.indexOf(a),nearest=k,dist=52;
  for(let i=0;i<soft.length;i++){let d=Math.hypot(slotPos[i][0]-x,slotPos[i][1]-y);if(d<dist){dist=d;nearest=i}}
  if(nearest!==k){[selectedBox[k],selectedBox[nearest]]=[selectedBox[nearest],selectedBox[k]];syncSoft()}
  fx('drop_002',.42,.9)
 };
 for(let el of document.querySelectorAll('#picks button')){
  let start=null,ghost=null;
  el.ondragstart=e=>e.preventDefault();
  el.onpointerdown=e=>{if(e.pointerType==='touch'&&innerWidth<680)return;
   capture(el,e);start=[e.clientX,e.clientY]};
  el.onpointermove=e=>{
   if(!start)return;
   if(!ghost&&Math.hypot(start[0]-e.clientX,start[1]-e.clientY)>7){ghost=el.querySelector('img').cloneNode();ghost.className='ghost';document.body.appendChild(ghost)}
   if(ghost){ghost.style.left=e.clientX+'px';ghost.style.top=e.clientY+'px'}
  };
  el.onpointerup=el.onpointercancel=el.onlostpointercapture=e=>{
   start=null;if(!ghost)return;ghost.remove();ghost=null;
   el.dataset.drag='1';setTimeout(()=>delete el.dataset.drag,220);
   if(e.type!=='pointerup')return;
   let [x,y]=parcelPoint(e),id=el.dataset.v;
   if(x>=0&&x<=350&&y>=0&&y<=227&&!selectedBox.includes(id)){pick(id);let a=soft.find(b=>b.id===id);if(a){a.x=x;a.y=y}}
  }
 }
}
function solveBox(){
 let dt=Math.min(.065,gameTime-tickBox);tickBox=gameTime;
 let steps=Math.ceil(dt*180),h=dt/steps;
 for(let n=0;n<steps;n++){
  for(let [i,a] of soft.entries()){
   let grab=a===pulling?.a,[x,y]=slotPos[i],k=grab?368:107,d=grab?26:11;
   if(grab){x=clamp(pulling.x,62,287);y=clamp(pulling.y,46,157)}
   a.vx+=((x-a.x)*k-a.vx*d)*h;a.vy+=((y-a.y)*k-a.vy*d)*h;a.press*=1-h*16;
   a.angle+=(-a.angle+clamp(a.vx*.0017,-.4,.4))*h*10
  }
  for(let i=0;i<soft.length;i++)for(let j=0;j<i;j++){
   let a=soft[i],b=soft[j],u=a.x-b.x,v=a.y-b.y,d=Math.hypot(u,v)||1;
   if(d>88)continue;
   let amount=(88-d)*89*h;u/=d;v/=d;
   a.vx+=u*amount;b.vx-=u*amount;a.vy+=v*amount;b.vy-=v*amount;
   for(let p of [a,b])p.press+=h*(88-d)*.067
  }
  for(let a of soft){
   a.x+=a.vx*h;a.y+=a.vy*h;
   if(a.x<83||a.x>266){a.x=clamp(a.x,83,266);a.press+=Math.abs(a.vx)*.0006;a.vx*=-.34}
   if(a.y>127){a.y=127;a.vy*=-.52}if(a.y<55){a.y=55;a.vy=Math.abs(a.vy)*.6}
   a.press=clamp(a.press,0,.22)
  }
 }
}
function drawCrowd(g){
 solveBox();
 let list=soft.slice().sort((a,b)=>a.y-b.y);
 for(let a of list){
  let c=findCat(a.id);if(!c)continue;
  let v=clamp(1-a.press+a.vy*.00028,.79,1.1);
  g.save();g.translate(a.x,a.y);g.scale(v,1/v);kitty(g,c.o,0,0,48,0,a.angle+(soft.indexOf(a)%2?1:-1)*.058);g.restore()
 }
}
function updateBox(){
 let n=selectedBox.length;syncSoft();
 $('load').textContent=n+' / 5　・　擁擠度 '+(n*18+(st.balls?10:0))+'%';
 document.querySelectorAll('#picks button').forEach(b=>b.classList.toggle('chosen',selectedBox.includes(b.dataset.v)));
 drawBox()
}



// room-link.js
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


// controls.js
function click(a,v){
 let c=findCat(v);
 switch(a){
 case 'missionBoard':missionBoard(v);break;
 case 'missionFiltered':missionBoard(v,true);break;
 case 'missionDetail':missionDetail(v);break;
 case 'missionSelect':missionChoose(v);break;
 case 'missionConfirm':missionConfirm();break;
 case 'missionDispatch':missionDispatch();break;
 case 'missionLetter':missionLetter(v);break;
 case 'missionDownload':missionDownload();break;
 case 'missionCopy':missionCopyPhoto();break;
 case 'missionSharePhoto':missionSharePhoto();break;
 case 'routeHub':routeHub();break;
 case 'portTrain':portTrainMenu();break;
 case 'boardTrain':boardTrain(+v);break;
 case 'qiPortWelcome':qiPortWelcome();break;
 case 'qiFirstClaim':qiFirstClaim();break;
 case 'qiClaimNow':beginFirstWish();break;
 case 'resetProgress':resetProgressPrompt();break;
 case 'resetExport':resetExport();break;
 case 'resetCommit':resetCommit();break;
 case 'qiBirthSecret':qiBirthSecret();break;
 case 'qiSkills':qiSkillGuide();break;
 case 'qiRoom':qiRoomGuide();break;
 case 'qiRoomNext':qiRoomGuide(+v);break;
 case 'qiRoomDone':st.roomGuideSeen=true;persist();closeModal();break;
 case 'qiTutorialNext':qiGuideStep(+v);break;
 case 'qiTutorialLaunch':fx('maximize_005',.4);qiGuideStep(4,+v);break;
 case 'qiTutorialTrain':qiTutorialTrain();break;
 case 'qiTutorialWeave':qiTutorialWeave();break;
 case 'qiTutorialSkip':qiGuideSkip();break;
 case 'qiTutorialReplay':qiGuideStep(1);break;
 case 'portTouch':portTouch(v);break;
 case 'portQiTalk':portQiTalk();break;
 case 'creekSkill':creek.choose(+v);break;
 case 'creekBirth':creek.hatch();break;
 case 'creekAgain':creek.retry();break;
 case 'creekPlay':creek.resume();break;
 case 'creekHome':creek.home(v||'port');break;
 case 'creekLeave':turnHome(true,v||'port');break;
 case 'creekMenu':creek.menu();break;
 case 'turn':turnHome();break;
 case 'leave':turnHome(true);break;
 case 'more':case 'less':changeStake(a==='more'?1:-1);break;
 case 'close':closeModal();break;
 case 'fire':if(orb)settle();else launch();break;
 case 'weave':task?.();break;
 case 'pause':pauseGame();break;
 case 'party':partyView();break;
 case 'firstCat':
  if(foreign)return toast('另一個分頁已更新進度，請重新整理。');
  if(st.world===firstPlanet&&!st.born&&!st.pending&&st.port.length<10)weave(null);
  break;
 case 'basket':basketView();break;
 case 'testSupply':replenishTestStock();break;
 case 'again':closeModal();launch(.65+Math.random()*.13);break;
 case 'wind':nudge();break;
 case 'go':turnRoute(v);break;
 case 'settings':settings();break;
 case 'qiReplay':qiOpening(true);break;
 case 'hello':voice('meow7',base,true);toast('再小的心願，我也聽得見。');break;
 case 'sound':vol.mute=!vol.mute;setLevels();persist();break;
 case 'map':mapView();break;
 case 'planetDex':planetDex(+v,true);break;
 case 'world':boardTrain(+v);break;
 case 'story':story();break;
 case 'rub':rub();break;
 case 'free':free();break;
 case 'chooseMix':mixID=v;workshop();break;
 case 'profile':profile(c);break;
 case 'adopt':move(v,true);break;
 case 'return':move(v,false);break;
 case 'packNow':turnRoute('box');break;
 case 'portPack':portPack(v);break;
 case 'portHome':enterPortHome();break;
 case 'pick':pick(v);break;
 case 'quick':selectedBox=st.port.filter(c=>!isFirstChild(c)&&!missionIsAway(c.id,st)).slice(0,5).map(c=>c.id);jolt=gameTime;updateBox();fx('drop_002');break;
 case 'seal':seal();break;
 case 'deliver':deliver();break;
 case 'custom':custom();break;
 case 'make':if(st.magic||!draft||st.port.length>=10)return;draft.name=$('nick').value.trim()||draft.name;st.port.push(draft);st.magic=true;st.seen|=1<<draft.o.coat;save();turnRoute('port',()=>profile(draft));break;
 case 'share':share(c);break;
 case 'copy':case 'url':copy(a==='url');break;
 case 'import':popup(title('收下小小星願','貼上好友給你的分享碼或完整連結。')+'<textarea rows="5" id="code" placeholder="MEW1-…" aria-label="分享碼"></textarea>'+btn('拆開禮物','unbox','gold'));break;
 case 'unbox':unbox($('code').value);break;
 case 'accept':task?.();break;
 case 'rename':popup(title('取個新名字')+'<input id="nick" maxlength="12" value="'+safe(c.name)+'" aria-label="名字">'+btn('儲存','accept','gold'));task=()=>{c.name=$('nick').value.trim()||c.name;save();go(page)};break;
 case 'load':$('loadFile').click();break;
 case 'export':persist();download((TEST_BUILD?'Mewlumi-TEST-':'Mewlumi-')+new Date().toISOString().slice(0,10)+'.mewsave',JSON.stringify(st),'application/json');break;
 case 'credits':credits();break;
 case 'audition':vol.mute=false;setLevels();persist();fx('glass_001');break;
 case 'cue':fx(v,.54);break;
 case 'help':help();break;
 }
}
document.addEventListener('click',e=>{
 if(turning)return;
 let b=e.target.closest('button[data-act]');if(!b){if(e.target===$('cover'))closeModal();return}
 if(b.dataset.drag)return;if(b.id==='fire'&&e.detail>0&&performance.now()<suppressFire)return;let a=b.dataset.act;if(orb&&!['sound','fire','wind','pause','close','help','turn','leave'].includes(a))return pauseGame();
 if(!['cue','pet','rub','sound','fire','wind'].includes(a))fx('click_003',.28);
 click(a,b.dataset.v)
});
let pointers=new Map();


// play.js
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


// train-engine.js
const Engine=(()=>{
const W=420,H=690,FIELD_H=420*16/9,FIELD_UPPER=655,TOP=104,DRAIN=610,DT=1/120,DURATION=60,TRAIN_AT=50,TRAIN_Y=610,TRAIN_CAPTURE=631,FEVER_LEN=8,LANES=12,SKILL_MAX=6,TRAIN_READY=50.85,LINE_MAX=120;
const COLORS=['#70ceff','#77e3a0','#ff9ac7','#c69bff','#ffd36c'], NAMES=['安樂','探索','羈絆','意義','成長'],SKILLS=['星願磁場','穿星加速','星梭爆發','記憶連鎖','星願鼓舞'],SKILL_DESC=['吸引附近泡泡 · 藍色泡泡群','短暫穿透障礙 · 綠色泡泡群','召喚 6 顆小星梭 · 粉色泡泡群','周圍泡泡連鎖 · 紫色泡泡群','補充引導線、共鳴 · 金色泡泡群'];
const PLANETS=[
 {name:'初願星',mechanic:'移動木樁',kind:'moving',bg:'#20372f',accent:'#9ddfac',desc:'木樁會左右擺動，改變星梭彈跳路徑。',zones:[]},
 {name:'甜夢星',mechanic:'緩速雲',kind:'slow',bg:'#3a2949',accent:'#f1bce8',desc:'粉紫雲區會降低星梭速度，給你更多時間畫線。',zones:[{x:117,y:233,rx:70,ry:53},{x:290,y:425,rx:73,ry:61}]},
 {name:'幽光星',mechanic:'雙向星門',kind:'portal',bg:'#18223e',accent:'#b2a0ff',desc:'撞到紫光星門會瞬間傳送到另一端，有短暫冷卻。',zones:[{x:77,y:253,r:19},{x:343,y:414,r:19}]},
 {name:'雪眠星',mechanic:'加速冰域',kind:'ice',bg:'#1c3853',accent:'#a5e7ff',desc:'踏入冰域會加速，碰撞反彈更有彈性。',zones:[{x:130,y:301,rx:77,ry:62},{x:284,y:463,rx:76,ry:65}]},
 {name:'幻願星',mechanic:'變向風場',kind:'wind',bg:'#3a2c40',accent:'#ffcc95',desc:'兩條風帶會週期性改變方向，推動星梭左右飄移。',zones:[{y:180,h:76},{y:377,h:84}]}
];
const SOURCES=[{x:57,y:169,name:'信箱',c:2},{x:358,y:206,name:'小屋',c:0},{x:62,y:330,name:'長椅',c:2},{x:347,y:404,name:'書桌',c:4},{x:204,y:449,name:'路燈',c:3},{x:201,y:270,name:'工坊',c:1}];
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x)), len=(x,y)=>Math.hypot(x,y);
function rng(seed){let n=seed>>>0;return()=>{n=(Math.imul(n,1664525)+1013904223)>>>0;return n/4294967296}}
function projectSegment(px,py,p,q){const dx=q.x-p.x,dy=q.y-p.y,L=len(dx,dy);if(L<.0001)return {dist:len(px-p.x,py-p.y),t:0,x:p.x,y:p.y,L};const t=clamp(((px-p.x)*dx+(py-p.y)*dy)/(L*L),0,1),x=p.x+t*dx,y=p.y+t*dy;return {dist:len(px-x,py-y),t,x,y,L};}
function distanceSegment(px,py,a){return projectSegment(px,py,{x:a.x1,y:a.y1},{x:a.x2,y:a.y2}).dist}
function linePath(points,edge=DRAIN-50){
 const pts=[];let total=0;
 for(const raw of points){
  if(!raw||!Number.isFinite(raw.x)||!Number.isFinite(raw.y))continue;
  const p={x:clamp(raw.x,12,W-12),y:clamp(raw.y,TOP+12,edge)};
  if(!pts.length){pts.push(p);continue;}
  const last=pts[pts.length-1],dx=p.x-last.x,dy=p.y-last.y,d=len(dx,dy);
  if(d<1)continue;const step=Math.min(d,LINE_MAX-total);if(step<=0)break;
  pts.push({x:last.x+dx/d*step,y:last.y+dy/d*step});total+=step;
  if(total>=LINE_MAX-.0001)break;
 }
 return {points:pts,total};
}
function closestPath(px,py,a){
 let best=null,offset=0;
 for(let i=1;i<a.points.length;i++){const p=projectSegment(px,py,a.points[i-1],a.points[i]);if(!best||p.dist<best.dist)best={...p,offset:offset+p.t*p.L};offset+=p.L;}
 return best;
}
function samplePath(a,pos){
 let rem=clamp(pos,0,a.total);
 for(let i=1;i<a.points.length;i++){const p=a.points[i-1],q=a.points[i],d=len(q.x-p.x,q.y-p.y);if(rem<=d||i===a.points.length-1){const t=clamp(rem/d,0,1);return {x:p.x+(q.x-p.x)*t,y:p.y+(q.y-p.y)*t,ux:(q.x-p.x)/d,uy:(q.y-p.y)/d}}rem-=d;}
 return null;
}
function create(seed=Date.now(),companion=2,planetIndex=0){
 const planet=PLANETS[clamp(planetIndex|0,0,PLANETS.length-1)],rand=rng(seed),pegs=[];for(let r=0;r<7;r++)for(let c=0;c<5;c++){
  const x=42+c*84+(r%2?21:-3)+(rand()-.5)*29,y=145+r*62+(rand()-.5)*24;
  if(x>21&&x<W-21&&!SOURCES.some(o=>len(x-o.x,y-o.y)<31)&&!(planet.kind==='portal'&&planet.zones.some(z=>len(x-z.x,y-z.y)<41))){
   const rad=9+rand()*3, moving=planet.kind==='moving'&&((r+c)%4===1);
   pegs.push({x,y,r:rad,baseX:x,moving,amp:moving?Math.min(26,x-17,W-x-17):0,phase:rand()*6.28,rate:1.35+rand()*.7,vx:0});
  }
 }
 const s={rand,planet,planetIndex:PLANETS.indexOf(planet),envHits:0,pegs,bubbles:[],arrows:[],balls:[],time:0,running:false,finished:false,paused:false,side:'left',energy:5,regen:0,fever:0,charge:0,colors:[0,0,0,0,0],lastColor:-1,combo:0,comboTTL:0,train:false,wagons:Array(LANES).fill(1),gates:Array(LANES).fill(1),companion:clamp(companion|0,0,4),skillEnergy:0,skillsUsed:0,skillNotice:0,fx:0,clusterSeq:0,clusterPops:0,finalLaunch:false,finalSide:null,gateHits:0,brightHits:0,mul:1,landing:-1,events:[],hits:0,drawn:0,fevers:0,relaunch:0,spawn:0};
 rollGates(s);for(let i=0;i<12;i++)spawnBubble(s,true);return s;
}
// Visual birth metadata is a separate layer: do not move hitboxes, touch RNG or award extra fibre.
function bubbleBirth(s,q,kind='natural',origin=null){
 const ox=origin?.x??q.x,oy=origin?.y??q.y,dx=ox-q.x,dy=oy-q.y,k=Math.min(1,54/Math.max(1,len(dx,dy)));
 q.appearAt=s.time+(s.drainTime||0);q.appearFor=kind==='natural'?.56:kind==='cluster'?.34:.42;
 q.appearX=q.x+dx*k;q.appearY=q.y+dy*k;q.appearKind=kind;return q
}
function bubbleAppearance(s,q,reduced=false){
 const p=reduced||q.appearAt==null?1:clamp((s.time+(s.drainTime||0)-q.appearAt)/q.appearFor,0,1),u=p*p*(3-2*p);
 return {p,scale:.42+.58*u,alpha:.55+.45*u}
}
function spawnBubble(s,initial=false){
 let p,origin;for(let i=0;i<25;i++){
  const o=SOURCES[Math.floor(s.rand()*SOURCES.length)];
  const x=clamp(o.x+(s.rand()-.5)*130,24,W-24),y=clamp(o.y+(s.rand()-.5)*130,123,566);
  const c=s.rand()<.55?o.c:Math.floor(s.rand()*5);
  if(s.loom&&(y<161||y>516||(x<99&&y>298)||(x>325&&y>238&&y<426)))continue;
  if(s.planet.kind==='portal'&&s.planet.zones.some(z=>len(x-z.x,y-z.y)<z.r+15))continue;
  if(s.pegs.some(q=>len(q.x-x,q.y-y)<q.r+14)||s.bubbles.some(q=>len(q.x-x,q.y-y)<27))continue;
  p={x,y,baseX:x,baseY:y,c,phase:s.rand()*6.28,r:s.loom?15:12};origin=o;break;
 }
 if(p)s.bubbles.push(initial?p:bubbleBirth(s,p,'natural',origin));
}
function launch(s,side=s.side,echo=false,x,y,life=8){
 const left=side==='left';
 s.balls.push({x:x??(s.loom?(left?43:377):(left?19:W-19)),y:y??(s.loom?126:TOP+3),vx:(left?1:-1)*(100+s.rand()*30),vy:90,oldX:0,oldY:0,r:8,echo,life,gate:-1,rail:null,portalCD:0,envKey:'',trail:[],stuck:0,age:0,pegGap:0});
}
function start(s,side='left'){s.side=side;s.running=true;launch(s,side);}
function rollGates(s){
 if(s.reserve&&!s.reserve.closed){
  // Draw without replacement: three reserve lanes, two gold wish-energy lanes (no automatic launch).
  const lanes=Array.from({length:LANES},(_,i)=>i);
  for(let i=0;i<5;i++){const j=i+Math.floor(s.rand()*(LANES-i));[lanes[i],lanes[j]]=[lanes[j],lanes[i]]}
  s.reserve.lanes=Array(LANES).fill('normal');
  for(let i=0;i<3;i++)s.reserve.lanes[lanes[i]]='charge';
  for(let i=3;i<5;i++)s.reserve.lanes[lanes[i]]='boost';
  s.gates=s.reserve.lanes.map(x=>x==='normal'?1:3);return;
 }
 if(s.reserve)s.reserve.lanes=Array(LANES).fill('normal');
 s.gates=Array(LANES).fill(1);let count=0;while(count<3){const i=Math.floor(s.rand()*LANES);if(s.gates[i]===1){s.gates[i]=3;count++}}
}
function attachReserve(s){
 s.reserve={count:0,lanes:[],closed:false,charges:0,releases:0,spawned:0,peak:0,retired:0,signal:null};
 rollGates(s)
}
function releaseReserve(s,all=false){
 const r=s.reserve;
 if(!r||!r.count||r.closed||!s.running||s.paused||s.train||s.finished||s.time>=44)return false;
 const n=all?r.count:1,reason=all?'manual-all':'manual-one',before=r.count;
 // Debit exactly once on the input event. Queued launch never spends twice.
 r.count-=n;
 if(s.polish){
  r.signal={kind:'prepare',count:n,before,at:s.time,index:-1,reason};
  (s.releaseQueue??=[]).push({n,at:s.time+.6,index:-1,reason});return true
 }
 return burstReserve(s,n,reason,-1)
}
function burstReserve(s,n,reason,index){
 const r=s.reserve;
 // Keep eight slots available in the live-ball budget. If concurrent powers
 // have saturated it, retire only the oldest temporary echoes, never the main ball or collected fibre.
 while(s.balls.length+n+(s.balls.some(b=>!b.echo)?0:1)>26){
  const old=s.balls.filter(b=>b.echo).sort((a,b)=>b.age-a.age)[0];
  if(!old)break;s.balls=s.balls.filter(b=>b!==old);r.retired++
 }
 r.releases++;r.spawned+=n;r.signal={kind:'release',count:n,before:n,at:s.time,index,reason};
 for(let i=0;i<n;i++){
  const side=i%2?'right':'left',left=side==='left',rank=Math.floor(i/2);
  launch(s,side,true,(left?43:377)+(left?1:-1)*rank*5,126+rank*3,6);
  const b=s.balls.at(-1);b.vx=(left?1:-1)*(96+rank*29);b.vy=62+rank*25;
  b.burst=true;b.reserveEcho=true;b.dye=i%5
 }
 event(s,(reason==='final'?'末段解放':'星梭解放')+' ×'+n,W/2,TOP+84,'#ffe19c');return true
}
function closeReserve(s){
 const r=s.reserve;if(!r||r.closed)return;
 r.closed=true;r.expired=r.count;r.count=0;
 // Unused stock is not fired automatically; it expires with this round at train arrival.
 rollGates(s)
}
function reserveGate(s,index){
 const r=s.reserve;if(!r||r.closed)return;
 const type=r.lanes[index];
 if(type==='charge'){
  const before=r.count;r.count=Math.min(8,r.count+2);const n=r.count-before;
  if(n){r.charges++;r.peak=Math.max(r.peak,r.count)}
  r.signal={kind:'charge',count:n,before,at:s.time,index};
  event(s,n?'蓄星 +'+n:'蓄星已滿', (index+.5)*W/LANES,DRAIN-62,'#a8ffd1');
 }else if(type==='boost'){
  event(s,'願星加成 · 手動放球', (index+.5)*W/LANES,DRAIN-62,'#ffe19c');
 }
}
function select(s,side){s.side=side}
function manualLaunch(s,side){
 if(!s.running||s.paused||!s.train||s.finished||s.finalLaunch||s.time<TRAIN_READY||s.time>=DURATION)return false;
 s.finalLaunch=true;s.finalSide=side;s.side=side;if(s.polish)s.finalAt=s.time+.6;else launch(s,side);event(s,'最後一球！',W/2,TOP+85,'#ffe19c');return true;
}
function gateHit(s,index){
 s.gateFlash={index,kind:s.reserve?.lanes[index]||'normal',at:s.time};
 if(s.loom&&!s.reserve)Fiber.gate(s,index);
 if(s.reserve)reserveGate(s,index);
 const n=s.gates[index];s.gateHits++;if(n===3)s.brightHits++;
 s.skillEnergy=Math.min(SKILL_MAX,s.skillEnergy+n);event(s,'願星 +'+n,(index+.5)*W/LANES,DRAIN-40,n===3?'#ffd46b':'#c7d9ff');
 rollGates(s);
}
function spawnCluster(s,c,b){
 const srcs=SOURCES.filter(o=>o.c===c),source=srcs.reduce((a,o)=>Math.abs(o.y-(b.y+75))<Math.abs(a.y-(b.y+75))?o:a,srcs[0]);
 const cx0=source?(.45*source.x+.55*b.x):b.x,cy0=b.y<450?b.y+82:b.y-65;
 const candidates=[];
 for(let i=0;i<20;i++){
  const x=clamp(cx0+(s.rand()-.5)*128,46,W-46),y=clamp(cy0+(s.rand()-.5)*115,TOP+50,DRAIN-86);
  const clearance=s.pegs.reduce((m,p)=>Math.min(m,len(p.x-x,p.y-y)-p.r),100),crowding=s.bubbles.filter(q=>len(q.x-x,q.y-y)<37).length;
  candidates.push({x,y,score:clearance-.12*len(x-cx0,y-cy0)-crowding*6});
 }
 candidates.sort((a,b)=>b.score-a.score);const {x:cx,y:cy}=candidates[0],id=++s.clusterSeq,phase=s.rand()*6.28;
 // New same-color bubbles are added; never remove existing uncollected fibers.
 for(let i=0;i<7;i++){const angle=(i-1)*Math.PI/3,x=cx+(i?20*Math.cos(angle):0),y=cy+(i?20*Math.sin(angle):0);s.bubbles.push(bubbleBirth(s,{x,y,baseX:x,baseY:y,c,phase,r:10,cluster:id},'cluster',{x:cx,y:cy}));}
 event(s,NAMES[c]+'泡泡群！',cx,cy-30,COLORS[c]);
 return id;
}
function requestSkill(s){
 if(!s.running||s.paused||s.finished||s.train||s.skillEnergy<SKILL_MAX||s.skillRequested)return false;
 s.skillRequested=true;return true
}
function useSkill(s){
 const b=s.balls.find(q=>!q.echo);
 if(!s.running||s.paused||s.finished||s.train||s.skillEnergy<SKILL_MAX||!b)return false;
 s.skillEnergy=0;s.skillRequested=false;s.skillsUsed++;s.skillNotice=2.5;spawnCluster(s,s.companion,b);
 if(!s.polish)event(s,SKILLS[s.companion]+'！',W/2,TOP+66,COLORS[s.companion]);
 if(s.companion===0||s.companion===1||s.companion===3)s.fx=s.companion===1?4:5;
 else if(s.companion===2){for(let i=0,n=s.juice?Math.min(6,Math.max(0,18-s.balls.length)):6;i<n;i++){launch(s,i%2?'left':'right',true,clamp(b.x+(i-2.5)*9,10,W-10),clamp(b.y-14,TOP+10,DRAIN-20),5);const e=s.balls[s.balls.length-1];e.vx=Math.sin(i*Math.PI/3)*205;e.vy=Math.cos(i*Math.PI/3)*130;}}
 else if(s.companion===4){s.energy=5;if(s.fever>0)s.fever=Math.min(FEVER_LEN+2,s.fever+2);else charge(s,6);}
 return true;
}
function addLine(s,points){
 if(!s.running||s.finished||s.paused||s.landing>=0||(!s.fever&&s.energy<1))return false;
 const a=linePath(points,s.train?DRAIN-20:DRAIN-50);if(a.total<15||a.points.length<2)return false;
 if(!s.fever)s.energy--;s.drawn++;s.arrows.push({...a,ttl:3.5});return true;
}
function addArrow(s,x1,y1,x2,y2){return addLine(s,[{x:x1,y:y1},{x:x2,y:y2}]);}
function event(s,text,x,y,c='#fff3af'){s.events.push({text,x,y,c,ttl:1.1})}
function charge(s,n){
 if(s.fever>0)return; s.charge=Math.min(12,s.charge+n);
 if(s.charge>=12){
  s.fever=FEVER_LEN;s.charge=0;s.fevers++;
  const b=s.balls.find(b=>!b.echo);
  if(b&&!s.train&&(!s.juice||s.balls.length<17)){
   launch(s,'left',true,clamp(b.x-12,12,W-12),b.y);
   launch(s,'right',true,clamp(b.x+12,12,W-12),b.y);
  }
  event(s,'FEVER!',W/2,TOP+105,'#ffd46b');
 }
}
function takeBubble(s,q,b,quiet=false){
 const v=s.fever>0?2:1;s.colors[q.c]+=v;if(s.loom)Fiber.collect(s,q,b,v);
 const diff=q.c!==s.lastColor;s.combo=s.comboTTL>0?s.combo+1:1;s.comboTTL=3.6;s.lastColor=q.c;
 if(!quiet)event(s,'+'+v+' '+NAMES[q.c]+(s.combo>1?' · '+s.combo+'連':''),q.x,q.y,COLORS[q.c]);
 charge(s,diff?1:0);
}
function popBubble(s,q,b,direct=true){
 if(!s.bubbles.includes(q))return 0;
 const group=q.cluster?s.bubbles.filter(p=>p.cluster===q.cluster):[q];
 const set=new Set(group);s.bubbles=s.bubbles.filter(p=>!set.has(p));
 const before=s.colors[q.c];for(const p of group)takeBubble(s,p,b,group.length>1);
 if(direct&&s.juice)chainContact(s,q,b);
 if(group.length>1){s.clusterPops++;event(s,'+'+(s.colors[q.c]-before)+' '+NAMES[q.c]+'！',q.x,q.y,COLORS[q.c]);}
 return group.length;
}
// A direct main-ball contact counts once, even if a companion collects a whole cluster.
function chainContact(s,q,b){
 const j=s.juice;
 if(!j||s.train||b.echo)return;
 if(!j.streakTTL||b.guideColor!==q.c){b.guideColor=q.c;b.guideCount=0}
 b.guideCount++;
 j.streak=Math.min(3,b.guideCount);j.streakColor=q.c;j.streakTTL=1.35;
 if(b.guideCount<3)return;
 b.guideCount=0;j.streak=0;
 const before=s.colors[q.c],near=s.bubbles.filter(p=>p.c===q.c&&len(p.x-q.x,p.y-q.y)<190).slice(0,12);
 // Only actual, uncollected same-colour targets are removed; no recursive chain.
 let hits=0;
 for(const p of near){if(!s.bubbles.includes(p))continue;const g=p.cluster?s.bubbles.filter(k=>k.cluster===p.cluster):[p];
  const set=new Set(g);s.bubbles=s.bubbles.filter(k=>!set.has(k));for(const k of g)takeBubble(s,k,b,true);hits+=g.length
 }
 // A small guaranteed fibre echo means success feels rewarding even in an empty neighbourhood.
 for(let i=0;i<3;i++)takeBubble(s,{x:q.x+(i-1)*8,y:q.y,c:q.c},b,true);
 j.chains++;j.chainPops+=hits;j.banner={text:'同色共鳴  ＋'+(s.colors[q.c]-before),color:COLORS[q.c],x:q.x,y:q.y,ttl:1.7};
 event(s,'同色連鎖 ×'+(hits+3),q.x,q.y,COLORS[q.c]);charge(s,3)
}
function routePosition(s,b){
 const preferredX=clamp(b?.x??210,70,350),preferredY=(b?.y??170)<410?clamp((b?.y??170)+60,205,420):300;
 let best=null;
 for(let i=0;i<44;i++){
  const x=clamp(preferredX+(s.rand()-.5)*190,73,347),y=clamp(preferredY+(s.rand()-.5)*130,207,463);
  // A readable short diagonal or gentle arc fits within the existing 120-unit guide length.
  const ax=(s.rand()>.5?1:-1)*(.64+s.rand()*.21),ay=.62;
  const pts=[{x:x-34*ax,y:y-34*ay},{x,y},{x:x+34*ax,y:y+34*ay}];
  const gap=Math.min(...pts.map(p=>Math.min(75,...s.pegs.map(k=>len(p.x-k.x,p.y-k.y)-k.r),...s.bubbles.map(k=>len(p.x-k.x,p.y-k.y)-k.r))));
  const score=gap-.12*len(x-preferredX,y-preferredY);
  if(!best||score>best.score)best={pts,score};
 }
 return best.pts
}
function spawnRoute(s,b){
 const j=s.juice;if(!j||s.train)return false;
 const c=Math.floor(s.rand()*5),id=++j.routeID,pts=routePosition(s,b);
 for(const p of pts)s.bubbles.push(bubbleBirth(s,{...p,baseX:p.x,baseY:p.y,c,phase:id,r:13,route:id,expires:s.time+9},'route',b));
 // Two nearby same-colour neighbours visibly await the chain.
 const p=pts[1];
 for(const side of [-1,1]){
  const x=clamp(p.x+side*78,22,W-22),y=clamp(p.y+side*15,170,516);
  if(!s.bubbles.some(q=>len(x-q.x,y-q.y)<25))s.bubbles.push(bubbleBirth(s,{x,y,baseX:x,baseY:y,c,phase:id,r:12,chainNeighbour:true,expires:s.time+9},'route',p))
 }
 j.nextRoute=s.time+5.5;return true
}
function spawnKnot(s,b){
 const j=s.juice;if(!j||s.train||j.knot||!b)return false;
 const X=clamp(b.x,45,W-45),Y=b.y<420?clamp(b.y+78,200,474):285;
 let best=null;
 for(let i=0;i<38;i++){
  const x=clamp(X+(s.rand()-.5)*130,40,W-40),y=clamp(Y+(s.rand()-.5)*100,185,510);
  const gap=Math.min(60,...s.pegs.map(p=>len(x-p.x,y-p.y)-p.r),...s.bubbles.map(p=>len(x-p.x,y-p.y)-p.r));
  const score=gap-.25*len(x-X,y-Y);
  if(!best||score>best.score)best={x,y,score};
 }
 j.knot={x:best.x,y:best.y,r:21,expires:s.time+8};j.nextKnot=s.time+10.5;return true
}
function hitKnot(s,b){
 const j=s.juice,k=j?.knot;
 if(!k||b.echo||s.train||s.balls.length>=18||len(b.x-k.x,b.y-k.y)>k.r+b.r)return false;
 j.knot=null;j.bursts++;
 const n=Math.min(7,Math.max(0,18-s.balls.length));
 for(let i=0;i<n;i++){
  const a=i*Math.PI*2/7;
  launch(s,i%2?'right':'left',true,clamp(k.x+Math.cos(a)*12,12,W-12),clamp(k.y+Math.sin(a)*12,TOP+12,DRAIN-18),5.5);
  const e=s.balls.at(-1);e.vx=Math.cos(a)*200;e.vy=Math.sin(a)*160-45;e.burst=true;e.dye=i%5;
 }
 j.spawned+=n;j.banner={text:'星梭分裂！  ＋'+n+' 球',color:'#ffdb87',x:k.x,y:k.y,ttl:1.7};
 // Spawn the reward target nearby; the balls themselves still determine what is collected.
 spawnCluster(s,Math.floor(s.rand()*5),b);
 event(s,'星梭分裂！',k.x,k.y,'#ffe19c');charge(s,4);return true
}
function updateJuice(s,dt){
 const j=s.juice;if(!j||s.train)return;
 j.streakTTL=Math.max(0,j.streakTTL-dt);if(!j.streakTTL)j.streak=0;
 if(j.banner){j.banner.ttl-=dt;if(j.banner.ttl<=0)j.banner=null}
 s.bubbles=s.bubbles.filter(q=>!q.expires||q.expires>s.time);
 if(j.knot&&j.knot.expires<=s.time)j.knot=null;
 const b=s.balls.find(q=>!q.echo);
 if(b&&s.time>=j.nextRoute&&!s.bubbles.some(q=>q.route))spawnRoute(s,b);
 if(b&&s.time>=j.nextKnot&&!j.knot)spawnKnot(s,b)
}
// Small optional encounter. Independent random stream preserves the existing
// placement and reward RNG. Only the main, still-running star shuttle is eligible.
const mouseEligible=b=>!!(b&&!b.echo&&b.gate<0&&b.y<DRAIN-43&&b.age>=.2);
function attachMouse(s,seed){
 const random=rng((seed^0x7a91ce35)>>>0),planned=random()<.25,side=random()<.5?-1:1;
 s.mouse={status:planned?'waiting':'done',spawnAt:10+random()*21,side,x:side<0?76:344,y:side<0?405:323,deadline:0,changedAt:0,stolen:0};return s.mouse
}
function shooMouse(s){
 const m=s.mouse;if(!m||m.status!=='active'||!s.running||s.paused||s.train||s.finished||s.time>=m.deadline)return false;
 m.status='shoo';m.changedAt=s.time;return true
}
function tickMouse(s){
 const m=s.mouse;if(!m||m.status==='done')return;
 if(s.train||s.finished||s.time>=44){m.status='done';return}
 if(m.status==='waiting'){
  if(s.time>35){m.status='done';return}
  if(s.time>=m.spawnAt&&s.balls.some(mouseEligible)){m.status='active';m.changedAt=s.time;m.deadline=s.time+3.8}
  return
 }
 if(m.status==='active'&&s.time>=m.deadline){
  const i=s.balls.findIndex(mouseEligible);
  if(i>=0){const b=s.balls[i];m.stolen=1;m.stolenX=b.x;m.stolenY=b.y;s.balls.splice(i,1);s.relaunch=s.polish?.6:.23;s.dropToy=null;m.status='stolen'}
  else m.status='retreated';
  m.changedAt=s.time;
 }else if(['shoo','stolen','retreated'].includes(m.status)&&s.time-m.changedAt>=.85)m.status='done'
}
function beginTrain(s){
 if(s.train)return;if(s.mouse)s.mouse.status='done';if(s.reserve){s.reserve.closed=true;s.reserve.count=0;s.reserve.signal=null}s.train=true;s.skillRequested=false;s.releaseQueue=[];s.finalAt=null;if(s.juice){s.juice.knot=null;s.juice.banner=null;s.juice.streak=0;s.bubbles=s.bubbles.filter(q=>!q.route&&!q.chainNeighbour)}s.balls=[];s.arrows=[];s.relaunch=0;s.fever=0;s.fx=0;s.finalLaunch=false;
 let a=Math.floor(s.rand()*LANES),b=(a+1+Math.floor(s.rand()*(LANES-1)))%LANES;
 s.wagons[a]=3;s.wagons[b]=5;
 event(s,'星願列車到站！',W/2,DRAIN-50,'#ffe6a0');
}
function finish(s,index=-1){
 if(s.finished)return;if(s.mouse)s.mouse.status='done';s.finished=true;s.running=false;s.landing=index;s.mul=index>=0?s.wagons[index]:1;
 s.balls=[];s.arrows=[];
}
function windDirection(s,index=0){return (Math.floor(s.time/2.8)+index)%2===0?1:-1;}
function environment(s,b){
 const p=s.planet;
 if(p.kind==='slow'||p.kind==='ice'){
  const inside=p.zones.some(z=>((b.x-z.x)/z.rx)**2+((b.y-z.y)/z.ry)**2<1);
  if(inside)return {key:p.kind,scale:p.kind==='slow'?.48:1.35,ax:0};
 }
 if(p.kind==='wind'){
  const i=p.zones.findIndex(z=>b.y>=z.y&&b.y<=z.y+z.h);
  if(i>=0)return {key:'wind'+i,scale:1,ax:windDirection(s,i)*235};
 }
 return {key:'',scale:1,ax:0};
}
function moveObstacles(s){if(s.planet.kind!=='moving')return;for(const p of s.pegs)if(p.moving){p.x=p.baseX+Math.sin(s.time*p.rate+p.phase)*p.amp;p.vx=Math.cos(s.time*p.rate+p.phase)*p.amp*p.rate;}}
function tryPortal(s,b){
 if(s.planet.kind!=='portal'||b.portalCD>0||b.rail||b.gate>=0)return false;
 const portals=s.planet.zones,i=portals.findIndex(p=>len(b.x-p.x,b.y-p.y)<p.r+b.r*.5);
 if(i<0)return false;const dst=portals[1-i];b.x=dst.x;b.y=dst.y+dst.r+b.r+8;b.vy=clamp(Math.abs(b.vy),80,240);b.portalCD=1.35;b.trail=[];s.envHits++;
 event(s,'星門傳送！',dst.x,dst.y,'#c8b4ff');return true;
}
function update(s,dt){
 if(!s.running||s.paused||s.finished)return;
 // Keep the displayed clock at 00:00, but honour the final launch and let the existing ball drain.
 const remaining=Math.max(0,DURATION-s.time);
 s.time=Math.min(DURATION,s.time+dt);
 if(s.reserve&&s.time>=DURATION)s.drainTime=(s.drainTime||0)+Math.max(0,dt-remaining);
 const simNow=s.time+(s.drainTime||0);
 if(s.polish&&s.releaseQueue?.length){for(const q of s.releaseQueue.filter(q=>q.at<=s.time))burstReserve(s,q.n,q.reason,q.index);s.releaseQueue=s.releaseQueue.filter(q=>q.at>s.time)}
 if(s.polish&&s.finalAt!=null&&simNow>=s.finalAt){s.finalAt=null;launch(s,s.finalSide)}
 if(s.reserve&&s.time>=44-1e-8&&s.time<TRAIN_AT)closeReserve(s);if(s.time>=TRAIN_AT)beginTrain(s);tickMouse(s);moveObstacles(s);
 if(s.time>=DURATION&&(!s.reserve||(!s.finalLaunch||s.finalAt==null&&!s.balls.some(b=>!b.echo)))){finish(s,s.landing);return}
 if(s.gateVisuals?.length)s.gateVisuals=s.gateVisuals.filter(v=>simNow-v.at<.4);
 if(s.landing>=0)return;
 s.skillNotice=Math.max(0,s.skillNotice-dt);if(s.fever>0)s.fever=Math.max(0,s.fever-dt);s.fx=Math.max(0,s.fx-dt);for(const b of s.balls)if(b.echo)b.life-=dt;s.balls=s.balls.filter(b=>!b.echo||b.life>0);
 s.regen+=dt;if(s.regen>=1.45){s.regen-=1.45;s.energy=Math.min(5,s.energy+1)}
 s.comboTTL=Math.max(0,s.comboTTL-dt);if(!s.comboTTL)s.combo=0;
 for(const a of s.arrows)a.ttl-=dt;s.arrows=s.arrows.filter(a=>a.ttl>0);
 for(const e of s.events){e.ttl-=dt;e.y-=dt*24}s.events=s.events.filter(e=>e.ttl>0);
 updateJuice(s,dt);
 s.spawn+=dt;if(s.spawn>(s.loom?1.4:.72)){s.spawn=0;if(s.bubbles.length<(s.loom?7:12))spawnBubble(s)}
 for(const q of s.bubbles){q.x=q.baseX+Math.sin(s.time*1.6+q.phase)*4;q.y=q.baseY+Math.cos(s.time*1.2+q.phase)*5}
 for(const b of [...s.balls]){
  if(!s.balls.includes(b))continue;

  b.age+=dt;b.oldX=b.x;b.oldY=b.y;b.portalCD=Math.max(0,b.portalCD-dt);
  const env=environment(s,b),step=dt*env.scale;
  if(!b.echo&&env.key&&b.envKey!==env.key){s.envHits++;if(env.key==='slow')event(s,'緩速',b.x,b.y,'#f1bce8');else if(env.key==='ice')event(s,'冰域加速',b.x,b.y,'#b0ebff');else if(env.key.startsWith('wind'))event(s,'星風',b.x,b.y,'#ffd3a0');}
  b.envKey=env.key;
  if(b.rail){
   const tangent=samplePath(b.rail.path,b.rail.pos);const travel=tangent?clamp(280+115*tangent.uy,165,330):280;
   b.rail.pos=Math.min(b.rail.path.total,b.rail.pos+travel*step);const p=samplePath(b.rail.path,b.rail.pos);
   if(p){b.x=p.x;b.y=p.y;b.vx=p.ux*travel;b.vy=p.uy<0?Math.max(-135,p.uy*travel):p.uy*travel;}
   if(b.rail.pos>=b.rail.path.total-.0001)b.rail=null;
  }else{
  b.vy+=380*step;b.vx+=env.ax*step;
  if(s.polish&&!s.train&&b.gate<0){
   let nearest=null,best=Infinity;for(const q of s.bubbles){const d=len(q.x-b.x,q.y-b.y),range=b.r+q.r+15;if(d<range&&d>0.01&&d<best){best=d;nearest=q}}
   if(nearest){const a=110*clamp((b.r+nearest.r+15-best)/15,0,1);b.vx+=(nearest.x-b.x)/best*a*step;b.vy+=(nearest.y-b.y)/best*a*step}
  }
  const speed=len(b.vx,b.vy),max=env.key==='ice'?410:(s.fever?365:330);if(speed>max){b.vx*=max/speed;b.vy*=max/speed}
  b.x+=b.vx*step;b.y+=b.vy*step;
  if(b.x<b.r){b.x=b.r;b.vx=Math.abs(b.vx)*.94}
  if(b.x>W-b.r){b.x=W-b.r;b.vx=-Math.abs(b.vx)*.94}
  if(b.y<TOP+b.r){b.y=TOP+b.r;b.vy=Math.abs(b.vy)}
  b.escape=Math.max(0,(b.escape||0)-dt);
  if(!b.escape)for(const p of s.pegs){
   if(!b.echo&&s.companion===1&&s.fx>0)break;
   const dx=b.x-p.x,dy=b.y-p.y,d=len(dx,dy),r=b.r+p.r;
   if(d<r){
    const nx=d>.0001?dx/d:0,ny=d>.0001?dy/d:-1,dot=(b.vx-(p.vx||0))*nx+b.vy*ny;
    b.x=p.x+nx*(r+.2);b.y=p.y+ny*(r+.2);
    if(dot<0){const rebound=env.key==='ice'?2.02:1.86;b.vx-=rebound*dot*nx;b.vy-=rebound*dot*ny;b.vx+=(s.rand()-.5)*19;if(p.moving&&!b.echo){s.envHits++;event(s,'移動木樁',b.x,b.y,'#b4e5a2');}}
   }
  }
  tryPortal(s,b);
  if(!b.echo)for(let i=s.arrows.length-1;i>=0;i--){
   const a=s.arrows[i],hit=closestPath(b.x,b.y,a);
   if(hit&&hit.dist<b.r+8&&b.gate<0){
    b.rail={path:a,pos:hit.offset};b.x=hit.x;b.y=hit.y;
    s.arrows.splice(i,1);s.hits++;event(s,'沿線滑行！',b.x,b.y,'#a8fff5');charge(s,3);break;
   }
  }
  } // free fall / line-follow branch
  if(s.juice)hitKnot(s,b);
  for(const q of [...s.bubbles]){
   if(!s.bubbles.includes(q))continue;
   if(len(b.x-q.x,b.y-q.y)<b.r+q.r+(!b.echo&&s.companion===0&&s.fx>0?65:0)){
    const n=popBubble(s,q,b);
    if(n&&!b.echo&&s.companion===3&&s.fx>0){
     const near=s.bubbles.filter(p=>len(p.x-q.x,p.y-q.y)<83).slice(0,7);
     let count=0;for(const p of near)count+=popBubble(s,p,b,false);
     if(count)event(s,'連鎖 ×'+(count+n),q.x,q.y,'#d4a5ff');
    }
   }
  }
  if(!s.train&&b.y>DRAIN-43){
   if(b.gate<0)b.gate=clamp(Math.floor(b.x/(W/LANES)),0,LANES-1);
   const gx=(b.gate+.5)*W/LANES;b.x+=(gx-b.x)*Math.min(1,dt*23);b.vx=0;b.vy=Math.max(105,b.vy);
  }
  // The illustrated wagon mouth is at y=610, with its seat at y=631.
  // Lock the lane at the mouth; do not settle until the ball is inside the wagon.
  if(s.train&&s.reserve&&!b.echo&&b.y>=DRAIN){
   if(b.gate<0)b.gate=clamp(Math.floor(b.x/(W/LANES)),0,LANES-1);
   const gx=(b.gate+.5)*W/LANES;b.x+=(gx-b.x)*Math.min(1,dt*23);b.rail=null;b.vx=0;b.vy=Math.max(105,b.vy)
  }
  if(b.y>(s.train&&s.reserve&&!b.echo?TRAIN_CAPTURE:DRAIN)){
   // A visual tail only: the ball is removed and scored exactly as before.
   (s.gateVisuals??=[]).push({x:b.x,y:b.y,index:b.gate>=0?b.gate:clamp(Math.floor(b.x/(W/LANES)),0,LANES-1),train:s.train,echo:b.echo,at:simNow});
   if(s.gateVisuals.length>24)s.gateVisuals.shift();
   s.balls=s.balls.filter(q=>q!==b);
   if(!b.echo){
    const ix=b.gate>=0?b.gate:clamp(Math.floor(b.x/(W/LANES)),0,LANES-1);
    if(s.train){if(s.finalLaunch&&s.time>=TRAIN_READY){if(!s.loom||s.reserve){s.gateFlash={index:ix,kind:'train',at:s.time};finish(s,ix);}
     else{s.landing=ix;s.mul=s.wagons[ix];s.arrows=[];s.events=[]}
     break;}}
    else{if(s.polish)s.dropToy={x:b.x,y:542,at:s.time};gateHit(s,ix);s.relaunch=s.polish?.6:s.skillEnergy>=SKILL_MAX?0:.23;}
   }
  }
  if(!s.finished&&s.balls.includes(b)){
   if(len(b.vx,b.vy)<32)b.stuck+=dt;else b.stuck=0;
   // Detect repeated rebounds in a small pocket even when speed never drops.
   if(!b.anchor||b.rail||len(b.x-b.anchor.x,b.y-b.anchor.y)>38)b.anchor={x:b.x,y:b.y,t:simNow};
   if(!b.rail&&simNow-b.anchor.t>1.6){
    b.anchor=null;b.vx=b.x<W/2?120:-120;b.vy=160;b.escape=.42;b.stuck=0;
   }
   if(!b.rail&&(b.stuck>.6||b.age>13)){b.vx=(s.rand()<.5?-1:1)*145;b.vy=140;b.stuck=0;b.age=0;}
   if(!b.trail.length||len(b.x-b.trail[0].x,b.y-b.trail[0].y)>10){b.trail.unshift({x:b.x,y:b.y});b.trail.length=Math.min(b.trail.length,10)}
  }
 }
 if(!s.finished&&!s.train&&!s.balls.some(b=>!b.echo)){s.relaunch-=dt;if(s.relaunch<=0)launch(s,s.side)}
 if(!s.finished&&!s.train&&s.skillEnergy>=SKILL_MAX&&(!(s.polish&&s.reserve)||s.skillRequested))useSkill(s);
}
return {W,H,FIELD_H,FIELD_UPPER,TOP,DRAIN,TRAIN_CAPTURE,DT,DURATION,TRAIN_AT,TRAIN_READY,LANES,SKILL_MAX,LINE_MAX,COLORS,NAMES,SKILLS,SKILL_DESC,PLANETS,SOURCES,bubbleBirth,bubbleAppearance,environment,moveObstacles,windDirection,tryPortal,create,start,attachReserve,releaseReserve,closeReserve,select,manualLaunch,requestSkill,useSkill,gateHit,addArrow,addLine,linePath,closestPath,samplePath,spawnCluster,popBubble,update,launch,finish,beginTrain,attachMouse,shooMouse,tickMouse,mouseEligible,distanceSegment,takeBubble,charge,spawnRoute,spawnKnot,hitKnot,chainContact};
})();


// fiber.js
// The automatic spinning shelf runs concurrently with Engine.time.
const Fiber=(()=>{
 const goal=20;
 const count=a=>a.reduce((p,n)=>p+n,0);
 const limit=x=>Math.min(1,Math.max(0,x));
 function attach(s,seed,reserve=false){
  s.juice={nextRoute:.35,nextKnot:3.2,routeID:0,streak:0,streakColor:0,streakTTL:0,chains:0,chainPops:0,bursts:0,spawned:0,knot:null,banner:null};
  const random=stream(seed^0x492b183),l=s.loom={
   random,rounds:0,applied:0,bonus:[0,0,0,0,0],pending:[],
   pushes:0,lastFever:0,board:null,flashes:[],age:0,cycles:0,chains:0,peak:0,notice:0,lastBonus:0
  };
  // The six balls on the edge are the six potential rewards, independent of animation.
  l.stock=Array.from({length:27},()=>Math.floor(random()*5));
  s.pegs=s.pegs.filter(q=>q.y>167&&q.y<525&&
    !(q.x<103&&q.y>432)&&!(q.x<97&&q.y>284&&q.y<385)&&
    !(q.x>324&&q.y>321&&q.y<429)&&!(q.x>362&&q.y>228&&q.y<310));
  
  if(reserve)Engine.attachReserve(s);
  s.bubbles=[];
  const first=[[90,199,2],[330,199,0],[208,225,1],[140,334,4],[298,338,3],[179,487,2],[319,466,0]];
  for(let [x,y,c] of first){
   let best=-Infinity,X=x,Y=y;
   for(let j=0;j<26;j++){
    const a=x+(random()-.5)*64,b=y+(random()-.5)*50;
    let gap=Math.min(65,...[...s.pegs,...s.bubbles,...(s.planet.kind==='portal'?s.planet.zones:[])].map(q=>Math.hypot(q.x-a,q.y-b)));
    let score=gap-.38*Math.hypot(x-a,y-b);
    if(score>best){X=a;Y=b;best=score}
   }
   s.bubbles.push({x:X,y:Y,baseX:X,baseY:Y,c,phase:random()*6.28,r:15})
  }
 }
 function collect(s,q,b,n){
  const l=s.loom;
  if(!l)return;
  l.flashes.push({x:q.x,y:q.y,c:q.c,born:s.time});
  if(l.flashes.length>16)l.flashes.shift();
  b.dye=q.c;
  if(s.reserve)return; // active reservoir credits only real collected fibre
  for(let k=0;k<n;k++)l.pending.push({color:q.c,gate:-1})
 }
 function gate(s,index){
  if(!s.loom)return;
  const l=s.loom;
  for(const v of l.pending)if(v.gate<0)v.gate=index;
 }
 function checkpoint(s){
  const l=s.loom;
  if(s.reserve||!l||l.board||!l.pending.length||(!s.running&&!s.finished))return false;
  if(!s.finished&&!s.train&&l.pending.length<4&&l.age<2.5&&s.fevers===l.lastFever)return false;
  const fever=s.fever>0||s.fevers>l.lastFever;
  const list=l.pending.splice(0);
  for(const q of list)if(q.gate<0)q.gate=Math.max(0,Math.min(11,Math.floor((s.balls[0]?.x??210)/35)));
  l.rounds++;l.lastFever=s.fevers;l.age=0;
  const drops=[];
  for(const q of list){
   const other=drops.length<6?null:drops.find(a=>a.color===q.color);
   if(other)other.n++;else drops.push({...q,n:1})
  }
  // A single reward allocation per cycle. The edge of the shelf always moves down.
  const n=Math.min(6,(fever?4:2)+Math.floor(l.random()*3));
  const off=[0,1,2,3,4,5].slice(0,n);
  l.board={fever,drops,clock:0,phase:'drop',off,stock:l.stock.slice(),bonus:n,start:0};
  return true
 }
 function passed(s){return (s.receipt?.total??0)>=goal}
 function advance(s,dt){
  const l=s.loom;if(!l||s.reserve)return '';
  l.age+=dt;l.notice=Math.max(0,l.notice-dt);
  if(!l.board&&checkpoint(s))return 'drop';
  const b=l.board;if(!b)return '';
  b.clock+=dt;
  if(b.phase==='drop'&&b.clock>(b.fever?.38:.65)){
   b.phase='push';b.clock=0;return 'push'
  }
  if(b.phase==='push'&&b.clock>(b.fever?.42:.70)){
   for(const i of b.off){const c=b.stock[i];l.bonus[c]++;s.colors[c]++}
   l.pushes++;l.lastBonus=b.bonus;l.peak=Math.max(l.peak,b.bonus);l.notice=1.2;
   const keep=b.stock.filter((_,i)=>!b.off.includes(i));
   // The collected wool enters the rear of the existing shelf. Preserve all paid bonuses.
   const added=b.drops.flatMap(q=>Array(q.n).fill(q.color));
   l.stock=[...keep,...added].slice(0,27);
   while(l.stock.length<27)l.stock.push(Math.floor(l.random()*5));
   b.phase='spool';b.clock=0;return 'award'
  }
  if(b.phase==='spool'&&b.clock>(b.fever?.55:.80)){l.board=null;return 'end'}
  return ''
 }
 return {goal,count,passed,attach,collect,gate,checkpoint,advance}
})();


// spinning.js
// Mewlumi • The First Wish | 9:16 | All coordinates are in book-space.
function spinningBook(canvas,assets,surface){
 const g=canvas.getContext('2d'), W=276,H=276*16/9, {PI,sin,cos,pow,sqrt}=Math, tau=PI*2
 const mix=(a,b,u)=>a+(b-a)*u, sat=x=>Math.min(1,Math.max(0,x)), sm=x=>sat(x)**2*(3-2*sat(x))
 const colors=['#9eb1d9','#bdc18a','#ef9aa8','#ba9ac9','#ffbf70']
 let t=0,seed=47832,state,age,ink,soft
 const rand=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296)
 const phase=(a,b)=>sm((t-a)/(b-a)),pulse=(a,b,c,d)=>phase(a,b)*(1-phase(c,d))
 const alpha=(v,fn)=>{if(v<=0)return;g.save();g.globalAlpha*=Math.min(1,v);fn();g.restore()}
 function pose(x,y,angle,scale,fn){
  g.save();g.translate(x,y);if(angle)g.rotate(angle);if(scale!==1)g.scale(scale,scale);fn();g.restore()
 }
 function draw(name,x,y,w,h){
  const a=assets[name];h=h||w*a.height/a.width;g.drawImage(a,x-w/2,y-h/2,w,h)
 }
 const shadow=(strength,dy=4,blur=6)=>{
  g.shadowColor='rgba(52,25,36,'+strength+')';g.shadowOffsetY=dy*canvas.width/W;g.shadowBlur=blur*canvas.width/W
 }
 const halos={}
 function light(x,y,w,h,c,op=1){
  if(op<.001)return
  if(!halos[c]){
   const e=surface(256),b=e.getContext('2d'),f=b.createRadialGradient(128,128,0,128,128,128)
   for(const [v,a] of [[0,'ff'],[.16,'ce'],[.45,'64'],[.73,'19'],[1,'00']])f.addColorStop(v,c+a)
   b.fillStyle=f;b.fillRect(0,0,256,256);halos[c]=e
  }
  const o=g.globalAlpha;g.globalAlpha=o*sat(op);g.drawImage(halos[c],x-w,y-h,2*w,2*h);g.globalAlpha=o
 }
 function spark(x,y,r,o,col='#ffe6b5',a=0){
  if(o<=.01)return
  light(x,y,r*3.4,r*3.4,col,.38*o)
  pose(x,y,a,1,()=>{
   const v=g.globalAlpha;g.globalAlpha*=sat(o);g.fillStyle=col
   g.beginPath();g.moveTo(0,-r*1.35);g.quadraticCurveTo(.1*r,-.07*r,r,0);g.quadraticCurveTo(.1*r,.07*r,0,1.35*r);g.quadraticCurveTo(-.1*r,.07*r,-r,0);g.quadraticCurveTo(-.1*r,-.07*r,0,-1.35*r);g.fill();g.globalAlpha=v
  })
 }
 function stroke(points,color,width){
  g.strokeStyle=color;g.lineWidth=width;g.beginPath();g.moveTo(...points[0])
  for(let j=1;j<points.length;j++)g.lineTo(...points[j]);g.stroke()
 }
 const motes=Array.from({length:116},()=>[rand(),rand(),rand(),rand()])
 function backdrop(){
  g.drawImage(assets.stage,0,0,W,491)
  pose(218,90,age*.48-.08,1,()=>{shadow(.32,1.6,1.4);draw('sails',0,0,56)})
  g.save();g.globalCompositeOperation='lighter'
  for(let [x,y,r] of [[96,103,27],[218,121,20],[189,140,11],[156,53,10],[173,79,6]]){
   light(x,y,r,r,'#ffbf68',.21+.09*sin(t*2+x))
  }
  spark(156,53,5,.46+.38*sin(2.9*t),'#fff0c6')
  spark(189,141,4,.45+.37*cos(2.2*t),'#fff0c6')
  for(const [a,b,c,d] of motes.slice(0,35)){
   let x=9+a*257+5*sin(age*.7+c*10),y=425-(b*380+age*(3+7*d))%380
   let o=(.5+.5*cos(8*b+age*(1+a*2)))*.55
   light(x,y,.75+c*1.28,.75+c*1.28,'#ffdc97',o)
  }
  g.restore()
 }
 // Project the actual felt texture onto a rotating sphere, with a soft, hairy limb.
 const N=matchMedia('(pointer:coarse)').matches?192:288,ball=surface(N),ctx=ball.getContext('2d'),map=surface(600),mc=map.getContext('2d')
 mc.drawImage(assets.wool,0,0,600,600)
 const pixels=mc.getImageData(0,0,600,600).data,img=ctx.createImageData(N,N),out=img.data
 const X=new Float32Array(N*N),Y=new Float32Array(N*N),Z=new Float32Array(N*N),shade=new Float32Array(N*N)
 for(let i=0;i<N*N;i++){
  const x=(i%N+.5-N*.5)/(N*.485),y=(((i/N)|0)+.5-N*.5)/(N*.485),rr=x*x+y*y
  if(rr>1.058)continue
  X[i]=x;Y[i]=y;Z[i]=sqrt(Math.max(0,1-rr))
  out[4*i+3]=255*sat((1.035+rand()*.022-rr)*10)
  shade[i]=.90+.108*Z[i]-.064*x-.086*y
 }
 const original=pixels.slice(),pile=surface(520),pg=pile.getContext('2d'),stones=[]
 let prepared
 for(let i=0;i<5;i++){
  const a=surface(200),b=a.getContext('2d')
  b.drawImage(assets.stone,0,0,200,200)
  b.globalCompositeOperation='source-atop';b.fillStyle=Engine.COLORS[i]+'ca';b.fillRect(0,0,200,200)
  stones.push(a)
 }
 function prepare(weights){
  prepared=weights
  // Tint both the hemispherical texture and the loose bundle with the weighted yarn.
  const rgb=Engine.COLORS.map(c=>[1,3,5].map(j=>parseInt(c.slice(j,j+2),16)))
  const avg=rgb[0].map((_,j)=>rgb.reduce((a,v,i)=>a+v[j]*weights[i]/100,0))
  const strength=Math.min(1,Math.max(...weights)*.012-.24)
  function dye(data,src){
   for(let k=0;k<src.length;k+=4){
    let lum=(src[k]+2*src[k+1]+src[k+2])*.25
    for(let ch=0;ch<3;ch++)data[k+ch]=mix(src[k+ch],lum*avg[ch]/181,strength)
   }
  }
  dye(pixels,original)
  pg.clearRect(0,0,520,520);pg.drawImage(assets.pile,0,0,520,296)
  const pi=pg.getImageData(0,0,520,296);dye(pi.data,pi.data);pg.putImageData(pi,0,0)
 }
 function globe(angle,roll){
  const c=cos(angle),s=sin(angle),v=cos(roll),u=sin(roll)
  for(let i=0;i<N*N;i++){
   const k=i*4;if(!out[k+3])continue
   const x=X[i],y=Y[i],z=Z[i],U=c*x+s*y,V=(c*y-s*x)*v+u*z
   const j=4*((300+U*254|0)+(300+V*254|0)*600),l=shade[i]
   out[k]=pixels[j]*l;out[k+1]=pixels[j+1]*l;out[k+2]=pixels[j+2]*l
  }
  ctx.putImageData(img,0,0)
 }
 function yarn(x,y,r,angle,roll,pink){
  if(r<1)return
  globe(angle,roll)
  g.drawImage(ball,x-r*1.03,y-r*1.03,2.06*r,2.06*r)
  pose(x,y,angle,1,()=>{
   for(let j=0;j<175;j++){
    const a=j*2.4+.33*cos(j*12),w=sin(j*33),v=.04+.165*sin(j*18)
    g.beginPath();g.moveTo(cos(a)*r*.93,sin(a)*r*.93)
    g.quadraticCurveTo(cos(a+v)*r*(1.07+w*.13),sin(a+v)*r*(1.07+w*.13),cos(a+.15+v*.4)*r*.95,sin(a+.15+v*.4)*r*.95)
    g.lineWidth=.10+(.5+.5*w)*.22;g.strokeStyle='#fff2d64b';g.stroke()
   }
  })
  g.save();g.globalCompositeOperation='lighter'
  light(x-r*.30,y-r*.45,r*.8,r*.75,'#ffdab4',.10)
  light(x+4,y+8,r*1.31,r*1.25,ink,pink*.36)
  light(x,y,r*.58,r*.57,soft,.05+pink*.11)
  g.restore()
 }
 // Each roving contains fine strands that travel with the winding motion.
 function rope(point,radius,colour,id,phase=0){
  const n=36,points=[],normal=[]
  for(let j=0;j<=n;j++)points.push(point(j/n))
  for(let j=0;j<=n;j++){
   const a=points[Math.max(0,j-1)],b=points[Math.min(n,j+1)],l=Math.hypot(b[1]-a[1],b[0]-a[0])||.1
   normal.push([(a[1]-b[1])/l,(b[0]-a[0])/l])
  }
  stroke(points,'#53333621',radius*1.9)
  stroke(points,colour+'17',radius*2.34)
  stroke(points,colour+'65',radius*1.26)
  let nFib=24
  for(let h=0;h<nFib;h++){
   const a=h*.771+id*33,ct=cos(a*17),fibre=[]
   for(let j=0;j<=n;j++){
    const f=j/n,z=sin(3*f+a+phase)*(.61+.34*ct)+sin(j*.89+a*2+phase)*.14+sin(j*3.7+a)*.105+.07*sin(j*1.45+a)
    const off=radius*z*(h%4===0?1.98:1.18)
    fibre.push([points[j][0]+off*normal[j][0],points[j][1]+off*normal[j][1]])
   }
   stroke(fibre,h%5===0?'#fff5da80':h%3===0?'#60354644':colour+'a7',h%4===0?.16:.32+.13*ct)
  }
 }
 const cords=[['blue',44,191,11,23],['sage',92,159,6,26],['rose',143,149,0,25],['lilac',195,172,-7,21],['gold',238,201,-12,19]]
 function spin(){
  const drop=phase(.1,1.75)
  for(const [i,[id,x,y,dx,dy]] of cords.entries()){
   const h=age*1.72+i*1.5,exit=phase(2.18+.06*i,2.97+.055*i)
   const ax=x+3.8*sin(h*.72),ay=y+5*cos(h)-12*(1-drop)-260*exit
   const rx=ax+dx,ry=ay+dy-2
   const endY=mix(ry+28,365-12*cos(i),phase(.03*i,1.14+.1*i)),scale=sat((endY-ry)/130)
   if(state.weights[i])alpha(phase(-.04,.22)* (1-phase(2.34+.07*i,2.93+.075*i)),()=>{
    rope(f=>{
     let q=mix(phase(2.25+i*.07,2.79+i*.07),1,f),u=sm(q)
     return [mix(rx,78+30*i,u)+scale*sin(PI*q)*(11*sin(q*6-h*1.3)+6*sin(q*12+h*.71)),mix(ry,endY,q)]
    },Math.min(12,2+Math.sqrt(state.weights[i])),colors[i],i,-2*age)
   })
   alpha((state.weights[i]?1:.46)*(1-phase(2.46+.06*i,3.08+.055*i)),()=>{
    pose(ax,ay,.076*sin(h),1,()=>{shadow(.45);draw(id,0,-.8,assets[id].width/4)})
    if(t<2.72)light(ax-4,ay-14,18,18,'#ffdd99',.12+.08*sin(h))
   })
  }
 }
 function hand(id,x,y,angle,px,py){
  const a=assets[id],w=a.width/4,h=a.height/4
  pose(x+px,y+py,angle,1,()=>{shadow(.44,5,5);g.drawImage(a,-px,-py,w,h)})
 }
 function gather(){
  const hold=phase(2.52,3.21),turn=phase(3.48,4.04),out=phase(3.89,4.29),wind=phase(3.81,4.25)
  const x=181+7*cos(6*t)-30*turn,y=246+30*turn+5*sin(5*t)+54*(1-phase(3.11,3.48))
  alpha(pulse(2.96,3.27,4.05,4.3),()=>{
   for(const i of [4,3,1,0,2]){
    if(!state.weights[i])continue
    rope(f=>{
     const a=5.8*f+t*3.3+i*1.26,r=3+sin(PI*f)*12+14*f*f
     return [mix(mix(x+5,85+10*i,sm(f))+cos(a)*r,138+cos(a+wind*5)*21,wind),mix(mix(mix(342,y-6,hold),369,f)+sin(a)*6,354+18*sin(a+wind*5),wind)]
    },6,colors[i],i,t*2)
   }
  })
  if(t<4.65){
   hand('gatherL',-26-158*(1-hold+out)+12*turn,199+8*sin(t*5)-6*turn,.11*sin(t*4),84,60)
   hand('gatherR',x-30+174*(1-hold+out),y-62-22*out,-.09*sin(t*5),78,41)
  }
 }
 function wrapping(x,y){
  const q=phase(4.18,4.68),release=phase(5.85,6.64),gap=129*(1-q+release),wipe=sin(7*t)
  hand('wrapL',-41-gap+mix(0,x-138,q),y-91+wipe*9,-.09+.095*wipe,62,77)
  hand('wrapR',166+gap+mix(0,x-138,q),y-77-wipe*9,.025+.092*wipe,81,82)
 }
 function wheel(x,y){
  const spin=phase(6.71,7.08),collapse=phase(8.85,9.48)
  const end=state.sectors.find(b=>b.i===state.win)?.mid??-PI/2
  const theta=sat((t-7.08)/1.69)
  const a=-PI/2+(tau*2+end+PI/2)*(1-(1-theta)**2.12)
  const radius=104+10*(1-phase(6.6,7.18))-13*collapse
  alpha(pulse(6.55,7.08,8.73,9.32),()=>{
   for(const {i,mid,span} of state.sectors){
    const at=mid-.18*(1-spin),shade=Engine.COLORS[i],half=span*.5
    const hot=state.win===i&&theta>.94
    for(let r=-7;r<=7;r++){
     let pts=[],n=Math.ceil(12+span*12)
     for(let j=0;j<=n;j++){
      const f=j/n,th=at+(f-.5)*(span-Math.min(.042,span*.055))+Math.min(.013,half*.029)*r/7,R=radius+r*(.74+.24*sin(PI*f))
      pts.push([x+R*cos(th),y+R*sin(th)])
     }
     stroke(pts,shade+(hot?'ff':'d3'),hot?2:1.45)
     stroke(pts,r%3===0?'#fff8e589':'#ffebb03d',.33)
    }
   }
  })
  const sx=x+radius*cos(a)*(1-collapse),sy=y+radius*sin(a)*(1-collapse)
  alpha(pulse(6.59,7.05,9.12,9.46),()=>{
   const b=phase(8.38,8.77)
   g.save();g.globalCompositeOperation='lighter'
   for(let i=0;i<15;i++){
    const d=a-i*.045*(1-b),size=13-i*.7
    light(x+radius*cos(d),y+radius*sin(d),size,size,'#ffeec4',(1-b)*(1-i/15)*.26)
   }
   light(sx,sy,39,39,ink,.5);g.restore()
   pose(sx,sy,a+.76,.69+.28*b-.51*collapse,()=>g.drawImage(stones[b>.5?state.win:state.sectors.find(k=>((a+PI/2)%tau)<k.mid+k.span/2+PI/2)?.i??state.win],-29,-29,58,58))
   light(sx,sy,24,24,'#ffeed8',.16+.21*b)
   const flare=pulse(8.37,8.67,8.72,9.18)
   for(let i=0;i<9;i++){
    const r=19+15*flare,th=2*PI*i/9
    spark(sx+r*cos(th),sy+r*sin(th),i%3===0?4:1.8,flare,'#ffedbd',th)
   }
  })
 }
 function pet(x,y){
  const enter=phase(9.25,9.98),leave=phase(11.23,11.97)
  const across=pulse(9.87,10.37,10.39,10.82)+pulse(10.80,11.26,11.29,11.78)
  const touch=pulse(9.75,9.99,10.34,10.62)+pulse(10.66,10.92,11.23,11.51)
  const move=state.mode==='pet'&&state.touch,handX=move?state.touch.x:x-4-31*across,handY=move?state.touch.y:y-46+touch*7
  const X=mix(x-17-31*across,handX-31,move?.77:0)+195*(1-enter+leave),Y=mix(y-117+7*touch+6*across,handY-74,move?.61:0)-24*(1-enter+leave)
  hand('stroke',X,Y,-.11+.12*across,120,62)
  light(X+39,Y+72,34,20,soft,touch*.31)
  for(let j=0;j<7;j++){
   const a=j*.874,r=19+(t*60+j*5)%26
   spark(X+36+r*cos(a),Y+62+r*.66*sin(a),1+sin(j+2*t)*.8,touch*.75,'#fff1b7')
  }
 }
 // Curved bundles of illuminated wool move in front of and behind the animal.
 const wisps=Array.from({length:6},(_,j)=>Array.from({length:20},()=>[rand()*6.28,rand()*2-1,rand(),rand()]))
 function veil(front,amount){
  if(amount<.01)return
  alpha(amount,()=>{
   g.globalCompositeOperation=front?'lighter':'source-over'
   for(let l=front?3:0;l<(front?6:3);l++){
    const sign=l%2===0?1:-1
    const path=(f,w,b=0)=>{
     const a=t*1.87+f*6.1*sign+l*4.3,phase=f*9+t*1.6-l
     return [138+(sin(a)*19+167*cos(f*PI))*sign+3*w*cos(a*2),
      314-156*f+sin(phase)*17+12*cos(a*1.42)+l%3*64+w*(17+7*cos(a))+3*sin(b+f*8.6+t*2.3)]
    }
    const amp=front?.55:1
    for(let h=0;h<=42;h++){
     const [x,y]=path(h/42,0)
     light(x,y,42,33,ink,(front?.018:.056)*amp)
    }
    for(const [k,w,a,b] of wisps[l]){
     const p=[]
     for(let i=0;i<=68;i++)p.push(path(i/68,w+.12*sin(i*.24+k+t),k))
     stroke(p,a>.7?soft+'14':ink+'09',(.46+2.37*b)*amp)
    }
   }
  })
 }
 function magic(amount){
  if(amount<.005)return
  g.save();g.globalCompositeOperation='lighter'
  for(let i=0;i<motes.length;i++){
   const [a,b,c,d]=motes[i],u=(a+t*(.20+.17*b))%1,ang=b*tau+u*3.1*(c>.35?1:-1),r=40+49*u+40*d
   const x=138+cos(ang)*r,y=383-222*u+sin(ang)*30
   const op=amount*pow(sin(u*PI),.72)*(.45+.55*cos(t*4+71*d)**2)
   if(i%9===0)spark(x,y,1.3+d*2.6,op,'#ffebbd',ang)
   else light(x,y,.7+1.7*c,.7+1.7*c,i%3?soft:'#fff9e6',op)
  }
  g.restore()
 }
 function render(s){
  state=s;t=s.at;age=s.age
  ink=Engine.COLORS[s.win]||'#ff92b1';soft=Engine.COLORS[s.win]||'#ffb3ca'
  if(prepared!==s.weights)prepare(s.weights)
  g.setTransform(canvas.width/W,0,0,canvas.height/H,0,0)
  g.lineJoin='round';g.lineCap='round'
  g.save()
  // A slow dolly follows the yarn rising out of the basket.
  const zoom=1.013+.038*phase(0,4.18)-.045*phase(5.82,7.62)+.086*phase(8.75,12.25)-.06*phase(12.66,14.33)+.036*phase(15.32,18)
  g.translate(138,280);g.scale(zoom,zoom);g.translate(-138,-280)
  backdrop()
  const lifted=phase(5.8,6.98),wrap=pulse(3.9,4.62,5.6,6.3),pat=pulse(9.74,10.08,10.23,10.57)+pulse(10.64,10.99,11.13,11.56)
  const x=138+6*wrap*sin(7*t+.9)+lifted*2*sin(age*1.76),y=332-68*lifted+34*(1-phase(3.91,4.88))+lifted*sin(age*3.53)*4.4+pat*5
  const orb=s.mode==='roll'?sm((t-3.40)/2.43):phase(3.66,4.82),pick=phase(8.6,9.41),bliss=.29*pick+.29*phase(9.98,10.44)+.27*phase(10.92,11.43)+.31*phase(11.5,12.34)
  const r=13+54*orb+2*wrap*sin(7*t)+2*sin(t*5)*pick
  const fog=pulse(10.3,12.45,13.1,14.71),dust=.38*pulse(.22,1.15,3.05,4.22)+.36*pulse(5.82,7.28,9.26,10.23)+.87*pulse(9.68,12.42,13.8,16.4)
  light(138,379,110,58,'#592d36',.56*(1-lifted*.61))
  g.save();g.globalCompositeOperation='lighter'
  light(138,376,123,56,ink,.11+.21*lifted+.28*bliss*(1-phase(12.75,14.6)))
  light(138,370,71,24,'#ffe4bc',.12+pulse(6,8,8.47,10.21)*.27)
  g.restore()
  if(t<3.41)spin()
  if(t<4.86){
   light(138,349,76,48,'#ffbc86',.29*pulse(3.72,4.03,4.11,4.55))
   const growth=phase(.54,2.39),tighten=phase(3.74,4.66)
   alpha(phase(.52,1.47)*(1-tighten),()=>pose(138,378-growth*17,tighten*.58,.43+.56*growth-.42*tighten,()=>g.drawImage(pile,0,0,520,296,-97.5,-55.5,195,111)))
   if(t>2.43)gather()
  }
  veil(false,fog);
  const aura=bliss*pulse(8.73,9.23,12.44,12.85)
  light(x,y,124,125,ink,.52*aura)
  if(t>3.63 && t<12.99){
   alpha(phase(3.63,4.17)*(1-phase(12.33,12.99)),()=>{
    let angle=.10*sin(2.1*age)*lifted-4.3+tau*3*(s.shown??1)+.3*wrap*sin(7*t)+.17*lifted*sin(2*t)-.08*pat
    yarn(x,y,r,angle,-.47*sin(t*6)*wrap+.19*sin(1.99*t)*lifted,aura)
    if(s.mode==='roll'){
     const n=Math.max(1,Math.floor(s.shown*24)),frac=s.shown*24%1;
     for(let i=0;i<=n;i++){
      const q=(i===n?frac:1),a=i*2.399+s.shown*2.1,rr=r*(.78+.20*sin(i*1.2)**2),col=colors[i%5];
      if(!s.weights[i%5])continue;
      const pts=Array.from({length:33},(_,j)=>{const th=j/32*tau*q,xx=rr*cos(th),yy=rr*.48*sin(th);return [x+xx*cos(a)-yy*sin(a),y+xx*sin(a)+yy*cos(a)]});
      stroke(pts,col+'9b',1.8);stroke(pts,'#fff2d765',.45)
     }
    }
   })
  }
  if(t>3.87&&t<6.65)wrapping(x,y)
  if(t>6.5&&t<9.48)wheel(x,y)
  if(t>9.56&&t<12)alpha(Math.min(1,s.pet*6),()=>pet(x,y))
  if(t>9.4&&t<12.98){light(x,y,100,100,ink,.18+.5*s.pet);pose(x,y-12,.15*sin(age),.56+.15*s.pet,()=>g.drawImage(stones[s.win],-29,-29,58,58))}
  g.drawImage(assets.rim,0,367,276,120)
  veil(true,fog)
  magic(dust)
  g.restore()
  hints(s)
 }
 function hints(s){
  if(s.mode==='roll'&&s.at>1.6&&!s.wind){
   const a=age*1.9,point=f=>[138+76*cos(f),352+45*sin(f)]
   alpha(phase(1.6,1.94)*.95,()=>{
    const trail=Array.from({length:52},(_,j)=>point(a-2.4+j*2.4/51))
    g.save();g.setLineDash([1.8,4]);stroke(trail,'#fff4d1',1.35);g.restore()
    const [x,y]=point(a)
    spark(x,y,6.2,1,'#ffe2a3',a*.28)
    light(x,y,16,16,'#fff0bf',.65)
   })
  }
 }
 return render
}


// cascade.js
// The waterfall, bridge, forest and wood grain are baked once from the film's layers.
// All moving parts and collisions remain live. The slide reveals the same 12 gates.
function makeCascade(sheet,ground,brush,label,birthArt){
 const pink='#ffc3d1',gold='#ffda85',cream='#fff2cf',colors=['#84ccff','#c4ec81','#ff839f','#c9a1fe','#ffcb60'];
 const ease=v=>sm(sat(v));
 let spin,book,top,board;
 function cut(name){
  const [x,y,w,h]=feltAtlas[name],c=document.createElement('canvas');c.width=w;c.height=h;
  c.getContext('2d').drawImage(sheet,x,y,w,h,0,0,w,h);return c
 }
 function pic(g,name,x,y,w,a=0,h=0){
  const [u,v,b,d]=feltAtlas[name];h=h||Math.abs(w)*d/b;
  g.save();g.translate(x,y);if(a)g.rotate(a);if(w<0)g.scale(-1,1);
  g.drawImage(sheet,u,v,b,d,-Math.abs(w)/2,-h/2,Math.abs(w),h);g.restore()
 }
 function cache(seed){
  const piece=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
  top=piece(1008,1536);const g=art(top,420,640);
  g.drawImage(ground,0,-70,420,1740);
  const r=stream(seed+147);
  for(let i=0;i<2;i++){
   pic(g,'leaves',i*302+57,-2,i?-166:166);
   pic(g,'flower',i?395:20,62,31,.23);
  }
  board={mill:291+Math.floor(14*r()),house:124+18*r(),left:r()>.5};
  g.shadowColor='#27121c82';g.shadowBlur=8;g.shadowOffsetY=6;
  pic(g,'hut',board.house,119,108);pic(g,'mill',board.mill,126,71);
  pic(g,'grove',board.mill+3,162,92);
  pic(g,'lamp',389,271,40);glow(g,389,251,40,'#ffd56492');
  if(board.left){pic(g,'mail',36,353,72);pic(g,'mailtrail',87,375,43);pic(g,'bench',372,391,88);pic(g,'threads',348,406,49)}
  else{pic(g,'mail',382,389,-72);pic(g,'mailtrail',330,409,-44);pic(g,'bench',40,345,85);pic(g,'threads',16,362,47)}
  pic(g,'flower',28,432,23);pic(g,'flower',389,454,29)
 }
 function backdrop(g,y){
  g.drawImage(ground,0,-70-y,420,1740);
  if(y<640)g.drawImage(top,0,-y,420,640)
 }
 function scene(g,t){
  pic(g,'sails',board.mill,106,68,t*.88);
  glow(g,board.house-1,128,42,'#ffb14a66')
 }
 function bubble(g,c,x,y,r){
  glow(g,x,y,r*1.7,colors[c]+'47');
  if(c<3)pic(g,'bubble'+c,x,y,r*2.31);
  else{
   brush(g,'shell',x,y,r*2.18);
   pic(g,'w'+c,x,y,r*1.25,.17);
   brush(g,'shine',x-r*.39,y-r*.55,r*.82)
  }
 }
 function paintDrops(g,s,t){
  for(const {x,y,c,born} of s.loom.flashes){
   const a=(s.time-born)/.66;
   if(a<0||a>1)continue;
   g.save();g.globalCompositeOperation='lighter';g.globalAlpha=1-a;
   glow(g,x,y,50,colors[c]+'8e');
   for(let j=0;j<10;j++){
    const k=j*2.4+x,d=(.41+.56*Math.sin(j*29)**2)*55*Math.sqrt(a);
    const X=x+d*Math.cos(k),Y=y+d*Math.sin(k);
    glow(g,X,Y,6,colors[c]);brush(g,'twinkle',X,Y,4+j%3*3,0,t)
   }
   g.restore()
  }
 }
 function puff(g,i,x,y,r,rot=0){
  if(r<.5)return;
  g.save();g.translate(x,y);
  oval(g,0,r*.52,r*1.06,.61*r,'#36132955');
  g.beginPath();g.arc(0,0,r,0,Math.PI*2);g.clip();
  pic(g,'w'+i,0,0,r*[2.3,2.6,2.25,3.16,2.32][i],rot);
  glow(g,-r*.2,-r*.7,r,colors[i]+'30');g.restore()
 }
 const reelX=i=>48+81*i;
 function spools(g,b,t,wind){
  for(let i=0;i<5;i++){
   const x=reelX(i),progress=ease((wind-.28-i*.054)/.9),col=colors[i];
   pic(g,'reel'+i,x,1537,78);
   if(!wind)continue;
   const u=ease((wind-.08)/.41)*(1-ease((wind-1.35)/.52));
   g.save();g.globalAlpha=u;
   const [u0,v0]=feltAtlas['rope'+i];
   for(let j=0;j<86;j++){
    const f=j/86,pos=x+Math.sin(t*6+i+f*9)*9*Math.sin(f*PI);
    const y0=Math.floor(((86-j)*3+t*72+i*10)%68);
    g.drawImage(sheet,u0+14,v0+175+y0,40,9,pos-9,1240+j*3,18,4.1)
   }
   for(let j=0;j<20;j++)brush(g,'twinkle',x+Math.sin(j+t*5)*12,1240+(j*51+t*223)%255,3+j%4);
   pic(g,'cap'+i,x,1405,57);
   g.beginPath();
   for(let j=0;j<60;j++)g.lineTo(x+Math.cos(j*.18+t*8+i)*32,1408+j*1.48+Math.sin(j*.18+t*8+i)*10);
   g.strokeStyle='#ffe58f';g.lineWidth=2;g.stroke();
   glow(g,x,1496,44,col+'b0');g.restore();
   const n=b.off.filter(j=>b.stock[j]===i).length;
   if(n&&progress>.1)label(g,'+'+n,x,1450-progress*28,23,cream)
  }
 }
 // Fixed lower shelf: wool drops, moving press and reels are visible throughout the round.
 function inlineTray(g,s,t){
  const l=s.loom,b=l.board,fever=s.fever>0||b?.fever;
  g.save();g.translate(0,690);g.beginPath();g.rect(0,0,420,210);g.clip();
  g.drawImage(ground,0,-980,420,1740);
  g.fillStyle='#453229c9';g.fillRect(0,0,420,210);
  const active=b?.phase==='push',spool=b?.phase==='spool';
  const drive=active?ease(b.clock/(b.fever?.42:.70)):spool?1-ease(b.clock/.45):.14+.12*Math.sin(t*(fever?9:4));
  if(fever){glow(g,210,70,150,'#ffad514b');label(g,'FEVER  ·  紡紗加速',210,15,17,gold)}
  else label(g,'星願紡紗機  ·  自動推進',210,15,15,cream);
  const py=36+drive*24;
  pic(g,'press',210,py,420,0,37);
  const stock=b?.stock||l.stock,off=b?.off||[];
  for(let n=26;n>=0;n--){
   const front=n<6,j=n-6,row=front?0:1+Math.floor(j/7),col=front?n:j%7;
   const pick=off.indexOf(n),fall=spool&&pick>=0?ease((b.clock-pick*.026)/.40):0;
   if(fall>=1)continue;
   const x=mix((front?50+64*col:42+56*col)+3*Math.sin(n*14),reelX(stock[n]),fall);
   const y=135-row*24+drive*(front&&pick>=0?17:12)+38*fall;
   puff(g,stock[n],x,y,(front?19:17)*(1-fall),drive*.9+Math.sin(n*25));
   if(fall>0)glow(g,x,y,22,colors[stock[n]]+'a0')
  }
  if(b?.phase==='drop')for(let j=0;j<b.drops.length;j++){
   const q=b.drops[j],u=ease((b.clock-j*.025)/.40),x=mix(q.gate*35+17.5,40+(j%7)*55,u);
   if(u>0){puff(g,q.color,x,21+u*57,10+u*5,u);if(q.n>1)label(g,'×'+q.n,x,24+u*57,12)}
  }
  for(let i=0;i<5;i++){
   const x=reelX(i);pic(g,'reel'+i,x,184,51,0,39);
   if(spool&&off.some(n=>stock[n]===i)){
    glow(g,x,180,30,colors[i]+'99');brush(g,'twinkle',x,160,14);
    label(g,'+'+off.filter(n=>stock[n]===i).length,x,160,15,gold)
   }
  }
  if(l.notice>0){glow(g,210,145,68,'#ffc76b60');label(g,'毛絮 ＋'+l.lastBonus+' 點',210,146,20,gold)}
  else if(s.finished)label(g,'收尾中…',210,146,16,gold);
  g.restore()
 }
 function weaving(ctx,s){
  const w=s.loom.winding;
  if(!spin){
   const assets={...birthArt};
   for(const name in feltAtlas)if(name.startsWith('book'))assets[name.slice(4)]=cut(name);
   const canvas=n=>{const c=document.createElement('canvas');c.width=c.height=n;return c};
   const n=matchMedia('(pointer:coarse)').matches?360:576;book=canvas(n);book.height=Math.round(n*16/9);
   spin=spinningBook(book,assets,canvas)
  }
  spin(w);
  ctx.drawImage(book,0,0,420,747);
  if(w.mode==='newborn'){label(ctx,'嗨，'+w.name+'！',210,51,25,cream);return}
  label(ctx,w.mode==='pet'?'牠快醒囉！':'編織心願',210,51,25,cream);
  label(ctx,'毛線球 · '+village.cost+' 束',210,81,16,gold);
  label(ctx,w.mode==='pet'?'撫摸毛線球 '+Math.round(100*w.pet)+'%':w.mode==='choose'?'點毛線球，看你的願望石':w.mode==='birth'?'牠快醒囉！':w.mode==='wheel'||w.mode==='rise'?'':w.wind?'捲毛線  '+Math.round(100*w.shown)+'%':'畫圈捲毛線',210,708,19,cream);
  if(w.mode==='pet')label(ctx,Engine.NAMES[w.win]+'願望石',210,115,17,Engine.COLORS[w.win]);
  label(ctx,'保留  ›',363,40,14,gold);
  if(w.mode==='pet')glow(ctx,210,360,105,Engine.COLORS[w.win]+Math.round(30+w.pet*120).toString(16).padStart(2,'0'))
 }
 return {pic,scene,cache,backdrop,paintDrops,bubble,inlineTray,weaving}
}


// creek-art.js
function companionThrowPose(drop,side,time){
 const age=time-drop.at,play=age>=0&&age<.595;
 if(!play)return {play:false,age,x:52};
 const travel=sm(sat(age/.19)),back=sm(sat((age-.30)/.30));
 const x=mix(mix(52,clamp(drop.x,52,368),travel),52,back);
 const grab=sm(sat(age/.24)),throwP=sm(sat((age-.31)/.285)),throwX=side==='left'?43:377;
 return {play,age,x,grab,throwP,bx:age<.31?mix(drop.x,x+15,grab):mix(drop.x+15,throwX,throwP),by:age<.31?mix(drop.y??542,518,grab):mix(518,126,throwP)-64*Math.sin(Math.PI*throwP)}
}
// Scenery is cached on a second canvas. Coordinates, collisions and clock belong to Engine.
function creekArt(){
 const fiber=new Image(),ground=new Image(),image=new Image(),bg=$('valley'),cv=$('current'),smallMotion={get matches(){return effectsReduced()}};
 const cream='#fff0d2',gold='#ffda91',mist='#e5d9e7',palette=['#b7e2f9','#c1e5bc','#ffc6ca','#e0c9ff','#ffe1a4'];
 let feltCached=false,k=1,portX=32,ready=false,levelHeight=Engine.FIELD_H,upperHeight=Engine.FIELD_UPPER;
 const brush=(g,id,x,y,w,h,angle=0,alpha=1)=>{
  const [u,v,a,b]=creekFrames[id];h=h||Math.abs(w)*b/a;
  if(alpha!==1||angle||w<0){
   g.save();g.translate(x,y);g.rotate(angle);g.globalAlpha*=alpha;
   if(w<0)g.scale(-1,1);
   g.drawImage(image,u,v,a,b,-Math.abs(w)/2,-h/2,Math.abs(w),h);g.restore()
  }else g.drawImage(image,u,v,a,b,x-w/2,y-h/2,w,h)
 };
 function stamp(id){
  const [x,y,w,h]=creekFrames[id],c=document.createElement('canvas');c.width=w;c.height=h;
  c.getContext('2d').drawImage(image,x,y,w,h,0,0,w,h);return c
 }
 const birthArt={stone:new Image(),stroke:new Image()};
 const mouseImages=Object.fromEntries(['idle','run','carry','flee'].map(p=>[p,new Image()]));
 const sweet=new Image();let sweetRequested=false,sweetFailed=false,lastLayout=null;
 const icons=[],felt=makeCascade(fiber,ground,brush,label,birthArt),stampPart=felt.pic;
 function load(cb){
  let pending=5;
  birthArt.stone.onload=birthArt.stroke.onload=fiber.onload=image.onload=ground.onload=()=>{
   if(--pending)return;
   for(let i=0;i<5;i++)icons.push(stamp('orb'+i).toDataURL());
   for(const part of ['paper','night'])document.body.style.setProperty('--creek-'+part,'url('+stamp(part).toDataURL()+')');
   ready=true;cb()
  };
  fiber.src='./assets/images/fiber.webp';ground.src='./assets/images/felt.webp';
  fiber.onerror=ground.onerror=image.onerror=()=>{$('loadingCreek').innerHTML='找不到溪谷圖集，請重新解壓縮完整檔案。'};
  image.src='./assets/images/creek.webp';for(const [pose,im] of Object.entries(mouseImages))im.src='./assets/images/mouse-'+pose+'.webp';birthArt.stone.src='./assets/images/birth-stone.webp';birthArt.stroke.src='./assets/images/birth-stroke.webp'
 }
 function label(g,v,x,y,sz=14,color=cream,align='center',maxW=420){
  g.save();g.textAlign=align;g.textBaseline='middle';
  g.font='700 '+Math.max(sz,12.7/k)+'px MewlumiRound,"PingFang TC",sans-serif';
  g.lineWidth=3.4;g.strokeStyle='#302133bd';g.strokeText(v,x,y,maxW);g.fillStyle=color;g.fillText(v,x,y,maxW);g.restore()
 }
 // Match backing pixels so the static pass can be copied without filtering.
 const plate=document.createElement('canvas');
 function layout({w,h,x,y,scale,dpr,seed,levelHeight:height=Engine.FIELD_H,upperHeight:upper=Engine.FIELD_UPPER,planetIndex=0}){
  lastLayout={w,h,x,y,scale,dpr,seed,levelHeight:height,upperHeight:upper,planetIndex};
  levelHeight=height;upperHeight=upper;
  k=scale;portX=Math.max(36,32/k);
  cv.width=Math.round(420*k*dpr);cv.height=Math.round(levelHeight*k*dpr);
  bg.width=Math.round(w*dpr);bg.height=Math.round(h*dpr);
  if(!ready)return;
  const g=art(bg,w,h);
  if(planetIndex===0||!feltCached){felt.cache(seed);feltCached=true;}
  if(planetIndex===1&&!sweetRequested){sweetRequested=true;sweet.onload=()=>{if(lastLayout?.planetIndex===1&&page==='pin'&&st.world===1){layout(lastLayout);syncFrames()}};sweet.onerror=()=>{sweetFailed=true};sweet.src='./assets/images/sweet-dream.webp'}
  plate.width=cv.width;plate.height=Math.ceil(cv.height*upperHeight/levelHeight);
  const still=art(plate,420,690);
  still.setTransform(cv.width/420,0,0,cv.height*upperHeight/(levelHeight*690),0,0);
  if(planetIndex===0)felt.backdrop(still,0);else if(planetIndex===1&&sweet.naturalWidth)still.drawImage(sweet,0,0,420,690);else planetPaper(still,planetIndex,seed);
  // Fill safe areas with an out-of-focus extension of the current set.
  const m=Math.max(w/420,h/levelHeight)*1.12;
  g.fillStyle=planetIndex===2?'#222d4b':planetIndex===1?'#9e655d':'#443627';g.fillRect(0,0,w,h);
  g.save();g.filter='blur('+Math.round(18*dpr)+'px)';g.globalAlpha=.66;
  if(planetIndex===0)g.drawImage(ground,w/2-m*210,h/2-m*415,m*420,m*1740);else g.drawImage(plate,w/2-m*210,h/2-m*345,m*420,m*690);g.restore();
  // Extend the forest beyond the touch area, even on tall devices with a notch.
  g.save();g.translate(x,y);g.scale(k,k);
  const above=y/k,below=(h-y)/k-levelHeight;
  g.shadowColor='#100c1288';g.shadowBlur=7;g.shadowOffsetY=4;
  function edges(d,bottom){
   if(d<=1)return;
   g.save();
   if(bottom){g.translate(420,levelHeight);g.rotate(Math.PI)}
   const grad=g.createLinearGradient(0,-d,0,14);
   grad.addColorStop(0,'#2a291f');grad.addColorStop(.82,'#28202a');grad.addColorStop(1,'#2d1f2888');
   g.fillStyle=grad;g.fillRect(-2,-d-4,424,d+18);
   // Felt foliage cut from the storyboard, drawn once per layout.
   for(let j=0;j<5;j++){
    const cx=j*114-13,cy=-d*.39-47+Math.sin(j*5)*13;
    stampPart(g,'bush',cx,cy,j%2?196:-184,.13*Math.cos(j));
   }
   g.shadowBlur=2;
   for(let j=0;j<4;j++){
    stampPart(g,'leaves',56+106*j,-d-2+Math.min(20,d*.15),j%2?-181:175,.07*Math.sin(j*8));
   }
   for(let j=0;j<22;j++){
    const px=j*167%416,py=-d*(.13+(j*13%23)/27);
    brush(g,'twinkle',px,py,j%5?3:9,0,.27,.68)
   }
   for(const j of [0,1]){
    stampPart(g,'leaves',j?400:20,-d*.57,j?-161:161,j?.7:-.7);
    if(d>44)stampPart(g,'flower',j?366:36,-d*.56,29,.23)
   }
   g.restore()
  }
  if(planetIndex===0){edges(above,false);edges(below,true)}g.restore()
 }
 // One organic paper set per destination; no per-frame texture composition.
 function planetPaper(g,p,seed){
  const r=stream(seed^0x439e7e),night=p===2;
  g.fillStyle=stops(g,0,690,night?['#242947','#3e5970','#496d72','#284859']:['#c99fbc','#f3bfbe','#e8b58c','#c38964']);g.fillRect(0,0,420,690);
  if(night){glow(g,210,62,115,'#a7d6ed6a');oval(g,210,62,34,34,'#fcf2c2');oval(g,226,47,33,33,'#323d5e')}
  for(let row=0;row<4;row++){
   const c=(night?['#445875','#426977','#4d7574','#3e6769']:['#ce9ca4','#e6ad99','#e7b882','#c9946c'])[row];
   g.save();g.shadowColor='#151f3560';g.shadowOffsetY=5;g.shadowBlur=7;
   g.beginPath();g.moveTo(0,690);
   for(let x=0;x<=420;x+=6)g.lineTo(x,110+row*45+Math.sin(x*.018+row*1.7)*24);
   g.lineTo(420,690);g.closePath();g.fillStyle=c;g.fill();g.restore()
  }
  // Woven low-contrast grain drawn only into the cached canvas; seeded edge foliage.
  for(let i=0;i<3200;i++){const x=r()*420,y=r()*690;bar(g,x,y,x+2+r()*3,y+r()*2,.65,night?(i%2?'#b3d7c419':'#172b4e22'):'#ffe5b429')}
  if(night){
   const river='M210 115Q172 199 241 254T185 369T225 504T192 687';for(const [w,c] of [[84,'#264b65'],[76,'#527e93'],[66,'#89b8bd'],[3,'#d9e7d366']])path(g,river,null,c,w);
  }
  for(let side of [-1,1])for(let i=0;i<11;i++){
   const x=210+side*(177+r()*29),y=118+i*50+r()*19;
   g.save();g.shadowColor='#182c3566';g.shadowOffsetY=4;g.shadowBlur=4;
   if(night){pine(g,x,y,40+r()*55,i%2?'#314b59':'#355f64','#263b50',false);pine(g,x+side*16,y+27,24+r()*33,'#537d75','#284959',false)}
   else{stampPart(g,'flower',x,y,28+r()*26);stampPart(g,'bush',x,y+18,55+r()*28)}
   g.restore();
   if(night){for(let j=0;j<4;j++){const xx=x-side*r()*32,yy=y-r()*30;glow(g,xx,yy,9,'#e6ef9d99');oval(g,xx,yy,1.8,1.8,'#fff4b5')}}
  }
  if(night){for(let i=0;i<35;i++){const x=r()*420,y=r()*110;spark(g,x,y,2+r()*3,.8,'#e4f6da')}}
 }
 function planetPeg(g,p,index){
  const {x,y,r}=p;g.save();g.shadowColor='#32203588';g.shadowOffsetY=3;g.shadowBlur=3;
  if(index===1){oval(g,x,y+1,r,r,'#bb6c58','#fff1cd',1.4);oval(g,x-1,y-2,r*.81,r*.73,'#f4b390','#f9d8bb',1.1);for(let i=0;i<4;i++)oval(g,x+Math.cos(i*2.4)*r*.52,y+Math.sin(i*2.4)*r*.52,1.7,1.7,'#fff2d0')}
  else{path(g,'M'+x+' '+(y-r)+'L'+(x+r*.82)+' '+y+'L'+x+' '+(y+r)+'L'+(x-r*.82)+' '+y+'Z','#8dbbbf','#d3ece3',1.5);bar(g,x,y-r,x,y+r,1,'#d6f5e5');glow(g,x,y,r*1.3,'#99efe54a')}
  g.restore()
 }
 function planetMechanics(g,s,t){
  if(s.planet.kind==='slow')for(const z of s.planet.zones){
   g.save();g.globalAlpha=.38;oval(g,z.x,z.y,z.rx,z.ry,'#fff1e8','#e3b3ca',2);
   for(let j=0;j<8;j++){const a=j*Math.PI/4;oval(g,z.x+Math.cos(a)*z.rx*.68,z.y+Math.sin(a)*z.ry*.6,z.rx*.31,z.ry*.36,'#ffe9ee')};g.restore();
   g.save();g.setLineDash([4,5]);oval(g,z.x,z.y,z.rx,z.ry,null,'#8d506b',1.9);g.restore();
   label(g,'棉糖雲・緩速',z.x,z.y-z.ry+9,12,'#fff4e4','center',110);
  }
  if(s.planet.kind==='portal')for(let i=0;i<s.planet.zones.length;i++){
   const z=s.planet.zones[i],r=z.r;glow(g,z.x,z.y,43,'#b5a0ff99');oval(g,z.x,z.y,r+4,r+4,'#435280','#f4e3ff',2);
   oval(g,z.x,z.y,r,r,'#332b66','#b7a0ed',2);g.save();g.translate(z.x,z.y);g.rotate(t*.38+i*Math.PI);
   for(let j=0;j<3;j++){g.rotate(TAU/3);path(g,'M0 -14 Q20 -8 0 2 Q-10 8 -3 12',null,'#d9c4ff',2)}
   g.restore();label(g,'月門 '+(i+1),z.x,z.y-r-12,13,'#f8e3ff','center',75)
  }
 }
 function road(g,a,pending){
  let pts=a.points;if(pts.length<2||a.total<1)return;
  g.save();g.globalAlpha*=pending?.86:Math.min(1,2*(a.ttl??1));
  g.beginPath();pts.forEach(({x,y})=>g.lineTo(x,y));
  g.strokeStyle='#ffbf723f';g.lineWidth=8;g.stroke();
  g.strokeStyle='#ffe09a';g.lineWidth=2.6;g.stroke();
  const p=Engine.samplePath(a,a.total);brush(g,'arrow',p.x,p.y,14,14,Math.atan2(p.uy,p.ux)-Math.PI/2);g.restore()
 }
 function marble(g,b){
  const r=b.echo?(b.burst?14:12):19;
  if(b.trail.length){
   g.save();
   for(let j=-1;j<=1;j++){
    g.beginPath();g.moveTo(b.x,b.y+j*2);
    for(const p of b.trail)g.lineTo(p.x,p.y+j*2);
    g.strokeStyle=['#f4abaf66','#ffdfa999','#b4dafa66'][j+1];g.lineWidth=2.4;g.stroke()
   }g.restore()
  }
  glow(g,b.x,b.y,r*2,'#ffdc885e');
  if(b.dye!=null)glow(g,b.x,b.y,39,Engine.COLORS[b.dye]+'bb');
  if(b.echo){g.save();g.globalAlpha=.75;brush(g,'shell',b.x,b.y,r*2.2,r*2.2);g.restore();oval(g,b.x,b.y,r*.95,r*.95,null,'#e5f9edb9',1.15);brush(g,'shine',b.x-r*.35,b.y-r*.52,r*.72)}else stampPart(g,'orb',b.x,b.y,r*2.36,Math.sin(b.age*4)*.35); 
 }
 function gateFalls(g,s){
  const now=s.time+(s.drainTime||0)+(s.visualTail||0);
  for(const v of s.gateVisuals||[]){
   const duration=smallMotion.matches?.18:.34,age=now-v.at;if(age<0||age>=duration)continue;
   const u=sm(sat(age/duration)),x=mix(v.x,(v.index+.5)*35,u),y=mix(v.y,v.train?657:640,u),radius=(v.echo?13:19)*(1-.76*u);
   g.save();g.globalAlpha=1-u*.9;
   if(!smallMotion.matches){glow(g,x,y,21*(1-u)+6,'#ffd890a0');for(let i=0;i<4;i++)brush(g,'twinkle',x+Math.sin(i*2.4)*u*17,y-9-u*15+i*3,3*(1-u)+1,0,i,.6)}
   if(v.echo){brush(g,'shell',x,y,radius*2.2,radius*2.2);oval(g,x,y,radius*.95,radius*.95,null,'#e5f9edb9',1)}else stampPart(g,'orb',x,y,radius*2.36,.3*u);g.restore()
  }
 }
 function arrivals(g,s){
  const u=clamp((s.time-50)/.85,0,1),dx=(1-u)*(420+86);
  for(let i=0;i<6;i++)brush(g,'track',i*85+42,659,86,9);
  g.save();g.translate(dx,0);
  brush(g,'train',-40,622,-78,68);
  for(let i=0;i<12;i++){
   const x=i*35+17.5,n=s.wagons[i],lit=s.time-50>i*.055,hot=n>1&&lit;
   if(i===s.landing){glow(g,x,630,56,"#ffeb96");brush(g,'twinkle',x,580,28)}else if(hot||lit&&s.time<51.1)glow(g,x,608,30,'#ffdc8c6f');
   brush(g,hot?'hot':'car',x,631,34.8,49);
   if(hot)brush(g,'twinkle',x,592+2*Math.sin(s.time*4),14);
   label(g,'×'+n,x,hot?575:592,hot?18:13,hot?gold:mist,'center',32)
  }
  g.restore()
 }
 function gates(g,s,t){
  s.gates.forEach((n,i)=>{
   const x=i*35+17.5,hot=n===3,type=s.reserve?.lanes[i],mint=type==='charge';
   stampPart(g,'slot2',x,593,35.6,0,72);
   if(hot){glow(g,x,595,25,mint?'#81e2b39c':'#ffaf419c');glow(g,x,610,20,mint?'#92f0c1ba':'#ffd776ba')}
   brush(g,hot?'lamp1':'lamp0',x,628,14);
   if(hot){
    glow(g,x,615,23,mint?'#8cf0c45c':'#ffcf655c');
    brush(g,'twinkle',x+4*Math.sin(t*2+i),605+6*Math.cos(t*2+i),8)
   }
   if(mint){g.beginPath();g.arc(x,628,5,0,Math.PI*2);g.fillStyle='#a3edce';g.fill()}
   if(mint||type==='boost'){
    brush(g,mint?'ball':'twinkle',x,584,19,19);label(g,mint?'＋2':'＋3',x,604,14,mint?'#a3edce':gold,'center',30)
   }else label(g,'+1',x,583,14,'#dfc7af','center',29)
  });
  const f=s.gateFlash;if(f&&s.time-f.at<.65){const x=f.index*35+17.5,a=1-(s.time-f.at)/.65,c=f.kind==='charge'?'#8cffe1':f.kind==='release'?'#ffdc70':'#fff3cd';g.save();g.globalAlpha=a;glow(g,x,609,f.kind==='release'?57:39,c);for(let j=0;j<5;j++){const d=1-a;brush(g,'twinkle',x+Math.sin(j*2.4)*20*d,607-Math.cos(j*2.4)*25*d,8+8*a)}g.restore()}
 }
 let gazeX=0,gazeY=0,last=0;
 let mouseFallback=null;
 function drawMouseFallback(g,x,y,w,flip){
  if(!mouseFallback){
   const c=mouseFallback=document.createElement('canvas');c.width=c.height=176;const h=art(c,176,176);
   // Same soft paper/fibre visual language as the game's companion sprites.
   h.save();h.shadowColor='#251d2b88';h.shadowBlur=5;path(h,'M118 124 Q164 138 163 104 Q161 92 150 92',null,'#836664',6);h.restore();
   oval(h,72,68,24,25,radial(h,66,61,32,'#b29798','#51424c','#2d2832'),'#5c5058',2);
   oval(h,116,63,23,24,radial(h,110,57,33,'#b4999d','#594952','#332e37'),'#5d5059',2);
   oval(h,90,113,54,47,radial(h,69,92,68,'#6a6470','#39363f','#221f28'));
   oval(h,42,120,18,14,radial(h,35,116,21,'#82737a','#48404a','#342a38'));
   h.save();h.beginPath();h.ellipse(90,113,54,47,0,0,TAU);h.clip();const r=stream(841);h.lineCap='round';
   for(let i=0;i<2800;i++){const xx=30+r()*120,yy=68+r()*95,dx=(r()-.55)*2.6,dy=(r()-.5)*3;bar(h,xx,yy,xx+dx,yy+dy,.6,i%3===0?'#bcb2b130':i%2?'#17132132':'#827a8633')}
   h.restore();
   oval(h,68,116,6,7,'#150f19');oval(h,66,114,1.8,2,'#fff5ca');oval(h,28,119,5,4,'#d4a0a4');
   for(let i=0;i<3;i++)bar(h,33,121+i,11,116+i*6,.85,'#c3abb1');oval(h,77,150,10,5,'#43353f');oval(h,116,149,10,5,'#473b45');
  }
  g.save();g.translate(x,y);if(flip)g.scale(-1,1);g.drawImage(mouseFallback,-w/2,-w/2,w,w);g.restore()
 }
 function drawMouse(g,s,t){
  const m=s.mouse;if(!m||!['active','shoo','stolen','retreated'].includes(m.status))return;
  const active=m.status==='active',age=s.time-m.changedAt,reduce=smallMotion.matches;
  const u=clamp(age/.85,0,1),leave=active?0:sm(sat((u-(m.status==='shoo'?.27:0))/.73));
  const x=m.x+m.side*leave*96,y=m.y+(reduce?0:Math.sin(t*8)*1.5)-leave*14,
   pose=active?(Math.floor(age*3)%2?'run':'idle'):m.status==='stolen'?'carry':'flee',im=mouseImages[pose],width=active?71:68;
  g.save();g.globalAlpha=active?1:1-leave*.8;oval(g,x,y+23,26,5,'#281f2b76');
  if(active){oval(g,x,y+4,34,32,null,'#fff0af9c',1.8);const remain=clamp((m.deadline-s.time)/3.8,0,1);g.beginPath();g.arc(x,y+4,35,-Math.PI/2,-Math.PI/2+TAU*remain);g.strokeStyle='#ffc96f';g.lineWidth=3;g.stroke()}
  if(im?.naturalWidth){const h=width*im.naturalHeight/im.naturalWidth;g.save();g.translate(x,y+20-h/2);if((active&&m.side<0)||(!active&&m.side>0))g.scale(-1,1);g.drawImage(im,-width/2,-h/2,width,h);g.restore()}
  else drawMouseFallback(g,x,y,width,(active&&m.side<0)||(!active&&m.side>0));
  if(m.status==='stolen'&&!mouseImages.carry?.naturalWidth)stampPart(g,'orb',x-m.side*13,y-6,24,.15);
  if(active){label(g,'小黑鼠！',clamp(x,59,361),y-43,15,'#fff4c4','center',120);label(g,Math.ceil(Math.max(0,m.deadline-s.time))+' 秒 · 點我趕走',clamp(x,67,353),y+38,12,'#ffe0a0','center',134)}
  else if(age<.6){const msg=m.status==='shoo'?'趕走囉！':m.status==='stolen'?'星梭被偷走！':'溜走囉';label(g,msg,clamp(x,65,355),y-35,14,'#ffefb0','center',130)}
  g.restore()
 }
 function follow(g,s,t,draw,starPos){
  const b=s.balls.find(b=>!b.echo),path=draw||b?.rail?.path||s.arrows.at(-1);
  const target=starPos||draw?.points.at(-1)||(b?.rail?b:path?.points.at(-1))||b||{x:210,y:345};
  const dt=Math.min(.1,Math.max(0,t-last));last=t;
  const gain=1-Math.exp(-dt*11);
  gazeX+=gain*(clamp((target.x-210)/154,-1,1)-gazeX);
  gazeY+=gain*(clamp((target.y-554)/350,-1,.3)-gazeY);
  const busy=s.skillNotice>0&&!s.train,drop=s.dropToy;
  const toss=drop&&!s.train?companionThrowPose(drop,s.side,s.time):{play:false,age:99,x:52};
  let {play,age,x}=toss;const train=s.train&&s.time<51.4,shoo=s.mouse?.status==='shoo';
  let y=497-(busy?Math.abs(sin(t*7))*5:0)-(train?8*Math.abs(sin(t*7)):0);
  if(shoo){const m=s.mouse,u=clamp((s.time-m.changedAt)/.85,0,1),travel=u<.47?sm(u/.47):1-sm((u-.47)/.53);play=false;x=mix(52,m.x-(m.side>0?27:-27),travel);y=mix(497,m.y+4,travel)-(smallMotion.matches?0:Math.abs(sin(u*PI*2))*8)}
  if(isFirstChild(s.follower)&&!smallMotion.matches){
   // Do not start the entrance clock mid-turn; only draw after the scene is visible.
   if(turning)return;
   if(s.firstChildArrivalAt==null)s.firstChildArrivalAt=performance.now()+300;
   const u=(performance.now()-s.firstChildArrivalAt)/720;
   if(u<0)return;
   if(u<1){
    g.save();g.globalAlpha=Math.sin(Math.PI*clamp(u,0,1));glow(g,x,y+29,35,'#ffe3ad9e');oval(g,x,y+29,28,8,null,'#fff5c7',2.6);g.restore();
    if(u<.19)return;
    y-=Math.sin(Math.PI*clamp((u-.19)/.81,0,1))*16;
   }
  }
  oval(g,x,y+29,22,5,'#292a315e');
  s.companionPose={x,y:y+6};
  const readySkill=!shoo&&s.running&&!s.train&&s.skillEnergy>=Engine.SKILL_MAX&&!s.skillRequested;
  glow(g,x,y,33,(busy||readySkill)?'#ffcc73b2':'#fff1d434');
  if(busy||train)for(let j=0;j<5;j++)brush(g,'twinkle',x+cos(t*2+j)*30,y+sin(t*2+j)*17,7);
  
  if(s.follower.id==='trial.0'){
   g.save();g.translate(x,y+31);g.scale(play?1+.10*sin(age*13):1,train?1.13:1+.017*Math.sin(t*2.88));
   oval(g,0,1,39,7,'#2813276a');stampPart(g,'tail',-28,-21,34,.35*Math.sin(t*3.2));
   stampPart(g,'cat',8+2*gazeX,-33+2*gazeY,72,.15*gazeX+(play?.16*sin(age*12):.03*Math.sin(t*2.2)));g.restore()
  }else kitty(g,s.follower.o,x,y,27,train?.2:play?-.15*Math.sin(age*11):0,gazeX*.17+(play?.18*sin(age*13):0),t%4.9>4.76,false,gazeX,gazeY);
  if(play){
   const {grab,throwP,bx,by}=toss;g.save();
   if(age<.31){
    oval(g,x+8+11*grab,y+20-4*grab,8,12,s.follower.o.fleece,'#b4997e88',1,-.6);
    if(age>.17)oval(g,x+19,y+27,9,10,s.follower.o.fleece,'#b4997e88',1,.35)
   }else{
    // Magic trail visually returns the same shuttle to the active launch arch.
    g.globalAlpha=.72;
    for(let i=0;i<7;i++){
     const u=Math.max(0,throwP-i*.08),tx=mix(drop.x+15,s.side==='left'?43:377,u),ty=mix(518,126,u)-64*Math.sin(Math.PI*u);
     brush(g,'twinkle',tx,ty,8-i*.65,0,.2*i,1-i*.12)
    }
    g.globalAlpha=1
   }
   glow(g,bx,by,23,'#ffe19c6a');stampPart(g,'orb',bx,by,25,age*9);g.restore()
  }
  if(readySkill){
   const hx=x+(s.follower.id==='trial.0'?-23:16),hy=y-31,phase=smallMotion.matches?0:t*4;
   glow(g,hx,hy,28+5*Math.sin(phase),'#ffe8a0bc');
   g.save();g.beginPath();g.arc(hx,hy,13+3*Math.sin(phase),0,2*Math.PI);g.strokeStyle='#ffe7a0';g.lineWidth=2;g.stroke();g.restore();
   for(let j=0;j<4;j++)brush(g,'twinkle',hx+Math.cos(phase+j*1.57)*21,hy+Math.sin(phase+j*1.57)*17,9,0,phase);
   const cx=clamp(x>220?x-90:x+89,77,343),cy=y-25;
   g.save();g.translate(cx,cy);g.fillStyle='#654454e5';g.strokeStyle='#ffdf9c';g.lineWidth=1.5;g.beginPath();g.moveTo(-73,-18);g.lineTo(74,-19);g.lineTo(70,18);g.lineTo(-68,18);g.closePath();g.fill();g.stroke();
   label(g,'願星之力滿了！',0,-7,15,'#fff0a8','center',137);label(g,'點貓咪施放',0,9,12,'#ffe1b2','center',128);g.restore()
  }
  if(s.skillCard&&!s.train)drawSkillCard(g,s,x,y);

 }
 function drawSkillCard(g,s,x,y){
  const card=s.skillCard,age=s.time-card.at;
  if(age<0||age>1.75)return;
  const u=sat(age/.26),alpha=age<.22?sm(sat(age/.14)):1-sm(sat((age-1.26)/.49));
  const pulse=smallMotion.matches?1:1+.18*Math.sin(u*Math.PI);
  const cx=clamp(x>220?x-91:x+94,86,334),cy=y-42-7*sm(u),c=card.color;
  g.save();g.globalAlpha*=alpha;g.translate(cx,cy);g.scale(pulse,pulse);
  glow(g,0,0,79,c+'76');
  if(!smallMotion.matches)for(let i=0;i<8;i++){
   const a=i*Math.PI/4+age*.65,r=33+Math.min(26,age*44);
   brush(g,'twinkle',Math.cos(a)*r,Math.sin(a)*r*.51,6+i%3*2,0,a,.82)
  }
  // Hand-cut layered ribbon with wish-stone tint and a golden outline.
  const grad=g.createLinearGradient(0,-24,0,25);grad.addColorStop(0,'#fff2cc');grad.addColorStop(.38,c);grad.addColorStop(1,'#69485f');
  g.beginPath();g.moveTo(-82,-14);g.lineTo(-67,-27);g.lineTo(68,-26);g.lineTo(84,-12);g.lineTo(74,24);g.lineTo(-72,23);g.closePath();g.fillStyle=grad;g.fill();g.strokeStyle='#fff0b9';g.lineWidth=2.4;g.stroke();
  g.beginPath();g.moveTo(-69,-19);g.lineTo(69,-18);g.lineTo(72,17);g.lineTo(-72,18);g.closePath();g.fillStyle='#49334ee6';g.fill();
  brush(g,'twinkle',-73,-24,18,0,age*1.9);brush(g,'twinkle',74,-24,16,0,-age*2);
  label(g,'喵！願星之力',0,-10,11,'#ffecc9','center',128);
  label(g,card.text,0,6,19,c,'center',132);g.restore()
 }
 function arrival(g,s){
  const a=s.intro,side=a.side==='left'?-1:1;
  const spot=f=>{
   const p=sm(sat(f/.93));
   return {x:210+side*((210-portX)*p-39*sin(p*PI)),y:mix(339,Math.max(94,78/k),p)-42*sin(p*PI)}
  };
  const v=spot(a.p);
  // Last glints fall inside the chosen arch, at the physics engine launch point.
  const enter=sm(sat((a.p-.84)/.16));
  v.x=mix(v.x,210+side*167,enter);v.y=mix(v.y,126,enter);
  if(!smallMotion.matches){
   g.save();g.globalCompositeOperation='lighter';
   for(let i=0;i<77;i++){
    const f=(i+.5)/77,pt=spot(a.p-f*.58);
    if(a.p<f*.58)continue;
    const w=f*31;
    g.globalAlpha=Math.sqrt(1-f)*sat((1-a.p)*5);
    brush(g,'twinkle',pt.x+w*sin(i*28),pt.y+w*cos(i*17),i%5===0?13:5,0,a.p*3)
   }
   g.restore();
   glow(g,v.x,v.y,48,'#ffe3a59e');
   brush(g,'ball',v.x,v.y,51-22*sm(a.p))
  }
  return v
 }
 function header(g,s,t){
  const timer=Math.ceil(60-s.time),collected=spinYield(s.colors,s.mul,s.hits,!!s.reserve).total,unpaid=s.receipt?0:collected;
  stampPart(g,'shelf',135,31,235);
  for(let i=0;i<5;i++)label(g,s.colors[i],41+i*32,60,14,cream,'center',31);
  label(g,(s.running&&threadTotal(st.shuttle.loose)+unpaid>=100?'100':Math.min(100,threadTotal(st.shuttle.loose)+unpaid))+'/100',221,60,13,cream,'center',57);
  label(g,timer===60?'01:00':'00:'+String(timer).padStart(2,'0'),309,27,24,timer<=10?gold:cream,'center',83);
  label(g,s.running?'收成 +'+collected:s.planet.name,307,55,14,collected>=Fiber.goal?gold:cream,'center',95);
  brush(g,'pause',388,32,36);
  const wait=s.train&&!s.finalLaunch&&s.time>=Engine.TRAIN_READY;
  for(const i of [0,1]){
   const x=i?377:43,y=117;
   const prompt=(!s.running&&!s.intro)||wait;
   const selected=s.intro?s.intro.side:s.side;
   const side=i?'right':'left';
   const burst=s.releaseQueue?.length>0,pre=s.intro?.side===side||s.finalAt!=null&&s.finalSide===side||s.running&&!s.train&&!s.balls.some(b=>!b.echo)&&selected===side||burst;
   const lit=prompt||pre||(!s.train&&(selected==='right')===!!i);
   const pulse=.5+.5*Math.sin(7*t);
   g.save();g.globalAlpha=lit?1:.63;stampPart(g,'arch',x,y,(i?-1:1)*(prompt?84:77));g.restore();
   if(lit){glow(g,x+(i?-8:8),97,pre?52+10*pulse:33+8*pulse,pre?'#ffe2a8ee':'#ffb61bb2');brush(g,'twinkle',x+(i?-27:27),87+7*pulse,8+pulse*5)}
   if(pre&&!smallMotion.matches)for(let j=0;j<7;j++){const a=t*5+j*2.4,r=12+((t*30+j*7)%27);brush(g,'twinkle',x+cos(a)*r,107+sin(a)*r,5+j%3*3)}
   if(prompt){g.save();g.globalAlpha=.92;glow(g,x,179,31,'#ffe0a975');brush(g,'arrow',x,178+7*pulse,62,62,Math.PI);g.restore()}

  }
  if(s.train){
   label(g,s.landing>=0?'第 '+(s.landing+1)+' 車廂　×'+s.mul+'　等待結算':s.finalLaunch?'最後一球！':wait?'最後一球！':'列車進站中',210,674,17,gold)
  }else{
   if(s.running){
    label(g,s.fever?'引導 ∞':'引導 '+s.energy+'/5',106,548,14);
    label(g,s.fever?'FEVER  '+Math.ceil(s.fever)+'s':'FEVER  '+s.charge+'/12',308,548,14,s.fever?gold:cream)
   }else if(!s.intro)label(g,'點拱門出發',217,540,17,cream)
   label(g,s.follower.name,139,652,15,cream,'center',122);
   for(let i=0;i<6;i++)brush(g,'pip',88+21*i,672,24,13,0,s.skillEnergy>i?1:.25);
   brush(g,'orb'+s.companion,229,659,22);
   label(g,Engine.SKILLS[s.companion],288,660,15,cream,'center',86);
   if(!s.running&&!s.intro)label(g,'換夥伴 ›',375,660,13,gold,'center',67);else label(g,s.skillEnergy+'/6',370,660,14,gold)
  }
 }
 function feverGold(g,s,t,card=false){
  if(!s.fever||s.train)return;
  const reduced=smallMotion.matches,age=s.time-(s.feverCardAt??s.time),pulse=reduced?.5:.5+.5*Math.sin(t*5.8);
  if(card){
   if(age<0||age>1.6)return;const alpha=Math.min(1,age*10,(1.6-age)*3),scale=reduced?1:1+.16*Math.sin(Math.min(1,age*3)*Math.PI);
   g.save();g.translate(210,154);g.scale(scale,scale);g.globalAlpha=alpha;
   glow(g,0,0,108,'#ffc94eaa');const grad=g.createLinearGradient(0,-30,0,30);grad.addColorStop(0,'#fff9b7');grad.addColorStop(.36,'#ffd050');grad.addColorStop(1,'#b67029');
   g.beginPath();g.moveTo(-106,-16);g.lineTo(-81,-31);g.lineTo(81,-31);g.lineTo(106,-16);g.lineTo(92,27);g.lineTo(-92,27);g.closePath();g.fillStyle=grad;g.fill();g.strokeStyle='#fff3b1';g.lineWidth=3;g.stroke();
   g.beginPath();g.moveTo(-89,-18);g.lineTo(89,-18);g.lineTo(82,19);g.lineTo(-82,19);g.closePath();g.fillStyle='#714226';g.fill();
   g.shadowColor='#fdd274';g.shadowBlur=9;label(g,'FEVER！',0,-3,30,'#ffec9e','center',163);g.shadowBlur=0;
   brush(g,'twinkle',-94,-25,24,0,t*1.2);brush(g,'twinkle',94,23,23,0,-t*1.2);g.restore();return
  }
  // Glints confined to the edges leave aim lines and bubbles fully readable.
  g.save();const a=.12+.11*pulse;
  for(const right of [false,true]){
   const grad=g.createLinearGradient(right?420:0,0,right?380:40,0);
   grad.addColorStop(0,'rgba(255,205,76,'+(a+.16)+')');grad.addColorStop(1,'rgba(255,209,100,0)');
   g.fillStyle=grad;g.fillRect(right?380:0,104,40,466)
  }
  g.strokeStyle='rgba(255,227,135,'+(.46+.21*pulse)+')';g.lineWidth=2;g.strokeRect(7,105,406,465);
  if(!reduced)for(let j=0;j<18;j++){
   const side=j%2,x=side?404-(j*11)%21:16+(j*11)%21,y=105+(j*39+t*31)%455;
   brush(g,'twinkle',x,y,5+j%4*2,0,t*.9+j,.48+.22*pulse)
  }
  g.restore()
 }
 function growingBubble(g,s,q){
  const {p,scale,alpha}=Engine.bubbleAppearance(s,q,smallMotion.matches);
  if(p>=1){felt.bubble(g,q.c,q.x,q.y,q.r);return}
  const color=Engine.COLORS[q.c],heart=1-p;
  // A visible soft ring marks the real collision area even during the tiny wool-seed stage.
  g.save();g.globalAlpha*=heart*.42;g.beginPath();g.arc(q.x,q.y,q.r,0,Math.PI*2);
  g.strokeStyle=color;g.lineWidth=1.2;g.stroke();glow(g,q.x,q.y,q.r*1.7,color+'80');g.restore();
  // A few drifting flecks converge on the existing hitbox, rather than teleporting a collectible.
  g.save();g.globalAlpha*=heart*.82;
  for(let i=0;i<4;i++){
   const u=sm(sat(p*1.5-i*.12)),a=i*2.4,spread=(1-u)*6;
   const x=mix(q.appearX??q.x,q.x,u)+Math.cos(a)*spread,y=mix(q.appearY??q.y,q.y,u)+Math.sin(a)*spread;
   brush(g,'twinkle',x,y,4+i%2*2,0,a,.7)
  }g.restore();
  g.save();g.globalAlpha*=alpha;felt.bubble(g,q.c,q.x,q.y,q.r*scale);g.restore()
 }
 function juiceTargets(g,s,t){
  if(!s.juice||s.train)return;
  const route=s.bubbles.filter(q=>q.route);
  if(route.length){
   g.save();g.setLineDash([5,6]);g.strokeStyle=Engine.COLORS[route[0].c];g.lineWidth=3;g.globalAlpha=.65*Engine.bubbleAppearance(s,route[0],smallMotion.matches).p;g.beginPath();route.forEach((q,i)=>i?g.lineTo(q.x,q.y):g.moveTo(q.x,q.y));g.stroke();g.restore();
   for(const q of route){const view=Engine.bubbleAppearance(s,q,smallMotion.matches);g.save();g.globalAlpha*=view.p;glow(g,q.x,q.y,31,Engine.COLORS[q.c]+'70');g.beginPath();g.arc(q.x,q.y,q.r+5,0,Math.PI*2);g.strokeStyle='#fff3c9';g.lineWidth=1.8;g.stroke();g.restore()}
  }
  const k=s.juice.knot;
  if(k){
   const pulse=smallMotion.matches?0:Math.sin(t*5);
   glow(g,k.x,k.y,61,'#ffc15caa');
   stampPart(g,'orb',k.x,k.y,50,.3*pulse);
   brush(g,'twinkle',k.x,k.y,36+3*pulse);
   g.save();g.beginPath();g.arc(k.x,k.y,27+2*pulse,0,Math.PI*2);g.lineWidth=2.5;g.strokeStyle='#ffeb9a';g.stroke();g.restore();
   label(g,'星光結',k.x,k.y-34,14,gold,'center',98)
  }
 }
 function juiceNotice(g,s,t){
  if(!s.juice||s.train||!s.running)return;
  const j=s.juice;
  for(let i=0;i<3;i++){
   const x=176+i*34,y=548;
   glow(g,x,y,13,i<j.streak?Engine.COLORS[j.streakColor]+'bb':'#27213250');
   brush(g,'twinkle',x,y,15,15,0,i<j.streak?1:.35)
  }
  const b=j.banner;
  if(b){
   const u=1-b.ttl/1.7,r=28+u*115;
   if(!smallMotion.matches){
    g.save();g.globalAlpha=Math.max(0,1-u);g.strokeStyle=b.color;g.lineWidth=3;
    g.beginPath();g.arc(b.x,b.y,r,0,Math.PI*2);g.stroke();
    for(let i=0;i<15;i++){const a=i*2*Math.PI/15,u2=r*(.66+(i%3)*.16);brush(g,'twinkle',b.x+Math.cos(a)*u2,b.y+Math.sin(a)*u2,8+i%3*4)}
    g.restore()
   }
   
  }
 }
 let trayKey='';
 const tray=document.createElement('canvas');
 function reserveTray(g,s,t){
  const r=s.reserve;if(!r)return;
  const y=upperHeight,signal=r.signal,age=signal?s.time-signal.at:99;
  g.save();g.translate(0,y);
  const trayState=[cv.width,cv.height,upperHeight,k,r.count,r.closed,s.train,signal?.kind,age<1.4,document.fonts?.status].join('/');
  if(signal?.kind==='charge'&&age<.48){trayKey='';drawTray(g)}
  else{
   if(trayState!==trayKey){
    tray.width=cv.width;tray.height=Math.ceil(92*cv.height/levelHeight);
    drawTray(art(tray,420,92));trayKey=trayState
   }
   g.drawImage(tray,0,0,420,92)
  }
  g.restore();
  function drawTray(g){
  g.fillStyle='#2d3027';g.fillRect(0,0,420,Engine.FIELD_H-y);
  g.drawImage(ground,0,2300,960,120,0,0,420,92);g.fillStyle='#28312ada';g.fillRect(0,0,420,92);
  // Reuse a strip of the original wooden gate rather than inventing new art.
  const [u,v,w,h]=feltAtlas.slot2;g.drawImage(fiber,u,v,w,Math.min(18,h),0,0,420,7);
  const mint='#a3edce';
  label(g,s.train?'蓄能槽已關閉':r.closed?'末段收槽 · 槽已關閉':'星梭蓄能槽',98,18,17,r.closed?'#b7bca9':cream,'center',205);
  label(g,r.closed?'— / 8':r.count+' / 8',265,18,17,r.count===8?gold:mint,'center',78);
  for(let i=0;i<8;i++){
   const x=20+i*38;g.beginPath();g.roundRect(x-17,31,34,42,8);g.fillStyle='#3d4031';g.fill();g.strokeStyle='#ac997772';g.lineWidth=1.5;g.stroke();
   const flying=signal?.kind==='charge'&&age<.48&&i>=signal.before&&i<signal.before+signal.count&&!smallMotion.matches;
   if(i<r.count&&!flying){glow(g,x,52,28,r.count===8?'#ffd5779f':'#86d3b780');stampPart(g,'orb',x,52,29)}
   else{g.beginPath();g.arc(x,52,13,0,Math.PI*2);g.setLineDash([2,4]);g.strokeStyle='#d8cf9b66';g.stroke();g.setLineDash([])}
  }
  let hint=s.train?'最後一球 · ×1／×3／×5':r.closed?'剩餘時間繼續蒐集纖維':r.count===8?'滿囉！點一下放一顆':signal?.kind==='prepare'?'星梭要出發囉！':signal?.kind==='release'&&age<2?'星梭解放 ×'+signal.count+'！':'點槽放一顆　✦　剩 16 秒收槽';
  if(signal?.kind==='empty'&&age<1.4&&!r.closed)hint='蓄能槽空 · 繼續累積';
  label(g,hint,155,83,12,r.count===8?gold:mint,'center',305);
  }
  if(signal&&age>=0&&age<1.05){
   if(signal.kind==='charge'&&signal.count&&!smallMotion.matches){
    for(let i=0;i<signal.count;i++){const p=sat((age-i*.065)/.36);if(p>=1)continue;const x=mix((signal.index+.5)*35,20+(signal.before+i)*38,sm(p)),yy=mix(604*upperHeight/690,y+52,sm(p));glow(g,x,yy,24,'#a5ffd68e');stampPart(g,'orb',x,yy,26)}
   }
   if(signal.kind==='prepare'&&!smallMotion.matches){for(let i=0;i<signal.count;i++){const p=sm(sat(age/.6)),sx=20+i*38,ex=i%2?377:43;const xx=mix(sx,ex,p),yy=mix(y+52,119*upperHeight/690,p);glow(g,xx,yy,18,'#ffe2a86a');brush(g,'twinkle',xx,yy,10)}}
   if(signal.kind==='release'){
    const a=1-age/1.05;g.save();g.globalAlpha=a;glow(g,210,y+39,95,'#ffcf7b80');
    if(!smallMotion.matches)for(let i=0;i<signal.count;i++){const sx=20+i*38,ex=i%2?377:43,p=sm(sat(age/.68));let xx=mix(sx,ex,p),yy=mix(y+52,119,p);brush(g,'twinkle',xx,yy,13,13,age*4)}
    g.restore()
   }
  }
 }
 // Cached cut-paper lettering; existing wool texture is clipped inside the glyphs.
 let goPaper;
 function goCard(g,t){
  if(!goPaper){
   goPaper=document.createElement('canvas');goPaper.width=360;goPaper.height=160;
   const c=goPaper.getContext('2d'),mask=document.createElement('canvas');mask.width=360;mask.height=160;
   const m=mask.getContext('2d');
   for(const [i,ch] of [...'GO!'].entries()){
    const x=[83,185,269][i],y=[75,76,77][i],ang=[-.11,.06,.13][i];
    for(const v of [c,m]){
     v.save();v.translate(x,y);v.rotate(ang);v.font='900 101px MewlumiRound, sans-serif';v.textAlign='center';v.textBaseline='middle';v.lineJoin='round';
     if(v===c){v.strokeStyle='#653c3d';v.lineWidth=19;v.strokeText(ch,0,9);v.fillStyle='#ad7256';v.fillText(ch,0,9);v.strokeStyle='#9e6144';v.lineWidth=15;v.strokeText(ch,0,0);v.strokeStyle='#fff0cb';v.lineWidth=10;v.strokeText(ch,0,-2);v.fillStyle=['#eebd83','#f6d79d','#f5b8a6'][i];v.fillText(ch,0,-2)}
     else{v.fillStyle='#fff';v.fillText(ch,0,-2)}v.restore()
    }
   }
   m.globalCompositeOperation='source-in';m.drawImage(stampPartTexture(),0,0,360,160);
   c.globalAlpha=.23;c.drawImage(mask,0,0);c.globalAlpha=1;
  }
  g.save();g.translate(210,178+4*sin(t*4));const z=1+.035*sin(t*4);g.scale(z,z);g.globalAlpha=.91;g.drawImage(goPaper,-105,-47,210,94);g.restore();
  for(let i=0;i<5;i++){const a=i*2.4+t*.35;brush(g,'twinkle',210+cos(a)*102,177+sin(a)*33,5+5*(.5+.5*sin(t*3+i)),0,a,.65)}
 }
 function stampPartTexture(){const [x,y,w,h]=feltAtlas.bookwool,c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').drawImage(fiber,x,y,w,h,0,0,w,h);return c}
 function birthPage(g,s){
  const tr=s.birthTransition;if(!tr)return;
  const a=tr.age,H=levelHeight,enter=tr.kind==='enter',middle=enter?1.18:.52,begin=enter?.62:0,end=enter?1.78:1.12;
  if(enter&&a<1.25){
   const f=sm(sat(a/.82)),cy=H*.46;
   g.save();g.fillStyle='rgba(37,24,42,'+(.34*f)+')';g.fillRect(0,0,420,H);
   glow(g,210,cy,98,'#ffedc0bf');
   for(let i=0;i<25;i++){
    const col=i%5;if(!tr.w.recipe[col])continue;
    const u=sm(sat((a-i%5*.033)/.79)),angle=i*2.4+u*4.7;
    const x=mix(35+col*33+(i%3)*35,210+cos(angle)*22,u),y=mix(50+(i%5)*H*.135,cy+sin(angle)*19,u);
    brush(g,'orb'+col,x,y,18+8*sin(i*3)**2,0,angle,.83);brush(g,'twinkle',x+8,y-6,6,0,angle,.85)
   }g.restore()
  }
  if(a<begin)return;
  const progress=a<middle?sm(sat((a-begin)/(middle-begin))):1-sm(sat((a-middle)/(end-middle)));
  if(progress<=0)return;
  const x=420-(420+H*.24)*progress;
  g.save();
  for(let j=0;j<7;j++){const y=H*(j+.5)/7;glow(g,x+H*.12,y,130+45*progress,'#ffe9d2b3')}
  // Diagonal curling leaf, with front and folded edge from the existing paper atlas.
  g.beginPath();g.moveTo(x-H*.24,0);g.lineTo(420,0);g.lineTo(420,H);g.lineTo(x,H);g.closePath();g.clip();
  g.fillStyle='#f4d9b7';g.fillRect(0,0,420,H);brush(g,'paper',210,H/2,440,H+20);
  const grad=g.createLinearGradient(Math.max(-100,x-75),0,Math.max(-99,x+110),0);
  grad.addColorStop(0,'#704e4caa');grad.addColorStop(.3,'#ffe9c9');grad.addColorStop(.7,'#f8dcb5');grad.addColorStop(1,'#fff0d100');g.fillStyle=grad;g.fillRect(x-100-H*.24,0,220+H*.24,H);
  g.restore();
  for(let i=0;i<12;i++){const yy=(i*83+24)%H,xx=x-H*.24*(1-yy/H)+12*sin(i+a*7);if(xx>0&&xx<420)brush(g,'twinkle',xx,yy,6+i%4*3,0,a,.7)}
 }
 function paint(s,t,drawing){
  if(!ready)return;
  const g=art(cv,420,levelHeight);g.clearRect(0,0,420,levelHeight);
  const motion=smallMotion.matches?0:t;
  const b=null,scroll=0;
  if(s.loom.winding){g.save();felt.weaving(g,s);g.restore();birthPage(g,s);return}
  g.save();g.scale(1,upperHeight/690);g.beginPath();g.rect(0,0,420,690);g.clip();
  g.save();g.resetTransform();g.drawImage(plate,0,0);g.restore();
  g.save();g.translate(0,-scroll);
  if(scroll<636){
   if(s.planetIndex===0)felt.scene(g,motion);else planetMechanics(g,s,motion);
  feverGold(g,s,motion);
  if(!smallMotion.matches)for(let i=0;i<16;i++)brush(g,'twinkle',18+(i*179)%382,59+(i*43)%460,3+i%5,0,0,.44+.33*Math.sin(i+motion*1.7));
  const idle=!s.running&&!s.finished;
  const fade=s.intro?sm(sat((s.intro.p-.08)/.77)):(idle?0:1);
  const demo=[[88,224,2],[326,220,0],[308,328,4],[114,405,1],[295,460,3]];
  for(const p of s.pegs){
   g.globalAlpha=1;
   if(idle&&((p.y>=459&&p.y<=530&&(p.x>335||p.x<85))||demo.some(([x,y])=>Math.hypot(x-p.x,y-p.y)<39)||Math.hypot(p.x-210,p.y-354)<55||p.y>519))g.globalAlpha=fade;
   const size=2*p.r+.8;
   if(s.planetIndex===0)stampPart(g,'peg',p.x,p.y,size*1.23);else planetPeg(g,p,s.planetIndex);
   if(p.moving)brush(g,'twinkle',p.x,p.y-3,9)
  }
  g.globalAlpha=1-fade;
  if(idle)for(const [x,y,i] of demo){
   felt.bubble(g,i,x,y+2*Math.sin(motion+i),23)
  }
  g.globalAlpha=fade;
  if(fade)juiceTargets(g,s,motion);
  if(fade)for(const q of s.bubbles){
   growingBubble(g,s,q)
  }
  g.globalAlpha=1;
  if(s.train&&!b)arrivals(g,s);else gates(g,s,t);gateFalls(g,s);
  if(!smallMotion.matches)felt.paintDrops(g,s,t);
  for(const a of s.arrows)road(g,a,false);
  if(drawing)road(g,drawing,true);
  for(const b of s.balls){if(b.rail)road(g,b.rail.path,false);marble(g,b)}
  if(idle){
   g.save();g.globalAlpha=1-sm((s.intro?.p||0)/.35);
   const x=210,y=339+3*Math.sin(motion*2);
   g.save();
   const trail=g.createLinearGradient(112,407,x,y);
   trail.addColorStop(0,'#ffbda100');trail.addColorStop(1,'#ffe6bd');
   g.strokeStyle=trail;g.shadowColor='#ffb079';g.shadowBlur=6;
   for(let j=-1;j<=1;j++){g.beginPath();g.moveTo(112,407+7*j);g.bezierCurveTo(146,340+j*6,167,401+6*j,x,y);g.lineWidth=1.6;g.stroke()}
   g.restore();
   if(!s.intro){glow(g,x,y,49,'#fdd99d77');stampPart(g,'orb',x,y,64)}
   label(g,s.planet.name,210,388,25,cream);
   label(g,s.planetIndex===0?'一起去收毛絮吧！':s.planet.mechanic+'・一起去收毛絮！',210,417,15,gold);g.restore()
  }
  if(!b)header(g,s,motion);
  juiceNotice(g,s,motion);
  const spot=s.intro?arrival(g,s):null;
  drawMouse(g,s,motion);follow(g,s,t,drawing,spot);
  feverGold(g,s,motion,true);
  if((!s.running&&!s.intro&&!s.finished)||(s.train&&!s.finalLaunch&&s.time>=Engine.TRAIN_READY)){
   goCard(g,motion)
  }else if(s.card&&s.time-s.card.at<1.45){
   const u=s.time-s.card.at,a=Math.min(1,u*9,(1.45-u)*2.5);
   g.save();g.translate(210,151-9*Math.sin(Math.min(1,u*4)*Math.PI));g.scale(1+.09*Math.sin(Math.min(1,u*4)*Math.PI),1);g.globalAlpha=.74*a;
   g.beginPath();g.moveTo(-148,-20);g.lineTo(142,-24);g.lineTo(153,20);g.lineTo(-147,25);g.closePath();g.fillStyle='#594555';g.fill();
   label(g,s.card.text,0,0,29,s.card.color,'center',295);g.restore()
  }
  if(!b)for(const e of s.events.slice(-4)){
   const a=Math.min(1,e.ttl*2),x=clamp(e.x,48,372);
   g.save();g.globalAlpha=a;
   if(!smallMotion.matches)for(let i=0,n=Math.min(10,4+Math.floor(s.combo/4));i<n;i++){
    const angle=i*Math.PI*2/n,dist=7+(26+Math.min(20,s.combo))*(1.1-e.ttl);
    brush(g,'twinkle',e.x+dist*Math.cos(angle),e.y+dist*Math.sin(angle),4+2*(i%2))
   }
   if(!e.text.includes('移動木樁')&&!e.text.startsWith('FEVER')&&!e.text.startsWith('星梭解放')&&!e.text.startsWith('最後一球')&&!e.text.startsWith('末段解放')&&!e.text.startsWith('星梭分裂')&&!e.text.startsWith('同色連鎖')&&!Engine.SKILLS.some(name=>e.text.startsWith(name)))label(g,e.text,x,e.y-9,14,cream,'center',Math.min(x,420-x)*2);
   g.restore()
  }
  }
  g.restore();
  g.restore();
  reserveTray(g,s,t);birthPage(g,s);
 }
 return {layout,load,paint,icons}
}


// creek.js
// One settled state per round. Never credit from a dialog, animation or pointer callback.
function spinYield(colors,mul,hits=0,reserve=false){
 const raw=threadTotal(colors)*mul;
 const total=raw?Math.min(30,Math.round(5+(reserve?.74:.64)*Math.sqrt(raw)+Math.min(4,hits*.45))):0;
 const shares=colors.map(n=>raw?total*n*mul/raw:0),out=shares.map(Math.floor);
 let rest=total-threadTotal(out);
 const order=shares.map((n,i)=>i).sort((a,b)=>(shares[b]-out[b])-(shares[a]-out[a]));
 for(let i=0;i<rest;i++)out[order[i]]++;
 return {raw,total,colors:out}
}
function depositTrain(round,bag){
 if(!round.finished||round.receipt)return false;
 const receipt=spinYield(round.colors,round.mul,round.hits,!!round.reserve);
 const allocation=receipt.colors,remaining=allocation.slice(),used=remaining.map(()=>0);
 let made=0;
 // Distribute each colour across exact 100-fibre recipes; preserve all excess.
 for(let j=0;j<receipt.total;j++){
  const i=remaining.map((n,i)=>i).filter(i=>remaining[i]>0).sort((a,b)=>
   (allocation[b]*(j+1)/receipt.total-used[b])-(allocation[a]*(j+1)/receipt.total-used[a]))[0];
  remaining[i]--;used[i]++;made+=bankThread(bag,i,1)
 }
 bag.rounds++;bag.best=Math.max(bag.best,receipt.total);round.receipt={...receipt,made};
 return true
}

// One power per tail star. Store a selection preference separately from the save.
const tailAbility=[2,0,3,4,1];
function creekParty(){
 const cats=[...st.home,...st.port].filter(c=>typeof missionIsAway!=='function'||!missionIsAway(c.id,st));
 if(cats.length)return cats;
 return ['桃桃','小海','芋圓','奶油','橘子'].map((name,i)=>{
  const o={...base,star:i,coat:[1,2,7,0,3][i]};
  themeFor(o,[0,9,4,1,8][i]);
  return {id:'trial.'+i,name,o,guest:true}
 })
}
const creek=(()=>{
 const field=$('field'),scene=$('creek'),artwork=creekArt(),live=$('creekLive');
 let s,seed,party,selected,accumulator=0,gesture=null,view,ready=false,loading=false,blocked=false,lastDraw=-100;
 const active=()=>page==='pin'&&isStoryPlanet(st.world);
 const canPlay=()=>active()&&ready&&!blocked&&!turning&&$('cover').hidden&&!suspended&&!s?.birthTransition&&!s?.resultPending&&!['birth','newborn'].includes(s?.loom.winding?.mode);
 function cancel(){
  gesture=null
 }
 function inputs(){
  const w=s.loom.winding;
  field.classList.toggle('substage',!!w);if(w){$('reserveOne').hidden=true;$('reserveAll').hidden=true;$('mouseTarget').hidden=true;}if(w)$('companionSkill').hidden=true;
  const was=field.classList.contains('winding');field.classList.toggle('winding',!!w);
  if(ready&&was!==!!w)resize();
  $('weaveDex').hidden=!w||['birth','newborn'].includes(w.mode);
  $('rest').setAttribute('aria-label',w?'保留毛線球，離開誕生':'暫停與遊戲說明');
  $('current').setAttribute('aria-label',w?'畫圈捲線，然後撫摸毛線球':'點左或右拱門發射，在星梭前方畫線引導')
 }
 function wind(n){
  const w=s.loom.winding;if(!w)return;
  if(w.mode==='choose'){w.mode='wheel';fx('glass_001',.42);return}
  if(!['roll','pet'].includes(w.mode))return;
  const key=w.mode==='pet'?'pet':'wind',before=Math.floor(w[key]*5);w[key]=sat(w[key]+n+1e-10);
  if(Math.floor(w[key]*5)>before)fx('cloth2',.53,.8+w[key]*.4)
 }
 function startBirth(){
  if(!s||!active()||s.running&&!s.finished||s.intro||s.birthTransition||s.loom.winding||foreign||st.pending||!st.shuttle.yarn.length)return false;
  if(st.port.length>=10){toast('星願港已滿，毛線球已保留。');return false}
  setMusicScene('birth');const bag=st.shuttle;
  if(!bag.birthCat){recipeView(startBirth);s.resetAfterResult=false;return true}
  const recipe=bag.yarn[0].slice(),win=weightedWish(recipe,stream(bag.birthSeed)());
  const weights=recipe.map(v=>v*100/village.cost);let a=-Math.PI/2;
  const sectors=weights.flatMap((v,i)=>{if(!v)return [];const span=v*Math.PI/50,mid=a+span/2;a+=span;return [{i,mid,span}]});
  closeModal(false);s.resetAfterResult=false;cancel();
  const w={mode:'roll',at:0,age:0,wind:0,shown:0,pet:0,win,recipe,seed:bag.birthSeed,weights,sectors};
  s.birthTransition={kind:'enter',age:0,w,switched:false};fx('glass_001',.35,.9);
  live.textContent='毛絮聚集，準備編織。';syncFrames();return true
 }
 function returnBirth(destination=null){s.birthTransition={kind:'return',age:0,switched:false,w:s.loom.winding,destination};cancel();syncFrames()}
 function transitionFrame(dt){
  const tr=s.birthTransition;tr.age+=dt;
  const middle=tr.kind==='enter'?1.18:.52,end=tr.kind==='enter'?1.78:1.12;
  if(!tr.switched&&tr.age>=middle){tr.switched=true;if(tr.kind==='return')clearBirthReveal();s.loom.winding=tr.kind==='enter'?tr.w:null;inputs();fx('open_002',.23,.8)}
  if(tr.age>=end){s.birthTransition=null;if(tr.kind==='return'){s.afterBirth=true;setMusicScene('pin');if(tr.destination)turnRoute(tr.destination,tr.destination==='port'?qiAfterBirth:null)}
   else live.textContent='畫圈捲毛線。'}
 }
 function completeYarn(){
  const w=s.loom.winding;if(!w||w.pet<1||w.done)return;
  w.done=true;const c=consumeYarnCat(w.recipe,w.win,w.seed);
  if(!c){returnBirth();return}
  fx('maximize_005',.55);showNewborn(c,w)
 }
 function showNewborn(c,w){
  w.mode='newborn';w.name=c.name;w.revealReady=false;w.done=true;cancel();
  birthReveal(c,returnBirth,()=>{w.revealReady=true});
 }
 function recoverBirth(c){
  if(!s||!c)return false;
  setMusicScene('birth');const win=Number.isInteger(c.o.wish)?c.o.wish:Math.max(0,[1,4,0,2,3].indexOf(c.o.star));
  const w={mode:'newborn',at:12.65,age:12.65,wind:1,shown:1,pet:1,win,weights:[20,20,20,20,20],sectors:[],done:true};
  s.loom.winding=w;inputs();showNewborn(c,w);syncFrames();return true
 }
 function phaseFrame(dt){
  const w=s.loom.winding;if(!w)return;
  w.age+=dt;
  if(w.mode==='roll'){
   w.shown=Math.min(w.wind,w.shown+dt*.25);
   w.at=Math.min(1.94+w.shown*3.9,w.at+dt*1.45);
   if(w.shown>=1&&w.at>=5.83)w.mode='rise';
  }else if(w.mode==='rise'){
   w.at=Math.min(7.08,w.at+dt*1.1);
   if(w.at>=7.08){w.mode='choose';live.textContent='點一下毛線球，看看願望石。'}
  }else if(w.mode==='wheel'){
   w.at=Math.min(9.56,w.at+dt*.88);
   if(w.at>=9.56){w.mode='pet';fx('glass_001',.42);live.textContent='願望石 '+Engine.NAMES[w.win]+'，請撫摸毛線球'}
  }else if(w.mode==='pet'){
   w.at=Math.min(9.56+w.pet*1.92,w.at+dt*1.25);
   if(w.pet>=1&&w.at>=11.47){w.mode='birth';$('weaveDex').hidden=true;cancel()}
  }else if(w.mode==='birth'&&!w.done){
   w.at=Math.min(12.65,w.at+dt*.9);
   if(w.at>=12.65)completeYarn()
  }else if(w.mode==='newborn'&&w.revealReady){w.at=Math.min(14.8,w.at+dt*1.2)}
 }
 function spinFrame(dt){
  const event=Fiber.advance(s,dt);
  if(event==='push')fx('switch_002',.40,.7);
  if(event==='award'){fx('confirmation_002',.5,1.21);live.textContent='自動收成 '+s.loom.lastBonus+' 點'}
 }
 function visit(){
  seed=nextKey()||1;
  party=creekParty();
  let prior;
  try{prior=localStorage.getItem('mewlumi.follower')}catch{}
  selected=party.find(c=>c.id===prior)||party[0];
  const companion=tailAbility[selected.o.star];
  // Fiber places the starting bubbles and reserves the prop footprints.
  s=Engine.create(seed,companion,st.world);
  Fiber.attach(s,seed,true);Engine.attachMouse(s,seed);s.polish=true;s.follower=selected;accumulator=0;cancel();inputs();
  if(!loading){
   loading=true;
   artwork.load(()=>{ready=true;$('loadingCreek').hidden=true;if(active())resize()})
  }
  live.textContent=s.planet.name+'，點左或右拱門開始。'+s.planet.desc;
  $('talent').disabled=false;describe()
 }
 function resize(){
  if(!active()||!s)return;
  cancel();
  const style=getComputedStyle(scene),w=scene.clientWidth,h=scene.clientHeight;
  const left=parseFloat(style.paddingLeft),top=parseFloat(style.paddingTop);
  const width=w-left-parseFloat(style.paddingRight),height=h-top-parseFloat(style.paddingBottom);
  // Match the approved 9:16 layout, and use extra height on tall phones without stretching the tray.
  const levelHeight=s.loom.winding?747:clamp(420*height/Math.max(width,1),Engine.FIELD_H,840);
  const upperHeight=s.loom.winding?690:Engine.FIELD_UPPER+levelHeight-Engine.FIELD_H;
  const scale=Math.min(width/420,height/levelHeight);
  blocked=width<292||height<480||matchMedia('(orientation: landscape) and (pointer:coarse)').matches;
  $('rotateHint').hidden=!blocked;
  if(blocked){blur();return}
  const x=left+(width-420*scale)/2,y=top+(height-levelHeight*scale)/2;
  view={w,h,x,y,scale,seed,planetIndex:s.planetIndex,levelHeight,upperHeight,dpr:Math.min(matchMedia('(pointer:coarse)').matches?1.5:2.5,devicePixelRatio||1,2400/Math.max(w,h))};
  Object.assign(field.style,{left:x+'px',top:y+'px',width:420*scale+'px',height:levelHeight*scale+'px'});
  const center=y=>100*y*upperHeight/690/levelHeight+'%';
  for(const id of ['west','east'])$(id).style.top=s.loom.winding?'':center(117);
  $('rest').style.top=s.loom.winding?'':center(32);
  $('threadBag').style.top=s.loom.winding?'':center(31);
  $('talent').style.top=s.loom.winding?'':center(663);
  artwork.layout(view);artwork.paint(s,gameTime);syncReserveButtons();syncMouseButton()
 }
 function syncReserveButtons(){
  const one=$('reserveOne'),all=$('reserveAll'),r=s?.reserve;
  const visible=!!(r&&view&&!s.loom.winding&&!s.birthTransition&&!s.train&&!s.finished&&!r.closed);
  one.hidden=all.hidden=!visible;if(!visible)return;
  const can=!!(r.count&&s.running&&!s.intro&&s.time<44);
  one.disabled=all.disabled=!can;
  const center=100*(view.upperHeight+46)/view.levelHeight+'%';
  one.style.top=all.style.top=center;
  one.style.height=Math.max(44,92*view.scale)+'px';
  all.style.height=Math.max(44,58*view.scale)+'px';
  if(one.dataset.stock!==String(r.count)){
   one.dataset.stock=String(r.count);one.setAttribute('aria-label','釋放一顆星梭，現有 '+r.count+' 顆');
   all.setAttribute('aria-label','一次放出 '+r.count+' 顆星梭')
  }
 }
 function activateReserve(all=false){
  if(!canPlay()||!Engine.releaseReserve(s,all))return;
  fx('glass_001',.42,1.12);live.textContent=all?'準備放出全部蓄星！':'準備放出一顆蓄星！';syncReserveButtons()
 }
 function syncMouseButton(){
  const el=$('mouseTarget'),m=s?.mouse,visible=!!(m&&m.status==='active'&&s.running&&!s.train&&!s.finished&&!s.loom.winding&&!s.birthTransition&&view);
  el.hidden=!visible;if(!visible)return;
  el.style.left=100*m.x/420+'%';el.style.top=100*m.y*view.upperHeight/690/view.levelHeight+'%';
  el.style.width=el.style.height=Math.max(44,Math.min(76,65*view.scale))+'px';
 }
 function chaseMouse(){
  if(!canPlay()||!Engine.shooMouse(s))return;
  $('mouseTarget').hidden=true;voice('meow7',s.follower.o,true);fx('glass_001',.35,1.13);
  live.textContent=s.follower.name+' 把小黑鼠趕走了！';artwork.paint(s,gameTime)
 }
 function syncSkillButton(){
  const el=$('companionSkill'),ready=!!(s&&s.running&&!s.train&&!s.finished&&s.mouse?.status!=='shoo'&&s.skillEnergy>=Engine.SKILL_MAX&&!s.skillRequested&&!s.loom.winding&&!s.birthTransition&&view);
  if(el.hidden===ready)el.hidden=!ready;
  if(!ready)return;
  const p=s.companionPose||{x:52,y:497};
  el.style.left=(100*p.x/420)+'%';el.style.top=(100*p.y*view.upperHeight/690/view.levelHeight)+'%'
 }
 function activateSkill(){
  if(!canPlay()||!Engine.requestSkill(s))return;
  $('companionSkill').hidden=true;live.textContent='喵！準備施放願星之力。';
  fx('glass_001',.36,1.18)
 }
 function shoot(side){
  if(!canPlay()||s.loom.winding)return;
  if(s.finished||s.intro)return;
  if(!s.running){
   s.intro={side,p:0,duration:.6};
   $('talent').disabled=true;fx('glass_001',.36,1.1)
  }else if(s.train){
   if(!Engine.manualLaunch(s,side))return;
   fx('maximize_005',.65);live.textContent='最後一球，瞄準亮燈車廂'
  }else if(side!==s.side){Engine.select(s,side);fx('switch_002',.3)}
 }
 function point(e){
  const r=gesture?.bounds||field.getBoundingClientRect();
  return {x:(e.clientX-r.left)*420/r.width,y:(e.clientY-r.top)*(s.loom.winding?747:(view?.levelHeight??Engine.FIELD_H)*690/(view?.upperHeight??Engine.FIELD_UPPER))/r.height}
 }
 function append(e){
  if(!gesture||gesture.id!==e.pointerId)return;
  if(gesture.mode){
   const q=point(e),p=gesture.last,dist=Math.hypot(q.x-p.x,q.y-p.y);
   if(dist<1.4)return;
   gesture.last=q;gesture.travel+=dist;
   if(q.y>256&&p.y>256){
    const w=s.loom.winding;if(w.mode==='pet')w.touch={x:q.x*276/420,y:q.y*491/747};
    const a=p.x-210,b=p.y-525,x=q.x-210,y=q.y-525;
    const angle=Math.abs(Math.atan2(a*y-x*b,a*x+b*y));
    if(w.mode==='roll')wind(Math.max(dist/2600,Math.min(angle/22,dist/1600)));
    else if(w.mode==='pet')wind(dist/1250)
   }
   return
  }
  if(!gesture.drag&&Math.hypot(e.clientX-gesture.x,e.clientY-gesture.y)>8)gesture.drag=true;
  if(!gesture.drag||!s.running||s.train&&!s.finalLaunch)return;
  const last=gesture.points.at(-1),p=point(e);
  if(Math.hypot(last.x-p.x,last.y-p.y)<1||gesture.line?.total>=119.999)return;
  gesture.points.push(p);
  gesture.line=Engine.linePath(gesture.points,s.train?590:560)
 }
 field.onpointerdown=e=>{
  if(!canPlay()||s.intro||gesture||e.button!==0||!['west','east','current'].includes(e.target.id))return;
  const w=s.loom.winding;
  if(w){
   const p=point(e);
   if(w&&p.y<240)return;
   e.preventDefault();field.setPointerCapture(e.pointerId);
   gesture={bounds:field.getBoundingClientRect(),mode:'wind',id:e.pointerId,last:p,down:p,travel:0};
   return
  }
  if(s.landing>=0||point(e).y>690)return;
  const side=e.target.id==='west'?'left':e.target.id==='east'?'right':null;
  if(!side&&(!s.running||s.train&&!s.finalLaunch))return;
  e.preventDefault();field.setPointerCapture(e.pointerId);
  gesture={bounds:field.getBoundingClientRect(),id:e.pointerId,side,x:e.clientX,y:e.clientY,points:[point(e)],drag:false}
 };
 field.onpointermove=append;
 field.onpointerup=e=>{
  if(!gesture||e.pointerId!==gesture.id)return;
  append(e);const a=gesture;
  if(a.mode){
   if(a.travel<7)wind(.1);
   if(s.loom.winding)s.loom.winding.touch=null;
   cancel();return
  }
  cancel();
  if(!canPlay())return;
  if(!a.drag&&a.side)shoot(a.side);
  else if(a.drag&&a.line&&Engine.addLine(s,a.points))fx('open_002',.19,1.26)
 };
 field.onpointercancel=field.onlostpointercapture=e=>{if(gesture?.id===e.pointerId)cancel()};
 field.oncontextmenu=e=>e.preventDefault();
 $('rest').onclick=()=>{if(!canPlay())return;if(s.loom.winding){s.loom.winding=null;setMusicScene('pin');inputs();if(s.receipt)result();else basketView()}else menu()};
 $('weaveDex').onclick=()=>{if(canPlay()&&s.loom.winding)planetDex(st.world)};
 $('threadBag').onclick=()=>{if(canPlay())basketView()};
 $('talent').onclick=()=>{if(canPlay()){if(s.running&&s.skillEnergy>=Engine.SKILL_MAX)activateSkill();else menu()}};
 $('companionSkill').onclick=activateSkill;
 $('mouseTarget').onclick=chaseMouse;
 $('reserveOne').onclick=()=>activateReserve(false);$('reserveAll').onclick=()=>activateReserve(true);
 for(const id of ['west','east'])$(id).onclick=e=>{if(e.detail===0)shoot(id==='west'?'left':'right')};
 function key(e){
  if(!s||!canPlay()||e.repeat||turning||e.ctrlKey||e.metaKey||e.altKey)return;
  if(e.target.matches('button:focus-visible')&&['Space','Enter'].includes(e.code))return;
  if(['Space','Enter','ArrowDown'].includes(e.code)&&s.loom.winding){
   wind(.1);
   e.preventDefault();return
  }
  if(['KeyP','Escape'].includes(e.code))menu();
  else if(['KeyA','ArrowLeft'].includes(e.code))shoot('left');
  else if(['KeyD','ArrowRight'].includes(e.code))shoot('right');
  else if(e.code==='Space')shoot(s.side);
  else return;
  e.preventDefault()
 }
 function blur(){if(active()&&!s?.birthTransition&&!s?.loom.winding&&(s?.running||s?.intro)&&$('cover').hidden)menu()}
 window.addEventListener('blur',blur);
 function colorRow(values){
  if(!values)return '<div class="companions">'+party.map((c,i)=>
   '<button data-act="creekSkill" data-v="'+i+'" aria-pressed="'+(c===selected)+'">'+portrait(c.o,51)+
   '<b>'+safe(c.name)+'</b><small>'+Engine.SKILLS[tailAbility[c.o.star]]+'</small></button>').join('')+'</div>';
  return '<div class="crumbs">'+Engine.NAMES.map((n,i)=>'<span><img alt="" src="'+artwork.icons[i]+'">'+n+' '+values[i]+'</span>').join('')+'</div>'
 }
 const leaf=()=>btn('翻頁回星願港','creekHome','corner','port');
 function menu(){
  if(!active()||!s||!ready||s.birthTransition||s.loom.winding)return;
  if(s.finished){if(s.receipt)return result();return}
  const playing=s.running||!!s.intro;
  const text=playing?'暫停中　·　剩 '+Math.ceil(60-s.time)+' 秒':'第 '+(s.planetIndex+1)+' 關　·　'+s.planet.name;
  popup('<h2>'+text+'</h2>'+
   (playing?colorRow(s.colors):'<p>'+(selected.guest?'還沒有貓咪？先找個朋友陪你玩！':'今天想跟誰一起出發？')+'</p>'+colorRow())+'<p>'+safe(s.planet.mechanic+'：'+s.planet.desc)+'</p>'+
   '<div class="pauseSkill"><small>跟隨夥伴・願星之力</small><b>'+safe(selected.name)+'　·　'+Engine.SKILLS[s.companion]+'</b><p>'+Engine.SKILL_DESC[s.companion]+'</p></div>'+
   btn(playing?'繼續遊戲':'回到星球','creekPlay','primary')+
   '<div class="notes">'+btn(vol.mute?'開啟聲音':'靜音','sound')+btn('毛線籃','basket')+btn('設定・地圖','routeHub')+(!playing?btn('誕生秘密','qiBirthSecret')+btn('願星技能','qiSkills')+(!st.born&&st.world===firstPlanet?btn('領初願之子','qiFirstClaim'): ''):'')+'</div>'+
   '<details class="tips"><summary>怎麼玩？</summary><p>點拱門發球，畫線只引導有梭子核心的本體；空泡泡分身會自動收集毛絮，不計蓄星。</p><p>綠燈存球；點蓄星槽放一顆，按「全放」放出目前全部。剩 16 秒時收槽。金燈增加願星之力，點貓咪施放技能。</p><p>遇到小黑鼠，趕快點牠請夥伴幫忙，不然牠會偷走一顆正在運行的本體星梭。列車到了，記得自己發最後一球。</p></details>'+leaf(),'crease pauseBook');
  const sound=q('#modal [data-act="sound"]');
  sound.onclick=()=>{sound.textContent=vol.mute?'靜音':'開啟聲音'}
 }
 function describe(){
  $('talent').setAttribute('aria-label','更換跟隨夥伴，目前為'+selected.name+'，願望之力為'+Engine.SKILLS[s.companion])
 }
 function choose(i){
  if(s.running||s.finished||s.intro||!party[i])return;
  selected=s.follower=party[i];s.companion=tailAbility[selected.o.star];
  try{localStorage.setItem('mewlumi.follower',selected.id)}catch{}
  const scroll=q('.companions')?.scrollTop||0;
  describe();menu();q('.companions').scrollTop=scroll;artwork.paint(s,gameTime)
 }
 function home(target='port'){
  if(!s.running&&!s.intro&&!(s.finished&&!s.receipt))return turnHome(true,target);
  popup('<h2>翻頁離開這一局？</h2><p>已存的纖維會留下，還沒收成的就沒了喔。</p>'+btn('繼續遊戲','creekPlay','primary')+
   '<div class="notes">'+btn('放棄本局並翻頁','creekLeave','',target)+'</div>','crease')
 }
 function retry(){closeModal();if(s.finished){visit();resize()}}
 function canRestock(){return !!s&&!s.running&&!s.intro&&!s.birthTransition&&!s.loom.winding}
 function hatch(){if(!startBirth())toast('需要一顆完整毛線球與星願港空位。')}
 function resume(){closeModal()}
 function result(){
  cancel();s.loom.winding=null;inputs();
  const b=st.shuttle,{total,made}=s.receipt;
  const won=Fiber.passed(s);
  popup('<h2>'+(won?'大豐收！':'收成囉！')+'</h2><p>'+(s.landing>=0?'列車 ×'+s.mul:'列車到站')+'</p>'+
   '<div class="equation">+'+total+' 束</div>'+colorRow(s.receipt.colors)+
   (s.unlockedNext?'<p class="planet-unlock">✦ 新星球已解鎖：'+safe(worlds[s.planetIndex+1][0])+'！回港搭乘星願列車。</p>':'')+'<p>'+(made?'織好 '+made+' 顆毛線球！　':'')+'下一球 '+threadTotal(b.loose)+' / 100</p>'+threadBar(b.loose)+
   (foreign||fault?'<p>未存入瀏覽器，請匯出備份。</p>'+btn('匯出備份','export','pill'):'')+
   (b.yarn.length?btn('編織星糰喵','creekBirth','primary'):'')+btn('再玩一局','creekAgain','primary')+'<div class="notes">'+btn('毛線籃','basket')+btn('設定','settings')+'</div>'+leaf(),'crease',()=>{
    if(s.finished)s.resetAfterResult=true
   })
 }
 function noticeReady(){
  if(s.yarnNotice||foreign||st.pending)return;
  const preview=spinYield(s.colors,s.mul,s.hits,!!s.reserve);
  if(threadTotal(st.shuttle.loose)+preview.total<village.cost)return;
  s.yarnNotice=true;announce('毛線備妥囉','#ffe7ac');live.textContent='毛線備妥囉，本局結束後就能編織。';
 }
 function announce(text,color='#ffe7ac'){const item={text,color,at:s.time};if(!s.card||s.time-s.card.at>=1.2)s.card=item;else{(s.cardQueue??=[]).push(item);if(s.cardQueue.length>3)s.cardQueue.shift()}}
 function buzz(n){if(!vol.mute)globalThis.navigator?.vibrate?.(n)}
 function step(dt){
  const chains=s.juice?.chains||0,bursts=s.juice?.bursts||0,stored=s.reserve?.signal,energy=s.skillEnergy;
  const train=s.train,hits=s.gateHits,used=s.skillsUsed,pops=s.combo,fevers=s.fevers,old=s.balls.find(b=>!b.echo),speed=old?.vy;
  accumulator+=dt;
  while(accumulator>=Engine.DT&&!s.finished){
   const flash=s.gateFlash,beforeSkill=s.skillsUsed,mouseBefore=s.mouse?.status;Engine.update(s,Engine.DT);accumulator-=Engine.DT;
   if(s.mouse?.status!==mouseBefore){const status=s.mouse?.status;if(status==='active'){fx('pluck_001',.26,1.16);live.textContent='小黑鼠出現了！點牠請夥伴驅趕。'}else if(status==='stolen'){fx('drop_002',.32,.91);live.textContent='小黑鼠偷走一顆星梭，下一顆要來囉。'}else if(status==='retreated'){live.textContent='小黑鼠沒有找到星梭，悄悄跑走了。'}}
   if(s.skillsUsed>beforeSkill){
    s.skillCard={at:s.time,text:Engine.SKILLS[s.companion],color:Engine.COLORS[s.companion]};
    live.textContent=s.follower.name+'：'+s.skillCard.text+'！';
    voice('meow7',s.follower.o,true)
   }
   if(s.gateFlash!==flash){const kind=s.gateFlash.kind;fx('glass_001',.44,kind==='charge'?1.23:kind==='train'?1.13:1.06);if(kind==='release'||kind==='train')buzz(22)}
   if(s.polish&&!s.finished)noticeReady()
  }
  if(!s.reserve)spinFrame(dt);
  if(s.finished){
   cancel();
   if(!s.reserve&&(s.loom.board||s.loom.pending.length))return;
   if(depositTrain(s,st.shuttle)){
    s.unlockedNext=harvestPlanetProgress(st,s.planetIndex,s.receipt.total);
    s.resultStored=!foreign&&persist();s.resultPending=true;s.visualTail=0;
    fx('confirmation_002',.6);live.textContent='本局收集 '+s.receipt.total+' 束';
   }
   if(s.resultPending){
    s.visualTail=(s.visualTail||0)+dt;
    const duration=effectsReduced()?.18:.34,now=s.time+(s.drainTime||0)+s.visualTail;
    if(s.gateVisuals?.some(v=>now-v.at<duration)&&s.visualTail<.4)return;
    s.resultPending=false;
    if(s.resultStored&&st.shuttle.yarn.length&&startBirth())return;
    result();
   }
   return
  }
  if(energy<Engine.SKILL_MAX&&s.skillEnergy>=Engine.SKILL_MAX){live.textContent='願星之力滿了！點貓咪施放。';fx('glass_001',.35,1.28)}
  if(s.card&&s.time-s.card.at>=1.2&&s.cardQueue?.length)s.card={...s.cardQueue.shift(),at:s.time};
  if(s.train&&!train){s.cardQueue=[];s.card=null;announce('最後一球！')}
  if(s.reserve?.signal&&s.reserve.signal!==stored&&s.reserve.signal.kind==='release')announce('星梭爆發 ×'+s.reserve.signal.count);
  if((s.juice?.bursts||0)>bursts)announce('星梭爆發');
  if((s.juice?.chains||0)>chains)announce('同色共鳴',s.juice.banner?.color);
  if(fevers!==s.fevers){s.feverCardAt=s.time;fx('glass_001',.55,1.32)}
  if(s.train&&!train){
   cancel();fx('bong_001',.52,1.42);live.textContent='列車到囉！'
  }else if(s.reserve?.signal&&s.reserve.signal!==stored){
   const r=s.reserve.signal;
   if(r.kind==='release'){buzz(30);fx('maximize_005',.65,1.12);fx('confirmation_002',.45);live.textContent='星梭解放 '+r.count+' 顆！'}
   else if(r.kind==='prepare'){fx('glass_001',.36,.8);live.textContent='星梭準備爆發！'}
   else if(r.kind==='charge'){fx('glass_001',.30,1.25);live.textContent=r.count?'蓄星 +'+r.count+'　'+s.reserve.count+'/8':'蓄星已滿'}
   else live.textContent='蓄能槽空，累積願星技能'
  }else if((s.juice?.bursts||0)>bursts){buzz(30);fx('maximize_005',.65,1.16);fx('bong_001',.32);live.textContent='星梭分裂！大量星梭收集泡泡'}
  else if((s.juice?.chains||0)>chains){buzz(24);fx('confirmation_002',.65,1.28);fx('glass_001',.43,1.35);live.textContent='同色共鳴！附近同色泡泡一起爆開'}
  else if(used!==s.skillsUsed||fevers!==s.fevers){buzz(28);fx('confirmation_002',.47,1.16)}
  else if(hits!==s.gateHits){}
  else if(s.combo>pops){fx('glass_001',.30+Math.min(.19,s.combo*.012),1+Math.min(.65,s.combo*.055));if(s.combo%3===0)buzz(Math.min(24,5+s.combo))}
  else if(old&&old.vy-speed< -60)fx('pluck_001',.23,.92+old.x/1400)
 }
 function frame(t,dt){
  if(!ready||blocked||turning||!s||!$('cover').hidden)return;
  if(s.afterBirth){s.afterBirth=false;if(s.finished&&s.receipt){result();return}}
  if(s.resetAfterResult){visit();resize();return}
  if(s.birthTransition){transitionFrame(dt);}
  else if(s.intro){
   const a=s.intro;
   a.p=Math.min(1,a.p+dt/a.duration);
   if(a.p===1){
    s.intro=null;Engine.start(s,a.side);fx('maximize_005',.43);
    live.textContent='在球前方畫短線，引導星梭'
   }
  }else if(s.loom.winding){phaseFrame(dt);const still=s.loom.winding?.mode==='newborn'&&s.loom.winding.at>=14.8;if(t-lastDraw<(still?250:33))return}
  else if(s.running||s.finished&&(!s.receipt||s.resultPending))step(dt);
  else if(t-lastDraw<50)return;
  artwork.paint(s,gameTime,gesture?.line);syncSkillButton();syncReserveButtons();syncMouseButton();lastDraw=t
 }
 return {visit,cancel,active,followerId:()=>s?.follower?.id,roundActive:()=>!!(s&&(s.running||s.intro||s.resultPending||s.finished&&!s.receipt)&&!s.birthTransition),resize,frame,key,menu,choose,resume,retry,blur,home,hatch,recoverBirth,canRestock,activateSkill,activateReserve}
})();


// firstchild-companion.js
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


// ready.js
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


})();
