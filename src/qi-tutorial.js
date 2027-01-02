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
