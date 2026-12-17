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
    "mint": "/images/pop-up/mint.56232397d7.webp?v=r18g",
    "knob": "/images/pop-up/knob.d6437e0ebe.webp?v=r18g",
    "brioche": "/images/pop-up/brioche.01f04ef776.webp?v=r18g"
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
    if(batch.loaded)batch.kind=(batch.kind+1)%4;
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

// Cache an unbaked face and its toasted counterpart. Their pores and
// inclusions share a seed, so the grain stays registered as it colours.
function slice(kind,dark){
 const bagel=kind===3;
 const c=engine.c,r=rnd(877+kind),crust=new Path2D();
 if(bagel){
   crust.ellipse(0,17,117,94,0,0,TAU);
   crust.ellipse(2,-6,27,22,0,0,TAU,true);
   engine.fill(rad(-23,-33,134,'#ffda8c','#b55016','#622205'),crust);
   stroke('#803712',2,crust);
   oval(2,-6,29,25,null,'#9b4d1b',5);
   const cut=new Path2D();
   cut.ellipse(-1,17,110,88,0,0,TAU);
   cut.ellipse(2,-6,32,28,0,0,TAU,true);
   c.clip(cut);
   rect(-115,-80,230,180,'#ffe9bf');
   grain(-115,-80,230,180,.57,.7);
 }else{
   part('brioche',-144,-80,288,180);
   c.globalCompositeOperation='source-atop';
   rect(-145,-81,290,182,kind===1?'#78390e66':kind===2?'#ffecc331':'#fff5d259');
   // The heel is shielded by the basket. Heat first catches the top crust.
   if(!dark && kind===0)glow(0,12,115,'#fff5c448',.69);
 }
 if(dark){
   if(!bagel)c.globalCompositeOperation='multiply';
   rect(-144,-80,288,180,rad(16,42,133,'#d97b255f','#ad5113a1','#602401b8'));
   rect(-144,-80,288,180,grad(-114,-63,90,42,'#4a1d0473','#83260030','#611e001c'));
   for(let x=-128;x<140;x+=19){
     rect(x,-71,9,160,engine.horiz(x,x+9,'#4e1c0000','#20060042','#17080000'));
   }
   const mottling=rnd(47);
   for(let i=0;i<50;i++)glow(mottling()*248-124,mottling()*149-60,8+mottling()*23,'#22080253',.77);
 }
 if(!bagel && dark){
   c.globalCompositeOperation='destination-in';
   part('brioche',-144,-80,288,180);
   c.globalCompositeOperation='source-atop';
 }
 for(let i=0;i<(bagel?1380:360);i++){
   const x=r()*238-119,y=r()*140-50;
   const pit=kind===2 && i%8===0;
   const w=pit?2+r()*5:.24+r()**4*(kind===1?2.8:1.7);
   const h=w*(.51+r()*.51);
   oval(x,y+.7,w,h,dark?'#ffc57058':'#fffada9e');
   oval(x,y,w,h,pit?rad(x,y,w,'#572406bd','#a4662f99','#c3813436'):i%3?'#70340365':dark?'#dc853442':'#ffd9868c');
   if(pit&&dark)oval(x,y,w+1,h+1,null,'#3013068c',1.75);
 }
}
function vapour(t,smoke,heat){
 const c=engine.c;
 for(let j=0;j<7;j++){
   const a=t*(heat?1.65:1.03)+j*4.67;
   const x=391+j*35+7*sin(a), y=heat?163:75+(j%3)*11;
   c.beginPath();c.moveTo(x,y);
   c.bezierCurveTo(x+12*cos(a),y-21,x-15*sin(a),y-38,x+14*sin(a*.7),y-71);
   stroke(vert(y,y-70,'#fff0',smoke?'#57403964':heat?'#ffce7728':'#fffef778','#fff0'),heat?2.6:3+2*sin(a));
 }
}
function toast(p,t){
 const heat=B.heat,dy=B.kick;
 const smoke=batch.elapsed>=8.5;
 const live=active()&&!motion.matches;
 const depth=clamp(p+(motion.matches?0:bite));
 if(depth>.976)outgoing=null;
 const visibleBread=outgoing||batch;
 const burn=outgoing?outgoing.burn:clamp(batch.elapsed/10);
 const number=engine.goal?Math.ceil(batch.seconds-batch.elapsed):engine.down?.caught?setting(tryDepth):0;
 ground(500,538,295,1.13);glow(502,533,214,'#130c0773',.085);
 fade(heat,()=>glow(499,188,283,'#ff932f69',.75));
 group(500,300,()=>{
  engine.c.translate(-500,-300);
  part('mint',270,123,460,448);
  fade(heat,()=>box(327,148,346,77,12,vert(148,226,'#250e024a','#54280320','#2b0d004f')));
  // The grilles sit behind the slices. Both loaves collide with the same basket.
  for(let i=0;i<2;i++){
    const y=163+i*41;
    box(349,y-11,302,23,5,'#130f0e');
    stamp('coil'+i,318,y-32,368,64,()=>{
     box(349,y-11,302,23,5,vert(y-11,y+12,'#7b2204','#ff5a06','#ae2202'));
     for(let j=0;j<28;j++){
      const x=356+j*10.6;
      line(x,y-10,x+4,y+10,'#722307',.99);
      line(x+3,y-10,x+7,y+10,'#ffce4380',1.3)
     }
     glow(502,y,181,'#ff9a25cd',.17);
     line(355,y+11,645,y+11,'#ffdd9a',1.67)
    },0,0,heat);
    const k=B.pieces[i],slide=depth*136,base=y+10.6,top=base-(i?117:126)+slide+k.y+visibleBread.resting[i];
    if(top<base+9)scope(()=>{
     engine.c.beginPath();engine.c.rect(298,0,414,base);engine.c.clip();
     group(500+(i?-5:4),top+80,()=>{
       const kind=visibleBread.kind,id='bread'+kind;
       const shade=clamp(burn*(i?.99:1.08));
       stamp(id,-146,-82,292,193,()=>slice(kind,false));
       stamp(id+'brown',-146,-82,292,193,()=>slice(kind,true),0,0,shade);
       if(i)glow(15,86,151,'#3111036b',.2)
     },k.rot+visibleBread.lean[i]+(i?.022:-.027),i?-.994:1,1);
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
  if(live){
   fade(heat*ramp(depth,.75,.95),()=>vapour(t,smoke,true));
   // Warm one plate at a time under the housing, before the spring releases.
   if(depth>.976 && engine.goal){
     const kind=batch.kind,id='bread'+kind;
     const dark=engine.cache.has(id);
     const key=id+(dark?'brown':'');
     if(!engine.cache.has(key))stamp(key,-146,-82,292,193,()=>slice(kind,dark),-440,0);
   }
   fade(ramp(popAge,0,.21)*ramp(popAge,2.52,.42)*ramp(batch.elapsed,0,3),()=>vapour(t,smoke,false));
  }
  for(const z of B.crumbs)fade(ramp(z.t,.78,.37),()=>group(z.x,z.y,()=>poly([-1,0,-.3,-1,1,.38,0,1],'#c16b28','#f9bf65',.25),z.t*z.vx,z.size));
  gleam(299,239,399,242,48,.19);
  const y=310+depth*151;
  group(628,y,()=>{
   box(-7,-6,14,26,4,metal(-7,14));
   stamp('knob-shadow',-67,-34,144,104,()=>{
     shadow(6,11,9,'#1b1b11ba');box(-36,-13,72,32,13,'#463727');unshadow()
   });
   part('knob',-45.5,-30.5,91,61);
   fade(heat,()=>glow(0,-11,37,'#ff9c354d',.28));
   box(-22,-13,44,27,9,vert(-13,14,'#311f14','#4b3528','#2c201a'),'#fffaddad',1);
   const label=number?String(number):'–';
   if(number)glow(0,0,22,'#ff853442',.66);
   write(label,0,1,'bold 22px monospace',number?'#ffe4a0':'#c9ab87');
   line(-13,-11,13,-11,'#fffad72b',1);
  },clamp(-engine.velocity*.008,-.05,.05),1-.018*engine.press);
 },0,1,1+dy*.0018);
}

}
