let mixID='',knead=0;
function workshop(){
 let c=st.home.find(z=>z.id===mixID)||st.home[0];mixID=c?.id||'';
 $('panel').innerHTML=title('毛球工坊','每 3 撮星塵毛，可以搓成 1 顆帶有夥伴配色的毛球。')+
 '<div class="bench"><div id="wool">'+icon('yarn')+'</div><div><h2>星塵毛　'+st.fluff+' 撮</h2><p>'+(st.infused?'下一球會優先選用「'+lookName(st.infused)+'」的色彩。':c?'選一位夥伴，讓新毛球帶上牠的顏色，實際配色仍受星球限制。':'小屋的夥伴會自然掉毛，摸摸牠也能獲得星塵毛。')+'</p>'+
 '<div class="row">'+st.home.map(z=>btn(portrait(z.o,66)+'<small>'+safe(z.name)+'</small>','chooseMix','tile mini '+(c===z?'chosen':''),z.id)).join('')+'</div>'+
 '<div class="row">'+(!st.balls?btn('免費手搓 '+roll+'/3','free','gold'):!st.infused&&c&&st.fluff>=3?btn('搓一搓 '+knead+'/3','rub','gold'):!st.infused?jump(c?'去摸摸牠':'去找一位夥伴',c?'home':'port','pill'):'')+jump('回彈珠檯','pin','pill')+'</div></div></div>';
 let last=null,travel=0;let wool=$('wool');wool.onpointerdown=e=>{capture(wool,e);last=[e.clientX,e.clientY]};
 wool.onpointermove=e=>{if(!last)return;travel+=Math.hypot(last[0]-e.clientX,last[1]-e.clientY);last=[e.clientX,e.clientY];if(travel>66){travel=0;rub()}};
 wool.onpointerup=wool.onpointercancel=()=>last=null;
}
function free(){
 if(st.balls)return;
 fx('cloth2',.68);roll++;if(roll>=3){roll=0;st.balls++;save();toast('搓出一顆星塵毛球！');fx('confirmation_002')}
 if(page==='pin')meter();else if(page==='box')box();else if(page==='yarn')workshop()
}
function rub(){
 if(!st.balls)return free();
 if(st.infused)return toast('先用掉已經染色的球。');
 if(st.fluff<3||!mixID)return toast('需要一位小屋夥伴與 3 撮星塵毛。');
 if(st.balls>=99)return toast('籃子已滿。');
 fx('cloth2',.68);knead++;$('wool').style.transform='rotate('+knead*80+'deg)';
 if(knead===3){knead=0;st.fluff-=3;st.balls++;st.infused={...findCat(mixID).o};save();fx('confirmation_002');toast('新毛球完成！下一球會挑選相近配色。');workshop()}
 else{let b=q('[data-act=rub]');if(b)b.textContent='搓一搓 '+knead+'/3'}
}
let selectedBox=[],wish='',jolt=0;
function box(){
 selectedBox=selectedBox.filter(id=>st.port.some(c=>c.id===id&&!isFirstChild(c)));
 $('panel').innerHTML=title('好運星願箱','選 5 隻，加入 1 顆毛球。拖曳箱內夥伴換位，點一下取出。派送得 8 顆球和 1 枚碎片。')+'<div class="packing"><div><div id="picks" class="grid small">'+catButtons(st.port.filter(c=>!isFirstChild(c)),'pick',selectedBox,'星願港還沒有夥伴。')+'</div><div class="row">'+(st.port.length<5?jump('再孵化 '+(5-st.port.length)+' 隻','pin','gold'):btn('幫我選五隻','quick','pill'))+'</div></div><div class="carton"><canvas id="parcel" width="700" height="454" aria-label="星願箱，可點已裝箱的夥伴移出"></canvas><b id="load"></b><input id="message" maxlength="64" placeholder="寫下一句祝福…" value="'+safe(wish)+'" aria-label="寫下祝福"><div class="row">'+(st.balls?btn('封箱派送','seal','gold'):btn('免費手搓 '+roll+'/3','free','gold'))+'</div></div></div>';
 $('message').oninput=e=>wish=e.target.value;updateBox();
 parcelInput()
}
function pick(id){
 if(!st.port.some(c=>c.id===id&&!isFirstChild(c)&&!missionIsAway(c.id,st)))return toast('初願之子或旅途中的夥伴不能派送。');
 let i=selectedBox.indexOf(id);if(i<0&&selectedBox.length>=5)return toast('箱子滿了，點一下可以取出。');
 if(i>=0)selectedBox.splice(i,1);else selectedBox.push(id);
 jolt=gameTime;fx('drop_002',.56,1+selectedBox.length*.05);updateBox()
}
const slotPos=[[94,91],[179,84],[257,91],[131,124],[217,124]];
function drawBox(){
 if(!$('parcel'))return;
 let g=art($('parcel'),350,227),age=gameTime-jolt,n=selectedBox.length;g.clearRect(0,0,350,227);
 oval(g,175,206,140,12,'#8c51321a');path(g,'M37 148 47 60H302L314 148Z','#b77c51','#83533d',3);
 drawCrowd(g);
 path(g,'M37 149H313L303 206H47Z',gradient(g,141,205,'#ffda96','#df9668'),'#975c44',3);
 path(g,'M37 149L16 170H167L175 149L184 170H335L313 149Z','#ffdfaa','#b67850',2);
 star(g,175,177,22,'#ffb446',5,'#fff4c6',3);if(st.balls)yarn(g,279,125,18);
}
function seal(){
 if(selectedBox.length!==5)return toast('還差 '+(5-selectedBox.length)+' 隻星糰喵。');
 if(!st.balls)return toast('先搓 1 顆毛球。');
 popup(title('確定交給宇宙毛貓神？',''+(selectedBox.some(id=>findCat(id)?.origin===-1)?'裡面有你親手編織的第一隻。':'')+'這 5 隻星糰喵會離開星願港，派送後無法取回。')+'<div class="row">'+selectedBox.map(id=>portrait(findCat(id).o,56)).join('')+'</div><p class="letter">'+safe(wish||'願你的心願，終會實現。')+'</p><div class="row">'+btn('再想想','close','pill')+btn('確認派送','deliver','gold')+'</div>')
}
function deliver(){
 if(!sendBox(selectedBox))return;let msg=wish;selectedBox=[];wish='';roll=0;fx('bookClose');box();
 popup('<canvas id="god" width="640" height="350"></canvas>'+title('第 '+st.boxes+' 份心願，已送達！','星塵毛球 +8　・　星願碎片 +1')+'<p class="letter">'+safe(msg||'你的心願，終會實現。')+'</p>'+btn(st.boxes===6?'寫下專屬星願':'看看奇蹟星系',st.boxes===6?'custom':'map','gold'));
 let g=art($('god'),320,175);kitty(g,base,151,84,57,0,-.12,false,true);path(g,'M129 126 Q148 28 171 126',null,'#995444',4);path(g,'M107 117H193V166H107Z','#efad66','#ac6254',2);star(g,150,141,17);
 for(let i=0;i<10;i++)star(g,35+i*26,54+sin(1.4*i)*38,6,'#ffd26a',4,null);
 setTimeout(()=>fx('handleCoins',.44),410)
}


// The box is a shallow paper stage. Each body is tethered to a seat and can push its neighbors.
let soft=[],pulling=null,tickBox=0;
function syncSoft(){
 let old=soft;
 soft=selectedBox.map((id,i)=>old.find(v=>v.id===id)||{id,x:slotPos[i][0],y:slotPos[i][1]-38,vx:0,vy:128,press:0,angle:0});
 for(let a of soft){a.vx+=(Math.random()-.5)*47;a.vy-=37}
 jolt=tickBox=gameTime
}
function parcelPoint(e){
 let r=$('parcel').getBoundingClientRect();return [(e.clientX-r.x)*350/r.width,(e.clientY-r.y)*227/r.height]
}
function parcelInput(){
 let el=$('parcel');pulling=null;
 el.onpointerdown=e=>{
  let [x,y]=parcelPoint(e),a=soft.slice().reverse().find(b=>Math.hypot(x-b.x,y-b.y)<43);
  if(!a)return;
  e.preventDefault();capture(el,e);pulling={a,x,y,startX:x,startY:y,moved:false};
 };
 el.onpointermove=e=>{
  if(!pulling)return;
  let [x,y]=parcelPoint(e);pulling.x=x;pulling.y=y;
  if(Math.hypot(x-pulling.startX,y-pulling.startY)>5)pulling.moved=true
 };
 el.onpointerup=el.onpointercancel=el.onlostpointercapture=e=>{
  if(!pulling)return;
  let {a,moved,x,y}=pulling;pulling=null;jolt=gameTime;
  if(e.type!=='pointerup')return;
  if(!moved||y<15||x<0||x>350){pick(a.id);return}
  let k=soft.indexOf(a),nearest=k,dist=52;
  for(let i=0;i<soft.length;i++){let d=Math.hypot(slotPos[i][0]-x,slotPos[i][1]-y);if(d<dist){dist=d;nearest=i}}
  if(nearest!==k){[selectedBox[k],selectedBox[nearest]]=[selectedBox[nearest],selectedBox[k]];syncSoft()}
  fx('drop_002',.42,.9)
 };
 for(let el of document.querySelectorAll('#picks button')){
  let start=null,ghost=null;
  el.ondragstart=e=>e.preventDefault();
  el.onpointerdown=e=>{if(e.pointerType==='touch'&&innerWidth<680)return;
   capture(el,e);start=[e.clientX,e.clientY]};
  el.onpointermove=e=>{
   if(!start)return;
   if(!ghost&&Math.hypot(start[0]-e.clientX,start[1]-e.clientY)>7){ghost=el.querySelector('img').cloneNode();ghost.className='ghost';document.body.appendChild(ghost)}
   if(ghost){ghost.style.left=e.clientX+'px';ghost.style.top=e.clientY+'px'}
  };
  el.onpointerup=el.onpointercancel=el.onlostpointercapture=e=>{
   start=null;if(!ghost)return;ghost.remove();ghost=null;
   el.dataset.drag='1';setTimeout(()=>delete el.dataset.drag,220);
   if(e.type!=='pointerup')return;
   let [x,y]=parcelPoint(e),id=el.dataset.v;
   if(x>=0&&x<=350&&y>=0&&y<=227&&!selectedBox.includes(id)){pick(id);let a=soft.find(b=>b.id===id);if(a){a.x=x;a.y=y}}
  }
 }
}
function solveBox(){
 let dt=Math.min(.065,gameTime-tickBox);tickBox=gameTime;
 let steps=Math.ceil(dt*180),h=dt/steps;
 for(let n=0;n<steps;n++){
  for(let [i,a] of soft.entries()){
   let grab=a===pulling?.a,[x,y]=slotPos[i],k=grab?368:107,d=grab?26:11;
   if(grab){x=clamp(pulling.x,62,287);y=clamp(pulling.y,46,157)}
   a.vx+=((x-a.x)*k-a.vx*d)*h;a.vy+=((y-a.y)*k-a.vy*d)*h;a.press*=1-h*16;
   a.angle+=(-a.angle+clamp(a.vx*.0017,-.4,.4))*h*10
  }
  for(let i=0;i<soft.length;i++)for(let j=0;j<i;j++){
   let a=soft[i],b=soft[j],u=a.x-b.x,v=a.y-b.y,d=Math.hypot(u,v)||1;
   if(d>88)continue;
   let amount=(88-d)*89*h;u/=d;v/=d;
   a.vx+=u*amount;b.vx-=u*amount;a.vy+=v*amount;b.vy-=v*amount;
   for(let p of [a,b])p.press+=h*(88-d)*.067
  }
  for(let a of soft){
   a.x+=a.vx*h;a.y+=a.vy*h;
   if(a.x<83||a.x>266){a.x=clamp(a.x,83,266);a.press+=Math.abs(a.vx)*.0006;a.vx*=-.34}
   if(a.y>127){a.y=127;a.vy*=-.52}if(a.y<55){a.y=55;a.vy=Math.abs(a.vy)*.6}
   a.press=clamp(a.press,0,.22)
  }
 }
}
function drawCrowd(g){
 solveBox();
 let list=soft.slice().sort((a,b)=>a.y-b.y);
 for(let a of list){
  let c=findCat(a.id);if(!c)continue;
  let v=clamp(1-a.press+a.vy*.00028,.79,1.1);
  g.save();g.translate(a.x,a.y);g.scale(v,1/v);kitty(g,c.o,0,0,48,0,a.angle+(soft.indexOf(a)%2?1:-1)*.058);g.restore()
 }
}
function updateBox(){
 let n=selectedBox.length;syncSoft();
 $('load').textContent=n+' / 5　・　擁擠度 '+(n*18+(st.balls?10:0))+'%';
 document.querySelectorAll('#picks button').forEach(b=>b.classList.toggle('chosen',selectedBox.includes(b.dataset.v)));
 drawBox()
}

