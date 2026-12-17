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
    "fabric": "/images/under-cover/fabric.71fc8518e3.webp?v=r18h",
    "slide": "/images/under-cover/slide.450a6268a2.webp?v=r18h",
    "landscape": "/images/window-seat/landscape.ea86cfd12e.webp?v=r18h"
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
    !B.done || changing || engine.down?.moved && abs(engine.velocity) > .002 ? wake() : engine.selected === item && wake(engine.pos>0?35:88);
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
  // Wisps are lit at the lower edge as the sun slips behind the ridge.
  for(let i=0;i<6;i++){
    const x=274+i*27+7*sin(t*.25+i),y=247+sin(i*2.97)*10;
    glow(x,y,31+i*4,'#ffc68788',.078);
    line(x-19,y+2,x+11,y+2,'#ffddad6c',.72);
  }
  const sun=281+29*ramp(p,.4,.73);
  glow(px,sun,79,'#ff933ae6');
  fade(ramp(p,.65,.54),()=>dot(px,sun,15,'#fffbc2'));
  for(let i=0;i<26;i++){
    let x=px+sin(73*i+t*1.4)*(3+i*.58),y=304+i*1.58;
    line(x-6,y,x+6+7*cos(i+t),y,'#ffe995ad',1.43)
  }
  for(let j=0;j<3;j++)group(382+13*j+sin(t*.49)*7,256+8*sin(j*2),()=>{
   const flap=sin(t*3.4+j*1.4)*2.3;
   path('M-6 '+flap+'Q-2 -3 0 1Q2 -3 6 '+flap,null,'#34223b',1.3);
  },.15*sin(t*2+j))
 }
 fade(night,()=>{
   if(scene===0){
    const env=parts.landscape;
    stamp('grove',142,122,717,340,()=>{
      engine.c.drawImage(env,0,env.height*.518,env.width,env.height*.48,142,122,717,340);
    },drift,engine.hoverY*4);
    rect(136,151,739,311,grad(217,262,693,326,'#00120686','#0920105c','#0824145e','#02120d96'));
    for(let i=0;i<7;i++){
      const x=331+53*i+9*sin(t*.15+i);
      glow(x,281+17*sin(i*2+t*.39),71,'#bcd9cf21',.23);
    }
    for(let i=0;i<16;i++){
      const y=315+i*3.2;
      const x=483+21*sin(i*3.7+t*.68)+drift;
      line(x,y,x+6+6*sin(i+t),y,'#9ae6fb51',.86);
    }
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
   if(!coast){
     // Warm window changes and their narrow broken reflections on the water.
     for(let i=0;i<12;i++){
       const x=443+i*11+drift;
       fade(.29+.23*sin(t*.63+i*13),()=>{
         glow(x,301-i%3*3,10,'#ffc38f98',.53);
         glow(x,327,5,'#ff85475c',4.3);
       });
     }
   }
   const shore=coast?558:418;
   glow(shore+drift,242,58,'#ffe99137');
   for(let i=0;i<4;i++){
     const x=shore+12*sin(t*.32+i*5)+drift;
     glow(x,240+9*sin(i*3.9),54,'#eae7f32d',.053);
   }
   for(let i=0;i<42;i++){
    const x=(coast?558:378+i%5*56)+drift+sin(t*2+i*71)*16,y=310+i*1.68;
    line(x,y,x+6+6*cos(t+i),y,coast?'#fff8c68c':'#ffc47591',1.43)
   }
 })
}
function zipper(p,t){
 if(motion.matches||engine.selected!==item)t=0;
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
 group(500,0,()=>{
   stamp('canvas',-380,110,760,380,()=>{
     box(-372,122,744,354,116);engine.c.clip();
     const seed=rnd(330);
     // Twill yarns pass over two adjacent picks. Bias the highlight along the fold.
     const patch=engine.buffer(36,36),ctx=patch.getContext('2d');
     for(let i=-1;i<14;i++)for(let j=-1;j<14;j++){
       const a=i*3,b=j*3,up=(i+j+3)%3;
       ctx.fillStyle=up?'#00082780':'#b5c8df6b';
       ctx.fillRect(a,b,up?2:3,up?3:2);
       ctx.fillStyle=up?'#f4eff55c':'#06132e82';
       ctx.fillRect(a,b,up?.8:3,up?3:.8);
     }
     engine.c.save();engine.c.globalAlpha*=mix(.13,.54,ramp(engine.dpr,.54,1.12));engine.c.scale(.72,.72);
     rect(-534,140,1068,545,engine.c.createPattern(patch,'repeat'));engine.c.restore();
     for(let j=0;j<1140;j++){
       const x=seed()*744-372,y=seed()*355+121;
       line(x,y,x+seed()**3*7,y+seed()*1.2,j%3?'#04091865':'#becae442',.43+seed()*.38);
     }
     box(-360,135,720,328,106,null,'#060c1a7a',3.4);
     box(-359,136,718,326,105,null,'#9eb0d226',1.5);
     engine.c.setLineDash([4,4.6]);
     box(-355,141,710,316,102,null,'#051022cc',2.4);
     box(-355,140,710,316,102,null,'#7889a675',1.23);
   });
 },0,width/760,1);
 const run=(side,rev)=>{for(let i=0;i<=segments;i++){const [x,y]=at(rev?1-i/segments:i/segments,side);engine.c.lineTo(x,y)}};
 // Alternate short draw wrinkles at the stitch line. Load propagates behind the slider.
 for(const side of [-1,1]){
   for(let j=1;j<25;j++){
     const u=j/25,[x,y]=at(u,side),stress=Math.exp(-((u-amount)**2)*42);
     const a=(.3+.65*stress)*(.72+.26*sin(17*j));
     const length=22+13*sin(j*7.3)+stress*(20+abs(lift));
     group(x,y+side*20,()=>{
       fade(a,()=>{
         path('M-13 0Q0 18 6 63Q6 13 13 0Z',vert(0,63,'#0606179f','#03071868','#050c1500'));
         path('M-13 0Q0 18 6 63Q-6 14 -21 0Z',vert(0,63,'#b3d6ff45','#d9efff12','#ffffff00'));
       });
     },side*(.39*sin(j*4.8)+B.lag*.023),1,side*length/63);
   }
 }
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
   scope(()=>{
     engine.c.beginPath();
     for(let i=0;i<=segments;i++){
       const [x,y]=at(i/segments,side);
       engine.c.lineTo(x,y+side*15);
     }
     stroke('#06091d',9.8);stroke('#454c5d',6.2);
     engine.c.setLineDash([.76,2.4]);stroke('#080e21c9',6.3);
   });
   scope(()=>{engine.c.setLineDash([7.1,5.5]);engine.c.lineDashOffset=side>0?4:0;
    engine.c.beginPath();for(let i=0;i<=segments;i++){let [x,y]=at(i/segments,side);engine.c.lineTo(x,y+side*25)}
    stroke('#050a12e3',3.45);stroke(side>0?'#ae8455':'#d6b17a',1.68);
    engine.c.setLineDash([]);
    const seed=rnd(532+side);
    for(let j=0;j<29;j++){
      const [x,y]=at(seed(),side),h=y+side*24;
      engine.c.beginPath();engine.c.moveTo(x,h);
      engine.c.quadraticCurveTo(x+seed()*9,h+side*seed()*11,x+seed()*10,h+side*(2+seed()*5));
      stroke(j%4?'#c1cad96b':'#ffcf858f',.57);
    }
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
    // Crimped foot, narrow waist and rounded locking head.
    const tooth='M-5 -11Q-5.7 -13 -3 -13H3Q5 -13 5 -11L4 -5Q3 -3 2.2 -2L2.2 .5Q5 1 4 5Q3 8 0 8Q-4 8 -4 4Q-4 2 -2.2 .5V-2L-5 -5Z';
    group(1,1.6,()=>path(tooth,'#02040ebd'));
    path(tooth,horiz(-5,5,'#64300e','#bf7831','#ffdc88','#ffefba','#ca8536','#67360e'),'#532605',.96);
    box(-4.3,-11,8.6,5,1.2,vert(-11,-6,'#ffefab','#c08342','#793e0d'));
    line(-3,-10,2,-10,'#fff5be',.94);
    line(-2,-4,-1,2,'#fffae1a9',.96);
    dot(0,4.2,2.5,vert(2,7,'#95551b','#e8a64c','#ffe8a6'));
    line(-2.3,2,1.3,1.4,'#fff2c4',1);
   })
 };
 for(let dir of [-1,1]){
  for(let j=0;j<=38;j++){
   const u=(j+(dir>0?.5:0))/38.5;
   const [x,y]=at(u,dir),a=at(u-.009,dir),b=at(u+.009,dir),angle=Math.atan2(b[1]-a[1],b[0]-a[0]);
   const seat=ramp(u,amount-.033,amount+.007);
   group(x,y+dir*(4.1-1.4*seat),()=>{
     brassTooth(dir);
     const sun=.5+.5*cos(j*.63+dir+t*.61+engine.hoverX*4);
     fade(sun**12*.7,()=>line(-3,-10,2,-10,'#fffef3',1.44));
   },angle,.96,-dir)
  }
 }
 const [end]=at(1),[start]=at(0);
 for(let x of [start,end]){
   box(x-7,mid-17,14,34,3,metal(x-7,14),'#4d2c13',1.5);
   for(const y of [mid-11,mid+11]){
     dot(x,y,3.65,'#7a431a');
     dot(x,y,2.92,vert(y-3,y+3,'#fffedb','#dc9147','#683514'));
   }
 }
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
   // The fixed bridge encloses the upper eye of a pierced enamel drop.
   const angle=B.tab+(1-engine.press)*(.014*sin(t*1.32)-.041*engine.hoverX);
   const shine=engine.hoverX*6+sin(1.1*t)*2-6*angle;
   group(0,1,()=>{
     stamp('pendant',-34,-12,80,149,()=>{
       const shape=new Path2D('M-13 1Q-13 -5 -7 -5H7Q13 -5 13 1L21 102Q22 118 9 119H-9Q-22 118 -21 102Z');
       shape.roundRect(-8,4,16,15,4);
       shape.roundRect(-11,74,22,34,5);
       const enamel=new Path2D('M-10 23H10L17 104Q18 115 9 115H-9Q-18 115 -17 104Z');
       enamel.roundRect(-13,71,26,40,7);
       const paint=(p,ink)=>{engine.c.fillStyle=ink;engine.c.fill(p,'evenodd')};
       group(4,8,()=>{shadow(2,3,7,'#05030bd4');paint(shape,'#0204128e');unshadow()});
       group(0,2,()=>paint(shape,'#62300b'));
       paint(shape,horiz(-21,21,'#7c3f19','#ffda87','#aa5e25','#ffdb87','#fff9c7','#975220','#ffe095'));
       stroke('#4d2409',1.4,shape);
       paint(enamel,horiz(-18,18,'#931408','#d93411','#ff6127','#eb3910','#c4270d','#741506'));
       stroke('#85380e',1,enamel);
       scope(()=>{
         engine.c.clip(enamel,'evenodd');
         grain(-21,18,42,98,.14);
         path('M-9 25L-5 25L-8 109Q-16 108 -13 95Z',vert(24,110,'#ffe4aa67','#fff2c217','#ffcf7f5f'));
         line(-7,25,7,25,'#ffcb82a6',1);
         line(9,32,12,67,'#8d2006a1',1.6);
         line(-9,60,-6,59,'#fff4bc87',.65);
         line(4,40,7,39,'#80300c99',.46);
       });
       box(-11,74,22,34,5,null,'#ffebb1',1.37);
       line(-18,100,-12,24,'#ffeeb48a',1.38);
     });
     glow(shine,32,10,'#ffefa968',.32);
     line(shine-3,71,shine+3,71,'#ffe8b9bf',1);
   },angle,1,1-.085*engine.press);
   box(-18,-10,36,17,6,vert(-10,7,'#885118','#fff6bb','#ce832f','#4d2302'),'#48240f',1.2);
   for(const x of [-14,14]){
     dot(x,-2,4.3,'#6b350f');dot(x,-2,3.3,vert(-5,1,'#fffac5','#f0ad56','#85430e'));
   }
   line(-8,-7,9,-7,'#fff3b4',1.2);
   glow(shine,-5,13,'#fff4bbaf',.24);
 },clamp(lift/107,-.09,.09),1-engine.press*.032)
}

}
