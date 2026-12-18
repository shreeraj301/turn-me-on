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
  "start": 0,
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
    "deck": "/images/needle-drop/deck.b9cb2de9a5.webp?v=r18i",
    "tone": "/images/needle-drop/tone.361dabd49c.webp?v=r18i"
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
      tracking:0,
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
      // A small once-per-revolution speed error. Tracking advances only in contact.
      const wow=1+.0014*sin(B.theta+.43)+.00041*sin(2*B.theta);
      B.theta = (B.theta + h * B.rpm * TAU * (5/9) * wow) % TAU;
      if(B.contact) B.tracking=snap(B.tracking,.164,.006,h,.00001);
      else if(!engine.goal) B.tracking=snap(B.tracking,0,7,h,.00001);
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
    if(engine.selected===item && B.done && B.rpm===0) wake(84);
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
 const a=B.arm*(.358+B.tracking)+runout,u=B.raised,X=468,Y=298;
 foot(226,61,548,478,39);
 part('deck',220,48,560,504);
 const drift=motion.matches||engine.selected!==item?0:sin(.87*t);
 stamp('cabinet',221,48,558,500,()=>{
   const r=rnd(741);
   // Quarter-cut side strips. Fine open pores and a rubbed varnish edge.
   box(228,61,544,475,37);engine.c.clip();
   for(let j=0;j<480;j++){
     const x=227+r()*545,y=62+r()*474;
     if(x>251&&x<747&&y>83&&y<512)continue;
     const k=3+44*r(),col=j%3?'#ffc77946':'#1c08039f';
     if(x<251||x>747)line(x,y,x+sin(y)*.64,y+k,col,.55);
     else line(x,y,x+k,y+sin(x*.042),col,.65);
   }
   box(231,64,538,466,34,null,vert(63,532,'#fff4c487','#88390028','#ffcd8561'),1.1);
   box(243,77,509,444,26,null,'#2a0e0788',2.1);
   for(let i=0;i<28;i++){
     const x=254+r()*476,y=521+r()*7;
     line(x,y,x+1+r()**3*12,y-r()*3,'#ffc99766',.7);
   }
 });
 stamp('brushed',247,80,502,436,()=>{
  box(247,80,502,436,23);engine.c.clip();
  const r=rnd(88);
  for(let i=0;i<1250;i++){let y=80+r()*436,x=247+r()*502;line(x,y,x-256*r(),y,'#fff6e824',.25+r()*.32)}
  write('T M O    /    3 3',263,472,'8px Mono,monospace','#372a20ba','left');
  write('STEREO',263,483,'700 6px Sans,sans-serif','#413831ac','left');
  write('AUTO',704,485,'7px Mono,monospace','#352c22b6');
 });
 stamp('fittings',255,45,492,460,()=>{
   const r=rnd(922);
   for(const x of [314,622]){
     // Piano hinge knuckles, pin gaps and two recessed screws per leaf.
     box(x-30,61,60,19,4,'#24160fc7');
     box(x-28,58,56,19,3,vert(58,77,'#e8dbbb','#766455','#302820'));
     for(let j=0;j<3;j++)box(x-29+j*19.5,56,18.8,10,1,vert(56,66,'#48362b','#fff9e5','#bdac95','#48372b','#211913'),'#211813',.66);
     for(const i of [-18,18]){
       dot(x+i,71,3.3,'#c7b9a0','#291a14',1);
       line(x+i-2,72,x+i+2,70,'#312522',1.2);
     }
     for(let i=0;i<80;i++)dot(x+r()*71-35,75+r()*6,.24+r()**2*.65,'#ffeece83');
   }
   for(let i=0;i<42;i++){
     const x=662+r()*60,y=437+r()*46;
     line(x,y,x+2+r()**3*9,y-r()*4,'#ede0c749',.54);
   }
   for(let i=0;i<18;i++){
     const x=257+r()*72,y=460+r()*33;
     line(x,y,x+3+r()*9,y-r()*2,'#decab746',.65);
   }
   // Ribbed cue lever and speed index, with polished high points.
   box(697,351,28,16,4,vert(351,367,'#cbbba1','#514840','#1a1715','#403531'),'#191517',1);
   for(let x=701;x<723;x+=3)line(x,353,x,363,'#e1d6bf7d',.86);
   group(725,268,()=>group(-706,-429,()=>{
   box(680,419,52,21,5,vert(419,440,'#ddd6c2','#504840','#181312'),'#201a13',1);
   box(683,422,46,14,4,'#221f1d');
   box(684,421,20,16,3,vert(421,437,'#fff9e5','#aa9987','#473f34','#dfcda8'));
   for(let i=688;i<=700;i+=3)line(i,424,i,433,'#413121af',1);
   write('33',694,412,'8px Mono,monospace','#352925bd');
   write('45',719,412,'8px Mono,monospace','#352925a0');
   }),PI/2,.86);
 });
 glow(729+engine.hoverX*3,258,12,'#fff6d581',.43);
 glow(716+engine.hoverX*4,354,9,'#ffffd592',.48);
 gleam(247,80,502,436,24,.27);
 // The silver strip shows a small mechanical run indicator.
 const run=ramp(B.rpm,0,.84);
 box(681+run*32,462,14,8,3,vert(461,471,'#391710','#ff6739','#ac2708'));
 fade(run,()=>glow(704,466,34,'#ff712473',.33));
 stamp('mat',248,78,441,446,()=>{
  shadow(3,7,9,'#110b08ac');dot(X,Y+3,199,'#141111');unshadow();
  dot(X,Y,201,null,grad(302,166,648,425,'#fff2d1','#494141','#0e0c0d','#86796b','#221c17'),3.25);
  dot(X,Y,199,null,'#111012',4);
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
 // Rotating machined rim, concentric rubber ribs and clean lead-out grooves.
 group(X,Y,()=>{
   stamp('rim',-203,-203,406,406,()=>{
     for(let j=0;j<160;j++){
       const a=j*TAU/160;
       line(198*cos(a),198*sin(a),201*cos(a),201*sin(a),'#cabfae',1.69);
       line(198*cos(a+.007),198*sin(a+.007),201*cos(a+.007),201*sin(a+.007),'#6f6255',.81);
     }
     for(let d of [193,195,197])dot(0,0,d,null,'#07080aff',1.35);
     dot(0,0,192,null,'#a7a1999a',.84);
     for(let i=0;i<4;i++)dot(.5,-.39,72+i*2.1,null,'#ae968e47',.65);
   });
 },B.theta);
 dot(X,Y,199.5,null,grad(292,175,654,471,'#fff7d887','#0006','#19181aca','#e1e7f485','#100d0ac7'),4);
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
 },.781+engine.hoverX*.146+engine.hoverY*.065+.008*drift+.018*B.rpm*sin(B.theta));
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
   // Cartridge ferrule, retaining screws, cantilever and a diamond tip.
   box(-6,239,21,6,1,engine.horiz(-6,15,'#201611','#f7eacf','#6f6a5f','#f8f6dd','#403329'));
   for(const x of [-6,8]){
     dot(x,266,2.3,'#fff0c9','#531004',.8);
     line(x-1.35,266.7,x+1.35,265.3,'#382110',.9);
   }
   engine.path('M-11 294L9 296L7 309L-10 307Z','#401818');
   line(-2,307,-5,313-B.suspension,'#ebe2c6',1.6);
   dot(-5,313-B.suspension,1.64,'#e0eafa','#1b1923',.68);
   glow(4+drift*2+engine.hoverX*3,69,6,'#ffffff91',3);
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
