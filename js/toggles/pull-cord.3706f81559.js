// Pull Cord
export const spec = {
  "day": "f4e3cc",
  "night": "161525",
  "glow": "433047",
  "cast": "#fff79cef",
  "bounds": [
    500,
    292,
    556,
    522,
    108
  ],
  "grip": [
    648,
    408,
    115,
    250
  ],
  "gesture": "pull the cord",
  "distance": 99,
  "stiffness": 13.5,
  "damping": 0.96,
  "throwTime": 0,
  "tilt": 0,
  "assets": {
    "shade": "/images/pull-cord/shade.3493508f21.webp?v=r18h",
    "shadeN": "/images/pull-cord/shadeN.b41bc0e8d0.webp?v=r18h"
  },
  "scale": 1.15,
  "cursor": "ns-resize",
  "slug": "pull-cord",
  "name": "Pull Cord",
  "model": "lamp",
  "label": "Light",
  "invert": true,
  "face": "Cord",
  "span": 1100,
  "phone": 0.85,
  "cell": 0.74,
  "fonts": [],
  "stageClass": "cord",
  "hanging": true,
  "castY": 258,
  "castSize": 251,
  "sound": true,
  "direct": true
};

export function create(engine) {
  const { PI, TAU, abs, box, clamp, color, dot, ease, effects, fade, floor, gloss, glow, grad, group, horiz, line, lit, max, metal, min, mix, motion, oval, path, pow, rad, ramp, rect, rnd, s, scope, sin, snap, sqrt, stamp, state, stroke, thumb, vert, wake } = engine;
  let dragX = 0, dragY = 0, releaseT = -9, cord = 0, cordV = 0, toss = 0;
  let swing = 0, omega = 0, chainX = 0, chainV = 0;
  let flex = 0, flexV = 0, heat = 1, bob = 0, bobV = 0, weightRoll = 0, rollV = 0;
  // A pull takes up the links, tensions the spring, and unlocks the final travel.
    let autoPull = null, returning = false, filament = 1 - engine.goal, rattle = 0, rattleV = 0;
  function tripLamp(off, energy) {
    if (!motion.matches) {
      bobV -= 98 + 66 * energy;
      omega += .035 + energy * .05;
      rattleV += 4 + energy * 4;
    }
    effects.latch(!off, energy);
  }
  function handLamp(d, dx, dy, age) {
    const sideways = d.weight + dx;
    const pull = max(0, dy + min(24, (sideways ** 2 - d.weight ** 2) / 365));
    const travel = d.stretch + (65 - d.stretch) * (1 - Math.exp(-pull / 72));
    const load = ramp(pull, 24, 42);
    const energy = clamp(abs(pull - d.lastPull) / age / 760);
    if (!d.engaged && pull >= 42) {
      d.engaged = true;
      state(!d.was);
      tripLamp(engine.goal, energy);
    } else !d.engaged && pull > 5 && floor(pull / 8) > floor(d.lastPull / 8) && effects.bead(.08 + .46 * energy, clamp((148 + sideways) / 640, -.4, .4));
    cord = clamp(travel + (d.engaged ? 7 : 2.6 * -load), 0, 65);
    d.lastPull = pull;
    d.peak = max(d.peak, cord);
    cordV = 0;
    motion.matches && (engine.pos = engine.goal);
  }
  function tapLamp() {
    if (motion.matches) {
      state(!engine.goal);
      tripLamp(engine.goal, .7);
      return;
    }
    // The short mechanical stroke is part of the simulated object, including at quarter speed.
        autoPull = {
      t: 0,
      start: max(0, cord),
      before: engine.goal,
      linked: false
    };
    returning = false;
    state(!engine.goal);
  }
  function stepLamp(h) {
    if (autoPull) {
      const a = autoPull;
      a.t += h;
      cord = mix(a.start, 40, ease(a.t / .108));
      cordV = 0;
      if (a.t > .022 && !a.linked) {
        a.linked = true;
        effects.bead(.35);
      }
      if (a.t >= .096) {
        autoPull = null;
        tripLamp(engine.goal, .78);
        chainV += 74;
        cordV = 142;
        returning = true;
      }
    }
    // Chain pivot stays on the underside of the shade. A sideways release imparts torque.
        const tgt = engine.down ? clamp(engine.down.weight + dragX + swing * 420, -128, 128) : 0;
    chainV += ((tgt - chainX) * (engine.down ? 2430 : 70) - chainV * (engine.down ? 85 : 3.92)) * h;
    chainX = clamp(chainX + chainV * h, -136, 136);
    const force = engine.down ? .00065 * -chainX + cord * .00032 : 0;
    omega += (43 * (force - swing) - omega * 3.36 + chainV * .0006) * h;
    swing = clamp(swing + omega * h, -.1, .1);
    flexV += (205 * (.024 * -chainV + omega * 12 - flex) - flexV * 10) * h;
    flex = clamp(flex + flexV * h, -19, 19);
    rollV += (131 * (.004 * -chainX + chainV * .00062 - weightRoll) - rollV * 5.7) * h;
    weightRoll = clamp(weightRoll + rollV * h, -.8, .8);
    bobV += (-685 * bob - 22 * bobV) * h;
    bob += bobV * h;
    rattleV += (-1220 * rattle - 24 * rattleV) * h;
    rattle += rattleV * h;
    if (!engine.down && !autoPull) {
      cordV += (-462 * cord - 24 * cordV) * h;
      cord += cordV * h;
      if (returning && cord < 3) {
        returning = false;
        cordV < -35 && effects.bead(clamp(-cordV / 460) * .76, .21,true);
      }
      abs(cord) + abs(cordV) < .025 && (cord = cordV = 0);
    }
    const off = autoPull ? autoPull.before : engine.goal;
    filament = snap(filament, 1 - off, off ? 8.9 : 27, h);
    heat = snap(heat, filament, off ? 14 : 20, h);
  }
  function reset(p) {
    dragX = dragY = cord = cordV = toss = 0;
    releaseT = -9;
    swing = omega = chainX = chainV = flex = flexV = bob = bobV = weightRoll = rollV = rattle = rattleV = 0;
    filament = heat = 1 - p;
    autoPull = null;
    returning = false;
  }
  function bodyTick(dt) {
    if (motion.matches) return;
    const n = Math.ceil(dt * 200) || 1, h = dt / n;
    for (let q = 0; q < n; q++) stepLamp(h);
  }
  function bodiesMoving() {
    return !!autoPull || abs(rattle) + abs(rattleV) + abs(omega) + abs(swing) + .002 * (abs(chainX) + abs(chainV) + abs(flex) + abs(flexV) + abs(bob) + abs(bobV)) + abs(weightRoll) + abs(rollV) + abs(heat - (1 - engine.goal)) > .00045;
  }
  function advance(h) {
    const w = s.stiffness, damp = s.damping;
    let force = engine.goal - engine.pos;
    // Magnetic ends, a cam with eight shallow detents and the fan's over-centre joint.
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
    engine.down, advance(direct ? h * engine.speed : h);
    engine.raw = clamp(engine.pos, -(s.overtravel || 0), 1 + (s.overtravel || 0));
    bodyTick(h);
  }
  function light() {
    let v = clamp(engine.raw);
    v = 1 - heat;
    return v;
  }
  function scheduleNext() {
    const moving = abs(cord) + abs(cordV) + abs(engine.velocity) + abs(engine.hoverX - engine.fx) + abs(engine.hoverY - engine.fy) + abs(engine.hot - engine.hover) + abs(+!!engine.down - engine.press) > .0001 || !engine.down && (engine.pos !== engine.goal || bodiesMoving()) || engine.down;
    moving ? wake() : engine.selected===engine.item && heat > 0 && wake(41);
  }
  function pressButton() {
    releaseT = engine.clock;
    tapLamp();
    return;
  }
  function begin(q) {
    dragX = dragY = engine.velocity = cordV = 0;
    autoPull && (autoPull = null);
    returning = false;
    Object.assign(engine.down, {
      weight: chainX - swing * 420,
      stretch: max(0, cord),
      engaged: false,
      lastPull: 0,
      peak: 0
    });
  }
  function pointOver(q, e) {}
  function drag(d, q, dx, dy, age) {
    d.lateral = mix(d.lateral, clamp((dx - dragX) / age, -990, 990), .58);
    dragX = dx;
    dragY = dy;
    let u = dx / s.distance, next = d.start + u;
    handLamp(d, dx, dy, age);
    next = d.engaged ? 1 - d.was : d.was;
    next = clamp(next);
    motion.matches && (engine.pos = next);
  }
  function release(d, cancel, fresh) {
    if (cancel) {
      engine.velocity = 0;
      cordV = 0;
      autoPull = null;
      returning = false;
      effects.silence("lamp");
      state(d.engaged ? !d.was : d.was);
      return;
    }
    fresh || (engine.velocity = 0);
    let finish = engine.pos + (abs(engine.velocity) > .45 ? engine.velocity * s.throwTime : 0) > .5;
    finish = d.engaged ? !d.was : d.was;
    omega += clamp(.00073 * -dragX, -.15, .15);
    chainV = clamp(chainV * .27 + (fresh ? d.lateral * .23 : 0), -345, 345);
    engine.velocity = 0;
    cordV = -min(94, cord * 2.6);
    bobV += min(64, cord * 1.4);
    returning = d.peak > 11;
    releaseT = engine.clock;
    state(finish);
  }
  function blur() {
    autoPull = null;
    returning = false;
  }
  function hide() {
    effects.silence("lamp");
    autoPull = null;
    returning = false;
  }
  return {
    audioPose:()=>[cord,chainX],
    draw: lamp,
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

// 02 · The dome and the brass pull are separate pendulums.
function lamp(p,t){
 const on=thumb?1-p:heat,dark=1-on;
 const swingAngle=thumb?0:swing,weight=thumb?0:chainX;
 const L=173+(thumb?0:max(-9,cord)+engine.press*4+bob);
 const red=(x,y)=>color(x,y,dark);
 group(500,0,()=>group(-500,0,()=>fade(on,()=>{
  glow(500,353,389,'#ffae47c6',.611);
  glow(500,412,297,'#ffdf94ad',.6);
  scope(()=>{
   engine.c.globalCompositeOperation='screen';
   glow(500,389,339,'#ffdd7263',.6);
   for(let i=0;i<4;i++)path('M'+(247-i*4)+' 324L'+(134-i*14)+' 592H'+(866+i*14)+'L'+(753+i*4)+' 324Z',vert(320,590,'#ffbc3113','#ffe38300'));
   const r=rnd(3772);
   for(let i=0;i<36;i++){
    const x=248+r()*490+8*sin(t*.47+i),y=554-((r()*184+t*(4+9*r()))%184);
    fade(max(0,sin((y-362)/205*PI))*.57,()=>dot(x,y,.44+r()*.95,'#fffcdf'))
   }
  })
 })),swingAngle);

 group(500,0,()=>{
  group(-500,0,()=>{
   rect(493,-5,14,66,horiz(493,507,'#181314','#41363a','#130e12','#281f20'));
   for(let i=0;i<16;i++)line(494,4*i,506,4*i-5,'#ffffff14',1.55);
   const y=288,x=648;
   const bow=thumb?0:flex;
   // The pull moves along a curved chain, with length conserved through its swing.
   const vlen=sqrt(max(1,L*L-weight*weight-4.5*bow*bow));
   const chain=u=>[x+weight*u-bow*sin(PI*u)+rattle*5*sin(u*TAU*1.8)*sin(PI*u),y+vlen*u];
   const [bx,by]=chain(1);
   lit('shade',217,23,566,414,dark);
   // The pull casts an oblique moving shadow inside the shade, never on top of the rim.
   fade(on*.61,()=>{
    const e=chain(.36);
    path('M650 288L'+(e[0]+39)+' 357L'+(e[0]+27)+' 360L646 288Z',vert(289,359,'#66301283','#9b572400'))
   });
   // Stippled vitreous enamel, rolled lip and high strip reflections.
   const shift=engine.hoverX*29-280*swingAngle;
   scope(()=>{
    const dome=new Path2D('M239 295C251 175 363 100 498 100C627 100 747 176 761 295Q510 231 239 295');
    engine.c.clip(dome);
    stamp('orangePeel',236,98,528,201,()=>{
     const r=rnd(912);
     for(let j=0;j<3150;j++)dot(237+r()*527,100+r()*196,.17+r()*.55,j%2?'#ffc99521':'#3a08081b')
    });
    stamp('scuffs',236,98,528,201,()=>{
     const r=rnd(931);
     for(let j=0;j<86;j++){
      const x=261+r()*473,y=132+r()*148;
      line(x,y,x+1+r()**4*10,y+(500-x)*.009,'#ffe9b447',.75)
     }
    });
    group(shift,0,()=>{
     path('M312 197Q357 125 472 116Q375 132 327 199Z',grad(318,195,470,114,'#fff0','#fff7db69','#fff0'));
     path('M546 111Q642 121 709 211L703 209Q652 139 546 111',vert(115,214,'#fff0','#fffbd643','#fff0'));
     path('M262 240Q304 137 476 102Q355 134 310 229Z',vert(122,237,'#ffead638','#ffedd800'));
     path('M528 106Q665 128 724 233L714 234Q669 150 528 106',vert(108,237,'#fff1e000','#fff5d421','#fff0'));
     glow(668,178,54,'#fff9f647',.34)
    })
   });
   path('M232 313C265 256 732 252 771 310',null,grad(263,279,736,274,'#ffe7b638','#ffdb9a82','#ffdf9700','#ffffff49'),1.29);
   for(let j=0;j<6;j++)line(485,54+j*3.1,515,53+j*3.1,horiz(485,515,'#37211c43','#ffdda76f','#0003'),.78);
   scope(()=>{
    dot(500,332,81.4);engine.c.clip();engine.c.clip(new Path2D("M405 283Q501 276 595 283V422H405Z"));rect(412,278,176,136,vert(278,414,'#2615274b','#0000','#ffedd913'));
    group(500,332,()=>{
     fade(.96,()=>dot(0,0,82,rad(-12,7,91,'#fff6da00',[.74,'#f0fcff00'],'#adceff39')));
           // Frosted gas envelope, a glass stem and coiled tungsten on two lead wires.
      const inc=thumb?on:filament;
      fade(.54*(1-on)+.08,()=>{
        path('M-9 -59L-9 -29Q-9 -21 -14 -17L14 -17Q9 -21 9 -29L9 -59Z',vert(-51,-16,'#281928b0','#9797ae35','#98a5bb75'),'#cbcfea46',1);
        path('M-6 -48L-6 -25L-10 -21M3 -46L3 -23',null,'#fff7e640',.95);
        for(let i of [-1,1]){
          const x=i*7;
          line(x,-24,i*26,3,'#1f141b9c',1.8);line(x-.67,-24,i*26-.67,3,'#ffdda450',.8)
        }
      });
      const coil=new Path2D();
      for(let m=0;m<=84;m++){
        const x=m/84,xx=x*52-26,yy=3+5.75*sin(PI*x)+1.65*sin(x*42*PI);
        m===0?coil.moveTo(xx,yy):coil.lineTo(xx,yy)
      }
      stroke('#61433173',1.18,coil);
      fade(pow(inc,.56),()=>{
        glow(0,9,70,'#ff8228a9',.72);
        glow(0,8,49,'#ffedaedb',.6);
        glow(0,6,40,'#fffce9e1',.4);
        stroke('#ffa32bc6',4.7,coil);stroke('#fffbe8',2.05,coil)
      });
      scope(()=>{
        engine.c.globalCompositeOperation='screen';
        fade(pow(inc,.59),()=>{
          glow(0,6,63,'#fff0b6eb',.68);
          glow(0,7,44,'#ffffff',.38)
        })
      });
      // As the glass dims the exposed coil remains amber for a fraction of a second.
      const ember=clamp(4*(on-inc))*(1-on);
      fade(ember,()=>{
       glow(0,6,39,'#ff611054',.31);stroke('#ed5017',2.4,coil);stroke('#ffba4c',1.25,coil)
      });
      const flare=clamp(inc-on);
      fade(flare,()=>glow(0,7,83,'#ff7329c6',.7));
      path('M-57 39C-31 83 30 77 57 43Q10 89 -57 39Z',horiz(-57,57,'#ffefcd00','#fff8eb86','#ffefcd00'));
      path('M44 -39Q78 -12 68 22Q70 2 54 -17Z',vert(-39,22,'#d9eeff04','#e5f4ff4c','#fff4ca0c'));
fade(.24+dark*.24,()=>path('M-67 -12Q-72 35 -34 55Q-65 31 -62 -15Z',vert(-17,56,'#eaffff1a','#fff9de','#ffe9bc00')));
     fade(.21+.47*dark,()=>{
      dot(0,0,76,null,grad(-59,-38,61,59,'#fffcdbb0','#fff0','#ecd2be57'),1.25);
      oval(-37+shift*.22,38,13,3.4,'#ffffe43e')
     });
     gloss(0,0,79,.32)
    })
   });
   fade(on,()=>{
    glow(500,346,161,'#ffbd3f72');glow(500,366,121,'#fff8c0b6');
    glow(500,350,85,'#fffefac2')
   });
   fade(.3*abs(engine.hoverX),()=>glow(415+engine.hoverX*53,198,89,'#ffddd2a8',.37));
   oval(x,y+2,6,2.5,'#110700aa');box(x-3.8,y-1,7.6,9,1.5,metal(x-3.8,7.6));engine.c.beginPath();engine.c.moveTo(x,y+5);
   for(let j=1;j<=32;j++)engine.c.lineTo(...chain(j/32));stroke(red('985516','98674f'),1.65);
   const cnt=L/6.32;
   for(let j=1;j<cnt-.36;j++){
    const [a,b]=chain(1-j/cnt);
    dot(a+.42,b+.81,3.03,'#29100e70');dot(a,b,2.79,rad(a-1,b-1,4,red('fffce3','fff3d6'),red('e6b355','a88065'),red('5f3414','512a29')))
   }
   group(bx,by,()=>{
     fade(on*.38,()=>glow(-12,11,24,'#ffc87087'));
    box(-7,-6,14,19,4,metal(-7,14));
    for(let i=0;i<4;i++)line(-6,-4+i*3,6,-4+i*3,'#462415a6',.86);
    dot(0,22,19,rad(-7,15,30,red('fff7c5','fff3cb'),red('e7b75f','b5926a'),red('a36525','613931'),red('60300b','1e1123'),red('ffe598','d79870')));
    scope(()=>{
       dot(0,22,18.3);engine.c.clip();
       const x=clamp(-weight*.063-13*swingAngle,-7,7);
       group(x,0,()=>{
        path('M-29 20Q-3 30 27 15L27 19Q0 33 -29 23Z',vert(16,28,'#32161410','#4020136e','#ffc97245'));
        path('M-18 11Q-6 5 8 10L5 12Q-6 9 -18 15Z','#fff6cf69');
        oval(-8,12,3.5,1.55,'#fff9e6ce');
        fade(.22+.36*on,()=>glow(-11,17,7,'#fff8ce'))
       })
     });
     oval(-7,13,4,2,'#ffffe792');oval(7,19,1.5,6.2,'#fff2cf70')
    dot(0,22,17.6,null,grad(-12,12,11,35,'#fff6add6','#210c0833','#fbd475'),.67);
    path('M-13 32Q-1 40 12 31',null,'#5e2a1374',1.1);
    glow(0,5,9,'#2a0d078b',.36);
    oval(0,22,18.2,18.2,null,vert(4,41,'#ffe9a787','#70251636','#31171981','#fbd8989d'),.91);
    path('M-16 26Q-3 37 16 26',null,'#5215084a',.76);
    path('M-16 28Q-3 39 16 28',null,'#ffd39861',.88)
   },thumb?0:weightRoll)
  })
 },swingAngle)
}



}
