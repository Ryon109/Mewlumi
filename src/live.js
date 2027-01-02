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
