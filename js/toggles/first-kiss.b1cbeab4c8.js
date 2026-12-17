// First Kiss
export const spec = {
  "cursor": "grab",
  "multi": true,
  "physical": true,
  "model": "pendants",
  "slug": "first-kiss",
  "name": "First Kiss",
  "face": "Silk",
  "label": "Lamp lit",
  "gesture": "bring either half inward",
  "reverse": "pull either half away",
  "day": "e9c2bc",
  "night": "241417",
  "glow": "854122",
  "cast": "#fae5d757",
  "start": 0,
  "bounds": [
    500,
    315,
    552,
    351,
    170
  ],
  "grip": [
    500,
    315,
    524,
    294
  ],
  "assets": {},
  "span": 1190,
  "phone": 0.96,
  "cell": 0.86,
  "tilt": 0,
  "distance": 102,
  "stiffness": 10.8,
  "damping": 0.66,
  "throwTime": 0.053,
  "fonts": [],
  "stageClass": "pair",
  "tall": true,
  "sound": true
};

// Ported from the r18g craft build (build A): two constrained pendulums with
// independent grips, a gap-dependent magnet, a four-bar lock and a breakaway force.
export function create(engine) {
  const { PI, abs, box, clamp, cos, dot, effects, fade, glow, grad, grain, group, horiz, line, max, metal, min, motion, oval, rad, rect, s, scope, sin, snap, sqrt, stage, stamp, state, tile, vert, wake } = engine;
  const B = {};
  const impact = (key, level, pan, pitch, pulse) => {
    engine.visible && !B.mute && effects.contact(s.model, key, level, pan, pitch, pulse);
  };
  const grips = new Map();
  let encounter=0,age=0,near=0;
  let suspension, autoPair = null, opening = false, offset = 0, drift = 0, stepDebt = 0;
  function resetPair(on) {
    encounter=near=age=0;grips.clear(); autoPair = null; opening = false; offset = drift = stepDebt = 0;
    suspension = [-1, 1].map(sign => ({ sign, x: -sign * (on ? 102 : .67), v: 0, a: 0, w: 0 }));
    B.locked = !!on; B.lamp = +on; B.done = true
  }
  resetPair(engine.goal);
  function pose(o) {
    const { sign, x, a } = o, px = 500 + sign * 162 + x, py = 183 - (320 - sqrt(320 * 320 - x * x));
    return { sign, px, py, angle: a, x: px - sign * 57.55 * cos(a) - 142 * sin(a), y: py - sign * 57.55 * sin(a) + 142 * cos(a) }
  }
  function requestPair(on) {
    if (motion.matches) { state(on); engine.pos = +on; resetPair(on); impact(on ? 'join' : 'break', .9, 0, 1, 9); return }
    autoPair = +on; B.done = B.mute = false; wake()
  }
  // A miss still returns true, so a tap on the empty stage toggles or opens the tile.
  function begin(q, d) {
    const body = suspension.find(o => {
      const m = pose(o), dx = q.x - m.x, dy = q.y - m.y;
      return (dx * cos(o.a) + dy * sin(o.a)) * o.sign >= -10 && dx * dx + dy * dy < 172 ** 2
    });
    if (body?.grip) return false;
    Object.assign(d, { body: body || null, origin: body?.x ?? 0, dx: 0, dy: 0, lever: body ? clamp(q.y - pose(body).y, -150, 150) : 0 });
    if (!body) return true;
    encounter=near=age=0;body.grip = d; grips.set(d.id, d); autoPair = null; B.mute = B.done = false;
    if (grips.size > 1) for (const g of grips.values()) g.paired = true;
    wake(); return true
  }
  function drag(d, q, dx, dy) { d.dx = dx; d.dy = dy; B.done = false }
  function end(d) { if (d.body) { grips.delete(d.id); d.body.grip = null } }
  function release(d, cancel) {
    end(d);if(cancel)encounter=near=age=0;
    if (motion.matches && !cancel && d.moved && d.body) {
      const next = B.locked ? d.body.sign * d.dx < 28 : -d.body.sign * d.dx > 64;
      if (!grips.size) requestPair(next)
    }
    B.done = false; wake()
  }
  function pairEvent(v, energy) {
    B.locked = v; autoPair = null; state(v);
    for (const g of grips.values()) g.tripped = true;
    impact(v ? 'join' : 'break', clamp(.49 + energy * .00074, .48, 1.1), 0, v ? 1.04 : 1.13, v ? 12 : 7)
  }
  function pairStep(h) {
    const [l, r] = suspension;
    const hand = o => o.grip?.moved ? o.grip.origin + o.grip.dx : null;
    const left = hand(l), right = hand(r);
    if (B.locked) {
      const pulls = [];
      if (left != null) pulls.push(left - 102);
      if (right != null) pulls.push(right + 102);
      const peel = max(0, 204 - (left ?? 102) + (right ?? -102));
      const force = peel * (1 + max(...[l, r].map(o => abs(o.grip?.lever || 0))) / 310);
      if (autoPair === 0 || force > 34) {
        const tap = autoPair === 0; pairEvent(false, force * 8); opening = true;
        if (tap) autoPair = 0
      } else {
        const aim = pulls.length ? clamp(pulls.reduce((a, b) => a + b, 0) / pulls.length, -24, 24) : 0;
        drift += ((aim - offset) * (pulls.length ? 550 : 67) - drift * (pulls.length ? 37 : 9)) * h;
        offset = clamp(offset + h * drift, -29, 29);
        // Four-bar linkage. Both cable lengths and the shared seam are constrained.
        let a = 0;
        for (let i = 0; i < 4; i++) {
          const x = 162 - 60 * cos(a);
          a = Math.asin(clamp((sqrt(102400 - (offset - x) ** 2) - sqrt(102400 - (offset + x) ** 2)) / 120, -.3, .3))
        }
        for (const o of suspension) { o.a = a; o.x = offset - o.sign * (162 - 60 * cos(a)); o.v = drift; o.w = drift * .0056 }
        return
      }
    }
    const lp = pose(l), rp = pose(r);
    const prior=4.9+156*abs(sin(l.a)-sin(r.a))-(rp.x-lp.x);
    const gap = max(0, rp.x - lp.x - 4.9), dy = rp.y - lp.y;
    if (opening && gap > 35) opening = false;
    const aligned = Math.exp(-((dy / 95) ** 2) - ((l.a - r.a) * 4) ** 2);
    const magnetic = opening ? 0 : 2.6 * aligned / (1 + gap / 22) ** 2.7;
    for (const o of suspension) {
      const d = o.grip, dir = -o.sign, held = hand(o), target = held ?? (autoPair === null ? null : dir * autoPair * 104);
      const z = sqrt(102400 - o.x * o.x), cosine = z / 320;
      const gravity = -9810 * o.x * z / 102400;
      const separation = opening ? -dir * 2300 : 0;
      const drive = target == null ? 0 : clamp((target - o.x) * (held != null ? 1720 : 316) - o.v * (held != null ? 69 : 26), -23500, 23500);
      o.v += (gravity - o.x * o.v ** 2 / (z * z) + dir * magnetic * 1000 / .24 * cosine ** 2 + drive + separation - o.v * (opening ? 3.6 : 5.6)) * h;
      o.x += o.v * h;
      if (o.x * dir < -68 || o.x * dir > 219) { o.x = dir * clamp(o.x * dir, -68, 219); o.v *= -.12 }
      const torque = held == null ? 0 : -(d.lever * .00039 * drive * .016 + clamp(d.dy, -80, 80) * dir * .021);
      o.w += (clamp(torque, -11, 11) - o.a * 119 - o.w * 10 + o.v * .003) * h;
      o.a = clamp(o.a + o.w * h, -.092, .092)
    }
    const A = pose(l), C = pose(r);
    const overlap = 4.9 + 156 * abs(sin(l.a) - sin(r.a)) - (C.x - A.x);
    const approach = l.v - r.v;
    // Derivative of signed clearance, including the rotating edges.
    const closing=max(0,(overlap-prior)/h);
    if(opening||overlap < -6||abs(dy)>65){encounter=near=age=0}
    else {
      near=max(near,closing);
      if(age>0 && (age-=h)<=0){encounter=near=age=0}
      if(overlap>=-.65 && closing>0){
        if(!age||age<0)age=.045;
        encounter=max(encounter,closing)
      }
    }
    if (overlap > 0) {
      l.x -= overlap * .5; r.x += overlap * .5;
      if (approach > 0) { l.v -= approach * .53; r.v += approach * .53 }
      l.w += (r.a - l.a) * 1.9; r.w += (l.a - r.a) * 1.9
    }
    if (autoPair === 0 && gap > 93) autoPair = null;
    if (!opening && gap < 18 && abs(dy) < 55) for (const o of suspension) { o.w -= o.a * 480 * h; o.w *= Math.exp(-17 * h) }
    if (!opening && overlap >= -.65 && abs(dy) < 15 && abs(l.a - r.a) < .02 && abs(l.a) + abs(r.a) < .04 && autoPair !== 0) {
      offset = (l.x + r.x) * .5; drift = (l.v + r.v) * .5;
      effects.measure?.(encounter||closing,near,approach,(A.x+C.x)/2,autoPair);
      pairEvent(true, abs(approach) + 170);encounter=near=age=0
    }
  }
  function step(h) {
    stepDebt += h;
    while (stepDebt >= 1 / 240 - 1e-10) { pairStep(1 / 240); stepDebt -= 1 / 240 }
    const [l, r] = suspension;
    engine.pos = clamp((l.x - r.x) / 204); engine.velocity = 0;
    B.lamp = snap(B.lamp, +B.locked, B.locked ? 16 : 10, h, .0001);
    const still = suspension.every(o => abs(o.v) < .4 && abs(o.w) < .004 && abs(o.x + o.sign * (B.locked ? 102 : .67)) < .15);
    B.done = !grips.size && autoPair === null && still && B.lamp === +B.locked
  }
  function reset(p) { if (!grips.size) resetPair(p > .5) }
  function pressButton() { requestPair(!(autoPair ?? B.locked)) }
  function blur() { effects.silence(s.model); B.mute = true; autoPair = null }
  function hide() { for (const o of suspension) o.grip = null; reset(engine.goal) }
  function scheduleNext() {
    if (!B.done || abs(engine.hoverX - engine.fx) + abs(engine.hoverY - engine.fy) + abs(+!!engine.down - engine.press) > .001) wake()
  }
  function draw() {
    const r = 157, b = B.lamp, c = engine.c;
    const ceiling = engine.ceiling, ext = engine.ext;
    const bodies = suspension.map(pose);
    const cx = (bodies[0].x + bodies[1].x) / 2, cy = (bodies[0].y + bodies[1].y) / 2;
    fade(b, () => { glow(cx, cy, 294, '#ff9127a6', .96); glow(cx, cy, 228, '#ffc95bc9') });
    for (const { x, y, sign, angle, px, py } of bodies) {
      const sx = x + sign * 69;
      const height = clamp((y - 238) / 87);
      fade(.4 + height * .56, () => { glow(sx + 8, 528, 177, '#210e065a', .125); glow(sx, 527, 100 + 27 * (1 - height), '#36170e48', .061) });
      fade(b, () => glow(sx, 529, 158, '#ffbe5e8e', .101));
      const anchor = 500 + sign * 162;
      const rope = Math.atan2(anchor - px, py - ceiling), len = Math.hypot(anchor - px, py - ceiling);
      group(px, py, () => {
        box(-5.2, -len - 1, 10.4, len - 19, 4, horiz(-5, 5, '#370a08', '#ac210c', '#f64b22', '#b62a10', '#681407', '#270304'));
        scope(() => {
          box(-5, -len, 10, len - 20, 4); c.clip();
          for (let j = -len - 5; j < 0; j += 4.35) {
            line(-6, j, 5, j + 7, '#350601ae', 1.36); line(-4, j - .88, 1, j + 2.2, '#ff90638c', 1.03);
            line(1, j + 4, 5, j + 1, '#3f070881', .91)
          }
        });
      }, rope);
      group(px, py, () => {
        box(-7, -40, 14, 24, 5, horiz(-7, 7, '#230c09', '#703521', '#48250f', '#24110c'));
        for (let j = 0; j < 4; j++) line(-6, -36 + j * 3, 6, -36 + j * 3, '#160b0677', 1.4);
        oval(0, -28, 10, 4, metal(-10, 20), '#623c22', .8);
        oval(0, -28, 7.1, 2.25, '#241208');
        box(-10, -27, 20, 16, 2, metal(-10, 20), '#774724', .65);
        line(-9, -24, 9, -24, '#fff3cb87', 1);
        dot(0, -9, 12, rad(-4, -15, 17, '#fff7d3', '#e0ad59', '#744019', '#251309'))
      }, rope);
      if (ceiling > -ext + 1) { dot(anchor, ceiling, 10, '#341808'); dot(anchor, ceiling, 9, metal(anchor - 9, 18)); dot(anchor, ceiling, 5, '#4c1408') }
      group(x, y, () => {
        group(sign * 57.55, -142, () => {
          box(-15, -12, 30, 22, 4, metal(-15, 30), '#573410', .8);
          for (let i = -13; i <= 13; i += 1.6) line(i, -10, i, 1, '#51270692', .78);
          box(-20, 1, 40, 13, 3, metal(-20, 40), '#693817', 1);
          line(-17, 3, 17, 3, '#ffffdb9d', 1.23)
        }, sign * .386);
        scope(() => {
          const lo = sign === 1 ? 0 : -r;
          c.beginPath(); c.moveTo(0, -r); c.arc(0, 0, r, -PI / 2, PI / 2, sign < 0); c.closePath(); c.clip();
          const id = sign < 0 ? 'l' : 'r';
          const light = (lit) => {
            stamp('opal' + id + lit, lo - 1, -r - 2, r + 2, r * 2 + 4, () => {
              rect(lo, -r, r, r * 2, lit ?
                rad(0, -19, 189, '#fffde9', '#fff2be', '#ffd68c', '#ffb65b', '#ed8840') :
                rad(-39, -80, 268, '#fffef7', '#f4e9de', '#e6d7c8', '#c1a295', '#866960'));
              rect(lo, -r, r, r * 2, grad(lo, -r, lo + r * .2, r, lit ? '#fffee181' : '#fff9f6a3', '#fff7ed00', lit ? '#ca5b0719' : '#71432a17'));
              dot(0, 0, r, rad(0, 0, r, [0, '#fff0'], [.86, '#fff0'], [.96, lit ? '#ffa92f38' : '#71462524'], [1, '#ffebc36d']));
              const scatter=engine.rnd(sign+501);
              for(let i=0;i<540;i++){
                const x=lo+r*scatter(),y=(scatter()*2-1)*r;
                dot(x,y,.18+scatter()**4*1.05,i%3?'#fff9dd51':'#8d542129')
              }
              grain(lo, -r, r, r * 2, .195, .72);
              rect(lo, -r, r, r * 2, grad(0, 0, 16 * sign, 0, lit ? '#a9642947' : '#481d043b', '#6a280000'));
              dot(0, 0, r - 1, null, '#fff8df9f', 1.6);
            })
          };
          if (b < .999) light(false); fade(b, () => light(true));
          // The mating faces shade one another as the air gap narrows.
          const gap=abs(bodies[1].x-bodies[0].x);
          fade((1-b)*clamp(1-gap/155),()=>{
            rect(lo,-r,r,r*2,grad(0,0,sign*82,0,'#4621156c','#72341a00'));
          });
          const drift=engine.hoverX*16-angle*21;
          group(drift,0,()=>{
            engine.path('M-130 -44 Q-102 -126 -25 -134 Q-98 -109 -115 -51Z',vert(-135,-50,'#ffffef91','#fff0'));
            engine.path('M61 126 Q130 80 136 11 Q140 97 61 126',vert(12,126,'#fff0','#ffeac990'));
          });
          glow(0,-143,42,'#46190873',.37);
          glow(-83 + engine.hoverX * 15, -91 + engine.hoverY * 8, 56, '#fffdf753', .55);
          glow(109 + engine.hoverX * 9, -74 + engine.hoverY * 11, 35, '#fff9f73f', 1.23);
        });
        box(-2.48, -r, 4.96, r * 2, 2, vert(-r, r, '#67371b', '#ffe381', '#b57525', '#fff7b4', '#8e5115', '#eabe63', '#62300e'));
        for(let j=0;j<16;j++){
          const y=-139+j*18.4;
          line(-1.75,y,1.8,y+.54,j%3?'#36150e65':'#ffeeb678',.64)
        }
        line(-1, -r + 3, -1, r - 3, '#fffaddaf', .97);
        fade(b, () => glow(-sign * 6, 3, 12, '#ffe592a3', 13.4))
      }, angle)
    }
  }
  return { draw, end, reset, step, light: () => B.lamp, pressButton, begin, pointOver() {}, drag, release, blur, hide, scheduleNext };
}
