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

