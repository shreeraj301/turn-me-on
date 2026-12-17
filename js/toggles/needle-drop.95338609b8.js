// Needle Drop
export const spec = {
  "cursor": "grab",
  "physical": true,
  "model": "turntable",
  "slug": "needle-drop",
  "name": "Needle Drop",
  "face": "Groove",
  "label": "Playing",
  "gesture": "swing the arm left",
  "reverse": "swing the arm right",
  "day": "ead9c0",
  "night": "1b232d",
  "glow": "536073",
  "cast": "#ffce8645",
  "start": 1,
  "bright": true,
  "bounds": [
    500,
    300,
    548,
    480,
    42
  ],
  "grip": [
    673,
    302,
    156,
    405
  ],
  "assets": {
    "deck": "/images/needle-drop/deck.b9cb2de9a5.webp?v=r18g",
    "tone": "/images/needle-drop/tone.361dabd49c.webp?v=r18g"
  },
  "span": 1190,
  "phone": 0.945,
  "cell": 0.8,
  "tilt": 1.8,
  "distance": -106,
  "stiffness": 10,
  "damping": 0.93,
  "throwTime": 0.056,
  "fonts": [
    "8px Mono",
    "700 11px Sign",
    "700 6px Sans"
  ],
  "sound": true
};

export function create(engine) {
  const { PI, TAU, abs, box, clamp, cos, dot, effects, fade, fill, foot, gleam, glow, grad, grain, group, item, line, mix, motion, part, rad, ramp, rect, rnd, s, scalarSpring, scope, shadow, sin, snap, stamp, state, stroke, unshadow, vert, wake, write } = engine;
  let listening=false;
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
      theta: B.theta || 0,
      rpm: p,
      arm: p,
      raised: 0,
      contact: !!p,
      parked: !p,
      suspension:0,
      springV:0,
      wait: 0
    });
  }
  joints(engine.goal);
  function gripBody(d) {
    listening=true;
    d.tripped = false;
    B.mute = false;
    B.done = false;
  }
  function aimBody(on) {
    listening=true;
    if (motion.matches) {
      state(on);
      joints(+on);
      engine.pos = +on;
      engine.velocity = 0;
      impact([ "seat", "vinyl" ][+on], .83, 0, 1, 9);
      return;
    }
    B.done = false;
    B.mute = false;
    state(on);
  }
  function dragBody(d, dx, dy, age) {
    let q = d.start, delta = 0;
    {
      const a = Math.atan2(d.x - 699, d.y - 149), a2 = Math.atan2(d.x + dx - 699, d.y + dy - 149);
      delta = d.y > 295 && d.x > 544 ? Math.atan2(sin(a - a2), cos(a - a2)) / .347 : -dx / 106;
      q += delta;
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
    B.arm = engine.pos;
    B.rpm = engine.pos;
  }
  function releaseBody(d, cancel, fresh) {
    const carry = fresh && !cancel ? engine.velocity : 0;
    engine.velocity = carry;
    let dest = cancel ? d.was : engine.pos + (abs(carry) > .42 ? carry * s.throwTime : 0) > .5;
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
      engine.goal === 0 && engine.pos > .99 && B.raised < .77 ? engine.velocity = 0 : scalarSpring(h, s.stiffness);
      p = clamp(engine.pos);
    }
    {
      const motor = p > .06 || !engine.down && !!engine.goal;
      B.rpm = snap(B.rpm, +motor, motor ? 9 : 2.25, h, .0003);
      B.theta = (B.theta + h * B.rpm * TAU * 33.3333 / 60) % TAU;
      const seated = p > .997 && B.arm>.996 && !engine.down && engine.goal && B.rpm > .941;
      const free = !engine.down && !engine.goal && p < .003 && B.arm<.004;
      const lift = !(seated || free);
      if (lift) {
        B.raised = snap(B.raised, 1, 45, h, .0006);
        B.wait = 0;
      } else {
        B.wait += h;
        B.wait > .024 && (B.raised = snap(B.raised, 0, seated ? 13 : 22, h, .001));
      }
      if (B.raised > .28) {
        B.contact = false;
        B.parked = false;
      }
      const readyArm = B.raised > .79 || !lift && B.raised === 0;
      readyArm && (B.arm = snap(B.arm, p, hand ? 135 : 68, h, .0001));
      if (seated && B.wait>.04 && B.raised < .028 && !B.contact) {
        B.contact = true;
        B.springV=26;
        impact("vinyl", 1, .16, 1);
      }
      if (free && B.raised < .045 && !B.parked) {
        B.parked = true;
        B.springV=16;
        impact("seat", .96, .23, 1.28, 9);
      }
      B.springV+=(-970*B.suspension-23*B.springV)*h;
      B.suspension+=B.springV*h;
      moving = abs(B.suspension)+abs(B.springV)>.002 || B.rpm !== +motor || B.raised !== +lift || abs(B.arm - p) > .0001 || !lift && B.wait < .05;
    }
    B.done = !(moving || engine.pos !== engine.goal || abs(engine.velocity) > .001);
  }
  function shadeLevel() {
    return 1 - clamp(B.rpm * .68 + B.arm * .32);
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
    listening=false;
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
    (!B.done || changing || engine.down?.moved && abs(engine.velocity) > .002 || engine.selected === item && B.rpm > .001) && wake();
  }
  return {
    quiet(){listening=false},
    soundFrame(dt){if(listening)engine.effects.follow(s.model,engine.raw,dt,motion.matches?!!engine.goal:B.contact,!!engine.down,B.mute)},
    draw: turntable,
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

function turntable(p,t){
 // A tiny off-centre groove nudges the stylus once per revolution.
 const runout=B.contact&&!motion.matches?.0028*sin(B.theta+.24):0;
 const a=B.arm*.3485+runout,u=B.raised,X=468,Y=298;
 foot(226,61,548,478,39);
 part('deck',220,48,560,504);
 stamp('brushed',247,80,502,436,()=>{
  box(247,80,502,436,23);engine.c.clip();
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
 stamp('mat',248,78,441,446,()=>{
  shadow(3,7,9,'#110b08ac');dot(X,Y+3,199,'#141111');unshadow();
  dot(X,Y,201,null,grad(302,166,648,425,'#fff2d1','#494141','#0e0c0d','#86796b','#221c17'),3.25);
  for(let j=0;j<192;j++){
   const a=j*TAU/192;
   line(X+198*cos(a),Y+198*sin(a),X+201*cos(a),Y+201*sin(a),'#fff4da69',.88)
  }

  dot(X,Y,197,rad(X-42,Y-95,332,'#222024','#09090c','#121013'),'#050509',2);
  const rand=rnd(32);
  for(let i=0;i<225;i++){
   let radius=68+i*.567;
   dot(X,Y,radius,null,i%2?'#100d0eae':'#ffefd51f',rand()*.49+.1)
  }
  for(let j=0;j<38;j++){
    const d=73+rand()*117;
    dot(X,Y,d,null,j%2?'#aaa5c214':'#00020b44',1.2+rand()*2.1)
  }
  for(let r of [70,98,123,151,179,192,194]){
   dot(X,Y,r,null,'#0000009c',2.05);dot(X,Y,r+1.5,null,'#eee5cc54',.48)
  }
  scope(()=>{dot(X,Y,196);engine.c.clip();grain(270,101,402,402,.14,.68)})
 });
 // Eccentric lead-in lines and dust travel with the pressing.
 group(X,Y,()=>{
  // On small canvases draw only visible flecks. A full spinning transparent
  // layer would resample the entire disc to move a handful of dust motes.
  if(engine.dpr<1){
   const dust=rnd(328);
   for(let i=0;i<24;i++){
    const a=dust()*TAU,d=74+dust()*119;
    dot(d*cos(a),d*sin(a),.67,'#fff7ea78')
   }
   dot(.64,-.47,75,null,'#ae968e47',.86);
   engine.path('M82 -124Q98 -127 107 -129M-64 145L-50 134',null,'#fff4d046',.68);
  }else stamp('wear',-199,-199,398,398,()=>{
   const r=rnd(328);
   for(let i=0;i<176;i++){
     const a=r()*TAU,d=74+r()*119;
     dot(d*cos(a),d*sin(a),.22+r()**3*.71,'#fff7ea72');
     if(i<13){
      engine.c.beginPath();engine.c.arc(1,0,d,a,a+r()*.15);
      stroke('#ffedd548',.52)
     }
   }
   for(let i=0;i<4;i++)dot(.64,-.47,72+i*2.1,null,'#ae968e47',.65);
   engine.path('M82 -124Q98 -127 107 -129M-64 145L-50 134M-61 146L-53 140',null,'#fff4d046',.68)
  })
 },B.theta);
 // Directional highlights across the circular grooves.
 group(X,Y,()=>{
  stamp('rake',-202,-202,404,404,()=>{
   for(let j=0;j<4;j++){
    group(0,0,()=>{
     for(let i=-65;i<65;i++){
      const q=i/65,alpha=Math.exp(-q*q*4)*[.36,.09,.24,.055][j];
      fade(alpha,()=>{engine.c.beginPath();engine.c.moveTo(0,0);engine.c.arc(0,0,196,q*.66,(q+.018)*.66);fill(rad(0,0,202,'#a89886','#f8e3c1','#ffffff','#e9dacc','#fff1d3'))})
     }
    },j*PI*.5)
   }
   let r=rnd(35);
   for(let i=0;i<206;i++){
    const radius=68+i*.61;
    for(let angle of [0,PI]){
     engine.c.beginPath();engine.c.arc(0,0,radius,angle-r()*.31,angle+r()*.32);stroke(i%2?'#301e1255':'#fff6e552',r()*.55)
    }
   }
   // The grazing light from the window catches only the groove walls.
   for(const phase of [0,PI]){
    for(let i=0;i<102;i++){
     const d=71+i*1.21,a=phase+.19+.041*sin(i*.063);
     engine.c.beginPath();engine.c.arc(0,0,d,a-.11-r()*.08,a+.09+r()*.15);
     stroke(i%2?'#16090983':'#b7daff6b',.57+r()*.32)
    }
   }
   for(let radius of [98,123,151,179,192])dot(0,0,radius,null,'#06040380',1.1)
  })
 },.781+engine.hoverX*.146+engine.hoverY*.065+.027*B.rpm*sin(B.theta));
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
   for(let j=0;j<4;j++){engine.c.beginPath();engine.c.arc(0,0,49+j*2,.98+j*.08,2.16-j*.08);stroke('#ffe2c999',.73)}
   scope(()=>{dot(0,0,65);engine.c.clip();grain(-68,-68,136,136,.28)})
  })
 },B.theta);
 glow(X+3,Y+4,10,'#2a0900eb');
 dot(X,Y,5.8,rad(X-2,Y-3,10,'#fff','#eaded2','#554939','#171411','#dec7b7'),'#0007',.8);
 group(699,149,()=>{
  stamp('armShade',-78,-100,177,440,()=>{
    shadow(6,7,5,'#0a06099e');part('tone',-42,-79,94,390);unshadow();
    engine.c.globalCompositeOperation='source-in';rect(-78,-100,177,440,'#090306');engine.c.globalCompositeOperation='source-over'
  },u*3.5,u*7.8,.56-.12*u);
  fade(1-u,()=>glow(5,295,32,'#080204ed',.51));
  group(0,0,()=>{
   part('tone',-42,-79,94,390);
   // The polished tube picks up the warm label and the overhead strip.
   engine.path('M1 22C2 97 26 145 7 237',null,vert(22,237,'#fff8d919','#fffbe6d9','#ffd6a228'),1.31);
   line(-7,278,12,278,'#fff2cf60',.82);
   line(-6,280,11,280,'#66151160',.92);
   fade(.23+.24*u,()=>{line(4,93,10,149,'#fcf3d959',1.1);box(-8,247,23,16,4,vert(247,263,'#ffe5c29b','#ffffff00'))});
  },0,1+u*.012,1-u*.012+B.suspension*.004);
 },a);
 dot(699,149,16,grad(683,143,714,150,'#5c574e','#faf5eb','#a1958a','#e4dcd1','#817566'),'#fff6d791',.55);
 for(let i=0;i<8;i++)dot(699,149,i*1.6+2,null,'#21120229',.36);
 dot(699,149,3.4,'#312e2b','#ffffffad',.8);line(696,149,702,149,'#151314',1.25)
}

}
