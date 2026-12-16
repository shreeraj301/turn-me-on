

'use strict';
const files={"shade": "images/art/shade.d81d539577.webp", "shadeN": "images/art/shaden.dcb905c90c.webp", "enamel": "images/art/enamel.a4455f803d.webp", "enamelN": "images/art/enameln.e255a43281.webp", "rim": "images/art/rim.707a7b8f68.webp", "rimN": "images/art/rimn.1450cb82f4.webp", "valley": "images/art/valley.0cb1eabf7a.webp", "valleyN": "images/art/valleyn.2bce11d570.webp", "crystal": "images/art/crystal.c0a72bcccf.webp", "crystalN": "images/art/crystaln.d763ca9b2c.webp", "optics": "images/art/optics.f73bf79295.webp", "disc": "images/art/disc.62bfe9e782.webp", "discN": "images/art/discn.4cddc050c6.webp", "wood": "images/art/wood.2a138552f1.webp"};

Object.assign(files,{"brioche": "images/art/brioche.a72703ad84.webp", "mint": "images/art/mint.8990de9935.webp", "casing": "images/art/casing.ee9debbbe6.webp", "landscape": "images/art/landscape.b0fee1e6f2.webp", "deck": "images/art/deck.72af582506.webp", "shadeJet": "images/art/shadejet.5566251346.webp", "casingN": "images/art/casingn.d9a1d232b1.webp", "tone": "images/art/tone.6b1eb07f45.webp", "key": "images/art/key.842f9880d8.webp", "slide": "images/art/slide.53981afad8.webp", "knob": "images/art/knob.4912721180.webp", "fabric": "images/art/fabric.63cb1568f5.webp", "tele": "images/art/tele.4d77bc9791.webp", "shadeJetN": "images/art/shadejetn.7b34c0e69e.webp"});
let texture;
// All positions are measured in the same 1000 × 600 space in both views.
// Order is editorial. Stable slugs carry state and build the links.
// Each model owns its material list and response settings.
const models = {
 valley:{day:'f4f1e9',night:'101828',glow:'273d60',cast:'#fff5dd40',bounds:[500,300,796,351,175],gesture:'slide the sun',reverse:'slide the moon',distance:426,stiffness:12.8,damping:.78,throwTime:.071,tilt:1.6,assets:['valley','valleyN','rim','rimN','disc','discN'],scale:1.01,cursor:'ew-resize'},
 lamp:{day:'f4e3cc',night:'161525',glow:'433047',cast:'#fff79cef',bounds:[500,292,556,522,108],grip:[648,408,115,250],gesture:'pull the cord',distance:99,stiffness:13.5,damping:.96,throwTime:0,tilt:0,assets:['shade','shadeN'],scale:1.15,cursor:'ns-resize'},
 flap:{day:'f1e7df',night:'21181c',glow:'4b3034',cast:'#ffddc742',bounds:[500,300,834,280,34],grip:[500,300,766,122],gesture:'swipe the hinge',distance:166,stiffness:8.4,damping:.99,throwTime:.064,tilt:1.85,assets:['enamel','enamelN'],scale:.975,cursor:'ns-resize'},
 jelly:{day:'def0ef',night:'041728',glow:'083a52',cast:'#48d8e937',bounds:[500,298,436,450,114],grip:[500,315,401,123],gesture:'drag up to fill',reverse:'drag down to drain',distance:-170,stiffness:8.4,damping:.79,throwTime:.084,tilt:1.25,assets:['crystal','crystalN'],scale:1.29,cursor:'ns-resize'},
 lens:{day:'e1e2df',night:'101116',glow:'32323b',cast:'#efb46a39',bounds:[500,300,480,480,240],grip:[500,300,480,480],gesture:'turn the ring',distance:270,stiffness:8.2,damping:.86,throwTime:.062,tilt:3.2,assets:['optics'],scale:1.24,cursor:'grab'},
 fan:{day:'f5eade',night:'191529',glow:'382e46',cast:'#ffcd9c54',bounds:[500,301,770,529,165],gesture:'sweep the fan',distance:347,stiffness:6.4,damping:.82,throwTime:.057,tilt:2.1,assets:['wood'],scale:1.055,cursor:'ew-resize'}
};
const catalog = [{"slug": "paper-valley", "name": "Paper Valley", "model": "valley", "label": "Moonlight", "face": "Valley", "span": 1190, "phone": 1.0, "cell": 0.87}, {"slug": "pull-cord", "name": "Pull Cord", "model": "lamp", "label": "Light", "invert": true, "face": "Cord", "span": 1100, "phone": 0.85, "cell": 0.74}, {"slug": "split-flap", "name": "Split Flap", "model": "flap", "label": "Night", "start": 1, "face": "Flap", "span": 1140, "phone": 1.0, "cell": 0.88}, {"slug": "living-tide", "name": "Living Tide", "model": "jelly", "label": "High tide", "start": 1, "face": "Tide", "span": 1180, "phone": 0.86, "cell": 0.69}, {"slug": "aperture", "name": "Aperture", "model": "lens", "label": "Open iris", "invert": true, "face": "Number", "span": 1150, "phone": 0.87, "cell": 0.73}, {"slug": "moonfold", "name": "Moonfold", "model": "fan", "label": "Moonlight", "face": "Moon", "span": 1120, "phone": 0.98, "cell": 0.84}];
// Each model has its own physical coordinate and a binary resting state.
const additions=[
 {model:'turntable',slug:'needle-drop',name:'Needle Drop',face:'Groove',label:'Playing',gesture:'swing the arm left',reverse:'swing the arm right',day:'ead9c0',night:'1b232d',glow:'536073',cast:'#ffce8645',start:1,bright:true,bounds:[500,300,548,480,42],grip:[673,302,156,405],assets:['deck','tone'],span:1190,phone:.945,cell:.80,tilt:1.8,distance:-106,stiffness:10,damping:.93,throwTime:.056},
 {model:'windowSeat',slug:'window-seat',name:'Window Seat',face:'Jet',label:'Shade open',gesture:'lift the shade',reverse:'lower the shade',day:'bccedb',night:'091326',glow:'234674',cast:'#ffc27899',start:1,bright:true,bounds:[500,300,404,514,165],grip:[500,155,272,115],assets:['casing','casingN','shadeJet','shadeJetN','landscape'],span:1190,phone:.81,cell:.68,tilt:1.28,distance:-339,stiffness:12.7,damping:.93,throwTime:.088,cursor:'ns-resize'},
 {model:'television',slug:'test-pattern',name:'Test Pattern',face:'Broadcast',label:'TV power',gesture:'press the key',day:'eed6c8',night:'211620',glow:'57334b',cast:'#ffdac032',start:1,bounds:[500,300,592,419,72],grip:[729,391,102,108],assets:['tele','key'],span:1150,phone:.97,cell:.83,tilt:1.5,distance:66,stiffness:28,damping:.77,throwTime:0,cursor:'pointer'},
 {model:'zipper',slug:'under-cover',name:'Under Cover',face:'Trail',label:'Pouch open',gesture:'pull the tab right',reverse:'pull the tab left',day:'b7c7d5',night:'081529',glow:'243c57',cast:'#e6edee36',start:1,bounds:[500,300,758,365,124],grip:[500,307,708,176],assets:['fabric','slide','landscape'],span:1160,phone:1,cell:.886,tilt:1.05,distance:633,stiffness:9.3,damping:.89,throwTime:.078},
 {model:'toast',slug:'pop-up',name:'Pop Up',face:'Pop',label:'Heating',gesture:'push the lever down',reverse:'lift the lever',day:'f8d19d',night:'371914',glow:'a1491d',cast:'#ffc37654',bounds:[500,302,440,495,76],grip:[627,381,135,225],assets:['mint','knob','brioche'],span:1190,phone:.87,cell:.76,tilt:1.9,distance:151,stiffness:16,damping:.82,throwTime:.04,cursor:'ns-resize'},
 {model:'pendants',slug:'first-kiss',name:'First Kiss',face:'Silk',label:'Lamp lit',gesture:'bring either half inward',reverse:'pull either half away',day:'e9c2bc',night:'241417',glow:'854122',cast:'#fae5d757',start:0,bounds:[500,315,552,351,170],grip:[500,315,524,294],assets:[],span:1190,phone:.96,cell:.86,tilt:0,distance:102,stiffness:10.8,damping:.66,throwTime:.053}
];
for(const spec of additions){
 models[spec.model]={cursor:'grab',physical:true,...spec};
 catalog.push(spec)
}

const $=q=>document.querySelector(q), motion=matchMedia('(prefers-reduced-motion: reduce)'),
      gallery=$('#grid'),solo=$('#solo'),soloStage=$('#scene'),collection=$('#collection');
// Audio master and contact cues. Samples are mono PCM16 at 32 kHz, decoded locally.
// "Oculus Audio Pack 01" © 2015 Oculus VR, LLC. CC BY 4.0.
// https://developers.meta.com/vr/downloads/package/oculus-audio-pack-1/
// https://creativecommons.org/licenses/by/4.0/
// From Meta Open Sound. UCS renames, OGG transcodes, trimmed, filtered, re-pitched,
// crossfaded and layered with original modal resonances for these two objects.
// Small Switch On/Off 01–02, Chains Creepy 01–02, Underwater, Water Lapping, Water Bubbles.
let samples={};
// Each switch requests only its own recordings. Pull Cord and Tide share the original bank.
const effects=(()=>{
 const key='turn-me-on:feel:1',prefs={audio:false,touch:false,volume:.72};
 try{
   const saved=JSON.parse(localStorage.getItem(key));
   if(saved){prefs.audio=saved.audio===true;prefs.touch=saved.touch===true;
    if(Number.isFinite(saved.volume))prefs.volume=Math.min(1,Math.max(0,saved.volume))}
 }catch{}
 const Context=window.AudioContext||window.webkitAudioContext;
 const vibration=typeof navigator.vibrate==='function'&&(navigator.maxTouchPoints>0||matchMedia('(pointer: coarse)').matches);
 function vibrate(duration){
   if(!vibration||typeof navigator.vibrate!=='function')return;
   try{navigator.vibrate(duration)}catch{}
 }
 const decoded=new Map(),voices=new Set(),rotation=new Map(),beds=new Map();
 let ctx,bus,nextPulse=0,lastDirection=0,lastBead=-100,lastBubble=-200;
 const save=()=>{try{localStorage.setItem(key,JSON.stringify(prefs))}catch{}};
 const gain=()=>prefs.audio ? .69*prefs.volume**1.34 : 0;
 const target=(p,v,t=.012)=>p.setTargetAtTime(v,ctx.currentTime,t);
 function bufferOf(k){
   if(decoded.has(k))return decoded.get(k);
   if(!(k in samples))return null;
   const data=atob(samples[k]),n=data.length/2;
   const b=ctx.createBuffer(1,n,32000),f=b.getChannelData(0);
   for(let i=0;i<n;i++)f[i]=((data.charCodeAt(i*2)|data.charCodeAt(i*2+1)<<8)<<16>>16)/32768;
   decoded.set(k,b);return b
 }
 function unlock(){
   if(!prefs.audio||!Context||document.hidden)return;
   try{
    if(!ctx){
     ctx=new Context({latencyHint:'interactive'});bus=ctx.createGain();bus.gain.value=gain();
     const protect=ctx.createDynamicsCompressor();
     protect.threshold.value=-5;protect.knee.value=5;protect.ratio.value=9;protect.attack.value=.002;protect.release.value=.09;
     bus.connect(protect);
     const ceiling=ctx.createWaveShaper();
     ceiling.curve=Float32Array.from({length:16385},(_,i)=>{
       const x=i/8192-1;
       return Math.abs(x)<=.72?x:Math.sign(x)*(.72+.19*Math.tanh((Math.abs(x)-.72)/.19))
     });
     protect.connect(ceiling);ceiling.connect(ctx.destination);
     prepare(selected?.s.model);

    }
    if(ctx.state!=='running')ctx.resume().catch(()=>{})
   }catch{prefs.audio=false;sync()}
 }
 const audible=()=>prefs.audio&&prefs.volume>0&&!document.hidden&&ctx?.state==='running';
 const banks={
  "turntable": "audio/turntable.69c06d7b26.json",
  "lens": "audio/lens.c78883c8ae.json",
  "zipper": "audio/zipper.ab67c2b005.json",
  "jelly": "audio/jelly.54b17e6b9b.json"
};
 const loading=new Map();
 function prepare(model){
   if(!prefs.audio||!Context)return;
   const urls=[banks[model]];
   if(model==='lamp'||model==='jelly')urls.push('audio/samples.477f3d631e.json');
   for(const url of urls){
     if(!url||loading.has(url))continue;
     const task=fetch(url).then(r=>{
       if(!r.ok)throw Error('Audio unavailable');
       return r.json()
     }).then(bank=>{
       Object.assign(samples,bank);
       const warm=()=>{if(ctx&&prefs.audio)for(const k of Object.keys(bank))bufferOf(k)};
       if(window.requestIdleCallback)window.requestIdleCallback(warm,{timeout:350});else setTimeout(warm,36)
     }).catch(()=>loading.delete(url));
     loading.set(url,task)
   }
 }
 function pick(group,n){
   const last=rotation.get(group);
   let idx=last==null?Math.floor(Math.random()*n):(last+1+Math.floor(Math.random()*(n-1)))%n;
   rotation.set(group,idx);return group+idx
 }
 function retire(v,t=.018){
   if(!voices.delete(v))return;
   target(v.vol.gain,0,t*.33);
   try{v.src.stop(ctx.currentTime+t+.004)}catch{}
 }
 function play(...args){
   try{return playSample(...args)}catch{
     prefs.audio=false;quietWater();sync()
   }
 }
 function playSample(k,level,x=0,rate=1,loop=false,owner='lamp',delay=0){
   if(!audible()||level<=.0001)return;
   if(voices.size>=12){
    const victim=[...voices].find(v=>!v.src.loop&&!v.lock) || [...voices].find(v=>!v.src.loop);
    if(victim)retire(victim)
   }
   const buffer=bufferOf(k);if(!buffer)return;
   const src=ctx.createBufferSource(),vol=ctx.createGain(),pan=ctx.createStereoPanner?.();
   src.buffer=buffer;src.loop=loop;src.playbackRate.value=rate;vol.gain.value=loop?0:level;
   src.connect(vol);
   if(pan){pan.pan.value=x;vol.connect(pan);pan.connect(bus)}else vol.connect(bus);
   const v={src,vol,pan,owner,lock:k.startsWith('on')||k.startsWith('off')};
   src.onended=()=>{voices.delete(v);src.disconnect();vol.disconnect();pan?.disconnect()};
   voices.add(v);src.start(ctx.currentTime+delay,loop&&k!=='groove'?Math.random()*src.buffer.duration:0);return v
 }
 function pulse(duration,primary=false){
   if(!vibration||!prefs.touch||document.hidden)return;
   const now=performance.now();
   if(now<nextPulse&&!primary)return;
   vibrate(duration);nextPulse=now+105
 }
 function bead(energy,x=.13){
   if(!audible())return;
   const now=ctx.currentTime;
   if(now-lastBead<.034)return;
   lastBead=now;play(pick('bead',6),.09+energy*.21,x,.94+Math.random()*.14)
 }
 function latch(on,e=1){
   pulse(on?13:11,true);
   if(audible()){
    play(pick(on?'on':'off',3),.83+e*.26,.08,.989+Math.random()*.022);
    bead(.58,.18)
   }
 }
 function quietWater(){
   for(const k of ['surf','pour','depth'])bed(k,'tide',0,1,0,.075);
   for(const v of beds.values())retire(v,.095);
   beds.clear();lastDirection=0
 }
 function flow(e,dir,x){
   if(samples.surf)return liquid(e,dir,x);
   if(!audible()||e<.015){if(beds.size)quietWater();return}
   if(lastDirection&&dir&&lastDirection!==dir){
    for(const v of voices)if(v.owner==='tide'&&!v.src.loop)retire(v,.072)
   }
   if(dir)lastDirection=dir;

   for(const k of ['swirl','depth']){
     const low=k==='depth';
     if(!beds.has(k)){
       const bed=play(k,1,x,1,true,'tide');
       if(!bed)return;
       beds.set(k,bed)
     }
     const v=beds.get(k);if(!v)continue;
     target(v.vol.gain,(low?.28:.93)*Math.pow(e,.84),.036);
     target(v.src.playbackRate,(low?.71:.79)+(.225*e)+(dir>0?.13:0),.046);
     if(v.pan)target(v.pan.pan,x*(low?.2:.56),.063)
   }
 }
 function bubble(strength,x){
   if(!audible()||ctx.currentTime-lastBubble<.136)return;
   lastBubble=ctx.currentTime;play(pick('air',5),.19+.25*strength,x,.62+Math.random()*.58,false,'tide')
 }
 function wall(e,x,strong){
   if(strong)pulse(9);
   if(audible()){
     play('ping',.22*e,x,1.17+Math.random()*.22,false,'tide');
     play(pick('wash',4),.12+.52*e,x,.68+Math.random()*.11,false,'tide')
   }
 }
 function silence(owner){
   if(!owner||owner==='zipper')clearZip();
   if(!owner||last?.k===owner)last=null;
   if(!owner||owner==='tide')quietWater();
   for(const v of voices)if(!owner||v.owner===owner)retire(v);
   if(!owner&&prefs.touch)vibrate(0)
 }
  const ctl=$('#feel');
  prefs.volume=.72;prefs.touch=prefs.audio;
  function sync(){
    const on=!!Context&&prefs.audio;
    ctl.disabled=!Context;
    ctl.setAttribute('aria-checked',String(on));ctl.toggleAttribute('data-on',on);
    ctl.title=on?'Sound on':'Sound off';
    if(ctx&&bus)target(bus.gain,gain())
  }
  function hide(){}
  // One switch for the whole feel layer: sound, and haptics where the phone supports them.
  ctl.onclick=()=>{
    prefs.audio=prefs.touch=!prefs.audio;
   if(prefs.audio){unlock();prepare(selected?.s.model);pulse(11,true)}else silence();
    sync();save()
  };
 // Preserve taps and arrow keys for the settings while this panel has focus.
 for(const event of ['pointerdown','pointerup','keydown','click']){
   document.addEventListener(event,()=>{if(prefs.audio&&ctx?.state!=='running')unlock()},{capture:true,passive:true})
 }
 window.addEventListener('pagehide',()=>silence());
 sync();
 // Procedurally synthesized contact sounds. Each voice is a resonator bank with
 // a filtered impulse and short friction tail. All pass through the master.
 const contacts={
   vinyl:[.32,106,.33,.18,2.8], seat:[.13,214,.44,.15,1.32],
   slide:[.104,605,.05,.27,1.66], glass:[.19,385,.36,.2,2.3], rail:[.11,280,.49,.22,1.4],
   inKey:[.118,293,.65,.31,2.7],outKey:[.112,443,.48,.21,2.04],tube:[.32,88,.16,.068,1.32],
   tooth:[.038,1440,.19,.16,1.75],stop:[.13,659,.41,.27,1.59],twill:[.092,930,.023,.23,1.66],
   spring:[.205,381,.21,.07,2.6],catcher:[.119,255,.62,.29,2.96],pop:[.145,167,.51,.33,2.54],
   crumb:[.064,531,.047,.32,1.53],join:[.34,747,.33,.15,1.594],break:[.142,536,.28,.19,2.15]
 };
 function struck(k){
   const id='fx.'+k;if(decoded.has(id))return id;
   const [len,hz,tone,noise,ratio]=contacts[k],N=Math.floor(32000*len);
   const buf=ctx.createBuffer(1,N,32000),f=buf.getChannelData(0);
   let lp=0,hp=0,cook=0;
   for(let i=0;i<N;i++){
     const t=i/32000,u=t/len,r=Math.random()*2-1;
     lp+=.39*(r-lp);hp+=.095*(lp-hp);
     const a=6.2831853*hz*t*(k==='spring'?1-.35*u:1);
     const body=Math.sin(a)+.55*Math.sin(a*ratio+.1)+.33*Math.sin(a*3.98+.04);
     const texture=(lp-hp)*1.65+hp*1.23+r*.142;
     if(k==='vinyl'&&Math.random()<.002)cook=Math.random()*.34;
     cook*=.87;
     const decay=Math.exp(-u*(k==='join'?6.1:9.1));
     const impact=Math.min(1,t*1800)*(body*tone*decay*.68+texture*noise*Math.exp(-u*5));
     f[i]=Math.tanh(impact+(1-u)*(cook+texture*(k==='vinyl'?.044:k==='slide'||k==='twill'?.12:0)));
   }
   decoded.set(id,buf);return id
 }
 let last=null,idx=0;
 const layers=new Map();
 function bed(k,owner,volume,rate,x=0,fade=.04){
  let v=layers.get(k);
  if(v&&!voices.has(v)){layers.delete(k);v=null}
  if(volume<.001){if(v)retire(v,fade*3);layers.delete(k);return}
  if(!v){
   v=play(k,1,x,rate,true,owner);
   if(!v)return;
   layers.set(k,v)
  }
  target(v.vol.gain,volume,fade);
  target(v.src.playbackRate,rate,.033);
  if(v.pan)target(v.pan.pan,x,.027)
 }

 function record(on){
  bed('groove','turntable',on?.49:0,1,-.08,on?.084:.016);
  bed('dust','turntable',on?.34:0,1,.13,.015)
 }

 function liquid(e,d,x){
  if(!audible()||e<.015){quietWater();return}
  const v=Math.min(1,Math.pow(e,.68));
  bed('surf','tide',.85*v,.63+v*.27,-x*.58-.14,.064);
  bed('pour','tide',.49*v,(d>0?.74:.55)+v*.39,.17+x*.42,.034);
  bed('depth','tide',.26*v,.79+v*.21,x*.25,.058)
 }
 let stroke=null,handVoice=null,previous=0,dir=0,blocked=false,prevHeld=false,prevAt=0,until=0;
 function clearZip(){
  blocked=true;stroke=handVoice=null;dir=0;prevHeld=false;prevAt=until=0
 }
 function take(key,level,x,rate,offset=0,fade=.006){
  if(!audible()||!samples[key])return;
  const b=bufferOf(key),src=ctx.createBufferSource(),vol=ctx.createGain(),pan=ctx.createStereoPanner?.(),now=ctx.currentTime;
  src.buffer=b;src.playbackRate.value=rate;vol.gain.value=0;
  src.connect(vol);
  if(pan){pan.pan.value=x;vol.connect(pan);pan.connect(bus)}else vol.connect(bus);
  const v={src,vol,pan,owner:'zipper',start:now};
  voices.add(v);src.onended=()=>{voices.delete(v);src.disconnect();vol.disconnect();pan?.disconnect()};
  src.start(now,offset);target(vol.gain,level,fade);
  return v
 }
 function stopStroke(){
  for(const v of [stroke?.end,stroke,handVoice])if(v)retire(v,.027);
  stroke=handVoice=null;bed('lining','zipper',0,1,0,.018)
 }
 function zipTap(p,on){
  blocked=false;if(!audible()||!samples.co1)return;
  stopStroke();
  const d=on?1:-1,n=motion.matches?1:Math.round(1/speed),key='c'+(on?'o':'c')+n;
  const b=bufferOf(key),offset=Math.min(.78,on?p:1-p)*b.duration;
  const rate=1.06*n**(-.23)*(.978+.044*Math.random());
  stroke=take(key,.76,(p-.5)*.8,rate,offset,.003);
  if(stroke?.pan)stroke.pan.pan.linearRampToValueAtTime(.4*d,ctx.currentTime+(b.duration-offset)/rate);
  until=ctx.currentTime+(b.duration-offset)/rate+.055;
  previous=p;dir=d;prevHeld=false;
  if(stroke)stroke.end=play('hardware',.105,d*.37,1.38,false,'zipper',Math.max(0,(b.duration-offset)/rate-.092))
 }
 function zipMotion(p,dt,held){
  const dx=p-previous,now=ctx?.currentTime||0;
  previous=p;
  if(held)blocked=false;
  if(!audible()||!samples.co1||blocked)return;
  if(held&&!prevHeld){
   stopStroke();dir=0;until=0;
   take('hardware',.105,(p-.5)*.84,1.04+Math.random()*.16)
  }
  prevHeld=held;
  if(!held&&now<until)return;
  if(!held&&dir!==0&&stroke)return;
  const speedNow=Math.abs(dx)/Math.max(.004,dt),d=Math.sign(dx);
  if(speedNow<.028||Math.abs(dx)<.00016){
   if(now-prevAt>.047&&handVoice)stopStroke();
   return
  }
  const power=Math.min(1,Math.sqrt(speedNow*.35)),x=(p-.5)*.81;
  const reversed=d!==dir;
  if(reversed)stopStroke();
  const key='c'+(d>0?'o':'c')+'4',b=bufferOf(key);
  const level=(.22+.54*power)*Math.min(1,speedNow*8),rate=.54+.63*power;
  if(!handVoice||!voices.has(handVoice)||now-handVoice.start>.138){
    if(handVoice)retire(handVoice,.035);
    const travel=d>0?p:1-p;
    const offset=(.12+.65*travel)*b.duration+Math.random()*.024;
    handVoice=take(key,level,x,rate,offset,.009)
  }else{
    target(handVoice.src.playbackRate,rate,.02);
    target(handVoice.vol.gain,level,.014);
    if(handVoice.pan)target(handVoice.pan.pan,x,.018)
  }
  bed('lining','zipper',power*.14,.73+power*.32,x,.023);
  dir=d;prevAt=now;
  if(!held&&(p<.004||p>.996))stopStroke()
 }
 function zipStop(x){
  if(!blocked&&!stroke&&audible())take('hardware',.097,x,1.36+Math.random()*.13)
 }
 function follow(k,p,dt,seated,held,muted){
  if(k==='zipper'){if(!muted)zipMotion(p,dt,held);return}
  const prev=last?.k===k?last:null;
  last={k,p,seated};
  if(!audible())return;
  if(k==='turntable'){
    if(prev?.seated&&!seated)play('pin2',.45,.18,.73,false,k);
    if(seated!==prev?.seated||seated&&!voices.has(layers.get('groove')))record(seated);
    return
  }
  if(!prev)return;
  const e=Math.min(1,Math.abs(p-prev.p)/dt*.37),power=Math.sqrt(e),x=(p-.5)*.43;
  bed('silk',k,.29*power,.52+e*.56,x,.026);
  const count=Math.min(4,Math.abs(Math.round(8*p)-Math.round(8*prev.p)));
  for(let i=0;i<count;i++){
    const j=idx++%3;
    play(struck('seat'),.28,x,1.85+Math.random()*.16,false,k,i*.008);
    play('pin'+j,.73*[1,.88,.67][j]*(.62+.38*power),x,.68+Math.random()*.15,false,k,i*Math.min(.009,dt/count))
  }
  if((p>=.994&&prev.p<.994)||(p<=.006&&prev.p>.006)){
    play(p>.5?'iris':'clack',.88,x,p>.5?.88:1.08,false,k);
    play('ping',.19,x,.85,false,k);
    pulse(7)
  }
 }
 function contact(owner,key,strength=1,pan=0,pitch=1,vibrate=0){
   if(vibrate)pulse(vibrate,vibrate>=10);
   if(!audible())return;
   if(owner==='zipper'&&samples.co1){
     if(key==='stop'&&!motion.matches)zipStop(pan);
     return
   }
   if(owner==='turntable'&&samples.drop){
     const hit=(k,l,r)=>play(k,strength*l,pan,r*(.975+Math.random()*.05),false,owner);
     if(key==='vinyl'){hit('drop',.57,.84);hit('pin1',.23,.76)}
     if(key==='seat'){hit('clack',.76,.77);hit('ping',.27,1.4)}
     return
   }
   play(struck(key),Math.min(1.36,strength),pan,pitch*(.973+.054*Math.random()),false,owner)
 }
 return {prepare,follow,zipTap,unlock,hide,contact,bead,latch,bubble,flow,wall,silence,quietWater}
})();

const posters={"valley":["images/posters/valley-0.5e7a9a0a8b.webp","images/posters/valley-1.c582633fdd.webp"],"lamp":["images/posters/lamp-0.e758fea367.webp","images/posters/lamp-1.50b2d0dbb9.webp"],"flap":["images/posters/flap-0.6b8d7af7d6.webp","images/posters/flap-1.0548985434.webp"],"jelly":["images/posters/jelly-0.b8a30d4503.webp","images/posters/jelly-1.ff56738245.webp"],"lens":["images/posters/lens-0.aced458054.webp","images/posters/lens-1.01480a7748.webp"],"fan":["images/posters/fan-0.66558ebc5b.webp","images/posters/fan-1.9b3b283245.webp"]};
Object.assign(posters,{"turntable":["images/posters/turntable-0.693b5ed19c.webp","images/posters/turntable-1.ce1b3395e9.webp"],"windowSeat":["images/posters/windowseat-0.ce8431db23.webp","images/posters/windowseat-1.025cecf511.webp"],"television":["images/posters/television-0.0f44f90979.webp","images/posters/television-1.bc3f3fa685.webp"],"zipper":["images/posters/zipper-0.b70953be1e.webp","images/posters/zipper-1.146d38f70f.webp"],"toast":["images/posters/toast-0.8da2ffdbfe.webp","images/posters/toast-1.22b5d7c782.webp"],"pendants":["images/posters/pendants-0.6d470a1769.webp","images/posters/pendants-1.d6ec2fc4aa.webp"]});
const images=new Map(),active=new Set(),queue=new Map(),controllers=new Map(),residents=new Set(),resting=new Set();
let selected=null,speed=1,clean=false,scheduled=0,nextTimer=0;
const fonts=Promise.all([document.fonts.load('700 130px Sign'),document.fonts.load('15px Mono'),document.fonts.load('700 14px Sans')]);
function acquire(k){
 let a=images.get(k);
 if(!a){
  const im=new Image();im.src=files[k];
  a={im,ready:im.decode(),refs:0};images.set(k,a)
 }
 a.refs++;return a;
}
function release(k){const a=images.get(k);if(a&&--a.refs===0)images.delete(k)}
// One frame request per display tick. Idle surfaces have no callbacks. A visible
// living surface can wake on its own clock without redrawing its neighbours.
function schedule(){
 if(scheduled||document.hidden)return;
 if(nextTimer){clearTimeout(nextTimer);nextTimer=0}
 let first=Infinity;
 for(const due of queue.values())first=Math.min(first,due);
 if(!Number.isFinite(first))return;
 const ms=first-performance.now();
 if(ms<13)scheduled=requestAnimationFrame(tick);
 else nextTimer=setTimeout(()=>{nextTimer=0;schedule()},ms-9);
}
function tick(t){
 scheduled=0;
 if(document.hidden)return;
 const now=performance.now();
 const list=[...queue].filter(([,due])=>due<=now+6).sort((a,b)=>a[1]-b[1]);
 for(const [job] of list){
  if(!queue.delete(job))continue;
  job(t)
 }
 schedule()
}
function boot(item){
 const {tile,stage,art,sw,s,grip}=item;
 const kind=s.model,root=tile,parts={},thumb=false;
 let disposed=false,visible=false,ready=false,dirty=true,clock=0,last=0,prevt=-1,
 down=null,pos=item.value,goal=pos,hot=0,fx=0,fy=0,clickPending=false,early=null;
 function wake(delay=0){
  if(!disposed&&ready&&visible&&!document.hidden){
   const due=delay?performance.now()+delay:0;
   queue.set(frame,Math.min(queue.get(frame)??Infinity,due));schedule()
  }
 }

const PI=Math.PI,TAU=2*PI,{sin,cos,pow,sqrt,abs,max,min,round,floor}=Math,clamp=(x,l=0,h=1)=>min(h,max(l,x)),mix=(a,b,t)=>a+(b-a)*t;
function ease(t){t=clamp(t);return t*t*(3-2*t)}
function ramp(x,a,b){return ease((x-a)/(b-a))}
function rnd(n){return ()=>((n=Math.imul(1664525,n)+1013904223|0)>>>0)/4294967296}
function color(a,b,t){let x=parseInt(a,16),y=parseInt(b,16);return 'rgb('+[16,8,0].map(i=>round(mix(x>>i&255,y>>i&255,t))).join(',')+')'}
let c,dpr=1,cache=new Map(),hoverX=0,hoverY=0,hover=0,press=0,velocity=0,raw=0,travel=0,toss=0,cord=0,cordV=0;
function buffer(w,h,d=1){const el=document.createElement('canvas');el.width=round(w*d);el.height=round(h*d);return el}
function scope(fn){c.save();fn();c.restore()}
function group(x,y,fn,angle=0,sx=1,sy=sx){scope(()=>{c.translate(x,y);if(angle)c.rotate(angle);c.scale(sx,sy);fn()})}
function fade(a,fn){if(a>0.001)scope(()=>{c.globalAlpha*=clamp(a);fn()})}
function shadow(x,y,b,col){c.shadowColor=col;c.shadowBlur=b*dpr;c.shadowOffsetX=x*dpr;c.shadowOffsetY=y*dpr}
function unshadow(){c.shadowColor='transparent';c.shadowBlur=c.shadowOffsetX=c.shadowOffsetY=0}
function fill(f,p){c.fillStyle=f;p?c.fill(p):c.fill()}
function stroke(f,w=1,p){c.strokeStyle=f;c.lineWidth=w;p?c.stroke(p):c.stroke()}
function rect(x,y,w,h,f){c.fillStyle=f;c.fillRect(x,y,w,h)}
function box(x,y,w,h,r,f,line,lw=1){c.beginPath();c.roundRect(x,y,w,h,r);if(f)fill(f);if(line)stroke(line,lw)}
function oval(x,y,w,h,f,line,lw=1){c.beginPath();c.ellipse(x,y,max(.01,w),max(.01,h),0,0,TAU);if(f)fill(f);if(line)stroke(line,lw)}
function dot(x,y,r,f,line,lw){oval(x,y,r,r,f,line,lw)}
function path(s,f,line,w){const p=new Path2D(s);if(f)fill(f,p);if(line)stroke(line,w,p);return p}
function line(x,y,X,Y,col,w=1){c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);stroke(col,w)}
function poly(a,f,l,w){c.beginPath();c.moveTo(a[0],a[1]);for(let i=2;i<a.length;i+=2)c.lineTo(a[i],a[i+1]);c.closePath();if(f)fill(f);if(l)stroke(l,w)}
function stops(g,s){s.forEach((v,i)=>Array.isArray(v)?g.addColorStop(v[0],v[1]):g.addColorStop(i/(s.length-1),v));return g}
function grad(x,y,X,Y,...s){return stops(c.createLinearGradient(x,y,X,Y),s)}
function vert(y,Y,...s){return grad(0,y,0,Y,...s)}
function horiz(x,X,...s){return grad(x,0,X,0,...s)}
function rad(x,y,r,...s){return stops(c.createRadialGradient(x,y,0,x,y,r),s)}
function glow(x,y,r,color,sy=1){
 const clear=color[0]==='#'?color.slice(0,7)+'00':color.replace('rgb(','rgba(').replace(')',',0)');
 group(x,y,()=>dot(0,0,r,rad(0,0,r,color,clear)),0,1,sy)
}
function star(x,y,r,col){group(x,y,()=>path("M0 -1 Q.065 -.08 .78 0 Q.07 .1 0 1 Q-.065 .09 -.78 0 Q-.08 -.09 0 -1",col),0,r)}
function write(str,x,y,font,col,align='center'){c.fillStyle=col;c.textAlign=align;c.textBaseline='middle';c.font=font;c.fillText(str,x,y)}
function stamp(key,x,y,w,h,fn,dx=0,dy=0,a=1){
 if(a<.001)return;
 let m=cache.get(key);
 if(!m){const prev=c;m=buffer(w,h,dpr);c=m.getContext('2d');c.scale(dpr,dpr);c.translate(-x,-y);defaults();fn();c=prev;cache.set(key,m)}
 const alpha=c.globalAlpha;c.globalAlpha*=clamp(a);c.drawImage(m,x+dx,y+dy,w,h);c.globalAlpha=alpha
}
function defaults(){c.lineCap='round';c.lineJoin='round';c.imageSmoothingEnabled=true}
function noise(seed){const el=buffer(220,220),ctx=el.getContext('2d'),a=ctx.createImageData(220,220),rn=rnd(seed);for(let i=0;i<a.data.length;i+=4){let p=rn()*255;a.data[i]=a.data[i+1]=a.data[i+2]=p;a.data[i+3]=255}ctx.putImageData(a,0,0);return el}
const paper=texture||(texture=noise(117));

function grain(x,y,w,h,amount=.12,scale=.72){scope(()=>{c.globalCompositeOperation='soft-light';c.globalAlpha*=amount;c.scale(scale,scale);rect(x/scale,y/scale,w/scale,h/scale,c.createPattern(paper,'repeat'))})}
function track(x,y,w,h,r,b,dx,dy,col){scope(()=>{box(x,y,w,h,r);c.clip();shadow(dx,dy,b,col);c.beginPath();c.rect(x-120,y-120,w+240,h+240);c.roundRect(x,y,w,h,r);c.fillStyle='#000';c.fill('evenodd')})}
function metal(x,w){return horiz(x,x+w,'#5b3720','#f1be66','#fff3b5','#bd7839','#7b4017','#ffe098','#83502a')}
function ground(x,y,w,amount=1){fade(amount,()=>{glow(x+14,y+5,w,'#2d221840',.11);glow(x+7,y,w*.8,'#2516064d',.055)})}
// Original meshes and lighting passes are embedded as independent transparent parts.
function part(name,x,y,w,h,a=1){
 if(a<=.001)return;const op=c.globalAlpha;c.globalAlpha*=clamp(a);
 let im=parts[name];
 if(im.width>w*dpr*1.12){
  const id='plate'+name;
  if(!cache.has(id)){
   const layer=buffer(w,h,dpr),ctx=layer.getContext('2d');
   ctx.imageSmoothingQuality='high';ctx.drawImage(im,0,0,layer.width,layer.height);cache.set(id,layer)
  }
  im=cache.get(id)
 }
 c.drawImage(im,x,y,w,h);c.globalAlpha=op
}
function lit(name,x,y,w,h,k){
 if(k<.999)part(name,x,y,w,h);part(name+'N',x,y,w,h,k)
}
function plinth(id,x,y,w,h,r,n){
 stamp(id+'base',0,0,1000,600,()=>{
  shadow(10,31,37,'#32190146');box(x,y,w,h,r,'#6d5544');unshadow();
  shadow(3,11,11,'#3417086b');box(x,y+2,w,h,r,'#846b54');unshadow();
  box(x,y,w,h,r,vert(y,y+h,'#38343b','#6b5d51','#43352b'))
 });
 fade(n,()=>stamp(id+'shade',0,0,1000,600,()=>{
  shadow(9,24,38,'#000b');box(x,y+2,w,h,r,'#090e17');unshadow();
  shadow(2,8,10,'#0009');box(x,y,w,h,r,'#10121a')
 }))
}
function gloss(x,y,r,opacity=.18){
 fade(opacity,()=>group(x,y,()=>{
  c.beginPath();c.arc(0,0,r*.9,-2.7,-1.91);stroke(grad(-.9*r,-.36*r,-r*.26,-.89*r,'#ffffff00','#fff','#ffffff00'),r*.027);
  c.beginPath();c.arc(0,0,r*.88,-2.4,-2.02);stroke('#ffffff91',r*.013)
 },hoverX*.43+hoverY*.18))
}


// Secondary bodies. Distances are in stage units, time in seconds.
let swing=0,omega=0,chainX=0,chainV=0,dragX=0,dragY=0,releaseT=-9;
let lean=0,leanV=0,waterTheta=0,fishX=0,fishV=0,fishY=0,fishW=0;
let flex=0,flexV=0,heat=1,bob=0,bobV=0,weightRoll=0,rollV=0;
let iris=0,cam=0,tassel=0,threadV=0,tail=0,tailV=0,bodyLight=0,water=0,waterV=0;
const count=121,H=new Float32Array(count),V=new Float32Array(count),drops=[];
const stream=new Float32Array(25),plume=new Float32Array(25);
const leaves=Array.from({length:5},()=>({q:0,v:0,impact:0}));
const gate=(p,i)=>clamp((p-i*.14)/.44);
const response=(dt,rate)=>-Math.expm1(-dt*rate);
const snap=(x,target,rate,h,eps=.0001)=>abs(x-target)<eps?target:mix(x,target,response(h,rate));
function resetBodies(p=goal){
 swing=omega=chainX=chainV=dragX=dragY=lean=leanV=waterTheta=fishX=fishV=fishY=fishW=0;
 flex=flexV=bob=bobV=weightRoll=rollV=tassel=threadV=tail=tailV=waterV=0;
 filament=heat=1-p;autoPull=null;returning=false;rattle=rattleV=0;foam.length=0;flowEnergy=bulge=bulgeV=swirl=0;tideInput=false;fishY=-109*p;bodyLight=water=cam=iris=p;
 for(let i=0;i<5;i++)Object.assign(leaves[i],{q:gate(p,i),v:0,impact:0});
 releaseT=-9;H.fill(0);V.fill(0);drops.length=0;stream.fill(0);plume.fill(0)
}
const waveHeight=x=>{if(thumb)return 0;const u=clamp((x-300)/400)*(count-1),i=floor(u);return mix(H[i],H[min(count-1,i+1)],u-i)};
function ripple(x,energy){
 if(motion.matches)return;
 const u=clamp((x-300)/400)*(count-1);
 for(let j=0;j<count;j++){
  const d=(j-u)*.51;V[j]=clamp(V[j]+energy*(Math.exp(-d*d/14)-.35*Math.exp(-d*d/115)),-530,530)
 }
}
function meniscus(x){return 12*Math.exp(-max(0,197-abs(x-500))*.13)}
function waterline(x,t,p,tilt){
 return 315-169*p+waveHeight(x)-meniscus(x)+2.4*sin(t*1.22+x*.017)+1.72*sin(x*.046-t*1.95)+tilt*(x-500)
}
function splash(x,amt){
 if(motion.matches||kind!=='jelly')return;
 ripple(x,amt*189);
 for(let i=0;i<11*amt&&drops.length<32;i++){
  const a=Math.random(),x0=clamp(x+57*(a-.5),322,678);
  drops.push({x:x0,y:waterline(x0,clock,water,waterTheta)-1,vx:(a-.5)*179,vy:-(117+Math.random()*223)*amt-29*max(0,waterV),r:.7+Math.random()*2.6,life:1.7})
 }
}
// A pull takes up the links, tensions the spring, and unlocks the final travel.
let autoPull=null,returning=false,filament=1-goal,rattle=0,rattleV=0;
function tripLamp(off,energy){
 if(!motion.matches){
   bobV-=98+66*energy;omega+=.035+energy*.05;rattleV+=4+energy*4;
 }
 effects.latch(!off,energy);
}
function handLamp(d,dx,dy,age){
 const sideways=d.weight+dx;
 const pull=max(0,dy+min(24,(sideways**2-d.weight**2)/365));
 const travel=d.stretch+(65-d.stretch)*(1-Math.exp(-pull/72));
 const load=ramp(pull,24,42);
 const energy=clamp(abs(pull-d.lastPull)/age/760);
 if(!d.engaged&&pull>=42){
   d.engaged=true;state(!d.was);tripLamp(goal,energy);
 }else if(!d.engaged && pull>5&&floor(pull/8)>floor(d.lastPull/8)){
   effects.bead(.08+.46*energy,clamp((148+sideways)/640,-.4,.4));
 }
 cord=clamp(travel+(!d.engaged?-load*2.6:7),0,65);
 d.lastPull=pull;d.peak=max(d.peak,cord);cordV=0;
 if(motion.matches)pos=goal
}
function tapLamp(){
 if(motion.matches){state(!goal);tripLamp(goal,.7);return}
 // The short mechanical stroke is part of the simulated object, including at quarter speed.
 autoPull={t:0,start:max(0,cord),before:goal,linked:false};returning=false;
 state(!goal);
}
function stepLamp(h){
 if(autoPull){
   const a=autoPull;a.t+=h;
   cord=mix(a.start,40,ease(a.t/.108));cordV=0;
   if(a.t>.022&&!a.linked){a.linked=true;effects.bead(.35)}
   if(a.t>=.096){
     autoPull=null;tripLamp(goal,.78);chainV+=74;cordV=142;returning=true;
   }
 }
 // Chain pivot stays on the underside of the shade. A sideways release imparts torque.
 const tgt=down?clamp(down.weight+dragX+swing*420,-128,128):0;
 chainV+=((tgt-chainX)*(down?2430:70)-chainV*(down?85:3.92))*h;
 chainX=clamp(chainX+chainV*h,-136,136);
 const force=down?-chainX*.00065+cord*.00032:0;
 omega+=((force-swing)*43-omega*3.36+chainV*.0006)*h;
 swing=clamp(swing+omega*h,-.1,.1);
 flexV+=((-chainV*.024+omega*12-flex)*205-flexV*10)*h;flex=clamp(flex+flexV*h,-19,19);
 rollV+=((-chainX*.004+chainV*.00062-weightRoll)*131-rollV*6.3)*h;
 weightRoll=clamp(weightRoll+rollV*h,-.8,.8);
 bobV+=(-685*bob-22*bobV)*h;bob+=bobV*h;
 rattleV+=(-1220*rattle-24*rattleV)*h;rattle+=rattleV*h;
 if(!down&&!autoPull){
   cordV+=(-462*cord-24*cordV)*h;cord+=cordV*h;
   if(returning&&cord<3){
     returning=false;
     if(cordV< -35)effects.bead(clamp(-cordV/460)*.76,.21)
   }
   if(abs(cord)+abs(cordV)<.025)cord=cordV=0
 }
 const off=autoPull?autoPull.before:goal;
 filament=snap(filament,1-off,off?10.8:27,h);
 heat=snap(heat,filament,off?14:20,h)
}
function stepLeaves(h){
 for(let i=0;i<5;i++){
  const l=leaves[i],a=gate(pos,i);
  l.impact*=Math.exp(-h*28);
  if(down){
   // Keep the angle at pickup, then blend into the hand's track.
   const grip=ramp(abs(pos-down.start),0,.125);
   l.q=clamp(mix(down.cards[i]+a-gate(down.start,i),a,grip));l.v=0;continue
  }
  if(l.q===goal&&l.v===0&&a===goal)continue;
  // Once the pawl clears the leaf, the last part of its fall is free.
  // This prevents the last drum from creeping into the stop as the carrier slows.
  const free=goal?ramp(a,.57,.78):ramp(a,.43,.22);
  const target=mix(a,goal,free);
  const load=(target-l.q)*820-(37-8*free)*l.v;
  const gravity=23*sin(PI*l.q),drive=goal?gravity:-.57*gravity;
  l.v+=(load+drive)*h;l.q+=l.v*h;
  if(l.q>=1||l.q<=0){
   l.q=clamp(l.q);l.impact=min(1,abs(l.v)/4);
   l.v=abs(l.v)>.61?-l.v*.205:0
  }
  if(target===goal&&abs(goal-l.q)<.0006&&abs(l.v)<.04){l.q=goal;l.v=0}
 }
}
// Fluid motion. Paint uses the same sampled boundary as surface collisions.
let waterStart=0,excursion=0,flowEnergy=0,tideInput=false,contacted=false,lastSpray=-1,bulge=0,bulgeV=0,swim=0;
let waterSource=500,waterDir=0,launch=0,peakEnergy=0,pressure=0,wallAge=0,swirl=0;
const foam=[];
function beginWater(x){
 waterStart=pos;excursion=0;tideInput=true;contacted=false;wallAge=peakEnergy=launch=pressure=0;
 waterSource=clamp(x,315,685);waterDir=0;lastSpray=clock-.15
}
function waterHand(q,dx,dy,age){
 if(!tideInput)beginWater(q.x);
 const ydiff=dy-dragY,xdiff=dx-dragX;
 waterSource=clamp(q.x,315,685);
 const throwY=(pos<.001&&ydiff>0||pos>.999&&ydiff<0)?0:abs(ydiff);
 const force=clamp((throwY+.35*abs(xdiff))/max(.008,age)/990);
 if(abs(ydiff)>1)waterDir=-Math.sign(ydiff);
 if(!motion.matches){
   ripple(waterSource,clamp(ydiff*2.9+xdiff*.52,-130,130));
   if(force>.61&&clock-lastSpray>.136)emitSpray(waterSource,force*.57);
   launch=max(launch,force*.84);swirl=clamp(swirl+xdiff*.092,-18,18)
 }
}
function emitSpray(x,e){
 lastSpray=clock;
 splash(x,e);
 for(let j=0;j<round(3+e*6)&&foam.length<32;j++){
  foam.push({x:clamp(x+(Math.random()-.5)*62,314,686),d:1+Math.random()*15,
   v:34+Math.random()*120*e,r:1.2+Math.random()*3.1,s:Math.random()*6.28,a:0});
 }
}
function stepWater(h){
 const delta=pos-water;
 waterV+=(delta*(down?3025:1260)-waterV*(down?87:52))*h;water+=waterV*h;
 const slope=down?clamp((waterSource-500)/187,-1,1):.38;
 waterTheta=clamp(waterTheta*Math.exp(-h*3.86)-waterV*slope*h*.47,-.135,.135);
 const flow=clamp(abs(waterV)*.31);
 launch*=Math.exp(-h*13);swirl*=Math.exp(-h*3.63);
 if(tideInput){
   excursion=max(excursion,abs(pos-waterStart));
   if(abs(waterV)>.14)waterDir=Math.sign(waterV);
   const energy=max(flow,launch);
   flowEnergy=snap(flowEnergy,energy,energy>flowEnergy?26:6.5,h);
   if(energy>.12){
    pressure+=h*(energy*1.65+.27);
    if(energy>peakEnergy){peakEnergy=energy}
    if(energy>.53&&clock-lastSpray>.174&&pressure>.07){
      emitSpray(waterSource,.26+energy*.43);pressure=0;
      bulgeV+=energy*2.2;
    }
   }
   if(energy>.26)wallAge+=h;
   // Travel time to the near wall depends on where the hand displaced the surface.
   if(!contacted && excursion>.4 && wallAge>.054+min(waterSource-300,700-waterSource)/810){
     contacted=true;
     const side=waterSource<500?-1:1;
     const e=peakEnergy;
     ripple(500+side*194,-156*e);
     if(e>.41)emitSpray(500+side*164,.55*e);
     effects.wall(e,side*.33,e>.685);
   }
 }
 let mean=0;
 for(let j=0;j<count;j++){
   const l=H[j===0?1:j-1],r=H[j===count-1?count-2:j+1];
   V[j]+=((l+r-2*H[j])*24500-H[j]*17.5-V[j]*3.37)*h;
   mean+=V[j]
 }
 mean/=count;
 for(let j=0;j<count;j++){
   V[j]-=mean;H[j]=clamp(H[j]+V[j]*h,-31,31)
 }
 // Bell contraction drives a short thrust, then a longer glide. The fringe trails its body.
 swim+=h*(1.92+.28*water+flowEnergy*.51);
 const pulse=sin(swim);
 bulgeV+=(-bulge*79-bulgeV*6.9)*h;bulge=clamp(bulge+bulgeV*h,-.45,.48);
 const fx=hoverX*42+25*sin(clock*.69)+waterTheta*122+swirl;
 fishV+=((fx-fishX)*17-fishV*5.25)*h;fishX=clamp(fishX+fishV*h,-77,77);
 const height=-109*water+7*pulse+waveHeight(500+fishX)*.34;
 fishW+=((height-fishY)*58-13*fishW-96*max(0,-pulse)**3)*h;
 fishY=clamp(fishY+fishW*h,-139,height+26);
 bodyLight=snap(bodyLight,water,5.23,h);
 stream[0]=clamp(-fishV*.31+waterTheta*126+swirl*.78,-49,49);
 plume[0]=clamp(-fishW*.069,-27,27);
 for(let j=24;j>0;j--){stream[j]+=h*34*(stream[j-1]-stream[j]);plume[j]+=h*32*(plume[j-1]-plume[j])}
 for(let j=drops.length-1;j>=0;j--){
   const a=drops[j];a.vy+=911*h;a.x+=a.vx*h;a.y+=a.vy*h;a.life-=h;
   if(a.x<303||a.x>697){a.vx*=-.5;a.x=clamp(a.x,303,697)}
   if(a.life<=0||a.y>waterline(a.x,clock,water,waterTheta)+a.r){
    ripple(a.x,15);drops.splice(j,1)
   }
 }
 for(let j=foam.length-1;j>=0;j--){
   const b=foam[j];b.a+=h;b.v+=(-b.v*5-138)*h;b.d+=b.v*h;
   b.x=clamp(b.x+(sin(b.a*7+b.s)*15+swirl)*h,311,689);
   if(b.d<0||b.a>1.75){
    if(tideInput&&b.r>3.7&&b.a>.37)effects.bubble(.43+flowEnergy*.3,(b.x-500)/460);
    foam.splice(j,1)
   }
 }
 if(tideInput&&!down&&flowEnergy<.009&&abs(waterV)<.007&&!foam.length&&pos===goal){
   tideInput=false;flowEnergy=0;effects.quietWater()
 }
}
function bodyTick(dt){
 if(motion.matches)return;
 const n=Math.ceil(dt*200)||1,h=dt/n;
 for(let q=0;q<n;q++){
  if(kind==='lamp')stepLamp(h);
  if(kind==='flap')stepLeaves(h);
  if(kind==='jelly')stepWater(h);
  if(kind==='lens'){
   // Small clearance between the control ring and follower pin.
   cam=clamp(cam,raw-.006,raw+.006);
   if(!down||abs(8*raw-round(8*raw))<.027)cam=snap(cam,raw,39,h);
   iris=snap(iris,clamp(cam),down?88:53,h);
  }
  if(kind==='fan'){
   leanV+=((clamp(velocity,-2,2)*.053-lean)*117-leanV*8.8)*h;lean+=leanV*h;
   threadV+=((-lean*2.45-velocity*.056-tassel)*61-threadV*4.1)*h;
   tassel=clamp(tassel+threadV*h,-.64,.64);
   tailV+=((tassel-tail)*117-tailV*6.1)*h;tail+=tailV*h
  }
 }
}
function bodiesMoving(){
 switch(kind){
 case 'lamp':return !!autoPull||abs(rattle)+abs(rattleV)+abs(omega)+abs(swing)+.002*(abs(chainX)+abs(chainV)+abs(flex)+abs(flexV)+abs(bob)+abs(bobV))+abs(weightRoll)+abs(rollV)+abs(heat-(1-goal))>.00045;
 case 'flap':return leaves.some(l=>abs(l.q-goal)+abs(l.v)+l.impact>.0001);
 case 'jelly':return tideInput||foam.length>0||abs(waterV)+abs(water-pos)>.002||drops.length>0||abs(waterTheta)>.001||V.some(x=>abs(x)>.7);
 case 'lens':return abs(iris-raw)>.0001;
 case 'fan':return abs(leanV)+abs(lean)+abs(tassel)+abs(threadV)+abs(tail)+abs(tailV)>.0005;
 default:return false
 }
}


// 01 · Independently lit mountains, water, atmosphere, turned bezel and sliding thumb.
function valley(p,t){
 const k=ramp(p,.31,.885),amber=pow(sin(PI*ramp(p,.13,.84)),1.55),blue=ramp(p,.50,.91),peek=thumb?0:hoverX,touch=thumb?0:hoverY;
 const X=287+426*raw,Y=299-sin(p*PI)*8+press*2.2;
 plinth('mini',103,126,794,352,175,k);
 scope(()=>{
  box(120,142,760,316,158);c.clip();
  const sky=(n)=>{
   rect(113,137,774,245,n?vert(146,330,'#040c2b','#163585','#827aff'):vert(140,328,'#2689d4','#8ed9ff','#ffe0b2'));
   const rand=rnd(413);
   if(n){
    for(let j=0;j<205;j++){
     const x=136+rand()*735,y=150+rand()*151;
     dot(x,y,.22+rand()*1.18,'#cff7ffb0')
    }
    for(let i=0;i<=520;i++){
     const x=130+i*1.25,y=193+18*sin(i*.015)+9*cos(i*.033),h=67+sin(i*.056)*7+rand()*5;
     const col=i<200?'#22ffb82d':'#50ddff2b';
     line(x+41,y-h,x,y+16,grad(x+41,y-h,x,y+16,'#18c5ff00',[.79,col],'#1bffff00'),2.7)
    }
   }else{
    glow(323,209,203,'#ffefb898');
    for(let i=0;i<14;i++){
     let x=100+rand()*798,y=179+rand()*56,r=rand()*57+14;
     glow(x,y,r,'#fff9ee68',.14)
    }
   }
   grain(113,137,774,245,.11)
  };
  stamp('air',113,137,774,247,()=>sky(false));
  fade(amber,()=>{
   rect(113,137,774,245,vert(144,295,'#834f78','#f88254','#ffd280','#fff2b1'));
   glow(X+58,235,247,'#ffea8985',.49)
  });
  stamp('aurora',113,137,774,247,()=>sky(true),0,0,blue);
  fade(blue,()=>{
   glow(341+sin(t*.32)*92,184,139,'#51ffc338',.22);
   for(let i=0;i<15;i++){
    let x=176+(i*137.8)%627,y=167+(i*46.23)%76;
    star(x,y,1.5+3*(1+sin(t*1.31+i*9.26))*.5,'#f9f4da')
   }
   let a=(t+2.4)%13;
   if(a<1.35)fade(sin(a/1.35*PI),()=>{
    let x=529-170*a,y=137+59*a;star(x,y,4,'#faf9ff');line(x,y,x+72,y-25,grad(x,y,x+72,y-25,'#ffffff','#ffffff00'),1.5)
   })
  });
  fade((1-k)*(1-.52*amber),()=>stamp('cloud',70,155,860,145,()=>{
   let r=rnd(179);
   for(let [x,y,w] of [[475,202,50],[718,222,86],[797,196,39],[315,198,25],[398,237,42]]){
    for(let j=0;j<21;j++){
     let a=r()*.98,h=(.28+sin(PI*a))*w*r()*.192;
     oval(x+w*(a-.5)*1.82,y-h*.5,h*1.9,h,vert(y-2*h,y+h,'#fffef4','#fff9ed','#edf8ffab'))
    }
   }
  },peek*6+sin(t*.22)*12-45*p,-12*p));
  fade(1-k,()=>{
   for(let [x,y,s] of [[643,186,1],[662,178,.68],[677,190,.8]]){
    group(x+sin(t*.37)*7-15*p,y+sin(t*1.2+s*10)*2,()=>{
     const v=sin(t*3+s*5.4)*2;
     path('M-9 '+(-4+v)+'Q-4 -4 0 1Q3 -5 9 '+(-6+v),null,'#162f48',1.55)
    },-.04,s)
   }
  });
  const slide=peek*6+p*10-5,lift=touch*2+1;
  group(slide,lift,()=>{
   lit('valley',65,134,870,332,k);
   // Wind at different depths in the cut paper forest.
   for(const [x,y,h] of [[225,425,51],[239,445,63],[261,457,48],[743,450,59],[759,448,68],[780,444,52],[427,343,23],[585,337,21]]){
    const bent=sin(.98*t+x*.08)*.02+sin(t*1.67+.02*x)*.009;
    group(x,y,()=>{
     line(0,-h*.6,0,6,color("533928","121e3a",k),h*.04);for(let j=0;j<3;j++){
      const w=h*(.117+j*.027),a=-h*(1-.26*j),b=a+h*.52;
      poly([0,a,-w,b,w,b],color('0a3932','061436',k));
      poly([0,a,-w,b,-w*.25,b-2],color('2e5944','254483',k));
      fade(amber,()=>line(0,a,(X<x?-1:1)*w,b,'#f7aa526a',1.2))
     }
    },bent)
   }
   fade(amber,()=>{
    rect(111,140,783,317,vert(150,449,'#f1662800','#ffac6152','#bb433431','#ff733b66'));
    glow(X-102,268,327,'#ffe49940',.53);
    rect(128,197,741,264,vert(197,461,'#fff00000','#ffcd8021','#68234611'))
   });
   // Independent window banks with light spill onto the slope.
   for(const [x,y,h,z] of [[317,332,10,.345],[347,330,9,.435],[332,314,7,.55],[634,335,11,.49],[671,340,12,.38],[652,314,9,.58]]){
    const light=ramp(p,z,z+.089);
    fade(light,()=>{
     glow(x,y,h*2.22,'#ff8b235f');
     for(let a of [-1,1])for(let b of [-1,1])rect(x+a*h*.24-h*.19,y+b*h*.24-h*.2,h*.38,h*.4,'#ffdd8ada');
     glow(x,y+h*1.26,h*1.35,'#ffa7352f',.43)
    })
   }
   // Narrow ripples catch the moving source from the far bank to the near shore.
   scope(()=>{
    c.clip(new Path2D('M381 361L609 361L605 394L637 416L696 453H302L361 411L389 394Z'));
    const a=mix(350,644,p);
    fade(.37,()=>glow(a,425,129,color('fcd28f','76b8f5',blue),.62));
    const rr=rnd(411);
    for(let j=0;j<51;j++){
     const y=365+rr()*84,x=a+(rr()-.5)*(77+y-367)+5*sin(t+j*5),w=rr()*27+4;
     fade(.14+.38*(.5+.5*sin(t*2+5.1*j)),()=>line(x-w,y,x+w,y,horiz(x-w,x+w,'#fff0',color('fff4bd','a1eaff',blue),'#fff0'),.56+rr()*1.2))
    }
   });
   fade(k,()=>{
    for(let [a,b] of [[324,334],[644,340],[670,341]])glow(a,b,22,'#ff963252',.85)
   });
   for(let [a,b] of [[681,282],[332,289]]){
    for(let j=0;j<10;j++){
     const u=(t*.34+j*.1)%1,x=a-u*22+5*sin(u*8+t)*u,y=b-u*43;
     fade((1-u)*.28,()=>glow(x,y,5+u*13,'#f7efe6'))
    }
   }
   const r=rnd(129);
   for(let i=0;i<29;i++){
    const x=413+r()*167,y=374+60*r();
    const len=r()*15+4;
    fade((.48+.45*sin(t*(1+r())+i*1.76))*(1-k*.5),()=>{line(x,y,x+len,y,horiz(x,x+len,'#fffffe00','#fffce8','#fffff700'),1.15)})
   }
  });
  // Warm alpenglow is strongest between the two detents.
  fade(.55*amber,()=>{rect(110,141,780,323,vert(145,412,'#ff633613','#ffbe3736','#f73f531b'))});
  const v=peek*38-p*19;
  group(v,0,()=>{
   path('M108 233Q238 125 624 155L442 165Q247 179 158 298Z',grad(257,146,285,239,'#fffef549','#fff0'));
   path('M598 449Q837 444 864 288Q864 435 635 456Z',vert(325,454,'#e6faff08','#d8fcff3c'))
  });
  stamp('pocket',109,124,782,357,()=>{track(126,149,748,302,151,22,4,11,'#040717a8');track(127,150,746,300,150,5,0,2,'#0812277b')})
 });
 lit('rim',98,121,804,358,k);
 stamp('glaze',97,117,806,364,()=>{
  const shape=new Path2D();shape.roundRect(104,126,792,348,174);shape.roundRect(122,146,756,308,154);
  c.clip(shape,'evenodd');grain(101,123,800,350,.031,.69)
 });
 box(125,148,750,304,152,null,vert(148,451,'#fffa','#f4fac000','#d4eff94f'),1.1);
 path('M259 152Q289 145 341 147H625',null,horiz(267,625,'#fff0','#fffe','#fff0'),2.6);
 group(X,Y,()=>{
  const r=1+hover*.009-.037*press;
  group(0,0,()=>{
   stamp('sunshadow',-177,-167,357,359,()=>{
    shadow(8,14,22,'#0b0f2296');dot(0,0,121,'#171829');unshadow();shadow(1,4,6,'#17132086');dot(0,0,121,'#191123')
   },5*peek+8*(p-.5),-press*6);
   dot(3,6-press*4,134,rad(0,3,134,'#19102299',[.87,'#120b2078'],'#1c102200'));
   fade(1-k,()=>{glow(0,0,148,'#ffe434af');group(0,0,()=>stamp('rays',-146,-146,292,292,()=>{
    for(let j=0;j<40;j++)group(0,0,()=>{
     box(-1.4,-141,2.8,j%2?8:13,2,vert(-141,-128,'#fff9c679','#fff3a2'))
    },TAU*j/40)
   }),p*1.87+peek*.028)});
   fade(k,()=>glow(0,0,144,'#a6d9ff6d'));
   // A rolling silver edge sweeps over the amber ceramic.
   if(p<.8){
    part('disc',-133,-133,266,266);
    scope(()=>{c.globalCompositeOperation='overlay';dot(0,0,116,rad(-38,-63,194,'#fff549a5','#f8b32197','#dc721784'))})
   }
   let a=ramp(p,.23,.8);
   if(a>0)scope(()=>{
    if(a<1){c.beginPath();c.arc(-257+(257*a),-40+40*a,125,0,TAU);c.clip()}
    group(0,0,()=>part('discN',-133,-133,266,266),(p-1)*1.43+peek*.025)
   });
   fade(1-k,()=>{
    stamp('stardust',-118,-118,236,236,()=>{
     dot(0,0,116);c.clip();
     const seed=rnd(2622);
     for(let i=0;i<1250;i++){
      const x=seed()*234-117,y=seed()*234-117;
      dot(x,y,seed()**4*1.1+.24,i%7?'#ffc66042':'#fffed797')
     }
     grain(-118,-118,236,236,.036);
    });
    dot(0,0,119,rad(0,0,120,'#ffd66000',[.84,'#ffe65f00'],[.956,'#ff8b3557'],'#ffec86aa'))
   });
   group(peek*6,touch*7,()=>{
    path('M-95 -45Q-58 -123 37 -105Q-41 -105 -87 -35Z',grad(-80,-112,-38,-49,'#fff7','#fff0'));
    oval(-57,-72,10,4,'#fffff828')
   });
   gloss(0,0,124,.36+hover*.15)
  },0,r)
 });
}


// 02 · The dome and the brass pull are separate pendulums.
function lamp(p,t){
 const on=thumb?1-p:heat,dark=1-on;
 const swingAngle=thumb?0:swing,weight=thumb?0:chainX;
 const L=173+(thumb?0:max(-9,cord)+press*4+bob);
 const red=(x,y)=>color(x,y,dark);
 group(500,0,()=>group(-500,0,()=>fade(on,()=>{
  glow(500,353,389,'#ffae47c6',.654);
  glow(500,412,297,'#ffdf94ad',.6);
  scope(()=>{
   c.globalCompositeOperation='screen';
   glow(500,389,339,'#ffdd7263',.6);
   for(let i=0;i<4;i++)path('M'+(247-i*4)+' 324L'+(134-i*14)+' 592H'+(866+i*14)+'L'+(753+i*4)+' 324Z',vert(320,590,'#ffbc3113','#ffe38300'));
   const r=rnd(3772);
   for(let i=0;i<36;i++){
    const x=248+r()*490+8*sin(t*.47+i),y=554-((r()*184+t*(4+9*r()))%184);
    fade(max(0,sin((y-362)/205*PI))*.57,()=>dot(x,y,.44+r()*.95,'#fffcdf'))
   }
  })
 })),swingAngle);

 group(500,0,()=>{
  group(-500,0,()=>{
   rect(493,-5,14,66,horiz(493,507,'#181314','#41363a','#130e12','#281f20'));
   for(let i=0;i<16;i++)line(494,4*i,506,4*i-5,'#ffffff14',1.55);
   const y=288,x=648;
   const bow=thumb?0:flex;
   // The pull moves along a curved chain, with length conserved through its swing.
   const vlen=sqrt(max(1,L*L-weight*weight-4.5*bow*bow));
   const chain=u=>[x+weight*u-bow*sin(PI*u)+rattle*5*sin(u*TAU*1.8)*sin(PI*u),y+vlen*u];
   const [bx,by]=chain(1);
   lit('shade',217,23,566,414,dark);
   // The pull casts an oblique moving shadow inside the shade, never on top of the rim.
   fade(on*.61,()=>{
    const e=chain(.36);
    path('M650 288L'+(e[0]+39)+' 357L'+(e[0]+27)+' 360L646 288Z',vert(289,359,'#66301283','#9b572400'))
   });
   // Stippled vitreous enamel, rolled lip and high strip reflections.
   const shift=hoverX*29-280*swingAngle;
   scope(()=>{
    const dome=new Path2D('M239 295C251 175 363 100 498 100C627 100 747 176 761 295Q510 231 239 295');
    c.clip(dome);
    stamp('orangePeel',236,98,528,201,()=>{
     const r=rnd(912);
     for(let j=0;j<3150;j++)dot(237+r()*527,100+r()*196,.17+r()*.55,j%2?'#ffc99521':'#3a08081b')
    });
    group(shift,0,()=>{
     path('M262 240Q304 137 476 102Q355 134 310 229Z',vert(122,237,'#ffead638','#ffedd800'));
     path('M528 106Q665 128 724 233L714 234Q669 150 528 106',vert(108,237,'#fff1e000','#fff5d421','#fff0'));
     glow(668,178,54,'#fff9f647',.34)
    })
   });
   path('M232 313C265 256 732 252 771 310',null,grad(263,279,736,274,'#ffe7b638','#ffdb9a82','#ffdf9700','#ffffff49'),1.29);
   for(let j=0;j<6;j++)line(485,54+j*3.1,515,53+j*3.1,horiz(485,515,'#37211c43','#ffdda76f','#0003'),.78);
   scope(()=>{
    dot(500,332,81.4);c.clip();c.clip(new Path2D("M405 283Q501 276 595 283V422H405Z"));rect(412,278,176,136,vert(278,414,'#2615274b','#0000','#ffedd913'));
    group(500,332,()=>{
     fade(.96,()=>dot(0,0,82,rad(-12,7,91,'#fff6da00',[.74,'#f0fcff00'],'#adceff39')));
           // Frosted gas envelope, a glass stem and coiled tungsten on two lead wires.
      const inc=thumb?on:filament;
      fade(.54*(1-on)+.08,()=>{
        path('M-9 -59L-9 -29Q-9 -21 -14 -17L14 -17Q9 -21 9 -29L9 -59Z',vert(-51,-16,'#281928b0','#9797ae35','#98a5bb75'),'#cbcfea46',1);
        path('M-6 -48L-6 -25L-10 -21M3 -46L3 -23',null,'#fff7e640',.95);
        for(let i of [-1,1]){
          const x=i*7;
          line(x,-24,i*26,3,'#1f141b9c',1.8);line(x-.67,-24,i*26-.67,3,'#ffdda450',.8)
        }
      });
      const coil=new Path2D();
      for(let m=0;m<=84;m++){
        const x=m/84,xx=x*52-26,yy=3+5.75*sin(PI*x)+1.65*sin(x*42*PI);
        m===0?coil.moveTo(xx,yy):coil.lineTo(xx,yy)
      }
      stroke('#61433173',1.18,coil);
      fade(pow(inc,.56),()=>{
        glow(0,9,70,'#ff8228a9',.72);
        glow(0,8,49,'#ffedaedb',.6);
        glow(0,6,40,'#fffce9e1',.4);
        stroke('#ffa32bc6',4.7,coil);stroke('#fffbe8',2.05,coil)
      });
      scope(()=>{
        c.globalCompositeOperation='screen';
        fade(pow(inc,.59),()=>{
          glow(0,6,63,'#fff0b6eb',.68);
          glow(0,7,44,'#ffffff',.38)
        })
      });
      // As the glass dims the exposed coil remains amber for a fraction of a second.
      const ember=clamp(4*(on-inc))*(1-on);
      fade(ember,()=>{
       glow(0,6,39,'#ff611054',.31);stroke('#ed5017',2.4,coil);stroke('#ffba4c',1.25,coil)
      });
      const flare=clamp(inc-on);
      fade(flare,()=>glow(0,7,83,'#ff7329c6',.7));
      path('M-57 39C-31 83 30 77 57 43Q10 89 -57 39Z',horiz(-57,57,'#ffefcd00','#fff8eb86','#ffefcd00'));
      path('M44 -39Q78 -12 68 22Q70 2 54 -17Z',vert(-39,22,'#d9eeff04','#e5f4ff4c','#fff4ca0c'));
fade(.24+dark*.24,()=>path('M-67 -12Q-72 35 -34 55Q-65 31 -62 -15Z',vert(-17,56,'#eaffff1a','#fff9de','#ffe9bc00')));
     gloss(0,0,79,.32)
    })
   });
   fade(on,()=>{
    glow(500,346,161,'#ffbd3f72');glow(500,366,121,'#fff8c0b6');
    glow(500,350,85,'#fffefac2')
   });
   fade(.3*abs(hoverX),()=>glow(415+hoverX*53,198,89,'#ffddd2a8',.37));
   oval(x,y+2,6,2.5,'#110700aa');box(x-3.8,y-1,7.6,9,1.5,metal(x-3.8,7.6));c.beginPath();c.moveTo(x,y+5);
   for(let j=1;j<=32;j++)c.lineTo(...chain(j/32));stroke(red('985516','98674f'),1.65);
   const cnt=L/6.32;
   for(let j=1;j<cnt-.36;j++){
    const [a,b]=chain(1-j/cnt);
    dot(a+.42,b+.81,3.03,'#29100e70');dot(a,b,2.79,rad(a-1,b-1,4,red('fffce3','fff3d6'),red('e6b355','a88065'),red('5f3414','512a29')))
   }
   group(bx,by,()=>{
     fade(on*.38,()=>glow(-12,11,24,'#ffc87087'));
    box(-7,-6,14,19,4,metal(-7,14));
    for(let i=0;i<4;i++)line(-6,-4+i*3,6,-4+i*3,'#462415a6',.86);
    dot(0,22,19,rad(-7,15,30,red('fff7c5','fff3cb'),red('e7b75f','b5926a'),red('a36525','613931'),red('60300b','1e1123'),red('ffe598','d79870')));
    scope(()=>{
       dot(0,22,18.3);c.clip();
       const x=clamp(-weight*.063-13*swingAngle,-7,7);
       group(x,0,()=>{
        path('M-29 20Q-3 30 27 15L27 19Q0 33 -29 23Z',vert(16,28,'#32161410','#4020136e','#ffc97245'));
        path('M-18 11Q-6 5 8 10L5 12Q-6 9 -18 15Z','#fff6cf69');
        oval(-8,12,3.5,1.55,'#fff9e6ce');
        fade(.22+.36*on,()=>glow(-11,17,7,'#fff8ce'))
       })
     });
     oval(-7,13,4,2,'#ffffe792');oval(7,19,1.5,6.2,'#fff2cf70')
    oval(0,22,18.2,18.2,null,vert(4,41,'#ffe9a787','#70251636','#31171981','#fbd8989d'),.91);
    path('M-16 26Q-3 37 16 26',null,'#5215084a',.76);
    path('M-16 28Q-3 39 16 28',null,'#ffd39861',.88)
   },thumb?0:weightRoll)
  })
 },swingAngle)
}


// 03 · Each moving leaf is projected in strips from its horizontal hinge.
function flap(p,t){
 const night=thumb?p:leaves.reduce((s,l)=>s+l.q,0)/5;
 const flexion=thumb?0:press*1.65;
 plinth('board',84,164,832,282,37,night);
 lit('enamel',78,155,844,290,night);
 // Inner gasket, milled return and the exposed stack above each drum.
 box(111,188,778,224,16,null,vert(187,412,'#110b0cda','#edc89366','#1d0805c1'),2.1);
 box(117,192,766,217,13,null,vert(192,408,'#aaa19d62','#110909a3','#e5ddd880'),1);
 for(const x of [155,845]){
  box(x-22,439,44,8,3,vert(439,447,'#160705','#423a36','#170f0e'));
  for(let j=0;j<7;j++)line(x-15+5*j,441,x-15+5*j,445,'#050404af',1)
 }
 function face(i,n){
  const id='card'+i+n;
  if(cache.has(id))return cache.get(id);
  const prev=c,el=buffer(144,199,dpr);c=el.getContext('2d');c.scale(el.width/144,el.height/199);c.translate(72,99.5);defaults();
  for(let j=0;j<2;j++){
   const y=j?1:-97;
   box(-71,y,142,96,7,n?vert(y,y+96,...(j?['#0f1013','#28282b','#1b1c20']:['#363638','#2b2c30','#191b21'])):vert(y,y+96,...(j?['#b0a69a','#f2ecd9','#ebdec9']:['#fffced','#f7f0de','#e2d7c3'])));
   box(-70.5,y+.6,141,94,7,null,n?'#ffffff17':'#fff8e696',1.1);
   rect(-64,y+95,128,1.3,n?'#000':'#958a75');
  }
  const ink=n?vert(-63,63,'#ffedbb','#ffcd73','#ffb752'):'#241f1d';
  if(n&&i===4){
   path('M31 47A53 53 0 1 1 -13 -54C-43 1 -3 47 31 47Z',ink);
   star(21,-21,21,ink);star(45,6,10,ink)
  }else write((n?'DARK':'LIGHT')[i],0,1,'700 166px Sign, sans-serif',ink);
  const rndPrint=rnd(341+i);
  for(let k=0;k<244;k++)dot(rndPrint()*132-66,rndPrint()*184-92,rndPrint()*.72,k%3?'#65362921':'#fff9c93d');
  line(-64,-94,64,-94,n?'#a5a59e49':'#fffde7',1.2);
  scope(()=>{box(-71,-97,142,194,8);c.clip();grain(-73,-98,146,196,.23,.66)});
  c=prev;cache.set(id,el);return el
 }
 for(let i=0;i<5;i++){
  const x=200+150*i,angle=thumb?p:leaves[i].q;
  const co=cos(PI*angle),sn=sin(PI*angle),nightCard=face(i,true),lightCard=face(i,false);
  function fixed(board,upper){
   c.drawImage(board,0,upper?0:board.height/2,board.width,board.height/2,-72,upper?-99.5:0,144,99.5)
  }
  group(x,300+flexion+(thumb?0:leaves[i].impact*.91),()=>{
   box(-74,-102,148,204,10,'#09090c');
   for(let j=0;j<2;j++){
    line(-66,-101+2*j,66,-101+2*j,j?'#72675c':'#393338',1.2);
    line(-66,100-2*j,66,100-2*j,j?'#675d54':'#352e2c',.91)
   }
   if(angle!==0)fixed(nightCard,true);
   if(angle!==1)fixed(lightCard,false);
   if(sn>.001){
    rect(-71,-97,142,96,vert(-97,0,'#08081800','rgba(0,0,5,'+sn*.6+')'));
    rect(-71,0,142,97,vert(0,97,'rgba(5,3,2,'+sn*.88+')','rgba(18,7,1,'+sn*.26+')'));
   }
   if(angle===0||angle===1)fixed(angle?nightCard:lightCard,angle===0);
   else if(abs(co)>.004){
    const data=co<0?nightCard:lightCard;
    const proj=v=>1/(1-.051*v*sn);
    const steps=max(3,Math.ceil(abs(co)*16));
    for(let j=0;j<steps;j++){
     const u=j/steps,v=(j+1)/steps,q=proj(u),r=proj(v);
     const sy=(co>0?1-v:1+u)*data.height/2;
     const y0=-co*99.5*u*q,y1=-co*99.5*v*r;
     c.drawImage(data,0,sy,data.width,data.height/(2*steps),-72*q,min(y0,y1),144*(q+r)/2,abs(y1-y0)+.64)
    }
    const tip=-co*97*proj(1),w=71*proj(1);
    poly([-71,0,71,0,w,tip,-w,tip],co>0?'rgba(9,5,3,'+sn*.67+')':'rgba(255,230,200,'+sn*.13+')');
    const thick=1.4+sn*3.3;
    box(-w+3,tip-thick*.25,w*2-6,thick,1.15,vert(tip-1,tip+thick,...(co>0?['#fff8e5','#baa389','#463a30']:['#89807a','#24262d','#060608'])));
    fade(sn*.6,()=>rect(-w+2,tip+thick*.74,2*w-4,8,vert(tip+thick*.74,tip+thick+7,'#13111393','#0000')))
   }
   if(abs(co)<.045)box(-72,-2,144,5,1,vert(-2,3,'#e7cf9e','#755f47','#161315'));
   else line(-71,0,71,0,'#030304ed',2.5);
   line(-65,.9,65,.9,'#100b0850',.66);
   for(let side of [-1,1]){
    let x=side*70;
    box(x-4,-12,8,24,2,'#121014');
    box(x-3,-10,6,20,1.2,vert(-10,10,'#3a3634','#aaa08d','#272324','#080606','#736557'));
    line(x-2,-6,x+2,-6,'#e1d5c376',1.3);
    box(x-4,-3,8,6,1,vert(-3,3,'#927b59','#fff2ce','#876544','#28212a','#805e40'));
    dot(x,0,1.56,'#342619','#ffc25f7a',.7)
   }
  })
 }
 scope(()=>{
  box(118,195,764,210,10);c.clip();
  const x=393+hoverX*238;
  path('M116 195H782L180 268L116 264Z',vert(195,266,'#fcffff18','#fff0'));
  path('M652 401L885 377V406Z',vert(376,410,'#fff0','#f0eaff12'));
  rect(116,193,767,214,grad(x-72,271,x+159,403,'#fff0','#fffde618','#fff0'));
  fade(.35+press*.1,()=>rect(116,196,765,205,vert(196,401,'#1d0c05ae',[.11,'#12070900'],[.88,'#08051200'],'#12090a94')))
 });
}


// 04 · A solved wave travels across the glass. Surface and tentacles have different inertia.
function jelly(p,t){
 const fillLevel=thumb?p:clamp(water,-.017,1.017),lum=thumb?p:clamp(bodyLight);
 const k=ramp(fillLevel,.12,.915),tide=thumb?0:waterTheta+hoverX*.015,f=(a,b)=>color(a,b,k);
 const level=315-169*fillLevel,phase=t*1.22;
 const ridge=new Float32Array(141);
 for(let i=0;i<=140;i++)ridge[i]=waterline(290+i*3,t,fillLevel,tide);
 const boundary=x=>{
   const u=clamp((x-290)/3,0,140),i=floor(u);
   return mix(ridge[i],ridge[min(i+1,140)],u-i)
 };
 const ax=500+(thumb?0:fishX),depth=thumb?-109*p:fishY;
 const ay=clamp(388+depth+4*hoverY,boundary(ax)+62+36*lum,394);
 function tank(n){
  shadow(9,15,24,n?'#0008':'#12606d3f');box(286,77,428,444,112,n?'#0d2247':'#bddfeb');unshadow();
  box(291,81,418,433,112,vert(81,514,...(n?['#0f325b','#084160','#032355']:['#caebf3','#f1fef7','#94dae8'])));
  track(291,81,418,433,112,24,2,6,n?'#001931c2':'#1386a761');
 }
 ground(506,522,293,.96);glow(501,518,235,'#10e4f4ae',.16);
 stamp('g',200,12,615,585,()=>tank(false));stamp('gN',200,12,615,585,()=>tank(true),0,0,k);
 scope(()=>{
  box(295,85,410,426,107);c.clip();
  function lineWater(back,col,strokeCol){
   c.beginPath();c.moveTo(285,545);
   for(let i=0;i<=140;i++){
    const x=290+i*3;c.lineTo(x,ridge[i]+(back?-12+4*sin(x*.047+phase*1.2):0))
   }
   c.lineTo(712,545);c.closePath();fill(col);stroke(strokeCol,1.65)
  }
  // Light returning from the back wall, seen through the air gap.
  const lip=boundary(500);
  for(let x of [306,686]){
   rect(x-7,100,15,350,horiz(x-7,x+8,'#86ddff00','#4ccce44b','#bbf5ff10'))
  }
  glow(480,lip-4,203,'#54d2e93d',.21);
  lineWater(true,vert(level-33,level+35,f('ecfff7','9df7ff'),f('3bd6df','2ccada'),f('108eaf','03528a')),'#ffffffae');
  lineWater(false,vert(level-9,502,f('54ede0','07a8be'),f('0ca6d6','104882'),f('185e9c','080c39')),'#eeffff');
  scope(()=>{
   c.clip();
   const R=rnd(176);
   for(let i=0;i<18;i++){
    let x=303+R()*497+11*sin(i*19+t),w=5+R()*35;
    const a=x-98+14*sin(phase*.66+i);
    poly([x,level-44,x+w,level-44,a+w*.76,507,a,507],vert(level,483,'#b6ffff13','#99feff00'))
   }
   fade(.51+k*.26,()=>glow(ax,ay-5,182,f('ffbf72','bd46ff'),.87));
   for(let j=0;j<3;j++){
    let x=345+j*160;
    glow(x,level,103,'#7fffff6c',.61)
   }
   glow(510,509,214,'#34f8ff9f',.32);
       // A thin surface lens lights the sand. Project light from the same wave used at the rim.
    const surge=clamp(abs(waterV)*.39+flowEnergy*.68);
    stamp('causticMist',287,418,430,99,()=>{
      const rand=rnd(389);
      for(let j=0;j<175;j++){
        const x=297+rand()*406,y=450+rand()*62;
        dot(x,y,.29+rand()*.86,'#c4ffff55')
      }
    },sin(t)*3,2*cos(t*.79),.46+.34*k);
    for(let j=0;j<5;j++){
      const offset=phase*.68+.74*j;
      c.beginPath();
      for(let q=0;q<105;q++){
        const x=291+q*4,y=454+j*12+6*sin(x*.044+offset)+4*cos(x*.11-t+j)+.33*waveHeight(x);
        if(!q)c.moveTo(x,y);else c.lineTo(x,y)
      }
      stroke(horiz(294,712,'#a3ffee00','#b4faff32','#48ebff19','#8bffff3d','#79dee700'),.91+surge*.65)
    }
    for(let j=0;j<18;j++){
      const x=307+j*23+8*sin(t*.63+j);
      const a=boundary(x),slope=(boundary(x+5)-boundary(x-5))*.1;
      const foot=x-55+26*clamp(slope,-1,1)+17*sin(t*.8+j);
      const d=.19+.11*sin(t+3*j)+.21*surge;
      fade(d,()=>poly([x,a-1,x+7,a-1,foot+20,490,foot,490],grad(x,a,foot,490,'#a7ffff7c','#aaffff03','#abffff35')));
    }
    for(const b of foam){
      const x=b.x,y=boundary(x)+b.d,a=b.r*(.6+.4*ramp(b.a,0,.19));
      fade(.85*ramp(b.d,0,5),()=>{
       dot(x,y,a,rad(x-.4*a,y-.4*a,a*1.45,'#beffff70','#b1edff12','#eefeff9b'),'#e2ffffc7',.57);
       dot(x-a*.35,y-a*.43,a*.26,'#fff')
      })
    }
for(let i=0;i<149;i++){
    const x=300+R()*400+5*cos(t+i*4),y=515-((R()*390+t*(8+R()*14))%410),size=.23+R()**4*5.12;
    const alpha=.24+R()*.58;
    if(y<level-45)continue;
    if(i%8===0&&size>2){
     const a=size*1.35;
     dot(x,y,a,rad(x-.3*a,y-.34*a,1.5*a,'#ffffff8a','#3f87b935','#5cfaff32','#89ffffbb'),'#9bf6ff86',.64);
     dot(x-.33*a,y-.37*a,a*.24,'#dcffff');
    }else{
     if(size>2.7)glow(x,y,4*size,'#5efbff66');
     fade(alpha,()=>dot(x,y,size*.38,'#e5ffff'))
    }
   }
  });
  const breathe=.79*sin(swim)+.21*sin(2*swim+.73)-bulge*.77,stretch=thumb?0:clamp(-fishW*.0009,-.151,.156);
  const neon=ramp(lum,.19,.92);
  const tissue=(a,b)=>color(a,b,neon);
  group(ax,ay,()=>{
   const r=rnd(466);
   // Thin marginal tentacles, staggered by their attachment on the bell.
   const trails=[vert(0,162,tissue('ffd774','90f2ff'),tissue('fa8b69','f7acff'),'#ffe1f300'),vert(0,165,'#fffad1','#fff2edad','#f7fcff00')];
   for(let i=0;i<47;i++){
    const b=(r()-.5)*146,s=r()*5,m=44+r()*125;
    c.beginPath();c.moveTo(b,4);
    for(let j=1;j<=23;j++){
     const v=j/23,d=v*m,px=b*(1-v*.32)+v*18*sin(s+d*.047-2.3*t)+v*14*sin(v*4.9-t*2)+(thumb?0:stream[j]*v*(.6+.55*m/169));
     c.lineTo(px,4+d*(1+stretch*.37)+(thumb?0:plume[j]*v))
    }
    stroke(trails[i%2],.37+.95*r())
   }
   // Frilled oral arms, lit through translucent tissue.
   for(let i=0;i<5;i++){
    let start=i*13-26;
    const len=114+r()*38;
    const strand=vert(0,len,'#fffde4',tissue('ff815d','f39dff'),'#fff0');
    c.beginPath();
    for(let j=0;j<=128;j++){
     const q=j<65?j/64:2-j/64,u=q*len;
     let curl=sin(t*2-u*.12+i*1.21),twine=sin(u*.5-t*3+i*.9);
     let px=start+curl*7+twine*3.2+12*sin(u*.065-t*1.79)*q+(thumb?0:stream[round(q*22)]*q*.94);
     c.lineTo(px+(j<65?1:-1)*(8+4*twine)*(1-q*.82),u*(1+stretch*.66)+plume[round(q*23)]*q*.76)
    }
    c.closePath();fade(.63,()=>fill(strand));stroke(strand,.96)
   }
   // A transparent scalloped bell with curved meridians and a refracting edge.
   group(0,0,()=>{
    const shell=n=>{
     const col=(l,d)=>n?d:l;
     const r=rnd(4851);
     oval(0,6,83,20,rad(0,4,84,col('#ffdab4','#f7bef3'),col('#ea5f43','#992098'),col('#a233397d','#5b1a8fb8')),col('#ffb984','#cca4ff'),1.6);
     const bell=new Path2D('M-88 5C-88 -48 -53 -84 -8 -85C45 -87 87 -59 88 5');
     for(let j=0;j<16;j++){let x=88-11*j,y=6+10*sin(j*PI/16);bell.quadraticCurveTo(x-5.5,y+7,x-11,y)}bell.closePath();
     fill(rad(-15,-59,107,...(n?['#ffdaff','#ef72f0cb','#8733c4ae','#68dbffda']:['#fff8b5','#ffb447ed','#ee4929cb','#fcb061ee'])),bell);
     scope(()=>{
      c.clip(bell);
      for(let i=-15;i<=15;i++){
       const b=sin(i*.103)*88;
       c.beginPath();c.moveTo(0,-83);c.bezierCurveTo(b*.79,-75,b*1.1,-36,b,16);stroke('#fff8eb60',i%3?.6:1.37)
      }
      for(let j=0;j<630;j++){
       const x=r()*184-92,y=r()*103-83,sz=.27+r()**4*1.76;
       dot(x,y,sz,j%4?'#fff8de77':'#ffffffe0')
      }
      glow(-32,-59,38,'#ffffff76',.43);glow(9,12,103,'#ccffffad',.092);
      for(let i=0;i<33;i++){
       let x=-88+i*5.5;
       oval(x,10+6*sin(PI*i/32),2,6,'#fff7ff88')
      }
      grain(-90,-88,180,113,.24)
     });
     stroke('#fff5ead4',1.63,bell);
     path('M-74 -32Q-52 -74 -11 -76Q-49 -66 -62 -34Q-74 -27 -74 -32Z','#fffdf9a3')
    };
    if(neon<.999)stamp('bell',-96,-92,192,131,()=>shell(false));
    stamp('bellN',-96,-92,192,131,()=>shell(true),0,0,neon);
    // Four internal canals are visible through the bell. Emission runs from the apex to the margin.
    fade(.15+.28*neon+.22*flowEnergy,()=>{
      glow(-3,-18,82,neon>.55?'#f084ffb7':'#ff852279',.56)
    });
    fade(.58,()=>{
     for(let j=0;j<4;j++)group((j-1.5)*22,-32+4*sin(PI*j/3),()=>{
      const ink=tissue('ffe897','d0efff');
      path('M-4 7C-23 -9 4 -24 10 -10Q18 5 2 9Q12 -13 2 -11Q-8 -9 -4 7Z',ink);
      path('M0 7Q-2 -2 5 -8',null,'#fff6e398',1.3)
     },(j-1.5)*.34)
    });
    fade(.29+.57*neon,()=>{
     for(let i=0;i<13;i++){
      const u=i/12;
      const x=sin((u-.5)*2.44)*84,y=5+13*sin(u*PI);
      const phi=(t*.57+u*.17)%1;
      glow(x,y,5+3*sin(t*2.8+i),neon>.54?'#64edffb7':'#ffed9ca6',.82);
      fade(sin(PI*phi),()=>dot(x*sin(1.57*phi),-80+(80+y)*phi,1.6,'#fffdf4ef'))
     }
    })
   },0,1+.088*breathe-stretch*.23,1-.129*breathe+stretch*.36)
  },.071*sin(phase)-hoverX*.066+(thumb?0:fishV*.00109),.69+lum*.34);
  fade(.27,()=>lineWater(false,vert(level,510,'#c0fffc6d','#92dcee00','#0177ad22'),'#fff'));
  // Draw disconnected highlights on the moving crest.
  for(let q=0;q<12;q++){
    const x=310+q*31+6*cos(phase*.76+q);
    const length=6+5*sin(t+q*7.4);
    c.beginPath();c.moveTo(x,boundary(x)-1);
    for(let i=1;i<=6;i++){const u=x+length*i/4;c.lineTo(u,boundary(u)-1)}
    stroke('#ecfffee8',.65+.6*flowEnergy)
  }
  for(let j=0;j<42;j++){
   let x=303+j*9.5;const a=1.7+1.5*cos(x+t);
   oval(x,boundary(x)-1,a*1.8,a*.43,'#dfffffae')
  }
  if(!thumb)for(let o of drops){
   fade(min(1,o.life*5),()=>{dot(o.x,o.y,o.r,'#86f8ff7d','#fff8',.7);dot(o.x-.29*o.r,o.y-.32*o.r,.42*o.r,'#fff')})
  }
  // Short reflected strips inside the curved walls and a double meniscus.
  for(let x of [301,699]){
   const h=boundary(x),di=x<500?1:-1;
   group(x,h,()=>{
    path('M-4 -17Q1 3 22 9Q4 7 -4 2Z',vert(-18,9,'#ffffffc2','#affeef45'));
    path('M-3 -13Q1 0 16 7',null,'#e8fcffb8',1.44);
    rect(-3,3,9,186,horiz(-3,6,'#04779883','#7dfcffa6','#68e4ff00'))
   },0,di,1)
  }
  stamp('shadow',280,68,440,469,()=>track(296,86,408,423,106,22,0,-8,'#031b5391'))
 });
 lit('crystal',277,68,446,460,k);
 scope(()=>{
  box(285,78,430,441,109);c.clip();
  const x=306+hoverX*13;
  const film=hoverX*11+hoverY*5;
  path('M293 292Q291 179 318 142Q346 98 399 95Q338 104 310 178L304 346Z',vert(90,325,'#ecffff4e','#e1ffffa1','#fff0'));
  path('M395 515Q307 497 301 394L312 419Q327 481 395 503Z',vert(402,510,'#6fdcff1d','#f4fffa88'));
  group(film,0,()=>path('M358 87L419 87L354 224L315 242Z',vert(89,224,'#ffffff30','#fff0')));
  path('M'+x+' 282L'+x+' 181Q326 104 414 97Q347 128 342 189L332 263Z',vert(98,282,'#fffa','#fff2','#fff0'));
  path('M309 177Q320 112 376 102',null,'#ffffffd2',5.6);
  path('M683 218L687 394Q686 430 669 451L667 236Z',vert(219,450,'#fff0','#fffb','#fff0'));
  path('M365 488Q428 510 563 497Q612 496 636 484',null,'#affeff95',2.7)
 })
}


// 05 · The outermost ring moves independently of the lens barrel.
function lens(p,t){
 const pin=thumb?p:clamp(iris),a=raw*arcTravel;
 const size=110*pow(2,-pin*4),exposure=(size/110)**2;
 const k=1-pow(exposure,.382),f=(l,d)=>color(l,d,k);
 plinth('barrel',261,65,478,480,240,k);
 group(500,300,()=>{
  // The texture of the milled band stays in studio light as the scale turns.
  part('optics',-244,-244,488,488);
  group(0,0,()=>{
   stamp('scale',-244,-244,488,488,()=>{
    scope(()=>{
     c.beginPath();c.arc(0,0,240,0,TAU);c.arc(0,0,181,0,TAU,true);c.clip('evenodd');part('optics',-244,-244,488,488)
    });
    for(let i=0;i<13;i++)dot(0,0,209+i*.92,null,i%2?'#05071486':'#f2faff14',.65);
    for(let i=0;i<200;i++){
     const angle=i*TAU/200;
     group(0,0,()=>{
      line(-.4,-238,0,-226,'#050407bc',2.28);
      line(1,-237,1.36,-226,'#e6eaff75',.89);
      line(-1.65,-236,-1.43,-227,'#ffffff2d',.75)
     },angle)
    }
    const stops=['1.4','2','2.8','4','5.6','8','11','16','22'];
    for(let i=0;i<9;i++)group(0,0,()=>{
     write(stops[i],.45,-200.2,'15px Mono,monospace','#050509');
     write(stops[i],0,-201.6,'15px Mono,monospace',i%8===0?'#ffad53':'#f7f6e9');
     line(0,-190,0,-184,'#eeeee8',1.9);
     if(i<8){line(-12.8,-187,-12.5,-184,'#aaa79b',1.2);line(-25.6,-186,-25,-183,'#aaa79b',1.2)}
    },-i*TAU/30);
    for(let i=0;i<21;i++)group(0,0,()=>line(0,-203,0,-193,'#f5ddc299',i%5?1.1:2),.16+i*.05);
    for(let [text,start,step] of [['TURN ME ON',2.056,.076],['50 mm',2.875,.059],['1 : 1.4',-2.727,.062]]){
     [...text].forEach((ch,j)=>group(0,0,()=>write(ch,0,-198,'700 13px Sans,sans-serif','#f3f1df'),start+j*step))
    }
    dot(198,0,5.2,'#be2814','#e27656',1.3);
   })
  },a);
  stamp('thread',-172,-172,344,344,()=>{
   for(let j=0;j<9;j++){
    const r=145+j*1.36;
    dot(0,0,r,null,grad(-r,-r,r,r,'#000208','#8a969863','#08060c','#a5987b46','#10101a'),.86)
   }
  });
  scope(()=>{
   c.beginPath();c.arc(0,0,238,0,TAU);c.arc(0,0,182,0,TAU,true);c.clip('evenodd');
   const x=hoverX*90+34*cos(a);
   rect(-241,-241,482,482,grad(x-184,-155,x+137,186,'#afbacc17','#fff0','#00001731','#fff0','#ffddb112'))
  });
  poly([-4.4,-166,4.4,-166,0,-175],'#ff892e');
  dot(0,-158,2.7,'#ff6326');
  scope(()=>{
   dot(0,0,143);c.clip();
   // The iris is the intersection of nine half-planes. A continuous
   // underlay keeps the curved leaf seams opaque even at grazing angles.
   const phi=pin*1.02-.26,d=TAU/9;
   const pupil=new Path2D();
   for(let j=0;j<9;j++){
    const a=phi+j*d,x=size*cos(a),y=size*sin(a);
    if(j===0)pupil.moveTo(x,y);else pupil.lineTo(x,y)
   }
   pupil.closePath();
   dot(0,0,145,rad(-48,-69,185,'#454459','#171923','#090b17'));
   const S=sin(d),C=cos(d),offset=.79+.26*pin;
   const ex=170*cos(offset),ey=170*sin(offset),cx=size*.44+64,cy=65+14*pin;
   for(let i=0;i<9;i++)group(0,0,()=>{
    const A=new Path2D();
    A.moveTo(size,0);A.lineTo(size*C,size*S);
    A.quadraticCurveTo(cx*C-cy*S,cx*S+cy*C,ex*C-ey*S,ex*S+ey*C);
    A.arc(0,0,170,d+offset,offset,true);A.quadraticCurveTo(cx,cy,size,0);A.closePath();
    const light=(cos(d*i+phi+hoverX*.41+1.16)+1)/2;
    fill(grad(size+26,-10,0,131,color('211e24','494750',light),color('090c16','292937',light),'#1e1c29','#060712'),A);
    scope(()=>{
     c.beginPath();c.moveTo(size,0);c.quadraticCurveTo(cx,cy,ex,ey);
     stroke('#02020a65',6);stroke('#000009bf',2.1);
     fade(.17+.31*light,()=>{
      c.beginPath();c.moveTo(size-.55,1.5);c.quadraticCurveTo(cx-3,cy+2,ex-2,ey+2);
      stroke('#bdcbd4',.84)
     });
     for(let l=0;l<4;l++){
      c.beginPath();c.moveTo(size-l*1.7-5,5+l);c.quadraticCurveTo(cx-7-2*l,cy+6,ex-l,ey+7);
      stroke('#d8d8e211',.51)
     }
    })
   },phi+i*d);
   fill(rad(-.22*size,-.28*size,size*1.4,f('fffcdf','d5fcff'),f('ffd587','6ab4ff'),f('e5772e','2451d3'),f('761620','092340')),pupil);
   stroke(grad(-size,-size,size,size,'#fff3c4','#493852','#edc078','#80594c'),1,pupil);
   scope(()=>{
    c.globalCompositeOperation='lighter';
    fade(.22+.5*exposure,()=>glow(0,0,145,f('f77418','1f2daa')));
    const r=24+size*1.07;
    fade(.43+.19*exposure,()=>glow(0,0,r,f('ffe794','407afb')));
    for(let i=0;i<18;i++)group(0,0,()=>{
     const w=.85+exposure*.92,l=49+size*.93;
     fade(.29+.42*exposure,()=>poly([-w,0,0,-l,w,0],vert(0,-l,'#fffceab3','#fff2c000')))
    },i*TAU/18+phi);
    glow(0,0,113,f('ff964d','414ddb'),.011);
    const refX=64-44*hoverX,refY=-63+40*hoverY;
    for(const [u,r,F] of [[1.33,43,'#27d7f738'],[-1.23,44,'#8438df5e'],[-.94,13,'#f75e653b'],[1,8,'#9bceff4a'],[-.83,6,'#d2ffa783']]){
     glow(refX*u,refY*u,r,F)
    }
   });
   // Coated interfaces move by different parallax factors.
   group(hoverX*10,hoverY*13,()=>{
    for(let j=0;j<4;j++)dot(0,0,117+j*7.2,null,grad(-110,69,103,-86,'#5355af24','#8adcff00','#ac3cf937','#f2b8632f'),j===1?2:.86);
    path('M-134 2Q-115 -129 13 -130C-66 -110 -71 -50 -134 2',grad(-119,-46,9,-114,'#3479ff4f','#6fc9ff0d','#ffad502b'));
    path('M71 99Q110 81 111 32L102 31Q98 75 71 99',vert(29,92,'#b194ff09','#7662b550'))
   });
   stamp('glassNoise',-144,-144,288,288,()=>{const r=rnd(89);for(let i=0;i<250;i++)dot(r()*288-144,r()*288-144,r()*.65,'#e8ecfa2c')});
   group(hoverX*18,hoverY*22,()=>{
    path('M-132 -26Q-83 -152 54 -121Q-14 -103 -48 -41Q-97 -51 -132 -26',grad(-91,-111,-52,-40,'#b2e3fd55','#7175fd04'));
    path('M-110 -68Q-80 -118 -17 -125',null,'#ffffff75',2.5);
    path('M28 129Q102 116 119 36Q99 91 28 129','#b296ff95');
    oval(-62,-69,17,10,'#ffddca29');dot(46,44,12,'#86bcff26');dot(71,78,7,'#bce6fa40');dot(-71,-70,5,'#fff9e947')
   });
   stamp('lensShadow',-153,-153,306,306,()=>{track(-143,-143,286,286,143,24,3,5,'#050319ec');dot(0,0,140,null,'#5b66af55',1.1)});
   gloss(0,0,140,.23)
  });
  fade(.2*k,()=>dot(0,0,239,grad(-140,-220,100,171,'#2d4893','#02020a','#000008')))
 },0,1-.008*press)
}


// 06 · Radial pleats. Compress the tangential axis of each facet about its own rib.
function fan(p,t){
 const pivot=458,N=40,half=1.231,step=half*2/N;
 const fold=sin(PI*p),shut=pow(fold,1.93);
 const turn=ramp(p,.395,.605),flipping=sin(PI*turn);
 const u=1-.986*shut,twist=sin(2*p*PI)*.337+hoverX*.036+(thumb?0:lean*.59),night=p>.5;
 // Each rib has its own travel. Integrate positive gaps, so that neighbours never cross.
 const angles=[-u*half];
 for(let i=0;i<N;i++){
  const gap=step*u*(1+.79*shut*sin(PI*2*((i+.5)/N-.25*p))+.11*shut*cos((i+.5)*PI*.4));
  angles.push(angles[i]+gap)
 }
 const foil=parts.wood;
 function wood(sx,sy,w,h,x,y,W,H){c.drawImage(foil,sx*3,sy*3,w*3,h*3,x,y,W,H)}
 const arc=i=>angles[i];
 function artwork(n){
  const r=rnd(2571),F=(l,d)=>n?d:l;
  rect(-431,-430,862,440,grad(-310,-400,230,-88,...(n?['#181939','#363974','#60488c','#bb747e']:['#f2c380','#fdf1ce','#fff3d6','#ffc283'])));
  for(let i=0;i<510;i++){
   let x=r()*836-420,y=r()*320-419,w=1+r()*4;
   if(n&&i%13===0)star(x,y,w*2,'#fff2b9');
   else rect(x,y,w,w*r(),F('#bd7a2f65','#fcc76688'))
  }
  let x=n?123:-128,y=-281;
  dot(x,y,73,n?vert(-355,-209,'#fffbee','#ffd576'):vert(-354,-209,'#d52f18','#ff6129'));
  dot(x,y,80,null,F('#bc6a2b','#ffe8a2'),1.6);dot(x,y,84,null,F('#c7873b','#fada95'),.6);
  for(let i=0;i<18;i++){
   const a=r()*700-350,b=-r()*127-183;
   box(a,b,r()*109+23,2+r()*4,3,F('#fff3cfad','#eec47c7a'))
  }
  function clouds(x,y,s){
   group(x,y,()=>{
    path('M-90 0H-52C-76 -12 -52 -39 -30 -27C-30 -59 14 -60 17 -31Q44 -37 40 -10Q62 -11 62 0H100',null,F('#c18c42','#f7cb76'),2.3);
    path('M-40 0Q-60 -16 -40 -19Q-27 -22 -26 -10M-18 -9Q-29 -43 -3 -41Q15 -40 9 -24Q5 -13 -3 -20M11 -9Q21 -35 32 -17Q36 -6 22 -5',null,F('#c18c42','#f7cb76'),2.2)
   },0,s)
  }
  clouds(-238,-217,.92);clouds(191,-249,.98);clouds(n?-80:83,-321,.63);
  for(let j=0;j<8;j++)for(let i=-8;i<8;i++){
   const x=61*i+j%2*30,y=-196+j*18+sin(i*.87+j*.4)*19;
   c.beginPath();c.arc(x,y,32,PI,TAU);c.lineTo(x+32,y+28);c.lineTo(x-32,y+28);c.closePath();fill(F(j%2?'#164454':'#073544',j%2?'#192846':'#0e1a37'));
   for(let k=6;k<=32;k+=5){c.beginPath();c.arc(x,y,k,PI,TAU);stroke(F('#d6b575','#e7b862'),1.45)}
  }
  function crane(x,y,s,angle){
   group(x,y,()=>{
    // Primary feathers, long legs and the fine vermilion crown.
    path('M-12 -1L-77 12M-14 5L-81 19',null,'#221b26',1.8);
    path('M-15 -3Q-34 -26 -38 -61L-23 -49L-25 -62Q7 -30 3 -6Z','#26222c');
    path('M-8 -9L-28 -45Q-3 -36 10 -9Z','#fff9e5');
    path('M-38 2Q-9 -14 18 -11Q33 -12 51 -23Q59 -26 64 -21Q47 -15 29 -3Q5 12 -38 2Z','#fff9e8','#352331',1.3);
    path('M14 -5Q23 -34 40 -50Q23 -45 12 -35Q18 -46 25 -50Q-6 -44 -10 1Z','#fff9e8','#352331',1.3);
    path('M14 -6Q20 -26 39 -49Q31 -45 22 -40L24 -47L12 -35L16 -44Q-3 -39 -10 -22L3 -25L-3 -17L10 -22Z','#211d28');
    path('M-39 2L-22 -7L-15 0L-22 5Z M61 -23L83 -25L62 -20Z','#211d28');dot(57,-24,3,'#d33823')
   },angle,s)
  }
  crane(n?-75:57,-275,.91,-.11);crane(n?-172:132,-252,.61,.12);
  // Fine strands, gold leaf and little plum blossoms in the printed paper.
  for(let i=0;i<5200;i++){
   const x=r()*819-410,y=-410+352*r();
   line(x,y,x+5.5*r()-2.75,y+4.7*r()-2.35,i%2?'#ffeac033':'#592f1a29',r()*.76+.2)
  }
  for(let side of [-1,1]){
   group(0,0,()=>{
    path('M-373 -145Q-317 -145 -302 -199Q-290 -244 -253 -247Q-291 -224 -285 -205Q-255 -220 -241 -205Q-283 -214 -302 -173L-338 -132Z',F('#352323','#bb8552'));
    for(let i=0;i<19;i++){
     let a=r(),x=-328+a*82,y=-157-84*a+32*(r()-.5);
     group(x,y,()=>{
      for(let j=0;j<5;j++)group(0,0,()=>{
       path('M0 0C-7 -3 -6 -13 0 -10C6 -13 7 -3 0 0',F(i%3?'#fcdbcb':'#da4931',i%3?'#ffcc74':'#fff0c8'),'#ad7539',.45);
       line(0,0,0,-5,'#da892d',.9)
      },j*TAU/5);
      dot(0,0,2,'#e6a841')
     },r()*PI,.44+r()*.76)
    }
   },0,side,1)
  }
  for(let i=0;i<1750;i++){
   const x=r()*821-409,y=-410+r()*290;
   line(x,y,x+11*r(),y+2*r()-.7,i%2?'#e4b7753d':'#5420061e',.56)
  }
  grain(-427,-412,854,398,.23,.61)
 }
  let key='pleat'+night, sheet=cache.get(key);
 if(!sheet){
  const keep=c;sheet=buffer(850,425,dpr);c=sheet.getContext('2d');c.scale(dpr,dpr);c.translate(425,425);defaults();artwork(night);cache.set(key,sheet);c=keep
 }
 ground(500,490,75+u*218,.54);
 const swing=thumb?0:tassel,trail=thumb?0:tail;
 // The cord eye stays on the pivot, with a second joint at the silk binding.
 group(500,pivot+11,()=>{
  path('M-5 0Q-11 24 -1 42Q11 24 4 -1',null,'#78251e',2.6);
  path('M-4 1Q-9 22 -1 40',null,'#ffb56d',.95);
  box(-5,37,10,14,4,metal(-5,10));
  for(let i=0;i<3;i++)line(-4,40+i*3,4,40+i*3,'#782e1f8f',.8);
  const rr=rnd(92);
  group(0,47,()=>{
   for(let i=0;i<61;i++){
    let v=rr()-.5;
    c.beginPath();c.moveTo(v*9,0);
    c.quadraticCurveTo(v*22+trail*11,27,v*31+trail*22,45+rr()*10-abs(v)*10);
    stroke(['#63201c','#952110','#dd562e','#ad2b12','#ef764a','#b03313'][i%6],1.06)
   }
   box(-6,4,12,5,2,metal(-6,12))
  },(trail-swing)*.54)
 },-.155+swing,.92);
 group(500,pivot,()=>{
  const r=405,h=157,rr=i=>i%2===0?r:r-3-5*shut;
  for(let i=0;i<=N;i+=2)group(0,0,()=>{
   const w=max(3,6*sqrt(u));
   wood(45,224,16,222,-w,-183,w*2,201);
   rect(-w*.71,-160,w*1.42,164,vert(-160,0,'#290f00d7','#7e25020a','#3e1f0c6e'));
   line(-w*.82,-162,-w*.82,-5,'#ffedc592',.61);
   line(w*.86,-160,w*.86,-6,'#3117079d',.82);
   if(i%4===0)line(-w*.72,-146,w*.72,-146,'#ebc074',2)
  },arc(i));
  for(let i=0;i<N;i++){
   let mid=-half+(i+.5)*step,actual=(arc(i)+arc(i+1))/2,j=(arc(i+1)-arc(i))/2,A=rr(i),B=rr(i+1);
   group(0,0,()=>{
    const left=-sin(j)*A,right=sin(j)*B;
    poly([left-.43,-cos(j)*A,right+.43,-cos(j)*B,h*sin(j)+.4,-h*cos(j),-h*sin(j)-.4,-h*cos(j)],'#482b28');
    scope(()=>{
     c.clip();
     // Cut the artwork into narrow texture strips once. A fold maps to its own strip.
     const id=key+'-'+i;
     let strip=cache.get(id);
     if(!strip){
      strip=buffer(32,271,dpr);
      const layer=strip.getContext('2d');layer.scale(strip.width/32,strip.height/271);
      layer.translate(16,413);layer.rotate(-mid);layer.drawImage(sheet,-425,-425,850,425);
      cache.set(id,strip)
     }
     c.scale(sin(j)/sin(step/2),cos(j)/cos(step/2));c.drawImage(strip,-16,-413,32,271)
    });
    const shine=sin(actual*1.24+hoverX*.6);
    const sheen=sin(actual*5+hoverX*2.9+twist*6);
    const grade=i%2?['#260e0a8f','#34150915']:['#fff6e03f','#fffce209'];
    scope(()=>{c.clip();rect(-21,-412,42,269,horiz(left,right,...grade));
    rect(-21,-412,42,269,'rgba(25,10,4,'+(.49*shut)+')');
    if(sheen>.74)rect(-21,-412,42,269,'rgba(255,225,145,'+(sheen-.74)*.55+')');
    if(shine>.2)rect(-20,-410,40,265,'rgba(40,12,4,'+shine*.085+')')});
    line(left,-A*cos(j),-h*sin(j),-h*cos(j),i%2?'#5329186b':'#fff0b68a',.91);
    const metalLight=pow(.5+.5*sheen,4);
    line(left,-A*cos(j),right,-B*cos(j),color('99551f','fffcb5',metalLight),2.25);
    if(metalLight>.64&&!thumb)fade((metalLight-.64)*2.32,()=>{
     glow(0,-A+5,10,'#fffac290',.49);
     line(left,-A+4,right,-B+4,'#fffbe4',.99);
     if(i%3===1)star(0,-A+4,3.61,'#fff7cb')
    });
    line(left,-(A-6)*cos(j),right,-(B-6)*cos(j),'#ffe093',1.3);
    line(-h*sin(j),-h*cos(j),h*sin(j),-h*cos(j),'#f5cb6f',2.6)
   },actual)
  }
  // At the turnover the bundle is edge-on. The illustrated faces change behind the guards.
  for(let a of (night?[1,-1]:[-1,1]))group(0,0,()=>{
   const w=24-8*flipping;
   wood(5,1,24,446,-w/2,-411,w,445);
   line(-w*.423,-405,-w*.423,-17,vert(-410,-10,'#fff6a684','#f4ba6676','#ffedb188'),.95);
   line(w*.41,-406,w*.41,-18,'#400d09bd',1.1);
   fade(flipping,()=>rect(-w*.5,-407,w,433,horiz(-w/2,w/2,'#3f140f','#832b17','#e6b75d','#592814')));
   for(let y=-389;y<=-70;y+=102){
    dot(0,y,3.2,null,'#f4c26bd1',.87);
    star(0,y,2.39,'#ffdf82')
   }
  },a*half*u);
  wood(70,389,39,40,-19.5,-20,39,40);
  dot(0,0,12.2,null,grad(-8,-12,5,10,'#fff7be','#914617','#ffde89'),1.15);
  dot(0,0,6.5,rad(-3,-3,11,'#ffffdd','#edc36c','#854013','#ffd982'));
  line(-3.55,-.47,3.55,.47,'#773a18',1.38)
 },twist,1+.009*hover-.008*press)
}


// Rasterize the broad pools of studio light once, independently from the moving object.
const field=tile.querySelector('.field'),backlight=field.getContext('2d',{alpha:false});
let room=null,wall=[],lastLevel=-1;
function surroundings(s,v,p){
 const amber=kind==='valley'?pow(max(0,sin(PI*clamp(p))),4):0;
 if(room!==kind){
  room=kind;lastLevel=-1;
  const live=c;
  wall=[0,1,2].slice(0,kind==='valley'?3:2).map(n=>{
   const el=buffer(640,424);
   c=el.getContext('2d',{alpha:false});
   if(n===1){
    rect(0,0,640,424,rad(281,150,408,'#'+s.glow,'#'+s.night));
    rect(0,0,640,424,grad(0,0,512,424,'#a4b2ff08','#0604071a'))
   }else if(n===2){
    rect(0,0,640,424,rad(290,156,428,'#ffefcf','#f8c88e','#c47a68'))
   }else{
    rect(0,0,640,424,'#'+s.day);
    rect(0,0,640,424,rad(137,67,511,'#fffef6b8','#fff9e100'));
    rect(0,0,640,424,grad(0,0,640,424,'#77543304','#fff8eb00','#532d0417'));
    const cast=s.cast;
    glow(314,kind==='lamp'?258:196,kind==='lamp'?251:286,cast,.75)
   }
   c.globalAlpha=n===1?.014:.025;
   rect(0,0,640,424,c.createPattern(paper,'repeat'));c.globalAlpha=1;
   return el
  });
  c=live
 }
 const level=round(v*500)+round(amber*500)*1000;
 if(level===lastLevel)return;
 lastLevel=level;
 if(v<1){
  backlight.drawImage(wall[0],0,0);
  if(amber>.001){backlight.globalAlpha=amber;backlight.drawImage(wall[2],0,0)}
 }
 if(v>0){backlight.globalAlpha=v;backlight.drawImage(wall[1],0,0)}
 backlight.globalAlpha=1
}
// Secondary coordinates are integrated at at most 1/240 s per step.
const deck=kind==='turntable',cabin=kind==='windowSeat',tv=kind==='television',
      zip=kind==='zipper',bread=kind==='toast',pair=kind==='pendants',physical=!!s.physical;
const B={};
const impact=(key,level,pan,pitch,pulse)=>{if(visible&&!B.mute)effects.contact(kind,key,level,pan,pitch,pulse)};
function joints(p){
 Object.assign(B,{theta:B.theta||0,rpm:p,arm:p,raised:0,contact:!!p,parked:!p,wait:0,
   lamp:p,lit:p,depth:p*.46,keyV:0,sent:!!p,auto:0,line:p,age:2,ring:0,ringV:0,
   tab:0,tabV:0,lag:0,lagV:0,step:round(p*38),stop:p,last:0,seat:p,heat:p,
   pieces:[0,1].map(()=>({y:0,v:0,rot:0,w:0})),crumbs:[],kick:0,kickV:0,
   l:p,r:p,lv:0,rv:0,left:0,right:0,Lw:0,Rw:0,locked:!!p,done:true,hit:!!p,
   slideT:0,elapsed:0,mute:false,lock:!!p,slip:0,load:0,active:false,stroke:p,peak:0,edge:p,grasp:0});
}
joints(goal);
function gripBody(d){
 d.finger=d.x<500?'l':'r';d.other=d.finger==='l'?'r':'l';
 d.side=d.finger==='l'?1:-1;d.held=B[d.finger];d.anchor=d.held;d.push=B.depth;
 d.tripped=false;B.heldTime=0;
 if(zip){
  // Project the closed and bowed portions of the tape into slider travel.
  d.sx=d.start*606+max(0,d.start-.685)*87;
  d.handle=abs(d.x-d.sx-172.5)<76?clamp(d.y-299,0,112):0;
  d.thumb=d.handle>18;d.prevX=0;
  B.grasp=0
 }
 B.active=true;B.mute=false;B.done=false;
 if(tv){B.auto=0;B.keyV=0}
 if(pair){B[d.finger+'v']=0}
}
function touchKey(on){
 if(B.sent===on)return;
 B.sent=on;B.age=0;B.ringV+=on?16:-12;
 impact(on?'inKey':'outKey',1,.26,on?1:1.08,12)
}
function latchToast(v){
 if(B.lock===v)return;
 B.lock=v;B.kickV+=v?53:-58;
 if(v)impact('catcher',1,.16,.94,12);
 else impact('spring',.96,.18,1.23)
}
function touchMagnet(v){
 if(B.locked===v)return;
 B.locked=v;B.hit=true;
 if(v){
  B.l=B.r=1;B.lv=B.rv=0;
  B.kickV=33;impact('join',.93,0,1.03,12);impact('seat',.54,0,1.23)
 }else{
  B.lv=-2.2;B.rv=-2.2;B.Lw=-.61;B.Rw=.61;
  impact('break',.86,0,1.11,8)
 }
}
function aimBody(on){
 if(zip&&visible)effects.zipTap(pos,on);
 if(motion.matches){state(on);joints(+on);pos=+on;velocity=0;
   impact((deck?['seat','vinyl']:cabin?['rail','glass']:tv?['outKey','inKey']:zip?['stop','tooth']:bread?['pop','catcher']:['break','join'])[+on],.83,0,1,9);return}
 B.done=false;B.active=true;B.mute=false;
 if(tv){B.auto=1;B.age=0}
 if(bread&&B.lock&&!on)latchToast(false);
 if(pair&&B.locked&&!on)touchMagnet(false);
 state(on)
}
function dragBody(d,dx,dy,age){
 let q=d.start,delta=0;
 if(deck){
  const a=Math.atan2(d.x-699,d.y-149),a2=Math.atan2(d.x+dx-699,d.y+dy-149);
  delta=d.y>295&&d.x>544?Math.atan2(sin(a-a2),cos(a-a2))/.347:-dx/106;
  q+=delta;
 }else if(cabin)q-=dy*(.76+.24*ramp(abs(dy),1,17))/339;
 else if(tv){
  const amount=max(0,dy,-dx*.65,dx*.65);
  B.depth=clamp(d.push+amount/58);B.keyV=0;
  if(!d.tripped&&B.depth>.77){d.tripped=true;state(!d.was);touchKey(!!goal)}
  q=goal
 }else if(zip){
  const slack=d.thumb?d.handle*.49:0;
  const pull=slack*Math.tanh(dx/(slack*1.14+1));
  const track=d.sx+dx-pull;
  q=track<415.11?track/606:.685+(track-415.11)/693;
  const skew=clamp(dy/115,-1,1);
  B.grasp=-Math.atan2(pull,max(25,d.handle+dy*.46));
  B.load=skew*10;B.slip=clamp((dx-d.prevX)/age/990,-1,1);d.prevX=dx;
 }else if(bread){
  q+=dy/151;
  if((!goal&&q>.89)||(goal&&q<.81)){
   d.tripped=true;state(!goal);latchToast(!!goal)
  }
 }else if(pair){
  const u=d.side*dx/102,k=d.finger,other=d.other;
  if(B.locked){
    const force=max(0,d.anchor-d.held-u);
    B.load=-clamp(force,0,.32)*d.side;
    if(force>.32){
      touchMagnet(false);state(false);d.held+=1.245-d.anchor;d.broken=true;d.cut=u;d.tripped=true;B.load=0;
    }
  }
  if(!B.locked){
    B[k]=clamp(d.held+u,-.35,1);B[k+'v']=0;
    if(d.broken){d.cut=min(u,d.cut);if(u>d.cut+.06)d.broken=false}
    if(!d.broken&&B[k]>.93&&B[other]>.92){touchMagnet(true);state(true);d.anchor=d.held+u;d.tripped=true}
  }
  q=B[k];
 }
 let next=clamp(q);
 const v=clamp((next-d.prev)/age,-6,6);
 velocity=mix(velocity,v,age>.09||v*velocity<0?.92:.63);
 pos=d.prev=next;B.done=false;
 if(motion.matches)reducedPose()
}
function reducedPose(){
 if(!down?.moved){joints(goal);return}
 if(pair){if(!B.locked)B[down.other]=pos;B.lamp=+B.locked}
 else if(tv){B.lamp=B.line=+goal}
 else {B.arm=pos;B.rpm=pos;B.heat=goal;B.tab=B.grasp}
}
function releaseBody(d,cancel,fresh){
 B.load=0;B.slip=0;
 const carry=fresh&&!cancel?velocity:0;
 velocity=carry;
 let dest=cancel?d.was:pos+(abs(carry)>.42?carry*s.throwTime:0)>.5;
 if(bread)dest=d.tripped?goal:cancel?d.was:d.was?pos>.84:pos+max(0,carry)*.035>.88;
 if(tv){dest=d.tripped?goal:d.was;B.auto=+(!!dest!==B.sent);velocity=0}
 if(pair){
   dest=B.locked||(!d.broken&&!cancel&&B[d.finger]+carry*.056>.82);
   if(!B.locked)B[d.finger+'v']=clamp(carry,-4.2,4.2);
   if(cancel&&!d.tripped)dest=d.was
 }
 if(zip){B.tabV+=clamp(-carry*(d.thumb?.52:1.8),-6.4,6.4);B.grasp=0}
 if(cancel){effects.silence(kind);B.mute=true}
 if(bread&&!dest&&B.lock)latchToast(false);
 if(!tv&&!pair&&+dest===goal&&abs(pos-goal)<.002)velocity=0;
 state(dest);B.done=false
}
function scalarSpring(h,k,target=goal,damp=s.damping){
 velocity+=((target-pos)*k*k-2*damp*k*velocity)*h;pos+=velocity*h;
 if(pos<0||pos>1){pos=clamp(pos);velocity*=-.065}
 if(abs(pos-target)<.00025&&abs(velocity)<.003){pos=target;velocity=0}
}
function animateBody(h){
 let p=clamp(pos),moving=false;
 const hand=down?.moved;
 B.elapsed+=h;B.age+=h;
 if(!down&&!tv&&!pair){
   if(deck&&goal===0&&pos>.99&&B.raised<.77)velocity=0;
   else if(bread)scalarSpring(h,goal?16:19,goal,goal?.79:.50);
   else scalarSpring(h,s.stiffness);
   p=clamp(pos);
 }
 B.last=p;
 if(deck){
   const motor=p>.06||(!hand&&!!goal);
   B.rpm=snap(B.rpm,+motor,motor?9:6.8,h,.0003);
   B.theta=(B.theta+h*B.rpm*TAU*33.3333/60)%TAU;
   const seated=p>.997&&(!down||!hand)&&goal&&B.rpm>.941;
   const free=!down&&!goal&&p<.003;
   const lift=!(seated||free);
   if(lift){B.raised=snap(B.raised,1,45,h,.0006);B.wait=0}
   else{B.wait+=h;if(B.wait>.024)B.raised=snap(B.raised,0,seated?13:22,h,.001)}
   if(B.raised>.15||lift){B.contact=false;B.parked=false}
   const readyArm=B.raised>.54||(!lift&&B.raised===0);
   if(readyArm)B.arm=snap(B.arm,p,hand?135:68,h,.0001);
   if(seated&&B.raised<.038&&!B.contact){B.contact=true;impact('vinyl',1,.16,1)}
   if(free&&B.raised<.045&&!B.parked){B.parked=true;impact('seat',.96,.23,1.28,9)}
   moving=B.rpm!==+motor||B.raised!==+lift||abs(B.arm-p)>.0001||(!lift&&B.wait<.05);
 }else if(cabin||zip){
   const out=abs(p-B.edge);
   if(out>.018)B.seat=-1;
   if((p<.004||p>.996)&&B.seat!==round(p)){
    B.seat=B.edge=round(p);
    B.ringV=clamp(velocity*12+((p>.5)?8:-8),-36,36);
    impact(zip?'stop':p>.5?'glass':'rail',.92,zip?(p-.5)*.86:0,p>.5?1.05:.86,10)
   }
   if(zip){
     const tooth=floor(p*38+.5);
     if(tooth!==B.step){
       const intensity=clamp(abs(velocity)/2);
       if(B.elapsed>B.slideT){
        impact('tooth',.61+intensity*.42,(p-.5)*.9,velocity>0?1.15:.86);
        if(intensity>.19)impact('twill',.34+intensity*.46,(p-.5)*.86,1.04);
        B.slideT=B.elapsed+.021;
       }
       B.step=tooth
     }
     B.slip=snap(B.slip,0,8.6,h);
     const held=hand&&down.thumb;
     const load=held?B.grasp:clamp((hand?B.slip*1.45:0)+velocity*.36,-1.08,1.08);
     B.tabV+=((load-B.tab)*(held?2840:180)-(held?88:10.5)*B.tabV)*h;B.tab=clamp(B.tab+B.tabV*h,-1.42,1.42);
     B.lagV+=((clamp(velocity,-3,3)*-2.9-B.lag)*283-17*B.lagV)*h;B.lag+=B.lagV*h;
     moving=abs(B.lag)+abs(B.lagV)+abs(B.tab)+abs(B.tabV)>.002
   }else if(p>.005&&p<.995&&abs(velocity)>.048&&B.elapsed>B.slideT&&(!hand||performance.now()-down.sample<64)){
     impact('slide',min(.72,abs(velocity)*.48),0,.73+.25*min(2.4,abs(velocity)));B.slideT=B.elapsed+.05;
   }
   B.ringV+=(-810*B.ring-21*B.ringV)*h;B.ring+=B.ringV*h;moving=moving||abs(B.ring)+abs(B.ringV)>.004
 }else if(tv){
   if(!hand){
    const pushing=down&&selected===item;
    if(pushing)B.heldTime+=h;
    const target=B.auto?1:pushing?.685+.315*ramp(B.heldTime,.044,.091):goal*.46;
    B.keyV+=((target-B.depth)*1740-62*B.keyV)*h;B.depth=clamp(B.depth+B.keyV*h);
    if(pushing&&!down.tripped&&B.depth>.805){down.tripped=true;down.push=1;state(!down.was);touchKey(!!goal)}
    if(B.auto&&B.depth>.805){B.auto=0;touchKey(!!goal);B.keyV=2.2}
    moving=!!B.auto||abs(B.keyV)+abs(B.depth-target)>.001;
   }
   if(B.sent&&B.age>.062&&B.lit===0){B.lit=1;impact('tube',.83,-.1,1)}
   if(!B.sent)B.lit=0;
   B.line=snap(B.line,+B.lit,B.lit?11:15,h,.0001);
   B.lamp=snap(B.lamp,+B.lit,B.lit?6.5:10,h,.0006);
   B.ringV+=(-510*B.ring-20*B.ringV)*h;B.ring+=B.ringV*h;
   pos=+goal;velocity=0;
   moving=moving||B.line!==+B.lit||B.lamp!==+B.lit||abs(B.ringV)+abs(B.ring)>.001||B.lit!==+B.sent
 }else if(bread){
   if(p>.88&&goal&&!B.lock)latchToast(true);
   if(p>.09){B.hit=true;B.stroke=max(B.stroke,p)}
   if(p<.005&&!goal&&B.hit){
    B.hit=false;
    const strength=clamp(max(-velocity,B.peak)/3.5,.14,1)*sqrt(B.stroke);
    B.kickV=-104*strength;impact('pop',1.13*strength,.15,.90,strength>.48?12:0);
    B.peak=B.stroke=0;
    for(let i=0;i<2;i++){let k=B.pieces[i];k.v=-(i?344:416)*strength;k.w=(i?-1:1)*.75*strength}
    const R=rnd(161+floor(100*B.elapsed));
    for(let i=0;i<floor(9*strength);i++)B.crumbs.push({x:396+R()*187,y:119+R()*63,vx:R()*144-72,vy:-(R()*285+38)*strength,size:.67+R()*1.6,t:0})
   }
   if(p>.004)B.peak=max(B.peak,-velocity);else B.peak=0;
   B.heat=snap(B.heat,B.lock&&p>.806?1:0,B.lock?5:8,h,.0003);
   for(let i=0;i<2;i++){
     let k=B.pieces[i];
     if(k.y||k.v){
       k.v+=3370*h;k.y+=k.v*h;
       if(k.y>=0){k.y=0;if(k.v>66)impact('crumb',min(.99,k.v/355),i?.13:-.11,i?.94:1.2);
        k.v=k.v>50?-k.v*(i?.16:.22):0;k.w*=-.35}
       moving=true
     }
     k.w+=(-92*k.rot-8*k.w)*h;k.rot+=k.w*h;
     moving=moving||abs(k.rot)+abs(k.w)>.001
   }
   for(let z of B.crumbs){z.vy+=1250*h;z.t+=h;z.y+=z.vy*h;z.x+=z.vx*h;if(z.y>216){z.y=216;z.vy*=-.3}}
   B.crumbs=B.crumbs.filter(z=>z.t<.78);
   moving=moving||B.heat!==+(B.lock&&p>.806)||B.crumbs.length
 }else if(pair){
   if(!B.locked){
    for(let k of ['l','r']){
     if(hand&&k===down.finger)continue;
     const v=k+'v',twin=B[k==='l'?'r':'l'];
     const near=hand?(down.broken?0:ramp(twin,.28,.97)):goal;
     const target=near>=.964?1.07:near*(.49+.39*near);
     let force=(target-B[k])*(near>.55?174:59);
     B[v]+=(force-(near>.55?12:6.4)*B[v])*h;
     B[k]=clamp(B[k]+B[v]*h,-.4,1);
     if(B[k]>=1&&B[v]>0)B[v]=0;
     if(!hand&&!goal&&abs(B[k])+abs(B[v])<.00065)B[k]=B[v]=0;
     moving=moving||abs(B[k]-target)+abs(B[v])>.0005;
    }
    if(B.l+B.r>1.975&&!(hand&&down.broken)&&(hand||goal)){
      touchMagnet(true);state(true);
      if(hand){down.tripped=true;down.anchor=down.held+down.side*dragX/102}
    }
   }
   for(const [x,v,k] of [['left','Lw','l'],['right','Rw','r']]){
    const target=B.locked?0:(k==='l'?1:-1)*clamp(B[k+'v']*.024+(hand&&down.finger===k?velocity*.021:0),-.11,.11)*(1-B[k]);
    B[v]+=((target-B[x])*147-9*B[v])*h;B[x]+=B[v]*h;
    moving=moving||abs(B[x])+abs(B[v])>.0004
   }
   pos=(B.l+B.r)/2;
   B.lamp=snap(B.lamp,+B.locked,B.locked?19:9.5,h,.0004);
   moving=moving||B.lamp!==+B.locked;
   if(!down)velocity=0
 }
 B.kickV+=(-565*B.kick-19*B.kickV)*h;B.kick+=B.kickV*h;
 B.done=!(moving||abs(B.kickV)+abs(B.kick)>.001||(!pair&&!tv&&(pos!==goal||abs(velocity)>.001)));
}
function shadeLevel(){
 if(deck)return 1-clamp(B.rpm*.68+B.arm*.32);
 if(cabin)return 1-clamp(raw*.48+ramp(raw,.586,.693)*.52);
 if(tv)return B.lamp;
 if(bread)return clamp(raw*.4+B.heat*.6);
 if(pair)return B.lamp;
 return ramp(raw,.03,.79)
}

// Light is fixed to the studio. Parts are lit independently of their travel.
function foot(x,y,w,h,r,alpha=1){
 stamp('foot',x-76,y-56,w+165,h+144,()=>{
  for(const [dx,dy,b,s,col] of [[8,20,32,4,'#230e0580'],[4,8,12,5,'#190600a6'],[2,3,5,6,'#16040093']]){
   shadow(dx,dy,b,col);box(x+s,y+s,w-2*s,h-2*s,r,'#1b1010');unshadow()
  }
 },0,0,alpha)
}
function gleam(x,y,w,h,r,q=.11){
 fade(q*hover,()=>{box(x,y,w,h,r);c.clip();
  const u=x+w*(.5+hoverX*.45);
  rect(x,y,w,h,grad(u-w*.5,y,u+w*.46,y+h*.3,'#fff0','#fff8','#fff0'))})
}
function turntable(p,t){
 const a=B.arm*.3485,u=B.raised,X=468,Y=298;
 foot(226,61,548,478,39);
 part('deck',220,48,560,504);
 stamp('brushed',247,80,502,436,()=>{
  box(247,80,502,436,23);c.clip();
  const r=rnd(88);
  for(let i=0;i<1250;i++){let y=80+r()*436,x=247+r()*502;line(x,y,x-256*r(),y,'#fff6e824',.25+r()*.32)}
  write('T M O    /    3 3',263,472,'8px Mono,monospace','#372a20','left');
  write('STEREO',263,483,'700 6px Sans,sans-serif','#55483e','left');
  write('AUTO',704,485,'7px Mono,monospace','#352c22');
 });
 gleam(247,80,502,436,24,.27);
 // The silver strip shows a small mechanical run indicator.
 const run=ramp(B.rpm,0,.84);
 box(681+run*32,462,14,8,3,vert(461,471,'#391710','#ff6739','#ac2708'));
 fade(run,()=>glow(704,466,34,'#ff712473',.33));
 stamp('vinyl',262,92,412,412,()=>{
  dot(X,Y,197,rad(X-42,Y-95,332,'#222024','#09090c','#121013'),'#050509',2);
  const rand=rnd(32);
  for(let i=0;i<225;i++){
   let radius=68+i*.567;
   dot(X,Y,radius,null,i%2?'#100d0eae':'#ffefd51f',rand()*.49+.1)
  }
  for(let r of [70,98,123,151,179,192,194]){
   dot(X,Y,r,null,'#0000009c',2.05);dot(X,Y,r+1.5,null,'#eee5cc54',.48)
  }
  scope(()=>{dot(X,Y,196);c.clip();grain(270,101,402,402,.14,.68)})
 });
 // Directional highlights across the circular grooves.
 group(X,Y,()=>{
  stamp('rake',-202,-202,404,404,()=>{
   for(let j=0;j<4;j++){
    group(0,0,()=>{
     for(let i=-65;i<65;i++){
      const q=i/65,alpha=Math.exp(-q*q*4)*[.36,.09,.24,.055][j];
      fade(alpha,()=>{c.beginPath();c.moveTo(0,0);c.arc(0,0,196,q*.66,(q+.018)*.66);fill(rad(0,0,202,'#a89886','#f8e3c1','#ffffff','#e9dacc','#fff1d3'))})
     }
    },j*PI*.5)
   }
   let r=rnd(35);
   for(let i=0;i<206;i++){
    const radius=68+i*.61;
    for(let angle of [0,PI]){
     c.beginPath();c.arc(0,0,radius,angle-r()*.31,angle+r()*.32);stroke(i%2?'#301e1255':'#fff6e552',r()*.55)
    }
   }
   for(let radius of [98,123,151,179,192])dot(0,0,radius,null,'#06040380',1.1)
  })
 },.781+hoverX*.146+hoverY*.065);
 group(X,Y,()=>{
  stamp('label',-71,-71,142,142,()=>{
   dot(0,0,67.3,'#ce381c','#180703',1.4);dot(0,0,66.7,rad(-20,-48,135,'#f45727','#d93b15','#922207'),'#ffc297',.42);
   dot(0,0,63,null,'#ffe8b79e',.72);
   for(let r of [23,24,26.5])dot(0,0,r,null,'#45190855',.6);
   dot(0,-52,2.7,'#ffeacd');
   write('Turn Me On',0,-36,'700 11px Sign,serif','#ffeccd');
   write('S I D E   A',0,39,'7px Mono,monospace','#ffe9c7');
   write('33 1/3',41,0,'7px Mono,monospace','#fff2de');
   for(let j=-2;j<=2;j++)line(-49,j*2,-37+cos(j)*5,j*2,'#ffe2c9aa',.96);
   for(let j=0;j<4;j++){c.beginPath();c.arc(0,0,49+j*2,.98+j*.08,2.16-j*.08);stroke('#ffe2c999',.73)}
   scope(()=>{dot(0,0,65);c.clip();grain(-68,-68,136,136,.28)})
  })
 },B.theta);
 glow(X+3,Y+4,10,'#2a0900eb');
 dot(X,Y,5.8,rad(X-2,Y-3,10,'#fff','#eaded2','#554939','#171411','#dec7b7'),'#0007',.8);
 group(699,149,()=>{
  stamp('armShade',-78,-100,177,440,()=>{
    shadow(6,7,5,'#0a06099e');part('tone',-42,-79,94,390);unshadow();
    c.globalCompositeOperation='source-in';rect(-78,-100,177,440,'#090306');c.globalCompositeOperation='source-over'
  },u*2.5,u*5.8,.52);
  group(0,0,()=>{
   part('tone',-42,-79,94,390);
   fade(.23+.24*u,()=>{line(4,93,10,149,'#fcf3d959',1.1);box(-8,247,23,16,4,vert(247,263,'#ffe5c29b','#ffffff00'))});
  },0,1+u*.012,1-u*.012);
 },a);
 dot(699,149,16,grad(683,143,714,150,'#5c574e','#faf5eb','#a1958a','#e4dcd1','#817566'),'#fff6d791',.55);
 for(let i=0;i<8;i++)dot(699,149,i*1.6+2,null,'#21120229',.36);
 dot(699,149,3.4,'#312e2b','#ffffffad',.8);line(696,149,702,149,'#151314',1.25)
}
function windowSeat(p,t){
 const light=1-shadeLevel(),y=500-p*339+B.ring*.54+press*1.1,sunY=282;
 const sun=ramp(sunY-y,-12,10),hx=hoverX*5,hy=hoverY*3;
 foot(298,43,404,514,166,.9);
 fade(light,()=>glow(500,417,372,'#ffb35363',.47));
 // The sky is behind two sheets of acrylic. Only the near cloud bank drifts.
 scope(()=>{
  box(343,88,314,424,120);c.clip();
  if(y<509){
   const env=parts.landscape,w=env.width,h=Math.floor(env.height*.497);
   const dx=8*sin(t*.063)+hx;
   c.drawImage(env,0,0,w,h,57+dx,86+hy,886,443);
   scope(()=>{
    const drift=12*sin(t*.137);
    const g=vert(295,520,'#ffffff00','#f7a58017','#151a3a33');
    rect(330,295,355,245,g);
    fade(.26,()=>{for(let i=0;i<5;i++)glow(360+i*76+drift,360+55*sin(i*4.59+t*.065),84,'#fff1f586',.19)});
   });
   // Wing skin and rivets. The nose and flap tracks stay in cabin space.
   group(hx*.25,hy*.35,()=>{
    path('M537 387 L608 335 Q624 315 634 289 L636 290 L628 347 L586 395Z',grad(610,351,626,313,'#4c526a','#b7abd1','#b62d20','#fd5d25'),'#ffe4b7',.76);
    path('M579 366 L608 334 L627 327 L612 347Z','#e9e2f27d');
    path('M305 431 L604 337 L629 344 L351 530Z',grad(427,387,469,474,'#fff3cb','#eed3bc','#c79191','#8b839e','#594e76'),'#84708b',.9);
    scope(()=>{
      c.clip(path('M305 431 L604 337 L629 344 L351 530Z'));
      rect(304,330,330,202,grad(409,385,481,473,'#ffb79520','#fff0af9e','#b6bbde70','#776b8357'));
      for(let i=0;i<5;i++){
       const a=i/5;
       const y0=439+a*94,X=606+a*21;
       line(312,y0,X,338+6*a,'#48405a82',.62);
       line(312,y0-1,X,337.5+6*a,'#fff9e782',.57);
      }
      for(let i=0;i<8;i++){
       const q=1-Math.pow(1-i/8,1.78);
       const x=mix(331,606,q),Y=mix(426,339,q);
       line(x,Y,x+20,Y+104*(1-q),'#42344780',.67);
       line(x+1,Y,x+21,Y+104*(1-q),'#f7edd377',.73);
       for(let j=0;j<10;j++)dot(x+3+1.75*j,Y+j*9*(1-q),.36,'#4439478e')
      }
      glow(487,385,55,'#fff4b5ea',.35);grain(310,335,315,197,.08)
    });
    line(326,424,603,337,'#fff5ce',1.32);
    path('M478 447 L495 434 L504 433 L490 447 L468 464Z',vert(432,461,'#474460','#b3a4a9','#43425a'));
   });
   glow(500+dx,sunY+hy,67,'#ffdf7366');glow(500+dx,sunY+hy,33,'#fff9c786');
   fade(sun,()=>{glow(497+dx,sunY+1,146,'#ffd7807b',.034);glow(531,369,13,'#ffc89454');glow(538,388,8,'#f2dbd16b')});
   track(349,94,302,412,115,24,3,10,'#110e29a8');
   rect(348,88,306,421,grad(330+hx,140,593,407,'#ffffff50','#ffffff00',[.45,'#ffffff00'],[.453,'#ffffff14'],'#ffffff00'));
   rect(340,y-1,324,27,vert(y,y+26,'#261a368f','#100b2000'))
  }
  lit('shadeJet',330,y-453,340,460,1-light);
  // The retracted panel is always cropped by the inner reveal.
  fade(1-light,()=>glow(501,y-2,104,'#4d94ff21',.31));
  line(348,y,652,y,'#ffe9bb9f',.91);
 });
 lit('casing',290,35,420,530,1-light);
 fade(sun,()=>{glow(501,501,154,'#ffb74b67',.22);glow(503,499,106,'#fff1997a',.089);glow(375,414,48,'#ffba6941',1.62)});
 fade(1-ramp(p,0,.08),()=>{
  const trace='M379 468 Q413 505 464 505 L536 505 Q587 505 621 468';
  scope(()=>{shadow(0,-2,15,'#ff6030');path(trace,null,'#ff9029b8',2.2);path(trace,null,'#ffe88f',.95)});
  glow(500,502,156,'#ff963c52',.115);
 });
 gleam(432,y-29,136,19,9,.38)
}
function television(p,t){
 const x=453,y=286,w=413,h=291,d=B.depth,l=B.line;
 ground(500,501,320,1.23);ground(316,499,71);ground(687,499,71);
 part('tele',191,72,618,446);
 // The Bakelite key has two separate stops. The rim never moves.
 const dy=387+d*5.1;
 box(697,362,64,58,12,'#301408');
 box(699,dy-26,60,32+(1-d)*7,9,vert(390,423,'#d2af8a','#784728'));
 group(729,dy,()=>{part('key',-35,-32,70,64)},0,1-.083*d,1-.082*d);
 gleam(701,dy-22,55,37,7,.26);
 fade(l,()=>glow(x,300,352,'#d9b7ff27',.75));
 scope(()=>{
   box(x-w/2,y-h/2,w,h,47);c.clip();
   rect(x-210,y-155,424,311,rad(416,224,285,'#343134','#13151b','#080b11'));
   const band=ramp(l,0,.39),height=h*ramp(l,.22,.926),width=w*band;
   if(l>.0001){
    const transient=1-ramp(l,.5,.95);
    const shift=B.ring*19;
    scope(()=>{
     box(x-width/2,y-height*.5+shift,width+.15,height+.15,min(height/3,width/3,46));c.clip();
     // The phosphor grating, curved bars, vignetting and scan lines are cached as one layer.
     stamp('tube',241,134,425,309,()=>{
      const palette=['#fff5d5','#ffe447','#55f4e3','#7ee663','#e13d9d','#f54136','#3768ef'];
      for(let i=0;i<7;i++){
       let start=(i-3.5)*60,stop=start+61.5;
       c.beginPath();c.moveTo(x+start*.94,136);c.quadraticCurveTo(x+start*1.10,y,x+start*.94,440);
       c.lineTo(x+stop*.94,440);c.quadraticCurveTo(x+stop*1.10,y,x+stop*.94,136);c.closePath();
       fill(palette[i]);stroke('#ffffff3d',1.24)
      }
      for(let j=136;j<444;j+=2.25){
       c.beginPath();c.moveTo(238,j);c.quadraticCurveTo(450,j+(j-y)*.098,670,j);stroke('#1e0a3865',.87);
      }
      for(let j=243;j<664;j+=2.1)line(j,138,j,440,'#2414303f',.49);
      rect(240,136,429,309,rad(437,270,252,'#fffdd918','#00003c09','#12061ab3'));
      grain(241,134,425,310,.22);
     },0,shift);
     fade(transient,()=>rect(240,130,430,320,'#fcfff791'));
     fade(transient,()=>glow(x,y+shift,227,'#fcffd7c3',.09));
    });
    if(l<.8){
     fade(ramp(l,0,.065)*(1-ramp(l,.32,.8)),()=>{
      glow(x,y+shift,width*.6+23,'#affeff99',.075);
      line(x-width*.48,y+shift,x+width*.48,y+shift,'#faffef',2.6);
      glow(x,y+shift,34,'#b0ffea');dot(x,y+shift,3,'#fff')
     });
    }
   }
   const hx=hoverX*11,hy=hoverY*7;
   rect(241,133,424,310,grad(261,148,582,440,'#bce3ff13','#fff0','#15132643'));
   group(hx,hy,()=>{
     path('M249 285Q243 167 282 154Q322 137 444 146L405 179Q307 180 286 202Z',grad(270,136,365,245,'#fffef276','#fffef20a'));
     path('M278 218Q291 182 383 183L368 192Q305 195 278 218','#fff9ec27');
     path('M579 422 Q654 410 654 332L649 393Q639 428 590 428Z','#ecf4ff2d')
   });
   track(x-w*.5,y-h*.5,w,h,46,18,2,6,'#05030acf');
   box(x-w*.5+2,y-h*.5+2,w-4,h-4,46,null,'#f1e7da36',1)
 });
 for(let i=0;i<13;i++)for(let j=0;j<5;j++){
  const x=702+13.8*j,y=150+13.3*i;
  c.beginPath();c.arc(x,y,4.14,.4,2.5);stroke('#ffb89e85',.8)
 }
 gleam(691,137,78,192,13,.08)
}
function zipper(p,t){
 const amount=clamp(p),bend=B.lag*ramp(amount,.04,.38),lift=B.load;
 const fillWidth=655,segments=128,arc=fillWidth*amount;
 const opening=min(103,arc*.229)+bend*.5,mid=293;
 // Sample two hems along their material length. Compute projected distances
 // from the arclength constraint. A tooth stays attached to its own stitch.
 const chain=[];
 let xa=0,lastH=0;
 for(let i=0;i<=segments;i++){
  const u=i*fillWidth/segments, a=clamp(u/max(.01,arc));
  const h=u>arc?0:opening*pow(max(0,sin(PI*a)),.973)*(1+.074*sin(TAU*a));
  const dy=h-lastH;
  if(i)xa+=sqrt(max(.01,(fillWidth/segments)**2-dy*dy));
  lastH=h;
  chain.push({x:xa,y:h})
 }
 const offset=500-xa*.5;
 function at(f,side=0){
   const n=clamp(f)*segments,i=floor(n),a=chain[i],b=chain[min(segments,i+1)];
   return [offset+mix(a.x,b.x,n-i),mid+side*mix(a.y,b.y,n-i)+lift*Math.exp(-((f-amount)**2)*84)]
 }
 const [sx,sy]=at(amount),shrink=(655-xa)*.43;
 const width=760-2*shrink;
 group(500,0,()=>{c.translate(-500,0);foot(126,119,748,362,121,.88-shrink*.006)},0,width/760,1);
 c.drawImage(parts.fabric,500-width*.5,110,width,380);
 const run=(side,rev)=>{for(let i=0;i<=segments;i++){const [x,y]=at(rev?1-i/segments:i/segments,side);c.lineTo(x,y)}};
 // The inner textile rolls over and becomes a dark velvet lining.
 for(let side of [-1,1]){
   c.beginPath();c.moveTo(...at(0,side));run(side,false);
   stroke('#070c17b5',53);stroke('#46516a',41);stroke('#181e30',38);stroke('#111727',30);
   scope(()=>{c.setLineDash([7.1,5.5]);c.lineDashOffset=side>0?4:0;
    c.beginPath();for(let i=0;i<=segments;i++){let [x,y]=at(i/segments,side);c.lineTo(x,y+side*25)}
    stroke('#050a12e3',3.45);stroke(side>0?'#9e7b50':'#d6b17a',1.52);
   })
 }
 if(p>.00012)scope(()=>{
  c.beginPath();c.moveTo(...at(0,1));run(1,false);run(-1,true);c.closePath();c.clip();
  const env=parts.landscape;const k=env.width,h=env.height;
  rect(130,141,742,306,'#061211');
  c.drawImage(env,0,h*.518,k,h*.48,142+hoverX*7,122+hoverY*4,717,340);
  rect(136,151,739,311,grad(217,262,693,326,'#00120686','#0920105c','#0824145e','#02120d96'));
  // Insects fly at independent depths. The lining hides them as the seam closes.
  const r=rnd(467);
  for(let i=0;i<43;i++){
    const u=r(),ph=r()*TAU,d=.32+r()*.73,age=t*(.55+r()*.67)+ph;
    const x=224+u*536+sin(age*.83)*13+hoverX*d*9,y=222+r()*143+cos(age)*10+sin(age*1.8)*2;
    const e=.18+.82*pow(.5+.5*cos(age*2.2),2);
    fade(e,()=>{
      glow(x,y,26*d,'#ffaf129c');glow(x,y,7*d,'#ffd822ee');
      dot(x,y,d*1.93,'#fff5a3');dot(x-.28,y-.35,d*.89,'#fff');
      if(i%4===0)glow(x,369-y%17,12*d,'#ffcf3b89',.22)
    })
  }
  c.beginPath();c.moveTo(...at(0,1));run(1,false);run(-1,true);c.closePath();
  for(let [w,col] of [[74,'#03100b33'],[45,'#00000059'],[28,'#020506bc'],[16,'#090709']])stroke(col,w)
 });
 const brassTooth=(side)=>{
   const id=side<0?'upper':'lower';
   stamp(id,-7,-14,14,29,()=>{
    const p='M-4 -9 Q-4.5 -11 -2 -11 L2 -11 Q4.6 -11 4 -8 L3 0 L2 2 L3 5 Q3 7 0 7 L-2 7 Q-4 6 -3 3 L-3 0Z';
    path(p,horiz(-4,4,'#78461c','#eebc6d','#fff0b7','#cc8736','#8b5525','#452308'),'#401d04',1.17);
    line(-2.7,-8,2.4,-8,'#ffe9a7',1.42);
    line(-1.8,-5,-1.8,2,'#fff2ccad',1.2);line(-2,4,1,4,'#a06124',1.13);
   })
 };
 for(let dir of [-1,1]){
  for(let j=0;j<=38;j++){
   const u=(j+(dir>0?.5:0))/38.5;
   const [x,y]=at(u,dir),a=at(u-.009,dir),b=at(u+.009,dir),angle=Math.atan2(b[1]-a[1],b[0]-a[0]);
   group(x,y+dir*3.8,()=>brassTooth(dir),angle,1.105,-dir)
  }
 }
 const [end]=at(1),[start]=at(0);
 for(let x of [start,end])box(x-6,mid-14,12,28,3,metal(x-6,12),'#533511',1.23);
 fade(clamp(amount*3),()=>{
   const u=(.4+.28*sin(.7*t))*amount,[x,y]=at(u,1);
   glow(x,y-11,56,'#ffae2545',.59);
   const [x2,y2]=at(amount*.53,-1);glow(x2,y2+8,43,'#ffe41138',.66)
 });
 group(sx,sy+B.ring*.46,()=>{
   stamp('sliderShadow',-66,-47,146,111,()=>{
     shadow(4,8,10,'#020306ea');box(-33,-25,66,50,10,'#0c0806');unshadow()
   });
   part('slide',-41,-33,82,66);
   // Red woven pull attached under the pin, with a freely swinging lower loop.
   group(0,3,()=>{
    stamp('strapShade',-30,0,72,136,()=>{
     shadow(4,7,7,'#0903089e');box(-16,8,32,104,6,'#240600')
    });
    stamp('strap',-26,-4,52,131,()=>{
     const tab='M-13 0 L13 0 Q16 6 16 27 L21 101 Q22 118 13 119 L-13 119 Q-21 119 -21 106 L-16 28 Q-15 6 -13 0Z';
     path(tab,horiz(-20,20,'#73170b','#cf3115','#ff5b23','#d12d0d','#a51c07','#540e04'),'#431407',1.37);
     scope(()=>{
      c.clip(new Path2D(tab));const rr=rnd(5);
      for(let y=0;y<120;y+=1.31)line(-23,y,23,y-.63,y%2<1?'#fff0bb4c':'#430a0263',.76);
      for(let x=-20;x<20;x+=1.57)line(x*.74,1,x,119,rr()<.51?'#48080289':'#ffa85e7d',.81);
      rect(-24,0,48,121,vert(0,120,'#3b0800b5','#ff862c31','#fff2','#90000017','#1000003a'));grain(-26,0,54,125,.24)
     });
     for(let i=0;i<3;i++)line(-14,23+i*2,14,23+i*2,'#5e13076e',1);
     line(-15,111,15,111,'#5e110a80',2);line(-14,113,14,113,'#ff8e555e',1.6)
    })
   },B.tab,1,1-.12*press);
   box(-19,-7,38,13,6,vert(-7,7,'#603404','#fbe3a1','#ffd879','#9b6029','#4c260a'),'#63370b',.52);
   line(-12,-4,12,-4,'#fff3b4',1)
 },clamp(lift/107,-.09,.09),1-press*.032)
}
function toast(p,t){
 const heat=B.heat,dy=B.kick;
 ground(500,538,295,1.13);glow(502,533,214,'#130c0773',.085);
 fade(heat,()=>glow(499,188,283,'#ff932f69',.75));
 group(500,300,()=>{
  c.translate(-500,-300);
  part('mint',270,123,460,448);
  // The grilles sit behind the slices. Both loaves collide with the same basket.
  for(let i=0;i<2;i++){
    const y=163+i*41;
    box(349,y-11,302,23,5,'#130f0e');
    fade(heat,()=>{
     box(349,y-11,302,23,5,vert(y-11,y+12,'#7b2204','#ff5a06','#ae2202'));
     for(let j=0;j<28;j++){
      const x=356+j*10.6;
      line(x,y-10,x+4,y+10,'#722307',.99);
      line(x+3,y-10,x+7,y+10,'#ffce4380',1.3)
     }
     glow(502,y,181,'#ff9a25cd',.17);
     line(355,y+11,645,y+11,'#ffdd9a',1.67)
    });
    const k=B.pieces[i],slide=p*136,base=y+10.6,top=base-(i?117:126)+slide+k.y;
    scope(()=>{
     rect(298,1,414,base-1,'#0000');c.beginPath();c.rect(298,0,414,base);c.clip();
     group(500+(i?-5:4),top+80,()=>{
       // Reversed crumb patterns and slightly different resting angles.
       stamp('loafShadow',-177,-109,369,222,()=>{
        shadow(0,-2,10,'#35100094');part('brioche',-144,-80,288,180)
       },0,0,i?.9:.25);
       part('brioche',-144,-80,288,180);
     },k.rot+(i?.022:-.027),i?-.994:1,1);
     fade(1-ramp(p,.72,.91),()=>{
      rect(363,base-24,274,24,vert(base-24,base,'#19090100','#1c090369','#0d0404c9'))
     })
    });
    line(355,base+1,645,base+1,heat>.53?'#ffd4a1':'#ffefdd9e',1.27);
  }
  fade(heat,()=>{
   glow(499,191,233,'#ff832c5c',.28);
   glow(508,216,210,'#ffb64845',.088);
   line(380,225,624,225,'#ffc98c87',1.3);
   glow(484,147,165,'#ffb05047',.15)
  });
  for(const z of B.crumbs)fade(ramp(z.t,.78,.37),()=>group(z.x,z.y,()=>poly([-1,0,-.3,-1,1,.38,0,1],'#c16b28','#f9bf65',.25),z.t*z.vx,z.size));
  gleam(299,239,399,242,48,.19);
  const y=310+p*151;
  group(628,y,()=>{
   box(-7,-6,14,26,4,metal(-7,14));
   stamp('knob-shadow',-67,-34,144,104,()=>{
     shadow(6,11,9,'#1b1b11ba');box(-36,-13,72,32,13,'#463727');unshadow()
   });
   part('knob',-45.5,-30.5,91,61);
   fade(heat,()=>glow(0,-11,37,'#ff9c354d',.28));
  },clamp(-velocity*.008,-.05,.05),1-.018*press);
 },0,1,1+dy*.0018);
}
function pendants(p,t){
 const r=157,cy=313,b=B.lamp,center=500,rod=60;
 const extra=max(0,(tile.clientHeight||600)*500/(stage.offsetWidth||1000)-300);
 const cable=extra+182,slip=B.load*24;
 const half=(q,sign)=>{
   const anchor=center+sign*162,attach=anchor-sign*q*102+slip;
   const rise=cable-sqrt(max(0,cable**2-(attach-anchor)**2));
   const x=attach-sign*rod+sign*2.4,y=cy+12-rise+B.kick*.64;
   return {x,y,sign,attach,anchor,angle:sign<0?B.left:B.right}
 };
 const bulbs=[half(B.l,-1),half(B.r,1)];
 fade(b,()=>{glow(500,304,370,'#ff912789');glow(498,316,236,'#ffb741ce')});
 for(let {x,y,sign,angle,attach,anchor} of bulbs){
  const sx=x+sign*69;
  glow(sx+8,528,170,'#210e064a',.13);glow(sx,527,108,'#36170e38',.064);
  fade(b,()=>glow(sx,529,158,'#ffbe5e8e',.101));
  const ex=x+sign*60*cos(angle)+142*sin(angle),ey=y+sign*60*sin(angle)-142*cos(angle);
  // Cable exits the canvas at a fixed ceiling eye, with a changing line of tension.
  const px=anchor+(ex-anchor)*extra/(ey+extra+1);
  const rope=Math.atan2(px-ex,ey+1),prefix=sign<0?'--l':'--r';
  stage.style.setProperty(prefix+'x',(px*.1).toFixed(4)+'%');
  stage.style.setProperty(prefix+'a',rope.toFixed(5)+'rad');
  group(px,-1,()=>{
    const length=Math.hypot(ex-px,ey+1);
    group(0,0,()=>{
     stamp('braid',-9,-3,18,214,()=>{
      rect(-5,-2,10,217,horiz(-5,5,'#490d05','#f54b1e','#b5220c','#661003','#300603'));
      for(let j=-12;j<220;j+=5){
       line(-4,j,4.4,j+7,'#4b0d05b0',1.51);line(-4,j-1,1,j+3.4,'#ff906372',1.05);
       line(0,j+4,4,j+2.1,'#17020199',.9)
      }
     });
    },0,1,length/210)
  },rope);
  group(x,y,()=>{
    const ax=sign*60;
    group(ax,-142,()=>{
      box(-11,-31,22,22,3,metal(-11,22),'#623c22',.7);
      box(-17,-23,34,34,4,metal(-17,34),'#784516',.95);
      for(let i=0;i<17;i++)line(-14+i*1.7,-21,-14+i*1.7,-5,'#42140063',.72);
      box(-19,-5,38,15,3,metal(-19,38),'#65402b',.7)
    },sign*.31);
    scope(()=>{
     const lo=sign===1?0:-r;
     c.beginPath();c.moveTo(0,-r);c.arc(0,0,r,-PI/2,PI/2,sign<0);c.closePath();c.clip();
     const id=sign<0?'l':'r';
     const light=(lit)=>{
      stamp('opal'+id+lit,lo-1,-r-2,r+2,r*2+4,()=>{
       rect(lo,-r,r,r*2,lit?
        rad(0,-19,189,'#fffde9','#fff2be','#ffd68c','#ffb65b','#ed8840'):
        rad(-39,-80,268,'#fffef7','#f4e9de','#e6d7c8','#c1a295','#866960'));
       rect(lo,-r,r,r*2,grad(lo,-r,lo+r*.2,r,lit?'#fffee181':'#fff9f6a3','#fff7ed00',lit?'#ca5b0719':'#71432a17'));
       dot(0,0,r,rad(0,0,r,[0,'#fff0'],[.86,'#fff0'],[.96,lit?'#ffa92f38':'#71462524'],[1,'#ffebc36d']));
       grain(lo,-r,r,r*2,.195,.72);
       rect(lo,-r,r,r*2,grad(0,0,16*sign,0,lit?'#a9642947':'#481d043b','#6a280000'));
       dot(0,0,r-1,null,'#fff8df9f',1.6);
      })
     };
     if(b<.999)light(false);fade(b,()=>light(true));
     glow(-83+hoverX*15,-91+hoverY*8,56,'#fffdf753',.55);
     glow(109+hoverX*9,-74+hoverY*11,35,'#fff9f73f',1.23);
     fade((1-b)*ramp(p,.3,.98),()=>glow(sign*2,25,108,'#ffa74666',1.42));
    });
    box(-2.48,-r,4.96,r*2,2,vert(-r,r,'#67371b','#ffe381','#b57525','#fff7b4','#8e5115','#eabe63','#62300e'));
    line(-1,-r+3,-1,r-3,'#fffaddaf',.97);
    fade(b,()=>glow(-sign*6,3,12,'#ffe592a3',13.4))
  },angle)
 }
}

function advance(h){
 const w=s.stiffness,damp=s.damping;
 let force=goal-pos;
 // Magnetic ends, a cam with eight shallow detents and the fan's over-centre joint.
 if(kind==='valley')force*=1+.35*pow(cos(pos*PI),6);
 if(kind==='lens')force-=.014*sin(pos*8*TAU);
 if(kind==='fan')force*=.91+.52*pow(sin(pos*PI),4);
 velocity+=(force*w*w-2*w*damp*velocity)*h;
 pos+=velocity*h;
 if(pos<-.012||pos>1.012){pos=clamp(pos,-.012,1.012);velocity*=-.13}
 if(abs(pos-goal)<.00018&&abs(velocity)<.002){pos=goal;velocity=0}
}
function frame(time){
 if(disposed||!ready||!stage.offsetWidth)return;
 const dt=last?clamp((time-last)*.001,.001,.048):1/60;last=time;
 const reduce=motion.matches;

 if(reduce){
  if(!down?.moved)pos=goal;
  velocity=cord=cordV=press=hover=hoverX=hoverY=toss=0;
  resetBodies(pos);if(physical)reducedPose()
 }else{
  clock+=dt*speed;
  hoverX=snap(hoverX,fx,15,dt);hoverY=snap(hoverY,fy,15,dt);hover=snap(hover,hot,15,dt);
  press=snap(press,+!!down,down?39:20,dt);
  if(down?.moved&&performance.now()-down.sample>55)velocity=snap(velocity,0,31,dt,.001);
  const direct=down&&(kind==='jelly'||kind==='lamp');
  const dtBody=(direct||physical&&down?.moved)?dt:dt*speed;
  let n=Math.ceil(dtBody*(physical?240:150)),h=dtBody/n;
  while(n--){
   if(physical){animateBody(h);continue}
   if(!down||kind==='lamp')advance(direct?h*speed:h);
   raw=clamp(pos,kind==='valley'?-.008:0,kind==='valley'?1.008:1);
   bodyTick(h)
  }
 }
 raw=kind==='valley'?clamp(pos,-.008,1.008):clamp(pos);
 if(selected===item&&visible&&(deck||zip||kind==='lens'))effects.follow(kind,raw,dt,deck&&(reduce?!!goal:B.contact),!!down,B.mute);
 if(kind==='jelly'&&tideInput)effects.flow(flowEnergy,waterDir,clamp((waterSource-500)/320,-.55,.55));
 if(!reduce&&kind!=='lamp'&&!pair){
  const tilt=s.tilt;
  art.style.transform='rotateX('+(-hoverY*tilt).toFixed(3)+'deg) rotateY('+(hoverX*tilt).toFixed(3)+'deg) scale('+(1-press*.006).toFixed(4)+')'
 }else art.style.transform='';
 let v=clamp(raw);
 if(kind==='valley')v=ramp(raw,.32,.91);
 if(kind==='lamp')v=1-heat;
 if(kind==='flap')v=leaves.reduce((s,l)=>s+l.q,0)/5;
 if(kind==='jelly')v=clamp(water);
 if(kind==='lens')v=1-Math.pow(1-iris,1.42);
 if(kind==='fan')v=ramp(v,.22,.78);
  if(physical)v=shadeLevel();
 if(abs(v-prevt)>.0003||dirty||pos===goal&&prevt!==v){
  if((v>.47)!==(prevt>.47)||dirty){root.toggleAttribute('data-dark',v>.47);if(selected===item)setInk(v>.47)}
  prevt=v
 }
 surroundings(s,v,raw);
 paint();dirty=false;
 if(reduce)return;
 const moving=abs(cord)+abs(cordV)+abs(velocity)+abs(hoverX-fx)+abs(hoverY-fy)+abs(hot-hover)+abs(+!!down-press)>.0001||!down&&(pos!==goal||bodiesMoving())||down&&(kind==='lamp'||kind==='jelly'||kind==='fan'&&bodiesMoving()||kind==='lens'&&(abs(iris-cam)>.0001||abs(8*raw-round(8*raw))<.027&&abs(iris-raw)>.0001));
 if(physical){
    const changing=abs(hoverX-fx)+abs(hoverY-fy)+abs(hot-hover)+abs((+!!down)-press)>.001;
    if(!B.done||changing||down?.moved&&abs(velocity)>.002)wake();
    else if(selected===item){
     if(deck&&B.rpm>.001)wake();
     if(zip&&pos>0)wake(32);
     if(cabin&&pos>0)wake(45)
    }
    return
  }
  if(moving||kind==='jelly'&&selected===item)wake();
 else if(kind==='valley'||kind==='jelly'||kind==='lamp'&&heat>0)wake(kind==='jelly'?25:kind==='lamp'?41:36)
}

const arcTravel=TAU*8/30;
function toggle(){
 if(down||!ready)return;
 releaseT=clock;
 if(physical){aimBody(!goal);return}
 if(kind==='lamp'){tapLamp();return}
 if(kind==='jelly'){
   if(motion.matches)effects.wall(.22,0,false);
   else{beginWater(500+hoverX*115);ripple(waterSource,goal?145:-145);launch=.38}
 }
 if(kind==='fan')threadV+=goal?-.33:.33;
 state(!goal)
}
function point(e,r=stage.getBoundingClientRect()){return {x:(e.clientX-r.left)*1000/r.width,y:(e.clientY-r.top)*600/r.height}}
sw.addEventListener('pointerdown',startGrip);
function startGrip(e){
 if(down||early||e.button!==0)return;
 if(!ready){
       early={id:e.pointerId,x:e.clientX,y:e.clientY};
       try{sw.setPointerCapture(e.pointerId)}catch{} return
    }
 if(!visible)show(true);
 early=null;const rect=stage.getBoundingClientRect(),q=point(e,rect);
 dragX=dragY=velocity=cordV=0;
 if(kind==='lamp'){
   if(autoPull)autoPull=null
   returning=false
 }
 if(kind==='jelly'){effects.silence('tide');tideInput=false;flowEnergy=0;foam.length=0;ripple(q.x,61)}
 if(kind==='lens')cam=iris;
 down={id:e.pointerId,x:q.x,y:q.y,start:clamp(pos),was:goal,moved:false,prev:clamp(pos),ts:e.timeStamp,
  angle:Math.atan2(q.y-300,q.x-500),ring:Math.hypot(q.x-500,q.y-300)>79,arc:clamp(pos)*arcTravel,
  weight:chainX-swing*420,stretch:max(0,cord),engaged:false,lastPull:0,peak:0,cards:leaves.map(l=>l.q),lateral:0,
  clientX:e.clientX,clientY:e.clientY,sign:0};
 if(physical)gripBody(down);
 try{sw.setPointerCapture(e.pointerId)}catch{}
 dirty=true;wake()
}
function moveHand(e){
 if(down&&e.pointerId!==down.id)return;
 const q=point(e);
 if(!motion.matches){
  fx=clamp((q.x-500)/375,-1,1);fy=clamp((q.y-300)/175,-1,1);hot=1;
  if(kind==='jelly'&&!down)ripple(q.x,clamp((e.movementX+e.movementY)*.43||0,-16,16))
 }
 if(down){
  const d=down,dx=q.x-d.x,dy=q.y-d.y,age=max(.004,(e.timeStamp-d.ts)/1000);
  const slop=e.pointerType==='touch'?6:3;
  if(!d.moved&&Math.hypot(e.clientX-d.clientX,e.clientY-d.clientY)<slop){wake();return}
  d.moved=true;d.sample=performance.now();
  if(kind==='jelly')waterHand(q,dx,dy,age);
  d.lateral=mix(d.lateral,clamp((dx-dragX)/age,-990,990),.58);
  dragX=dx;dragY=dy;
   if(physical){dragBody(d,dx,dy,age);d.ts=e.timeStamp;dirty=true;wake();return}

  let u=(kind==='flap'||kind==='jelly'?dy:dx)/s.distance,next=d.start+u;
  if(kind==='valley')next-=.006*sin(next*TAU)*ramp(next,0,.095)*ramp(next,1,.905);
  if(kind==='lamp'){
   handLamp(d,dx,dy,age);
   next=d.engaged?1-d.was:d.was
  }
  if(kind==='flap'||kind==='fan'){
   // Pick up a moving mechanism in place. Either sweep works from a stop.
   if(!d.sign&&abs(u)>.003)d.sign=d.start>.07&&d.start<.93?1:(d.was?-1:1)*Math.sign(u);
   next=d.start+u*d.sign;
   if(kind==='fan')next-=.013*sin(next*TAU*2)*sin(clamp(next)*PI)
  }
  if(kind==='lens'){
   if(d.ring){
    const r=Math.hypot(q.x-500,q.y-300),theta=Math.atan2(q.y-300,q.x-500);
    if(r>62&&d.angle!==null)d.arc=clamp(d.arc+Math.atan2(sin(theta-d.angle),cos(theta-d.angle)),0,arcTravel);
    d.angle=r>62?theta:null;next=d.arc/arcTravel
   }
   next-=.0105*sin(next*8*TAU)
  }
  next=clamp(next);
  if(kind!=='lamp'){
   const v=clamp((next-d.prev)/age,-5.2,5.2);
   velocity=mix(velocity,v,age>.09||v*velocity<0?.92:.68);
   pos=d.prev=next
  }else if(motion.matches)pos=next;
  d.ts=e.timeStamp
 }
 dirty=true;wake()
}
sw.addEventListener('pointermove',moveHand);
function up(e,cancel=false){
 if(!down||down.id!==e.pointerId)return;
 const d=down;down=null;
 if(sw.hasPointerCapture(d.id))sw.releasePointerCapture(d.id);
 hot=!cancel&&e.pointerType==='mouse'&&sw.matches(':hover')?1:0;if(!hot)fx=fy=0;
 if(physical){
   if(cancel||d.moved||d.tripped){releaseBody(d,cancel,e.timeStamp-d.ts<86);return}
   if(selected)toggle();else openTile(item);
   return
 }
 if(cancel){
  velocity=0;cordV=0;
   if(kind==='lamp'){autoPull=null;returning=false;effects.silence('lamp')}
   if(kind==='jelly'){tideInput=false;flowEnergy=0;effects.silence('tide')}
   state(kind==='lamp'&&d.engaged?!d.was:d.was);return
 }
 if(!d.moved){if(selected)toggle();else openTile(item);return}
 const fresh=e.timeStamp-d.ts<86;
 if(!fresh)velocity=0;
 let finish=pos+(abs(velocity)>.45?velocity*s.throwTime:0)>.5;
 if(kind==='lamp'){
  finish=d.engaged?!d.was:d.was;
  omega+=clamp(-dragX*.00073,-.15,.15);chainV=clamp(chainV*.27+(fresh?d.lateral*.23:0),-345,345);
  velocity=0;cordV=-min(94,cord*2.6);bobV+=min(64,cord*1.4);returning=d.peak>11
 }
 if(kind==='jelly'&&motion.matches&&+finish!==d.was)effects.wall(.22,0,false);
 if(kind==='fan')threadV+=clamp(dragX*.0011,-.48,.48);
 releaseT=clock;state(finish)
}
function cancelGrip(){if(down)up({pointerId:down.id},true)}
sw.onpointerup=e=>{
 if(early?.id===e.pointerId){
       const press=early;early=null;
       if(Math.hypot(e.clientX-press.x,e.clientY-press.y)<7){
         if(!selected)openTile(item);else if(ready)toggle();else clickPending=!clickPending
       }
       return
    }
 up(e)
};
sw.onpointercancel=e=>{early=null;up(e,true)};sw.onlostpointercapture=e=>{if(early?.id===e.pointerId)early=null;up(e,true)};
sw.onpointerleave=()=>{if(!down){fx=fy=hot=0;wake()}};
sw.onpointerenter=e=>{if(!motion.matches&&e.pointerType==='mouse'){hot=1;wake()}};
sw.onclick=e=>{if(e.detail===0){if(ready)toggle();else clickPending=!clickPending}};

 const draw=s.draw||({valley,lamp,flap,jelly,lens,fan,turntable,television,windowSeat,zipper,toast,pendants})[kind];
 function paint(){
  c.setTransform(art.width/1000,0,0,art.height/600,0,0);defaults();c.clearRect(0,0,1000,600);
  c.save();draw(clamp(raw),clock);c.restore()
 }
 function state(v){
  goal=+v;item.value=goal;
  item.describe();rememberPose(item);dirty=true;wake()
 }
 function size(){
  if(!ready||disposed)return;
  const w=stage.offsetWidth;if(!w)return;
  const cap=(navigator.deviceMemory||8)<=4?1.58:2.18;
  const target=min(cap,max(.35,w*max(1.15,window.devicePixelRatio||1)/1000));
  const aim=round(1000*target);
  if(art.width!==aim){
   dpr=target;art.width=aim;art.height=round(600*dpr);
   c=art.getContext('2d');cache.clear();dirty=true;prevt=-1
  }
  if(visible||!item.painted||dirty){frame(performance.now());item.painted=true;if(item.ready&&document.documentElement.hasAttribute("data-starting"))startup.painted(item)}
 }
 function show(yes){
  if(visible===yes)return;
  visible=yes;last=0;
  if(yes){active.add(item);dirty=true;wake()}
  else{
   active.delete(item);cancelGrip();if(kind==='lens')effects.silence(kind);hot=fx=fy=0;if(physical){effects.silence(kind);pos=goal;velocity=0;joints(goal)}
   if(kind==='jelly'){effects.silence('tide');tideInput=false;flowEnergy=0;foam.length=0}
   if(kind==='lamp'){effects.silence('lamp');autoPull=null;returning=false}
   queue.delete(frame)
  }
 }
 function blur(){
   if(physical){effects.silence(kind);B.mute=true}
   if(kind==='lamp'){autoPull=null;returning=false}
   if(kind==='jelly'){tideInput=false;flowEnergy=0;foam.length=0}
   early=null;cancelGrip();hot=fx=fy=last=0;dirty=true;wake()
 }
 function dispose(){
  show(false);disposed=true;queue.delete(frame);cache.clear();
  for(const k of s.assets)release(k);
  sw.removeEventListener('pointerdown',startGrip);
  sw.removeEventListener('pointermove',moveHand);
  sw.onpointerup=sw.onpointercancel=sw.onlostpointercapture=sw.onpointerleave=sw.onpointerenter=sw.onclick=null;
  art.width=art.height=field.width=field.height=1;
  art.style.transform='';item.painted=item.ready=false;wall=[];item.fallback()
 }
 raw=pos;resetBodies(pos);
 const waits=s.assets.map(k=>{const a=acquire(k);parts[k]=a.im;return a.ready});
 Promise.all([...waits,fonts]).then(()=>{
  if(disposed)return;
  delete tile.dataset.error;sw.removeAttribute("title");field.width=640;field.height=424;ready=true;size();
  item.ready=true;item.preview?.remove();item.preview=null;
  if(item.painted)startup.painted(item);
  if(clickPending){clickPending=false;toggle()}
 }).catch(e=>{
  if(disposed)return;
  // Decoding may be retried locally. A broken active renderer cannot recover in place.
  if(ready&&item===selected)throw e;
  queue.delete(frame);ready=false;console.error(s.name,e);
  startup.painted(item);
  item.tile.dataset.error='true';sw.title='Click to reload '+s.name;sw.onclick=()=>{item.release();item.update()}
 });
 return {size,show,dispose,blur,cancelGrip,dragging:()=>!!down||!!early,pressButton:()=>ready?toggle():(clickPending=!clickPending),wake}
}


// The renderer, gesture solvers, lighting, scheduler and image cache precede this file.
const lookup=new Map(), poses=new Map();
const coarse=matchMedia('(pointer:coarse)');
const safe=document.documentElement;
const live=$('#announce');
const poseKey='tmo-review-v1:'+location.pathname;
try{
  for(const [key,value] of JSON.parse(sessionStorage.getItem(poseKey)||'[]')){
    if(value===0||value===1)poses.set(key,value);
  }
}catch{}
function rememberPose(item){
  poses.set(item.s.slug,item.value);
  try{sessionStorage.setItem(poseKey,JSON.stringify([...poses]))}catch{}
}
function setInk(dark){
  solo.toggleAttribute('data-dark',dark);
  if(selected)$('meta[name="theme-color"]').content='#'+(dark?selected.s.night:selected.s.day);
}
const pathFor=it=>it?'#/toggle/'+it.s.slug:'#/all';
const clampTo=(v,a,b)=>Math.max(a,Math.min(b,v));
const held=()=>[...active].some(it=>it.engine?.dragging());
let phone=false,W=0,H=0,columns=4,row=0,edge=0,reserve=0,cy=0,scrollY0=0,headroom=0;
let lastHero=null,anchor=null,swipe=null,frameHandle=0,transition=null;
const taps=new Map();

function register(entry,index){
  const s={...models[entry.model],...entry};
  if(!s.bounds||!s.assets.every(k=>Object.hasOwn(files,k))||!s.face||!s.span||
     !/^[a-z0-9-]+$/.test(s.slug)||lookup.has(s.slug))throw Error('Invalid toggle '+s.slug);
  const slot=document.createElement('div');
  slot.className='slot';slot.setAttribute('role','listitem');
  gallery.append(slot);
  const it={s,index,slot,value:poses.get(s.slug)??s.start??0,engine:null,ready:false,painted:false,
    mount(){
      if(this.tile)return;
      const tile=$('#item').content.firstElementChild.cloneNode(true);
      const stage=tile.querySelector('.stage'),art=tile.querySelector('.art');
      const sw=tile.querySelector('.switch'),link=tile.querySelector('.open');
      tile.dataset.slug=s.slug;
      const preview=new Image();preview.className='poster';preview.alt='';preview.setAttribute('aria-hidden','true');
      preview.src=posters[s.model][this.value];art.before(preview);this.preview=preview;
      const [x,y,w,h,r]=s.bounds;
      Object.assign(sw.style,{left:(x-w/2)/10+'%',top:(y-h/2)/6+'%',width:w/10+'%',height:h/6+'%',
        borderRadius:r/w*100+'% / '+r/h*100+'%'});
      sw.style.setProperty('--cursor',s.cursor);
      sw.setAttribute('aria-label',s.name+', '+s.label);
      link.href=pathFor(this);link.setAttribute('aria-label','Open '+s.name);
      link.draggable=false;
      link.onclick=e=>{e.preventDefault();if(e.detail===0)openTile(it)};
      if(s.model==='lamp')stage.classList.add('cord');
      if(s.physical)tile.classList.add('newSwitch');
      if(s.model==='pendants')stage.classList.add('pair');
      if(s.grip){
        const [a,b,g,j]=s.grip;
        this.grip=document.createElement('span');this.grip.className='grip';
        this.grip.setAttribute('aria-hidden','true');
        Object.assign(this.grip.style,{left:((a-x)/w+.5)*100+'%',top:((b-y)/h+.5)*100+'%',
          width:g/w*100+'%',height:j/h*100+'%',borderRadius:s.model==='lens'?'50%':'20%'});
        sw.append(this.grip);
      }
      Object.assign(this,{tile,stage,sw,link,art});
      controllers.set(tile,this);
      this.fallback();this.describe();slot.append(tile);residents.add(this);
    },
    describe(){
      const on=!!this.value;
      this.sw.setAttribute('aria-checked',String(s.invert?!on:on));
      const verb=on&&s.reverse?s.reverse:s.gesture;
      this.sw.setAttribute('aria-description',this===selected?'Tap or '+verb:
        'Tap to open. To change in place, '+verb+' or press Space.');
      if(s.model==='windowSeat')this.grip.style.top=((479-339*this.value-s.bounds[1])/s.bounds[3]+.5)*100+'%';
      if(s.model==='jelly')this.grip.style.top=((315-169*this.value-s.bounds[1])/s.bounds[3]+.5)*100+'%';
    },
    fallback(){
      const dark=s.bright?!this.value:!!this.value;
      this.tile.style.setProperty('--paint','#'+(dark?s.night:s.day));
      this.tile.toggleAttribute('data-dark',dark);
    },
    layout(){
      const big=this===selected;
      const [,y,w,h]=s.bounds;
      let span,center;
      if(big){
        if(clean){
          span=Math.min((W-24)*1000/w,H*.93*1000/(h+27),phone?Infinity:W*1.12);
        }else if(phone){
          span=Math.min((W-Math.max(20,W*.066))*s.phone*1000/w,
            Math.max(60,headroom?1.84*headroom:2*Math.min(cy-reserve,H-cy-reserve))*1000/(h+(s.model==='lamp'?42:24)));
          if(W>H&&s.model==='lamp')span=Math.min(span,H*1.18);
        }else{
          // The locked board was captured on a 1440 x 900 stage.
          span=Math.min(s.span*W/1440,(W-2*edge)*1000/w,
            Math.max(60,H-2*reserve)*1000/(h+(s.model==='lamp'?42:24)));
        }
        center=cy-(phone?y-300:0)*span/1000;
      }else{
        span=Math.min(W/columns*s.cell*1000/w,row*.81*1000/(h+24));
        center=row*.5-(y-300)*span/1000;
      }
      this.stage.style.width=span+'px';this.stage.style.top=center+'px';
      this.span=span;
      this.engine?.size();
    },
    update(visible=true){
      this.mount();
      const parent=this===selected?soloStage:slot;
      if(this.tile.parentElement!==parent)parent.append(this.tile);
      this.describe();this.layout();
      if(!this.engine)this.engine=boot(this);
      this.engine.show(visible);
    },
    release(){
      if(!this.tile)return;
      this.engine?.dispose();this.engine=null;
      controllers.delete(this.tile);this.tile.remove();residents.delete(this);
      this.tile=this.stage=this.art=this.link=this.sw=this.grip=null;
      this.ready=this.painted=false;
    }
  };
  lookup.set(s.slug,it);
  return it;
}
const items=catalog.map(register);
const warmPosters=()=>{for(const it of items){
  const img=new Image();img.src=posters[it.s.model][it.value];it.posterCache=img;
  img.decode?.().catch(()=>{})
}};
if(window.requestIdleCallback)window.requestIdleCallback(warmPosters,{timeout:700});
else setTimeout(warmPosters,140);
const adjacent=(it,d)=>items[(it.index+d+items.length)%items.length];
function metrics(){
  W=safe.clientWidth;H=safe.clientHeight;
  // Phones, and touch tablets held upright, share the compact layout.
  phone=(coarse.matches||navigator.maxTouchPoints>0)&&(Math.min(W,H)<=600||W<H&&W<=1100);
  const land=W>H,css=getComputedStyle(safe);
  const inset=n=>parseFloat(css.getPropertyValue('--s'+n))||0;
  const [t,b,l,r]=['t','b','l','r'].map(inset);
  cy=(H+t-b)*.5;
  const pad=land?Math.max(26,Math.max(l,r)+10):clampTo(W*.055,16,27);
  const top=Math.max(t+24,land?Math.min(35,H*.106):clampTo(H*.061,36,52));
  const bottom=Math.max(b+23,land?Math.min(34,H*.105):clampTo(H*.063,38,56));
  const title=land?clampTo(H*.073,20,28):clampTo(W*.074,24,32);
  solo.classList.toggle('phone',phone);
  // Upright compact layout: the title sits under the header, the object centres in the space below it.
  headroom=0;
  if(phone&&!land){const big=clampTo(W*.11,38,72),tb=top+30+big*1.15,fb=H-bottom-30;solo.style.setProperty('--big',big+'px');cy=(tb+fb)/2;headroom=(fb-tb)/2}
  for(const [k,v] of Object.entries({pad,top,bottom,title,brand:Math.min(clampTo(W*.34,124,150),Math.max(70,W-2*pad-148))})){
    if(phone)solo.style.setProperty('--'+k,v+'px');else solo.style.removeProperty('--'+k);
  }
  reserve=phone?Math.max(top+28,bottom+29):Math.max(54,H*.07+31,t+50,b+50);
  edge=Math.max(18,W*.033,l,r)+clampTo(W*.0425,44,94)+12;
  columns=phone&&!land?(W>=700?2:1):4;
  const rows=Math.ceil(items.length/columns);
  // Upright compact grid: full-width bands sized to the object, not to the screen height.
  row=phone&&!land?W/columns*(columns===1?.74:.92):Math.max(H/Math.min(rows,columns===2?3:2),Math.min(H/2,W/columns*.89));
  gallery.style.setProperty('--cols',columns);
  gallery.style.setProperty('--row',row+'px');
}
function gridWindow(relayout=false){
  if(selected)return;
  const y=collection.scrollTop;
  const start=Math.floor(y/row)*columns, stop=Math.ceil((y+H)/row)*columns;
  const first=Math.max(0,start-columns), end=Math.min(items.length,stop+columns);
  // Acquire the incoming window before dropping shared image references.
  for(let n=first;n<end;n++){
    const it=items[n],visible=n>=start&&n<stop||!!it.engine?.dragging();
    if(relayout||!it.engine)it.update(visible);
    else it.engine.show(visible);
  }
  for(const it of [...residents]){
    if(it.index>=first&&it.index<end||it.engine?.dragging())continue;
    if(!it.tile.contains(document.activeElement))it.release();
    else it.engine.show(false);
  }
}
collection.onscroll=()=>{
  if(selected)return;
  scrollY0=collection.scrollTop;
  if(!frameHandle)frameHandle=requestAnimationFrame(()=>{frameHandle=0;gridWindow()});
};
function ensureRow(it){
  if(!it)return;
  const y=Math.floor(it.index/columns)*row;
  if(y<collection.scrollTop)collection.scrollTop=y;
  else if(y+row>collection.scrollTop+H)collection.scrollTop=Math.max(0,y+row-H);
}
function focus(el){el?.focus({preventScroll:true})}
function setSpeed(v){
  speed=v;$('#pace').textContent=v+'×';
  $('#pace').setAttribute('aria-label','Change motion speed, currently '+v+'×');
}
function resetInput(){
  effects.silence();
  swipe=null;taps.clear();
  for(const it of active)it.engine?.blur();
}
function stopTransition(){
  if(!transition)return;
  const pending=transition;transition=null;
  pending.forEach(a=>a.cancel());
  collection.inert=false;
  collection.hidden=!!selected;
  if(selected)for(const it of [...residents])if(it!==selected)it.release();
}
function animateTile(it,rect,from,to,entering){
  // Move the real stage. The room expands independently from the artwork.
  if(motion.matches||!rect.width||!from.width||!to.width)return;
  const dx=from.left+from.width/2-to.left-to.width/2;
  const dy=from.top+from.height/2-to.top-to.height/2;
  const start='translate(-50%,-50%) translate('+dx+'px,'+dy+'px) scale('+from.width/to.width+')';
  const end='translate(-50%,-50%)';
  const config={duration:360,easing:'cubic-bezier(.2,.78,.2,1)'};
  const faces=[it.stage.animate([{transform:start},{transform:end}],config)];
  if(entering){
    const mask='inset('+[rect.top,W-rect.right,H-rect.bottom,rect.left].map(v=>v+'px').join(' ')+')';
    faces.push(it.tile.animate([{clipPath:mask},{clipPath:'inset(0px 0px 0px 0px)'}],config));
    collection.inert=true;
  }else{
    // Reverse the crop with the real tile in its slot above its neighbours.
    const full='inset('+[-rect.top,rect.right-W,rect.bottom-H,-rect.left].map(v=>v+'px').join(' ')+')';
    faces.push(it.tile.animate([{clipPath:full},{clipPath:'inset(0px 0px 0px 0px)'}],config));
    faces.push(it.slot.animate([{zIndex:1},{zIndex:1}],config));
    faces.push(it.tile.animate([{overflow:'visible',contain:'layout'},{overflow:'visible',contain:'layout'}],config));
    faces.push(it.tile.querySelector('.field').animate([{transform:'scale('+W/rect.width+','+H/rect.height+') translate('+
       (W/2-rect.x-rect.width/2)/W*100+'%,'+(H/2-rect.y-rect.height/2)/H*100+'%)'},{transform:'none'}],config));
  }
  transition=faces;
  faces[0].onfinish=()=>{if(transition===faces)stopTransition()};
}
function show(next,direction=0,initial=false){
  if(!initial&&next===selected)return;
  stopTransition();resetInput();effects.hide();
  const old=selected,keep=document.activeElement;
  const target=next||old;
  const source=target?.stage?.getBoundingClientRect();
  const rect=next?.slot.getBoundingClientRect();
  if(old&&!next&&clean)leaveFullscreen();
  if(!old&&!initial){scrollY0=collection.scrollTop;anchor=next}
  selected=next;
  effects.prepare(next?.s.model);
  if(next){
    solo.hidden=false;
    if(initial||old||motion.matches)collection.hidden=true;
    lastHero=next;
    if(old)old.release();
    setInk(next.tile?next.tile.hasAttribute('data-dark'):next.s.bright?!next.value:!!next.value);
    $('.soundControls').hidden=!next.s.physical&&!['lamp','jelly','lens'].includes(next.s.model);

    $('#name').textContent=next.s.name;$('#name').dataset.face=next.s.face;
    document.title=next.s.name+' · Turn Me On';
    for(const [el,d] of [[$('#prev'),-1],[$('#next'),1]]){
      const other=adjacent(next,d);
      el.href=pathFor(other);el.hidden=items.length<2;
      el.setAttribute('aria-label',(d===1?'Next':'Previous')+' toggle, '+other.s.name);
    }
    next.update();
    if(!old&&!initial&&!motion.matches&&source?.width){
      animateTile(next,rect,source,next.stage.getBoundingClientRect(),true);
    }else if(old&&!motion.matches){
      const shift=(direction||1)*Math.min(W*.065,76);
      next.stage.animate([{translate:shift+'px',opacity:.2},{translate:'0px',opacity:1}],
        {duration:300,easing:'cubic-bezier(.2,.78,.2,1)'});
    }
    if(!transition){
      collection.hidden=true;
      for(const it of [...residents])if(it!==next)it.release();
    }
    if(!initial&&keep!==$('#prev')&&keep!==$('#next'))focus(next.sw);
  }else{
    document.title='All toggles · Turn Me On';
    collection.hidden=false;solo.hidden=true;
    collection.scrollTop=scrollY0;
    const back=anchor||old||items[0];
    ensureRow(back);
    gridWindow(true);
    if(old?.tile&&source?.width&&!motion.matches){
      const dest=old.slot.getBoundingClientRect();
      if(dest.bottom>0&&dest.y<H)animateTile(old,dest,source,old.stage.getBoundingClientRect(),false);
    }
    if(!initial)focus(back.link);
    if(initial)lastHero=items[0];
    anchor=null;
    $('meta[name="theme-color"]').content='#f4f1e9';
  }
}
function resolve(){
  if(location.hash==='#/all')return null;
  const found=lookup.get(location.hash.match(/^#\/toggle\/([a-z0-9-]+)$/)?.[1]);
  if(!found&&location.hash){
    try{history.replaceState(null,'',pathFor(items[0]))}catch{}
  }
  return found||items[0];
}
function navigate(it,direction=0){
  if(it===selected||held())return;
  try{history.pushState({from:selected?.s.slug||'all'},'',pathFor(it))}
  catch{location.hash=pathFor(it)}
  show(it,direction);
}
function openTile(it){if(!selected&&!held())navigate(it)}
function browse(d){if(selected&&!held())navigate(adjacent(selected,d),d)}
function showCollection(){if(selected)navigate(null)}
function closeCollection(){
  if(lookup.has(history.state?.from)&&history.length>1)history.back();
  else navigate(lastHero||items[0]);
}
for(const evt of ['popstate','hashchange'])window.addEventListener(evt,()=>show(resolve()));
for(const [id,d] of [['#all',0],['#prev',-1],['#next',1]]){
  $(id).onclick=e=>{
    if(e.metaKey||e.ctrlKey||e.altKey||e.shiftKey)return;
    e.preventDefault();if(d)browse(d);else showCollection();
  };
}
$('#pace').onclick=()=>{setSpeed(speed===1?.5:speed===.5?.25:1);live.textContent='Speed '+speed+'×'};

function immersive(value){
  effects.hide();clean=!!value&&!!selected;
  solo.classList.toggle('clean',clean);
  if(selected){
    selected.layout();
    if(clean)focus(selected.sw);
  }
}
const nativeElement=()=>document.fullscreenElement||document.webkitFullscreenElement;
let requesting=false;
async function enterFullscreen(){
  if(!selected||requesting||clean||held())return;
  stopTransition();requesting=true;
  const enter=safe.requestFullscreen||safe.webkitRequestFullscreen;
  immersive(true);
  try{
    if(enter)await enter.call(safe);
    if(!clean&&nativeElement())leaveFullscreen();
  }catch{/* Embedded viewers and some phones only support the immersive view. */}
  finally{requesting=false}
}
function leaveFullscreen(){
  immersive(false);
  const exit=document.exitFullscreen||document.webkitExitFullscreen;
  if(nativeElement()&&exit)try{Promise.resolve(exit.call(document)).catch(()=>{})}catch{}
}
$('#full').onclick=enterFullscreen;
for(const evt of ['fullscreenchange','webkitfullscreenchange']){
  document.addEventListener(evt,()=>{
    if(!nativeElement())immersive(false);
    else if(!clean||!selected)leaveFullscreen();
  });
}

// Each grid press belongs either to an individual controller or to the room behind it.
gallery.addEventListener('pointerdown',e=>{
  if(selected||e.button!==0||e.target.closest('.switch'))return;
  const it=controllers.get(e.target.closest('.tile'));
  if(!it)return;
  taps.set(e.pointerId,{it,x:e.clientX,y:e.clientY,scroll:collection.scrollTop});
  try{it.tile.setPointerCapture(e.pointerId)}catch{}
});
gallery.addEventListener('pointermove',e=>{
  const press=taps.get(e.pointerId);
  if(press&&Math.hypot(e.clientX-press.x,e.clientY-press.y)>7)taps.delete(e.pointerId);
});
gallery.addEventListener('pointerup',e=>{
  const t=taps.get(e.pointerId);taps.delete(e.pointerId);
  if(t&&Math.hypot(e.clientX-t.x,e.clientY-t.y)<8&&Math.abs(collection.scrollTop-t.scroll)<4)openTile(t.it);
});
for(const type of ['pointercancel','lostpointercapture']){
  gallery.addEventListener(type,e=>taps.delete(e.pointerId));
  soloStage.addEventListener(type,e=>{if(swipe?.id===e.pointerId)swipe=null});
}
soloStage.addEventListener('pointerdown',e=>{
  if(!e.isPrimary||e.button!==0||held()||e.target.closest('.switch')){swipe=null;return}
  swipe={x:e.clientX,y:e.clientY,id:e.pointerId,t:e.timeStamp};
  try{soloStage.setPointerCapture(e.pointerId)}catch{}
});
soloStage.addEventListener('pointerup',e=>{
  if(!swipe||swipe.id!==e.pointerId)return;
  const s=swipe;swipe=null;
  const dx=e.clientX-s.x,dy=e.clientY-s.y;
  if(Math.abs(dx)>clampTo(W*.115,36,70)&&Math.abs(dx)>Math.abs(dy)*1.4&&e.timeStamp-s.t<850)browse(dx<0?1:-1);
  else if(clean&&Math.hypot(dx,dy)<8)leaveFullscreen();
});
document.addEventListener('pointerdown',()=>{if(transition)stopTransition()},true);

document.addEventListener('keydown',e=>{
  if(document.documentElement.hasAttribute('data-starting'))return;
  if(e.altKey||e.ctrlKey||e.metaKey||e.defaultPrevented)return;
  const key=e.key.toLowerCase();

  if(e.target.closest?.('.soundControls')&&key!=='escape')return;
  const item=controllers.get(e.target.closest?.('.tile'));
  if(key==='escape'){
    e.preventDefault();
    if(held())resetInput();
    else if(clean)leaveFullscreen();
    else if(!selected)closeCollection();
    return;
  }
  if(e.repeat&&[' ','enter','f','g','t'].includes(key)){e.preventDefault();return}
  if(held())return;
  if(key==='g'){
    e.preventDefault();if(selected)showCollection();else closeCollection();return;
  }
  if(!selected){
    if(!item)return;
    if(key==='enter'){e.preventDefault();openTile(item)}
    if(key===' '||key==='t'){e.preventDefault();item.engine?.pressButton()}
    if(['arrowright','arrowleft','arrowdown','arrowup'].includes(key)){
      e.preventDefault();
      const d={arrowright:1,arrowleft:-1,arrowdown:columns,arrowup:-columns}[key];
      const dest=items[clampTo(item.index+d,0,items.length-1)];
      ensureRow(dest);gridWindow();focus(dest.link);
    }
    return;
  }
  if(key==='arrowright'||key==='arrowleft'){e.preventDefault();browse(key==='arrowright'?1:-1)}
  else if(key==='f'){e.preventDefault();if(clean)leaveFullscreen();else enterFullscreen()}
  else if(key===' '||(key==='enter'&&e.target===document.body)){
    if(e.target.closest('#full,#pace'))return;
    e.preventDefault();selected.engine?.pressButton();
  }
});
function resize(){
  stopTransition();resetInput();
  const was=!selected&&Math.floor(collection.scrollTop/row)*columns;
  metrics();
  if(selected)selected.layout();
  else{
    collection.scrollTop=Math.floor(was/columns)*row;
    gridWindow(true);
  }
}
window.addEventListener('blur',resetInput);
document.addEventListener('visibilitychange',()=>{resetInput();if(!document.hidden)schedule()});
motion.addEventListener('change',()=>{resize();for(const it of active)it.engine?.wake()});
coarse.addEventListener('change',resize);
window.addEventListener('resize',resize);
if('scrollRestoration' in history)history.scrollRestoration='manual';
metrics();setSpeed(1);show(resolve(),0,true);
