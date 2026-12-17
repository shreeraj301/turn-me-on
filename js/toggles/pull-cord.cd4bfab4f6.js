// Pull Cord
export const spec = {
  "day": "f4e3cc",
  "night": "161525",
  "glow": "433047",
  "cast": "#fff79cef",
  "bounds": [
    500,
    301,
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
  "tall": true,
  "hanging": true,
  "castY": 258,
  "castSize": 251,
  "sound": true,
  "direct": true
};

export function create(engine) {
  const { PI, TAU, abs, box, clamp, color, dot, ease, effects, fade, floor, gloss, glow, grad, group, horiz, line, lit, max, metal, min, mix, motion, oval, path, pow, rad, ramp, rect, rnd, s, scope, sin, snap, sqrt, stamp, state, stroke, thumb, vert, wake } = engine;
  let weave;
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
    // Project angular gravity and centripetal acceleration onto the horizontal axis.
    const length=158+cord, z=sqrt(max(1,length*length-chainX*chainX));
    const free=-10900*chainX*z/(length*length)-chainX*(chainV/z)**2-3.45*chainV;
    chainV += (engine.down ? (tgt-chainX)*2430-85*chainV : free)*h;
    chainX = clamp(chainX + chainV * h, -136, 136);
    const force = engine.down ? .00065 * -chainX + cord * .00032 : 0;
    omega += (38 * (force - sin(swing)) - omega * 3.36 + chainV * .0006) * h;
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
    moving ? wake() : engine.selected===engine.item && wake(48);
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
  // The braid repeats every four picks. Alternate which yarn passes over the crossing.
  function flexCord(top, bottom, width, copper, bend, phase) {
    if (!weave) {
      const canvas=engine.buffer(48,96), ctx=canvas.getContext('2d');
      ctx.lineCap='round';
      for(let row=-3;row<12;row++) for(let col=-2;col<=6;col++){
        const dir=(col+row)%2?1:-1;
        for(const [dy,w,ink] of [[0,10,'#14070596'],[-1,7,copper?'#d44622':'#554742'],[-3,2,'#ffddab93'],[0,1,'#240a0866']]){
          ctx.strokeStyle=ink;ctx.lineWidth=w;ctx.beginPath();
          ctx.moveTo(col*12-6,row*12-dir*6+dy);
          ctx.quadraticCurveTo(col*12,row*12+dy-2,col*12+6,row*12+dir*6+dy);
          ctx.stroke();
        }
      }
      weave=engine.c.createPattern(canvas,'repeat');
    }
    const w=width/2, mid=(top+bottom)/2, k=width/48;
    const contour=new Path2D();
    contour.moveTo(-w,top); contour.quadraticCurveTo(-w+bend,mid,-w,bottom);
    contour.lineTo(w,bottom); contour.quadraticCurveTo(w+bend,mid,w,top);
    scope(()=>{
      engine.c.clip(contour);
      rect(-width,top,width*2,bottom-top,copper?'#771704':'#251f23');
      scope(()=>{
        engine.c.translate(0,bottom);engine.c.scale(k,k);
        rect(-52,(top-bottom)/k,104,(bottom-top)/k,weave);
      });
      rect(-width,top,width*2,bottom-top,horiz(-w,w,'#120607f7','#21081058',copper?'#ff733737':'#fce7c321','#230b1242','#130810c9','#130608'));
      const x=-w*.35+phase;
      rect(-width,top,width*2,bottom-top,grad(x-4,top,x+4,top+.013,'#fff0','#ffdfb646','#fff0'));
      rect(-width,bottom-21,width*2,21,vert(bottom-21,bottom,'#16070200','#160702c4'));
    });
  }
  function screw(x,y,r){
    dot(x,y,r+.9,'#28150c');
    dot(x,y,r,grad(x-r,y-r,x+r,y+r,'#ffeeae','#b37939','#6e3b18','#fff5be'));
    line(x-r*.73,y+r*.42,x+r*.73,y-r*.42,'#331914',r*.48);
  }

function lamp(p,t){
 const live=engine.selected===engine.item&&!motion.matches;
 if(!live)t=0;
 const breeze=live?.0028*sin(t*1.46)+.0013*sin(t*2.36):0;
 const on=thumb?1-p:heat,dark=1-on;
 const swingAngle=thumb?0:swing+breeze,weight=thumb?0:chainX-1.4*sin(t*1.48);
 const L=158+(thumb?0:max(-9,cord)+engine.press*4+bob);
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

 // Tension straightens the middle of the flex. Both ends stay pinned.
 const span=engine.ext+90;
 group(500-52*sin(swingAngle),52,()=>{
   flexCord(-span,0,16,false,1.5*sin(.7*t)+swingAngle*25,engine.hoverX*2);
 },Math.atan2(52*sin(swingAngle),span));
 group(500,0,()=>{
  group(-500,0,()=>{

   const y=309,x=648;
   const bow=thumb?0:flex;
   // The pull moves along a curved chain, with length conserved through its swing.
   const vlen=sqrt(max(1,L*L-weight*weight-4.5*bow*bow));
   const chain=u=>[x+weight*u-bow*sin(PI*u)+rattle*5*sin(u*TAU*1.8)*sin(PI*u),y+vlen*u];
   const [bx,by]=chain(1);
   scope(()=>{
     // Clip the baked diffuser and restore the back lip across the opening.
     const cutout=new Path2D('M198 0H802V440H198Z M410 315V438H590V315Z');
     engine.c.clip(cutout,'evenodd');
     lit('shade',217,23,566,414,dark);
   });
   oval(500,324,262,46,rad(494,306,269,red('fff4c8','877167'),red('ffda94','534847'),red('f1964f','282334')),red('ffc97a','312331'),1);
   path('M238 324C240 383 760 387 762 324',null,vert(324,372,'#47161888',red('be5628','311722')),3);
   path('M243 324C246 379 754 382 757 324',null,red('fff2b6','957667'),1.4);
   // A two-piece gland with a recessed slotted set screw above the lock ring.
   oval(500,80,51,7,'#220b0980');
   for(const [y,w,h] of [[31,22,17],[41,38,20],[61,32,12],[71,80,8],[78,91,5]]){
     box(500-w/2,y,w,h,3,metal(500-w/2,w),'#381708',1);
     line(502-w/2,y+1,498+w/2,y+1,'#fff5c2bd',1);
   }
   screw(506,51,5);
   for(let i=0;i<4;i++)line(484,63+i*2,516,62+i*2,'#432214bf',1);
   for(let i=-38;i<=38;i+=2)line(500+i,73,500+i-.6,77,'#48200a80',.84);
   // The pull casts an oblique moving shadow inside the shade, never on top of the rim.
   fade(on*.61,()=>{
    const e=chain(.29);
    path('M650 309L'+(e[0]+39)+' 357L'+(e[0]+27)+' 360L646 309Z',vert(289,359,'#66301283','#9b572400'))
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
   // Rolled enamel, with tiny losses exposing the dark base coat.
   for(const [x,y,w] of [[317,280,7],[325,279,2],[685,280,4],[739,297,6],[263,298,3]]){
     line(x,y+1,x+w,y,'#ffddb177',2);
     line(x,y,x+w*.75,y-1,'#341712be',1.6);
   }
   // The reflector seen through the outer wall bends upwards at the edge.
   group(500,346,()=>{
     engine.c.clip(new Path2D('M-89 -61Q0 -70 89 -61V85H-89Z'));
     scope(()=>{
       dot(0,0,81);engine.c.clip();
       rect(-83,-68,166,151,rad(-19,-21,119,'#ffffff08','#7eafd817','#ccedff59'));
       path('M-81 -40Q0 -67 81 -40L81 1Q0 48 -81 1Z',vert(-60,26,red('ffe8a6','96816b'),red('ffc75d','67534a')),red('c76330','261821'),2);
       path('M-81 2Q0 51 81 2',null,'#ffecb292',1.35);
       fade(.55,()=>glow(0,5,89,red('ffbb39','142441')));
       // Fused stem, exhaust tip, lead-in wires and a central support.
       box(-29,-75,58,22,6,metal(-29,58),'#532918',1.5);
       for(let i=0;i<3;i++)line(-27,-66+i*4,27,-68+i*4,'#311807a6',2);
       path('M-17 -53Q-9 -47 -10 -21L-15 -15Q0 -10 15 -15L10 -21Q9 -47 17 -53Z',horiz(-16,16,'#edf5ffb0','#301d204d','#fff7e969','#31263880','#ffffff9e'),'#ffefd9aa',1.2);
       box(-3,-25,6,28,3,'#e5f7ff47','#fff9e39a',1);
       for(const d of [-1,1]){
         line(d*6,-49,d*6,-17,'#473423',1.6);
         line(d*6,-17,d*40,19,'#362425',2.1);
         line(d*6-1,-17,d*40-1,19,'#ffe8aa',.8);
         line(0,0,d*17,32,'#392321',1.3);
         line(0,0,d*16,32,'#fff4c2',.65);
       }
       line(0,-2,0,7,'#3a2115',1.6);
       const inc=thumb?on:filament;
       const coil=new Path2D();
       coil.moveTo(-40,19);
       for(let j=1;j<=192;j++){
         const f=j/192,xx=f*80-40,ax=abs(xx);
         coil.lineTo(xx,(ax<17?7+ax*25/17:32-(ax-17)*13/23)+1.46*sin(80*PI*f));
       }
       stroke('#3a150d',2.5,coil);
       stroke('#ae775c',1,coil);
       fade(clamp(inc*3),()=>{
         const hot=inc<.45?color('8e2008','ff8022',inc/.45):color('ff8022','fffde3',(inc-.45)/.55);
         fade(inc,()=>{glow(0,21,72,'#ff7b13c9',.83);glow(0,19,49,'#ffd34692',.58)});
         stroke('#ff620c45',11,coil);stroke('#ff952a98',5,coil);stroke(hot,2.36,coil);
       });
       dot(0,0,81,rad(0,0,81,[0,'#fff0'],[.77,'#fff0'],[.9,'#0a0b1c39'],[.97,'#c2e1f33c'],[1,'#f2faff92']));
       group(shift*.18,0,()=>{
         path('M-67 -24Q-80 15 -49 48Q-70 11 -59 -22Z',vert(-22,48,'#fff7e989','#fffef7cb','#fff0'));
         path('M55 -39Q76 -21 69 15L62 6Q64 -16 48 -33Z',vert(-40,15,'#fffcdf29','#f3faffbf','#fff0'));
         path('M-46 51Q-14 78 40 57Q-7 84 -46 51', '#fffce88c');
         oval(-54,-19,2,5,'#ffffefd8');
       });
       fade(on,()=>{glow(0,61,43,'#ffb9398b',.18);glow(13,-29,72,'#ffba4e57')});
     });
     dot(0,0,81,null,vert(-80,81,'#fff1cb38','#fff8d5a3','#2c1c2185','#ffffda'),1.8);
   });
   // Front lip occludes the top of the lamp.
   path('M399 281Q500 271 601 281L601 285Q500 276 399 285Z',vert(275,285,red('982906','170b15'),red('ffcb70','98674f')));
   fade(.3*abs(engine.hoverX),()=>glow(415+engine.hoverX*53,198,89,'#ffddd2a8',.37));
   oval(x,y-12,26,9,'#1c0e0966');
   box(x-18,y-21,36,17,5,metal(x-18,36),'#371b13',1);
   screw(x+7,y-13,3.8);
   box(x-10,y-5,20,11,3,metal(x-10,20),'#432217',1);
   oval(x,y+5,7,2.5,'#110700cc');box(x-3.8,y-1,7.6,9,1.5,metal(x-3.8,7.6));engine.c.beginPath();engine.c.moveTo(x,y+5);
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
