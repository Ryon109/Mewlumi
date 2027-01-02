// Hand-layered paper scenery. Large, static layers only redraw on resize or travel.
const stops=(g,y,h,colors)=>{
 const grad=g.createLinearGradient(0,y,0,h);
 colors.forEach((c,i)=>grad.addColorStop(i/(colors.length-1),c));return grad
};
function glow(g,x,y,r,c){oval(g,x,y,r,r,radial(g,x,y,r,c,c.slice(0,7)+'00'))}
function cloth(g,rng,grain){
 // A small tile avoids reading back large canvases, even when pixel access is restricted.
 g.save();
 try{
  const tile=document.createElement('canvas');tile.width=tile.height=128;
  const ctx=tile.getContext('2d'),m=ctx.createImageData(128,128),b=m.data;
  for(let i=0;i<b.length;i+=4){
   const bright=rng()>.5?255:0;b[i]=b[i+1]=b[i+2]=bright;b[i+3]=Math.floor(grain*rng())
  }
  ctx.putImageData(m,0,0);g.setTransform(1,0,0,1,0,0);
  g.globalCompositeOperation='source-atop';g.fillStyle=g.createPattern(tile,'repeat');
  g.fillRect(0,0,g.canvas.width,g.canvas.height)
 }catch(e){/* Paper texture is optional. */}finally{g.restore()}
}
function safeSky(){
 try{sky()}catch(e){$('sky').hidden=true}
}
function spark(g,x,y,r,a=1,c='#fff5bd'){
 g.save();g.translate(x,y);g.scale(r*.76,r);g.globalAlpha*=a;
 path(g,'M0 -1 Q.09 -.12 1 0 Q.1 .08 0 1 Q-.08 .09 -1 0 Q-.08 -.1 0 -1',c);g.restore()
}
function starscape(g,rnd,w,h,n){
 for(let i=0;i<n;i++){
  let x=rnd()*w,y=rnd()*h,v=rnd(),k=1+rnd()*1.6;
  if(v<.038){glow(g,x,y,k*9,'#ffd78b43');spark(g,x,y,k*3.65,.6+rnd()*.4)}
  else oval(g,x,y,k*.55,k*.55,v<.3?'#fff5ceba':v<.75?'#faf4ff6a':'#fffcd738')
 }
}
function meteor(g,x,y,s){
 let a=g.createLinearGradient(x,y,x+s,y-s*.41);
 a.addColorStop(0,'#ffe9bdee');a.addColorStop(1,'#e9e0ff00');
 path(g,'M'+x+' '+y+'l'+s+' '+(-s*.41)+'L'+(x+3)+' '+(y+1.8)+'Z',a);
 glow(g,x,y,22,'#ffd79480');spark(g,x,y,6)
}
function planetArt(g,x,y,r,c1='#ffc298',c2='#ec849e',c3='#864991',tilt=-.33){
 g.save();g.translate(x,y);g.rotate(tilt);
 glow(g,0,0,r*1.99,c2+'59');oval(g,0,0,r*1.62,r*.41,null,'#f7cb93',r*.105);
 oval(g,0,0,r,r,radial(g,-.33*r,-.56*r,1.64*r,c1,c2,c3),c1,r*.033);
 g.save();g.clip();
 for(let i=0;i<5;i++)oval(g,.16*r,(i*.46-1.65)*r,r*1.7,r*.8,null,i%2?'#fff2b740':'#fff6db1f',r*(i%2?.17:.07));
 g.restore();
 g.beginPath();g.ellipse(0,0,r*1.62,r*.41,0,0,PI);paint(g,null,'#ffc384',r*.109);paint(g,null,'#ffefbd',r*.065);
 spark(g,-.68*r,-.76*r,r*.29);g.restore()
}
function pine(g,x,y,h,col,shade='#1c1c4b55',snow=false){
 g.save();g.translate(x,y);g.scale(h/50,h/50);
 bar(g,0,-10,0,1,3.8,'#543958');
 for(let j=0;j<3;j++){
  g.save();g.translate(0,-j*12);g.scale(1-j*.18,1);
  path(g,'M-15-5L0-27 15-5Q0-1 -15-5Z',col,'#23183744',.8);
  path(g,'M0-27 15-5Q8-4 0-3Z',shade);
  if(snow)path(g,'M-9 -14 L0 -28 10 -14 4 -16 0 -13 -4 -16Z','#e4f4ff');
  g.restore()
 }
 g.restore()
}
function cottage(g,x,y,r,roof,blue=false){
 g.save();g.translate(x,y);g.scale(r/40,r/40);
 shadow(g,'#180d446b',5,7);
 path(g,'M-30 23V-4L-6-31H17L33-4V23Z',blue?'#898ed2':'#ba695e','#503755',1.5);shadow(g,'transparent');
 path(g,'M-30 23V-4L-7-29 15-5V23Z',gradient(g,-19,22,'#fff0b6',blue?'#cbc3df':'#ffbb74'),'#553952',1.5);
 path(g,'M14-22V-38H23V-18Z','#dd8463','#ffcb94',1.5);
 path(g,'M-9 -33H17L39 -4H13Z',roof,'#583759',1.6);
 for(let i=0;i<3;i++)bar(g,-2+i*5,-25+i*7,22+i*5,-25+i*7,1.4,'#5a335b77');
 path(g,'M-36-7L-8-36Q-6-39-4-35L20-7 14-2 -7-25 -31-2Z',roof,'#633449',1.6);
 path(g,'M-36 -7 L-7 -37 H16 L37 -9',null,'#ffe9ba',2);
 path(g,'M-13 23V11A6 6 0 0 1-1 11V23Z','#764257','#fff6bb',1.7);
 for(let a of [-21,7,23]){
  glow(g,a,9,14,'#ffad47aa');oval(g,a,9,4.3,5.9,'#fff19c','#fff5cf',1.7);
  bar(g,a,4,a,14,1.4,'#df823a');bar(g,a-4,9,a+4,9,1.4,'#df823a')
 }
 glow(g,-7,-8,16,'#ffb253ca');oval(g,-7,-8,5.6,5.6,'#fff1a7','#fffbe7',1.6);bar(g,-7,-13,-7,-3,1,'#ee9e65');bar(g,-12,-8,-2,-8,1,'#ee9e65');g.restore()
}
function hills(g,w,h,base,amp,a,b,offset){
 g.beginPath();g.moveTo(-1,h+20);
 for(let i=0;i<=w+5;i+=4)g.lineTo(i,base+amp*(.76*sin(i*.009+offset)+.44*cos(i*.015+offset*.7)));
 g.lineTo(w+4,h+10);g.closePath();paint(g,gradient(g,base-amp,base+amp*2,a,b),'#ffe4d226',1.8)
}
function clouds(g,w,h,y,seed,size,a,b,outline='#ffebda66'){
 let rnd=stream(seed);g.save();g.beginPath();g.moveTo(-200,h+400);
 let x=-140,cy=0;
 while(x<w+190){
  let r=(.54+rnd()*.75)*size;
  let ny=y+size*(.64*sin(x/w*3*PI+.55+seed)+.18*rnd());
  if(x===-140)cy=ny;
  g.lineTo(x,cy);g.bezierCurveTo(x+.04*r,cy-r*.93,x+1.47*r,ny-r*1.12,x+1.66*r,ny);
  x+=1.66*r;cy=ny;
 }
 g.lineTo(x,h+400);g.closePath();shadow(g,'#29204557',5,16);paint(g,gradient(g,y-size*1.4,y+size*.7,a,b),outline,2);
 g.restore()
}
function sky(){
 let c=$('sky'),w=Math.floor(innerWidth),h=Math.floor(innerHeight),d=Math.min(1.45,window.devicePixelRatio||1,2050/w,2200/h);
 if(!w||!h)return;c.width=w*d;c.height=h*d;
 let g=art(c,w,h),rnd=stream(13769),s=clamp(Math.min(w/1420,h/910),.61,1.6);
 g.fillStyle=stops(g,0,h,['#121537','#26245a','#443c84','#9160a0','#feafa0']);g.fillRect(0,0,w,h);
 g.save();g.scale(w/1440,h/910);
 glow(g,295,440,552,'#7955c87a');glow(g,1140,500,560,'#514aab70');
 for(let i=0;i<4;i++){
  let x=60+i*475;
  glow(g,x,741+sin(i)*81,295,'#fab5ae49')
 }
 g.save();g.translate(693,468);g.rotate(-.32);
 for(let i of [0,1,2]){g.setLineDash(i===1?[3,11]:[]);oval(g,0,0,904+i*61,283+i*51,null,i===1?'#fbe5c044':'#fbe5c01b',1.1)}
 g.restore();g.restore();
 starscape(g,rnd,w,h*.87,Math.floor(w*h/1430));
 for(let [x,y,l] of [[.058,.325,149],[.28,.105,95],[.728,.194,166],[.86,.61,95],[.1,.64,86]])meteor(g,w*x,h*y,s*l);
 if(w>900&&h>650){
  planetArt(g,w*.83,h*.134,24*s,'#ffdcac','#ee928c','#a95085');
  planetArt(g,w*.029,h*.51,Math.min(19*s,w*.017),'#cae8f9','#888ed6','#584ea4',.28);
  for(let i=0;i<4;i++){
   let x=w*[.045,.083,.917,.955][i],y=h*[.198,.144,.334,.395][i];
   if(i>1)continue;let from=0;bar(g,x,from,x,y,.8,'#f6cd895e');oval(g,x,y-21,2,2,'#ffd49b');
   star(g,x,y,i%2?8:12,'#ffda8b',4,'#fff4c8',.9)
  }
 }
 g.save();
 if(w/h<1.12){
  const scale=w/1440;g.translate(0,h-scale*910);g.scale(scale,scale)
 }else g.scale(w/1440,h/910);
 clouds(g,1440,910,748,7,85,'#f6b3ac','#ab7ab6');
 clouds(g,1440,910,777,5,74,'#a085c8','#7968b2');
 hills(g,1440,930,809,69,'#575099','#383473',2);
 for(let i=0;i<63;i++){
  let x=rnd()*1440,y=859+sin(x*.011-2)*36;
  pine(g,x,y,47+rnd()*57,'#423d7e')
 }
 hills(g,1440,940,854,62,'#38356b','#2d265f',4);
 for(let side of [0,1]){
  g.save();if(side){g.translate(1440,0);g.scale(-1,1)}
  for(let i=0;i<9;i++)pine(g,15+i*37,826+i*9,62+rnd()*150,'#282659');
  for(let [x,y,r] of [[70,766,48],[134,792,34],[202,810,54],[276,836,23]]){
   glow(g,x,y,98,'#ffb86b4e');cottage(g,x,y,r,r===48?'#bd5666':'#7972b0',r!==48)
  }
  for(let i=0;i<13;i++)pine(g,18+i*24,871+i*4,40+rnd()*106,'#322b63');
  g.restore()
 }
 clouds(g,1440,915,904,9,78,'#67529b','#292454','#a89bd66b');
 for(let i=0;i<120;i++)spark(g,rnd()*1440,729+rnd()*182,1+rnd()*4,.64);
 g.restore();cloth(g,rnd,12)
}
let resizeTimer;
window.addEventListener('resize',()=>{clearTimeout(resizeTimer);resizeTimer=setTimeout(safeSky,120)});
