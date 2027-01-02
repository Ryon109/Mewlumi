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
