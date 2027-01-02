// A single lazy scene music director. The independent music gain still owns the settings slider.
function trackForScene(scene){return scene==='home'?'bgm':scene==='pin'?'bgm-sunlight':'bgm-falling-stars'}
function createMusicDirector({context,load,output}){
 let wanted=trackForScene('pin'),active=null,fading=null,pending=null,epoch=0;
 const fade=.9;
 function stop(item,when){if(!item)return;try{item.source.stop(when)}catch(e){}}
 function ramp(param,t,to,duration){
  if(typeof param.cancelAndHoldAtTime==='function')param.cancelAndHoldAtTime(t);
  else{const v=param.value;param.cancelScheduledValues(t);param.setValueAtTime(v,t)}
  param.linearRampToValueAtTime(to,t+duration)
 }
 function refresh(){
  const ac=context(),bus=output();
  if(!ac||!bus||ac.state==='closed')return Promise.resolve(false);
  if(active?.key===wanted){if(pending){epoch++;pending=null}return Promise.resolve(true)}
  if(pending?.key===wanted)return pending.promise;
  const token=++epoch,key=wanted;
  const promise=Promise.resolve().then(()=>load(key)).then(buffer=>{
   if(token!==epoch||wanted!==key||!buffer||context()!==ac||ac.state==='closed')return false;
   const t=ac.currentTime,source=ac.createBufferSource(),gain=ac.createGain();
   source.buffer=buffer;source.loop=true;source.connect(gain);gain.connect(bus);
   gain.gain.setValueAtTime(0,t);gain.gain.linearRampToValueAtTime(1,t+fade);
   const item={key,source,gain};
   source.onended=()=>{try{source.disconnect();gain.disconnect()}catch(e){}if(fading===item)fading=null;if(active===item)active=null};
   // At most two music sources overlap, and only while the transition fades.
   if(fading)stop(fading,t);
   fading=active;
   if(fading){ramp(fading.gain.gain,t,0,fade);stop(fading,t+fade+.03)}
   active=item;source.start(t);return true
  }).catch(()=>false).finally(()=>{if(pending?.token===token)pending=null});
  pending={key,token,promise};return promise
 }
 return {select(scene){wanted=trackForScene(scene);return refresh()},refresh,
  current:()=>active?.key||null,wanted:()=>wanted}
}
