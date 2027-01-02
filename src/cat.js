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

