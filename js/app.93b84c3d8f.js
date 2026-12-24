'use strict';
let texture;
// All positions are measured in the same 1000 × 600 space in both views.
// Order is editorial. Stable slugs carry state and build the links.
const modules={
  "aperture": "/js/toggles/aperture.16a44cfa73.js",
  "black-magic": "/js/toggles/black-magic.822b9d45cf.js",
  "blue-shift": "/js/toggles/blue-shift.06ce254612.js",
  "breeze": "/js/toggles/breeze.417e5c8c7a.js",
  "domino-effect": "/js/toggles/domino-effect.a6c4b18d0c.js",
  "first-kiss": "/js/toggles/first-kiss.3cd95aafc4.js",
  "flip-side": "/js/toggles/flip-side.bb61dac4bb.js",
  "jack-in": "/js/toggles/jack-in.bf6f8293ea.js",
  "living-tide": "/js/toggles/living-tide.ed6e0fa2ab.js",
  "moonfold": "/js/toggles/moonfold.f8b9dc64d4.js",
  "needle-drop": "/js/toggles/needle-drop.009a22e11e.js",
  "paper-valley": "/js/toggles/paper-valley.72e83a94bb.js",
  "pop-up": "/js/toggles/pop-up.5ba29faa20.js",
  "pull-cord": "/js/toggles/pull-cord.28ceff5359.js",
  "second-skin": "/js/toggles/second-skin.9192f66202.js",
  "slow-burn": "/js/toggles/slow-burn.5ba8e3355a.js",
  "soft-spot": "/js/toggles/soft-spot.07cecaed6e.js",
  "split-flap": "/js/toggles/split-flap.54821cae08.js",
  "test-pattern": "/js/toggles/test-pattern.922dbdc633.js",
  "tidal-lock": "/js/toggles/tidal-lock.7773c67654.js",
  "total-eclipse": "/js/toggles/total-eclipse.932b1f661c.js",
  "under-cover": "/js/toggles/under-cover.2c362bd986.js",
  "under-pressure": "/js/toggles/under-pressure.53d75f8f81.js",
  "window-seat": "/js/toggles/window-seat.3d2ea3b4e3.js"
};
const posters={
  "split-flap": [
    "/images/split-flap/pose-0.5bc3f1b607.webp",
    "/images/split-flap/pose-1.79c4bc880b.webp"
  ],
  "living-tide": [
    "/images/living-tide/pose-0.af93200a7a.webp",
    "/images/living-tide/pose-1.d60b18d31e.webp"
  ],
  "needle-drop": [
    "/images/needle-drop/pose-0.003bf57458.webp",
    "/images/needle-drop/pose-1.6c4d9b726b.webp"
  ],
  "aperture": [
    "/images/aperture/pose-0.d71eb5f9a1.webp",
    "/images/aperture/pose-1.558d3c0164.webp"
  ],
  "pop-up": [
    "/images/pop-up/pose-0.b06fcf6976.webp",
    "/images/pop-up/pose-1.e25a435064.webp"
  ],
  "window-seat": [
    "/images/window-seat/pose-0.dbd76d2f22.webp",
    "/images/window-seat/pose-1.70ed182dc1.webp"
  ],
  "moonfold": [
    "/images/moonfold/pose-0.26bfbc631b.webp",
    "/images/moonfold/pose-1.82dd9b5f9a.webp"
  ],
  "first-kiss": [
    "/images/first-kiss/pose-0.9bdece8275.webp",
    "/images/first-kiss/pose-1.d6d6b4aba0.webp"
  ],
  "pull-cord": [
    "/images/pull-cord/pose-0.45a3681dfa.webp",
    "/images/pull-cord/pose-1.97a0ee464b.webp"
  ],
  "paper-valley": [
    "/images/paper-valley/pose-0.85bd9cb9ab.webp",
    "/images/paper-valley/pose-1.4cbac396e0.webp"
  ],
  "under-cover": [
    "/images/under-cover/pose-0.13d8fa0f72.webp",
    "/images/under-cover/pose-1.cdd107d7cc.webp"
  ],
  "test-pattern": [
    "/images/test-pattern/pose-0.73f9c16758.webp",
    "/images/test-pattern/pose-1.40060071cd.webp"
  ],
  "soft-spot": [
    "/images/soft-spot/pose-0.e71bee426e.webp",
    "/images/soft-spot/pose-1.a9c33e50f8.webp"
  ],
  "jack-in": [
    "/images/jack-in/pose-0.8d30b43c77.webp",
    "/images/jack-in/pose-1.7517bb8931.webp"
  ],
  "breeze": [
    "/images/breeze/pose-0.7c4067b4ad.webp",
    "/images/breeze/pose-1.6ccb4c6126.webp"
  ],
  "flip-side": [
    "/images/flip-side/pose-0.b1e6293de0.webp",
    "/images/flip-side/pose-1.eff9c70af5.webp"
  ],
  "slow-burn": [
    "/images/slow-burn/pose-0.741f9747d3.webp",
    "/images/slow-burn/pose-1.a4e0091743.webp"
  ],
  "blue-shift": [
    "/images/blue-shift/pose-0.2dfb9aec10.webp",
    "/images/blue-shift/pose-1.f15b6ca1fa.webp"
  ],
  "black-magic": [
    "/images/black-magic/pose-0.2633dae8cb.webp",
    "/images/black-magic/pose-1.4e28c52f59.webp"
  ],
  "under-pressure": [
    "/images/under-pressure/pose-0.0edd62cc49.webp",
    "/images/under-pressure/pose-1.4985d32a50.webp"
  ],
  "second-skin": [
    "/images/second-skin/pose-0.61fa8044a2.webp",
    "/images/second-skin/pose-1.d9460062fb.webp"
  ],
  "domino-effect": [
    "/images/domino-effect/pose-0.e66ede00d8.webp",
    "/images/domino-effect/pose-1.7c3fc522c4.webp"
  ],
  "total-eclipse": [
    "/images/total-eclipse/pose-0.7590fc486f.webp",
    "/images/total-eclipse/pose-1.1da80d3a06.webp"
  ],
  "tidal-lock": [
    "/images/tidal-lock/pose-0.c0ff44cfda.webp",
    "/images/tidal-lock/pose-1.8e6bc62a70.webp"
  ]
};
const catalog=[
 [
  "paper-valley",
  "Paper Valley"
 ],
 [
  "pull-cord",
  "Pull Cord"
 ],
 [
  "split-flap",
  "Split Flap"
 ],
 [
  "jack-in",
  "Jack In"
 ],
 [
  "living-tide",
  "Living Tide"
 ],
 [
  "aperture",
  "Aperture"
 ],
 [
  "total-eclipse",
  "Total Eclipse"
 ],
 [
  "moonfold",
  "Moonfold"
 ],
 [
  "needle-drop",
  "Needle Drop"
 ],
 [
  "breeze",
  "Breeze"
 ],
 [
  "window-seat",
  "Window Seat"
 ],
 [
  "black-magic",
  "Black Magic"
 ],
 [
  "test-pattern",
  "Test Pattern"
 ],
 [
  "soft-spot",
  "Soft Spot"
 ],
 [
  "blue-shift",
  "Blue Shift"
 ],
 [
  "under-cover",
  "Under Cover"
 ],
 [
  "pop-up",
  "Pop Up"
 ],
 [
  "second-skin",
  "Second Skin"
 ],
 [
  "slow-burn",
  "Slow Burn"
 ],
 [
  "domino-effect",
  "Domino Effect"
 ],
 [
  "under-pressure",
  "Under Pressure"
 ],
 [
  "flip-side",
  "Flip Side"
 ],
 [
  "tidal-lock",
  "Tidal Lock"
 ],
 [
  "first-kiss",
  "First Kiss"
 ]
];
const $=q=>document.querySelector(q), motion=matchMedia('(prefers-reduced-motion: reduce)'),
      gallery=$('#grid'),solo=$('#solo'),soloStage=$('#scene'),collection=$('#collection');
// Audio master and contact cues. Samples are mono PCM16 at 32 kHz, decoded locally.
// "Oculus Audio Pack 01" © 2015 Oculus VR, LLC. CC BY 4.0.
// https://developers.meta.com/vr/downloads/package/oculus-audio-pack-1/
// https://creativecommons.org/licenses/by/4.0/
// From Meta Open Sound. UCS renames, OGG transcodes, trimmed, filtered, re-pitched,
// crossfaded and layered with original modal resonances for these two objects.
// Small Switch On/Off 01–02, Chains Creepy 01–02, Underwater, Water Lapping, Water Bubbles.

const samples={};
// LOCKED by Shreeraj (18 Dec 2026). Do not change, remove, re-level, retime or replace CLICKS, LAYERS, click(), the page-control click
// listener or audio/clicks.*.json without Shreeraj's explicit approval in chat. See "Locked: recorded clicks" in AGENTS.md.
const CLICKS={soft:6,light:4,knob:8,key:7,push:5,release:5,latch:7,flip:5,pop:5,rivet:5,thump:6};
const LAYERS={'lens:index':['knob',.22],'television:inKey':['push',.5],'television:outKey':['release',.45],'toast:catcher':['latch',.5],'flap:card':['flip',.16],'zipper:stop':['pop',.35],'fan:binding':['rivet',.4],'windowSeat:rail':['thump',.45]};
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
   if(!samples[k]){
     if(!/^(on|off|air|wash|bead|swirl|depth)\d*$/.test(k))return null;
     // Substitute immediately on a cold connection. No delayed replay.
     const family=k.replace(/\d+$/,'');
     const cue=({on:'inKey',off:'outKey',bead:'tooth',wash:'washIn',air:'bubble',swirl:'drift',depth:'depthBed'})[family];
     return decoded.get(struck(cue||'rail'))
   }
   const data=atob(samples[k]),n=data.length/2;
   const b=ctx.createBuffer(1,n,32000),f=b.getChannelData(0);
   for(let i=0;i<n;i++)f[i]=((data.charCodeAt(i*2)|data.charCodeAt(i*2+1)<<8)<<16>>16)/32768;
   decoded.set(k,b);return b
 }
 function unlock(){
   if(!prefs.audio||!Context||document.hidden)return;
   prepare(selected?.s.model);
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

     const warm=()=>{
       if(ctx&&prefs.audio)for(const k in samples)try{bufferOf(k)}catch{/* A bad sample stays silent. */}
     };
     if(window.requestIdleCallback)window.requestIdleCallback(warm,{timeout:350});else setTimeout(warm,36)
    }
    if(!cabin.timer)cabin.timer=setInterval(cabinTick,250);
    if(ctx.state!=='running')ctx.resume().catch(()=>{})
   }catch{prefs.audio=false;sync()}
 }
 // The All toggles grid is silent: switches there move but make no sound.
 let gridQuiet=false;
 const audible=()=>!gridQuiet&&prefs.audio&&prefs.volume>0&&!document.hidden&&ctx&&ctx.state!=='closed';
 const banks={
    "fan": "audio/fan.5ac849556d.json",
  "valley": "audio/valley.d46c3f79cf.json",
  "television": "audio/television.dc54849938.json",
  "lamp": "audio/lamp.23f753885d.json",
  "windowSeat": "audio/windowSeat.85f03bbf62.json",
  "flap": "audio/flap.4a1c3d8ef1.json",
  "toast": "audio/toast.dce3b6841b.json",
  "turntable": "audio/turntable.69c06d7b26.json",
  "lens": "audio/lens.c78883c8ae.json",
  "zipper": "audio/zipper.ab67c2b005.json",
  "jelly": "audio/jelly.54b17e6b9b.json",
  "black-magic": "audio/black-magic.b6c6d30450.json",
  "blue-shift": "audio/blue-shift.c698e9d34a.json",
  "breeze": "audio/breeze.3e1bc30daa.json",
  "cabin": "audio/cabin.84b6716790.json",
  "domino-effect": "audio/domino-effect.bfb2d11e6e.json",
  "flip-side": "audio/flip-side.0a01a439a9.json",
  "jack-in": "audio/jack-in.1927a0f78e.json",
  "pendants": "audio/pendants.a68779a42e.json",
  "second-skin": "audio/second-skin.792bab2587.json",
  "slow-burn": "audio/slow-burn.7ee612a678.json",
  "soft-spot": "audio/soft-spot.e854ff8fea.json",
  "tidal-lock": "audio/tidal-lock.b61e08b42d.json",
  "total-eclipse": "audio/total-eclipse.c93cadf6ee.json",
  "under-pressure": "audio/under-pressure.e5ceb5356a.json"
};
 const loading=new Map();
 function prepare(model){
   if(!prefs.audio||!Context)return;
   const urls=[banks[model],'audio/clicks.fd0db711f8.json'];
   if(model==='jelly')urls.push('audio/samples.477f3d631e.json');
   if(model==='windowSeat'&&banks.cabin)urls.push(banks.cabin);
   for(const url of urls){
     if(!url||loading.has(url))continue;
     const task=fetch('/'+url+'?v='+edition).then(r=>{
       if(!r.ok)throw Error('Audio unavailable');
       return r.json()
     }).then(bank=>{
       Object.assign(samples,bank);saveResources();
       const warm=()=>{if(ctx&&prefs.audio)for(const k of Object.keys(bank))try{recording(k)}catch{}};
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
   if(v.r6)gate(v.vol.gain,ctx.currentTime);
   target(v.vol.gain,0,t*.33);
   try{v.src.stop(ctx.currentTime+t+.004)}catch{}
   // A suspended audio clock may never reach the scheduled stop.
   v.cleanup=setTimeout(v.disconnect,t*1000+55)
 }
 function play(...args){
   try{return playSample(...args)}catch{
     return null
   }
 }
 function playSample(k,level,x=0,rate=1,loop=false,owner='lamp',delay=0){
   if(!audible()||level<=.0001)return;
   if(voices.size>=12){
    const victim=[...voices].find(v=>!v.src.loop&&!v.lock) || [...voices].find(v=>!v.src.loop);
    if(victim)retire(victim)
   }
   const src=ctx.createBufferSource(),vol=ctx.createGain(),pan=ctx.createStereoPanner?.();
   src.buffer=recording(k);if(!src.buffer)return;src.loop=loop;src.playbackRate.value=rate;vol.gain.value=loop?0:level;
   src.connect(vol);
   if(pan){pan.pan.value=x;vol.connect(pan);pan.connect(bus)}else vol.connect(bus);
   const v={src,vol,pan,owner,r6:k.startsWith('v6'),lock:k.startsWith('on')||k.startsWith('off')};
   v.disconnect=()=>{
     clearTimeout(v.cleanup);voices.delete(v);
     src.onended=null;src.disconnect();vol.disconnect();pan?.disconnect()
   };
   src.onended=v.disconnect;
   try{src.start(ctx.currentTime+delay,loop&&k!=='groove'&&!k.startsWith('r5')?(k.startsWith('v6')?(phase.has(k)?(ctx.currentTime+phase.get(k))%src.buffer.duration:(phase.set(k,Math.random()*src.buffer.duration), (ctx.currentTime+phase.get(k))%src.buffer.duration)):Math.random()*src.buffer.duration):0)}
   catch{v.disconnect();return}
   voices.add(v);return v
 }
 function pulse(duration,primary=false){
   if(!vibration||!prefs.touch||document.hidden)return;
   const now=performance.now();
   if(now<nextPulse&&!primary)return;
   vibrate(duration);nextPulse=now+105
 }
  // A pair is two ordinary mono PCM keys, joined only for the recordings with
 // useful stereo information. Keep the centre gain of the mono panner.
 const pairs=new Map(),motionLayers=new Map();
 const materials=new Set(['flap','fan','lamp','windowSeat','television','toast']);
 let instrument=null;
 function recording(k){
   if(!k.startsWith('r5')||!samples[k+'_R'])return bufferOf(k);
   if(pairs.has(k))return pairs.get(k);
   const a=bufferOf(k),b=bufferOf(k+'_R');
   if(!a||!b||a.length!==b.length)return;
   const buf=ctx.createBuffer(2,a.length,32000);
   for(const [i,channel] of [a,b].entries()){
     const out=buf.getChannelData(i),input=channel.getChannelData(0);
     for(let j=0;j<input.length;j++)out[j]=input[j]*Math.SQRT1_2
   }
   pairs.set(k,buf);return buf
 }
 // R6 audio observers and envelopes.
 let measureData=null,phase=new Map();
 function measure(speed,near,legacy,x,auto){measureData={speed,x}}
 const mode=()=>3;
 const bound=x=>Math.min(1,Math.max(0,x));
 function gate(p,t){
   if(p.cancelAndHoldAtTime)p.cancelAndHoldAtTime(t);
   else {const value=p.value;p.cancelScheduledValues(t);p.setValueAtTime(value,t)}
 }
 function fabric(name,amp,rate,pan,air=false,owner='valley'){
   const id='v6'+name,t=ctx.currentTime;
   let e=motionLayers.get(id);
   if(amp<.0002)return;
   if(!e||!voices.has(e.v)){
     const v=play(id,1,pan,rate,true,owner);
     if(!v)return;
     e={v};motionLayers.set(id,e)
   }
   const v=e.v,p=v.vol.gain;
   gate(p,t);p.setTargetAtTime(amp,t,air?.028:.004);
   p.setTargetAtTime(0,t+(air?.036:.019),air?.037:.0037);
   target(v.src.playbackRate,rate,.04);
   if(v.pan)target(v.pan.pan,pan,.026);
   e.time=t;clearTimeout(e.stop);
   e.stop=setTimeout(()=>finishLayer(id,e),540)
 }
 function quietR6(v,t=.018){
   if(!voices.has(v))return;
   retire(v,t)
 }
 function jewel(u,x=0,banded=false,match=false){
   const i=pick('clasps',6).slice(-1),z=banded?Math.round(u*2):u*2;
   const lo=Math.floor(z),w=z-lo;
   const amp=match?.58:.293*10**(.56*u);
   const rate=.978+Math.random()*.044;
   // Edits share attack and phase. Blend into one mono buffer, then trim 50 ms RMS.
   const ka='v6link'+lo+'_'+i,kb='v6link'+Math.min(2,lo+1)+'_'+i;
   if(!samples[ka])return;
   const a=bufferOf(ka).getChannelData(0),b=bufferOf(kb).getChannelData(0);
   const mix=ctx.createBuffer(1,a.length,32000),y=mix.getChannelData(0);
   let sum=0,peak=0;
   for(let j=0;j<a.length;j++){const q=y[j]=a[j]*(1-w)+b[j]*w;peak=Math.max(Math.abs(q),peak);if(j<1600)sum+=q*q}
   const gain=Math.min(.59/peak,amp*.088/Math.sqrt(sum/1600));
   decoded.set('v6hit',mix);play('v6hit',gain,x,rate,false,'pendants');decoded.delete('v6hit')
 }
 function clasp(key,g){
   const obs=measureData;measureData=null;
   for(const v of voices)if(v.owner==='pendants')quietR6(v,.009);
   if(key==='join'){
     const u=obs?bound((Math.log1p(obs.speed)-Math.log1p(47.6))/(Math.log1p(1005)-Math.log1p(47.6))):.5;
     jewel(u,obs?Math.min(.55,Math.max(-.55,(obs.x-500)/400)):0,mode()===2)
   }else play(pick('v6peel',6),.43+.27*bound(g-.49),0,1.03+Math.random()*.06,false,'pendants')
 }
 // Queue contacts only until the frame that displays them.
 const six=new Set(['flap','fan','lamp','windowSeat','toast','television']);
 let takeState={},pendingHits=[];
 function beginTake(k,p,read){
   pendingHits=[];
   takeState={p,prior:read?.()||[],lifted:false,settled:false,tripped:false,
     lineOff:false,air:false,lastSide:-1,landed:new Set(),lastRib:-1};
 }
 function mark(k,key,g=1,x=0,pitch=1){
   if(k===instrument&&audible()&&ctx.state==='running'&&selected?.s.model===k)
     pendingHits.push({key,g,x,pitch})
 }
 function foleyFrame(k,p,dt,hand,read){
   if(k==='windowSeat')cabin.open=p;
   if(k==='valley')return valleyFrame(p,dt);
   if(!mode()||!six.has(k)||instrument!==k||!audible()||ctx.state!=='running')return;
   const a=takeState,hits=pendingHits,b=read?.()||[],old=a.prior;
   pendingHits=[];a.prior=b;
   const d=p-a.p,prev=a.p;a.p=p;
   const full=mode()===3,red=motion.matches,t=ctx.currentTime;
   const one=(name,n,g,x=0,r=1)=>{
     const key=n>1?pick('v6'+name,n):'v6'+name;
     return play(key,g,x,r*(.984+.032*Math.random()),false,k)
   };
   const friction=(name,g,r=1,x=0,air=false)=>{if(!red)fabric(name,g,r,x,air,k)};
   const force=(v,m=3)=>Math.sqrt(bound(Math.abs(v)/Math.max(.001,dt)/m));
   const cutBeds=()=>{for(const [id,e] of motionLayers)if(e.v.owner===k)finishLayer(id,e)};
   if(k==='flap'){
     const movement=b.slice(0,5).reduce((sum,q,i)=>sum+Math.abs(q-old[i]),0);
     const contacts=hits.filter(h=>h.key==='card'||h.key==='felt');
     if(red){if(contacts.length)one('clutch',6,.83);return}
     if(movement>.00005&&!a.settled){
       if(!a.lifted){a.lifted=true;if(full)one('tip',6,.255,d>0?-.29:.29,.87)}
       if(full&&!contacts.length)friction('hinge',force(movement,17)*.087,.79+.22*force(movement,18),.4*(p-.5))
     }
     const stops=b.slice(5);
     const all=stops.every(v=>v===0)||stops.every(v=>v===1);
     if(!all&&a.settled){a.settled=false;a.lifted=false}
     if(contacts.length){
       const n=contacts.length,pan=contacts.reduce((s,v)=>s+v.x,0)/n;
       const h=contacts.reduce((u,v)=>u.g>v.g?u:v);
       const final=all&&!a.settled;
       const g=Math.min(1.09,h.g*Math.sqrt(n));
       if(final){cutBeds();a.settled=true;one('clutch',6,g*1.11,pan,h.key==='card'?.98:.91)}
       else {
         const i=Number(pick('leafFamily',6).slice(-1))+(h.key==='card'?0:6);
         one('leaf'+i,1,g,pan,h.pitch)
       }
     }
   }else if(k==='fan'){
     const span=b[0],delta=span-old[0],v=force(delta,5);
     if(Math.abs(delta)>.00008&&span>.012&&span<.999){
       friction(delta>0?'spread':'pleat',.11+.465*v,.86+.2*v,(p-.5)*.42);
       if(full)friction('silk',.065+.10*v,.93+.14*v,(p-.5)*.31)
     }
     for(const h of hits){
       if(h.key==='bamboo'&&h.g>.3){cutBeds();one('pivot',6,.61,0,.84)}
       else if(h.key==='bamboo'&&full&&t-a.lastRib>.029){a.lastRib=t;one('reed',6,.21,h.x,1+.09*span)}
       if(h.key==='binding'){
         cutBeds();if(red||full)one('reed',6,red?.68:.32,(p-.5)*.35,p>.5?.84:.75)
       }
     }
   }else if(k==='lamp'){
     const lateral=Math.abs(b[1]-old[1]),pull=b[0]-old[0],pan=Math.max(-.42,Math.min(.47,.19+b[1]/520));
     if(full&&!a.tripped&&pull>.035&&b[0]>1)friction('strain',.063+.10*force(pull,300),.72+.29*bound(b[0]/38),pan);
     if(full&&hand&&lateral>.65&&!hits.length&&t-a.lastSide>.082){
       a.lastSide=t;one('bead',8,.091+.125*force(lateral,520),pan,.92)
     }
     for(const {key,g,x} of hits){
       if(key==='lit'||key==='dark'){
         a.tripped=true;cutBeds();one(key,6,.72+.24*bound(g),pan,key==='lit'?1.02:.93)
       }else if(key==='back'){
         if(full&&!hand)one('back',6,.21+.22*g,pan,.87)
       }else if(key==='link'&&!red&&t-a.lastSide>.029){
         a.lastSide=t;one('bead',8,.19+.36*g,x,.89+.18*g)
       }
     }
   }else if(k==='windowSeat'){
     const travel=(old[0]-b[0])/345,v=force(travel,2.6);
     if(Math.abs(d)>.000045&&Math.abs(travel)>.00003&&p>.004&&p<.996){
       const up=travel>0;const pressure=.19+.81*v;
       friction(up?'trackUp':'trackDown',pressure*.5,.78+.25*v,0);
       friction('grooves',pressure*.24,.76+.27*v,up?-.14:.14);
       friction('nylon',pressure*.19,.85+.12*v,up?.13:-.13);
       if(mode()>1){
         const air=(.74+.26*v),gap=full?p:.42;
         friction('cabinLow',air*(.083-.022*gap),1,-.09,true);
         friction('cabinAir',air*(.019+.061*gap),1,.14,true)
       }
     }
     for(const {key} of hits)if(key==='glass'||key==='rail'){
       cutBeds();one(key==='glass'?'upper':'lower',5,.71+.18*v,0,key==='glass'?1.07:.87)
     }
   }else if(k==='television'){
     const [depth,line]=b;
     for(const {key} of hits){
       if(key==='inKey'||key==='outKey'){
         cutBeds();for(const voice of voices)if(voice.owner===k)quietR6(voice,.008);
         a.lineOff=key==='outKey'&&old[1]>.11&&!red;
         a.air=false;one(key==='inKey'?'press':'unkey',5,.87,.21,key==='inKey'?1.03:.94)
       }
       if(key==='tube'&&!red&&line>0){
         a.air=true;one('coil',1,.49,-.09,.95);one('charge',5,.35,-.06,.93)
       }
     }
     if(full&&a.air&&line>old[1]&&line<.97)friction('phosphor',.205*(1-line)**.71,.94+.09*line,-.04);
     if(a.lineOff&&line<=.095&&line<old[1]){a.lineOff=false;one('pin',3,full?.37:.24,-.05,.96)}
   }else if(k==='toast'){
     const v=force(d,4);
     if(!a.hooked&&Math.abs(d)>.0001&&p<.98&&p>.01){
       friction('guide',(.12+.45*v)*(d>0?1:.68),.8+.22*v,.14);
       if(full&&d>0)friction('springLoad',(.07+.19*p)*(.24+.76*v),.72+.35*p,.1)
     }
     for(const {key,g,x} of hits){
       if(key==='catcher'){a.hooked=true;cutBeds();one('hook',6,.97,.14,.96)}
       if(key==='spring'){a.hooked=false;cutBeds();a.landed.clear();one('eject',6,1.03,.1,1.05)}
       if(key==='pop'){a.hooked=true;cutBeds();a.landed.clear();one('frame',6,red?.78:.38+.28*bound(g),.09,.91)}
       if(key==='crumb'&&!red&&!a.landed.has(x)&&g>.28){
         a.landed.add(x);one('toast',6,(full?.59:.34)*Math.sqrt(g),x*1.62,x>0?.94:1.06)
       }
     }
   }
 }

 function arm(k,p,read){
   measureData=null;
   if(!materials.has(k)||selected?.s.model!==k)return;
   silence(k);beginTake(k,p,read);foleyPosition=p;closingTube=seat=tripped=false;
   if(prefs.audio&&!document.hidden)instrument=k
 }
 function finishLayer(id,entry){
   clearTimeout(entry.stop);
   retire(entry.v,.008);
   motionLayers.delete(id)
 }
 function hush(){
   for(const [id,entry] of motionLayers)finishLayer(id,entry)
 }
 // Maintain the source through pointer gaps. The envelope runs on the audio
 // clock even if the renderer sleeps. A stationary finger always fades out.
 function rub(k,...parts){
   if(k!==instrument||!audible()||ctx.state!=='running')return;
   const t=ctx.currentTime;
   for(const [name,level,rate,x,fade=.005] of parts){
     if(level<.002)continue;
     const id='r5'+name;
     let entry=motionLayers.get(id);
     if(!entry||!voices.has(entry.v)){
       if(entry)finishLayer(id,entry);
       const v=play(id,1,x,rate,true,k);
       if(!v)continue;
       entry={v};motionLayers.set(id,entry)
     }
     const {v}=entry,p=v.vol.gain;
     p.cancelScheduledValues(t);
     p.setTargetAtTime(level,t,fade);
     p.setTargetAtTime(0,t+.024,.008);
     target(v.src.playbackRate,rate,.041);
     if(v.pan)target(v.pan.pan,x,.026);
     entry.time=t;
     clearTimeout(entry.stop);
     entry.stop=setTimeout(()=>finishLayer(id,entry),900)
   }
   if(parts.some(a=>a[1]>=.002))for(const entry of motionLayers.values()){
     if(entry.time<t&&entry.time>=t-.09){
       const p=entry.v.vol.gain;
       p.cancelScheduledValues(t);p.setTargetAtTime(0,t,.005);
       entry.time=-1
     }
   }
 }
 function strike(k,name,g,x=0,r=1){
   if(k!==instrument||!audible()||ctx.state!=='running'||selected?.s.model!==k)return;
   if(k==='flap'){
     const stack=[...voices].filter(v=>v.owner===k);
     if(stack.length>=5)retire(stack[0],.008)
   }
   const voice=play('r5'+name,g,x,r,false,k);
   if(voice&&!motion.matches&&['windowSeat','pendants','fan','valley','flap'].includes(k)){
     const t=ctx.currentTime;
     const body=k==='pendants'?.022:k==='flap'?.023:k==='windowSeat'?.009:.018;
     const fall=k==='pendants'?.010:k==='windowSeat'?.006:.008;
     voice.vol.gain.setTargetAtTime(0,t+body,fall);
     voice.src.stop(t+body+fall*5)
   }
   if(voice&&motion.matches){
     const t=ctx.currentTime;
     voice.vol.gain.setTargetAtTime(0,t+.024,.005);
     voice.src.stop(t+.046)
   }
   return voice
 }
  let foleyPosition=0,closingTube=false,seat=false,tripped=false;
 function journey(k,p,dt,hand,light){
   if(k==='valley'||mode()&&six.has(k))return;
   if(k!==instrument||!audible()||ctx.state!=='running'||motion.matches)return;
   if(k==='television'){
     if(closingTube&&light<.68){
       closingTube=false;
       if(light>.015)strike(k,'collapse',.35,-.03)
     }
     return
   }
   const d=p-foleyPosition,old=foleyPosition;
   foleyPosition=p;
   if(seat||Math.abs(d)<.00005)return;
   const dir=d>0,x=(p-.5)*.51,velocity=Math.abs(d)/dt,a=Math.min(1,velocity/3);
   if(velocity<.019)return;
   const f=.12+.88*Math.sqrt(a);
   if(k==='windowSeat'&&p>.006&&p<.994)
     rub(k,[dir?'up':'down',f*(dir?.55:.61),.87+.15*a,x*.22],['rail',f*.29,.82+.2*a,0],['cabin',f*(.086+.08*p),1,0,.011]);
   if(k==='toast'&&dir&&p<.91)rub(k,['rack',f*.55,.88+.13*a,.15]);
   if(k==='pendants'&&hand&&p<.93&&p>.06&&velocity>.35)rub(k,['fine',f*.051,.96,0]);
   if(k==='fan'){
     const width=t=>1-Math.sin(Math.PI*t)**1.93;
     const change=width(p)-width(old);
     if(width(p)<.997)rub(k,[change>0?'open':'compress',f*Math.min(1,Math.abs(change/d))*(change>0?.69:.57),.93+.15*a,x])
   }
 }
 function material(k,key,g,x,pitch,vibrate){
   if(mode()&&six.has(k))return mark(k,key,g,x,pitch);
   if(k!==instrument)return;
   if(mode()&&k==='pendants'&&(key==='join'||key==='break')){seat=true;hush();clasp(key,g);return}
   const hit=(n,l,r=1,p=x)=>strike(k,n,l*g,p,r);
   switch(key){
    case 'unseat':seat=false;break;
    case 'porcelain':seat=true;hush();hit(pitch<1?'rim':'rimBack',.9);break;
    case 'washi':seat=false;break;
    case 'bamboo':if(g>.3)hit('fold',1.08);else hit(pick('rib',2).endsWith('1')?'rib':'rib2',.82);break;
    case 'binding':seat=true;hush();hit(pitch<1?'snap2':'snap',.94);break;
    case 'card':case 'felt':{
      const i=Math.round(x/.165)+2;
      hit(vibrate?'pawl':'card'+(key==='card'?i:9-i),vibrate?1.26:.93,key==='card'?1:.97);break
    }
    case 'slide':seat=false;break;
    case 'glass':case 'rail':seat=true;
     hush();hit(key==='glass'?'lip':g>.9?'seat':'shut',.83,key==='glass'?.91:.82);break;
    case 'inKey':case 'outKey':
     for(const v of voices)if(v.owner===k)retire(v,.01);
     closingTube=key==='outKey'&&!motion.matches;hit(key==='inKey'?'key':'release',.78,1,.21);break;
    case 'tube':hit('tube',.72,1,-.04);break;
    case 'collapse':hit('collapse',.28,1,-.03);break;
    case 'catcher':seat=true;hush();hit('catch',.86);break;
    case 'spring':hush();hit('spring',.94);break;
    case 'pop':hit('stop',motion.matches?.84:.45,.97);break;
    case 'crumb':if(g>.31)hit(x<0?'slice2':'slice',.43,x<0?.96:1.02);break;
    case 'join':seat=true;
     hush();hit(pick('touch',4),.56,.95);
     if(!motion.matches)hit(Math.random()<.5?'steel':'steel2',.37,.99);break;
    case 'break':seat=true;hush();
     for(const v of voices)if(v.owner===k)retire(v,.015);
     hit('releaseMag',.47,.94);break
   }
 }
 function bead(energy,x=.13,returning=false){
   if(mode())return mark('lamp',returning?'back':'link',energy,x);
   if(!audible())return;
   const now=ctx.currentTime;
   if(now-lastBead<.034)return;
   lastBead=now;
   if(tripped){tripped=false;strike('lamp',pick('lampret',3),.29+.27*energy,x)}
   else strike('lamp',pick('link',6),.16+energy*.3,x,.98+.04*energy)
 }
 function latch(on,e=1){
   pulse(on?13:11,true);
   if(mode())return mark('lamp',on?'lit':'dark',e);
   if(audible()){
    tripped=true;
    strike('lamp',pick(on?'lampon':'lampoff',2),.72+e*.17,.21)
   }
 }
 function quietWater(){
   for(const k of ['surf','pour','depth'])bed(k,'tide',0,1,0,.075);
   for(const v of beds.values())retire(v,.095);
   beds.clear();lastDirection=0
 }
 function flow(e,dir,x){
   if(samples.surf){if(beds.size)quietWater();return liquid(e,dir,x)}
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
   if(!owner||owner===instrument){pendingHits=[];hush();instrument=null}
   if(!owner||owner==='zipper')clearZip();
   if(!owner||last?.k===owner)last=null;
   if(!owner||owner==='tide')quietWater();
   for(const v of voices)if(v.owner==='cabin'?false:!owner||v.owner===owner)retire(v);
   if(!owner&&prefs.touch)vibrate(0)
 }
  const ctl=$('#feel');
  prefs.touch=prefs.audio;
  try{if(prefs.audio&&navigator.audioSession)navigator.audioSession.type='playback'}catch{}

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
    try{if(navigator.audioSession)navigator.audioSession.type=prefs.audio?'playback':'auto'}catch{}
    if(!prefs.audio)for(const it of active)it.engine?.quiet?.();
    if(prefs.audio){unlock();pulse(11,true);click('light',.4)}else{silence();vibrate(0)}
    sync();save()
  };
 // Restore a saved preference inside a trusted gesture.
 for(const event of ['pointerdown','pointerup','keydown','click']){
   document.addEventListener(event,()=>{if(prefs.audio&&ctx?.state!=='running')unlock()},{capture:true,passive:true})
 }
 window.addEventListener('pagehide',()=>silence());
 sync();
 // Procedurally synthesized contact sounds. Each voice is a resonator bank with
 // a filtered impulse and short friction tail. All pass through the master.
 const contacts={
   suede:[.126,187,.015,.31,1.3], unseat:[.057,531,.23,.19,1.8], porcelain:[.151,316,.42,.17,2.85],
   card:[.094,405,.39,.43,2.46], felt:[.076,337,.26,.37,1.8],
   index:[.059,1130,.33,.25,2.17], blades:[.083,885,.032,.19,1.36],
   bamboo:[.082,748,.33,.26,1.52], washi:[.102,372,.04,.33,2.61], binding:[.116,212,.34,.29,2.26],
   drift:[.66,78,0,.26,1.6],depthBed:[.76,66,.06,.13,2],washIn:[.42,89,.08,.31,1.5],bubble:[.12,630,.15,.12,2],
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
   const rub=k==='suede'||k==='washi'||k==='blades';
   const card=k==='card'||k==='felt';
   const cutoff=k==='suede'?.082:k==='felt'?.22:k==='blades'?.68:.39;
   let lp=0,hp=0,cook=0;
   for(let i=0;i<N;i++){
     const t=i/32000,u=t/len,r=Math.random()*2-1;
     lp+=cutoff*(r-lp);hp+=(k==='suede'?.024:.095)*(lp-hp);
     if(rub){
       // Transient grain clusters pass under the finger. Paper opens in little bursts.
       const speed=k==='washi'?61:32;
       const fibre=.77+.14*Math.sin(speed*6.28*t)+.09*Math.sin(2030*t);
       const edge=k==='suede'?hp*1.85:(lp-hp)*.88+r*.065;
       const resonance=Math.sin(6.2831853*hz*t*(1-.14*u))*tone;
       f[i]=fibre*Math.sin(Math.PI*u)**1.35*(resonance+noise*edge);
       continue
     }
     const a=6.2831853*hz*t*(k==='spring'?1-.35*u:1);
     const body=Math.sin(a)+.55*Math.sin(a*ratio+.1)+.33*Math.sin(a*3.98+.04);
     const texture=(lp-hp)*1.65+hp*1.23+r*.142;
     if(k==='vinyl'&&Math.random()<.002)cook=Math.random()*.34;
     cook*=.87;
     const decay=Math.exp(-u*(k==='join'?6.1:9.1));
     const impact=Math.min(1,t*1800)*(body*tone*decay*.68+texture*noise*Math.exp(-u*5));
     // The hinge returns a second, much smaller shock through the leaf.
     const hinge=card&&t>.006?(lp*.22+.064*Math.sin(a*.52))*Math.exp(-140*(t-.006)):0;
     f[i]=Math.tanh(impact+hinge+(1-u)*(cook+texture*(k==='vinyl'?.044:k==='slide'||k==='twill'?.12:0)));
   }
   for(let i=0;i<48;i++)f[N-1-i]*=i/48;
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
  v.disconnect=()=>{clearTimeout(v.cleanup);voices.delete(v);src.onended=null;src.disconnect();vol.disconnect();pan?.disconnect()};
  voices.add(v);src.onended=v.disconnect;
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
  if(muted)return;
  if(k==='zipper'){if(!muted)zipMotion(p,dt,held);return}
  const prev=last?.k===k?last:null;
  last={k,p,seated};
  if(!audible())return;
  if(k==='turntable'){
    if(!samples.drop)return;
    if(prev?.seated&&!seated)play('pin2',.45,.18,.73,false,k);
    if(seated!==prev?.seated||seated&&!voices.has(layers.get('groove')))record(seated);
    return
  }
  if(!prev||!samples.iris)return;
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
   const layer=LAYERS[owner+':'+key];
   if(layer)click(layer[0],layer[1]*Math.min(1.2,strength),pan);
   if(owner==='pendants'){
     if(key==='join'||key==='break')foley(owner,key==='join'?'on':'off',.62+.38*Math.min(1,strength),pan);
     return
   }
   if(owner==='valley')return valleyTouch(key,strength,pan);
   if(materials.has(owner))return material(owner,key,strength,pan,pitch,vibrate);
   if(owner==='zipper'&&samples.co1){
     if(motion.matches)take('hardware',.16,pan,1.23);else if(key==='stop')zipStop(pan);
     return
   }
   if(owner==='turntable'&&samples.drop){
     const hit=(k,l,r)=>play(k,strength*l,pan,r*(.975+Math.random()*.05),false,owner);
     if(key==='vinyl'){hit('drop',.57,.84);hit('pin1',.23,.76)}
     if(key==='seat'){hit('clack',.76,.77);hit('ping',.27,1.4)}
     return
   }
   if(owner==='lens'&&samples.iris&&!motion.matches)return;
   try{play(struck(key),Math.min(1.36,strength),pan,pitch*(.973+.054*Math.random()),false,owner)}
   catch{/* A failed audio device must never interrupt movement. */}
 }
 // Small recorded clicks (Josh Comeau's Button Sounds, MIT) layered under the switches' own sounds and on the page controls.
 // Several takes each, picked at random so a repeated click never sounds the same.
 function click(name,level=.4,pan=0){
   if(!audible()||!CLICKS[name])return;
   try{play(pick('k_'+name+'_',CLICKS[name]),level,pan,.985+Math.random()*.03,false,'ui')}catch{}
 }
 // Recorded parts for the switches in audio/<slug>.json. Each part has several takes ('slug/part.0', 'slug/part.1').
 // Built beside the locked clicks: nothing here touches CLICKS, LAYERS or click().
 const takes=new Map(),drones=new Map();
 function takeCount(id){
   let n=takes.get(id);
   if(!n){n=0;while(samples[id+'.'+n])n++;if(n)takes.set(id,n)}
   return n
 }
 function foley(owner,part,level=.5,pan=0,pitch=1,touch=0){
   if(touch)pulse(touch,Array.isArray(touch)||touch>=10);
   if(!audible()||ctx.state!=='running'||selected?.s.model!==owner)return;
   const id=owner+'/'+part,n=takeCount(id);
   if(!n)return;
   play(n>1?pick(id+'.',n):id+'.0',Math.min(1.1,level),Math.max(-.7,Math.min(.7,pan)),pitch*(.975+.05*Math.random()),false,owner)
 }
 // A continuous part. The mechanism asks for it on every frame; when it stops asking, the sound fades on the audio clock.
 function drone(owner,part,level,rate=1,pan=0){
   if(!audible()||ctx.state!=='running'||selected?.s.model!==owner||level<.002)return;
   const id=owner+'/'+part+'.0',t=ctx.currentTime;
   if(!samples[id])return;
   let d=drones.get(id);
   if(!d||!voices.has(d.v)){
     const v=play(id,1,pan,rate,true,owner);
     if(!v)return;
     d={v};drones.set(id,d)
   }
   const p=d.v.vol.gain;
   gate(p,t);p.setTargetAtTime(level,t,.045);p.setTargetAtTime(0,t+.14,.07);
   target(d.v.src.playbackRate,rate,.05);
   if(d.v.pan)target(d.v.pan.pan,pan,.04);
   clearTimeout(d.stop);
   d.stop=setTimeout(()=>{retire(d.v,.05);drones.delete(id)},700)
 }
 // Paper Valley. Cut paper on the switch, a lakeside around it: birds and small water by day, crickets and an owl by night.
 const vale={p:null,until:0,owl:0,level:0};
 function valleyTouch(key,strength,pan){
   if(!audible()||ctx.state!=='running'||selected?.s.model!=='valley')return;
   if(key==='unseat')return foley('valley','a-touch',1,pan);
   if(key!=='porcelain')return;
   const night=motion.matches?selected.value<.5:pan>0,t=ctx.currentTime;
   for(const l of ['a','c'])foley('valley',l+(night?'-on':'-off'),.707*(.8+.25*Math.min(1,strength)),pan);
   vale.until=t+7;
   if(night&&t>vale.owl){
     vale.owl=t+9;
     play('valley/c-owl.'+Math.floor(Math.random()*takeCount('valley/c-owl')),1,.34,.97+.05*Math.random(),false,'valley',1.1)
   }
 }
 function valleyFrame(p,dt){
   const old=vale.p,t=ctx?.currentTime||0;vale.p=p;
   if(old===null||!audible()||ctx.state!=='running'||motion.matches)return;
   const d=p-old,spd=Math.abs(d)/Math.max(.001,dt);
   if(spd>.015&&Math.abs(d)<.5&&p>.003&&p<.997){
     const a=Math.min(1,spd/3);
     drone('valley','a-slide',(.12+.88*Math.sqrt(a))*.9,.86+.24*a,(p-.5)*.57);
     vale.until=Math.max(vale.until,t+4)
   }
   // The place lingers for a few seconds after the sun stops, then goes quiet.
   if(t<vale.until){
     const l=Math.min(1,(vale.until-t)/3),x=Math.min(1,Math.max(0,(p-.3)/.6)),k=x*x*(3-2*x);
     vale.level+=(l-vale.level)*Math.min(1,dt*(l>vale.level?2.2:6));
     drone('valley','c-day',vale.level*Math.cos(k*Math.PI/2),1,-.2);
     drone('valley','c-night',vale.level*Math.sin(k*Math.PI/2),1,.2)
   }else vale.level=0
 }
 // The cabin around Window Seat. A quiet bed that opens up with the shade, and one small event at a time.
 const cabin={open:1,beds:null,next:0,last:'',timer:0};
 const EVENTS={ding:3,belt:2,cup:2,page:2,murmur:3,crew:1,bump:1};
 function cabinTick(){
   const here=audible()&&ctx.state==='running'&&selected?.s.model==='windowSeat'&&takeCount('cabin/low');
   if(!here){
     if(cabin.beds){for(const v of voices)if(v.owner==='cabin')retire(v,.9);cabin.beds=null}
     return
   }
   const t=ctx.currentTime,open=Math.min(1,Math.max(0,cabin.open));
   if(!cabin.beds||!voices.has(cabin.beds.low)){
     cabin.beds={low:play('cabin/low.0',1,0,1,true,'cabin'),air:takeCount('cabin/air')?play('cabin/air.0',1,0,1,true,'cabin'):null};
     cabin.next=t+5+4*Math.random();cabin.last=''
   }
   if(cabin.beds.low)target(cabin.beds.low.vol.gain,.44+.08*open,.7);
   if(cabin.beds.air)target(cabin.beds.air.vol.gain,.07+.24*open,.35);
   if(t<cabin.next)return;
   const pool=Object.keys(EVENTS).filter(k=>k!==cabin.last&&takeCount('cabin/'+k));
   let n=pool.reduce((s,k)=>s+EVENTS[k],0)*Math.random(),pickd=pool[0];
   for(const k of pool){n-=EVENTS[k];if(n<=0){pickd=k;break}}
   const c=takeCount('cabin/'+pickd),v=play('cabin/'+pickd+'.'+Math.floor(Math.random()*c),1,pickd==='ding'||pickd==='bump'?0:(Math.random()-.5)*.9,.98+.04*Math.random(),false,'cabin');
   if(v)v.lock=true;
   cabin.last=pickd;cabin.next=t+(v?.src.buffer.duration||0)+12+13*Math.random()
 }
 return {foley,drone,click,setGrid(v){gridQuiet=!!v;if(gridQuiet)silence()},arm,foleyFrame,measure,journey,prepare,follow(...args){try{follow(...args)}catch{}},zipTap(...args){try{zipTap(...args)}catch{}},unlock,hide,contact,bead,latch,bubble,flow,wall,silence,quietWater}
})();

const images=new Map(),active=new Set(),queue=new Map(),controllers=new Map(),residents=new Set(),resting=new Set();
let selected=null,speed=1,clean=false,scheduled=0,nextTimer=0;
function acquire(k){
 let a=images.get(k);
 if(!a){
  const im=new Image();im.src=k;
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

const response=(dt,rate)=>-Math.expm1(-dt*rate);
const snap=(x,target,rate,h,eps=.0001)=>abs(x-target)<eps?target:mix(x,target,response(h,rate));
// Rasterize the broad pools of studio light once, independently from the moving object.
const field=tile.querySelector('.field'),backlight=field.getContext('2d',{alpha:false});
let room=null,wall=[],lastLevel=-1;
function surroundings(s,v,p){
 const amber=s.twilight?pow(max(0,sin(PI*clamp(p))),4):0;
 if(room!==kind){
  room=kind;lastLevel=-1;
  const live=c;
  wall=[0,1,2].slice(0,s.twilight?3:2).map(n=>{
   const el=buffer(640,424);
   c=el.getContext('2d',{alpha:false});
   if(n===0&&s.darkRoom){
    rect(0,0,640,424,rad(242,184,420,'#31303a','#181a23','#0c1018'))
   }else if(n===1){
    rect(0,0,640,424,rad(281,150,408,'#'+s.glow,'#'+s.night));
    rect(0,0,640,424,grad(0,0,512,424,'#a4b2ff08','#0604071a'))
   }else if(n===2){
    rect(0,0,640,424,rad(290,156,428,'#ffefcf','#f8c88e','#c47a68'))
   }else{
    rect(0,0,640,424,'#'+s.day);
    rect(0,0,640,424,rad(137,67,511,'#fffef6b8','#fff9e100'));
    rect(0,0,640,424,grad(0,0,640,424,'#77543304','#fff8eb00','#532d0417'));
    const cast=s.cast;
    glow(314,s.castY||196,s.castSize||286,cast,.75)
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
function scalarSpring(h,k,target=goal,damp=s.damping){
 velocity+=((target-pos)*k*k-2*damp*k*velocity)*h;pos+=velocity*h;
 if(pos<0||pos>1){pos=clamp(pos);velocity*=-.065}
 if(abs(pos-target)<.00025&&abs(velocity)<.003){pos=target;velocity=0}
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

 // Drawing operations are bound to this canvas. Only the solver's coordinates are writable.
 // Pendants draw past the stage, up to the ceiling, on a taller canvas (as in the craft build).
 let ext=0,ceiling=-9;
 const mechanism=s.create({
  PI, TAU, abs, box, buffer, cache, clamp, color, cos, defaults, dot, ease, effects, fade, fill, floor, foot, gleam, gloss, glow, grad, grain, ground, group, horiz, item, line, lit, max, metal, min, mix, motion, oval, part, parts, path, plinth, poly, pow, rad, ramp, rect, rnd, round, s, scalarSpring, scope, shadow, sin, snap, sqrt, stage, stamp, star, state, stroke, thumb, tile, track, unshadow, vert, wake, write,
  get c(){return c}, set c(v){c=v},
  get ext(){return ext},
  get ceiling(){return ceiling},
  get dpr(){return dpr}, set dpr(v){dpr=v},
  get hoverX(){return hoverX},
  get hoverY(){return hoverY},
  get hover(){return hover},
  get press(){return press},
  get velocity(){return velocity}, set velocity(v){velocity=v},
  get raw(){return raw}, set raw(v){raw=v},
  get down(){return down},
  get goal(){return goal},
  get pos(){return pos}, set pos(v){pos=v},
  get clock(){return clock},
  get visible(){return visible},
  get selected(){return selected},
  get fx(){return fx},
  get fy(){return fy},
  get hot(){return hot},
  get speed(){return speed}
 });
function frame(time){
 if(disposed||!ready||!stage.offsetWidth)return;
 const dt=last?clamp((time-last)*.001,.001,.048):1/60;last=time;
 const reduce=motion.matches;

 if(reduce){
  if(!down?.moved)pos=goal;

  velocity=press=hover=hoverX=hoverY=0;mechanism.reset(pos)
 }else{
  clock+=dt*speed;
  hoverX=snap(hoverX,fx,15,dt);hoverY=snap(hoverY,fy,15,dt);hover=snap(hover,hot,15,dt);
  press=snap(press,+!!down,down?39:20,dt);
  if(down?.moved&&performance.now()-down.sample>55)velocity=snap(velocity,0,31,dt,.001);

  const direct=down&&s.direct;
  const dtBody=(direct||s.physical&&down&&(down.moved||s.multi))?dt:dt*speed;
  let n=Math.ceil(dtBody*(s.physical?240:150)),h=dtBody/n;
  while(n--)mechanism.step(h,direct);
 }
 raw=clamp(pos,-(s.overtravel||0),1+(s.overtravel||0));
 const v=mechanism.light();
 const latePaper=s.model==='valley';
 if(selected===item&&visible&&!latePaper){effects.journey(s.model,clamp(raw),dt,down?.moved,v);mechanism.soundFrame?.(dt)}
 if(!reduce&&s.tilt){
  const tilt=s.tilt;
  art.style.transform='rotateX('+(-hoverY*tilt).toFixed(3)+'deg) rotateY('+(hoverX*tilt).toFixed(3)+'deg) scale('+(1-press*.006).toFixed(4)+')'
 }else art.style.transform='';
 if(abs(v-prevt)>.0003||dirty||pos===goal&&prevt!==v){
  if((v>.47)!==(prevt>.47)||dirty){const dark=!!s.darkRoom||v>.47;root.toggleAttribute('data-dark',dark);if(selected===item)setInk(dark)}
  prevt=v
 }
 surroundings(s,v,raw);
 paint();dirty=false;
 if(selected===item&&visible)effects.foleyFrame(s.model,clamp(raw),dt,down?.moved,mechanism.audioPose);
 if(latePaper&&selected===item&&visible)effects.journey(s.model,clamp(raw),dt,down?.moved,v);
 if(reduce)return;

 mechanism.scheduleNext()
}
function toggle(){if(!down&&ready){effects.arm(s.model,clamp(pos),mechanism.audioPose);mechanism.pressButton()}}
function point(e,r=stage.getBoundingClientRect()){return {x:(e.clientX-r.left)*1000/r.width,y:(e.clientY-r.top)*600/r.height}}
sw.addEventListener('pointerdown',startGrip);
const fingers=new Map();
function startGrip(e){
 if((down&&!s.multi)||early||e.button!==0||fingers.has(e.pointerId))return;
 if(!ready){
       early={id:e.pointerId,x:e.clientX,y:e.clientY};
       try{sw.setPointerCapture(e.pointerId)}catch{} return
    }
 if(!visible)show(true);
 early=null;const rect=stage.getBoundingClientRect(),q=point(e,rect);
 const hand={id:e.pointerId,x:q.x,y:q.y,start:clamp(pos),was:goal,moved:false,prev:clamp(pos),ts:e.timeStamp,
  lateral:0,
  clientX:e.clientX,clientY:e.clientY,sign:0};
 const prior=down;
 down=hand;
 effects.prepare(s.model);
 if(mechanism.begin(q,hand)===false){down=prior;return}
 if(!prior)effects.arm(s.model,clamp(pos),mechanism.audioPose);
 fingers.set(hand.id,hand);
 if(prior)down=prior;
 try{sw.setPointerCapture(e.pointerId)}catch{}
 dirty=true;wake()
}
function moveHand(e){
 const grip=fingers.get(e.pointerId);
 if(down&&!grip)return;
 const q=point(e);
 if(!motion.matches){
  fx=clamp((q.x-500)/375,-1,1);fy=clamp((q.y-300)/175,-1,1);hot=1;
  mechanism.pointOver(q,e)
 }
 if(grip){
  const d=grip,dx=q.x-d.x,dy=q.y-d.y,age=max(.004,(e.timeStamp-d.ts)/1000);
  const slop=e.pointerType==='touch'?6:3;
  if(!d.moved&&Math.hypot(e.clientX-d.clientX,e.clientY-d.clientY)<slop){wake();return}
  d.moved=true;d.sample=performance.now();
  mechanism.drag(d,q,dx,dy,age);
  d.ts=e.timeStamp
 }
 dirty=true;wake()
}
sw.addEventListener('pointermove',moveHand);
function up(e,cancel=false){
 const d=fingers.get(e.pointerId);
 if(!d)return;
 fingers.delete(d.id);down=fingers.values().next().value||null;
 if(sw.hasPointerCapture(d.id))sw.releasePointerCapture(d.id);
 hot=!cancel&&e.pointerType==='mouse'&&sw.matches(':hover')?1:0;if(!hot)fx=fy=0;

 if(cancel&&!down&&["valley","flap","fan","lamp","windowSeat","television","toast","pendants"].includes(s.model))effects.silence(s.model);
 if(cancel||d.moved||d.tripped||d.paired)mechanism.release(d,cancel,e.timeStamp-d.ts<86);
 else {
  mechanism.end?.(d);
  if(selected)toggle();else openTile(item)
 }
 wake()
}
function cancelGrip(){for(const pointerId of [...fingers.keys()])up({pointerId},true)}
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

 const draw=mechanism.draw;
 function paint(){
  const sy=art.height/(600+2*ext);c.setTransform(art.width/1000,0,0,sy,0,ext*sy);defaults();c.clearRect(0,-ext,1000,600+2*ext);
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
  if(s.tall){
   ext=max(0,Math.ceil(((tile.clientHeight||600)*500/w)-300));
   const tight=selected===item&&phone&&!clean&&W<H;
   ceiling=-ext+(tight?min(ext+35,((parseFloat(solo.style.getPropertyValue('--top'))||50)+92)*1000/w):-9);
   art.style.position='absolute';art.style.top=-ext/6+'%';art.style.height=(600+2*ext)/6+'%';
  }
  const canvasH=round((600+2*ext)*target);
  if(art.width!==aim||art.height!==canvasH){
   dpr=target;art.width=aim;art.height=canvasH;
   c=art.getContext('2d');cache.clear();dirty=true;prevt=-1
  }
  if(visible||!item.painted||dirty){frame(performance.now());item.painted=true;if(item.ready&&document.documentElement.hasAttribute("data-starting"))startup.painted(item)}
 }
 function show(yes){
  if(visible===yes)return;
  visible=yes;last=0;
  if(yes){active.add(item);dirty=true;wake()}
  else{

   active.delete(item);cancelGrip();hot=fx=fy=0;mechanism.hide();
   queue.delete(frame)
  }
 }
 function blur(){
   mechanism.blur();
   early=null;cancelGrip();hot=fx=fy=last=0;dirty=true;wake()
 }
 function dispose(){
  show(false);disposed=true;queue.delete(frame);cache.clear();
  for(const url of Object.values(s.assets))release(url);
  sw.removeEventListener('pointerdown',startGrip);
  sw.removeEventListener('pointermove',moveHand);
  sw.onpointerup=sw.onpointercancel=sw.onlostpointercapture=sw.onpointerleave=sw.onpointerenter=sw.onclick=null;
  art.width=art.height=field.width=field.height=1;
  art.style.transform='';item.painted=item.ready=false;wall=[];item.fallback()
 }

 raw=pos;mechanism.reset(pos);
 const waits=Object.entries(s.assets).map(([k,url])=>{const a=acquire(url);parts[k]=a.im;return a.ready});
 const fonts=Promise.all(s.fonts.map(font=>document.fonts.load(font).catch(()=>[])));
 Promise.all([...waits,fonts]).then(()=>{
  if(disposed)return;
  delete tile.dataset.error;sw.removeAttribute("title");field.width=640;field.height=424;ready=true;size();
  item.ready=true;item.preview?.remove();item.preview=null;

  saveResources();
  if(item.painted)startup.painted(item);
  if(clickPending){clickPending=false;toggle()}
 }).catch(e=>{
  if(disposed)return;
  // Decoding may be retried locally. A broken active renderer cannot recover in place.

  if(ready){recoverSwitch(e);return}
  queue.delete(frame);ready=false;
  item.preview?.remove();
  unavailable(tile,s.name,()=>{item.release();item.update();focus(item.sw)});
  sw.hidden=true;
  startup.painted(item)
 });
 return {size,show,dispose,blur,quiet:mechanism.quiet,cancelGrip,dragging:()=>!!down||!!early,pressButton:()=>ready?toggle():(clickPending=!clickPending),wake}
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
  if(rail.run&&!rail.run.inked&&rail.run.a===selected){rail.run.ink=dark;return}
  solo.toggleAttribute('data-dark',dark);
  if(selected)$('meta[name="theme-color"]').content='#'+(dark?selected.s.night:selected.s.day);
}
const pathFor=it=>it?'#/toggle/'+it.s.slug:'#/all';
const clampTo=(v,a,b)=>Math.max(a,Math.min(b,v));
const held=()=>[...active].some(it=>it.engine?.dragging());
let phone=false,W=0,H=0,columns=4,row=0,edge=0,reserve=0,cy=0,scrollY0=0;
let lastHero=null,anchor=null,swipe=null,frameHandle=0,transition=null;
const taps=new Map();

function register(entry,index){

  const [slug,name]=entry,s={slug,name};
  if(!/^[a-z0-9-]+$/.test(slug)||lookup.has(slug))throw Error('Invalid switch');
  const slot=document.createElement('div');
  slot.className='slot';slot.setAttribute('role','listitem');
  gallery.append(slot);
  const it={s,index,slot,value:poses.get(s.slug)??s.start??0,engine:null,ready:false,painted:false,

    async load(){
      if(s.create)return;
      const unit=await import(modules[s.slug]+'?v='+edition);
      if(unit.spec.slug!==slug||!unit.spec.bounds||!unit.spec.assets||!unit.spec.face||!unit.spec.span)
        throw Error('Incomplete switch '+slug);
      Object.assign(s,unit.spec,{create:unit.create});
      this.value=poses.get(slug)??s.start??0;
    },
    mount(){
      if(this.tile)return;
      const tile=$('#item').content.firstElementChild.cloneNode(true);
      const stage=tile.querySelector('.stage'),art=tile.querySelector('.art');
      const sw=tile.querySelector('.switch'),link=tile.querySelector('.open');
      tile.dataset.slug=s.slug;

      if(!selected||this.peek){
      const preview=new Image();preview.className='poster';preview.alt='';preview.setAttribute('aria-hidden','true');
       preview.src=posters[s.slug][this.value]+'?v='+edition;
       preview.onerror=()=>preview.remove();
       art.before(preview);this.preview=preview;
      }
      const [x,y,w,h,r]=s.bounds;
      Object.assign(sw.style,{left:(x-w/2)/10+'%',top:(y-h/2)/6+'%',width:w/10+'%',height:h/6+'%',
        borderRadius:r/w*100+'% / '+r/h*100+'%'});
      sw.style.setProperty('--cursor',s.cursor);
      sw.setAttribute('aria-label',s.name+', '+s.label);
      link.href=pathFor(this);link.setAttribute('aria-label','Open '+s.name);
      link.draggable=false;
      link.onclick=e=>{e.preventDefault();if(e.detail===0)openTile(it)};

      if(s.stageClass)stage.classList.add(s.stageClass);
      if(s.multi)sw.style.touchAction='none';
      if(s.physical)tile.classList.add('newSwitch');
      if(s.grip){
        const [a,b,g,j]=s.grip;
        this.grip=document.createElement('span');this.grip.className='grip';
        this.grip.setAttribute('aria-hidden','true');
        Object.assign(this.grip.style,{left:((a-x)/w+.5)*100+'%',top:((b-y)/h+.5)*100+'%',
          width:g/w*100+'%',height:j/h*100+'%',borderRadius:s.roundGrip?'50%':'20%'});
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

      if(s.handleY)this.grip.style.top=((s.handleY[0]-s.handleY[1]*this.value-s.bounds[1])/s.bounds[3]+.5)*100+'%';
    },
    fallback(){
      const dark=!!s.darkRoom||(s.bright?!this.value:!!this.value);
      this.tile.style.setProperty('--paint','#'+(dark?s.night:s.day));
      this.tile.toggleAttribute('data-dark',dark);
    },
    layout(big=this===selected){
      const [,y,w,h]=s.bounds;
      let span,center;
      if(big){
        if(clean){
          span=Math.min((W-24)*1000/w,H*.93*1000/(h+27),phone?Infinity:W*1.12);
        }else if(phone){
          span=Math.min((W-Math.max(20,W*.066))*s.phone*1000/w,
            Math.max(60,2*Math.min(cy-reserve,H-cy-reserve))*1000/(h+(s.hanging?42:24)));
          if(W>H&&s.landscape)span*=s.landscape/s.phone;
          if(W>H&&s.hanging)span=Math.min(span,H*1.18);
        }else{
          // The locked board was captured on a 1440 x 900 stage.
          span=Math.min(s.span*W/1440,(W-2*edge)*1000/w,
            Math.max(60,H-2*reserve)*1000/(h+(s.hanging?42:24)));
        }
        center=cy-(phone?y-300:0)*span/1000;
      }else{
        span=Math.min(W/columns*s.cell*1000/w,row*.81*1000/(h+24));
        center=row*.5-(y-300)*span/1000;
      }
      this.tile.style.removeProperty('--header-limit');
      this.stage.style.setProperty('--stage-top',(center-span*.3)+'px');
      this.stage.style.width=span+'px';this.stage.style.top=center+'px';
      this.span=span;
      this.engine?.size();
    },
    // On stage as a still picture, before the switch itself is drawn.
    place(){
      this.peek=true;this.mount();this.peek=false;
      if(this.tile.parentElement!==soloStage)soloStage.append(this.tile);
      this.describe();this.layout(true);
      // A press that lands before the switch is drawn is kept, not lost.
      this.early=false;this.sw.onclick=()=>this.press()
    },
    press(){if(this.engine)this.engine.pressButton();else this.early=!this.early},
    update(visible=true){

      if(!s.create){
        if(this.loading)return;
        this.loading=true;
        this.load().then(()=>{
          this.loading=false;
          if(!selected)gridWindow()
        }).catch(error=>{
          this.loading=false;
          if(!selected){
            const message=unavailable(slot,name,()=>location.reload());
            if(pendingFocus?.tile===this&&document.activeElement===pendingFocus.from)focus(message);
            startup.painted(this)
          }
        });
        return;
      }
      this.mount();
      const parent=this===selected?soloStage:slot;
      if(this.tile.parentElement!==parent)parent.append(this.tile);
      this.describe();this.layout();
      if(!this.engine)this.engine=boot(this);
      this.engine.show(visible);
      if(!selected&&pendingFocus?.tile===this){
        const {from,part}=pendingFocus;
        pendingFocus=null;
        if(document.activeElement===from)focus(this[part]);
      }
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
const adjacent=(it,d)=>items[(it.index+d+items.length)%items.length];
function metrics(){
  W=safe.clientWidth;H=safe.clientHeight;
  // Phones, and touch tablets held upright, share the compact layout.
  phone=(coarse.matches||navigator.maxTouchPoints>0)&&(Math.min(W,H)<=600||W<H&&W<=1100);
  const land=W>H,css=getComputedStyle(safe);
  const inset=n=>parseFloat(css.getPropertyValue('--s'+n))||0;
  const [t,b,l,r]=['t','b','l','r'].map(inset);
  cy=(H+t-b)*.5-(phone&&!land?31:0); // Upright phones make room for the rocker.
  const pad=land?Math.max(26,Math.max(l,r)+10):clampTo(W*.055,16,27);
  const top=Math.max(t+24,land?Math.min(35,H*.106):clampTo(H*.061,36,52));
  const bottom=Math.max(b+23,land?Math.min(34,H*.105):clampTo(H*.063,38,56));
  const title=land?clampTo(H*.073,20,28):clampTo(W*.074,24,32);
  solo.classList.toggle('phone',phone);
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
  const first=Math.max(0,start), end=Math.min(items.length,stop);
  // Acquire the incoming window before dropping shared image references.
  for(let n=first;n<end;n++){
    const it=items[n],visible=n>=start&&n<stop||!!it.engine?.dragging();
    if(!it.slot.querySelector('.unavailable')&&(relayout||!it.engine))it.update(visible);
    else it.engine?.show(visible);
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
let pendingFocus=null;
function focusCell(tile,part='link'){
  // A new row can still be importing. Wait for the destination, and never steal focus back.
  pendingFocus={tile,part,from:document.activeElement};
  ensureRow(tile);gridWindow();
  if(tile[part]){pendingFocus=null;focus(tile[part])}
}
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

// Moving between switches. Each switch rides a rail: the one leaving and the one arriving share a single spring,
// so a tap, a flick and an interrupted move all carry their speed on. The spring is solved up front and handed to the
// compositor as keyframes, which keeps it smooth while the arriving switch is being drawn for the first time.
const rail={run:null,guest:null,hand:null,warmed:new Map(),
  span:()=>W*(phone?1.1:.86),
  at(x,v,t){
    const w=13.4,z=.8,k=z*w,q=w*Math.sqrt(1-z*z),b=(v+k*x)/q,e=Math.exp(-k*t),c=Math.cos(q*t),s=Math.sin(q*t);
    return [e*(x*c+b*s),e*((b*q-k*x)*c-(x*q+k*b)*s)]
  },
  pose(it,x,v=0){
    const S=this.span(),t=clampTo(x/S,-1.3,1.3),base='translate(-50%,-50%) translateX('+x.toFixed(2)+'px) ',kind=it.s.stageClass;
    if(kind==='jackLead')return base;
    // Anything on a cord swings from its ceiling mount. Everything else turns away like a page of a display case.
    if(kind==='cord'||kind==='pair')return base+'translateY(-90%) rotate('+clampTo(v/S*1.35,-9,9).toFixed(3)+'deg) translateY(90%)';
    return base+'perspective(1300px) rotateY('+(-30*t).toFixed(3)+'deg) scale('+(1-.15*Math.abs(t)).toFixed(4)+')'
  },
  // a settles at rest. b stays one span behind it, on the side a came from, and is let go at the end.
  start(a,b,d,x,v=0){
    const S=this.span(),T=.72,N=48,A=[],B=[];
    for(let i=0;i<=N;i++){
      const [o,u]=i===N?[0,0]:this.at(x,v,T*i/N);
      A.push({transform:this.pose(a,o,u)});B.push({transform:this.pose(b,o-d*S,u)})
    }
    const time={duration:T*1000/speed,fill:'both',easing:'linear'},run=this.run={a,b,d,x,v,T,rate:speed,t0:performance.now(),done:false,faded:false};
    a.tile.classList.add('moving');b.tile.classList.add('moving');b.tile.inert=true;
    soloStage.style.background=b.tile.style.getPropertyValue('--paint');
    run.anims=[a.stage.animate(A,time),b.stage.animate(B,time)];
    if(a.tile.classList.contains('arriving')){
      // The new room's colour starts at once. Its light and texture follow when the switch has painted them.
      run.anims.push(a.tile.animate([{opacity:0},{opacity:1}],{duration:400/speed,delay:40/speed,easing:'cubic-bezier(.4,0,.2,1)',fill:'both',pseudoElement:'::before'}));
      run.ink=!!a.s.darkRoom||(a.s.bright?!a.value:!!a.value)
    }else run.inked=true;
    solo.classList.add('gliding');
    const watch=()=>{
      if(this.run!==run)return;
      const age=(performance.now()-run.t0)*run.rate/1000;
      if(!run.faded&&(a.ready||a.tile.querySelector('.unavailable'))){
        run.faded=true;run.lit=age;
        if(a.tile.classList.contains('arriving')){
          a.tile.classList.remove('arriving');
          run.anims.push(a.tile.querySelector('.field').animate([{opacity:0},{opacity:1}],{duration:360/speed,easing:'cubic-bezier(.4,0,.2,1)',fill:'backwards'}))
        }
      }
      // Text and logo change once the new room is half in, so they are never dark on dark.
      if(!run.inked&&age>=.13){run.inked=true;setInk(run.ink)}
      if(age>=T&&run.faded&&age>=run.lit+.36||age>6)this.end();else requestAnimationFrame(watch)
    };
    requestAnimationFrame(watch)
  },
  // Stop where we are. Returns the offset and speed of the switch that was arriving.
  take(){
    const run=this.run;if(!run)return [0,0];
    this.run=null;if(!run.inked&&run.a===selected)setInk(run.ink);
    const now=this.at(run.x,run.v,Math.min(run.T,(performance.now()-run.t0)*run.rate/1000));
    run.anims.forEach(m=>m.cancel());
    this.drop(run.b);
    run.a.tile?.classList.remove('moving','arriving');solo.classList.remove('gliding');soloStage.style.background='';
    return now
  },
  drop(it){if(it&&it!==selected)it.release()},
  end(){
    if(this.guest){this.drop(this.guest);this.guest=null}
    if(selected?.stage){selected.stage.style.transform='';if(!this.run)selected.tile.classList.remove('moving')}
    if(this.run){this.take();this.warm()}
  },
  drag(dx){
    const x=this.base+dx,d=x<0?1:-1,near=adjacent(selected,d),S=this.span();
    if(this.guest!==near){
      this.drop(this.guest);this.guest=null;
      if(near.s.create&&near!==selected){near.place();near.tile.classList.add('moving','arriving');near.tile.inert=true;this.guest=near}
    }
    const o=this.guest?x:x*.35;
    soloStage.style.background=selected.tile.style.getPropertyValue('--paint');selected.tile.classList.add('moving');
    selected.stage.style.transform=this.pose(selected,o);
    if(this.guest)this.guest.stage.style.transform=this.pose(this.guest,o+d*S);
    return [o,d]
  },
  drift(o,d,v){ // Let go too early: glide back.
    const g=this.guest;this.guest=null;selected.stage.style.transform='';
    if(g){g.stage.style.transform='';this.start(selected,g,-d,o,v)}
    else{
      selected.tile.classList.remove('moving');
      selected.stage.animate(Array.from({length:31},(_,i)=>({transform:this.pose(selected,i===30?0:this.at(o,v,.72*i/30)[0])})),{duration:720/speed})
    }
  },
  // Fetch the next-door switches ahead of time, so there is something to slide in.
  warm(){
    clearTimeout(this.later);
    this.later=setTimeout(()=>{
      if(!selected||navigator.connection?.saveData)return;
      const near=[adjacent(selected,1),adjacent(selected,-1)];
      for(const [it,urls] of this.warmed)if(!near.includes(it)&&it!==selected){urls.forEach(release);this.warmed.delete(it)}
      for(const it of near)it.load().then(()=>{
        if(this.warmed.has(it))return;
        const urls=Object.values(it.s.assets);this.warmed.set(it,urls);
        for(const url of urls)acquire(url).ready.catch(()=>{});
        for(const p of posters[it.s.slug])new Image().src=p+'?v='+edition;
        document.fonts.load('400 24px '+it.s.face).catch(()=>{})
      }).catch(()=>{})
    },260)
  }
};
// The browser tab wears the switch on screen. It waits for the move to settle, so browsing past does not load icons.
let tab;
function setTab(name,wait=0){
  clearTimeout(tab);
  tab=setTimeout(()=>{
    const now=tab,img=new Image();
    img.onload=()=>{
      if(now!==tab)return;
      const [icon,...rest]=document.querySelectorAll('link[rel="icon"]');
      rest.forEach(el=>el.remove());icon.removeAttribute('sizes');icon.type='image/png';icon.href=img.src
    };
    img.src='/brand/tabs/'+name+'.png?v='+edition
  },wait)
}
// The title turns over like the logo does: up for the next switch, down for the one before.
let turned;
function turnTitle(it,d,moving){
  const h=$('#name');turned?.();
  const was=moving?h.cloneNode(true):null;
  h.textContent=it.s.name;h.dataset.face=it.s.face;
  if(!was)return;
  was.removeAttribute('id');was.removeAttribute('aria-live');was.setAttribute('aria-hidden','true');was.className='was';h.before(was);
  const from=p=>'perspective(500px) translateY('+p*74+'%) rotateX('+-p*78+'deg)',rate=1/speed;
  const out=was.animate([{transform:from(0),opacity:1},{transform:from(-d),opacity:0}],{duration:170*rate,easing:'cubic-bezier(.4,0,.7,.4)',fill:'forwards'});
  const into=h.animate([{transform:from(d),opacity:0},{opacity:1,offset:.4},{transform:from(0),opacity:1}],{duration:520*rate,delay:90*rate,easing:'cubic-bezier(.2,1.12,.32,1)',fill:'backwards'});
  turned=()=>{turned=null;was.remove();into.cancel()};
  out.onfinish=()=>was.remove()
}
// The rocker. It tips under the finger, springs back past level, and a glint runs across it the way you are going.
const rocker=$('#rocker .paddle');
function tip(d){rocker.classList.toggle('left',d<0);rocker.classList.toggle('right',d>0)}
function rock(d){
  tip(d);clearTimeout(rock.t);rock.t=setTimeout(()=>tip(0),90);
  if(motion.matches||!phone)return;
  const [a,b]=d>0?['-110%','110%']:['110%','-110%'];
  rocker.animate([{transform:'translateX('+a+')',opacity:0},{opacity:1,offset:.35},{transform:'translateX('+b+')',opacity:0}],{duration:620,delay:60,easing:'cubic-bezier(.3,.6,.3,1)',pseudoElement:'::after'})
}
for(const [id,d] of [['#prev',-1],['#next',1]]){
  $(id).addEventListener('pointerdown',e=>{if(e.button===0){clearTimeout(rock.t);tip(d)}});
  for(const end of ['pointerup','pointercancel','pointerleave'])$(id).addEventListener(end,()=>tip(0))
}

let serial=0,opened=false;
function unavailable(host,name,retry){
 const button=document.createElement('button');button.className='unavailable';
 button.textContent=navigator.onLine?name+' could not load. Try again.':name+' is not saved offline. Try again when connected.';
 button.onclick=retry;host.append(button);return button
}
async function show(next,direction=0,initial=false){
  const ticket=++serial;
  pendingFocus=null;
  document.querySelectorAll('.away,.returnGrid').forEach(el=>el.remove());
  if(opened&&next===selected)return;
  resetInput();
  if(next&&!next.s.create){
   try{await next.load()}
   catch(error){
     if(ticket!==serial)return;
     if(navigator.onLine){recoverSwitch(error);return}
     startup.cancel();
     const message=unavailable(document.body,next.s.name,()=>location.reload());
     message.classList.add('away');message.focus();
     const back=document.createElement('a');back.className='returnGrid';back.textContent='All toggles';back.href='#/all';document.body.append(back);
     return
   }
  }
  if(ticket!==serial)return;
  document.querySelectorAll('.away,.returnGrid').forEach(el=>el.remove());
  initial=initial||!opened;opened=true;
  stopTransition();resetInput();effects.hide();
  const old=selected,keep=document.activeElement;
  const moving=!!(old&&next&&!initial&&!motion.matches);
  let ride=[0,0];
  if(moving){
    if(!direction){const n=(next.index-old.index+items.length)%items.length;direction=n<=items.length/2?1:-1}
    ride=rail.hand||rail.take();rail.hand=null;
    if(rail.guest!==next)rail.drop(rail.guest);
    rail.guest=null;
    old.stage.style.transform='';old.tile.classList.remove('moving')
  }else rail.end();
  const target=next||old;
  const source=target?.stage?.getBoundingClientRect();
  const rect=next?.slot.getBoundingClientRect();
  if(old&&!next&&clean)leaveFullscreen();
  if(!old&&!initial){scrollY0=collection.scrollTop;anchor=next}
  selected=next;
  effects.setGrid(!next);
  effects.prepare(next?.s.model);
  if(next){
    solo.hidden=false;
    if(initial||old||motion.matches)collection.hidden=true;
    lastHero=next;
    if(old){if(moving)old.engine?.show(false);else old.release()}
    // While moving, the ink waits for the arriving switch to paint its room.
    if(!moving)setInk(next.tile?next.tile.hasAttribute('data-dark'):next.s.bright?!next.value:!!next.value);
    $('.soundControls').hidden=!next.s.sound;

    openCard(false);
    turnTitle(next,direction,moving);
    document.title=next.s.name+' · Turn Me On';
    setTab(next.s.slug,moving?900/speed:0);
    for(const [el,d] of [[$('#prev'),-1],[$('#next'),1]]){
      const other=adjacent(next,d);
      el.href=pathFor(other);el.hidden=items.length<2;
      el.setAttribute('aria-label',(d===1?'Next':'Previous')+' toggle, '+other.s.name);
    }
    if(moving){
      next.place();next.tile.inert=false;next.stage.style.transform='';next.tile.classList.add('arriving');
      rail.start(next,old,direction,clampTo(ride[0],-rail.span()*.9,rail.span()*.9)+direction*rail.span(),ride[1]);
      rock(direction);
      const draw=()=>{if(selected!==next||next.engine)return;next.update();if(next.early){next.early=false;next.press()}};
      if(document.hidden)draw();else requestAnimationFrame(()=>requestAnimationFrame(draw))
    }else{next.update();rail.warm()}
    if(!old&&!initial&&!motion.matches&&source?.width){
      animateTile(next,rect,source,next.stage.getBoundingClientRect(),true);
    }
    if(!transition){
      collection.hidden=true;
      for(const it of [...residents])if(it!==next&&it!==rail.run?.b)it.release();
    }
    if(!initial&&keyed&&keep!==$('#prev')&&keep!==$('#next'))focus(next.sw);
  }else{
    document.title='All toggles · Turn Me On';
    setTab('all');
    collection.hidden=false;solo.hidden=true;
    collection.scrollTop=scrollY0;
    const back=anchor||old||items[0];
    ensureRow(back);
    gridWindow(true);
    if(old?.tile&&source?.width&&!motion.matches){
      const dest=old.slot.getBoundingClientRect();
      if(dest.bottom>0&&dest.y<H)animateTile(old,dest,source,old.stage.getBoundingClientRect(),false);
    }
    if(!initial&&keyed)focus(back.link);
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
// Focus follows navigation only for keyboard users. After a swipe or tap, Safari would
// otherwise draw the focus ring on the new switch. The live region still announces it.
var keyed=false;
addEventListener('keydown',()=>{keyed=true},true);
addEventListener('pointerdown',()=>{keyed=false},true);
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
// Page controls click softly when pressed (pointer) or activated from the keyboard.
{
  const sounds={'#prev':['soft',.3],'#next':['soft',.3],'#all':['key',.28],'#full':['key',.28],'#pace':['knob',.32],'.returnGrid':['key',.28]};
  const hit=(el,e)=>{for(const sel in sounds)if(el.closest(sel)){const [n,l]=sounds[sel];effects.click(n,l);return}};
  document.addEventListener('pointerdown',e=>{if(e.button===0)hit(e.target,e)},true);
  document.addEventListener('click',e=>{if(e.detail===0)hit(e.target,e)},true);
}
$('#pace').onclick=()=>{setSpeed(speed===1?.5:speed===.5?.25:1);live.textContent='Speed '+speed+'×'};

function immersive(value){
  effects.hide();clean=!!value&&!!selected;
  solo.classList.toggle('clean',clean);
  if(selected){
    selected.layout();
    if(clean&&keyed)focus(selected.sw);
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
  if(selected||e.button!==0||e.target.closest('.switch,.unavailable'))return;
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
  soloStage.addEventListener(type,e=>{if(swipe?.id===e.pointerId){const s=swipe;swipe=null;if(s.at)rail.drift(...s.at,0)}});
}
soloStage.addEventListener('pointerdown',e=>{
  if(!e.isPrimary||e.button!==0||held()||e.target.closest('.switch,.unavailable')){swipe=null;return}
  swipe={x:e.clientX,y:e.clientY,id:e.pointerId,t:e.timeStamp,trail:[]};
  try{soloStage.setPointerCapture(e.pointerId)}catch{}
});
// The switch follows the finger, with its neighbour coming in behind it.
soloStage.addEventListener('pointermove',e=>{
  const s=swipe;
  if(!s||s.id!==e.pointerId||s.still||clean||motion.matches)return;
  const dx=e.clientX-s.x,dy=e.clientY-s.y;
  if(!s.at){
    if(Math.hypot(dx,dy)<9)return;
    if(Math.abs(dx)<Math.abs(dy)*1.2){s.still=true;return}
    [rail.base]=rail.take();s.x+=Math.sign(dx)*9;effects.silence()
  }
  s.trail.push([e.timeStamp,e.clientX]);
  while(s.trail.length>2&&e.timeStamp-s.trail[0][0]>90)s.trail.shift();
  s.at=rail.drag(e.clientX-s.x)
});
soloStage.addEventListener('pointerup',e=>{
  if(!swipe||swipe.id!==e.pointerId)return;
  const s=swipe;swipe=null;
  const dx=e.clientX-s.x,dy=e.clientY-s.y;
  if(s.at){
    const [t,x]=s.trail[0],[o,d]=s.at,late=e.timeStamp-s.trail.at(-1)[0]>90;
    const v=late?0:clampTo((e.clientX-x)/Math.max(16,e.timeStamp-t)*1000,-3200,3200);
    if(v*d<-260||Math.abs(o)>W*.24&&v*d<120){rail.hand=[o,v];navigate(adjacent(selected,d),d)}
    else rail.drift(o,d,v);
    return
  }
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
    if(key==='tab'){
      const forward=!e.shiftKey&&e.target===item.sw;
      const back=e.shiftKey&&e.target===item.link;
      const dest=items[item.index+(forward?1:-1)];
      if((forward||back)&&dest){e.preventDefault();focusCell(dest,forward?'link':'sw')}
      return
    }
    if(key==='enter'){e.preventDefault();openTile(item)}
    if(key===' '||key==='t'){e.preventDefault();item.engine?.pressButton()}
    if(['arrowright','arrowleft','arrowdown','arrowup'].includes(key)){
      e.preventDefault();
      const d={arrowright:1,arrowleft:-1,arrowdown:columns,arrowup:-columns}[key];
      const dest=items[clampTo(item.index+d,0,items.length-1)];
      focusCell(dest);
    }
    return;
  }
  if(key==='arrowright'||key==='arrowleft'){e.preventDefault();browse(key==='arrowright'?1:-1)}
  else if(key==='f'){e.preventDefault();if(clean)leaveFullscreen();else enterFullscreen()}
  else if(key===' '||(key==='enter'&&e.target===document.body)){
    if(e.target.closest('#full,#pace'))return;
    e.preventDefault();selected.press();
  }
});
function resize(){
  rail.end();stopTransition();resetInput();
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

// Include reads that finished before the first controlling worker.
let saveTimer;
function saveResources(){
 if(!('serviceWorker' in navigator))return;
 clearTimeout(saveTimer);
 saveTimer=setTimeout(()=>{
  const urls=performance.getEntriesByType('resource').map(r=>r.name).filter(url=>url.startsWith(location.origin+'/')&&url.endsWith('?v='+edition));
  try{navigator.serviceWorker.ready.then(reg=>reg.active?.postMessage({edition,urls})).catch(()=>{})}catch{}
 },120)
}
addEventListener('switchready',saveResources);
// Who made this. The logo rolls over to the name once as the site opens. The signature under the switch name stays, and opens a card of links.
const card=$('#card'),signature=$('#signature');
function openCard(open){
 if(open){
  // The name takes the typeface of the switch on screen, sized to fill the card.
  const h=card.querySelector('h2'),face=getComputedStyle($('#name'));
  h.style.fontFamily=face.fontFamily;h.style.textTransform=face.textTransform;h.style.fontSize='33px';
  const box=getComputedStyle(card),room=card.clientWidth-parseFloat(box.paddingLeft)*2;
  h.style.width='max-content';h.style.fontSize=Math.min(38,33*room/h.offsetWidth)+'px';h.style.width=''
 }
 card.classList.toggle('shown',open);signature.setAttribute('aria-expanded',open)
}
{
 let rolling;
 const sign=()=>solo.classList.add('signed');
 const roll=ms=>{
  clearTimeout(rolling);solo.classList.add('credited');
  rolling=setTimeout(()=>{solo.classList.remove('credited');sign()},ms)
 };
 $('#maker').onclick=()=>roll(2400);
 signature.onclick=()=>openCard(!card.classList.contains('shown'));
 addEventListener('pointerdown',e=>{if(card.classList.contains('shown')&&!card.contains(e.target)&&!signature.contains(e.target))openCard(false)},true);
 addEventListener('keydown',e=>{
  if(e.key!=='Escape'||!card.classList.contains('shown'))return;
  e.stopImmediatePropagation();openCard(false);signature.focus({preventScroll:true})
 },true);
 addEventListener('switchready',()=>{
  solo.classList.add('entering');setTimeout(()=>solo.classList.remove('entering'),1100);
  if(motion.matches||solo.hidden){sign();return}
  document.fonts.load('400 20px Spot').catch(()=>{}).then(()=>{rolling=setTimeout(()=>solo.hidden?sign():roll(2800),1500)})
 },{once:true})
}
metrics();setSpeed(1);show(resolve(),0,true);
