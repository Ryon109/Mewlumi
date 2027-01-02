/* Photo-only, deterministic felt character renderer. Original game gene
 * palette, markings, individual ID and seed are read only; no random rerolls.
 * Canvas is transparent and self-contained. No WebGL or live render loop.
 */
(function(root){
'use strict';
const TAU=Math.PI*2, PI=Math.PI, sin=Math.sin, cos=Math.cos, clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const starCols=['#f48fb1','#4dd0e1','#b388ff','#ffd54f','#ff8a65'];
const wishCols=['#70ceff','#77e3a0','#ff9ac7','#c69bff','#ffd36c'];
const stream=k=>{let n=k>>>0;return ()=>{n=(n+0x6d2b79f5)>>>0;let v=n;v=Math.imul(v^v>>>15,v|1);v^=v+Math.imul(v^v>>>7,v|61);return ((v^v>>>14)>>>0)/4294967296}};
function hash(v){let h=2166136261;for(const c of String(v))h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0}
function rgb(h){if(!/^#[a-f0-9]{6}$/i.test(h||''))h='#fff4e3';return [1,3,5].map(i=>parseInt(h.slice(i,i+2),16))}
function tone(h,k=1,offset=0){return 'rgb('+rgb(h).map(x=>Math.round(clamp(x*k+offset,0,255))).join(',')+')'}
function oval(g,x,y,rx,ry,fill,stroke=null,w=1,rot=0){g.beginPath();g.ellipse(x,y,Math.abs(rx),Math.abs(ry),rot,0,TAU);if(fill){g.fillStyle=fill;g.fill()}if(stroke){g.lineWidth=w;g.strokeStyle=stroke;g.stroke()}}
function path(g,str,fill,stroke=null,w=1){let p=new Path2D(str);if(fill){g.fillStyle=fill;g.fill(p)}if(stroke){g.strokeStyle=stroke;g.lineWidth=w;g.stroke(p)}return p}
function rag(g,x,y,r,stops){let d=g.createRadialGradient(x,y,0,x,y,r);for(const [p,c] of stops)d.addColorStop(p,c);return d}
function plush(g,x,y,rx,ry,c,rotation=0){g.save();g.translate(x,y);g.rotate(rotation);g.scale(1,ry/rx);let gr=rag(g,-rx*.30,-rx*.50,rx*1.75,[[0,tone(c,1.04,20)],[.47,c],[.82,tone(c,.81)],[1,tone(c,.58)]]);oval(g,0,0,rx,rx,gr);g.restore()}
function star(g,x,y,r,col){g.beginPath();for(let i=0;i<10;i++){let a=PI*i/5,h=i%2?r*.51:r;let X=x+sin(a)*h,Y=y-cos(a)*h;i===0?g.moveTo(X,Y):g.lineTo(X,Y)}g.closePath();g.fillStyle=col;g.fill();g.strokeStyle='#fff6cf';g.lineWidth=2;g.stroke()}
function spotLayout(o){
 let buf=new Float32Array(22*4),r=stream(o.key),prev=[],layout=stream(o.layout),prior=[];
 function sample(i,r,prev,scale){
  let a,b,mark;
  for(let tries=0;tries<17;tries++){
   if(i<2){a=(i?1:-1)*(.27+r()*.70);b=.53+r()*.325}
   else if(i<5){a=(i===3?-1:1)*(.26+r()*.81);b=-.66+r()*.48}
   else {a=TAU*r();b=r()*1.8-.90}
   const h=Math.sqrt(1-b*b);mark=[1.012*sin(a)*h,1.012*b,1.012*cos(a)*h];
   if(prev.every(([v,r0])=>Math.hypot(v[0]-mark[0],v[1]-mark[1],v[2]-mark[2])>(r0+scale)*(tries<10?.90:.57)))break;
  }
  prev.push([mark,scale]);return mark;
 }
 for(let i=0;i<clamp(o.amount||0,0,22);i++){
  let unit=.67+.64*r(),dist=unit*(o.spacing||13600)/100000,mark=sample(i,r,prev,dist);
  if(o.layout)mark=sample(i,layout,prior,dist);
  let scale=(o.spotSize||.136)*unit*(o.shape===2?1.23:1);
  buf.set([...mark,scale*(r()<(o.split??.45)?-1:1)],4*i);
 }
 return buf
}
const poses=Object.freeze({
 greet:{label:'抬爪打招呼',sx:.99,sy:1.01,tilt:-.09,tail:-.12,expression:'happy',lookX:.09,paws:'wave',air:0},
 loaf:{label:'奶油麵包趴',sx:1.07,sy:.88,tilt:0,tail:.50,expression:'blink',lookX:-.08,paws:'loaf',air:0},
 curious:{label:'歪頭好奇',sx:1.00,sy:.98,tilt:.14,tail:-.18,expression:'curious',lookX:-.22,paws:'walk',air:0},
 jump:{label:'開心小跳',sx:.98,sy:1.02,tilt:-.15,tail:.10,expression:'laugh',lookX:0,paws:'jump',air:.16},
 sniff:{label:'探頭聞聞',sx:1.04,sy:.94,tilt:-.09,tail:.35,expression:'sniff',lookX:.23,paws:'reach',air:0},
 sleep:{label:'呼呼大睡',sx:1.06,sy:.87,tilt:.06,tail:.75,expression:'sleep',lookX:0,paws:'loaf',air:0},
 yawn:{label:'打哈欠',sx:.99,sy:1.01,tilt:.05,tail:.36,expression:'yawn',lookX:0,paws:'stretch',air:0},
 roll:{label:'翻肚子撒嬌',sx:1.03,sy:.89,tilt:-.40,tail:.42,expression:'laugh',lookX:0,paws:'roll',air:0},
 reach:{label:'伸爪追星',sx:.99,sy:1.03,tilt:-.13,tail:-.16,expression:'curious',lookX:.21,paws:'reach',air:.055},
 sideeye:{label:'厭世偷瞄',sx:1.05,sy:.90,tilt:.05,tail:.40,expression:'sideeye',lookX:-.30,paws:'walk',air:0}
});
function poseFor(receipt,cat,i){
 const opts={
 akuri:['greet','sniff','loaf','curious','reach'],
 milu:['sniff','greet','curious','loaf','yawn'],
 mori:['sleep','loaf','yawn','roll','curious'],
 lulu:['jump','reach','greet','curious','roll'],
 noah:['curious','loaf','sleep','sideeye','greet']
 }[receipt.missionId]||Object.keys(poses);
 let r=hash(String(receipt.seed)+'|'+receipt.missionId+'|'+cat.id);
 const n=cat.nature;
 let offset=(r+i*2)%opts.length;
 if(n===0||n===3)offset=(r+1)%opts.length;
 if(n===1||n===5)offset=(r+2)%opts.length;
 let pos=(offset+i)%opts.length;const used=new Set((receipt.cats||[]).slice(0,i).map((c,j)=>poseFor({...receipt,cats:(receipt.cats||[]).slice(0,j)},c,j)));while(used.has(opts[pos])&&used.size<opts.length)pos=(pos+1)%opts.length;return opts[pos]
}
function drawBody(g,o,pose,flip,lighting){
 const a=o.fleece||'#fff4e3',b=o.patchA||'#dc883e',d=o.patchB||'#3b292b',p=o.pad||'#f39d9a',coat=o.coat||0,
 s=(Number.isInteger(o.wish)?wishCols[o.wish]:starCols[o.star])||'#ffd54f';
 const base=coat===4||coat===8?d:coat===6?b:a;
 const tailMain=coat===0?a:coat===4||coat===5||coat===8?d:b;
 // Thick soft tail and five petal-like paws supporting the same gene-colored crystal.
 g.save();g.translate(43,29);g.rotate(pose.tail);g.translate(-43,-29);
 g.lineCap=g.lineJoin='round';
 path(g,'M44 34 Q133 23 103 -65 Q89 -93 57 -100',null,tone(tailMain,.72),24*(o.tailSize||1));
 path(g,'M44 32 Q131 18 101 -68 Q89 -91 57 -101',null,tailMain,20*(o.tailSize||1));
 path(g,'M44 26 Q127 14 96 -69 Q88 -91 57 -106',null,tone(tailMain,1.04,14),8);
 let sr=24*(o.starSize||1),sx=57,sy=-112;g.save();g.shadowColor=s;g.shadowBlur=15;star(g,sx,sy,sr,s);g.restore();
 star(g,sx-3,sy-3,7,'#fff8eb');
 for(let j=0;j<5;j++)plush(g,sx+sin((j+.50)*TAU/5)*sr*.69,sy-cos((j+.50)*TAU/5)*sr*.69,4.4,6.2,a,j*TAU/5+.6);
 g.restore();
 // Back feet peek out under body. Front paws are separated and articulated further below.
 if(pose.paws!=='loaf'&&pose.paws!=='roll'){
   plush(g,-67,73,19,17,base,-.18);plush(g,66,73,19,17,base,.20);
 }
 g.save();g.scale((o.round||1),1);
 const er=o.earSize||1;
 for(let z of [-1,1]){g.save();g.translate(z*57,-74);g.scale(z*er,er);g.rotate((pose.expression==='curious'&&z===-1?.13:0)+(o.earTilt||0));
  const c=z<0&&[1,4,5].includes(coat)?d:coat===0?a:b;
  const gr=g.createLinearGradient(-32,-25,30,34);gr.addColorStop(0,tone(c,1.06,10));gr.addColorStop(.70,c);gr.addColorStop(1,tone(c,.7));
  path(g,'M-22 10 Q-15 -35 14 -38 Q29 -37 30 -1 L26 39Z',gr);
  path(g,'M-8 3 Q4 -22 15 -23 Q22 -21 21 4 L17 23Z', '#dd9f9e');g.restore()}
 oval(g,0,0,100,96,base);g.clip();
 // Match the original nine coat patterns and the deterministic spot layout.
 if(coat===1||coat===7||coat===8){oval(g,64,-66,58,68,b);oval(g,-77,-67,55,61,coat===7?b:d);oval(g,-91,61,37,47,b)}
 if(coat===2||coat===3){oval(g,0,-31,133,86,b);for(let z of [-1,0,1])oval(g,33*z,-83,8,40,d,null,1,-z*.28)}
 if(coat===4||coat===5||coat===8)oval(g,0,48,64,94,coat===5?b:a);
 if(coat===5)oval(g,0,-12,60,52,d);if(coat===6)oval(g,0,52,59,63,a);
 if(o.shape){g.globalAlpha=o.spotAlpha??.96;let pts=spotLayout(o);for(let i=0;i<clamp(o.amount||0,0,22)*4;i+=4){
   if(pts[i+2]<0)continue;let h=Math.abs(pts[i+3]*94),X=pts[i]*98,Y=-pts[i+1]*96,col=pts[i+3]>0?o.spB:o.spA;
   if(!/^#[a-f0-9]{6}$/i.test(col||'')||Math.abs(X)<56&&Math.abs(Y+16)<30)continue;
   if(o.shape===4){g.save();g.translate(X,Y);g.scale(h/12,h/12);path(g,'M0 10C-23-5-7-16 0-6C7-16 23-5 0 10',col);g.restore()}
   else if(o.shape===5||o.shape===2){for(let j=0;j<5;j++)oval(g,X+sin(j*TAU/5)*h*.56,Y+cos(j*TAU/5)*h*.54,h*.63,h*.6,col)}
   else oval(g,X,Y,h,h,o.shape===3?null:col,col,o.shape===3?h*.35:1)
  }g.globalAlpha=1}
 // Physical felt-like volume, lit from top left with deep soft occlusion at the lower edge.
 const dl=lighting.dir||[-.45,-.65,.66],hiX=dl[0]*60,hiY=dl[1]*62;
 oval(g,0,0,103,99,rag(g,hiX,hiY,176,[[0,'#fff8eb55'],[.34,'#fff4db1c'],[.53,'#49301f03'],[.69,'#39252622'],[.86,'#2819235c'],[1,'#21131b79']]));
 const bodyShade=g.createLinearGradient(0,-100,0,100);bodyShade.addColorStop(0,'#fff9e814');bodyShade.addColorStop(.47,'#fff4e000');bodyShade.addColorStop(.80,'#4b372217');bodyShade.addColorStop(1,'#291e1735');oval(g,0,0,103,99,bodyShade);
 g.restore();
 let paws=pose.paws,feet=o.feet||1, ps=[
 {x:-47,y:73,rx:18,ry:24,r:.06},{x:47,y:73,rx:18,ry:24,r:-.05}
 ];
 if(paws==='loaf')ps=[{x:-31,y:74,rx:24,ry:18,r:.12},{x:31,y:75,rx:23,ry:18,r:-.12}];
 if(paws==='wave')ps=[{x:-66,y:13,rx:17,ry:24,r:-.49,beans:true},{x:40,y:73,rx:20,ry:24,r:.10}];
 if(paws==='reach')ps=[{x:-54,y:71,rx:22,ry:23,r:-.08},{x:76,y:25,rx:17,ry:23,r:.50,beans:true}];
 if(paws==='walk')ps=[{x:-53,y:77,rx:20,ry:28,r:-.28},{x:48,y:48,rx:18,ry:24,r:.27}];
 if(paws==='stretch')ps=[{x:-57,y:73,rx:20,ry:24,r:-.24,beans:true},{x:48,y:73,rx:19,ry:25,r:.24,beans:true}];
 if(paws==='jump')ps=[{x:-54,y:61,rx:21,ry:26,r:-.34,beans:true},{x:59,y:53,rx:20,ry:26,r:.38,beans:true}];
 if(paws==='roll')ps=[{x:-53,y:40,rx:21,ry:26,r:-.35,beans:true},{x:49,y:45,rx:21,ry:26,r:.35,beans:true}];
 for(let i=0;i<ps.length;i++){let q=ps[i],col=coat===5?d:o.glove>0?a:base;
  g.save();g.translate(q.x,q.y);g.rotate(q.r);g.shadowColor='#50332670';g.shadowBlur=5;g.shadowOffsetY=3;plush(g,0,0,q.rx*feet,q.ry*feet,col);g.shadowColor='transparent';if(q.beans){
   plush(g,0,2,8.9,7.1,p);for(let j=-1;j<=1;j++)plush(g,j*6.8,-8.8+Math.abs(j)*2.3,3.7,4.3,p)
  }g.restore()
 }
 // Facial expression changes are photo-only; preserve eye colors, size and spacing,
 // whisker proportions, nose etc. Expressions follow the scene and natural pose.
 g.save();g.translate(14*pose.lookX,-(o.level||.269)*84); 
 const ink=coat===5||[4,8].includes(coat)?'#f8dcc6':'#563541';
 let e=pose.expression;
 for(let z of [-1,1]){
  let u=z*(o.apart||.338)*100+pose.lookX*7,v=(o.eyeSize||.092)*104,c=z===1&&o.odd?o.right:o.left;c=c||'#21181b';
  if(e==='sleep'||e==='blink'||e==='sniff'){
   path(g,'M'+(u-v)+' 0 q'+v+' '+(e==='sleep'?8:6)+' '+(2*v)+' 0',null,ink,2.8)
  }else if(e==='happy'||e==='laugh'||e==='yawn'){
   path(g,'M'+(u-v)+' 0 q'+v+' '+(e==='yawn'?-7:-11)+' '+(2*v)+' 0',null,ink,3.0);
  }else{
   let ry=v*(e==='curious'?1.12:e==='sideeye'?.49:1.0);
   let clip=e==='sideeye'?.58:Math.min(.34,(o.lid||0)*.45);
   g.save();g.beginPath();g.rect(u-v-5,-ry+ry*clip,2*v+10,3*ry);g.clip();oval(g,u,0,v,ry,c);g.restore();
   if(e==='sideeye')path(g,'M'+(u-v-2)+' '+(-ry*.7)+' l'+(v*2+4)+' -1',null,ink,1.8)
  }
  oval(g,z*52,14,13,5.5,'rgba(238,129,126,'+(0.17+.4*(o.cheek??.7))+')');
  for(let j=0;j<2;j++){let l=clamp(o.whiskLength||.54,.1,.96)*102;
   path(g,'M'+(z*49)+' '+(10+j*8)+' q'+(z*26)+' '+(j*2-2)+' '+(z*l)+' '+(-5+14*j),null,ink,1.15*(o.thin||1))
  }
 }
 const smile=clamp(o.smile??1,-.66,1.3);
 if(e==='yawn'||e==='laugh'){
  let k=e==='yawn'?1.3:1;oval(g,0,23,7.5*k,9.2*k,'#563541');oval(g,0,27,4.5*k,3.2*k,'#e29b9d')
 }else if(e==='curious'||e==='sniff'){oval(g,0,20,3.7,3.8,ink)}
 else if(e==='sideeye')path(g,'M-8 20 Q0 17 8 20',null,ink,2.5)
 else path(g,'M-13 17 Q-7 '+(21+smile*4)+' 0 15 Q7 '+(21+smile*4)+' 13 17',null,ink,2.6);
 path(g,'M-6 9Q0 5 6 9Q6 12 0 16Q-6 13-6 9','#df747c');g.restore()
}
function render(cat,poseName,seed=0,{flip=false,lighting=null}={}){
 let basePose=poses[poseName]||poses.curious,pose=flip?{...basePose,tilt:-basePose.tilt,lookX:-basePose.lookX}:basePose,o=cat.o||{},W=480,H=480,canvas=document.createElement('canvas');canvas.width=W;canvas.height=H;let g=canvas.getContext('2d');
 const L=lighting||root.MewlumiPhotoLight.forScene('mori',[176,154,128],false);
 g.save();g.translate(226,245);g.scale(1.33,1.33);g.rotate(pose.tilt);g.scale(pose.sx,pose.sy);drawBody(g,o,pose,flip,L);g.restore();
 // Multiscale fibres, subtle occlusion and fuzzy silhouette. Photographic
 // texture is non-destructive and derived from the cat's own colors.
 let dat=g.getImageData(0,0,W,H),raw=new Uint8ClampedArray(dat.data),out=dat.data,r=hash(cat.id+'|'+o.key+'|'+seed),rand=stream(r);
 function noise(x,y){let h=(Math.imul(x+1,73856093)^Math.imul(y+1,19349663)^r)>>>0;h=Math.imul(h^(h>>>16),0x45d9f3b);return ((h^(h>>>16))>>>0)/4294967295-.5}
 // Inverse pose transform approximates the round plush body's natural surface
 // normals rather than treating a sprite as a uniformly tinted flat sticker.
 let bounds=[W,H,0,0],ct=cos(pose.tilt),st=sin(pose.tilt),
  Xscale=1.33*pose.sx*(o.round||1)*100,Yscale=1.33*pose.sy*96;
 const starLocalX=43+14*cos(pose.tail)+141*sin(pose.tail),
  starLocalY=29+14*sin(pose.tail)-141*cos(pose.tail),
  starX=226+1.33*(pose.sx*starLocalX*ct-pose.sy*starLocalY*st),
  starY=245+1.33*(pose.sx*starLocalX*st+pose.sy*starLocalY*ct),
  starR=1.33*27*(o.starSize||1),tex=root.MewlumiPhotoLight;

 function normalAt(x,y){
   const u=(x-226)*ct+(y-245)*st,v=-(x-226)*st+(y-245)*ct;
   const nx=u/Xscale,ny=v/Yscale,rr=nx*nx+ny*ny;
   const m=1/Math.max(1,Math.sqrt(rr)),z=Math.sqrt(Math.max(.06,1-rr));
   // rotate the normal into the actual photograph's camera plane (light is fixed in the room)
   return [m*(nx*ct-ny*st),m*(nx*st+ny*ct),z];
 }
 function smoothNoise(x,y,scale){
  const u=x/scale,v=y/scale,ix=Math.floor(u),iy=Math.floor(v),a=u-ix,b=v-iy;
  const t=a*a*(3-2*a),k=b*b*(3-2*b);
  return (noise(ix,iy)*(1-t)+noise(ix+1,iy)*t)*(1-k)+(noise(ix,iy+1)*(1-t)+noise(ix+1,iy+1)*t)*k
 }
 // Larger, coherent fibres read as felt at postcard resolution, not as a flat
 // speckle filter. Warm/cool light and the local tabletop/moss color are sampled
 // without touching the immutable gene snapshot.
 for(let y=4;y<H-4;y++)for(let x=4;x<W-4;x++){
  let i=(y*W+x)*4,a=raw[i+3],n=noise(x,y),n2=smoothNoise(x,y,3);
  if(a>15){
    let normal=normalAt(x,y),pix=[raw[i],raw[i+1],raw[i+2]],lum=(pix[0]+pix[1]+pix[2])/3;
    let material=lum<54?.35:1,grade=root.MewlumiPhotoLight.grade(pix,normal,L,material);
    // The crystal is its own light source, mostly preserving its brilliance.
    let starDist=Math.hypot(x-starX,y-starY)/starR;
    let emission=starDist<1.15?clamp((1.18-starDist)*.82,.06,.83):0;
    // Transfer high-frequency wool texture from the actual photographed set,
    // warped around each spherical body. Low-frequency hues remain gene colors.
    let texX=x*.35+normal[0]*5+((r>>>16)%31),texY=y*.35+normal[1]*4+((r>>>6)%29);
    let photographedTexture=tex.textureValue(L.texture,texX,texY)*22;
    let d=(n*10+n2*12+smoothNoise(x,y,7)*15+smoothNoise(x+88,y+40,17)*17+photographedTexture)*material*(1-emission*.83);
    for(let j=0;j<3;j++)out[i+j]=clamp(grade[j]*(1-emission)+pix[j]*emission+d,0,255);
    if(a<245)out[i+3]=clamp(a+n*24,0,255);
  }else if(n>.11){
    // tiny edge fibres inherit and grade the neighboring real fur pigment.
    for(const offset of [-4,4,-W*4,W*4,-8,8,-W*8,W*8,-12,12,-W*12,W*12]){
     const j=i+offset;if(raw[j+3]>217){
       const c=root.MewlumiPhotoLight.grade([raw[j],raw[j+1],raw[j+2]],normalAt(x,y),L);
       out[i]=c[0];out[i+1]=c[1];out[i+2]=c[2];out[i+3]=noise(x+23,y+3)>.08?86:37;break
     }
    }
  }
  if(out[i+3]>22){bounds[0]=Math.min(x,bounds[0]);bounds[1]=Math.min(y,bounds[1]);bounds[2]=Math.max(x,bounds[2]);bounds[3]=Math.max(y,bounds[3])}
 }
 g.putImageData(dat,0,0);
 // Fine curved needle-felt thread paths, with local lighting (never strokes
 // across the eyes/background). The curl follows the sphere near its edge.
 g.save();g.lineCap='round';
 for(let i=0;i<26000;i++){
  let x=(rand()*W)|0,y=(rand()*H)|0,j=(y*W+x)*4;
  if(x<7||y<7||x>W-8||y>H-8||raw[j+3]<239)continue;
  let lum=(raw[j]+raw[j+1]+raw[j+2])/3,op=.09+rand()*.18;
  if(lum<55)op*=.33;
  const [nx,ny,nz]=normalAt(x,y);
  let tangent=Math.atan2(ny,nx)+PI/2,ang=tangent+(rand()-.5)*(nz*PI*1.9+.6),len=3.1+rand()*8.4;
  const highlight=rand()<.56,shift=highlight?32+rand()*32:-(18+rand()*35);
  let c=[0,1,2].map(k=>clamp(out[j+k]+shift*(highlight?L.key[k]:1),0,255));
  g.lineWidth=.65+rand()*1.20;g.strokeStyle='rgba('+c.map(Math.round).join(',')+','+op+')';
  const dx=cos(ang)*len,dy=sin(ang)*len,b=(rand()-.5)*len*.9;
  // Samples stay inside the silhouette. Face lines retain their intended geometry.
  const ex=clamp(Math.round(x+dx),0,W-1),ey=clamp(Math.round(y+dy),0,H-1);
  if(raw[(ey*W+ex)*4+3]<212)continue;
  g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+dx*.5-sin(ang)*b,y+dy*.5+cos(ang)*b,x+dx,y+dy);g.stroke();
 }g.restore();
 // Short directionally lit wispy strands fringe the felt silhouette naturally.
 g.save();g.lineCap='round';
 const hair=stream(hash(String(r)+'fiber'));
 for(let y=5;y<H-5;y++)for(let x=5;x<W-5;x++){
   let j=(y*W+x)*4;if(raw[j+3]<220||hair()>.68)continue;
   let dx=0,dy=0;
   for(const [i,k] of [[1,0],[-1,0],[0,1],[0,-1]])if(raw[j+(i+k*W)*4+3]<110){dx+=i;dy+=k}
   if(!dx&&!dy)continue;
   let rr=.46+hair()*.70,len=1.45+hair()*5.0,alpha=.22+hair()*.40;
   const edgeKey=clamp((dx*L.dir[0]+dy*L.dir[1])*.20,0,.22);
   const color=[0,1,2].map(k=>Math.round(clamp(out[j+k]+edgeKey*62*L.key[k],0,255)));
   g.lineWidth=rr;g.strokeStyle='rgba('+color.join(',')+','+alpha+')';
   g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+dx*len*.7+hair()-.5,y+dy*len*.7+hair()-.5,x+dx*len,y+dy*len);g.stroke();
 }
 g.restore();
 let [x0,y0,x1,y1]=bounds,m=7,crop=document.createElement('canvas');x0=Math.max(0,x0-m);y0=Math.max(0,y0-m);x1=Math.min(W-1,x1+m);y1=Math.min(H-1,y1+m);
 crop.width=Math.max(1,x1-x0+1);crop.height=Math.max(1,y1-y0+1);crop.getContext('2d').drawImage(canvas,x0,y0,crop.width,crop.height,0,0,crop.width,crop.height);
 const contact=[];
 if(pose.air<.08){
  // Group contiguous solid pixels in the lowest portion of the mask.
  const bottomRaw=bounds[3],cutoff=bottomRaw-11,groups=[];let run=null;
  for(let x=x0;x<=x1;x++){let k=-1;for(let y=bottomRaw;y>=cutoff;y--)if(raw[(y*W+x)*4+3]>170){k=y;break}
   if(k>=0){if(!run)run={l:x,r:x,y:k};else{run.r=x;run.y=Math.max(run.y,k)}}else if(run){groups.push(run);run=null}}
  if(run)groups.push(run);
  for(const f of groups.filter(v=>v.r-v.l>3))contact.push({x:((f.l+f.r)/2-x0)/crop.width,y:(bottomRaw-f.y)/crop.height,w:Math.max(.07,(f.r-f.l+1)/crop.width)});
 }
 return {canvas:crop,pose:poseName,air:pose.air,label:pose.label,contact,groundOffset:(y1-bounds[3])/crop.height};
}
root.MewlumiPhotoSprite={render,poseFor,poses};
})(typeof globalThis!=='undefined'?globalThis:this);
