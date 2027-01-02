// P1. One transparent sheet, eight independent sprites. The original drawings
// stay active while the sheet loads or if an older installation lacks it.
let mechanismSheet=null,mechanismReady=false;
function loadMechanism(){
 if(mechanismSheet)return;
 const sheet=mechanismSheet=new Image();
 sheet.onload=()=>{
  mechanismReady=sheet.naturalWidth===mechanism.width&&sheet.naturalHeight===mechanism.height;
  if(mechanismReady&&page==='pin'&&st.world===firstPlanet)renderBoard(0)
 };
 sheet.src='./assets/images/shuttle-p1.webp'
}
function pieceAt(g,key,x,y,width,height){
 const [u,v,w,h,px,py]=mechanism.frames[key],sx=width/w,sy=height===undefined?sx:height/h;
 g.drawImage(mechanismSheet,u,v,w,h,x-px*sx,y-py*sy,width,h*sy)
}
function starBat(g,side,x,y,X,Y){
 // Both star centres are pivots. Hold the end of the bat on the solver's segment.
 const dx=X-x,dy=Y-y,dir=side?-1:1;
 const len=Math.hypot(dx,dy),scale=len/mechanism.batSpan;
 g.save();g.translate(x,y);g.rotate(Math.atan2(dy*dir,dx*dir));
 bar(g,0,9,dir*len,8,23,'#58322452');
 pieceAt(g,side?'right':'left',0,0,scale*mechanism.frames.left[2]);
 const flash=orb?sat((orb.flip[side]-orb.age)/.12):0;
 const light=.08+.34*pad[side]+.34*flash;
 g.globalAlpha=light;glow(g,0,0,29,'#fff489');
 g.globalAlpha=1;
 if(flash>0)spark(g,dir*len,-10,14*flash,.96,'#fffcec');
 g.restore()
}
function lens(g,b){
 const f=b?.shuttle,hot=b&&b.charged>b.age;
 // The glass is fixed in the light. Only the spool and collected threads turn.
 oval(g,1,5,19,18,'#36163559');
 if(hot)glow(g,0,0,36,'#a8eaff');
 oval(g,0,0,19.8,19.8,radial(g,-3,-4,25,'#68559066','#5a3e78aa','#fff9ddcc'),'#815663',1.45);
 g.save();
 g.rotate(-.51+(b?b.rot*.64:.105*sin(gameTime*2)-power*.19));
 pieceAt(g,'bobbin',0,0,38);
 if(f?.earned){
  // Only wind colours actually collected this round. Leave the wooden caps visible.
  const height=Math.min(11,5+f.earned*.33);
  let y=-height/2;
  for(let j=0;j<f.found.length;j++){
   const count=f.found[j];if(!count)continue;
   const tone=village.fibers[j],h=height*count/f.earned;
   g.fillStyle=tone.color;g.fillRect(-9.5,y,19,h+.16);
   bar(g,-9.1,y+h-.25,9.1,y+h-.25,.54,tone.ink);
   y+=h
  }
  oval(g,-5,-.1,1.4,height*.45,'#fff9df85')
 }
 g.restore();
 pieceAt(g,'glass',0,0,41.6);
 const twinkle=.5+.5*sin(gameTime*4);
 spark(g,-13,-14,3+3*twinkle,.96,'#fffdf1');
 if(hot)spark(g,12,15,5,1,'#fffbca')
}
// Recoil uses flight time. Pauses, redraws and screen changes need no extra timer.
function plungerPose(b,load,ratio){
 const flight=b?b.fly:0;
 let stroke=load;
 if(b){
  const u=sat(flight/.105);
  stroke=b.power*(1-sm(u));
  if(u===1&&flight<.30){
   const k=(flight-.105)/.195;
   stroke=-.16*sin(k*TAU)*(1-k)**2
  }
 }
 const head=launchSeat(firstPlanet,stroke)+23.8*ratio;
 const grip=649+25*stroke;
 return {head,grip,from:head+12*ratio,to:grip-10*ratio}
}
function woodenLauncher(g,b){
 const x=446,z=sectionScale;
 const {head,grip,from,to}=plungerPose(b,power,z);
 g.save();
 pieceAt(g,'channel',x,453,76,246);
 bar(g,x,grip,x,685,11,'#371c1c73');
 bar(g,x,from,x,to,12,'#412327');
 pieceAt(g,'spring',x,from,31,to-from);
 pieceAt(g,'push',x,head,46,26*z);
 pieceAt(g,'grip',x,grip,49,59*z);
 if(!b){
  // Keep the pull cue completely inside the channel, clear of the wind and fire tabs.
  g.translate(x,488);g.scale(1,z);g.textAlign='center';
  if(locked){
   g.font='bold 17px MewlumiRound, sans-serif';g.fillStyle='#fff7bf';
   g.fillText(Math.round(power*100)+'%',0,2);
   glow(g,0,(head-488)/z,33,'#ffe58577')
  }else{
   g.font='700 15px MewlumiRound, sans-serif';g.fillStyle='#ffe9bd';g.fillText('下拉',0,1)
  }
  const dy=11+2*sin(gameTime*4);
  for(let i=0;i<2;i++){
   const y=dy+7*i;
   bar(g,-8,y-3,0,y+1,2.4,'#ffe5a3');bar(g,0,y+1,8,y-3,2.4,'#ffe5a3')
  }
 }else if(b.fly<.24){
  g.globalAlpha=1-b.fly/.24;glow(g,x,head,44,'#ffec97');
  spark(g,x-15,head-12,11);spark(g,x+13,head-21,7)
 }
 g.restore()
}
