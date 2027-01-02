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
 {place:'星溪小橋',events:['在木橋上看小魚吐泡泡','把溪水裡倒映的星星當成新朋友'],palette:['#8daeaa','#78a194','#b1c0a0']},
 {place:'蘑菇森林',events:['在巨大香菇傘下顧起自己的小野餐','發現一朵比耳朵還大的蘑菇'],palette:['#9da883','#789b7d','#bdbe99']},
 {place:'月光樹洞',events:['在老樹洞裡發現星星閃爍的祕密','和樹洞旁的小螢火蟲玩了躲貓貓'],palette:['#a7a19d','#838d91','#adac99']},
 {place:'日出草丘',events:['爬上草丘看遠方的太陽','沿著風留下的金色草浪散步'],palette:['#afbc8a','#8eaa78','#c9cb8f']},
 {place:'雲朵小徑',events:['在棉花般的雲朵旁追逐風車','坐在小徑的雲朵邊緣，慢慢數星星'],palette:['#a9c1c4','#91aeb9','#d2c9d5']}
]);
function missionFreeAdventure(r){
 const random=stream(r.seed^0x651cb139),index=Math.floor(random()*FREE_LANDMARKS.length),d=FREE_LANDMARKS[index],phase=index===4?0:index===3?2:Math.floor(random()*3);
 const time=['晨光','午後','星夜'][phase],eventIndex=Math.floor(random()*d.events.length),event=d.events[eventIndex];
 const ending=['想把這份小小的開心也帶回家。','回程時還在喵喵叫，彷彿有好多故事。','把風景藏進心裡，期待下次再來。'][Math.floor(random()*3)];
 return {place:d.place,time,event,index,phase,eventIndex,letter:time+'時分，'+r.cats[0].name+'來到'+d.place+'，'+event+'。'+ending}
}
function missionFreeAdventureArt(r){
 const a=missionFreeAdventure(r),random=stream(r.seed^0xbdce548c),land=FREE_LANDMARKS[a.index],c=document.createElement('canvas');c.width=960;c.height=720;const g=c.getContext('2d');
 const night=a.phase===2,dawn=a.phase===0,sky=night?['#383852','#77779a']:dawn?['#b9c4b0','#ffd8ad']:['#b8d4d5','#eee1c1'];
 const skyGrad=g.createLinearGradient(0,0,0,510);skyGrad.addColorStop(0,sky[0]);skyGrad.addColorStop(1,sky[1]);g.fillStyle=skyGrad;g.fillRect(0,0,960,720);
 const tint=(col)=>{if(!night)return col;const v=parseInt(col.slice(1),16),q=[(v>>16)&255,(v>>8)&255,v&255];return '#'+q.map((x,i)=>Math.floor(x*.78+[25,21,41][i]).toString(16).padStart(2,'0')).join('')};
 function paper(col,path,sh=8){g.save();g.shadowColor=night?'#1a17346b':'#56423553';g.shadowBlur=sh;g.shadowOffsetY=sh*.48;g.fillStyle=tint(col);g.beginPath();path();g.closePath();g.fill();g.restore()}
 function oval(x,y,rx,ry,col,shadow=5,rot=0){paper(col,()=>g.ellipse(x,y,rx,ry,rot,0,Math.PI*2),shadow)}
 function stroke(col,w,path){g.save();g.strokeStyle=tint(col);g.lineWidth=w;g.lineJoin=g.lineCap='round';g.beginPath();path();g.stroke();g.restore()}
 function fleck(x,y,col,size=3){paper(col,()=>{g.moveTo(x,y-size);g.lineTo(x+size*.3,y-size*.3);g.lineTo(x+size,y);g.lineTo(x+size*.3,y+size*.3);g.lineTo(x,y+size);g.lineTo(x-size*.3,y+size*.3);g.lineTo(x-size,y);g.lineTo(x-size*.3,y-size*.3)},1)}
 function cloud(x,y,s,col='#f4e5cf'){paper(col,()=>{g.moveTo(x-65*s,y+12*s);g.quadraticCurveTo(x-95*s,y-14*s,x-47*s,y-28*s);g.quadraticCurveTo(x-35*s,y-72*s,x+14*s,y-44*s);g.quadraticCurveTo(x+50*s,y-60*s,x+66*s,y-22*s);g.quadraticCurveTo(x+105*s,y-11*s,x+77*s,y+16*s);g.closePath()},6)}
 oval(dawn?655:755,dawn?193:111,50,50,night?'#ede6cf':'#ffeabd',9);
 if(night){for(let i=0;i<34;i++)fleck(30+random()*900,24+random()*255,'#f6eedc',1.5+random()*4)}else{for(let i=0;i<3;i++)cloud(110+i*326,92+random()*110,.7+random()*.5)}
 for(let i=0;i<3;i++)paper(land.palette[i],()=>{const y=275+i*88;g.moveTo(-10,y+35);g.bezierCurveTo(180,y-95,350,y+74,520,y+4);g.bezierCurveTo(710,y-82,855,y+60,980,y-22);g.lineTo(980,730);g.lineTo(-10,730)});
 paper(a.index===5?'#e6d9d0':'#d8c39d',()=>{g.moveTo(342,730);g.bezierCurveTo(460,603,615,490,538,388);g.lineTo(577,390);g.bezierCurveTo(682,518,555,641,636,730)});
 const tree=(x,y,s)=>{paper('#8e735e',()=>{g.moveTo(x-15*s,y);g.lineTo(x-8*s,y-115*s);g.lineTo(x+10*s,y-115*s);g.lineTo(x+18*s,y)});for(let i=0;i<5;i++)oval(x+(i%3-1)*29*s,y-(109+Math.floor(i/3)*30)*s,39*s,41*s,['#a8b08b','#8fa17f','#bac49c'][i%3],6)};
 function flower(x,y,s,col){stroke('#789571',Math.max(2,4*s),()=>{g.moveTo(x,y);g.quadraticCurveTo(x-7*s,y-30*s,x,y-55*s)});oval(x-9*s,y-20*s,7*s,15*s,'#96ad81',3,-.7);for(let j=0;j<5;j++){const t=j*1.257;oval(x+Math.cos(t)*13*s,y-55*s+Math.sin(t)*13*s,10*s,12*s,col,3,t)}oval(x,y-55*s,7*s,7*s,'#ecd4a1',2)}
 function mushroom(x,y,s,col){paper('#eaddc0',()=>{g.moveTo(x-12*s,y);g.quadraticCurveTo(x-19*s,y-58*s,x-9*s,y-78*s);g.lineTo(x+12*s,y-78*s);g.quadraticCurveTo(x+23*s,y-36*s,x+14*s,y)});paper(col,()=>{g.moveTo(x-60*s,y-57*s);g.quadraticCurveTo(x-20*s,y-143*s,x+24*s,y-109*s);g.quadraticCurveTo(x+50*s,y-93*s,x+60*s,y-57*s);g.quadraticCurveTo(x,y-43*s,x-60*s,y-57*s)});for(let i=0;i<4;i++)oval(x+(i-1.5)*20*s,y-(70+14*(i%2))*s,5*s,6*s,'#efdcc5',1)}
 if(a.index===0){for(let i=0;i<8;i++)flower(40+i*63,463+(i%3)*25,.9+(i%2)*.35,['#d6a0a8','#eed9a9','#ac9ac8'][i%3]);if(a.eventIndex===1)fleck(472,535,'#ffe4b9',18)}
 if(a.index===1){
  paper('#87b5bc',()=>{g.moveTo(-20,438);g.bezierCurveTo(155,395,250,438,410,469);g.bezierCurveTo(553,499,574,462,650,440);g.lineTo(685,466);g.bezierCurveTo(545,550,370,513,270,510);g.lineTo(-20,516)});
  for(let i=0;i<7;i++)stroke('#d8ebe2',2,()=>{const x=20+i*74,y=454+(i%3)*12;g.moveTo(x,y);g.lineTo(x+22,y+3)});
  paper('#a08165',()=>{g.moveTo(142,486);g.quadraticCurveTo(246,375,354,482);g.lineTo(350,510);g.quadraticCurveTo(246,410,146,509)});
  for(let i=0;i<8;i++)stroke('#795c51',3,()=>{const x=157+i*25,y=468-36*Math.sin(i*Math.PI/7);g.moveTo(x,y);g.lineTo(x+3,y+20)});
  for(let i=0;i<3;i++)oval(72+i*26,458-i*10,6-i,6-i,'#edf3e2',1)
 }
 if(a.index===2){for(let i=0;i<4;i++)tree(50+i*124,370,.80+random()*.25);for(let i=0;i<4;i++)mushroom(78+i*105,480+(i%2)*65,.75+random()*.70,['#bd8689','#cca283','#a7a0be'][i%3])}
 if(a.index===3){paper('#846957',()=>{g.moveTo(108,555);g.quadraticCurveTo(167,413,166,222);g.quadraticCurveTo(203,180,249,230);g.quadraticCurveTo(253,410,340,555)});
  for(let i=0;i<6;i++)oval(195+(i%3-1)*55,210-Math.floor(i/3)*42,70,68,['#8b9b89','#a7ac88','#97ad94'][i%3]);
  oval(222,438,38,63,'#564850',4);for(let i=0;i<8;i++)fleck(178+random()*115,386+random()*125,'#f9e0a1',2+random()*5)
 }
 if(a.index===4){paper('#b0b995',()=>{g.moveTo(0,433);g.quadraticCurveTo(235,248,510,403);g.lineTo(510,480);g.lineTo(0,470)});tree(134,428,1.28);for(let i=0;i<15;i++)stroke('#b5b075',4,()=>{const x=60+i*29,y=485+random()*56;g.moveTo(x,y);g.quadraticCurveTo(x+9,y-19,x+21,y-23)})}
 if(a.index===5){for(let i=0;i<4;i++)cloud(50+i*120,400+(i%2)*40,1.22,'#eddfd3');const x=233,y=393;stroke('#a3826b',8,()=>{g.moveTo(x,y);g.lineTo(x,524)});for(let j=0;j<4;j++){const t=j*Math.PI/2;g.save();g.translate(x,y);g.rotate(t+.22);paper(['#c1a2b4','#d7b48e','#a4bdae','#ecd7b1'][j],()=>{g.moveTo(0,0);g.lineTo(55,-28);g.lineTo(76,8);g.lineTo(26,22)});g.restore()}oval(x,y,8,8,'#967664',3)}
 for(let i=0;i<24;i++){const x=20+random()*920,y=570+random()*135;if(x>500&&x<850)continue;flower(x,y,.22+random()*.38,['#d7a1ae','#e8cf93','#c6b9d5'][i%3])}
 // Linen-felt fiber flecks and very fine paper tooth. One lazy render per opened card.
 for(let i=0;i<11000;i++){g.fillStyle=i%2?'#fff7e218':'#49374712';g.fillRect(random()*960,random()*720,1+random()*1.2,1)}
 return c.toDataURL('image/png')
}
function missionAdventureStamp(canvas,r,a){const g=canvas.getContext('2d');g.save();g.fillStyle='#fff0dbe9';g.strokeStyle='#bca788';g.lineWidth=2;const x=25,y=23,w=296,h=72;g.beginPath();if(g.roundRect)g.roundRect(x,y,w,h,12);else g.rect(x,y,w,h);g.fill();g.stroke();
 g.fillStyle='#634c57';g.font='bold 28px MewlumiRound, sans-serif';g.fillText(a.place,x+15,y+31);g.fillStyle='#886d60';g.font='18px MewlumiRound, sans-serif';g.fillText('✦ '+a.time+' ・ '+missionDay(r.sentAt),x+15,y+56);g.restore()}
