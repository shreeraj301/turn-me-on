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
    "crystal": "/images/living-tide/crystal.26510a664b.webp?v=r18i",
    "crystalN": "/images/living-tide/crystalN.1a71a74c5f.webp?v=r18i"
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
  const supported=p=>ramp(p,.015,.325);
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
        swim += h * (1.92 + .28 * water + flowEnergy * .51);
    const pulse = sin(swim);
    bulgeV += (79 * -bulge - bulgeV * 6.9) * h;
    bulge = clamp(bulge + bulgeV * h, -.45, .48);
    // Loss of support propagates from the margin to the dome. Recovery
    // is slower while pooled folds are still resting against the glass.
    const loss=1-supported(water);
    sagSpeed+=((loss-collapse)*(loss>collapse?415:225)-sagSpeed*28)*h;
    collapse=clamp(collapse+h*sagSpeed);
    const fx = engine.hoverX * 42 + 25 * sin(engine.clock * .69) + waterTheta * 122 + swirl;
    fishV += (17 * (fx * (1-.89*collapse) - fishX) - fishV * 5.25) * h;
    fishX = clamp(fishX + fishV * h, -77, 77);
    const height=restingY(water)-388+(7*pulse+waveHeight(500+fishX)*.34)*(1-collapse);
    fishW+=((height-fishY)*71-14*fishW-96*max(0,-pulse)**3*(1-collapse))*h;
    fishY=clamp(fishY+fishW*h,-139,89);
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
  const breathe=.79*sin(swim)+.21*sin(2*swim+.73)-bulge*.77,stretch=thumb?0:clamp(-fishW*.0009,-.151,.156);
  const neon=ramp(lum,.19,.92);
  const tissue=(a,b)=>color(a,b,neon);
  // Once a strand touches the floor, pay out the unused length sideways.
  // The rounded tank corners lift the outer coils. Long arms land first.
  const free=1-limp;
  const scale=1+.025*lum;
  const c=engine.c;
  function strandPoint(x,y,i,edge=0){
    const o=origins[i],base=(493-ay)/scale-o.offset;
    const tail=max(0,y-base);
    if(!tail){c.lineTo(x+edge,y);return}
    {
      const curl=tail*.123+i*2.3;
      x+=o.side*(tail*o.reach+8*(sin(curl)-o.curl));
      y=base-o.depth*(1-cos(tail*.14))-.045*tail;
      const corner=max(0,abs(ax-500+x)-99);
      y-=corner*corner/167;
    }
    const turn=edge?ramp(tail,0,11):0;
    c.lineTo(x+edge*(1-turn),y+edge*o.side*turn*.65);
  }
  group(ax,ay,()=>{
   const r=rnd(466);
   // Thin marginal tentacles, staggered by their attachment on the bell.
   const trails=[vert(0,162,tissue('ffd774','90f2ff'),tissue('fa8b69','f7acff'),'#ffe1f300'),vert(0,165,'#fffad1','#fff2edad','#f7fcff00')];
   const strands=small?28:47,steps=small?18:28;
   for(let i=0;i<strands;i++){
    const b=(r()-.5)*(146+58*limp),s=r()*5,m=44+r()*125;
    engine.c.beginPath();engine.c.moveTo(b,4);
    for(let j=1;j<=steps;j++){
     const v=j/steps,d=v*m,lag=round(23*v);
     const px=b*(1-v*.32)+v*free*(18*sin(s+d*.047-2.3*t)+14*sin(v*4.9-t*2)+stream[lag]*(.6+.55*m/169));
     strandPoint(px,4+d*(1+stretch*.37)+plume[lag]*v,i)
    }
    stroke(trails[i%2],(small?.58:.37)+.95*r())
   }
   // A separate seed keeps the long arms in place across rotation.
   const armSeed=rnd(239);
   // Frilled oral arms, lit through translucent tissue.
   for(let i=0;i<5;i++){
    let start=(i*13-26)*(1+limp*.7);
    const len=114+armSeed()*38;
    const strand=vert(0,len,'#fffde4',tissue('ff815d','f39dff'),'#fff0');
    engine.c.beginPath();
    for(let j=0;j<=128;j+=small?2:1){
     const q=j<65?j/64:2-j/64,u=q*len;
     let curl=sin(t*2-u*.12+i*1.21),twine=sin(u*.5-t*3+i*.9);
     let px=start+(curl*7+twine*3.2+12*sin(u*.065-t*1.79)*q+stream[round(q*22)]*q*.94)*free+limp*5*sin(u*.12+i);
     strandPoint(px,u*(1+stretch*.66)+plume[round(q*23)]*q*.76,i,(j<65?1:-1)*(8+4*twine*free)*(1-q*.82))
    }
    engine.c.closePath();fade(.63,()=>fill(strand));stroke(strand,.96)
   }
   // A transparent scalloped bell with curved meridians and a refracting edge.
   // The freely swimming shell is a cached plate. In the shallows its
   // weight spreads over a changing footprint with a wet double rim.
   const folded=ramp(limp,0,.085);
   fade(1-folded,()=>group(0,0,()=>{
    const shell=n=>{
     const col=(l,d)=>n?d:l;
     const r=rnd(4851);
     oval(0,6,83,20,rad(0,4,84,col('#ffdab4','#f7bef3'),col('#ea5f43','#992098'),col('#a233397d','#5b1a8fb8')),col('#ffb984','#cca4ff'),1.6);
     const bell=new Path2D('M-88 5C-88 -48 -53 -84 -8 -85C45 -87 87 -59 88 5');
     for(let j=0;j<16;j++){let x=88-11*j,y=6+10*sin(j*PI/16);bell.quadraticCurveTo(x-5.5,y+7,x-11,y)}bell.closePath();
     fill(rad(-15,-59,107,...(n?['#ffdaff','#ef72f0cb','#8733c4ae','#68dbffda']:['#fff8b5','#ffb447ed','#ee4929cb','#fcb061ee'])),bell);
     scope(()=>{
      engine.c.clip(bell);
      for(let i=-15;i<=15;i++){
       const b=sin(i*.103)*88;
       engine.c.beginPath();engine.c.moveTo(0,-83);engine.c.bezierCurveTo(b*.79,-75,b*1.1,-36,b,16);stroke('#fff8eb60',i%3?.6:1.37)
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
   },0,1+.088*breathe-stretch*.23,1-.129*breathe+stretch*.36));
   fade(folded,()=>{
    const spread=88+29*limp+7*free*breathe;
    const crown=85-54*limp-10*breathe*free;
    const lean=clamp(fishV*.046+waterTheta*16,-6,6)-11*limp;
    const top=x=>{
      const a=x/spread;
      const roll=limp*(4*sin(10*a+.8)+2.6*sin(17*a-.7)+6*a);
      return 5-(crown+5)*Math.pow(max(0,1-a*a),.49+.41*limp)+roll*(1-a*a);
    };
    const rim=x=>5+(1-(x/spread)**2)*(10+sin(x*.34)*2.4+limp*(3*sin(x*.12+1)-5));
    const skin=new Path2D();
    for(let j=0;j<=64;j++){
     const x=spread*(j/32-1);
     skin.lineTo(x+lean*(1-(x/spread)**2),top(x));
    }
    for(let j=64;j>=0;j--){
     const x=spread*(j/32-1);
     skin.lineTo(x,rim(x))
    }
    skin.closePath();
    oval(0,7,spread-4,11,vert(-5,18,'#ffd7a1ad','#9d3733c4','#fda4568a'),'#ffdeb7c9',1.1);
    fill(vert(-crown,17,'#fff0b1e8','#fdb057e8','#ef6842d2','#cd4336cf','#ffdfafb8'),skin);
    scope(()=>{
     c.clip(skin);
     for(let j=-12;j<=12;j++){
       const a=j/12,x=a*spread,apex=x*(.18+.51*limp);
       c.beginPath();
       c.moveTo(apex+lean,top(apex));
       c.bezierCurveTo(x*.85,top(x)*.91,x*.84+limp*9*sin(j),rim(x)-13,x,rim(x));
       stroke(j%3?'#fff9df6b':'#88301d54',j%3?.85:4);
       stroke('#fffbde99',.74)
     }
     for(let i=0;i<4;i++){
      const x=(i-1.5)*(23+9*limp);
      oval(x+lean,-crown*.35+3*sin(i),11,9-5*limp,'#ffbc7185','#ffe1adaa',2);
     }
     stamp('salt',-134,-96,268,118,()=>{
       const seed=rnd(614);
       for(let j=0;j<695;j++)dot(seed()*268-134,seed()*118-96,.3+seed()**4*1.5,'#fff6cf93');
       grain(-134,-96,268,118,.18);
     });
     glow(-spread*.35,-crown*.7,44,'#ffffd598',.28);
     for(let j=-5;j<5;j++){
      const x=j*spread*.172;
      oval(x,rim(x)-2,4,1.7,'#fff3c8af')
     }
    });
    stroke('#fff9d6ee',1.48,skin);
    c.beginPath();
    for(let j=0;j<26;j++){
      const x=spread*(-.84+.024*j);
      c.lineTo(x+lean*(1-(x/spread)**2),top(x)+4)
    }
    stroke('#fffdebbf',2.3);
    // Front fringe collects in loose overlapping folds outside the skirt.
    fade(weight*.84,()=>{
     for(let i=0;i<(small?10:15);i++){
      const dir=i%2?1:-1,x=dir*(19+(i*33)%77);
      c.beginPath();c.moveTo(x,rim(x));
      for(let j=0;j<=24;j+=small?2:1){
       const u=j/24;
       const a=x+dir*((64+20*sin(i*8))*u+10*sin(u*11+i*5));
       const y=494-ay-7*sin(u*10+4*i)**2-4*cos(i*3)-max(0,abs(a)-102)**2/174;
       c.lineTo(a,mix(rim(x),y,ramp(u,0,.32)))
      }
      stroke('#8c402474',1.95);
      stroke(i%2?'#ffd397':'#fff0b8',.94)
     }
    })
   });
  },free*(.071*sin(phase)-engine.hoverX*.066+fishV*.00109),scale);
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
  const film=engine.hoverX*11+engine.hoverY*5;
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
