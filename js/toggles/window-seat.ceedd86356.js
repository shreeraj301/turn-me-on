// Window Seat
export const spec = {
  "cursor": "ns-resize",
  "physical": true,
  "model": "windowSeat",
  "slug": "window-seat",
  "name": "Window Seat",
  "face": "Jet",
  "label": "Shade open",
  "gesture": "lift the shade",
  "reverse": "lower the shade",
  "day": "bccedb",
  "night": "091326",
  "glow": "234674",
  "cast": "#ffc27899",
  "start": 1,
  "bright": true,
  "bounds": [
    500,
    300,
    404,
    588,
    165
  ],
  "grip": [
    500,
    155,
    272,
    115
  ],
  "assets": {
    "casing": "/images/window-seat/casing.e210ed255a.webp?v=r18h",
    "casingN": "/images/window-seat/casingN.1281e3c74f.webp?v=r18h",
    "shadeJet": "/images/window-seat/shadeJet.c9a6ec30d9.webp?v=r18h",
    "shadeJetN": "/images/window-seat/shadeJetN.89b081c3fe.webp?v=r18h",
    "wing": "/images/window-seat/wing.28c1a00bbe.webp?v=r18h",
    "city": "/images/window-seat/city.83892791ae.webp?v=r18h",
    "landscape": "/images/window-seat/landscape.ea86cfd12e.webp?v=r18h"
  },
  "span": 1190,
  "phone": 0.81,
  "cell": 0.68,
  "tilt": 1.28,
  "distance": -345,
  "stiffness": 12.7,
  "damping": 0.93,
  "throwTime": 0.088,
  "fonts": [],
  "handleY": [
    437,
    314
  ],
  "sound": true
};

const calls=new WeakMap();
export function create(engine) {
  const { unshadow, color, horiz, stamp, rnd, abs, box, clamp, dot, effects, fade, foot, gleam, glow, grad, grain, group, item, line, lit, min, mix, motion, parts, path, ramp, rect, round, s, scalarSpring, scope, shadow, sin, state, track, vert, wake } = engine;
  const B = {};
  const call=calls.get(item)||{on:false};
  calls.set(item,call);
  let pressed=0, answer=-1;
  const inKey=q=>Math.hypot(q.x-500,q.y-544)<=42;
  function panel(light){
    const down=motion.matches?+!!engine.down?.service:pressed;
    const tint=(a,b)=>color(a,b,light);
    const led=call.on?'#99faff':tint('263959','aebcc1');
    // Separate injection-moulded socket and spring cap in the cabin liner.
    group(500,544,()=>{
      glow(3,8,49,'#08122f85',.82);
      dot(0,1,32,vert(-31,34,'#182840','#6d7173','#fffce6'));
      dot(0,0,30,grad(-15,-28,11,27,tint('a0c0e3','ffffff'),tint('435474','ebe6d9'),tint('212840','a9a195')));
      dot(0,0,25,'#101628');
      dot(0,0,23,led);
      dot(0,0,20.5,'#0a182a');
      if(call.on)glow(0,0,69,'#05cfff85',.79);
      group(0,down*3.5-2.4,()=>{
        dot(0,2,19.5,tint('0a1323','686557'));
        dot(0,0,19,vert(-19,19,tint('6d8aac','ffffff'),tint('384968','eeeae0'),tint('243553','c9c5b9')));
        const ink=call.on?'#04769c':tint('ebf4ff','304359');
        path('M-9 5 Q-7 3 -7 -1 A7 7 0 0 1 7 -1 Q7 3 9 5 Z',null,ink,2.1);
        dot(0,-9,1.6,ink);dot(0,8,2,ink);
        if(call.on)glow(0,0,24,'#66eaff66');
        path('M-15 -8Q-6 -21 9 -14',null,'#ffffffe0',1);
      },0,1-.064*down);
    });
    // Prismatic call annunciator above the reveal.
    group(500,20,()=>{
      box(-33,-9,66,20,10,vert(-9,11,'#243048','#fffde0'));
      box(-31,-8,62,17,9,vert(-8,9,'#121b2c',led,'#425a71'));
      box(-28,-6,56,12,6,led);
      for(let j=-23;j<24;j+=3)line(j,-5,j,5,'#15273f45',1);
      box(-24,-5,48,2,1,'#ffffffa6');
      if(call.on){
        glow(0,6,96,'#16bdffbd',.2);
        box(-24,-3,48,6,3,'#e4ffff');
        glow(0,28,78,'#3cdcff87',.21);
      }
    });
    if(engine.selected!==item || answer<0 || motion.matches)return;
    const u=clamp((performance.now()-answer-2700)/1540);
    if(u===1){answer=-1;return}
    if(!u)return;
    // Aisle light is blocked on the liner, but the exterior still emits light.
    const x=100+800*u;
    function shadowPass(){
      glow(x,156,118,'#0b1027ea',1.27);
      glow(x-14,282,101,'#07122bcc',1.55);
      glow(x-29,417,246,'#080f28f9',.74);
    }
    fade(sin(u*Math.PI)*.73,()=>{
      const mask=new Path2D();
      mask.rect(0,0,1000,600);mask.roundRect(365,84,270,370,102);
      engine.c.clip(mask,'evenodd');shadowPass()
    });
    fade(sin(u*Math.PI)*(.12+.28*(1-light)),()=>{
      box(365,84,270,370,102);engine.c.clip();shadowPass()
    });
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
      seat: p,
      edge: p,
      ring: 0,
      ringV: 0,
      slideT: 0
    });
  }
  joints(engine.goal);
  function gripBody(d) {
    d.tripped = false;
    B.mute = false;
    B.done = false;
  }
  function aimBody(on) {
    if (motion.matches) {
      state(on);
      joints(+on);
      engine.pos = +on;
      engine.velocity = 0;
      impact([ "rail", "glass" ][+on], .83, 0, 1, 9);
      return;
    }
    B.done = false;
    B.mute = false;
    state(on);
  }
  function dragBody(d, dx, dy, age) {
    let q = d.start, delta = 0;
    q -= dy / 314;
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
  }
  function releaseBody(d, cancel, fresh) {
    const carry = fresh && !cancel ? engine.velocity : 0;
    engine.velocity = engine.pos===0||engine.pos===1?0:carry;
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
    pressed=engine.snap(pressed,engine.down?.service?1:0,36,h,.001);
    const hand = engine.down?.moved;
    B.elapsed += h;
    B.age += h;
    if (!engine.down || engine.down.service) {
      scalarSpring(h, s.stiffness);
      p = clamp(engine.pos);
    }
    {
      if(p>.018 && p<.982)B.seat=-1;
      if ((p < .004 || p > .996) && B.seat !== round(p)) {
        B.frictionPos=B.seat = B.edge = round(p);
        B.ringV = clamp(engine.velocity * 12 + (p > .5 ? 8 : -8), -36, 36);
        impact(p > .5 ? "glass" : "rail", .92, 0, p > .5 ? 1.05 : .86, 10);
      }
      const travel=abs(p-(B.frictionPos??B.seat));
      if(p>.007 && p<.993 && travel>.0015 && abs(engine.velocity)>.028 && B.elapsed>B.slideT){
        B.frictionPos=p;
        impact("slide", min(.72, abs(engine.velocity) * .48), 0, .73 + .25 * min(2.4, abs(engine.velocity)));
        B.slideT = B.elapsed + (hand?.054:.054*engine.speed);
      }
      B.ringV += (-810 * B.ring - 21 * B.ringV) * h;
      B.ring += B.ringV * h;
      moving = moving || abs(B.ring) + abs(B.ringV) > .004;
    }
    B.done = !(moving || engine.pos !== engine.goal || abs(engine.velocity) > .001);
  }
 // The rail, occlusion plane, spill and auto-exposure use the same world-space edge.
 function edge(){
   return 506-345*clamp(engine.raw)+B.ring*.46+engine.press*.8
 }
 function exposure(y){
   const gap=clamp((506-y)/345);
   const disc=ramp(282+engine.hoverY*3-y,-11,11);
   return clamp(.11*ramp(gap,0,.19)+.45*gap+.27*ramp(y,369,212)+.17*disc)
 }
 function shadeLevel(){return 1-exposure(edge())}
 function roller(y,light){
   const dark=1-light,opening=ramp(506-y,0,51);
   const base=y-40;
   scope(()=>{
    engine.c.clip(new Path2D('M337 65H663V'+y+'H337Z'));
    // Solar mesh backed by a solid moving rail. Retain transmitted night light.
    fade(.14+.86*light,()=>lit('shadeJet',330,y-455,340,460,dark));
    fade(dark,()=>rect(337,65,326,y-65,vert(70,500,'#96d9ff1f','#0b21400e','#06193c21')));
    // A co-extruded face over a thin diffuser, with the key on each upper return.
    stamp('flutes',336,-440,328,444,()=>{
     for(let j=0;j<51;j++){
       const z=-j*8.7;
       rect(336,z-8.7,328,8.8,vert(z-8.7,z,'#060b284b',[.09,'#04142b1c'],[.22,'#d6f4ff33'],[.38,'#f2ffff14'],[.73,'#6a83b600'],'#040c272a'));
       line(337,z-7.4,662,z-7.4,'#b9dfff28',.47)
     }
     grain(336,-440,328,440,.18,.5)
    },0,base,.19+.35*light);
    rect(341,65,319,y-65,horiz(345,656,'#03102dbc','#040e2400','#fff8ed09','#0b102605','#02091aaf'));
    fade(dark,()=>{
     rect(339,68,325,428,grad(374,124,602,422,'#95ceff2a','#76b3fa12','#10204a0a','#190e261c'));
     glow(348,265,21,'#5db5ff8c',9);
     glow(651,361,16,'#ffb37950',7);
    });
    stamp('well',348,93,304,414,()=>track(349,94,302,412,115,19,4,9,'#030715b5'));
    // The aluminium stiffener is over-moulded into the lip. It blocks transmitted light.
    rect(339,base-9,322,14,vert(base-9,base+4,'#07152700','#11142347'));
    group(500,base,()=>{
     const tint=(a,b)=>color(a,b,light);
     const lip=tint('274466','c1b6a5'),rim=tint('77a5cc','fff8e7');
     rect(-162,0,324,42,vert(0,41,rim,[.08,lip],[.19,tint('385a82','d6cfc3')],[.79,lip],[.88,tint('1c314e','a49585')],[.95,tint('102338','75604a')],tint('080f24','483424')));
     rect(-160,0,320,40,horiz(-155,155,'#00142f83','#f3ffff0b','#03122d00','#170f2178'));
     line(-156,1,156,1,'#eeffff68',.76);
     shadow(1,4,6,'#05091497');
     box(-77,9,154,20,10,tint('14273d','988979'));unshadow();
     box(-73,10,146,22,11,vert(10,32,'#0a1018','#18202a77',rim));
     shadow(1,5,4,'#050917a3');
     box(-70,6,140,17,8,tint('162442','7f7162'));unshadow();
     box(-70,5,140,16,8,vert(5,21,rim,[.15,tint('5885ac','ebe4d9')],[.54,tint('3c6088','d4ccbf')],lip),tint('304e70','c0b4a5'),.65);
     box(-70,5,140,16,8,horiz(-70,70,'#000c273f','#ddfaff25','#62789e05','#0b102448'));
     line(-62,6.1,57,6.1,grad(-62,0,55,0,'#f1ffffaa','#f1ffff03'),1.1);
     for(let j=-3;j<=3;j++){
       const x=j*5;
       line(x,10,x,16,'#09234072',1.32);line(x+1,10,x+1,16,'#ecfaff47',.84)
     }
     stamp('handle-grain',-158,0,316,39,()=>grain(-158,0,316,39,.13));
     fade(opening,()=>{
       rect(-154,35,308,5,vert(35,40,'#ffab5100','#ffa65a9e','#330c14b8'));
       glow(0,37,128,'#ffbd696b',.048)
     })
    });
   })
 }
  function reset(p) {
    reducedPose();
  }
  function pressButton() {
    aimBody(!engine.goal);
  }
  function begin(q) {
    if(engine.selected===item && inKey(q)){
      engine.down.service=engine.down.inside=engine.down.tripped=true;
      return;
    }
    engine.velocity = 0;
    gripBody(engine.down);
  }
  function pointOver() {}
  function drag(d, q, dx, dy, age) {
    if(d.service){d.inside=inKey(q);return}
    dragBody(d, dx, dy, age);
  }
  function release(d, cancel, fresh) {
    if(d.service){
      if(!cancel && d.inside){
        call.on=!call.on;
        answer=call.on?performance.now():-1;
        pressed=motion.matches?0:1;
      }
      return;
    }
    releaseBody(d, cancel, fresh);
  }
  function blur() {
    effects.silence(s.model);
    B.mute = true;
  }
  function hide() {
    answer=-1;pressed=0;
    effects.silence(s.model);
    engine.pos = engine.goal;
    engine.velocity = 0;
    joints(engine.goal);
  }
  function scheduleNext() {
    const changing = abs(engine.hoverX - engine.fx) + abs(engine.hoverY - engine.fy) + abs(engine.hot - engine.hover) + abs(+!!engine.down - engine.press) > .001;
    if(pressed>0 && !engine.down || !B.done || changing || engine.down?.moved && abs(engine.velocity)>.002)wake();
    else if(engine.selected===item)wake();
  }
  return {
    audioPose:()=>[edge()],
    draw: windowSeat,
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

// Overlap feathered copies one period apart. Each bank wraps out of view.
function cloudBank(id,t,speed,top,height,source,depth){
 const period=650, dx=(speed*t)%period;
 for(let n=-1;n<=1;n++){
  const x=105+dx+n*period;
  if(x>665||x+760<335)continue;
  stamp(id,0,0,760,height,()=>{
    const c=engine.c,env=parts.landscape;
    c.drawImage(env,0,source*env.height,env.width,depth*env.height,0,0,760,height);
    c.globalCompositeOperation='destination-in';
    rect(0,0,760,height,horiz(0,760,'#fff0',[110/760,'#fff'],'#fff'));
    rect(0,0,760,height,vert(0,height,'#fff0',[.33,'#fff'],'#fff'));
  },x,top)
 }
}
function flight(t,light,hx,hy){
 const bob=2.5*sin(t*.94)+1.2*sin(t*1.73)+.55*sin(t*3.11);
 const dx=5*sin(t*.37)+hx, dy=bob+hy;
 group(dx,dy,()=>{
   if(light>.001){
    const env=parts.landscape;
    engine.c.drawImage(env,0,0,env.width,env.height*.497,57,86,886,443);
    cloudBank('cirrus',t,7,294,248,.234,.259);
    cloudBank('cumulus',t,25,348,189,.302,.19);
    glow(500,282,71,'#ffdf7366');
    glow(500,282,33,'#fff9c786');
    glow(497,283,146,'#ffd7807b',.034);
   }
   fade(1-light,()=>engine.c.drawImage(parts.city,53+32*sin(t*.052),78,910,455));
 });
 // Shear about the buried wing root. Both lamps travel with the tip.
 group(297+hx*.54,305+hy*.63+bob*.27,()=>{
   engine.c.transform(1,(2.7*sin(t*1.71)+1.1*sin(t*3.07)+.4*sin(t*6.5))/344,0,1,0,0);
   if(light>.001)engine.part('wing',0,0,344,184);
   stamp('moonWing',0,0,344,184,()=>{
    engine.c.drawImage(parts.wing,0,0,344,184);
    engine.c.globalCompositeOperation='source-atop';
    rect(0,0,344,184,grad(15,98,46,181,'#638eda92','#23477bb8','#081c48da'));
    path('M1 105L95 90L299 57',null,'#ceeaffb8',1.9);
   },0,0,1-light);
   fade(1-light,()=>{
    const pulse=t%1.36;
    const flash=motion.matches?0:Math.max(0,1-abs(pulse-.15)/.066,1-abs(pulse-.35)/.056);
    const beacon=motion.matches?1:.58+.42*Math.exp(-((pulse-.23)**2)/.017);
    glow(300,56,13+9*beacon,'#11ffcdaa');
    dot(300,56,1.45+.8*beacon,'#b0ffdf');
    fade(flash,()=>{
      glow(311,57,55,'#c5ecfffa');glow(311,57,15,'#ffffff');
      dot(311,57,3,'#fff');
      glow(274,68,53,'#bcdeff99',.19)
    })
   })
 });
}
function windowSeat(p,t){
 const y=edge(),light=exposure(y),sunY=282;
 if(item.grip)item.grip.style.top=((.91*(y-23)-3-s.bounds[1])/s.bounds[3]+.5)*100+'%';
 const sun=ramp(sunY+engine.hoverY*3-y,-11,11),hx=engine.hoverX*5,hy=engine.hoverY*3;
 // Soft falloff into the existing wall colour keeps the surrounding layout clear.
 stamp('dayliner',20,0,960,600,()=>{
   glow(489,291,465,'#fffdf3ff',1.21);
   engine.c.globalCompositeOperation='destination-in';
   rect(20,0,960,600,vert(0,600,'#fff0',[.12,'#fff'],[.88,'#fff'],'#fff0'));
 },0,0,light);
 fade(1-light,()=>glow(480,298,450,'#56769cbc',.66));
 group(45,-3,()=>{
 foot(298,43,404,514,166,.9);
 fade(light,()=>glow(500,417,372,'#ffb35363',.47));
 scope(()=>{
  box(343,88,314,424,120);engine.c.clip();
  flight(engine.selected===item?t:0,light,hx,hy);
  stamp('glass',348,93,304,414,()=>track(349,94,302,412,115,24,3,10,'#110e29a8'));
  rect(348,88,306,421,grad(330+hx,140,593,407,'#ffffff38','#ffffff00',[.45,'#ffffff00'],[.453,'#ffffff14'],'#ffffff00'));
  rect(340,y,324,30,vert(y,y+30,'#160e1a99','#160e1a00'));
  roller(y,light);
  fade(1-light,()=>{
   const seal='M354 352V210Q354 116 447 101';
   path(seal,null,vert(101,352,'#9cddff00','#9cddff41','#9cddff00'),1.12);
   glow(418,112,75,'#87bfff33',.27)
  });
 });
 lit('casing',290,35,420,530,1-light);
 const strip=ramp(506-y,0,26);
 fade(strip*(1-light*.78),()=>{
   glow(500,506,157,'#ff8b4879',.135);
   glow(511,508,105,'#ffd69a89',.048)
 });
 fade(sun,()=>{glow(501,501,154,'#ffb74b67',.22);glow(503,499,106,'#fff1997a',.089);glow(375,414,48,'#ffba6941',1.62)});
 fade(1-strip,()=>{
   glow(500,505,126,'#ff83493e',.103);
   scope(()=>{shadow(0,-1,7,'#ff884c');path('M405 487 Q428 505 464 505 H536 Q574 505 595 487',null,'#ffa66b9a',1.2)})
 });
 stamp('acrylic',342,86,316,428,()=>{
   box(350,95,300,410,116);engine.c.clip();
   const r=rnd(940);
   for(let i=0;i<200;i++){
     const x=352+r()*296,Y=104+r()*389;
     line(x,Y,x+1+r()*5,Y-2,'#fffde534',.59)
   }
   path('M360 317V206Q361 131 443 109',null,vert(109,317,'#fffdf991','#fffbec00'),2.6);
 });
 stamp('wear',293,38,414,521,()=>{
   const r=rnd(124);
   for(let i=0;i<155;i++){
    const x=302+r()*32+(i%2?359:0),v=179+r()*234;
    line(x,v,x+r()*2,v+1+r()*6,i%3?'#39252624':'#fff9da65',.65)
   }
 });
 gleam(432,y-35,136,16,9,.38);
 },0,.91);
 panel(light)
}
}
