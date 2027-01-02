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
