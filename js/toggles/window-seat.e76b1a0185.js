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
    514,
    165
  ],
  "grip": [
    500,
    155,
    272,
    115
  ],
  "assets": {
    "casing": "/images/window-seat/casing.e210ed255a.webp?v=r18g",
    "casingN": "/images/window-seat/casingN.1281e3c74f.webp?v=r18g",
    "shadeJet": "/images/window-seat/shadeJet.c9a6ec30d9.webp?v=r18g",
    "shadeJetN": "/images/window-seat/shadeJetN.89b081c3fe.webp?v=r18g",
    "landscape": "/images/window-seat/landscape.ea86cfd12e.webp?v=r18g"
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
    483,
    345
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
  const inKey=q=>Math.hypot(q.x-500,q.y-530)<=32;
  function panel(light){
    const held=engine.down?.service;
    const down=motion.matches?+!!held:pressed;
    const lit=call.on;
    const blue=lit?'#6ef4ff':'#587382';
    // Mask the socket into the lower moulding. Only its sprung centre travels.
    group(500,530,()=>{
      glow(1,2,38,'#0b1026ae',.76);
      dot(0,0,24,vert(-24,24,'#211f27','#999292','#ffefd2'));
      dot(0,0,22,'#111929');
      dot(0,0,20,blue);
      if(lit)glow(0,0,46,'#30eaff99');
      dot(0,0,17.8,'#081022');
      group(0,down*2.6-1.6,()=>{
        dot(0,0,16.8,vert(-16,17,'#667886','#2e4558','#1d3043'));
        path('M-8 4Q-6 3 -6 -1Q-6 -7 0 -7Q6 -7 6 -1Q6 3 8 4Z',null,lit?'#acfbff':'#f9f6ec',1.8);
        dot(0,-8,1.6,'#f3f5ee');dot(0,7,1.75,'#f3f5ee')
      },0,1-.08*down);
    });
    box(478,58,44,12,6,vert(58,70,'#132033','#dbd2c8'));
    box(480,59,40,9,5,vert(59,68,'#122338',blue,'#293d58'));
    if(lit){
      glow(500,64,65,'#00dcff9c',.55);
      box(483,61,34,4,2,'#ddffff');
      glow(500,93,82,'#52eaff59',.24);
    }
    if(engine.selected!==item){answer=-1;return}
    if(answer<0)return;
    const elapsed=(performance.now()-answer)/1000;
    if(elapsed<2.7){wake((2.71-elapsed)*1000);return}
    const u=clamp((elapsed-2.7)/1.54);
    if(u===1){answer=-1;return}
    // An aisle-side silhouette crosses the reflected cabin light.
    fade((motion.matches?.86:sin(u*Math.PI))*(.66+.22*light),()=>{
      box(300,45,400,510,158);engine.c.clip();
      const x=motion.matches?532:208+610*u;
      glow(x,198,112,'#07132bdd',1.25);
      glow(x+22,453,226,'#081329ef',1.12);
      glow(x+5,318,94,'#061229cc',1.4)
    });
    wake(motion.matches?1570:0);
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
    q -= dy / 345;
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
    rect(337,65,326,y-65,'#203653');
    engine.c.clip(new Path2D('M337 65H663V'+y+'H337Z'));
    lit('shadeJet',330,y-455,340,460,dark);
    // Transmitted pools are fixed outside the cabin. Only the corrugations travel.
    fade(dark,()=>{
     rect(334,66,336,446,vert(91,482,'#081c3cac','#14447b5e','#29487077','#60456677','#102443a6'));
     glow(417,179,160,'#639ff68a',1.16);
     glow(409,189,63,'#a5dfff6c',1.14);
     glow(412,189,32,'#d9faff4c');
     glow(543,393,186,'#ff986246',.39);
     glow(595,400,94,'#ff84565a',.37);
     stamp('ground lights',343,334,314,119,()=>{
       const random=rnd(715);
       for(let i=0;i<52;i++){
         const x=350+random()*302,z=386+sin(x*.038)*9+random()**2*39;
         const r=2+random()*7;
         glow(x,z,r*2.5,i%6?'#ff9a5238':'#a8ccff4f',.81);
         glow(x,z,r,i%6?'#ffdc8b7b':'#d5fbff82',.92)
       }
     });
    });
    fade(4*light*dark,()=>glow(500,289,157,'#ffbe8d68',.73));
    // A co-extruded face over a thin diffuser, with the key on each upper return.
    stamp('flutes',336,-440,328,444,()=>{
     for(let j=0;j<51;j++){
       const z=-j*8.7;
       rect(336,z-8.7,328,8.8,vert(z-8.7,z,'#060b284b',[.09,'#04142b1c'],[.22,'#d6f4ff33'],[.38,'#f2ffff14'],[.73,'#6a83b600'],'#040c272a'));
       line(337,z-7.4,662,z-7.4,'#b9dfff28',.47)
     }
     grain(336,-440,328,440,.18,.5)
    },0,base,.84-.45*light);
    rect(341,65,319,y-65,horiz(345,656,'#03102dbc','#040e2400','#fff8ed09','#0b102605','#02091aaf'));
    fade(dark,()=>{
     rect(339,68,325,428,grad(374,124,602,422,'#95ceff2a','#76b3fa12','#10204a0a','#190e261c'));
     glow(348,265,21,'#5db5ff8c',9);
     glow(651,361,16,'#ffb37950',7);
    });
    track(349,94,302,412,115,19,4,9,'#030715b5');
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
     grain(-158,0,316,39,.13);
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
    else if(engine.selected===item)wake(45);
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

function windowSeat(p,t){
 const y=edge(),light=exposure(y),sunY=282;
 if(item.grip)item.grip.style.top=((y-23-s.bounds[1])/s.bounds[3]+.5)*100+'%';
 const sun=ramp(sunY+engine.hoverY*3-y,-11,11),hx=engine.hoverX*5,hy=engine.hoverY*3;
 foot(298,43,404,514,166,.9);
 fade(light,()=>glow(500,417,372,'#ffb35363',.47));
 // The sky is behind two sheets of acrylic. Only the near cloud bank drifts.
 scope(()=>{
  box(343,88,314,424,120);engine.c.clip();
  scope(()=>{
   engine.c.beginPath();engine.c.rect(335,y,330,520-y);engine.c.clip();
   const env=parts.landscape,w=env.width,h=Math.floor(env.height*.497);
   const dx=8*sin(t*.063)+hx;
   engine.c.drawImage(env,0,0,w,h,57+dx,86+hy,886,443);
   scope(()=>{
    const drift=12*sin(t*.137);
    const g=vert(295,520,'#ffffff00','#f7a58017','#151a3a33');
    rect(330,295,355,245,g);
    fade(.26,()=>{for(let i=0;i<5;i++)glow(360+i*76+drift,360+55*sin(i*4.59+t*.065),84,'#fff1f586',.19)});
   });
   // Wing skin and rivets. The nose and flap tracks stay in cabin space.
   group(0,0,()=>{
    path('M537 387 L608 335 Q624 315 634 289 L636 290 L628 347 L586 395Z',grad(610,351,626,313,'#4c526a','#b7abd1','#b62d20','#fd5d25'),'#ffe4b7',.76);
    path('M579 366 L608 334 L627 327 L612 347Z','#e9e2f27d');
    path('M305 431 L604 337 L629 344 L351 530Z',grad(427,387,469,474,'#fff3cb','#eed3bc','#c79191','#8b839e','#594e76'),'#84708b',.9);
    scope(()=>{
      engine.c.clip(path('M305 431 L604 337 L629 344 L351 530Z'));
      rect(304,330,330,202,grad(409,385,481,473,'#ffb79520','#fff0af9e','#b6bbde70','#776b8357'));
      for(let i=0;i<5;i++){
       const a=i/5;
       const y0=439+a*94,X=606+a*21;
       line(312,y0,X,338+6*a,'#48405a82',.62);
       line(312,y0-1,X,337.5+6*a,'#fff9e782',.57);
      }
      for(let i=0;i<8;i++){
       const q=1-Math.pow(1-i/8,1.78);
       const x=mix(331,606,q),Y=mix(426,339,q);
       line(x,Y,x+20,Y+104*(1-q),'#42344780',.67);
       line(x+1,Y,x+21,Y+104*(1-q),'#f7edd377',.73);
       for(let j=0;j<10;j++)dot(x+3+1.75*j,Y+j*9*(1-q),.36,'#4439478e')
      }
      glow(487,385,55,'#fff4b5ea',.35);grain(310,335,315,197,.08)
    });
    line(326,424,603,337,'#fff5ce',1.32);
    path('M478 447 L495 434 L504 433 L490 447 L468 464Z',vert(432,461,'#474460','#b3a4a9','#43425a'));
   });
   glow(500+dx,sunY+hy,67,'#ffdf7366');glow(500+dx,sunY+hy,33,'#fff9c786');
   fade(sun,()=>{glow(497+dx,sunY+1,146,'#ffd7807b',.034);glow(531,369,13,'#ffc89454');glow(538,388,8,'#f2dbd16b')});
   track(349,94,302,412,115,24,3,10,'#110e29a8');
   rect(348,88,306,421,grad(330+hx,140,593,407,'#ffffff50','#ffffff00',[.45,'#ffffff00'],[.453,'#ffffff14'],'#ffffff00'));
   rect(340,y,324,30,vert(y,y+30,'#160e1a99','#160e1a00'));
   fade(1-ramp(506-y,18,85),()=>{
    glow(475,501,134,'#ff894f9c',.24);
    glow(490,502,92,'#ffdc8e9c',.09)
   })
  });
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
 fade(1-light,()=>{
  for(let i=0;i<12;i++){
   const x=406+i*16,Y=393+sin(i*22)*19;
   fade(.38+.24*sin(t*.92+i*16),()=>glow(x,Y,7,'#ffb15d8c',.61))
  }
 });
 gleam(432,y-35,136,16,9,.38);
 panel(light)
}
}
