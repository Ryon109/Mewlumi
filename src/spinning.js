// Mewlumi • The First Wish | 9:16 | All coordinates are in book-space.
function spinningBook(canvas,assets,surface){
 const g=canvas.getContext('2d'), W=276,H=276*16/9, {PI,sin,cos,pow,sqrt}=Math, tau=PI*2
 const mix=(a,b,u)=>a+(b-a)*u, sat=x=>Math.min(1,Math.max(0,x)), sm=x=>sat(x)**2*(3-2*sat(x))
 const colors=['#9eb1d9','#bdc18a','#ef9aa8','#ba9ac9','#ffbf70']
 let t=0,seed=47832,state,age,ink,soft
 const rand=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296)
 const phase=(a,b)=>sm((t-a)/(b-a)),pulse=(a,b,c,d)=>phase(a,b)*(1-phase(c,d))
 const alpha=(v,fn)=>{if(v<=0)return;g.save();g.globalAlpha*=Math.min(1,v);fn();g.restore()}
 function pose(x,y,angle,scale,fn){
  g.save();g.translate(x,y);if(angle)g.rotate(angle);if(scale!==1)g.scale(scale,scale);fn();g.restore()
 }
 function draw(name,x,y,w,h){
  const a=assets[name];h=h||w*a.height/a.width;g.drawImage(a,x-w/2,y-h/2,w,h)
 }
 const shadow=(strength,dy=4,blur=6)=>{
  g.shadowColor='rgba(52,25,36,'+strength+')';g.shadowOffsetY=dy*canvas.width/W;g.shadowBlur=blur*canvas.width/W
 }
 const halos={}
 function light(x,y,w,h,c,op=1){
  if(op<.001)return
  if(!halos[c]){
   const e=surface(256),b=e.getContext('2d'),f=b.createRadialGradient(128,128,0,128,128,128)
   for(const [v,a] of [[0,'ff'],[.16,'ce'],[.45,'64'],[.73,'19'],[1,'00']])f.addColorStop(v,c+a)
   b.fillStyle=f;b.fillRect(0,0,256,256);halos[c]=e
  }
  const o=g.globalAlpha;g.globalAlpha=o*sat(op);g.drawImage(halos[c],x-w,y-h,2*w,2*h);g.globalAlpha=o
 }
 function spark(x,y,r,o,col='#ffe6b5',a=0){
  if(o<=.01)return
  light(x,y,r*3.4,r*3.4,col,.38*o)
  pose(x,y,a,1,()=>{
   const v=g.globalAlpha;g.globalAlpha*=sat(o);g.fillStyle=col
   g.beginPath();g.moveTo(0,-r*1.35);g.quadraticCurveTo(.1*r,-.07*r,r,0);g.quadraticCurveTo(.1*r,.07*r,0,1.35*r);g.quadraticCurveTo(-.1*r,.07*r,-r,0);g.quadraticCurveTo(-.1*r,-.07*r,0,-1.35*r);g.fill();g.globalAlpha=v
  })
 }
 function stroke(points,color,width){
  g.strokeStyle=color;g.lineWidth=width;g.beginPath();g.moveTo(...points[0])
  for(let j=1;j<points.length;j++)g.lineTo(...points[j]);g.stroke()
 }
 const motes=Array.from({length:116},()=>[rand(),rand(),rand(),rand()])
 function backdrop(){
  g.drawImage(assets.stage,0,0,W,491)
  pose(218,90,age*.48-.08,1,()=>{shadow(.32,1.6,1.4);draw('sails',0,0,56)})
  g.save();g.globalCompositeOperation='lighter'
  for(let [x,y,r] of [[96,103,27],[218,121,20],[189,140,11],[156,53,10],[173,79,6]]){
   light(x,y,r,r,'#ffbf68',.21+.09*sin(t*2+x))
  }
  spark(156,53,5,.46+.38*sin(2.9*t),'#fff0c6')
  spark(189,141,4,.45+.37*cos(2.2*t),'#fff0c6')
  for(const [a,b,c,d] of motes.slice(0,35)){
   let x=9+a*257+5*sin(age*.7+c*10),y=425-(b*380+age*(3+7*d))%380
   let o=(.5+.5*cos(8*b+age*(1+a*2)))*.55
   light(x,y,.75+c*1.28,.75+c*1.28,'#ffdc97',o)
  }
  g.restore()
 }
 // Project the actual felt texture onto a rotating sphere, with a soft, hairy limb.
 const N=matchMedia('(pointer:coarse)').matches?192:288,ball=surface(N),ctx=ball.getContext('2d'),map=surface(600),mc=map.getContext('2d')
 mc.drawImage(assets.wool,0,0,600,600)
 const pixels=mc.getImageData(0,0,600,600).data,img=ctx.createImageData(N,N),out=img.data
 const X=new Float32Array(N*N),Y=new Float32Array(N*N),Z=new Float32Array(N*N),shade=new Float32Array(N*N)
 for(let i=0;i<N*N;i++){
  const x=(i%N+.5-N*.5)/(N*.485),y=(((i/N)|0)+.5-N*.5)/(N*.485),rr=x*x+y*y
  if(rr>1.058)continue
  X[i]=x;Y[i]=y;Z[i]=sqrt(Math.max(0,1-rr))
  out[4*i+3]=255*sat((1.035+rand()*.022-rr)*10)
  shade[i]=.90+.108*Z[i]-.064*x-.086*y
 }
 const original=pixels.slice(),pile=surface(520),pg=pile.getContext('2d'),stones=[]
 let prepared
 for(let i=0;i<5;i++){
  const a=surface(200),b=a.getContext('2d')
  b.drawImage(assets.stone,0,0,200,200)
  b.globalCompositeOperation='source-atop';b.fillStyle=Engine.COLORS[i]+'ca';b.fillRect(0,0,200,200)
  stones.push(a)
 }
 function prepare(weights){
  prepared=weights
  // Tint both the hemispherical texture and the loose bundle with the weighted yarn.
  const rgb=Engine.COLORS.map(c=>[1,3,5].map(j=>parseInt(c.slice(j,j+2),16)))
  const avg=rgb[0].map((_,j)=>rgb.reduce((a,v,i)=>a+v[j]*weights[i]/100,0))
  const strength=Math.min(1,Math.max(...weights)*.012-.24)
  function dye(data,src){
   for(let k=0;k<src.length;k+=4){
    let lum=(src[k]+2*src[k+1]+src[k+2])*.25
    for(let ch=0;ch<3;ch++)data[k+ch]=mix(src[k+ch],lum*avg[ch]/181,strength)
   }
  }
  dye(pixels,original)
  pg.clearRect(0,0,520,520);pg.drawImage(assets.pile,0,0,520,296)
  const pi=pg.getImageData(0,0,520,296);dye(pi.data,pi.data);pg.putImageData(pi,0,0)
 }
 function globe(angle,roll){
  const c=cos(angle),s=sin(angle),v=cos(roll),u=sin(roll)
  for(let i=0;i<N*N;i++){
   const k=i*4;if(!out[k+3])continue
   const x=X[i],y=Y[i],z=Z[i],U=c*x+s*y,V=(c*y-s*x)*v+u*z
   const j=4*((300+U*254|0)+(300+V*254|0)*600),l=shade[i]
   out[k]=pixels[j]*l;out[k+1]=pixels[j+1]*l;out[k+2]=pixels[j+2]*l
  }
  ctx.putImageData(img,0,0)
 }
 function yarn(x,y,r,angle,roll,pink){
  if(r<1)return
  globe(angle,roll)
  g.drawImage(ball,x-r*1.03,y-r*1.03,2.06*r,2.06*r)
  pose(x,y,angle,1,()=>{
   for(let j=0;j<175;j++){
    const a=j*2.4+.33*cos(j*12),w=sin(j*33),v=.04+.165*sin(j*18)
    g.beginPath();g.moveTo(cos(a)*r*.93,sin(a)*r*.93)
    g.quadraticCurveTo(cos(a+v)*r*(1.07+w*.13),sin(a+v)*r*(1.07+w*.13),cos(a+.15+v*.4)*r*.95,sin(a+.15+v*.4)*r*.95)
    g.lineWidth=.10+(.5+.5*w)*.22;g.strokeStyle='#fff2d64b';g.stroke()
   }
  })
  g.save();g.globalCompositeOperation='lighter'
  light(x-r*.30,y-r*.45,r*.8,r*.75,'#ffdab4',.10)
  light(x+4,y+8,r*1.31,r*1.25,ink,pink*.36)
  light(x,y,r*.58,r*.57,soft,.05+pink*.11)
  g.restore()
 }
 // Each roving contains fine strands that travel with the winding motion.
 function rope(point,radius,colour,id,phase=0){
  const n=36,points=[],normal=[]
  for(let j=0;j<=n;j++)points.push(point(j/n))
  for(let j=0;j<=n;j++){
   const a=points[Math.max(0,j-1)],b=points[Math.min(n,j+1)],l=Math.hypot(b[1]-a[1],b[0]-a[0])||.1
   normal.push([(a[1]-b[1])/l,(b[0]-a[0])/l])
  }
  stroke(points,'#53333621',radius*1.9)
  stroke(points,colour+'17',radius*2.34)
  stroke(points,colour+'65',radius*1.26)
  let nFib=24
  for(let h=0;h<nFib;h++){
   const a=h*.771+id*33,ct=cos(a*17),fibre=[]
   for(let j=0;j<=n;j++){
    const f=j/n,z=sin(3*f+a+phase)*(.61+.34*ct)+sin(j*.89+a*2+phase)*.14+sin(j*3.7+a)*.105+.07*sin(j*1.45+a)
    const off=radius*z*(h%4===0?1.98:1.18)
    fibre.push([points[j][0]+off*normal[j][0],points[j][1]+off*normal[j][1]])
   }
   stroke(fibre,h%5===0?'#fff5da80':h%3===0?'#60354644':colour+'a7',h%4===0?.16:.32+.13*ct)
  }
 }
 const cords=[['blue',44,191,11,23],['sage',92,159,6,26],['rose',143,149,0,25],['lilac',195,172,-7,21],['gold',238,201,-12,19]]
 function spin(){
  const drop=phase(.1,1.75)
  for(const [i,[id,x,y,dx,dy]] of cords.entries()){
   const h=age*1.72+i*1.5,exit=phase(2.18+.06*i,2.97+.055*i)
   const ax=x+3.8*sin(h*.72),ay=y+5*cos(h)-12*(1-drop)-260*exit
   const rx=ax+dx,ry=ay+dy-2
   const endY=mix(ry+28,365-12*cos(i),phase(.03*i,1.14+.1*i)),scale=sat((endY-ry)/130)
   if(state.weights[i])alpha(phase(-.04,.22)* (1-phase(2.34+.07*i,2.93+.075*i)),()=>{
    rope(f=>{
     let q=mix(phase(2.25+i*.07,2.79+i*.07),1,f),u=sm(q)
     return [mix(rx,78+30*i,u)+scale*sin(PI*q)*(11*sin(q*6-h*1.3)+6*sin(q*12+h*.71)),mix(ry,endY,q)]
    },Math.min(12,2+Math.sqrt(state.weights[i])),colors[i],i,-2*age)
   })
   alpha((state.weights[i]?1:.46)*(1-phase(2.46+.06*i,3.08+.055*i)),()=>{
    pose(ax,ay,.076*sin(h),1,()=>{shadow(.45);draw(id,0,-.8,assets[id].width/4)})
    if(t<2.72)light(ax-4,ay-14,18,18,'#ffdd99',.12+.08*sin(h))
   })
  }
 }
 function hand(id,x,y,angle,px,py){
  const a=assets[id],w=a.width/4,h=a.height/4
  pose(x+px,y+py,angle,1,()=>{shadow(.44,5,5);g.drawImage(a,-px,-py,w,h)})
 }
 function gather(){
  const hold=phase(2.52,3.21),turn=phase(3.48,4.04),out=phase(3.89,4.29),wind=phase(3.81,4.25)
  const x=181+7*cos(6*t)-30*turn,y=246+30*turn+5*sin(5*t)+54*(1-phase(3.11,3.48))
  alpha(pulse(2.96,3.27,4.05,4.3),()=>{
   for(const i of [4,3,1,0,2]){
    if(!state.weights[i])continue
    rope(f=>{
     const a=5.8*f+t*3.3+i*1.26,r=3+sin(PI*f)*12+14*f*f
     return [mix(mix(x+5,85+10*i,sm(f))+cos(a)*r,138+cos(a+wind*5)*21,wind),mix(mix(mix(342,y-6,hold),369,f)+sin(a)*6,354+18*sin(a+wind*5),wind)]
    },6,colors[i],i,t*2)
   }
  })
  if(t<4.65){
   hand('gatherL',-26-158*(1-hold+out)+12*turn,199+8*sin(t*5)-6*turn,.11*sin(t*4),84,60)
   hand('gatherR',x-30+174*(1-hold+out),y-62-22*out,-.09*sin(t*5),78,41)
  }
 }
 function wrapping(x,y){
  const q=phase(4.18,4.68),release=phase(5.85,6.64),gap=129*(1-q+release),wipe=sin(7*t)
  hand('wrapL',-41-gap+mix(0,x-138,q),y-91+wipe*9,-.09+.095*wipe,62,77)
  hand('wrapR',166+gap+mix(0,x-138,q),y-77-wipe*9,.025+.092*wipe,81,82)
 }
 function wheel(x,y){
  const spin=phase(6.71,7.08),collapse=phase(8.85,9.48)
  const end=state.sectors.find(b=>b.i===state.win)?.mid??-PI/2
  const theta=sat((t-7.08)/1.69)
  const a=-PI/2+(tau*2+end+PI/2)*(1-(1-theta)**2.12)
  const radius=104+10*(1-phase(6.6,7.18))-13*collapse
  alpha(pulse(6.55,7.08,8.73,9.32),()=>{
   for(const {i,mid,span} of state.sectors){
    const at=mid-.18*(1-spin),shade=Engine.COLORS[i],half=span*.5
    const hot=state.win===i&&theta>.94
    for(let r=-7;r<=7;r++){
     let pts=[],n=Math.ceil(12+span*12)
     for(let j=0;j<=n;j++){
      const f=j/n,th=at+(f-.5)*(span-Math.min(.042,span*.055))+Math.min(.013,half*.029)*r/7,R=radius+r*(.74+.24*sin(PI*f))
      pts.push([x+R*cos(th),y+R*sin(th)])
     }
     stroke(pts,shade+(hot?'ff':'d3'),hot?2:1.45)
     stroke(pts,r%3===0?'#fff8e589':'#ffebb03d',.33)
    }
   }
  })
  const sx=x+radius*cos(a)*(1-collapse),sy=y+radius*sin(a)*(1-collapse)
  alpha(pulse(6.59,7.05,9.12,9.46),()=>{
   const b=phase(8.38,8.77)
   g.save();g.globalCompositeOperation='lighter'
   for(let i=0;i<15;i++){
    const d=a-i*.045*(1-b),size=13-i*.7
    light(x+radius*cos(d),y+radius*sin(d),size,size,'#ffeec4',(1-b)*(1-i/15)*.26)
   }
   light(sx,sy,39,39,ink,.5);g.restore()
   pose(sx,sy,a+.76,.69+.28*b-.51*collapse,()=>g.drawImage(stones[b>.5?state.win:state.sectors.find(k=>((a+PI/2)%tau)<k.mid+k.span/2+PI/2)?.i??state.win],-29,-29,58,58))
   light(sx,sy,24,24,'#ffeed8',.16+.21*b)
   const flare=pulse(8.37,8.67,8.72,9.18)
   for(let i=0;i<9;i++){
    const r=19+15*flare,th=2*PI*i/9
    spark(sx+r*cos(th),sy+r*sin(th),i%3===0?4:1.8,flare,'#ffedbd',th)
   }
  })
 }
 function pet(x,y){
  const enter=phase(9.25,9.98),leave=phase(11.23,11.97)
  const across=pulse(9.87,10.37,10.39,10.82)+pulse(10.80,11.26,11.29,11.78)
  const touch=pulse(9.75,9.99,10.34,10.62)+pulse(10.66,10.92,11.23,11.51)
  const move=state.mode==='pet'&&state.touch,handX=move?state.touch.x:x-4-31*across,handY=move?state.touch.y:y-46+touch*7
  const X=mix(x-17-31*across,handX-31,move?.77:0)+195*(1-enter+leave),Y=mix(y-117+7*touch+6*across,handY-74,move?.61:0)-24*(1-enter+leave)
  hand('stroke',X,Y,-.11+.12*across,120,62)
  light(X+39,Y+72,34,20,soft,touch*.31)
  for(let j=0;j<7;j++){
   const a=j*.874,r=19+(t*60+j*5)%26
   spark(X+36+r*cos(a),Y+62+r*.66*sin(a),1+sin(j+2*t)*.8,touch*.75,'#fff1b7')
  }
 }
 // Curved bundles of illuminated wool move in front of and behind the animal.
 const wisps=Array.from({length:6},(_,j)=>Array.from({length:20},()=>[rand()*6.28,rand()*2-1,rand(),rand()]))
 function veil(front,amount){
  if(amount<.01)return
  alpha(amount,()=>{
   g.globalCompositeOperation=front?'lighter':'source-over'
   for(let l=front?3:0;l<(front?6:3);l++){
    const sign=l%2===0?1:-1
    const path=(f,w,b=0)=>{
     const a=t*1.87+f*6.1*sign+l*4.3,phase=f*9+t*1.6-l
     return [138+(sin(a)*19+167*cos(f*PI))*sign+3*w*cos(a*2),
      314-156*f+sin(phase)*17+12*cos(a*1.42)+l%3*64+w*(17+7*cos(a))+3*sin(b+f*8.6+t*2.3)]
    }
    const amp=front?.55:1
    for(let h=0;h<=42;h++){
     const [x,y]=path(h/42,0)
     light(x,y,42,33,ink,(front?.018:.056)*amp)
    }
    for(const [k,w,a,b] of wisps[l]){
     const p=[]
     for(let i=0;i<=68;i++)p.push(path(i/68,w+.12*sin(i*.24+k+t),k))
     stroke(p,a>.7?soft+'14':ink+'09',(.46+2.37*b)*amp)
    }
   }
  })
 }
 function magic(amount){
  if(amount<.005)return
  g.save();g.globalCompositeOperation='lighter'
  for(let i=0;i<motes.length;i++){
   const [a,b,c,d]=motes[i],u=(a+t*(.20+.17*b))%1,ang=b*tau+u*3.1*(c>.35?1:-1),r=40+49*u+40*d
   const x=138+cos(ang)*r,y=383-222*u+sin(ang)*30
   const op=amount*pow(sin(u*PI),.72)*(.45+.55*cos(t*4+71*d)**2)
   if(i%9===0)spark(x,y,1.3+d*2.6,op,'#ffebbd',ang)
   else light(x,y,.7+1.7*c,.7+1.7*c,i%3?soft:'#fff9e6',op)
  }
  g.restore()
 }
 function render(s){
  state=s;t=s.at;age=s.age
  ink=Engine.COLORS[s.win]||'#ff92b1';soft=Engine.COLORS[s.win]||'#ffb3ca'
  if(prepared!==s.weights)prepare(s.weights)
  g.setTransform(canvas.width/W,0,0,canvas.height/H,0,0)
  g.lineJoin='round';g.lineCap='round'
  g.save()
  // A slow dolly follows the yarn rising out of the basket.
  const zoom=1.013+.038*phase(0,4.18)-.045*phase(5.82,7.62)+.086*phase(8.75,12.25)-.06*phase(12.66,14.33)+.036*phase(15.32,18)
  g.translate(138,280);g.scale(zoom,zoom);g.translate(-138,-280)
  backdrop()
  const lifted=phase(5.8,6.98),wrap=pulse(3.9,4.62,5.6,6.3),pat=pulse(9.74,10.08,10.23,10.57)+pulse(10.64,10.99,11.13,11.56)
  const x=138+6*wrap*sin(7*t+.9)+lifted*2*sin(age*1.76),y=332-68*lifted+34*(1-phase(3.91,4.88))+lifted*sin(age*3.53)*4.4+pat*5
  const orb=s.mode==='roll'?sm((t-3.40)/2.43):phase(3.66,4.82),pick=phase(8.6,9.41),bliss=.29*pick+.29*phase(9.98,10.44)+.27*phase(10.92,11.43)+.31*phase(11.5,12.34)
  const r=13+54*orb+2*wrap*sin(7*t)+2*sin(t*5)*pick
  const fog=pulse(10.3,12.45,13.1,14.71),dust=.38*pulse(.22,1.15,3.05,4.22)+.36*pulse(5.82,7.28,9.26,10.23)+.87*pulse(9.68,12.42,13.8,16.4)
  light(138,379,110,58,'#592d36',.56*(1-lifted*.61))
  g.save();g.globalCompositeOperation='lighter'
  light(138,376,123,56,ink,.11+.21*lifted+.28*bliss*(1-phase(12.75,14.6)))
  light(138,370,71,24,'#ffe4bc',.12+pulse(6,8,8.47,10.21)*.27)
  g.restore()
  if(t<3.41)spin()
  if(t<4.86){
   light(138,349,76,48,'#ffbc86',.29*pulse(3.72,4.03,4.11,4.55))
   const growth=phase(.54,2.39),tighten=phase(3.74,4.66)
   alpha(phase(.52,1.47)*(1-tighten),()=>pose(138,378-growth*17,tighten*.58,.43+.56*growth-.42*tighten,()=>g.drawImage(pile,0,0,520,296,-97.5,-55.5,195,111)))
   if(t>2.43)gather()
  }
  veil(false,fog);
  const aura=bliss*pulse(8.73,9.23,12.44,12.85)
  light(x,y,124,125,ink,.52*aura)
  if(t>3.63 && t<12.99){
   alpha(phase(3.63,4.17)*(1-phase(12.33,12.99)),()=>{
    let angle=.10*sin(2.1*age)*lifted-4.3+tau*3*(s.shown??1)+.3*wrap*sin(7*t)+.17*lifted*sin(2*t)-.08*pat
    yarn(x,y,r,angle,-.47*sin(t*6)*wrap+.19*sin(1.99*t)*lifted,aura)
    if(s.mode==='roll'){
     const n=Math.max(1,Math.floor(s.shown*24)),frac=s.shown*24%1;
     for(let i=0;i<=n;i++){
      const q=(i===n?frac:1),a=i*2.399+s.shown*2.1,rr=r*(.78+.20*sin(i*1.2)**2),col=colors[i%5];
      if(!s.weights[i%5])continue;
      const pts=Array.from({length:33},(_,j)=>{const th=j/32*tau*q,xx=rr*cos(th),yy=rr*.48*sin(th);return [x+xx*cos(a)-yy*sin(a),y+xx*sin(a)+yy*cos(a)]});
      stroke(pts,col+'9b',1.8);stroke(pts,'#fff2d765',.45)
     }
    }
   })
  }
  if(t>3.87&&t<6.65)wrapping(x,y)
  if(t>6.5&&t<9.48)wheel(x,y)
  if(t>9.56&&t<12)alpha(Math.min(1,s.pet*6),()=>pet(x,y))
  if(t>9.4&&t<12.98){light(x,y,100,100,ink,.18+.5*s.pet);pose(x,y-12,.15*sin(age),.56+.15*s.pet,()=>g.drawImage(stones[s.win],-29,-29,58,58))}
  g.drawImage(assets.rim,0,367,276,120)
  veil(true,fog)
  magic(dust)
  g.restore()
  hints(s)
 }
 function hints(s){
  if(s.mode==='roll'&&s.at>1.6&&!s.wind){
   const a=age*1.9,point=f=>[138+76*cos(f),352+45*sin(f)]
   alpha(phase(1.6,1.94)*.95,()=>{
    const trail=Array.from({length:52},(_,j)=>point(a-2.4+j*2.4/51))
    g.save();g.setLineDash([1.8,4]);stroke(trail,'#fff4d1',1.35);g.restore()
    const [x,y]=point(a)
    spark(x,y,6.2,1,'#ffe2a3',a*.28)
    light(x,y,16,16,'#fff0bf',.65)
   })
  }
 }
 return render
}
