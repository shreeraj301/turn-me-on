// Living Tide
export const spec = {
  "day": "def0ef",
  "night": "041728",
  "glow": "083a52",
  "cast": "#48d8e937",
  "bounds": [
    500,
    298,
    436,
    450,
    114
  ],
  "grip": [
    500,
    315,
    401,
    123
  ],
  "gesture": "drag up to fill",
  "reverse": "drag down to drain",
  "distance": -340,
  "stiffness": 8.4,
  "damping": 0.79,
  "throwTime": 0.084,
  "tilt": 1.25,
  "assets": {
    "crystal": "/images/living-tide/crystal.26510a664b.webp?v=r18h",
    "crystalN": "/images/living-tide/crystalN.1a71a74c5f.webp?v=r18h"
  },
  "scale": 1.29,
  "cursor": "ns-resize",
  "slug": "living-tide",
  "name": "Living Tide",
  "model": "jelly",
  "label": "High tide",
  "start": 1,
  "face": "Tide",
  "span": 1180,
  "phone": 0.86,
  "cell": 0.69,
  "fonts": [],
  "handleY": [
    486,
    340
  ],
  "sound": true,
  "direct": true
};

const levels=new WeakMap();
export function create(engine) {
  const { PI, abs, box, clamp, color, cos, dot, effects, fade, fill, floor, glow, grad, grain, ground, group, horiz, item, lit, max, min, mix, motion, oval, path, poly, rad, ramp, rect, rnd, round, s, scope, shadow, sin, snap, stamp, state, stroke, thumb, track, unshadow, vert, wake } = engine;
  const levelState=levels.get(item)||{at:engine.goal};
  levels.set(item,levelState);
  engine.pos=levelState.at;
  const ridge=new Float32Array(141);
  const compact=matchMedia('(max-width: 600px)');
  const origins=Array.from({length:47},(_,i)=>({
    side:i%2?1:-1, offset:4.2*sin(i*4.1), reach:.53+.23*sin(i),
    curl:sin(i*2.3), depth:4+3*sin(i*.67)
  }));
  // Height of the skirt above the glass is limited by available depth.
  const supported=p=>ramp(p,.018,.345);
  // Fast power stroke, elastic refill, then the coast before the next stroke.
  const strokeAt=q=>ramp(q,0,.22)*(1-ramp(q,.22,.71));
  const restingY=p=>min(471-18*ramp(p,0,.38),486-340*p+118+15*p);
  let collapse=1-supported(engine.pos), sagSpeed=0;
  let dragX = 0, dragY = 0, releaseT = -9, cord = 0, cordV = 0, toss = 0;
  let waterTheta = 0, fishX = 0, fishV = 0, fishY = 0, fishW = 0, bodyLight = 0, water = 0, waterV = 0;
  const count = 121, H = new Float32Array(count), V = new Float32Array(count), drops = [];
  const stream = new Float32Array(25), plume = new Float32Array(25);
  const waveHeight = x => {
    if (thumb) return 0;
    const u = clamp((x - 300) / 400) * (count - 1), i = floor(u);
    return mix(H[i], H[min(count - 1, i + 1)], u - i);
  };
  function ripple(x, energy) {
    if (motion.matches) return;
    const u = clamp((x - 300) / 400) * (count - 1);
    for (let j = 0; j < count; j++) {
      const d = .51 * (j - u);
      V[j] = clamp(V[j] + energy * (Math.exp(-d * d / 14) - .35 * Math.exp(-d * d / 115)), -530, 530);
    }
  }
  function meniscus(x) {
    return 12 * Math.exp(.13 * -max(0, 197 - abs(x - 500)));
  }
  function waterline(x, t, p, tilt) {
    return 486 - 340*p - meniscus(x) + (.12+.88*ramp(p,0,.13))*
      (waveHeight(x)+2.4*sin(t*1.22+x*.017)+1.72*sin(x*.046-t*1.95)+tilt*(x-500));
  }
  function splash(x, amt) {
    if (motion.matches) return;
    ripple(x, amt * 189);
    for (let i = 0; i < 11 * amt && drops.length < 32; i++) {
      const a = Math.random(), x0 = clamp(x + 57 * (a - .5), 322, 678);
      drops.push({
        x: x0,
        y: waterline(x0, engine.clock, water, waterTheta) - 1,
        vx: 179 * (a - .5),
        vy: -(117 + Math.random() * 223) * amt - 29 * max(0, waterV),
        r: .7 + Math.random() * 2.6,
        life: 1.7
      });
    }
  }
  // Fluid motion. Paint uses the same sampled boundary as surface collisions.
    let waterStart = 0, excursion = 0, flowEnergy = 0, tideInput = false, contacted = false, lastSpray = -1, bulge = 0, bulgeV = 0, swim = 0;
  let waterSource = 500, waterDir = 0, launch = 0, peakEnergy = 0, pressure = 0, wallAge = 0, swirl = 0;
  const foam = [];
  function beginWater(x) {
    waterStart = engine.pos;
    excursion = 0;
    tideInput = true;
    contacted = false;
    wallAge = peakEnergy = launch = pressure = 0;
    waterSource = clamp(x, 315, 685);
    waterDir = 0;
    lastSpray = engine.clock - .15;
  }
  function waterHand(q, dx, dy, age) {
    tideInput || beginWater(q.x);
    const ydiff = dy - dragY, xdiff = dx - dragX;
    waterSource = clamp(q.x, 315, 685);
    const throwY = engine.pos < .001 && ydiff > 0 || engine.pos > .999 && ydiff < 0 ? 0 : abs(ydiff);
    const force = clamp((throwY + .35 * abs(xdiff)) / max(.008, age) / 990);
    abs(ydiff) > 1 && (waterDir = -Math.sign(ydiff));
    if (!motion.matches) {
      ripple(waterSource, clamp(ydiff * 2.9 + xdiff * .52, -130, 130));
      force > .61 && engine.clock - lastSpray > .136 && emitSpray(waterSource, force * .57);
      launch = max(launch, force * .84);
      swirl = clamp(swirl + xdiff * .092, -18, 18);
    }
  }
  function emitSpray(x, e) {
    lastSpray = engine.clock;
    splash(x, e);
    for (let j = 0; j < round(3 + e * 6) && foam.length < 32; j++) foam.push({
      x: clamp(x + 62 * (Math.random() - .5), 314, 686),
      d: 1 + Math.random() * 15,
      v: 34 + Math.random() * 120 * e,
      r: 1.2 + Math.random() * 3.1,
      s: Math.random() * 6.28,
      a: 0
    });
  }
  function stepWater(h) {
    const delta = engine.pos - water;
    waterV += (delta * (engine.down ? 3025 : 1260) - waterV * (engine.down ? 87 : 52)) * h;
    water += waterV * h;
    const slope = engine.down ? clamp((waterSource - 500) / 187, -1, 1) : .38;
    waterTheta = clamp(waterTheta * Math.exp(3.86 * -h) - waterV * slope * h * .47, -.135, .135);
    const flow = clamp(abs(waterV) * .31);
    launch *= Math.exp(13 * -h);
    swirl *= Math.exp(3.63 * -h);
    if (tideInput) {
      excursion = max(excursion, abs(engine.pos - waterStart));
      abs(waterV) > .14 && (waterDir = Math.sign(waterV));
      const energy = max(flow, launch);
      flowEnergy = snap(flowEnergy, energy, energy > flowEnergy ? 26 : 6.5, h);
      if (energy > .12) {
        pressure += h * (energy * 1.65 + .27);
        energy > peakEnergy && (peakEnergy = energy);
        if (energy > .53 && engine.clock - lastSpray > .174 && pressure > .07) {
          emitSpray(waterSource, .26 + energy * .43);
          pressure = 0;
          bulgeV += energy * 2.2;
        }
      }
      energy > .26 && (wallAge += h);
      // Travel time to the near wall depends on where the hand displaced the surface.
            if (!contacted && excursion > .4 && wallAge > .054 + min(waterSource - 300, 700 - waterSource) / 810) {
        contacted = true;
        const side = waterSource < 500 ? -1 : 1;
        const e = peakEnergy;
        ripple(500 + side * 194, -156 * e);
        e > .41 && emitSpray(500 + side * 164, .55 * e);
        effects.wall(e, side * .33, e > .685);
      }
    }
    let mean = 0;
    for (let j = 0; j < count; j++) {
      const l = H[j === 0 ? 1 : j - 1], r = H[j === count - 1 ? count - 2 : j + 1];
      V[j] += (24500 * (l + r - 2 * H[j]) - H[j] * 17.5 - V[j] * 3.37) * h;
      mean += V[j];
    }
    mean /= count;
    for (let j = 0; j < count; j++) {
      V[j] -= mean;
      H[j] = clamp(H[j] + V[j] * h, -31, 31);
    }
    // Bell contraction drives a short thrust, then a longer glide. The fringe trails its body.
        swim = (swim+h*(.42+.065*water+.085*flowEnergy)*supported(water))%1;
    const pulse=strokeAt(swim);
    const jet=ramp(swim,.035,.17)*(1-ramp(swim,.17,.31));
    const recovery=ramp(swim,.41,.58)*(1-ramp(swim,.58,.76));
    bulgeV += (79 * -bulge - bulgeV * 6.9) * h;
    bulge = clamp(bulge + bulgeV * h, -.45, .48);
    // Loss of support propagates from the margin to the dome. Recovery
    // is slower while pooled folds are still resting against the glass.
    const loss=1-supported(water);
    sagSpeed+=((loss-collapse)*(loss>collapse?415:225)-sagSpeed*28)*h;
    collapse=clamp(collapse+h*sagSpeed);
    const fx = engine.hoverX * 36 + 25 * sin(engine.clock * .69) + waterTheta * 122 + swirl;
    fishV += (17 * (fx * (1-collapse) - fishX) - fishV * 5.25) * h;
    fishX = clamp(fishX + fishV * h, -77, 77);
    const height=restingY(water)-388+(-5*pulse+6*cos(swim*PI*2)+waveHeight(500+fishX)*.34)*(1-collapse);
    fishW+=((height-fishY)*53-10*fishW-(786*jet+219*recovery)*(1-collapse))*h;
    fishY=clamp(fishY+fishW*h,-147,89);
    if(fishY>=89)fishW=min(0,fishW);
    bodyLight = snap(bodyLight, water, 5.23, h);
    stream[0] = clamp(.31 * -fishV + waterTheta * 126 + swirl * .78, -49, 49);
    plume[0] = clamp(.069 * -fishW, -27, 27);
    for (let j = 24; j > 0; j--) {
      stream[j] += h * 34 * (stream[j - 1] - stream[j]);
      plume[j] += h * 32 * (plume[j - 1] - plume[j]);
    }
    for (let j = drops.length - 1; j >= 0; j--) {
      const a = drops[j];
      a.vy += 911 * h;
      a.x += a.vx * h;
      a.y += a.vy * h;
      a.life -= h;
      if (a.x < 303 || a.x > 697) {
        a.vx *= -.5;
        a.x = clamp(a.x, 303, 697);
      }
      if (a.life <= 0 || a.y > waterline(a.x, engine.clock, water, waterTheta) + a.r) {
        ripple(a.x, 15);
        drops.splice(j, 1);
      }
    }
    for (let j = foam.length - 1; j >= 0; j--) {
      const b = foam[j];
      b.a += h;
      b.v += (5 * -b.v - 138) * h;
      b.d += b.v * h;
      b.x = clamp(b.x + (sin(b.a * 7 + b.s) * 15 + swirl) * h, 311, 689);
      if (b.d < 0 || b.a > 1.75) {
        tideInput && b.r > 3.7 && b.a > .37 && effects.bubble(.43 + flowEnergy * .3, (b.x - 500) / 460);
        foam.splice(j, 1);
      }
    }
    if (tideInput && !engine.down && flowEnergy < .009 && abs(waterV) < .007 && !foam.length && engine.pos === levelState.at) {
      tideInput = false;
      flowEnergy = 0;
      effects.quietWater();
    }
  }
  function reset(p) {
    if(!engine.down?.moved)p=engine.pos=levelState.at;
    collapse=1-supported(p);
    sagSpeed=0;
    dragX = dragY = cord = cordV = toss = 0;
    releaseT = -9;
    waterTheta = fishX = fishV = fishW = waterV = 0;
    foam.length = 0;
    flowEnergy = bulge = bulgeV = swirl = 0;
    tideInput = false;
    fishY = restingY(p)-388;
    bodyLight = water = p;
    H.fill(0);
    V.fill(0);
    drops.length = 0;
    stream.fill(0);
    plume.fill(0);
  }
  function bodyTick(dt) {
    if (motion.matches) return;
    const n = Math.ceil(dt * 200) || 1, h = dt / n;
    for (let q = 0; q < n; q++) stepWater(h);
  }
  function bodiesMoving() {
    return tideInput || foam.length > 0 || abs(waterV) + abs(water - engine.pos) > .002 || drops.length > 0 || abs(waterTheta) > .001 || V.some(x => abs(x) > .7);
  }
  function advance(h) {
    const w = s.stiffness, damp = s.damping;
    let force = levelState.at - engine.pos;
    // Stop at the hand-set level. Only the fluid carries momentum.
        engine.velocity += (force * w * w - 2 * w * damp * engine.velocity) * h;
    engine.pos += engine.velocity * h;
    if (engine.pos < -.012 || engine.pos > 1.012) {
      engine.pos = clamp(engine.pos, -.012, 1.012);
      engine.velocity *= -.13;
    }
    if (abs(engine.pos - levelState.at) < .00018 && abs(engine.velocity) < .002) {
      engine.pos = levelState.at;
      engine.velocity = 0;
    }
  }
  function step(h, direct) {
    if(!engine.down && engine.selected!==item){
      engine.velocity=0;
      reset(levelState.at);
      return;
    }
    if(!engine.down)advance(h);
    engine.raw = clamp(engine.pos, -(s.overtravel || 0), 1 + (s.overtravel || 0));
    bodyTick(h);
  }
  function light() {
    tideInput && effects.flow(flowEnergy, waterDir, clamp((waterSource - 500) / 320, -.55, .55));
    let v = clamp(engine.raw);
    v = clamp(water);
    return v;
  }
  function scheduleNext() {
    const moving = abs(cord) + abs(cordV) + abs(engine.velocity) + abs(engine.hoverX - engine.fx) + abs(engine.hoverY - engine.fy) + abs(engine.hot - engine.hover) + abs(+!!engine.down - engine.press) > .0001 || !engine.down && (engine.pos !== levelState.at || bodiesMoving()) || engine.down;
    if(moving || engine.selected===item && (levelState.at>0 || abs(fishW)+abs(sagSpeed)>.04))wake();
    else if(engine.selected===item)wake(80);
  }
  function pressButton() {
    releaseT = engine.clock;
    if (motion.matches) effects.wall(.22, 0, false); else {
      beginWater(500 + engine.hoverX * 115);
      ripple(waterSource, engine.goal ? 145 : -145);
      launch = .38;
    }
    levelState.at=1-engine.goal;
    state(levelState.at);
  }
  function begin(q) {
    dragX = dragY = engine.velocity = cordV = 0;
    effects.silence("tide");
    tideInput = false;
    flowEnergy = 0;
    foam.length = 0;
    ripple(q.x, 61);
  }
  function pointOver(q, e) {
    engine.down || ripple(q.x, clamp((e.movementX + e.movementY) * .43 || 0, -16, 16));
  }
  function drag(d, q, dx, dy, age) {
    waterHand(q, dx, dy, age);
    d.lateral = mix(d.lateral, clamp((dx - dragX) / age, -990, 990), .58);
    dragX = dx;
    dragY = dy;
    let u = dy / s.distance, next = d.start + u;
    next = clamp(next);
    {
      const v = clamp((next - d.prev) / age, -5.2, 5.2);
      engine.velocity = mix(engine.velocity, v, age > .09 || v * engine.velocity < 0 ? .92 : .68);
      engine.pos = d.prev = next;
      if(+(next>=.5)!==engine.goal)state(next>=.5);
    }
  }
  function release(d, cancel, fresh) {
    if (cancel) {
      engine.velocity = 0;
      cordV = 0;
      tideInput = false;
      flowEnergy = 0;
      effects.silence("tide");
      state(d.was);
      return;
    }
    engine.velocity=0;
    levelState.at=engine.pos;
    const finish=levelState.at>=.5;
    motion.matches && +finish !== d.was && effects.wall(.22, 0, false);
    releaseT = engine.clock;
    state(finish);
  }
  function blur() {
    tideInput = false;
    flowEnergy = 0;
    foam.length = 0;
  }
  function hide() {
    effects.silence("tide");
    tideInput = false;
    flowEnergy = 0;
    foam.length = 0;
  }
  return {
    draw: jelly,
    reset: reset,
    step: step,
    light: light,
    pressButton: pressButton,
    begin: begin,
    pointOver: pointOver,
    drag: drag,
    release: release,
    blur: blur,
    hide: hide,
    scheduleNext: scheduleNext
  };

// 04 · A solved wave travels across the glass. Surface and tentacles have different inertia.
function jelly(p,t){
 if(motion.matches||engine.selected!==item)t=0;
 const small=compact.matches||engine.dpr<.65;
 const fillLevel=thumb?p:clamp(water,-.017,1.017),lum=thumb?p:clamp(bodyLight);
 const k=ramp(fillLevel,.12,.915),tide=thumb?0:waterTheta+engine.hoverX*.015,f=(a,b)=>color(a,b,k);
 const level=486-340*fillLevel,phase=t*1.22;
 if(item.grip){
   const top=((level-298)/450+.5)*100+'%';
   if(item.grip.style.top!==top)item.grip.style.top=top;
 }
 for(let i=0;i<=140;i++)ridge[i]=waterline(290+i*3,t,fillLevel,tide);
 const boundary=x=>{
   const u=clamp((x-290)/3,0,140),i=floor(u);
   return mix(ridge[i],ridge[min(i+1,140)],u-i)
 };
 const limp=clamp(collapse);
 const ax=500+fishX;
 const ay=min(472,max(388+fishY+4*engine.hoverY*(1-limp),boundary(ax)+90-109*limp));
 const weight=ramp(ay,398,470);
 function tank(n){
  shadow(9,15,24,n?'#0008':'#12606d3f');box(286,77,428,444,112,n?'#0d2247':'#bddfeb');unshadow();
  box(291,81,418,433,112,vert(81,514,...(n?['#0f325b','#084160','#032355']:['#caebf3','#f1fef7','#94dae8'])));
  track(291,81,418,433,112,24,2,6,n?'#001931c2':'#1386a761');
 }
 ground(506,522,293,.96);glow(501,518,235,'#10e4f4ae',.16);
 stamp('g',200,12,615,585,()=>tank(false));stamp('gN',200,12,615,585,()=>tank(true),0,0,k);
 scope(()=>{
  box(295,85,410,426,107);engine.c.clip();
  function lineWater(back,col,strokeCol){
   engine.c.beginPath();engine.c.moveTo(285,545);
   for(let i=0;i<=140;i++){
    const x=290+i*3;engine.c.lineTo(x,ridge[i]+(back?-12+4*sin(x*.047+phase*1.2):0))
   }
   engine.c.lineTo(712,545);engine.c.closePath();fill(col);stroke(strokeCol,1.65)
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
   engine.c.clip();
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
    for(let j=0;j<(small?3:5);j++){
      const offset=phase*.68+.74*j;
      engine.c.beginPath();
      for(let q=0;q<105;q+=small?2:1){
        const x=291+q*4,y=454+j*12+6*sin(x*.044+offset)+4*cos(x*.11-t+j)+.33*waveHeight(x);
        if(!q)engine.c.moveTo(x,y);else engine.c.lineTo(x,y)
      }
      stroke(horiz(294,712,'#a3ffee00','#b4faff32','#48ebff19','#8bffff3d','#79dee700'),.91+surge*.65)
    }
    for(let j=0;j<18;j+=small?2:1){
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
for(let i=0;i<(small?82:149);i++){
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
  fade(weight,()=>{
    glow(ax,493,154,'#10365d9b',.102);
    glow(ax-12,486,110,'#763b2b94',.074);
  });
  const c=engine.c, free=1-limp, neon=ramp(lum,.09,.88);
  const beat=motion.matches||engine.selected!==item?0:strokeAt(swim);
  const pinch=free*clamp(beat+bulge*.42);
  const radius=100-19*pinch+32*limp;
  const depth=25+5*free-9*pinch;
  const crown=62+16*pinch-56*limp;
  const tilt=free*(.084*sin(phase)-engine.hoverX*.084+fishV*.0011);
  const gleam=engine.hoverX*6+2.8*sin(t*.73);
  const tissue=(a,b)=>{
    const x=parseInt(a,16),y=parseInt(b,16);
    return '#'+[16,8,0].map(k=>round(mix(x>>k&255,y>>k&255,neon)).toString(16).padStart(2,'0')).join('');
  };
  // The last film spreads past the stranded bell. No active contractions on the glass.
  fade(limp,()=>{
   oval(ax,481,155,21,vert(460,501,'#84d7d535','#13abd085','#fff9ea96'),'#efffffaa',1.3);
   glow(ax,485,146,'#46234491',.124);
   group(ax,481,()=>{
    path('M-146 -6Q-157 1 -119 7M31 19Q103 17 132 9',null,'#fffbeaaf',1.75);
    for(let i=0;i<11;i++){
     const x=sin(i*3.8)*140,y=11+6*sin(i*8);
     oval(x,y,2+i%4,1.6,'#50767583','#f5fffbab',.73);
    }
   });
  });
  group(ax,ay,()=>{
    // Convert unused strand length to a loop at the local tank floor.
    function point(x,y,i,edge=0){
      const o=origins[i],floorY=493-ay-o.offset-tilt*x;
      const loose=max(0,y-floorY);
      if(loose){
        x+=o.side*(loose*o.reach*.74+10*(sin(loose*.118+i*2.3)-o.curl));
        y=floorY-o.depth*(1-cos(loose*.153))-.024*loose;
        y-=max(0,abs(ax-500+x)-105)**2/137;
      }
      const turn=ramp(loose,0,13);
      c.lineTo(x+edge*(1-turn),y+edge*o.side*turn*.56);
    }
    const r=rnd(466);
    const strand=vert(-8,158,'#e5faffb9',tissue('bd7478','e7acff')+'b5','#c2ebff16');
    const count=small?32:46;
    for(let i=0;i<count;i++){
      const a=(i+.26*r())*2*PI/count;
      const root=cos(a)*radius*.974, reach=44+69*r(),offset=depth*sin(a)*.75;
      const k=r()*6, speed=1.09+r()*.49;
      c.beginPath();
      for(let j=0;j<=18;j++){
        const v=j/18,u=reach*v,lag=round(v*23);
        const dx=stream[lag]+12*sin(u*.071-t*speed+k)+10*cos(v*4.8-t*1.81);
        const x=root*(1-.24*v*free)+v*free*dx+limp*v*12*sin(i);
        point(x,offset+u+v*plume[lag],i);
      }
      stroke(i%4?strand:'#fffce494',.59+r()*.79);
    }
    // Four oral arms. Each frill winds around a delayed centreline.
    for(let i=0;i<4;i++){
      const root=(i-1.5)*(18+14*limp),len=135+20*sin(i*4.7);
      const tint=vert(-20,len,'#fffbdace',tissue('cd726b','ffa5ef')+'ba','#e8f8ff23');
      const N=small?34:60;
      const side=(j,sign)=>{
        const v=j/N,u=len*v,lag=round(v*23);
        const twist=sin(.127*u-1.86*t*free+i*1.62);
        const frill=sin(u*.52+i+twist*2-t*free*1.6);
        const x=root+free*((9*twist+frill*2)*v+stream[lag]*v+13*v*sin(v*5.3-t*1.2+i))+limp*7*sin(u*.11+i);
        point(x,-11+u+plume[lag]*v,i,sign*(9+5*twist+3*frill)*(1-.87*v));
      };
      c.beginPath();
      for(let j=0;j<=N;j++)side(j,1);
      for(let j=N;j>=0;j--)side(j,-1);
      c.closePath();fill(tint);stroke('#fff5f794',.88);
      c.beginPath();for(let j=0;j<=N;j++)side(j,.13);
      stroke('#fffbe1ba',1.32);
    }
    // One shell all the way to the floor. Project the dome and folded lip separately.
    const skin=new Path2D(),edge=new Path2D();
    const rim=(u,a)=>depth*sin(a)+1.05*sin(24*a+free*t)+limp*(2.3*cos(11*a)+3*u);
    for(let i=0;i<=96;i++){
      const a=i*PI/48,u=cos(a);
      const upper=i>48, fold=limp*(2.6*sin(7*a)+2*cos(13*a));
      const x=(radius+fold)*u;
      const y=rim(u,a)-(upper?crown*(-sin(a))**1.48:0);
      skin.lineTo(x,y);edge.lineTo(x,rim(u,a));
    }
    skin.closePath();edge.closePath();
    fill(vert(-depth,depth,tissue('905478','7235ad')+'64','#a6edff48',tissue('c49a87','9646c7')+'89'),edge);
    stroke('#e8fdffab',1.46,edge);
    const top=-crown-depth, mid=(top+depth)*.5;
    fill(vert(top,depth,'#fff9f3c2',tissue('d3bbd5','bc8bfc')+'91',tissue('b5809a','703cb4')+'7a','#a4f7ff8c','#fffaecc9'),skin);
    scope(()=>{
      c.clip(skin);
      // Branching radial canals terminate in a ring canal. Stay registered to the tissue.
      group(0,mid,()=>{
        stamp('aurelia',-110,-64,220,128,()=>{
          const seed=rnd(426);
          for(let j=0;j<32;j++){
            const a=j*PI/16+.033*sin(j*2.23), x=104*cos(a), y=60*sin(a);
            const vein=new Path2D();
            vein.moveTo(x*.21,y*.18);
            vein.bezierCurveTo(.43*x-y*.09,.45*y+x*.032,x*.81+y*.07,y*.74-x*.023,x,y);
            if(j%2===0)for(const side of [-1,1]){
              vein.moveTo(.55*x,.54*y);
              vein.quadraticCurveTo(.72*x-y*.12*side,.74*y+x*.055*side,103*cos(a+.089*side),61*sin(a+.089*side));
            }
            stroke('#7546874a',2.2,vein);stroke(j%2?'#fff5e755':'#fff8e48b',j%2?.64:1,vein);
          }
          for(let j=0;j<510;j++){
            const x=seed()*214-107,y=seed()*122-61;
            dot(x,y,.18+seed()**5*1.21,j%3?'#fff9ef90':'#98669859');
          }
          grain(-106,-61,212,122,.18);
        });
      },0,radius/100,(depth-mid)/59);
      // Horseshoe gonads surround the central stomach in a foreshortened plane.
      group(-7*limp,mid-3,()=>{
        glow(0,0,69,tissue('ffebb0','f5c1ff')+'7c');
        for(let i=0;i<4;i++)group(0,0,()=>{
          const loop=new Path2D('M-5 -9C-21 -12 -23 -34 -7 -41C16 -50 26 -18 7 -10C15 -21 11 -36 -2 -32C-12 -29 -12 -16 -5 -9Z');
          fill(tissue('a76a65','bc639c')+'bf',loop);
          stroke(tissue('ffddb0','ffaed8'),3.2,loop);
          stroke('#fff9e688',.89,loop);
          for(let j=0;j<12;j++){
            const a=j*.36-3.59;
            dot(14*cos(a),-25+13*sin(a),.91,'#fff7d38c');
          }
        },i*PI/2+.43+.083*sin(i*4)+.06*sin(t*free),.84+.084*cos(i*3),.88+.074*sin(i*7));
        dot(0,0,4,'#f9dff29a');
      },0,radius*.012,(depth-mid)*.013);
      glow(-29+gleam,top+12,54,'#fffdf592',.32);
      glow(radius*.78,mid+6,41,'#83eaff75',.63);
      glow(0,depth-4,radius,'#adfeff94',.084);
      group(gleam,0,()=>{
        group(0,mid,()=>{
          path('M-88 -16Q-66 -52 -12 -51Q-62 -43 -75 -17Z','#fffef5c1');
          path('M-74 -12Q-61 -34 -44 -34M44 -47Q72 -42 86 -15',null,'#fffcf293',1.56);
          oval(-52,-32,6,2.4,'#ffffefdd');
        },0,radius/100,(depth-mid)/55);
      });
    });
    stroke('#f8fdffde',1.8,skin);
    for(let i=1;i<32;i++){
      const a=i*PI/32,u=cos(a);
      oval(u*radius*.989,rim(u,a)-1.9,1.5,2.1+1.3*free,'#fffceacd');
    }
    fade(limp,()=>{
      path('M-117 6Q-105 15 -85 12T-49 20Q-31 25 -15 21M53 18Q85 18 102 9',null,'#fffdf8d7',1.65);
      glow(gleam+54,-17,25,'#ffffffb3',.086);
    });
  },tilt);
  fade(.27,()=>lineWater(false,vert(level,510,'#c0fffc6d','#92dcee00','#0177ad22'),'#fff'));
  // Draw disconnected highlights on the moving crest.
  for(let q=0;q<12;q++){
    const x=310+q*31+6*cos(phase*.76+q);
    const length=6+5*sin(t+q*7.4);
    engine.c.beginPath();engine.c.moveTo(x,boundary(x)-1);
    for(let i=1;i<=6;i++){const u=x+length*i/4;engine.c.lineTo(u,boundary(u)-1)}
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
  box(285,78,430,441,109);engine.c.clip();
  const x=306+engine.hoverX*13;
  const film=engine.hoverX*11+engine.hoverY*5+2.1*sin(.79*t);
  path('M293 292Q291 179 318 142Q346 98 399 95Q338 104 310 178L304 346Z',vert(90,325,'#ecffff4e','#e1ffffa1','#fff0'));
  path('M395 515Q307 497 301 394L312 419Q327 481 395 503Z',vert(402,510,'#6fdcff1d','#f4fffa88'));
  group(film,0,()=>path('M358 87L419 87L354 224L315 242Z',vert(89,224,'#ffffff30','#fff0')));
  path('M'+x+' 282L'+x+' 181Q326 104 414 97Q347 128 342 189L332 263Z',vert(98,282,'#fffa','#fff2','#fff0'));
  path('M309 177Q320 112 376 102',null,'#ffffffd2',5.6);
  path('M683 218L687 394Q686 430 669 451L667 236Z',vert(219,450,'#fff0','#fffb','#fff0'));
  path('M365 488Q428 510 563 497Q612 496 636 484',null,'#affeff95',2.7)
 })
}



}
