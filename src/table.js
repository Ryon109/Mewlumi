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
