// Test Pattern
export const spec = {
  "cursor": "pointer",
  "physical": true,
  "model": "television",
  "slug": "test-pattern",
  "name": "Test Pattern",
  "face": "Broadcast",
  "label": "TV power",
  "gesture": "press the key",
  "day": "eed6c8",
  "night": "211620",
  "glow": "57334b",
  "cast": "#ffdac032",
  "start": 1,
  "bounds": [
    500,
    300,
    592,
    419,
    72
  ],
  "grip": [
    729,
    391,
    102,
    108
  ],
  "assets": {
    "tele": "/images/test-pattern/tele.fdf5d7aca9.webp?v=r18g",
    "key": "/images/test-pattern/key.893134851d.webp?v=r18g"
  },
  "span": 1150,
  "phone": 0.97,
  "cell": 0.83,
  "tilt": 1.5,
  "distance": 66,
  "stiffness": 28,
  "damping": 0.77,
  "throwTime": 0,
  "fonts": [],
  "sound": true
};

export function create(engine) {
  const { abs, box, clamp, dot, effects, fade, fill, gleam, glow, grad, grain, ground, group, item, line, max, min, mix, motion, part, path, rad, ramp, rect, s, scalarSpring, scope, snap, stamp, state, stroke, track, vert, wake } = engine;
  const B = {};
  const impact = (key, level, pan, pitch, pulse) => {
    engine.visible && !B.mute && effects.contact(s.model, key, level, pan, pitch, pulse);
  };
  function joints(p) {
    Object.assign(B, {
      age: 2,
      elapsed: 0,
      done: true,
      mute: false,
      lamp: p,
      raster:p,
      lit: p,
      depth: p * .46,
      keyV: 0,
      sent: !!p,
      auto: 0,
      line: p,
      ring: 0,
      ringV: 0
    });
  }
  joints(engine.goal);
  function gripBody(d) {
    d.push = B.depth;
    d.tripped = false;
    B.heldTime = 0;
    B.mute = false;
    B.done = false;
    B.auto = 0;
    B.keyV = 0;
  }
  function touchKey(on) {
    if (B.sent === on) return;
    B.sent = on;
    B.age = 0;
    B.ringV += on ? 16 : -12;
    impact(on ? "inKey" : "outKey", 1, .26, on ? 1 : 1.08, 12);
  }
  function aimBody(on) {
    if (motion.matches) {
      state(on);
      joints(+on);
      engine.pos = +on;
      engine.velocity = 0;
      impact([ "outKey", "inKey" ][+on], .83, 0, 1, 9);
      return;
    }
    B.done = false;
    B.mute = false;
    B.auto = B.auto ? 0 : 1;
    wake();
  }
  function dragBody(d, dx, dy, age) {
    let q = d.start, delta = 0;
    {
      const amount = max(0, dy, .65 * -dx, dx * .65);
      B.depth = clamp(d.push + amount / 58);
      B.keyV = 0;
      if (!d.tripped && B.depth > .77) {
        d.tripped = true;
        state(!d.was);
        touchKey(!!engine.goal);
      }
      q = engine.goal;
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
    B.raster=B.lamp = B.line = +engine.goal;
  }
  function releaseBody(d, cancel, fresh) {
    const dest = d.tripped ? engine.goal : d.was;
    B.auto = +(!!dest !== B.sent);
    engine.velocity = 0;
    if (cancel) {
      effects.silence(s.model);
      B.mute = true;
    }
    state(dest);
    B.done = false;
  }
  function animateBody(h) {
    let p = clamp(engine.pos), moving = false;
    const hand = engine.down?.moved;
    B.elapsed += h;
    B.age += h;

    if (!hand) {
      const pushing = engine.down && engine.selected === item;
      pushing && (B.heldTime += h);
      const target = B.auto ? 1 : pushing ? .685 + .315 * ramp(B.heldTime, .044, .091) : engine.goal * .46;
      B.keyV += (1740 * (target - B.depth) - 62 * B.keyV) * h;
      B.depth = clamp(B.depth + B.keyV * h);
      if (pushing && !engine.down.tripped && B.depth > .805) {
        engine.down.tripped = true;
        engine.down.push = B.depth;
        state(!engine.down.was);
        touchKey(!!engine.goal);
      }
      if (B.auto && B.depth > .805) {
        B.auto = 0;
        state(!B.sent);
        touchKey(!!engine.goal);
        B.keyV = 2.2;
      }
      moving = !!B.auto || abs(B.keyV) + abs(B.depth - target) > .001;
    }
    if (B.sent && B.age > .062 && B.lit === 0) {
      B.lit = 1;
      impact("tube", .83, -.1, 1);
    }
    B.sent || (B.lit = 0);
    // A single reversible sweep allows a power-up during phosphor decay.
    const dir=B.lit?1:-1;
    B.raster=engine.selected===item?clamp(B.raster+dir*h/(B.lit?.81:1.32)):+B.lit;
    moving=moving||B.raster!==+B.lit;
    B.line = snap(B.line, +B.lit, B.lit ? 11 : 15, h, .0001);
    B.lamp = snap(B.lamp, +B.lit, B.lit ? 6.5 : 10, h, .0006);
    B.ringV += (-510 * B.ring - 20 * B.ringV) * h;
    B.ring += B.ringV * h;
    engine.pos = +engine.goal;
    engine.velocity = 0;
    moving = moving || B.line !== +B.lit || B.lamp !== +B.lit || abs(B.ringV) + abs(B.ring) > .001 || B.lit !== +B.sent;
    B.done = !(moving);
  }
  function shadeLevel() {
    return B.lamp;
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
    audioPose:()=>[B.depth,B.line],
    draw: television,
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

function television(p,t){
 const x=453,y=286,w=413,h=291,d=B.depth,l=B.raster;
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
   box(x-w/2,y-h/2,w,h,47);engine.c.clip();
   rect(x-210,y-155,424,311,rad(416,224,285,'#343134','#13151b','#080b11'));
   // Shutdown from the key detent: line at 158 ms, spot at 409 ms.
   const band=ramp(l,.69,.78),height=h*ramp(l,.88,1),width=w*band;
   const energy=ramp(l,0,.69);
   fade(energy*(1-ramp(l,.71,.82)),()=>{
    glow(x,y,49,'#76dcff59',.79);
    glow(x,y,13,'#bcfff5cf');
    dot(x,y,1.3+2.3*energy,'#fffef2')
   });
   if(l>.69){
    const transient=1-ramp(l,.875,1);
    const shift=B.lit?Math.sin(l*164)*5*transient*ramp(l,.77,.94):0;
    scope(()=>{
     box(x-width/2,y-height*.5+shift,width+.15,height+.15,min(height/3,width/3,46));engine.c.clip();
     // The phosphor grating, curved bars, vignetting and scan lines are cached as one layer.
     engine.c.save();
     engine.c.translate(x,y+shift);
     engine.c.scale(band,max(.001,height/h));
     engine.c.translate(-x,-y);
     stamp('tube',241,134,425,309,()=>{
      const palette=['#fff5d5','#ffe447','#55f4e3','#7ee663','#e13d9d','#f54136','#3768ef'];
      for(let i=0;i<7;i++){
       let start=(i-3.5)*60,stop=start+61.5;
       engine.c.beginPath();engine.c.moveTo(x+start*.94,136);engine.c.quadraticCurveTo(x+start*1.10,y,x+start*.94,440);
       engine.c.lineTo(x+stop*.94,440);engine.c.quadraticCurveTo(x+stop*1.10,y,x+stop*.94,136);engine.c.closePath();
       fill(palette[i]);stroke('#ffffff3d',1.24)
      }
      for(let j=136;j<444;j+=2.25){
       engine.c.beginPath();engine.c.moveTo(238,j);engine.c.quadraticCurveTo(450,j+(j-y)*.098,670,j);stroke('#1e0a3865',.87);
      }
      for(let j=243;j<664;j+=2.1){
       line(j,138,j,440,'#2414304d',.56);
       line(j+.6,138,j+.6,440,'#ff957431',.52);
       line(j+1.3,138,j+1.3,440,'#9affed36',.52)
      }
      rect(240,136,429,309,rad(437,270,252,'#fffdd918','#00003c09','#12061ab3'));
      grain(241,134,425,310,.22);
     });
     engine.c.restore();
     fade(transient,()=>rect(240,130,430,320,'#fcfff791'));
     fade(transient,()=>glow(x,y+shift,227,'#fcffd7c3',.09));
    });
    if(l<1){
     fade(ramp(l,.69,.73)*(1-ramp(l,.88,.97)),()=>{
      glow(x,y+shift,width*.6+23,'#affeff99',.075);
      line(x-width*.48,y+shift,x+width*.48,y+shift,'#faffef',2.6);
      glow(x,y+shift,34,'#b0ffea');dot(x,y+shift,3,'#fff')
     });
    }
   }
   const hx=engine.hoverX*11,hy=engine.hoverY*7;
   rect(241,133,424,310,grad(261,148,582,440,'#bce3ff13','#fff0','#15132643'));
   group(hx,hy,()=>{
     path('M386 149Q511 137 606 157L577 167Q495 149 386 149',vert(140,166,'#fff7ee4c','#fff0'));
     path('M254 313Q245 241 267 183',null,vert(180,316,'#fff0','#e3efff48','#fff0'),2.7);
     path('M249 285Q243 167 282 154Q322 137 444 146L405 179Q307 180 286 202Z',grad(270,136,365,245,'#fffef276','#fffef20a'));
     path('M278 218Q291 182 383 183L368 192Q305 195 278 218','#fff9ec27');
     path('M579 422 Q654 410 654 332L649 393Q639 428 590 428Z','#ecf4ff2d')
   });
   stamp('curvedEdge',240,132,428,310,()=>{
    track(x-w*.5,y-h*.5,w,h,46,18,2,6,'#05030acf');
    path('M264 363Q273 409 319 418',null,'#b8cfe826',2);
    path('M640 189Q652 308 639 369',null,'#edfeff24',3);
   });
   box(x-w*.5+2,y-h*.5+2,w-4,h-4,46,null,'#f1e7da36',1)
 });
 for(let i=0;i<13;i++)for(let j=0;j<5;j++){
  const x=702+13.8*j,y=150+13.3*i;
  engine.c.beginPath();engine.c.arc(x,y,4.14,.4,2.5);stroke('#ffb89e85',.8)
 }
 stamp('polish',687,124,94,310,()=>{
  const r=engine.rnd(931);
  for(let i=0;i<145;i++){
   const x=694+76*r(),y=135+289*r();
   line(x,y,x+r()*3,y-.42,i%2?'#79270650':'#ffe7b768',.59)
  }
  line(699,337,765,337,'#69240958',1);
  line(699,338,765,338,'#fff2d676',.75)
 });
 gleam(691,137,78,192,13,.08)
}

}
