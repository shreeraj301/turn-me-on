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
    "optics": "/images/aperture/optics.c9fd65cff3.webp?v=r18h"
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
    if(moving)wake();
    else if(!thumb && engine.selected===engine.item && engine.visible)wake(72);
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
 const k=1-pow(exposure,.382);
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
   const c=engine.c;
   const dx=engine.hoverX*13+sin(.68*t)*2.3,dy=engine.hoverY*12+cos(.53*t)*1.6;
   const d=TAU/9,phi=-.37+.83*pin;
   // The guide ring turns all nine leaves together. Continue the cutting
   // edge under the next leaf along its tangent, then back to the race.
   const r=size,ex=r*cos(d),ey=r*sin(d);
   const bow=r*(1+.061*r/110),cx=bow*cos(d/2),cy=bow*sin(d/2);
   const tip=.94+.29*pin,tx=165*cos(tip),ty=165*sin(tip);
   const reach=29+57*pin;
   const bx=r-reach*sin(.21),by=reach;
   const turn=(x,y)=>[x*cos(d)-y*sin(d),x*sin(d)+y*cos(d)];
   dot(0,0,145,'#10121b');
   group(-dx*.42,-dy*.42,()=>{
    function diaphragm(){
     const c=engine.c;
     const leaf=new Path2D();
     leaf.moveTo(r,0);leaf.quadraticCurveTo(cx,cy,ex,ey);
     leaf.quadraticCurveTo(...turn(bx,by),...turn(tx,ty));
     leaf.arc(0,0,165,tip+d,tip,true);
     leaf.quadraticCurveTo(bx,by,r,0);
    for(let i=0;i<9;i++)group(0,0,()=>{
     const sheen=.5+.5*cos(phi+i*d+.72);
     fill(grad(r,0,tx,ty,color('23242a','626361',sheen),color('13161c','36383c',sheen),'#0a0a11'),leaf);
     function finish(){
      stamp('leafFinish',-146,-146,292,292,()=>{
       const seed=rnd(931);
       engine.grain(-146,-146,292,292,.24,.65);
       for(let j=0;j<235;j++){
        const a=seed()*287-144,b=seed()*287-144;
        line(a,b,a-7,b+32,seed()<.5?'#fff9dd22':'#00021147',.45)
       }
      });
     }
     if(engine.dpr>=1)scope(()=>{
      c.clip(leaf);
      finish();
      c.beginPath();c.moveTo(r,0);c.quadraticCurveTo(bx,by,tx,ty);
      stroke('#02030640',13);stroke('#00010583',5);stroke('#020207',2.4);
      c.beginPath();c.moveTo(r+1,0);c.quadraticCurveTo(bx+1,by,tx+1,ty);
      stroke('#d7deda9c',.86);
     });
     else {
      c.beginPath();c.moveTo(r,0);c.quadraticCurveTo(bx,by,tx,ty);
      stroke('#00010a56',6);stroke('#020207',1.8)
     }
     c.beginPath();c.moveTo(r,0);c.quadraticCurveTo(cx,cy,ex,ey);
     stroke('#070508',3);stroke('#ddd9bd8f',.92)
    },phi+i*d);
    if(engine.dpr<1)stamp('micrograin',-146,-146,292,292,()=>{
      engine.grain(-146,-146,292,292,.155,.65)
    });
    }
    // Retain the two end poses while the reflections keep drifting.
    if(pin===0||pin===1)stamp('stop'+pin,-152,-152,304,304,diaphragm);
    else diaphragm();
    // Rear element and out-of-focus light sources are behind the stop.
    scope(()=>{
     c.beginPath();c.moveTo(r*cos(phi),r*sin(phi));
     for(let i=0;i<9;i++){
      const a=phi+i*d;
      c.quadraticCurveTo(cx*cos(a)-cy*sin(a),cx*sin(a)+cy*cos(a),r*cos(a+d),r*sin(a+d))
     }
     c.closePath();c.clip();
     dot(0,0,125,rad(-28,-33,148,'#20373a','#101a23','#03050d','#110d17'));
     group(-dx,-dy,()=>{
      stamp('rear',-115,-115,230,230,()=>{
      for(let j=0;j<7;j++){
       const radius=88+j*3.3;
       dot(0,0,radius,null,grad(-76,-75,65,78,'#080614','#374642','#080913','#75624c','#000108'),1.55)
      }
      dot(0,0,85,rad(-31,22,114,'#040508','#060a0f','#102028','#04050c'),grad(-64,61,52,-75,'#c09859','#102923','#55778c'),1.4);
      glow(41,46,67,'#8453274a');
      });
      fade(.22+.55*exposure,()=>{
       for(const [x,y,b,tint] of [[-68,-22,18,'#77b8ae64'],[45,39,13,'#ffc36e6d'],[67,28,9,'#ffa55560'],[29,55,5,'#fff6c384']]){
        const rr=b*(.35+.65*r/110);
        dot(x,y,rr,rad(x,y,rr,tint,[.83,tint],'#fff0'))
       }
      })
     });
     dot(0,0,r,rad(0,0,r,'#0000',[.78,'#0000'],'#00010ac4'))
    });
   });
   // Blackened concentric baffles and polished retaining bevels.
   stamp('baffles',-144,-144,288,288,()=>{
    dot(0,0,131,null,'#06070c',24);
    for(let j=0;j<8;j++){
     const b=120+j*2.83;
     dot(0,0,b,null,grad(-101,-80,86,105,'#16141c','#47453b','#070812','#555c63','#151722'),1.25)
    }
    dot(0,0,118,null,grad(-65,-97,94,85,'#040308','#16121b','#8d8268','#3b413d'),2.2);
    dot(0,0,139,null,grad(-110,45,132,-48,'#cfac75','#243738','#07101a','#778e89'),1.8);
    dot(0,0,142,null,'#00030a',3)
   });
   // Convex front glass. Multiple coated surfaces reflect the same window
   // at different magnifications and on opposite sides of the optical axis.
   dot(0,0,142,rad(0,0,143,'#08072300',[.62,'#061d2a1a'],[.83,'#05061776'],[.95,'#253f5155'],'#07070fb3'));
   stamp('window',-166,-166,332,332,()=>{
    glow(-63,-74,100,'#267bbc59');
    path('M-132 -25 Q-96 -148 39 -122 Q-44 -105 -75 -32Z',grad(-90,-123,-53,-30,'#9beafa73','#3ba2ce3b','#3b498321'));
    path('M-115 -41 Q-105 -69 -82 -86 L-64 -70 Q-79 -56 -86 -35Z M-78 -90 Q-51 -109 -23 -109 L-29 -86 Q-48 -82 -61 -73Z',grad(-95,-99,-71,-42,'#e1fff7bc','#95ffe458','#76ccb820'));
    path('M-124 -50 Q-87 -137 10 -132',null,grad(-113,-54,0,-129,'#6ce6ff00','#ccfff6','#94c7ae00'),2);
    path('M34 128 Q112 111 129 27 Q111 100 34 128','#e694c39e');
    oval(-48,-55,10,7,'#c6ffd74b');
    dot(-51,-57,3,'#edffe4be')
   },dx,dy);
   stamp('ghost',-142,-142,284,284,()=>{
    glow(70,62,71,'#9735885e');
    path('M35 104 Q91 87 100 24 L85 31 Q77 76 35 104',grad(35,105,93,33,'#ffb04f54','#cd54c662','#6c23b520'));
    dot(42,47,10,'#d771c92e','#e1a5c644',.95);
    dot(53,58,4,'#fed89387');
    dot(-37,-38,5,'#96f7c895');
    dot(0,0,109,null,grad(-84,69,92,-58,'#d7874c41','#89e6b200','#53b79c80'),1.2)
   },-dx*.75,-dy*.75);
   stamp('dust',-144,-144,288,288,()=>{
    const seed=rnd(421);
    for(let j=0;j<154;j++)dot(seed()*284-142,seed()*284-142,seed()**3*.88,'#f9efcd60')
   })
  });
  fade(.2*k,()=>dot(0,0,239,grad(-140,-220,100,171,'#2d4893','#02020a','#000008')))
 },0,1-.008*engine.press)
}



}
