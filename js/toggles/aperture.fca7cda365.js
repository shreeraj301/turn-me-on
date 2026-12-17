// Aperture
export const spec = {
  "sound": true,
  "day": "e1e2df",
  "night": "101116",
  "glow": "32323b",
  "cast": "#efb46a39",
  "bounds": [
    500,
    300,
    480,
    480,
    240
  ],
  "grip": [
    500,
    300,
    480,
    480
  ],
  "gesture": "turn the ring",
  "distance": 270,
  "stiffness": 8.2,
  "damping": 0.86,
  "throwTime": 0.062,
  "tilt": 3.2,
  "assets": {
    "optics": "/images/aperture/optics.c9fd65cff3.webp?v=r18g"
  },
  "scale": 1.24,
  "cursor": "grab",
  "slug": "aperture",
  "name": "Aperture",
  "model": "lens",
  "label": "Open iris",
  "invert": true,
  "face": "Number",
  "span": 1150,
  "phone": 0.87,
  "cell": 0.73,
  "fonts": [
    "15px Mono",
    "700 14px Sans"
  ],
  "roundGrip": true
};

export function create(engine) {
  const { TAU, abs, clamp, color, cos, dot, fade, fill, gloss, glow, grad, group, line, mix, motion, oval, part, path, plinth, poly, pow, rad, rect, rnd, round, s, scope, sin, snap, stamp, state, stroke, thumb, track, vert, wake, write } = engine;

  let iris = 0, cam = 0, pinSpeed=0;
  const arcTravel = TAU * 8 / 30;
  let armed=false;
  function cue(...args){
    if(armed&&engine.visible)engine.effects.contact(s.model,...args)
  }
  function quiet(){
    armed=false;
    engine.effects.silence(s.model)
  }
  // Separate follower travel from the spring ball crossing each indexed groove.
  let groove=0,lastIris=0;
  function listen(){
    const a=clamp(engine.raw)*8,closing=a>groove;
    if(abs(a-groove)>.84){
      groove=closing?Math.floor(a+.16):Math.ceil(a-.16);
      const end=groove===8||groove===0;
      cue('index',(closing?.51:.35)*(end?1.25:1),(a-4)*.046,closing?.89:1.13,end?7:0)
    }
    if(abs(iris-lastIris)>.106){
      const shut=iris>lastIris;lastIris=iris;
      cue('blades',shut?.53:.3,0,shut?.84:1.17)
    }
  }
  function reset(p) {
    armed=false;groove=round(8*p);lastIris=p;
    pinSpeed=0;
    cam = iris = p;
  }
  function bodyTick(dt) {
    if (motion.matches) return;
    const n = Math.ceil(dt * 200) || 1, h = dt / n;
    for (let q = 0; q < n; q++) {
      // Small clearance between the control ring and follower pin.
      cam = clamp(cam, engine.raw - .006, engine.raw + .006);
      (!engine.down || abs(8 * engine.raw - round(8 * engine.raw)) < .027) && (cam = snap(cam, engine.raw, 39, h));
      // Blade pack follows the cam with a little play at the reversal.
      const w=engine.down?105:74;
      pinSpeed+=((clamp(cam)-iris)*w*w-1.53*w*pinSpeed)*h;
      iris=clamp(iris+h*pinSpeed);
      if(abs(iris-cam)<.00009 && abs(pinSpeed)<.004){iris=clamp(cam);pinSpeed=0}
    }
  }
  function bodiesMoving() {
    return abs(iris - engine.raw) > .0001;
  }
  function advance(h) {
    const w = s.stiffness, damp = s.damping;
    let force = engine.goal - engine.pos;
    force -= .014 * sin(engine.pos * 8 * TAU);
    engine.velocity += (force * w * w - 2 * w * damp * engine.velocity) * h;
    engine.pos += engine.velocity * h;
    if (engine.pos < -.012 || engine.pos > 1.012) {
      engine.pos = clamp(engine.pos, -.012, 1.012);
      engine.velocity *= -.13;
    }
    if (abs(engine.pos - engine.goal) < .00018 && abs(engine.velocity) < .002) {
      engine.pos = engine.goal;
      engine.velocity = 0;
    }
  }
  function step(h, direct) {
    if(!engine.down)advance(h);
    engine.raw = clamp(engine.pos, -(s.overtravel || 0), 1 + (s.overtravel || 0));
    bodyTick(h);
    listen();
  }
  function light() {
    let v = clamp(engine.raw);
    v = 1 - Math.pow(1 - iris, 1.42);
    return v;
  }
  function scheduleNext() {
    const moving = abs(engine.velocity) + abs(engine.hoverX - engine.fx) + abs(engine.hoverY - engine.fy) + abs(engine.hot - engine.hover) + abs(+!!engine.down - engine.press) > .0001 || !engine.down && (engine.pos !== engine.goal || bodiesMoving()) || engine.down && (abs(iris - cam) > .0001 || abs(8 * engine.raw - round(8 * engine.raw)) < .027 && abs(iris - engine.raw) > .0001);
    !!moving && wake();
  }
  function pressButton() {
    armed=true;
    engine.effects.follow(s.model,engine.raw,.016,false,true,false);
    if(motion.matches)cue('index',.56,0,engine.goal?1.16:.87,7);
    state(!engine.goal);
  }
  function begin(q) {
    armed=true;
    engine.effects.follow(s.model,engine.raw,.016,false,true,false);
    engine.velocity = 0;
    cam = iris;
    Object.assign(engine.down, {
      angle: Math.atan2(q.y - 300, q.x - 500),
      ring: Math.hypot(q.x - 500, q.y - 300) > 79,
      arc: clamp(engine.pos) * arcTravel
    });
  }
  function pointOver(q, e) {}
  function drag(d, q, dx, dy, age) {
    let u = dx / s.distance, next = d.start + u;
    if (d.ring) {
      const r = Math.hypot(q.x - 500, q.y - 300), theta = Math.atan2(q.y - 300, q.x - 500);
      r > 62 && d.angle !== null && (d.arc = clamp(d.arc + Math.atan2(sin(theta - d.angle), cos(theta - d.angle)), 0, arcTravel));
      d.angle = r > 62 ? theta : null;
      next = d.arc / arcTravel;
    }
    next -= .0105 * sin(next * 8 * TAU);
    next = clamp(next);
    {
      const v = clamp((next - d.prev) / age, -5.2, 5.2);
      engine.velocity = mix(engine.velocity, v, age > .09 || v * engine.velocity < 0 ? .92 : .68);
      engine.pos = d.prev = next;
    }
  }
  function release(d, cancel, fresh) {
    if (cancel) {
      quiet();
      engine.velocity = 0;
      state(d.was);
      return;
    }
    fresh || (engine.velocity = 0);
    let finish = engine.pos + (abs(engine.velocity) > .45 ? engine.velocity * s.throwTime : 0) > .5;
    if(motion.matches&&+finish!==d.was){armed=true;cue('index',.56,0,engine.goal?1.16:.87,7)}
    state(finish);
  }
  return {
    soundFrame(dt){engine.effects.follow(s.model,engine.raw,dt,false,!!engine.down,!armed)},
    draw: lens,
    reset: reset,
    step: step,
    light: light,
    pressButton: pressButton,
    begin: begin,
    pointOver: pointOver,
    drag: drag,
    release: release,
    blur: quiet,
    hide: quiet,
    quiet,
    scheduleNext: scheduleNext
  };

// 05 · The outermost ring moves independently of the lens barrel.
function lens(p,t){
 const pin=thumb?p:clamp(iris),a=engine.raw*arcTravel;
 const size=110*pow(2,-pin*4),exposure=(size/110)**2;
 const k=1-pow(exposure,.382),f=(l,d)=>color(l,d,k);
 plinth('barrel',261,65,478,480,240,k);
 group(500,300,()=>{
  // The texture of the milled band stays in studio light as the scale turns.
  part('optics',-244,-244,488,488);
  group(0,0,()=>{
   stamp('scale',-244,-244,488,488,()=>{
    scope(()=>{
     engine.c.beginPath();engine.c.arc(0,0,240,0,TAU);engine.c.arc(0,0,181,0,TAU,true);engine.c.clip('evenodd');part('optics',-244,-244,488,488)
    });
    for(let i=0;i<13;i++)dot(0,0,209+i*.92,null,i%2?'#05071486':'#f2faff14',.65);
    for(let i=0;i<200;i++){
     const angle=i*TAU/200;
     group(0,0,()=>{
      line(-.4,-238,0,-226,'#050407bc',2.28);
      line(1,-237,1.36,-226,'#e6eaff75',.89);
      line(-1.65,-236,-1.43,-227,'#ffffff2d',.75)
     },angle)
    }
    const r=rnd(372);
    for(let j=0;j<330;j++){
      const a=r()*TAU,d=216+r()*22;
      engine.c.beginPath();engine.c.arc(0,0,d,a,a+.001+r()**4*.042);
      stroke(j%4?'#fff4db38':'#100d0c89',.32+r()*.62);
    }
    const stops=['1.4','2','2.8','4','5.6','8','11','16','22'];
    for(let i=0;i<9;i++)group(0,0,()=>{
     write(stops[i],.45,-200.2,'15px Mono,monospace','#050509');
     write(stops[i],0,-201.6,'15px Mono,monospace',i%8===0?'#ffad53':'#f7f6e9');
     line(0,-190,0,-184,'#eeeee8',1.9);
     if(i<8){line(-12.8,-187,-12.5,-184,'#aaa79b',1.2);line(-25.6,-186,-25,-183,'#aaa79b',1.2)}
    },-i*TAU/30);
    for(let i=0;i<21;i++)group(0,0,()=>line(0,-203,0,-193,'#f5ddc299',i%5?1.1:2),.16+i*.05);
    for(let [text,start,step] of [['TURN ME ON',2.056,.076],['50 mm',2.875,.059],['1 : 1.4',-2.727,.062]]){
     [...text].forEach((ch,j)=>group(0,0,()=>write(ch,0,-198,'700 13px Sans,sans-serif','#f3f1df'),start+j*step))
    }
    dot(198,0,5.2,'#be2814','#e27656',1.3);
   })
  },a);
  stamp('thread',-172,-172,344,344,()=>{
   for(let j=0;j<9;j++){
    const r=145+j*1.36;
    dot(0,0,r,null,grad(-r,-r,r,r,'#000208','#8a969863','#08060c','#a5987b46','#10101a'),.86)
   }
  });
  scope(()=>{
   engine.c.beginPath();engine.c.arc(0,0,238,0,TAU);engine.c.arc(0,0,182,0,TAU,true);engine.c.clip('evenodd');
   const x=engine.hoverX*90+34*cos(a);
   rect(-241,-241,482,482,grad(x-184,-155,x+137,186,'#afbacc17','#fff0','#00001731','#fff0','#ffddb112'))
  });
  // A fixed light grazes the high ridges of the rotating anodised band.
  const rake=grad(-176,-177,162,184,'#fff1d0c7','#dfedff21','#0a0a105a','#05040a8e','#ffc28f94');
  dot(0,0,238.5,null,rake,2.21);
  dot(0,0,223,null,rake,1.44);
  dot(0,0,181,null,grad(-122,-135,115,141,'#030209','#090915','#b6b2a4','#fff9ea'),2);
  dot(0,0,178.7,null,'#000007bd',2.6);
  poly([-4.4,-166,4.4,-166,0,-175],'#ff892e');
  dot(0,-158,2.7,'#ff6326');
  scope(()=>{
   dot(0,0,143);engine.c.clip();
   // The iris is the intersection of nine half-planes. A continuous
   // underlay keeps the curved leaf seams opaque even at grazing angles.
   const phi=pin*1.02-.26,d=TAU/9;
   const pupil=new Path2D();
   for(let j=0;j<9;j++){
    const a=phi+j*d,x=size*cos(a),y=size*sin(a);
    if(j===0)pupil.moveTo(x,y);else pupil.lineTo(x,y)
   }
   pupil.closePath();
   dot(0,0,145,rad(-48,-69,185,'#454459','#171923','#090b17'));
   const S=sin(d),C=cos(d),offset=.79+.26*pin;
   const ex=170*cos(offset),ey=170*sin(offset),cx=size*.44+64,cy=65+14*pin;
   for(let i=0;i<9;i++)group(0,0,()=>{
    const A=new Path2D();
    A.moveTo(size,0);A.lineTo(size*C,size*S);
    A.quadraticCurveTo(cx*C-cy*S,cx*S+cy*C,ex*C-ey*S,ex*S+ey*C);
    A.arc(0,0,170,d+offset,offset,true);A.quadraticCurveTo(cx,cy,size,0);A.closePath();
    const light=(cos(d*i+phi+engine.hoverX*.41+1.16)+1)/2;
    fill(grad(size+26,-10,0,131,color('211e24','494750',light),color('090c16','292937',light),'#1e1c29','#060712'),A);
    scope(()=>{
     engine.c.clip(A);
     // A honed edge faces its own neighbour. The overlap occludes one side.
     if(engine.dpr>=1)fade(.27+light*.38,()=>{
       stamp('brushing',-144,-144,288,288,()=>{
        const seed=rnd(853);
        for(let j=0;j<570;j++){
         const x=seed()*288-144,y=seed()*288-144;
         line(x,y,x+24,y+57,seed()>.6?'#f6efd337':'#00061e44',.3+seed()*.42)
        }
       })
     });
     engine.c.beginPath();engine.c.moveTo(size,0);engine.c.quadraticCurveTo(cx,cy,ex,ey);
     stroke('#02020a39',15);stroke('#02020a86',6);stroke('#000009ec',2.7);
     line(size,0,size*C,size*S,grad(size,0,size*C,size*S,'#211a20','#ffeac5','#b39979'),1.9);
     fade(.29+.46*light,()=>{
      engine.c.beginPath();engine.c.moveTo(size-.55,1.5);engine.c.quadraticCurveTo(cx-3,cy+2,ex-2,ey+2);
      stroke('#bdcbd4',.84)
     });
     for(let l=0;l<(engine.dpr<1?1:4);l++){
      engine.c.beginPath();engine.c.moveTo(size-l*1.7-5,5+l);engine.c.quadraticCurveTo(cx-7-2*l,cy+6,ex-l,ey+7);
      stroke('#d8d8e211',.51)
     }
    })
   },phi+i*d);
   fill(rad(-.22*size,-.28*size,size*1.4,f('fffcdf','d5fcff'),f('ffd587','6ab4ff'),f('e5772e','2451d3'),f('761620','092340')),pupil);
   stroke(grad(-size,-size,size,size,'#fff3c4','#493852','#edc078','#80594c'),1,pupil);
   scope(()=>{
    engine.c.globalCompositeOperation='lighter';
    fade(.22+.5*exposure,()=>glow(0,0,145,f('f77418','1f2daa')));
    const r=24+size*1.07;
    fade(.43+.19*exposure,()=>glow(0,0,r,f('ffe794','407afb')));
    for(let i=0;i<18;i++)group(0,0,()=>{
     const w=.85+exposure*.92,l=49+size*.93;
     fade(.29+.42*exposure,()=>poly([-w,0,0,-l,w,0],vert(0,-l,'#fffceab3','#fff2c000')))
    },i*TAU/18+phi);
    glow(0,0,113,f('ff964d','414ddb'),.011);
    const refX=64-44*engine.hoverX,refY=-63+40*engine.hoverY;
    for(const [u,r,F] of [[1.33,43,'#27d7f738'],[-1.23,44,'#8438df5e'],[-.94,13,'#f75e653b'],[1,8,'#9bceff4a'],[-.83,6,'#d2ffa783']]){
     glow(refX*u,refY*u,r,F)
    }
   });
   // A fine common grind is enough when the blades are subpixel.
   if(engine.dpr<1)stamp('satin',-144,-144,288,288,()=>{
    const seed=rnd(853);
    for(let j=0;j<280;j++){
     const x=seed()*288-144,y=seed()*288-144;
     line(x,y,x+26,y+34,'#f6efd321',.49)
    }
   });
   // Ghost images move in opposition on the front and rear elements.
   const shift=engine.hoverX*21+8*pin, lift=engine.hoverY*14;
   group(shift,lift,()=>{
    path('M-108 -61Q-61 -144 39 -116L20 -94Q-44 -107 -86 -47Z',grad(-86,-89,5,-67,'#8fdeff43','#5254ce17','#a8a1ff09'));
    path('M-85 -86Q-40 -126 21 -117',null,grad(-85,-86,21,-117,'#d0f6ff00','#a4ece5bd','#c286ff20'),2.2);
   });
   group(-shift*.62,-lift*.83,()=>{
    dot(50,40,67,null,grad(18,-13,83,92,'#6145ed00','#633df309','#ab60ff54','#ff9f5d31'),1.41);
    path('M36 105Q97 97 111 27L116 35Q108 104 36 105',vert(26,104,'#b6daff18','#5881ff69','#ff8f5152'));
   });
   // Coated interfaces move by different parallax factors.
   group(engine.hoverX*10,engine.hoverY*13,()=>{
    for(let j=0;j<4;j++)dot(0,0,117+j*7.2,null,grad(-110,69,103,-86,'#5355af24','#8adcff00','#ac3cf937','#f2b8632f'),j===1?2:.86);
    path('M-134 2Q-115 -129 13 -130C-66 -110 -71 -50 -134 2',grad(-119,-46,9,-114,'#3479ff4f','#6fc9ff0d','#ffad502b'));
    path('M71 99Q110 81 111 32L102 31Q98 75 71 99',vert(29,92,'#b194ff09','#7662b550'))
   });
   stamp('glassNoise',-144,-144,288,288,()=>{const r=rnd(89);for(let i=0;i<250;i++)dot(r()*288-144,r()*288-144,r()*.65,'#e8ecfa2c')});
   group(engine.hoverX*18,engine.hoverY*22,()=>{
    path('M-132 -26Q-83 -152 54 -121Q-14 -103 -48 -41Q-97 -51 -132 -26',grad(-91,-111,-52,-40,'#b2e3fd55','#7175fd04'));
    path('M-110 -68Q-80 -118 -17 -125',null,'#ffffff75',2.5);
    path('M28 129Q102 116 119 36Q99 91 28 129','#b296ff95');
    oval(-62,-69,17,10,'#ffddca29');dot(46,44,12,'#86bcff26');dot(71,78,7,'#bce6fa40');dot(-71,-70,5,'#fff9e947')
   });
   stamp('lensShadow',-153,-153,306,306,()=>{track(-143,-143,286,286,143,24,3,5,'#050319ec');dot(0,0,140,null,'#5b66af55',1.1)});
   gloss(0,0,140,.23)
  });
  fade(.2*k,()=>dot(0,0,239,grad(-140,-220,100,171,'#2d4893','#02020a','#000008')))
 },0,1-.008*engine.press)
}



}
