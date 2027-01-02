// Deterministic paper-cut story scenes, rendered only when a postcard opens.
function missionAdventure(r){
 const random=stream(r.seed^0x4d574c31),pick=a=>a[Math.floor(random()*a.length)];
 const places=['風鈴花田','星溪小橋','蘑菇森林','月光樹洞','日出草丘','雲朵小徑'];
 const events=['發現一朵比耳朵還大的花','遇見一隻迷路的小鳥','在石頭旁找到閃亮的心願','沿著花瓣留下的腳印散步','和村民一起找到了新風景','追逐一顆淘氣的蒲公英'];
 const times=['晨光','午後','星夜'],p=pick(places),t=pick(times),e=pick(events);
 return {place:p,time:t,event:e,letter:'今天在'+p+'的'+t+'裡，'+r.cats[0].name+e+'。'+['最後舒舒服服打了個盹。','一路喵喵叫，彷彿有好多故事想講。','還帶著滿身星塵回家了。'][Math.floor(random()*3)],index:places.indexOf(p),phase:times.indexOf(t)};
}
function missionAdventureArt(r){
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
