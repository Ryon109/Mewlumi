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
