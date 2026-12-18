// Pop Up
export const spec = {
  "cursor": "ns-resize",
  "physical": true,
  "model": "toast",
  "slug": "pop-up",
  "name": "Pop Up",
  "face": "Pop",
  "label": "Heating",
  "gesture": "push the lever down",
  "reverse": "lift the lever",
  "day": "f8d19d",
  "night": "371914",
  "glow": "a1491d",
  "cast": "#ffc37654",
  "bounds": [
    500,
    302,
    440,
    495,
    76
  ],
  "grip": [
    627,
    381,
    135,
    225
  ],
  "assets": {
    "mint": "/images/pop-up/mint.56232397d7.webp?v=r18i",
    "knob": "/images/pop-up/knob.d6437e0ebe.webp?v=r18i",
    "slice0": "/images/pop-up/slice0.f79885c36b.webp?v=r18i",
    "slice1": "/images/pop-up/slice1.4c31b8f837.webp?v=r18i",
    "slice2": "/images/pop-up/slice2.587210b040.webp?v=r18i",
    "slice3": "/images/pop-up/slice3.bf553d157c.webp?v=r18i",
    "slice4": "/images/pop-up/slice4.52fb93414e.webp?v=r18i",
    "slice5": "/images/pop-up/slice5.b25bd88ecc.webp?v=r18i"
  },
  "span": 1190,
  "phone": 0.87,
  "cell": 0.76,
  "tilt": 1.9,
  "distance": 151,
  "stiffness": 16,
  "damping": 0.82,
  "throwTime": 0.04,
  "fonts": [],
  "sound": true
};

// Keep the batch when the gallery releases its canvas. No timers own a tile.
const batches = new WeakMap();
export function create(engine) {
  const { abs, box, clamp, effects, fade, floor, gleam, glow, ground, group, item, line, max, metal, min, mix, motion, part, poly, ramp, rect, rnd, s, scalarSpring, scope, shadow, snap, sqrt, stamp, state, unshadow, vert, wake } = engine;
  const { sin,cos,TAU,round,write,oval,rad,grad,stroke,grain } = engine;
  const B = {};
  const batch = batches.get(item) || {
    kind:0, loaded:!!engine.goal, seconds:6, elapsed:0, resting:[0,0], lean:[0,0], cycle:0
  };
  batches.set(item,batch);
  let tick=0, popAge=5, bite=0, tryDepth=0;
  const catchAt=.17;
  const active=()=>engine.selected===item && engine.visible;
  const setting=p=>3+round(7*clamp((p-catchAt)/(1-catchAt)));
  let outgoing=null;
  function loadBread(seconds){
    if(!outgoing)outgoing={kind:batch.kind,burn:clamp(batch.elapsed/10),resting:batch.resting,lean:batch.lean};
    if(batch.loaded)batch.kind=(batch.kind+1)%6;
    batch.loaded=true;
    batch.seconds=seconds;
    batch.elapsed=0;
    batch.resting=[0,0];batch.lean=[0,0];
    popAge=5;tick=0;
    B.peak=B.stroke=0;
    B.hit=true;
    for(const k of B.pieces)k.y=k.v=k.rot=k.w=0;
    const live=document.getElementById('announce');
    if(live?.textContent==='Pop Up off, toast is ready')live.textContent='';
  }
  // The wall clock counts seconds, independent of the free-motion speed dial.
  // The scheduler also calls light() for a reduced-motion still.
  function countdown(){
    if(!active()||!engine.goal||!B.lock){tick=0;return}
    const now=performance.now();
    if(tick)batch.elapsed=min(batch.seconds,batch.elapsed+(now-tick)/1000);
    tick=now;
    const left=batch.seconds-batch.elapsed;
    if(left<=0){
      if(engine.down)engine.down.tripped=true;
      aimBody(false);
      tick=0;
      const live=document.getElementById('announce');
      if(live)live.textContent='Pop Up off, toast is ready';
    }else if(motion.matches)wake(12+1000*(left-Math.ceil(left)+1));
  }
  const impact = (key, level, pan, pitch, pulse) => {
    engine.visible && !B.mute && effects.contact(s.model, key, level, pan, pitch, pulse);
  };
  function joints(p) {
    Object.assign(B, {
      age: 2,
      elapsed: 0,
      kick: 0,
      kickV: 0,
      done: true,
      mute: false,
      heat: p,
      lock: !!p,
      hit: !!p,
      stroke: p,
      peak: 0,
      pieces: [ 0, 1 ].map(() => ({
        y: 0,
        v: 0,
        rot: 0,
        w: 0
      })),
      crumbs: []
    });
  }
  joints(engine.goal);
  function gripBody(d) {
    d.tripped = false;
    tryDepth=0;
    B.mute = false;
    B.done = false;
  }
  function latchToast(v) {
    if (B.lock === v) return;
    B.lock = v;
    B.kickV += v ? 53 : -58;
    v ? impact("catcher", 1, .16, .94, 12) : impact("spring", .96, .18, 1.23);
  }
  function aimBody(on) {
    if(on)loadBread(6);
    else {tick=0;B.hit=true;outgoing=null}
    if (motion.matches) {
      state(on);
      joints(+on);
      engine.pos = +on;
      engine.velocity = 0;
      impact([ "pop", "catcher" ][+on], .83, 0, 1, 9);
      return;
    }
    B.done = false;
    B.mute = false;
    B.lock && !on && latchToast(false);
    state(on);
  }
  function dragBody(d, dx, dy, age) {
    if(d.tripped)return;
    let next=clamp(d.start+dy/s.distance);
    if(d.was){
      // A small upward throw frees the carriage. It is then independent of the hand.
      if(dy < -17){
        d.tripped=true;
        engine.velocity=min(-1.5,engine.velocity);
        aimBody(false);
        return;
      }
    }else{
      tryDepth=clamp(dy/s.distance);
      const resistance=.027*Math.sin(Math.PI*clamp(tryDepth/catchAt));
      if(tryDepth>=catchAt && !d.caught){bite=.035;d.caught=true}
      if(tryDepth<catchAt)d.caught=false;
      next=clamp(next-resistance);
    }
    const v = clamp((next - d.prev) / age, -6, 6);
    engine.velocity = mix(engine.velocity, v, age > .09 || v * engine.velocity < 0 ? .92 : .63);
    engine.pos = d.prev = next;
    B.done = false;
    motion.matches && reducedPose();
  }
  function reducedPose() {
    if (!engine.down?.moved) {
      joints(engine.goal);
      return;
    }
    B.heat = engine.goal;
  }
  function releaseBody(d, cancel, fresh) {
    const carry = fresh && !cancel ? engine.velocity : 0;
    engine.velocity = carry;
    // Momentum cannot engage the pawl after the hand has let go.
    const dest=d.tripped?!!engine.goal:cancel?!!d.was:d.was?!!engine.goal:!!d.caught;
    if(dest&&!d.was){
      loadBread(setting(tryDepth));
      latchToast(true);
    }
    tryDepth=0;
    if(!B.lock)engine.velocity=min(0,engine.velocity);
    if (cancel) {
      effects.silence(s.model);
      B.mute = true;
    }
    +dest === engine.goal && abs(engine.pos - engine.goal) < .002 && (engine.velocity = 0);
    state(dest);
    B.done = false;
  }
  function animateBody(h) {
    let p = clamp(engine.pos), moving = false;
    const hand = engine.down?.moved&&!engine.down.tripped;
    popAge+=h;
    bite*=Math.exp(-23*h);
    B.elapsed += h;
    B.age += h;
    if (!engine.down || engine.down.tripped) {
      scalarSpring(h, engine.goal ? 16 : 19, engine.goal, engine.goal ? .79 : .50);
      p = clamp(engine.pos);
    }
    if (!hand && p >= .89 && engine.goal && !B.lock) latchToast(true);
    if (p > .09) {
      if(B.lock)B.hit = true;
      B.stroke = max(B.stroke, p);
    }
    if (p < .005 && !engine.goal && B.hit) {
      B.hit = false;
      popAge=0;
      const pose=rnd(4127+ ++batch.cycle*99731);
      batch.resting=[pose()*8,pose()*8+(pose()<.42?10:0)];
      batch.lean=[(pose()-.5)*.108,(pose()-.5)*.11];
      B.crumbs.length=0;
      engine.pos=0;engine.velocity=0;
      const strength = clamp(max(-engine.velocity, B.peak) / 3.5, .14, 1) * sqrt(B.stroke);
      B.kickV = -104 * strength;
      impact("pop", 1.13 * strength, .15, .90, strength > .48 ? 12 : 0);
      B.peak = B.stroke = 0;
      for (let i = 0; i < 2; i++) {
        let k = B.pieces[i];
        k.v = -(i ? 378 : 407) * strength * (.92+.24*pose());
        k.w = .75 * (i ? -1 : 1) * strength;
      }
      const R = rnd(161 + floor(100 * B.elapsed));
      for (let i = 0; i < floor(9 * strength); i++) B.crumbs.push({
        x: 396 + R() * 187,
        y: 119 + R() * 63,
        vx: R() * 144 - 72,
        vy: -(R() * 285 + 38) * strength,
        size: .67 + R() * 1.6,
        t: 0
      });
    }
    B.peak = p > .004 ? max(B.peak, -engine.velocity) : 0;
    const targetHeat=B.lock && p>.806 ? .44+.56*clamp(batch.elapsed/10) : 0;
    B.heat = snap(B.heat, targetHeat, B.lock ? 5 : 8, h, .0003);
    for (let i = 0; i < 2; i++) {
      let k = B.pieces[i];
      if (k.y || k.v) {
        k.v += 3370 * h;
        k.y += k.v * h;
        if (k.y >= 0) {
          k.y = 0;
          k.v > 66 && impact("crumb", min(.99, k.v / 355), i ? .13 : -.11, i ? .94 : 1.2);
          k.v = k.v > 50 ? -k.v * (i ? .16 : .22) : 0;
          k.w *= -.35;
        }
        moving = true;
      }
      k.w += (-92 * k.rot - 8 * k.w) * h;
      k.rot += k.w * h;
      moving = moving || abs(k.rot) + abs(k.w) > .001;
    }
    for (let z of B.crumbs) {
      z.vy += 1250 * h;
      z.t += h;
      z.y += z.vy * h;
      z.x += z.vx * h;
      if (z.y > 216) {
        z.y = 216;
        z.vy *= -.3;
      }
    }
    B.crumbs = B.crumbs.filter(z => z.t < .78);
    moving = moving || B.heat !== targetHeat || bite>.0001 || B.crumbs.length;
    B.kickV += (-565 * B.kick - 19 * B.kickV) * h;
    B.kick += B.kickV * h;
    B.done = !(moving || abs(B.kickV) + abs(B.kick) > .001 || engine.pos !== engine.goal || abs(engine.velocity) > .001);
  }
  function shadeLevel() {
    countdown();
    return clamp(engine.raw * .4 + B.heat * .6);
  }
  function reset(p) {
    reducedPose();
  }
  function pressButton() {
    aimBody(!engine.goal);
  }
  function begin(q) {
    engine.velocity = 0;
    gripBody(engine.down);
  }
  function pointOver() {}
  function drag(d, q, dx, dy, age) {
    dragBody(d, dx, dy, age);
  }
  function release(d, cancel, fresh) {
    releaseBody(d, cancel, fresh);
  }
  function blur() {
    tick=0;
    effects.silence(s.model);
    B.mute = true;
  }
  function hide() {
    tick=0;
    effects.silence(s.model);
    engine.pos = engine.goal;
    engine.velocity = 0;
    joints(engine.goal);
  }
  function scheduleNext() {
    const changing = abs(engine.hoverX - engine.fx) + abs(engine.hoverY - engine.fy) + abs(engine.hot - engine.hover) + abs(+!!engine.down - engine.press) > .001;
    if (active()&&(B.lock||popAge<2.6) || !B.done || changing || engine.down?.moved && abs(engine.velocity) > .002) wake();
    else if(active())wake(90);
  }
  return {
    audioPose:()=>[engine.raw,...B.pieces.map(k=>k.y)],
    draw: toast,
    reset: reset,
    step: animateBody,
    light: shadeLevel,
    pressButton: pressButton,
    begin: begin,
    pointOver: pointOver,
    drag: drag,
    release: release,
    blur: blur,
    hide: hide,
    scheduleNext: scheduleNext
  };

// Five registered renders per loaf. Keep the two cut faces at slightly
// different distances from the elements and expose only their upper halves.
function bread(kind,shade){
 const plate=engine.parts['slice'+kind];
 const scale=[.606,.582,.608,.459,.503,.528][kind];
 const level=shade*4,stage=floor(level);
 function face(j){
   stamp('loaf'+kind+'-'+j,-304*scale,-80,608*scale,448*scale,()=>{
     engine.c.drawImage(plate,0,448*j,608,448,-304*scale,-80,608*scale,448*scale);
   });
 }
 face(stage);
 if(stage<4)fade(level-stage,()=>face(stage+1));
}
function trim(t,heat){
 const {dot,horiz}=engine;
 const chrome=horiz(337,660,'#42352c','#f6ead7','#726d64','#c2b8a6','#4b413e','#fffcf2');
 stamp('case',277,140,452,410,()=>{
  // Rolled lip, fine abrasion from the wire basket and tiny enamel pits.
  box(335,147,332,79,13,null,chrome,2);
  const r=rnd(119);
  for(let j=0;j<180;j++){
   const x=351+r()*288,y=(j%2?180:218)+r()*6;
   line(x,y,x+r()*10,y-r()*1.6,j%3?'#fff8df47':'#25161966',.56)
  }
  scope(()=>{
   box(296,244,404,261,39);engine.c.clip();
   grain(295,242,410,274,.092,.61);
   for(let i=0;i<110;i++){
    const x=310+r()*372,y=254+r()*245;
    dot(x,y+.7,.59,'#fffee881');dot(x,y,.64,'#24483761')
   }
  });
  for(const x of [349,650]){
   box(x-27,529,54,13,4,vert(530,542,'#060506','#41362e','#080605'));
   for(let j=-21;j<23;j+=4)line(x+j,535,x+j,540,'#0009',1.2)
  }
  box(343,503,314,16,7,vert(503,519,'#1c3332','#132524','#c4ead0'));
  box(345,506,310,11,5,horiz(345,655,'#463a33','#fcf6d8','#817970','#dfd4b8','#503f32'));
  box(453,504,94,16,6,vert(504,520,'#fff9e6','#918983','#362d2a','#121414'));
  line(462,511,538,511,'#362f2c',2);
  for(let j=0;j<8;j++){
   const y=310+j*151/7;
   line(597,y,j%7?601:605,y,'#ebffdf',1.5);
   line(597,y-1,j%7?601:605,y-1,'#36574e',1.35)
  }
 });
 const x=413+engine.hoverX*68+sin(t*.85)*13;
 scope(()=>{
  box(300,242,398,253,38);engine.c.clip();
  rect(296,240,406,258,grad(x-79,285,x+61,316,'#fff0','#f8fff925','#fff0'));
 });
 fade(.16+heat*.65,()=>glow(x+34,239,155,'#ffcd8b5a',.24));
}
function vapour(t,smoke,heat){
 const c=engine.c;
 const veil=vert(heat?166:101,heat?94:5,'#fff0',smoke?'#3d261520':'#ffefcb22','#fff0');
 const core=vert(heat?166:101,heat?94:5,'#fff0',smoke?'#57403964':heat?'#ffce7728':'#fffef778','#fff0');
 for(let j=0;j<7;j++){
   const a=t*(heat?1.65:1.03)+j*4.67;
   const x=391+j*35+7*sin(a), y=heat?163:75+(j%3)*11;
   c.beginPath();c.moveTo(x,y);
   c.bezierCurveTo(x+12*cos(a),y-21,x-15*sin(a),y-38,x+14*sin(a*.7),y-71);
   stroke(veil,8+3*cos(a));
   stroke(core,heat?2.6:3+2*sin(a));
 }
}
function toast(p,t){
 const heat=B.heat,dy=B.kick;
 const smoke=batch.elapsed>=8.5;
 const live=active()&&!motion.matches;
 const depth=clamp(p+(motion.matches?0:bite));
 if(depth>.976||motion.matches)outgoing=null;
 const visibleBread=outgoing||batch;
 const burn=outgoing?outgoing.burn:clamp(batch.elapsed/10);
 const number=engine.goal?Math.ceil(batch.seconds-batch.elapsed):engine.down?.caught?setting(tryDepth):0;
 stamp('footprint',195,500,627,83,()=>{
  ground(500,538,295,1.13);glow(502,533,214,'#130c0773',.085)
 });
 fade(heat,()=>glow(499,188,283,'#ff932f69',.75));
 group(500,300,()=>{
  engine.c.translate(-500,-300);
  part('mint',270,123,460,448);
  trim(t,heat);
  fade(heat,()=>box(327,148,346,77,12,vert(148,226,'#250e024a','#54280320','#2b0d004f')));
  // The grilles sit behind the slices. Both loaves collide with the same basket.
  for(let i=0;i<2;i++){
    const y=163+i*41;
    box(349,y-11,302,23,5,vert(y-11,y+12,'#080606','#271911','#050506'),vert(y-11,y+12,'#fff2df','#190f0c','#c4b8ac'),2);
    stamp('coil'+i,318,y-32,368,64,()=>{
     box(349,y-11,302,23,5,vert(y-11,y+12,'#471203','#cf3108','#380b03'));
     for(let j=0;j<28;j++){
      const x=356+j*10.6;
      line(x,y-10,x+4,y+10,'#340c05',2);
      line(x+3,y-10,x+7,y+10,'#ffda64',1.6)
     }
     glow(502,y,181,'#ff9a256d',.17);
     line(355,y+11,645,y+11,'#ffdd9a',1.67)
    },0,0,heat);
    stamp('guards'+i+(heat>.3),349,y-12,302,24,()=>{
    for(let j=0;j<11;j++){
     const x=366+j*26.7;
     line(x,y-10,x-2,y+10,'#100907',2.9);
     line(x+1,y-10,x-1,y+10,heat>.3?'#ff9861':'#7a7269',1);
    }
    });
    const k=B.pieces[i],slide=depth*148,base=y+10.6,top=base-(i?117:126)+slide+k.y+visibleBread.resting[i];
    if(top<base+9)scope(()=>{
     engine.c.beginPath();engine.c.rect(298,0,414,base);engine.c.clip();
     group(500+(i?-6:5),top+80,()=>{
       bread(visibleBread.kind,clamp(burn*(i?.98:1.035)));
       if(i)glow(15,86,151,'#3111036b',.2)
     },k.rot+visibleBread.lean[i]+(i?.024:-.036),i?.994:1,1);
     fade(1-ramp(p,.72,.91),()=>{
      rect(363,base-24,274,24,vert(base-24,base,'#19090100','#1c090369','#0d0404c9'))
     })
    });
    line(355,base+1,645,base+1,heat>.53?'#ffd4a1':'#ffefdd9e',1.27);
  }
  stamp('radiance',264,114,480,152,()=>{
   glow(499,191,233,'#ff832c5c',.28);
   glow(508,216,210,'#ffb64845',.088);
   line(380,225,624,225,'#ffc98c87',1.3);
   glow(484,147,165,'#ffb05047',.15)
  },0,0,heat);
  if(live){
   fade(heat*ramp(depth,.75,.95),()=>vapour(t,smoke,true));
   fade(ramp(popAge,0,.21)*ramp(popAge,2.52,.42)*ramp(batch.elapsed,0,3),()=>vapour(t,smoke,false));
  }
  for(const z of B.crumbs)fade(ramp(z.t,.78,.37),()=>group(z.x,z.y,()=>poly([-1,0,-.3,-1,1,.38,0,1],'#c16b28','#f9bf65',.25),z.t*z.vx,z.size));
  gleam(299,239,399,242,48,.19);
  const y=310+depth*151;
  group(628,y,()=>{
   stamp('handle',-67,-34,144,104,()=>{
   box(-7,-6,14,26,4,metal(-7,14));
   stamp('knob-shadow',-67,-34,144,104,()=>{
     shadow(6,11,9,'#1b1b11ba');box(-36,-13,72,32,13,'#463727');unshadow()
   });
   part('knob',-45.5,-30.5,91,61);
   for(const side of [-1,1])for(let j=0;j<3;j++){
    const x=side*(27+j*3);
    line(x,-10,x,9,'#58402b80',1.4);
    line(x+1,-10,x+1,8,'#fff5dcad',.86)
   }
   });
   fade(heat,()=>glow(0,-11,37,'#ff9c354d',.28));
   stamp("dial"+number,-24,-24,48,48,()=>{
   box(-22,-13,44,27,9,vert(-13,14,'#311f14','#4b3528','#2c201a'),'#fffaddad',1);
   const label=number?String(number):'–';
   if(number)glow(0,0,22,'#ff853442',.66);
   write(label,0,1,'bold 22px monospace',number?'#ffe4a0':'#c9ab87');
   box(-20,-12,40,23,7,null,'#180d06aa',1.4);
   engine.path('M-18 -6Q-14 -12 16 -10L7 -6L-17 -2Z','#fff7d827');
   line(-13,-11,13,-11,'#fffad72b',1);
   });
  },clamp(-engine.velocity*.008,-.05,.05),1-.018*engine.press);
 },0,1,1+dy*.0018);
}

}
