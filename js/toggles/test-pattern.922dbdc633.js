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
    "tele": "/images/test-pattern/tele.fdf5d7aca9.webp?v=r18i",
    "key": "/images/test-pattern/key.893134851d.webp?v=r18i"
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
  const noise=engine.buffer(137,103), ctx=noise.getContext("2d"), pixels=ctx.createImageData(137,103),random=engine.rnd(616);
  for(let i=0;i<pixels.data.length;i+=4){
    pixels.data[i]=pixels.data[i+1]=pixels.data[i+2]=random()*255;pixels.data[i+3]=255;
  }
  ctx.putImageData(pixels,0,0);
  // Separate scanning, cathode emission and colour lock. Snapshot on reversal.
  function beam(on){
    return {width:on,height:on,light:on,chroma:on,spot:0,trace:0,echo:0,snow:0};
  }
  function sweep(h){
    const on=+B.lit;
    if(engine.selected!==item){
      B.beam=beam(on);B.raster=on;B.power=on;B.run=2;return;
    }
    if(B.power!==on){
      B.from={...B.beam};B.power=on;B.run=0;
      if(!on)B.from.echo=B.from.light*.23;
    }
    B.run+=h;
    const t=B.run,a=B.from,b=B.beam;
    if(on){
      const hot=B.heat, q=t*(1+.53*hot);
      const ring=Math.sin((q-.365)*38)*.046*Math.exp(-max(0,q-.365)*8)*ramp(q,.3,.4);
      b.width=mix(a.width,1,ramp(q,.015,.42))+ring*.27;
      b.height=mix(a.height,1,ramp(q,.086,.56))+ring;
      b.light=mix(a.light,1,ramp(q,.082,.78));
      b.chroma=mix(a.chroma,1,ramp(q,.31,.84));
      b.spot=a.spot*(1-ramp(q,0,.16));
      b.trace=a.trace*(1-ramp(q,0,.19));
      b.echo=a.echo*(1-ramp(q,0,.25));
      b.snow=mix(a.snow,.83,ramp(q,.08,.25))*(1-ramp(q,.28,.51));
    }else{
      b.height=a.height*(1-ramp(t,.016,.158));
      b.width=a.width*(1-ramp(t,.206,.409));
      b.light=a.light*(1-ramp(t,.074,.17));
      b.chroma=a.chroma*(1-ramp(t,.009,.138));
      b.trace=mix(a.trace,a.light,ramp(t,.02,.14))*(1-ramp(t,.354,.422));
      b.spot=mix(a.spot,max(a.light,a.trace),ramp(t,.301,.401))*Math.exp(-max(0,t-.409)*4.8)*(1-ramp(t,.99,1.32));
      b.echo=a.echo*Math.exp(-5*t);b.snow=a.snow*(1-ramp(t,0,.1));
    }
    if(t>=1.32)B.beam=beam(on);
    B.raster=clamp(b.light+.23*b.trace+.06*b.spot);
  }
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
      beam:beam(p),from:beam(p),run:2,power:p,heat:p,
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
    B.beam=beam(+engine.goal);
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
    sweep(h);
    B.heat=snap(B.heat,+B.lit,B.lit?.64:.28,h);
    moving=moving||B.run<1.32;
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
    return motion.matches?B.lamp:clamp(.34*B.lamp+.66*B.raster);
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
    else if(engine.selected===item)wake(B.lit?39:95);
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
 if(motion.matches||engine.selected!==item)t=0;
 const beam=B.beam;
 const x=453,y=286,w=413,h=291,d=B.depth,l=B.raster;
 ground(500,501,320,1.23);ground(316,499,71);ground(687,499,71);
 part('tele',191,72,618,446);
 // The Bakelite key has two separate stops. The rim never moves.
 const dy=385+d*7.9+B.ring*.7;
 stamp('resin',194,73,610,431,()=>{
   const seed=engine.rnd(677);
   // Injection moulding, raised vent mouths and dark fabric behind the slots.
   for(let j=0;j<13;j++)for(let i=0;i<5;i++){
     const u=702+13.8*i,v=150+13.3*j;
     dot(u,v,4.66,vert(v-5,v+5,'#662006','#862605','#ffd7a1'));
     dot(u,v-.5,3.94,vert(v-4,v+4,'#130f0e','#342422'));
     for(let k=-2;k<=2;k+=2)line(u+k,v-2.7,u+k,v+2,'#7b696244',.55);
     line(u-2,v+.8,u+2,v+.8,'#bb9e802b',.62);
   }
   for(let j=0;j<340;j++){
     const u=249+seed()*495,v=j%2?98+seed()*10:467+seed()*11;
     line(u,v,u+seed()**5*9,v+seed(),j%3?'#ffddad54':'#5e200642',.54);
   }
   path('M222 407Q219 458 277 471L399 473',null,'#ffc38e40',1.2);
   path('M702 458Q763 464 777 416',null,'#5d170549',1.27);
   for(let j=0;j<19;j++){
     const x=705+seed()*47,y=429+seed()*6;
     line(x,y,x+seed()*4,y-1,'#8628086b',.72);
   }
 });
 dot(729,346,4.8,'#70240e','#ffb071',1);
 dot(729,346,3.5,engine.rad(728,345,5,'#ff965b','#841609','#2e1109'));
 fade(B.lamp,()=>{glow(729,346,13,'#ff5916af');dot(729,346,2.4,'#ffe296')});
 dot(728,345,1.1,'#fff4dfb2');
 box(697,362,64,58,12,'#301408');
 box(699,dy-26,60,32+(1-d)*7,9,vert(390,423,'#d2af8a','#784728'));
 group(729,dy,()=>{part('key',-35,-32,70,64);
   box(-24,-21,48,42,6,vert(-21,21,'#fff9ec56','#fffae310','#9f73423b'));
   engine.c.beginPath();engine.c.arc(0,-1,7.4,-.95,Math.PI+.95);
   stroke('#785234ad',1.85);line(0,-10,0,-2,'#6f4c31bd',2.1);
   line(-18,-21,15,-21,'#fffbec9c',1.27);
   fade(.13+.31*d,()=>glow(6,-4,20,'#fff7ec9a',.78))},0,1-.083*d,1-.082*d);
 gleam(701,dy-22,55,37,7,.26);
 fade(l,()=>glow(x,300,352,'#d9b7ff27',.75));
 scope(()=>{
   box(x-w/2,y-h/2,w,h,47);engine.c.clip();
   rect(x-210,y-155,424,311,rad(416,224,285,'#343134','#13151b','#080b11'));
   // Rounded tube. Cache the beam footprint at display scale to suppress mask moire.
   const bars=colour=>stamp(colour?'rgb':'luma',240,133,426,307,()=>{
     const rgb=['#fff7df','#ffde38','#40e6e7','#64d75b','#e442b4','#fc4934','#405eed'];
     const mono=['#fff8dc','#e6e8d6','#b2cad0','#93b0ac','#80808b','#71696e','#4d4758'];
     const c=engine.c;
     for(let i=0;i<7;i++){
       const u=(i-3.5)*61,v=u+63;
       const edge=new Path2D();
       edge.moveTo(x+u*.955,131);edge.quadraticCurveTo(x+u*1.075,y,x+u*.955,443);
       edge.lineTo(x+v*.955,443);edge.quadraticCurveTo(x+v*1.075,y,x+v*.955,131);edge.closePath();
       fill((colour?rgb:mono)[i],edge);
       if(i){
         const boundary=new Path2D();
         boundary.moveTo(x+u*.955,131);boundary.quadraticCurveTo(x+u*1.075,y,x+u*.955,443);
         stroke('#fff9ec22',6.8,boundary);
         stroke(colour?'#91faff6b':'#ffffff1c',2.1,boundary);
         if(colour){
           c.save();c.translate(u*.012,.55);stroke('#ff386e6b',1.61,boundary);c.restore();
         }
       }
     }
     const sharp=engine.dpr>1;
     for(let j=131;j<444;j+=2.27){
       c.beginPath();c.moveTo(237,j);c.quadraticCurveTo(450,j+(j-y)*.087,670,j);
       stroke(sharp?'#17052b55':'#180b2540',.81);
     }
     if(sharp)for(let j=240;j<668;j+=2.45){
       line(j,132,j,440,'#3b15462d',.49);
       line(j+.75,132,j+.75,440,'#ff62551c',.68);
       line(j+1.51,132,j+1.51,440,'#8cfdff1b',.68);
     }
     rect(240,132,428,311,rad(438,271,255,'#fffec716','#15123f16','#0d04249d'));
     grain(240,132,428,311,.15);
   });
   fade(beam.echo,()=>bars(false));
   const dx=beam.width,dy=beam.height;
   const wobble=beam.snow*Math.sin(B.run*104);
   if(dy>.002&&dx>.002)group(x,y+wobble*8,()=>group(-x,-y,()=>{
     scope(()=>{
       box(x-w/2,y-h/2,w,h,45);engine.c.clip();
       if(beam.chroma<1)fade(beam.light,()=>bars(false));
       fade(beam.chroma*beam.light,()=>bars(true));
       // Intermittent receiver snow while sync locks. Very little remains after lock.
       if(beam.snow>.001||beam.light>.95){
         const seed=Math.floor(t*29),a=beam.snow*.72+.036*beam.light;
         scope(()=>{
           engine.c.globalAlpha*=a;
           const tile=engine.c.createPattern(noise,'repeat');
           engine.c.translate(seed*17%97,seed*43%71);engine.c.scale(1.5,1.05);
           rect(65,32,420,405,tile);
         });
         fade(beam.snow,()=>{
           rect(240,270+wobble*75,434,2,'#edffff91');
           rect(240,273+wobble*75,434,6,'#24082a55');
         });
       }
       fade(beam.light,()=>{
         const v=70+(t*48)%446;
         rect(240,130,430,314,vert(v-61,v+61,'#fffee600','#fffdee0b','#fffde400'));
         glow(312,267,110,'#ffec912b',1.76);
       });
     });
   }),0,dx,dy);
   fade(beam.trace,()=>{
     const half=w*beam.width*.493;
     glow(x,y,half+22,'#85fff8bc',.071);
     line(x-half,y,x+half,y,'#bcfffba8',5.2);
     line(x-half,y,x+half,y,'#fffef1',2.4);
   });
   fade(beam.spot,()=>{
     glow(x,y,46,'#65bbff75',.82);glow(x,y,13,'#acfff2ed');
     dot(x,y,.8+2.5*beam.spot,'#ffffec');
   });
   const hx=engine.hoverX*11+1.64*Math.sin(.69*t),hy=engine.hoverY*7;
   group(hx*.64,hy,()=>{
     path('M277 156Q305 146 371 150L339 197Q282 192 257 224Z',grad(275,155,307,215,'#effaff39','#cceeff04'));
     path('M358 151L333 195M263 189Q290 177 349 177',null,'#08132822',3.3);
     path('M599 156Q659 167 640 358L636 295Q650 185 599 156','#95b6ef26');
     glow(320,175,82,'#fff9ec16',.42);
   });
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
