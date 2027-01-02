// Colored wardrobe fur is a separate material ledger, never the five birth fibers
// or the original legacy fluff used for pinball balls.
const WEAVE_COLORS=Object.freeze([
 {name:'奶霜白',hex:'#f3dfbc',dark:'#d5b991'},
 {name:'焦糖金',hex:'#d5a054',dark:'#a87539'},
 {name:'莓花粉',hex:'#e6a0b2',dark:'#b56e89'},
 {name:'薄荷綠',hex:'#91bbaa',dark:'#5c9586'},
 {name:'暮星藍',hex:'#9a9bbd',dark:'#6c6f99'},
 {name:'可可棕',hex:'#86695c',dark:'#60473e'}
]);
const WEAVE_RECIPES=Object.freeze([
 {id:'bow',name:'小小蝴蝶結',cost:3,kind:1,desc:'胸前一抹毛氈蝴蝶結'},
 {id:'collar',name:'星願領圈',cost:4,kind:2,desc:'帶有縫線的小領圈'},
 {id:'scarf',name:'暖呼呼圍巾',cost:6,kind:3,desc:'冬夜裡溫柔的圍巾'},
 {id:'charm',name:'旅人星星墜',cost:5,kind:4,desc:'把細小的心願掛在身上'}
]);
const weaveRecipe=id=>WEAVE_RECIPES.find(r=>r.id===id);
function emptyWeaving(){return {v:1,fur:WEAVE_COLORS.map(()=>0),items:[],equipped:{},seq:0,shedSeq:0}}
function parseWeaving(raw,ids){
 const base=emptyWeaving(),catIds=new Set(ids);
 if(!raw||raw.v!==1)return base;
 const bound=(v,max)=>Math.max(0,Math.min(max,Math.floor(Number(v)||0)));
 base.fur=WEAVE_COLORS.map((_,i)=>bound(raw.fur?.[i],99));
 base.seq=bound(raw.seq,1e9);base.shedSeq=bound(raw.shedSeq,1e9);
 const itemIds=new Set(),styles=new Set();
 if(Array.isArray(raw.items))for(const item of raw.items.slice(0,96)){
  if(!item||typeof item.id!=='string'||!/^w-[a-z0-9]{1,20}$/.test(item.id)||itemIds.has(item.id)||!weaveRecipe(item.recipe)||!Number.isInteger(item.color)||!WEAVE_COLORS[item.color])continue;
  const style=item.recipe+':'+item.color;if(styles.has(style))continue;
  itemIds.add(item.id);styles.add(style);base.items.push({id:item.id,recipe:item.recipe,color:item.color})
 }
 const used=new Set();
 if(raw.equipped&&typeof raw.equipped==='object')for(const id of catIds){
  const item=raw.equipped[id];if(itemIds.has(item)&&!used.has(item)){base.equipped[id]=item;used.add(item)}
 }
 return base
}
function weaveColorFor(o={}){
 if(!o.tint)return [0,1,4,1,5,5,4,1,5][o.coat]??0;
 const h=String(o.fleece||'').match(/^#([a-f0-9]{6})$/i);if(!h)return 0;
 const rgb=[0,2,4].map(i=>parseInt(h[1].slice(i,i+2),16)),max=Math.max(...rgb),min=Math.min(...rgb);
 if(max<137)return 5;
 const [r,g,b]=rgb;
 if(max-min<25)return max>205?0:4;
 if(r>g+8&&r>b+14&&g>b+12)return max>219&&g>203?0:1;
 if(r>g+12&&b>g-10)return 2;
 if(g>r+6&&g>b-8)return 3;
 if(b>r+4||b>g+6)return 4;
 return max>202?0:5
}
function weavingFor(value){return parseWeaving(value.weaving,[...value.home,...value.port].map(c=>c.id))}
function weaveShed(value,cats,amount){
 const w=weavingFor(value);if(!cats?.length||!Number.isFinite(amount)||amount<1)return w;
 // A bounded loop even after a very long offline session.
 for(let i=0;i<Math.min(48,Math.floor(amount));i++){
  const c=cats[w.shedSeq%cats.length],color=weaveColorFor(c.o);
  w.shedSeq=(w.shedSeq+1)%1e9;w.fur[color]=Math.min(99,w.fur[color]+1)
 }
 return w
}
function weaveCraft(value,recipe,color){
 const w=weavingFor(value),r=weaveRecipe(recipe);
 if(!r||!Number.isInteger(color)||!WEAVE_COLORS[color]||w.fur[color]<r.cost||w.items.some(i=>i.recipe===recipe&&i.color===color))return null;
 const ids=new Set(w.items.map(i=>i.id));
 do{w.seq=(w.seq+1)%1e9}while(ids.has('w-'+w.seq.toString(36)));
 w.fur[color]-=r.cost;w.items.push({id:'w-'+w.seq.toString(36),recipe,color});return w
}
function weaveEquip(value,catId,itemId){
 const w=weavingFor(value);
 if(!value.home.some(c=>c.id===catId))return null;
 if(!itemId){delete w.equipped[catId];return w}
 if(!w.items.some(i=>i.id===itemId))return null;
 // A woven object can only be worn by one cat. Moving it never consumes fur.
 for(const id of Object.keys(w.equipped))if(w.equipped[id]===itemId)delete w.equipped[id];
 w.equipped[catId]=itemId;return w
}
function weaveAppearance(value,id){
 const w=value.weaving,item=w?.items?.find(i=>i.id===w.equipped?.[id]),r=weaveRecipe(item?.recipe),c=WEAVE_COLORS[item?.color];
 return r&&c?{kind:r.kind,hex:c.hex,name:r.name}:null
}
