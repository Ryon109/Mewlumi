/* Mewlumi: compact deterministic postcard renderer. No network, no AI calls.
   Host provides original portSprite and bodyScaleFor; photo snapshots are saved
   atomically with the mission delivery, never used to recreate living inventory. */
(function(root){
'use strict';
const scenes=Object.freeze({
  akuri:{name:'信差阿栗',title:'寄不出去的信',crop:[97,165,192,202],colors:['#9b6345','#e6b37f','#583b35'],caption:'牠陪我寫完了那封一直不敢寄出的信。',letter:'今天牠趴在桌上，看著我把信寫完。原來有些話，只是需要一點勇氣。謝謝你送牠來陪我。',stamp:'✉',place:'星願郵局'},
  milu:{name:'麵包師米露',title:'重新亮起的烤爐',crop:[523,126,201,208],colors:['#9b593c','#e9b077','#684133'],caption:'烤爐又暖起來了，還有一個小小的麵包監工。',letter:'今天烤了第一盤麵包。牠盯著烤爐不肯走，好像知道我終於肯重新開始了。',stamp:'♨',place:'暖暖麵包坊'},
  mori:{name:'木匠森爺爺',title:'窗邊的空椅子',crop:[104,692,207,177],colors:['#754f3b','#c99e7a','#493730'],caption:'窗邊的椅子不再空著了。',letter:'今天有小傢伙把木屑弄得到處都是。真奇怪，屋子亂了，心裡倒是沒有那麼空了。',stamp:'❋',place:'森爺爺的木屋'},
  lulu:{name:'小旅人露露',title:'山丘另一邊',crop:[512,632,203,224],colors:['#78805e','#c7bc92','#525b47'],caption:'我們一起看見了山丘另一邊的日出！',letter:'本來走到山腳就想回家，結果牠一直往前看。我們終於一起看見了那片金黃色的天空！',stamp:'✳',place:'日出山丘'},
  outing:{name:'自由小旅人',title:'自由出遊',colors:['#879e89','#edcf9d','#586957'],caption:'一封從秘密小徑寄來的旅途信。',letter:'在新的風景裡發現了一點點幸福。',stamp:'✦',place:'初願星'},
  noah:{name:'燈塔守護者諾亞',title:'為誰點亮的燈',crop:[92,1270,190,195],colors:['#736a58','#b19d7c','#353b52'],caption:'今晚燈塔又亮了，回家的人不再迷路。',letter:'牠們安靜地守在燈塔旁，陪我看著遠遠的船。我第一次覺得，點亮一盞燈也能是一件很幸福的事。',stamp:'✦',place:'晚星燈塔'}
});
function hash(v){let h=2166136261;for(const c of String(v))h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0}
function clone(x){return JSON.parse(JSON.stringify(x))}
function capture({deliveryId,missionId,cats,sentAt=Date.now(),blessing=''}) {
 if(!scenes[missionId]||typeof deliveryId!=='string'||!deliveryId||!Array.isArray(cats)||cats.length<1||cats.length>5||cats.some(c=>!c?.id||typeof c.name!=='string'||!Number.isInteger(c.o?.key))||new Set(cats.map(c=>c.id)).size!==cats.length) throw new Error('Invalid postcard delivery');
 const snapshot=cats.map(c=>clone({id:c.id,name:c.name,o:c.o,nature:c.nature,origin:c.origin??null,bond:c.bond??0}));
 return {v:1,artVersion:3,deliveryId,missionId,seed:hash(deliveryId+'|'+missionId+'|'+snapshot.map(c=>c.id).join('|')),sentAt:Number(sentAt),blessing:String(blessing).slice(0,64),cats:snapshot};
}
function upsert(cards,receipt){
 const list=Array.isArray(cards)?cards:[];
 return list.some(r=>r.deliveryId===receipt.deliveryId)?list:[...list,clone(receipt)];
}
function img(src){return new Promise((ok,fail)=>{const a=new Image();a.onload=()=>ok(a);a.onerror=()=>fail(new Error('Missing postcard scene'));a.src=src})}
function cover(g,im,x,y,w,h){const a=w/h,b=im.width/im.height;let sx=0,sy=0,sw=im.width,sh=im.height;if(b>a){sw=sh*a;sx=(im.width-sw)/2}else{sh=sw/a;sy=(im.height-sh)/2}g.drawImage(im,sx,sy,sw,sh,x,y,w,h)}
const assets=Object.freeze({akuri:'postal-akuri.webp',milu:'postal-milu.webp',mori:'postal-mori.webp',lulu:'postal-lulu.webp',noah:'postal-noah.webp'});
// These five photographs contain only their official NPC. The actual delivered
// individual cats are composited, never re-generated or baked into the location.
const stages={
 akuri:{x:.705,y:.857,span:.46,depth:.10},
 milu:{x:.694,y:.841,span:.47,depth:.09},
 mori:{x:.694,y:.845,span:.39,depth:.088},
 lulu:{x:.677,y:.819,span:.49,depth:.11},
 noah:{x:.690,y:.845,span:.49,depth:.10},
 outing:{x:.694,y:.845,span:.48,depth:.10}
};
function positions(id,n,override=null){
 const s=override||stages[id],x=s.x,y=s.y,d=s.span,z=s.depth;
 if(n===1)return [{x,y,width:s.width||187}];
 if(n===2)return [{x:x-d*.21,y:y-z*.12,width:153},{x:x+d*.21,y,width:153}];
 if(n===3)return [{x:x-d*.34,y:y-z*.2,width:137},{x:x,y:y-z*.30,width:132},{x:x+d*.34,y,width:137}];
 if(n===4)return [{x:x-d*.23,y:y-z*.88,width:117},{x:x+d*.23,y:y-z*.84,width:117},{x:x-d*.30,y,width:128},{x:x+d*.25,y:y+z*.10,width:126}];
 return [{x:x-d*.32,y:y-z,width:103},{x,y:y-z*1.06,width:101},{x:x+d*.32,y:y-z*.9,width:106},{x:x-d*.19,y,width:121},{x:x+d*.20,y:y+z*.06,width:121}];
}
function grain(g,W,H,seed){let n=seed||1;for(let i=0;i<16000;i++){n=(Math.imul(n,1664525)+1013904223)>>>0;let x=n%W;n=(Math.imul(n,1664525)+1013904223)>>>0;let y=n%H;g.fillStyle=i%2?'#fff6df06':'#4d2e2806';g.fillRect(x,y,1,1)}}
async function draw(canvas,receipt,{sceneArt,assetRoot='./assets/images/',spriteRenderer=root.MewlumiPhotoSprite,scaleFor=()=>1,lightingEnabled=true,lightingScene=receipt.missionId,stageOverride=null}={}){
 if(!receipt?.cats?.length||receipt.cats.length>5||!scenes[receipt.missionId]||!spriteRenderer||!root.MewlumiPhotoLight)throw new Error('Invalid postcard renderer input');
 const W=960,H=720;canvas.width=W;canvas.height=H;const g=canvas.getContext('2d');
 const image=sceneArt&&typeof sceneArt!=='string'?sceneArt:await img(sceneArt||assetRoot+assets[receipt.missionId]);cover(g,image,0,0,W,H);
 const pos=positions(receipt.missionId,receipt.cats.length,stageOverride),scene=stageOverride||stages[receipt.missionId],texture=lightingEnabled?root.MewlumiPhotoLight.sampleTexture(g,receipt.missionId,stageOverride?[(scene.x-.11)*W,(scene.y-.055)*H]:null):null;
 // Single capture: pose and expression depend on delivery seed, scene and individual
 // identity. The selected pose does not become a saved gameplay gene.
 let entries=[];
 for(const [i,c] of receipt.cats.entries()){
  if(i)await new Promise(resolve=>setTimeout(resolve,0));
  const cat=clone(c),p=pos[i],pose=spriteRenderer.poseFor(receipt,cat,i),seed=hash(receipt.seed+'|'+cat.id+'|'+pose);
  const flip=(seed&1)===1;
  const scale=Math.max(.83,Math.min(1.19,Number(scaleFor(cat.o))||1)),w=p.width*scale,
   jitterX=((seed>>>4)%9)-4,jitterY=((seed>>>8)%7)-3,x=p.x*W+jitterX,y=p.y*H+jitterY;
  // Local surface color is captured before ANY cats are composited.
  const surface=root.MewlumiPhotoLight.sampleSurface(g,x,y,w),
   lighting={...root.MewlumiPhotoLight.forScene(lightingScene,surface,lightingEnabled),texture};
  const f=spriteRenderer.render(cat,pose,seed,{flip,lighting}),ht=w*f.canvas.height/f.canvas.width;
  entries.push({cat,p,pose,seed,f,w,ht,x,y,lighting});
 }
 entries.sort((a,b)=>a.y-b.y);
 for(const e of entries){
  const {f,x,y,w,ht,lighting}=e;let air=f.air*ht;
  // A real surface-tinted cast shadow plus paw/loaf contact, not a generic
  // drop shadow. Back-row subjects soften by fractions of a pixel.
  root.MewlumiPhotoLight.shadow(g,x,y,w,ht,f.air,lighting,f.contact);
  g.save();g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';
  const depthBlur=lighting.blur+Math.max(0,scene.y*H-y)/H*2.2;
  if('filter' in g)g.filter='blur('+depthBlur.toFixed(2)+'px)';
  g.drawImage(f.canvas,x-w/2,y-ht-air+ht*(f.groundOffset||0)*.85,w,ht);
  g.restore();
 }
 // Sheet-wide photographic finishing, no decorative border over the story.
 let vignette=g.createRadialGradient(W*.51,H*.49,H*.34,W*.51,H*.49,H*.90);vignette.addColorStop(0,'#38251b00');vignette.addColorStop(1,'#38251b24');g.fillStyle=vignette;g.fillRect(0,0,W,H);
 grain(g,W,H,receipt.seed);
 return canvas;
}
root.MewlumiPostcard={scenes,assets,positions,capture,upsert,draw,hash};
})(typeof globalThis!=='undefined'?globalThis:this);
