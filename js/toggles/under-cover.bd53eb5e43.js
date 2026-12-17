// Under Cover
export const spec = {
  "cursor": "grab",
  "physical": true,
  "model": "zipper",
  "slug": "under-cover",
  "name": "Under Cover",
  "face": "Trail",
  "label": "Pouch open",
  "gesture": "pull the tab right",
  "reverse": "pull the tab left",
  "day": "b7c7d5",
  "night": "081529",
  "glow": "243c57",
  "cast": "#e6edee36",
  "start": 1,
  "bounds": [
    500,
    300,
    758,
    365,
    124
  ],
  "grip": [
    500,
    307,
    708,
    176
  ],
  "assets": {
    "fabric": "/images/under-cover/fabric.71fc8518e3.webp?v=r18g",
    "slide": "/images/under-cover/slide.450a6268a2.webp?v=r18g",
    "landscape": "/images/window-seat/landscape.ea86cfd12e.webp?v=r18g"
  },
  "span": 1160,
  "phone": 1,
  "cell": 0.886,
  "tilt": 1.05,
  "distance": 633,
  "stiffness": 9.3,
  "damping": 0.89,
  "throwTime": 0.078,
  "fonts": [],
  "sound": true
};

const positions=new WeakMap();
export function create(engine) {
  const { PI, TAU, abs, box, clamp, cos, dot, effects, fade, floor, foot, glow, grad, grain, group, horiz, item, line, max, metal, min, mix, motion, part, parts, path, pow, ramp, rect, rnd, round, s, scalarSpring, scope, shadow, sin, snap, sqrt, stamp, state, stroke, unshadow, vert, wake } = engine;
  const B = {};
  // The lock holds an exact mechanical position. Only the checked value is binary.
  const pose=positions.get(item)||{at:engine.goal,scene:0,opened:!!engine.goal};
  positions.set(item,pose);
  engine.pos=pose.at;
  function travel(p){
    // Change the destination while the sunset hides the night landscape.
    if(pose.opened && p<=.52){
      pose.scene=(pose.scene+1)%3;
      pose.opened=false;
    }
    if(p>=.998)pose.opened=true;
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
      load: 0,
      slip: 0,
      seat: p,
      edge: p,
      ring: 0,
      ringV: 0,
      slideT: 0,
      tab: 0,
      tabV: 0,
      lag: 0,
      lagV: 0,
      step: round(p * 38),
      stop: p,
      grasp: 0
    });
  }
  joints(pose.at);
  function gripBody(d) {
    d.tripped = false;
    // Project the closed and bowed portions of the tape into slider travel.
    d.sx = sliderX(d.start);
    d.tab=B.tab;
    d.handle = abs(d.x - d.sx) < 105 ? clamp(d.y - 299, 0, 112) : 0;
    d.thumb = d.handle > 18;
    d.prevX = 0;
    B.grasp = 0;
    B.mute = false;
    B.done = false;
  }
  function aimBody(on) {
    pose.at=+on;
    if(engine.visible&&!motion.matches)effects.zipTap(engine.pos,on);
    if (motion.matches) {
      state(on);
      joints(+on);
      engine.pos = +on;
      engine.velocity = 0;
      impact([ "stop", "tooth" ][+on], .83, 0, 1, 9);
      return;
    }
    B.done = false;
    B.mute = false;
    state(on);
  }
  function dragBody(d, dx, dy, age) {
    let q;
    {
      const slack = d.thumb ? d.handle * .49 : 0;
      const pull = slack * Math.tanh(dx / (slack * 1.14 + 1));
      const track = d.sx + dx - pull;
      // Invert the same arc-length projection used for the stitched hem.
      // Correct an initial linear estimate with the measured excess length.
      // Four iterations stay within a fraction of a pixel at full size.
      q=clamp((track-172.5)/655);
      for(let i=0;i<4;i++){
        const error=track-sliderX(q);
        if(abs(error)<.03)break;
        q=clamp(q+error/655);
      }
      const skew = clamp(dy / 115, -1, 1);
      B.grasp = d.tab*Math.exp(-abs(dx)/48)-Math.atan2(pull, max(25, d.handle + dy * .46));
      B.load = skew * 10;
      B.slip = clamp((dx - d.prevX) / age / 990, -1, 1);
      d.prevX = dx;
    }
    let next = clamp(q);
    const v = clamp((next - d.prev) / age, -6, 6);
    engine.velocity = mix(engine.velocity, v, age > .09 || v * engine.velocity < 0 ? .92 : .63);
    engine.pos = d.prev = next;
    travel(next);
    if(+(next>=.5)!==engine.goal)state(next>=.5);
    B.done = false;
    motion.matches && reducedPose();
  }
  function reducedPose() {
    if (!engine.down?.moved) {
      engine.pos=pose.at;
      joints(pose.at);
      return;
    }
    B.tab = B.grasp;
  }
  function releaseBody(d, cancel, fresh) {
    if(motion.matches)B.load=0;
    B.slip = 0;
    const carry = fresh && !cancel ? engine.velocity : 0;
    engine.velocity=0;
    if(!cancel)pose.at=engine.pos;
    const dest=pose.at>=.5;
    B.tabV += clamp(-carry * (d.thumb ? .52 : 1.8), -6.4, 6.4);
    B.grasp = 0;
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
    if (!engine.down) {
      B.load=snap(B.load,0,15,h);
      scalarSpring(h, s.stiffness,pose.at);
      p = clamp(engine.pos);
    }
    {
      const out = abs(p - B.edge);
      out > .018 && (B.seat = -1);
      if ((p < .004 || p > .996) && B.seat !== round(p)) {
        B.seat = B.edge = round(p);
        B.ringV = clamp(engine.velocity * 12 + (p > .5 ? 8 : -8), -36, 36);
        impact("stop", .92, .86 * (p - .5), p > .5 ? 1.05 : .86, 10);
      }
      {
        const tooth = floor(p * 38 + .5);
        if (tooth !== B.step) {
          const intensity = clamp(abs(engine.velocity) / 2);
          if (B.elapsed > B.slideT) {
            impact("tooth", .61 + intensity * .42, .9 * (p - .5), engine.velocity > 0 ? 1.15 : .86);
            intensity > .19 && impact("twill", .34 + intensity * .46, .86 * (p - .5), 1.04);
            B.slideT = B.elapsed + .021;
          }
          B.step = tooth;
        }
        B.slip = snap(B.slip, 0, 8.6, h);
        const held = hand && engine.down.thumb;
        const load = held ? B.grasp : clamp((hand ? B.slip * 1.45 : 0) + engine.velocity * .36, -1.08, 1.08);
        if(held){B.tab=load;B.tabV=0}
        else B.tabV += ((load - B.tab)*180-10.5*B.tabV)*h;
        B.tab = clamp(B.tab + B.tabV * h, -1.42, 1.42);
        B.lagV += (283 * (clamp(engine.velocity, -3, 3) * -2.9 - B.lag) - 17 * B.lagV) * h;
        B.lag += B.lagV * h;
        moving = abs(B.lag) + abs(B.lagV) + abs(B.tab) + abs(B.tabV) > .002;
      }
      B.ringV += (-810 * B.ring - 21 * B.ringV) * h;
      B.ring += B.ringV * h;
      moving = moving || abs(B.ring) + abs(B.ringV) > .004;
    }
    B.done = !(moving || abs(B.load)>.001 || engine.pos !== pose.at || abs(engine.velocity) > .001);
  }
  function shadeLevel() {
    return ramp(engine.raw, .03, .79);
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
    engine.pos = pose.at;
    engine.velocity = 0;
    joints(pose.at);
  }
  function scheduleNext() {
    const changing = abs(engine.hoverX - engine.fx) + abs(engine.hoverY - engine.fy) + abs(engine.hot - engine.hover) + abs(+!!engine.down - engine.press) > .001;
    !B.done || changing || engine.down?.moved && abs(engine.velocity) > .002 ? wake() : engine.selected === item && engine.pos > 0 && wake(32);
  }
  return {
    soundFrame(dt){engine.effects.follow(s.model,engine.raw,dt,false,!!engine.down,B.mute)},
    draw: zipper,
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

// Project the two runs of tape with no transverse stretch.
function sliderX(amount){
 const arc=655*amount,peak=min(103,arc*.229);
 let x=0,last=0,slider=0;
 for(let i=1;i<=128;i++){
  const u=i*655/128,a=clamp(u/(arc||1));
  const y=u>arc?0:peak*pow(max(0,sin(PI*a)),.973)*(1+.074*sin(TAU*a));
  const dx=sqrt(max(.01,(655/128)**2-(y-last)**2));
  slider+=dx*clamp(amount*128-i+1);x+=dx;last=y
 }
 return 500-x*.5+slider
}
// A strip of dusk lives under the tape. At the midpoint a low sun and its
// broken reflection fit between the stops. Beyond it three different nights unfold.
function vista(p,t){
 const {poly,rad}=engine;
 const night=ramp(p,.53,.925),scene=pose.scene;
 const drift=engine.hoverX*5,px=335+drift;
 if(night<1){
  stamp('afterglow',135,151,734,290,()=>{
   rect(135,151,734,290,vert(196,364,'#384477','#b66177','#ff9a5c','#ffdc83','#ae6361','#333057'));
   const r=rnd(334);
   for(let i=0;i<31;i++){
    const x=155+r()*572,y=222+r()*43;
    glow(x,y,28+58*r(),'#ffaf925d',.043);
   }
   for(let j=0;j<3;j++){
    const a=[144,316];
    for(let x=144;x<=852;x+=4){
      const y=266+j*11+13*sin(.026*x+2*j)+8*cos(.059*x)+r()*4;
      a.push(x,y+18*Math.exp(-((x-330)**2)/2100));
    }
    poly([...a,852,316],['#b56161','#774258','#422d4a'][j])
   }
   rect(143,302,720,139,vert(302,381,'#ef9968','#924b56','#241c3b'));
   for(let i=0;i<680;i++){
     const x=165+r()*615,y=303+r()*77;
     line(x,y,x+r()*33,y,'#301b394d',r()+.23)
   }
   grain(136,155,726,286,.09)
  },drift,0);
  const sun=281+29*ramp(p,.4,.73);
  glow(px,sun,79,'#ff933ae6');
  fade(ramp(p,.65,.54),()=>dot(px,sun,15,'#fffbc2'));
  for(let i=0;i<26;i++){
    let x=px+sin(73*i+t*1.4)*(3+i*.58),y=304+i*1.58;
    line(x-6,y,x+6+7*cos(i+t),y,'#ffe995ad',1.43)
  }
  for(let j=0;j<3;j++)group(382+13*j+sin(t*.49)*7,256+8*sin(j*2),()=>{
   path('M-6 -2Q-2 -3 0 1Q2 -3 6 -2',null,'#34223b',1.3);
  },.15*sin(t*2+j))
 }
 fade(night,()=>{
   if(scene===0){
    const env=parts.landscape;
    stamp('grove',142,122,717,340,()=>{
      engine.c.drawImage(env,0,env.height*.518,env.width,env.height*.48,142,122,717,340);
    },drift,engine.hoverY*4);
    rect(136,151,739,311,grad(217,262,693,326,'#00120686','#0920105c','#0824145e','#02120d96'));
    const r=rnd(467);
    for(let i=0;i<39;i++){
     const d=.35+r()*.8,a=t*(.55+r()*.67)+r()*TAU;
     const x=224+r()*536+sin(a*.83)*13+drift*d,y=222+r()*143+cos(a)*10;
     fade(.18+.82*pow(.5+.5*cos(a*2.2),2),()=>{
       glow(x,y,25*d,'#ffaf129c');glow(x,y,7*d,'#ffd822ee');dot(x,y,d*1.83,'#fff5a3')
     })
    }
    return;
   }
   const coast=scene===1;
   stamp('night'+scene,143,154,714,278,()=>{
    const r=rnd(485+scene);
    rect(143,154,714,278,vert(183,320,'#090e2c',coast?'#1b5178':'#714576',coast?'#77ccd1':'#f8a875'));
    for(let i=0;i<152;i++)dot(184+r()*637,185+r()*102,r()*1.22,'#fffbdca3');
    const moonX=coast?558:418;
    glow(moonX,242,66,'#fff2c671');dot(moonX,242,17,rad(moonX-6,234,26,'#ffffea','#ffdc94'));
    rect(143,307,714,124,vert(307,385,coast?'#27798b':'#7b425b','#101633'));
    for(let j=0;j<2;j++){
     if(coast){
      const a=[143,307];
      for(let x=143;x<867;x+=4)a.push(x,290+15*sin(x*.026+j*3)+r()*6+j*10);
      poly([...a,866,307],j?'#163246':'#295473');
     }else for(let x=176;x<820;){
       const w=9+r()*26,y=302-(16+78*Math.exp(-((x-538)**2)/5500))*r()-j*5;
       rect(x,y,w,308-y,j?'#16152b':'#473050');
       if(w>24)line(x+w/2,y,x+w/2,y-13,'#241b3c',1.6);
       for(let u=x+3;u<x+w-2;u+=5)for(let v=y+5;v<305;v+=6)
         if(r()>.49)rect(u,v,2.2,2.6,r()>.4?'#ffd888':'#fb876a');
       x+=w+2*r()
     }
    }
    if(coast){
     poly([320,314,363,294,407,288,429,281,466,287,516,316],'#0a2033');
     poly([407,295,413,249,426,249,433,295],'#ffeed2');
     poly([420,250,426,249,433,295,420,291],'#446076');
     rect(410,267,19,9,'#a5352d');
     box(410,236,19,15,2,'#173041');
     rect(413,239,13,8,'#ffdf93');poly([408,236,419,229,432,236],'#0a2134');
     line(406,251,433,251,'#091d30',3);
    }
    for(let i=0;i<1020;i++){
     const x=202+r()*608,y=309+r()*76;
     line(x,y,x+r()*18,y,i%4?'#020c294c':'#efaded47',.4+r())
    }
    grain(144,159,712,270,.11)
   },drift);
   if(coast){
    const x=419+drift,l=sin(t*.93+1)*263;
    poly([x,243,x+l,226,x+l,282],horiz(x,x+(l||1),'#ffefad96','#fff0'));
    glow(x,243,28,'#fff7baa8');dot(x,243,3,'#fff');
   }
   for(let i=0;i<42;i++){
    const x=(coast?558:378+i%5*56)+drift+sin(t*2+i*71)*16,y=310+i*1.68;
    line(x,y,x+6+6*cos(t+i),y,coast?'#fff8c68c':'#ffc47591',1.43)
   }
 })
}
function zipper(p,t){
 travel(p);
 const amount=clamp(p),bend=B.lag*ramp(amount,.04,.38),lift=B.load;
 const fillWidth=655,segments=128,arc=fillWidth*amount;
 const opening=min(103,arc*.229)+bend*.5,mid=293;
 // Sample two hems along their material length. Compute projected distances
 // from the arclength constraint. A tooth stays attached to its own stitch.
 const chain=[];
 let xa=0,lastH=0;
 for(let i=0;i<=segments;i++){
  const u=i*fillWidth/segments, a=clamp(u/max(.01,arc));
  const h=u>arc?0:opening*pow(max(0,sin(PI*a)),.973)*(1+.074*sin(TAU*a));
  const dy=h-lastH;
  if(i)xa+=sqrt(max(.01,(fillWidth/segments)**2-dy*dy));
  lastH=h;
  chain.push({x:xa,y:h})
 }
 const offset=500-xa*.5;
 function at(f,side=0){
   const n=clamp(f)*segments,i=floor(n),a=chain[i],b=chain[min(segments,i+1)];
   return [offset+mix(a.x,b.x,n-i),mid+side*mix(a.y,b.y,n-i)+lift*Math.exp(-((f-amount)**2)*84)]
 }
 const [sx,sy]=at(amount);
 // Follow the loop itself. The rest of the grid keeps its vertical scroll.
 if(item.grip){
   const handleX=sx-sin(B.tab)*82,handleY=sy+Math.cos(B.tab)*82;
   Object.assign(item.grip.style,{left:((handleX-500)/758+.5)*100+'%',top:((handleY-300)/365+.5)*100+'%',width:'18%',height:'55%'});
 }
 const shrink=(655-xa)*.43;
 const width=760-2*shrink;
 group(500,0,()=>{engine.c.translate(-500,0);foot(126,119,748,362,121,.88-shrink*.006)},0,width/760,1);
 engine.c.drawImage(parts.fabric,500-width*.5,110,width,380);
 const run=(side,rev)=>{for(let i=0;i<=segments;i++){const [x,y]=at(rev?1-i/segments:i/segments,side);engine.c.lineTo(x,y)}};
 // Short gathers start at the slider. The pull relaxes before the tape does.
 fade(ramp(p,.03,.39),()=>{
   for(const sign of [-1,1])group(sx,sy,()=>{
     for(let i=0;i<3;i++){
       const x=-17-i*16,y=46+i*16;
       path('M-7 4 Q'+x+' '+y+' '+(x-87)+' '+(y+31)+' Q'+(x-14)+' '+y+' -7 4',
         grad(-17,16,-80,93,'#0206128c','#02051250','#0000'),'#adbcdc16',.9);
     }
   },0,1,sign);
 });
 // The inner textile rolls over and becomes a dark velvet lining.
 for(let side of [-1,1]){
   engine.c.beginPath();engine.c.moveTo(...at(0,side));run(side,false);
   stroke('#070c17b5',53);stroke('#46516a',41);stroke('#181e30',38);stroke('#111727',30);
   stroke(side<0?'#cfb99a3b':'#00030ed6',17);
   stroke('#090f1e',13);
   scope(()=>{engine.c.setLineDash([7.1,5.5]);engine.c.lineDashOffset=side>0?4:0;
    engine.c.beginPath();for(let i=0;i<=segments;i++){let [x,y]=at(i/segments,side);engine.c.lineTo(x,y+side*25)}
    stroke('#050a12e3',3.45);stroke(side>0?'#9e7b50':'#d6b17a',1.52);
   })
 }
 if(p>.00012)scope(()=>{
  engine.c.beginPath();engine.c.moveTo(...at(0,1));run(1,false);run(-1,true);engine.c.closePath();engine.c.clip();
  vista(p,t);
  engine.c.beginPath();engine.c.moveTo(...at(0,1));run(1,false);run(-1,true);engine.c.closePath();
  for(let [w,col] of [[74,'#03100b33'],[45,'#00000059'],[28,'#020506bc'],[16,'#090709']])stroke(col,w)
 });
 const brassTooth=(side)=>{
   const id=side<0?'upper':'lower';
   stamp(id,-7,-14,14,29,()=>{
    const p='M-4 -9 Q-4.5 -11 -2 -11 L2 -11 Q4.6 -11 4 -8 L3 0 L2 2 L3 5 Q3 7 0 7 L-2 7 Q-4 6 -3 3 L-3 0Z';
    path(p,horiz(-4,4,'#78461c','#eebc6d','#fff0b7','#cc8736','#8b5525','#452308'),'#401d04',1.17);
    line(-2.7,-8,2.4,-8,'#ffe9a7',1.42);
    line(-1.8,-5,-1.8,2,'#fff2ccad',1.2);line(-2,4,1,4,'#a06124',1.13);
   })
 };
 for(let dir of [-1,1]){
  for(let j=0;j<=38;j++){
   const u=(j+(dir>0?.5:0))/38.5;
   const [x,y]=at(u,dir),a=at(u-.009,dir),b=at(u+.009,dir),angle=Math.atan2(b[1]-a[1],b[0]-a[0]);
   group(x,y+dir*3.8,()=>brassTooth(dir),angle,1.105,-dir)
  }
 }
 const [end]=at(1),[start]=at(0);
 for(let x of [start,end])box(x-6,mid-14,12,28,3,metal(x-6,12),'#533511',1.23);
 fade(clamp(amount*3),()=>{
   const u=(.4+.28*sin(.7*t))*amount,[x,y]=at(u,1);
   glow(x,y-11,56,'#ffae2545',.59);
   const [x2,y2]=at(amount*.53,-1);glow(x2,y2+8,43,'#ffe41138',.66)
 });
 group(sx,sy+B.ring*.46,()=>{
   stamp('sliderShadow',-66,-47,146,111,()=>{
     shadow(4,8,10,'#020306ea');box(-33,-25,66,50,10,'#0c0806');unshadow()
   });
   part('slide',-41,-33,82,66);
   // Red woven pull attached under the pin, with a freely swinging lower loop.
   group(0,3,()=>{
    stamp('strapShade',-30,0,72,136,()=>{
     shadow(4,7,7,'#0903089e');box(-16,8,32,104,6,'#240600')
    });
    stamp('strap',-26,-4,52,131,()=>{
     const tab='M-13 0 L13 0 Q16 6 16 27 L21 101 Q22 118 13 119 L-13 119 Q-21 119 -21 106 L-16 28 Q-15 6 -13 0Z';
     path(tab,horiz(-20,20,'#73170b','#cf3115','#ff5b23','#d12d0d','#a51c07','#540e04'),'#431407',1.37);
     scope(()=>{
      engine.c.clip(new Path2D(tab));const rr=rnd(5);
      for(let y=0;y<120;y+=1.31)line(-23,y,23,y-.63,y%2<1?'#fff0bb4c':'#430a0263',.76);
      for(let x=-20;x<20;x+=1.57)line(x*.74,1,x,119,rr()<.51?'#48080289':'#ffa85e7d',.81);
      rect(-24,0,48,121,vert(0,120,'#3b0800b5','#ff862c31','#fff2','#90000017','#1000003a'));grain(-26,0,54,125,.24)
     });
     for(let i=0;i<3;i++)line(-14,23+i*2,14,23+i*2,'#5e13076e',1);
     line(-15,111,15,111,'#5e110a80',2);line(-14,113,14,113,'#ff8e555e',1.6)
    })
   },B.tab,1,1-.12*engine.press);
   box(-19,-7,38,13,6,vert(-7,7,'#603404','#fbe3a1','#ffd879','#9b6029','#4c260a'),'#63370b',.52);
   line(-12,-4,12,-4,'#fff3b4',1)
 },clamp(lift/107,-.09,.09),1-engine.press*.032)
}

}
