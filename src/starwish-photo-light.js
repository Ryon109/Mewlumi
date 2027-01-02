/* Photo-only lighting presets. No photo/AI regeneration; the original NPC images
 * and saved individual genes remain read-only. All values affect display only. */
(function(root){
'use strict';
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const profiles=Object.freeze({
 // warm desk lamp at the upper left; paper runner reflects rose-brown.
 akuri:{name:'琥珀桌燈',dir:[-.66,-.68,.67],key:[1.10,1.02,.87],ambient:[.96,.85,.75],exposure:.96,contrast:.23,wrap:.14,rim:.11,shadow:[59,33,26],cast:[.30,.10],shadowStrength:.32,groundBounce:.09,blur:.27},
 // orange brick oven behind the baker, amber window fill.
 milu:{name:'烘焙坊暖光',dir:[-.55,-.76,.58],key:[1.11,1.01,.82],ambient:[1.00,.86,.72],exposure:.97,contrast:.22,wrap:.10,rim:.13,shadow:[62,31,22],cast:[.24,.16],shadowStrength:.34,groundBounce:.1,blur:.32},
 // large warm window on the right, soft diffuse bounce from cream upholstery.
 mori:{name:'午後窗光',dir:[.70,-.68,.65],key:[1.08,1.02,.91],ambient:[.94,.89,.80],exposure:.96,contrast:.22,wrap:.17,rim:.12,shadow:[65,40,28],cast:[-.27,.08],shadowStrength:.29,groundBounce:.09,blur:.26},
 // sunrise backlighting and warm green-gold grass reflection.
 lulu:{name:'日出逆光',dir:[.71,-.70,.45],key:[1.15,1.04,.80],ambient:[.90,.86,.72],exposure:.94,contrast:.27,wrap:.14,rim:.19,shadow:[59,51,25],cast:[-.34,.17],shadowStrength:.31,groundBounce:.14,blur:.39},
 // low amber lighthouse fill from left, cool purple twilight from opposite sky.
 'outing-meadow':{name:'花田暖光',dir:[-.45,-.68,.65],key:[1.14,1.04,.83],ambient:[.97,.87,.73],exposure:.94,contrast:.26,wrap:.15,rim:.12,shadow:[75,43,27],cast:[.31,.14],shadowStrength:.35,groundBounce:.13,blur:.34},
 'outing-day':{name:'草地漫射光',dir:[-.52,-.70,.63],key:[1.10,1.05,.88],ambient:[.96,.93,.82],exposure:.96,contrast:.25,wrap:.17,rim:.11,shadow:[56,46,32],cast:[.27,.11],shadowStrength:.34,groundBounce:.15,blur:.35},
 'outing-night':{name:'星夜冷暖光',dir:[-.66,-.52,.57],key:[.98,.99,1.09],ambient:[.75,.78,.92],exposure:.78,contrast:.30,wrap:.15,rim:.17,shadow:[32,28,47],cast:[.29,.12],shadowStrength:.40,groundBounce:.14,blur:.40},
 'outing-moon':{name:'月光與樹洞暖星',dir:[-.58,-.64,.55],key:[1.04,1.00,1.08],ambient:[.78,.81,.94],exposure:.84,contrast:.33,wrap:.13,rim:.16,shadow:[42,35,44],cast:[.30,.13],shadowStrength:.40,groundBounce:.13,blur:.39},
 noah:{name:'燈塔暖光 × 暮色',dir:[-.75,-.44,.55],key:[1.14,.99,.81],ambient:[.81,.85,.97],exposure:.87,contrast:.32,wrap:.11,rim:.17,shadow:[36,27,40],cast:[.30,.13],shadowStrength:.37,groundBounce:.11,blur:.34}
});
const neutral={name:'無場景光影',dir:[-.4,-.6,.7],key:[1.05,1.02,.97],ambient:[.95,.95,.95],exposure:1,contrast:.20,wrap:.15,rim:.07,shadow:[43,35,30],cast:[.13,.09],shadowStrength:.25,groundBounce:0,blur:.15};
function luminance(c){return c[0]*.2126+c[1]*.7152+c[2]*.0722}
function sampleSurface(g,x,y,w){
 // Only inspect the already-loaded background before compositing cats.
 // A robust local mean of the ground pixels captures its color reflection.
 const r=Math.max(5,Math.round(w*.13)),X=Math.round(x),Y=Math.round(y);
 const ww=g.canvas.width,hh=g.canvas.height;
 const l=clamp(X-r,0,ww-1),t=clamp(Y-r*.30,0,hh-1)|0,rgt=clamp(X+r,1,ww),bot=clamp(Y+r*.48,1,hh)|0;
 if(rgt<=l||bot<=t)return [170,145,110];
 const d=g.getImageData(l,t,rgt-l,bot-t).data,colors=[];
 for(let j=0;j<d.length;j+=24){if(d[j+3]<180)continue;let c=[d[j],d[j+1],d[j+2]];colors.push([luminance(c),...c])}
 if(!colors.length)return [170,145,110];
 colors.sort((a,b)=>a[0]-b[0]);const core=colors.slice(Math.floor(colors.length*.15),Math.max(1,Math.ceil(colors.length*.85)));
 return [1,2,3].map(i=>core.reduce((s,c)=>s+c[i],0)/core.length)
}

// A real texture sample from the photograph, used only as a high-pass
// luminance material map. No printed objects, motifs, or source colors are
// transferred; the original cat pigment and individual pattern stay intact.
const texturePoints={akuri:[690,552],milu:[203,349],mori:[705,477],lulu:[548,534],noah:[626,540]};
function sampleTexture(g,id,point=null){
 const [cx,cy]=point||texturePoints[id]||[640,540],N=48,x=clamp(Math.round(cx-N/2),0,g.canvas.width-N),y=clamp(Math.round(cy-N/2),0,g.canvas.height-N);
 const d=g.getImageData(x,y,N,N).data,lum=new Float32Array(N*N),map=new Float32Array(N*N);
 for(let i=0;i<lum.length;i++)lum[i]=d[i*4]*.2126+d[i*4+1]*.7152+d[i*4+2]*.0722;
 let sum=0;
 for(let yy=0;yy<N;yy++)for(let xx=0;xx<N;xx++){
  let q=0,count=0;
  for(let j=-3;j<=3;j++)for(let i=-3;i<=3;i++){q+=lum[clamp(yy+j,0,N-1)*N+clamp(xx+i,0,N-1)];count++}
  const h=lum[yy*N+xx]-q/count;map[yy*N+xx]=h;sum+=h*h;
 }
 const sigma=Math.max(2.3,Math.sqrt(sum/map.length));
 for(let i=0;i<map.length;i++)map[i]=clamp(map[i]/(sigma*2.8),-1,1);
 return {size:N,data:map}
}
function textureValue(tex,x,y){
 if(!tex?.data)return 0;
 const n=tex.size;
 const mirror=i=>{let t=((i%(n*2))+n*2)%(n*2);return t<n?t:2*n-1-t};
 const ix=Math.floor(x),iy=Math.floor(y),fx=x-ix,fy=y-iy,
  a=tex.data[mirror(iy)*n+mirror(ix)],b=tex.data[mirror(iy)*n+mirror(ix+1)],
  c=tex.data[mirror(iy+1)*n+mirror(ix)],d=tex.data[mirror(iy+1)*n+mirror(ix+1)];
 return (a+(b-a)*fx)*(1-fy)+(c+(d-c)*fx)*fy;
}
function forScene(id,surface,enabled=true){const p=enabled?(profiles[id]||neutral):neutral;return {...p,surface:Array.isArray(surface)?surface:[170,145,110]}}
function grade(raw,normal,lighting,material=1){
 const p=lighting||neutral;let [nx,ny,nz]=normal;
 const len=Math.hypot(...p.dir),d=p.dir.map(v=>v/len);
 const diff=clamp((nx*d[0]+ny*d[1]+nz*d[2]+p.wrap)/(1+p.wrap),0,1);
 const faceEdge=clamp((1-nz)*1.45,0,1),rim=faceEdge*Math.pow(clamp(nx*d[0]+ny*d[1]+.12,0,1),2)*p.rim;
 const diffuse=.94-p.contrast*.47+p.contrast*diff*1.17;
 const exposure=p.exposure*diffuse;
 const ground=Array.isArray(p.surface)?p.surface:[170,145,110],lum=luminance(ground)||1;
 const bounce=clamp(ny*.85+.10,0,1)*p.groundBounce;
 return raw.map((v,i)=>{
   const tint=p.ambient[i]+(p.key[i]-p.ambient[i])*(diff*.83+.10);
   const reflected=1+(clamp(ground[i]/lum,.63,1.36)-1)*bounce;
   // Keep dark felt dark; avoid washing out colored individual markings.
   const soft=v*tint*exposure*reflected + rim*(.28+.72*material)*90*(p.key[i]/1.1);
   const toe=material*.012*lum;
   return clamp(soft+toe,0,255);
 })
}
function radialShadow(g,x,y,rx,ry,rgb,strength){
 g.save();g.globalCompositeOperation='multiply';g.translate(x,y);g.scale(1,Math.max(.05,ry/rx));
 const gr=g.createRadialGradient(0,0,0,0,0,rx),c=rgb.join(',');
 gr.addColorStop(0,'rgba('+c+','+strength+')');
 gr.addColorStop(.32,'rgba('+c+','+(strength*.86)+')');
 gr.addColorStop(.66,'rgba('+c+','+(strength*.35)+')');
 gr.addColorStop(1,'rgba('+c+',0)');
 g.fillStyle=gr;g.beginPath();g.ellipse(0,0,rx,rx,0,0,Math.PI*2);g.fill();g.restore()
}
function shadow(g,x,y,w,h,air,p,feet){
 const strength=p.shadowStrength*(air>.08?.55:1);
 const castX=p.cast[0]*w,castY=p.cast[1]*h;
 // Wide cast shadow follows the room's key light. The dark core of the
 // close contact shadow then seats the plush toy into the photograph.
 radialShadow(g,x+castX*.62,y+castY*.55,w*(air>.08?.47:.52),w*.145,p.shadow,strength*.65);
 radialShadow(g,x+castX*.22,y+castY*.18,w*.34,w*.065,p.shadow,strength*1.02);
 if(air<.08){
  // Actual lowest paw/body contact points derived from the rendered silhouette.
  if(Array.isArray(feet)&&feet.length)for(const f of feet)
    radialShadow(g,x-w/2+f.x*w,y-f.y*h+1,w*f.w*.70,w*.035,p.shadow,strength*1.5);
  else radialShadow(g,x,y-1,w*.30,w*.032,p.shadow,strength*1.2);
 }
}
root.MewlumiPhotoLight={profiles,neutral,forScene,sampleSurface,sampleTexture,textureValue,grade,shadow};
})(typeof globalThis!=='undefined'?globalThis:this);
