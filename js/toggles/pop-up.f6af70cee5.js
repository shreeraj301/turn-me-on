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
    "mint": "/images/pop-up/mint.56232397d7.webp?v=r18f",
    "knob": "/images/pop-up/knob.d6437e0ebe.webp?v=r18f",
    "brioche": "/images/pop-up/brioche.01f04ef776.webp?v=r18f"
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

export function create(engine) {
  const { abs, box, clamp, effects, fade, floor, gleam, glow, ground, group, item, line, max, metal, min, mix, motion, part, poly, ramp, rect, rnd, s, scalarSpring, scope, shadow, snap, sqrt, stamp, state, unshadow, vert, wake } = engine;
  const B = {};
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
    let q = d.start, delta = 0;
    q += dy / 151;
    if (!engine.goal && q > .89 || engine.goal && q < .81) {
      d.tripped = true;
      state(!engine.goal);
      latchToast(!!engine.goal);
    }
    let next = clamp(q);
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
    const dest = B.lock;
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
    const hand = engine.down?.moved;
    B.elapsed += h;
    B.age += h;
    if (!engine.down) {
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
      engine.pos=0;engine.velocity=0;
      const strength = clamp(max(-engine.velocity, B.peak) / 3.5, .14, 1) * sqrt(B.stroke);
      B.kickV = -104 * strength;
      impact("pop", 1.13 * strength, .15, .90, strength > .48 ? 12 : 0);
      B.peak = B.stroke = 0;
      for (let i = 0; i < 2; i++) {
        let k = B.pieces[i];
        k.v = -(i ? 344 : 416) * strength;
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
    B.heat = snap(B.heat, B.lock && p > .806 ? 1 : 0, B.lock ? 5 : 8, h, .0003);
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
    moving = moving || B.heat !== +(B.lock && p > .806) || B.crumbs.length;
    B.kickV += (-565 * B.kick - 19 * B.kickV) * h;
    B.kick += B.kickV * h;
    B.done = !(moving || abs(B.kickV) + abs(B.kick) > .001 || engine.pos !== engine.goal || abs(engine.velocity) > .001);
  }
  function shadeLevel() {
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
    effects.silence(s.model);
    B.mute = true;
  }
  function hide() {
    effects.silence(s.model);
    engine.pos = engine.goal;
    engine.velocity = 0;
    joints(engine.goal);
  }
  function scheduleNext() {
    const changing = abs(engine.hoverX - engine.fx) + abs(engine.hoverY - engine.fy) + abs(engine.hot - engine.hover) + abs(+!!engine.down - engine.press) > .001;
    if (!B.done || changing || engine.down?.moved && abs(engine.velocity) > .002) wake();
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

function toast(p,t){
 const heat=B.heat,dy=B.kick;
 ground(500,538,295,1.13);glow(502,533,214,'#130c0773',.085);
 fade(heat,()=>glow(499,188,283,'#ff932f69',.75));
 group(500,300,()=>{
  engine.c.translate(-500,-300);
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
     rect(298,1,414,base-1,'#0000');engine.c.beginPath();engine.c.rect(298,0,414,base);engine.c.clip();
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
  },clamp(-engine.velocity*.008,-.05,.05),1-.018*engine.press);
 },0,1,1+dy*.0018);
}

}
