// Split Flap
export const spec = {
  "sound": true,
  "day": "f1e7df",
  "night": "21181c",
  "glow": "4b3034",
  "cast": "#ffddc742",
  "bounds": [
    500,
    300,
    834,
    280,
    34
  ],
  "grip": [
    500,
    300,
    766,
    122
  ],
  "gesture": "swipe the hinge",
  "distance": 166,
  "stiffness": 8.4,
  "damping": 0.99,
  "throwTime": 0.064,
  "tilt": 1.85,
  "assets": {
    "enamel": "/images/split-flap/enamel.5553576a5d.webp?v=r18h",
    "enamelN": "/images/split-flap/enamelN.f627d329f8.webp?v=r18h"
  },
  "scale": 0.975,
  "cursor": "ns-resize",
  "slug": "split-flap",
  "name": "Split Flap",
  "model": "flap",
  "label": "Night",
  "start": 1,
  "face": "Flap",
  "span": 1140,
  "phone": 1,
  "cell": 0.88,
  "fonts": [
    "700 130px Sign"
  ]
};

export function create(engine) {
  const { PI, abs, box, buffer, cache, clamp, cos, defaults, dot, fade, grad, grain, group, line, lit, max, min, mix, motion, path, plinth, poly, ramp, rect, rnd, s, scope, sin, star, state, thumb, vert, wake, write } = engine;

  // Reverse the travelling face and the stationary pair together. Text
  // remains upright on both sides of the hinge.
  let reverse=false;
  const leaves = Array.from({
    length: 5
  }, () => ({
    q: 0,
    v: 0,
    impact: 0
  }));
  // Each cam clears the retainer at a slightly different drum angle.
  const offsets = [0,.139,.293,.415,.56];
  const gate = (p, i) => clamp((p - offsets[i]) / .44);
  function stepLeaves(h) {
    for (let i = 0; i < 5; i++) {
      const l = leaves[i], a = gate(engine.pos, i);
      l.impact *= Math.exp(28 * -h);
      if (engine.down) {
        // Keep the angle at pickup, then blend into the hand's track.
        const grip = ramp(abs(engine.pos - engine.down.start), 0, .125);
        l.q = clamp(mix(engine.down.cards[i] + a - gate(engine.down.start, i), a, grip));
        l.v = 0;
        continue;
      }
      if (l.q === engine.goal && l.v === 0 && a === engine.goal) continue;
      // Once the pawl clears the leaf, the last part of its fall is free.
      // This prevents the last drum from creeping into the stop as the carrier slows.
      const free = engine.goal ? ramp(a, .57, .78) : ramp(a, .43, .22);
      const target = mix(a, engine.goal, free);
      const load = (710 + i*13) * (target - l.q) - (35 - 16 * free) * l.v;
      const gravity = 39 * sin(PI * l.q), drive = reverse ? -.78*gravity : gravity;
      l.v += (load + drive) * h;
      l.q += l.v * h;
      if (l.q >= 1 || l.q <= 0) {
        l.q = clamp(l.q);
        l.impact = min(1, abs(l.v) / 4);
        l.v = abs(l.v) > .61 ? (.24 + .016*i) * -l.v : 0;
      }
      if (target === engine.goal && abs(engine.goal - l.q) < .0006 && abs(l.v) < .04) {
        l.q = engine.goal;
        l.v = 0;
      }
    }
  }
  let armed=false;
  function cue(...args){
    if(armed&&engine.visible)engine.effects.contact(s.model,...args)
  }
  function quiet(){
    armed=false;
    engine.effects.silence(s.model)
  }
  // A leaf re-arms only after it clears its stop. A rebound is part of one impact.
  function listen(){
    for(const [i,leaf] of leaves.entries()){
      if(leaf.stop!=null&&abs(leaf.q-leaf.stop)>.055)leaf.stop=null;
      if(leaf.stop!=null||leaf.q>.001&&leaf.q<.999)continue;
      const down=leaf.q>.5;
      leaf.stop=+down;
      cue(down?'card':'felt',.55+.29*leaf.impact,(i-2)*.165,
        [1.04,.968,1.014,.937,1.026][i],i===(down?4:0)?7:0)
    }
  }
  function reset(p) {
    armed=false;
    for (let i = 0; i < 5; i++) Object.assign(leaves[i], {
      q: gate(p, i),
      stop: p,
      v: 0,
      impact: 0
    });
  }
  function bodyTick(dt) {
    if (motion.matches) return;
    const n = Math.ceil(dt * 200) || 1, h = dt / n;
    for (let q = 0; q < n; q++) stepLeaves(h);
  }
  function bodiesMoving() {
    return leaves.some(l => abs(l.q - engine.goal) + abs(l.v) + l.impact > .0001);
  }
  function advance(h) {
    const w = s.stiffness, damp = s.damping;
    let force = engine.goal - engine.pos;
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
    v = leaves.reduce((s, l) => s + l.q, 0) / 5;
    return v;
  }
  function scheduleNext() {
    const moving = abs(engine.velocity) + abs(engine.hoverX - engine.fx) + abs(engine.hoverY - engine.fy) + abs(engine.hot - engine.hover) + abs(+!!engine.down - engine.press) > .0001 || !engine.down && (engine.pos !== engine.goal || bodiesMoving());
    if(moving)wake();
    else if(!thumb && engine.selected===engine.item && engine.visible)wake(96);
  }
  function pressButton() {
    armed=true;
    if(leaves.every(l=>l.q===engine.goal))reverse=false;
    if(motion.matches)cue(engine.goal?'felt':'card',.69,0,1,7);
    state(!engine.goal);
  }
  function begin(q) {
    armed=true;
    engine.velocity = 0;
    engine.down.cards = leaves.map(l => l.q);
  }
  function pointOver(q, e) {}
  function drag(d, q, dx, dy, age) {
    let u = dy / s.distance, next = d.start + u;
    if(!d.sign && abs(u)>.003){
      d.sign=(d.was?-1:1)*Math.sign(u);
      // Keep projected faces during a mid-flight pickup.
      if(d.cards.every(q=>q<.01||q>.99))reverse=d.sign<0;
    }
    next=d.start+u*d.sign;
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
    if(motion.matches&&+finish!==d.was){armed=true;cue(engine.goal?'felt':'card',.69,0,1,7)}
    state(finish);
  }
  return {
    audioPose:()=>[...leaves.map(l=>l.q),...leaves.map(l=>l.stop)],
    draw: flap,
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

// 03 · Each moving leaf is projected in strips from its horizontal hinge.
function flap(p,t){
 const night=thumb?p:leaves.reduce((s,l)=>s+l.q,0)/5;
 const flexion=thumb?0:engine.press*1.65;
 plinth('board',84,164,832,282,37,night);
 lit('enamel',78,155,844,290,night);
 // Small chips concentrate at the rolled corners and the screw seats.
 engine.stamp('patina',78,155,844,290,()=>{
  const seed=rnd(741);
  for(let j=0;j<265;j++){
   const x=114+seed()*772,y=(j%2?178:416)+seed()*5;
   line(x,y,x+seed()**3*12,y+seed()-.5,j%4?'#ffedc348':'#39070499',.4+seed()*.6)
  }
  for(const x of [96,904])for(const y of [200,400]){
   dot(x,y,7,'#300905', '#ffac7277',1);
   dot(x,y,5.6,grad(x-4,y-4,x+3,y+4,'#fdebbe','#978573','#2e2523','#676668'));
   group(x,y,()=>{
    line(-4,1,4,1,'#fff1c588',1.45);
    line(-4,0,4,0,'#170e0c',1.8)
   },seed()*3);
   for(let k=0;k<12;k++){
    const a=seed()*6.28,r=7+seed()*4;
    line(x+r*cos(a),y+r*sin(a),x+(r+2)*cos(a),y+(r+2)*sin(a),'#ffcd946b',.84)
   }
  }
 },0,0,1-.57*night);
 // Inner gasket, milled return and the exposed stack above each drum.
 box(111,188,778,224,16,null,vert(187,412,'#110b0cda','#edc89366','#1d0805c1'),2.1);
 box(117,192,766,217,13,null,vert(192,408,'#aaa19d62','#110909a3','#e5ddd880'),1);
 for(const x of [155,845]){
  box(x-22,439,44,8,3,vert(439,447,'#160705','#423a36','#170f0e'));
  for(let j=0;j<7;j++)line(x-15+5*j,441,x-15+5*j,445,'#050404af',1)
 }
 function face(i,n){
  const id='card'+i+n;
  if(cache.has(id))return cache.get(id);
  const prev=engine.c,el=buffer(144,199,engine.dpr);engine.c=el.getContext('2d');engine.c.scale(el.width/144,el.height/199);engine.c.translate(72,99.5);defaults();
  for(let j=0;j<2;j++){
   const y=j?1:-97;
   box(-71,y,142,96,7,n?vert(y,y+96,...(j?['#0f1013','#28282b','#1b1c20']:['#363638','#2b2c30','#191b21'])):vert(y,y+96,...(j?['#b0a69a','#f2ecd9','#ebdec9']:['#fffced','#f7f0de','#e2d7c3'])));
   box(-70.5,y+.6,141,94,7,null,n?'#ffffff17':'#fff8e696',1.1);
   rect(-64,y+95,128,1.3,n?'#000':'#958a75');
  }
  const ink=n?vert(-63,63,'#ffedbb','#ffcd73','#ffb752'):'#241f1d';
  if(n&&i===4){
   path('M31 47A53 53 0 1 1 -13 -54C-43 1 -3 47 31 47Z',ink);
   star(21,-21,21,ink);star(45,6,10,ink)
  }else write((n?'DARK':'LIGHT')[i],0,1,'700 166px Sign, sans-serif',ink);
  // A satin print sits proud of the stock along the edge of the ink.
  scope(()=>{
   engine.c.globalCompositeOperation='source-atop';
   rect(-71,-96,142,192,grad(-61,-80,58,96,'#ffe6c51f','#fff0','#20120b19'));
   for(const side of [-1,1])group(0,0,()=>{
    rect(56,-97,15,194,engine.horiz(56,71,'#130a0800','#170b073d'));
    line(69,-89,69,88,n?'#f1c7a02e':'#fffcea',.93)
   },0,side,1)
  });
  const rndPrint=rnd(341+i);
  for(let k=0;k<244;k++)dot(rndPrint()*132-66,rndPrint()*184-92,rndPrint()*.72,k%3?'#65362921':'#fff9c93d');
  for(let j=0;j<32;j++){
   const x=rndPrint()*126-63,y=(j%2?1:-1)*(92+rndPrint()*4);
   line(x,y,x+rndPrint()*5,y-.3,n?'#eedfc151':'#74422c49',.75)
  }
  line(-64,-94,64,-94,n?'#a5a59e49':'#fffde7',1.2);
  scope(()=>{box(-71,-97,142,194,8);engine.c.clip();grain(-73,-98,146,196,.23,.66)});
  engine.c=prev;cache.set(id,el);return el
 }
 for(let i=0;i<5;i++){
  const x=200+150*i,q=thumb?p:leaves[i].q,angle=reverse?1-q:q;
  const co=cos(PI*angle),sn=sin(PI*angle),nightCard=face(i,!reverse),lightCard=face(i,reverse);
  function fixed(board,upper){
   engine.c.drawImage(board,0,upper?0:board.height/2,board.width,board.height/2,-72,upper?-99.5:0,144,99.5)
  }
  group(x,300+flexion+(thumb?0:leaves[i].impact*.91),()=>{
   function moduleFace(){
   box(-74,-102,148,204,10,'#09090c');
   for(let j=0;j<2;j++){
    line(-66,-101+2*j,66,-101+2*j,j?'#72675c':'#393338',1.2);
    line(-66,100-2*j,66,100-2*j,j?'#675d54':'#352e2c',.91)
   }
   // Stacked card edges on both sides of the axle.
   for(const sign of [-1,1])group(0,0,()=>{
    box(-67,90,134,12,3,vert(90,102,'#17171a','#696359','#151419'));
    for(let j=0;j<3;j++){
     const y=96+j*2;
     line(-64,y,64,y,'#080709',1.34);
     line(-63,y+.84,63,y+.84,'#d8cab183',.71)
    }
   },0,1,sign);
   if(angle!==0)fixed(nightCard,true);
   if(angle!==1)fixed(lightCard,false);
   if(sn>.001){
    rect(-71,-97,142,96,vert(-97,0,'#08081800','rgba(0,0,5,'+sn*.6+')'));
    rect(-71,0,142,97,vert(0,97,'rgba(5,3,2,'+sn*.88+')','rgba(18,7,1,'+sn*.26+')'));
   }
   for(const side of [-1,1])group(0,0,()=>{
    // Toothed rim visible through the narrow gap beside the card.
    box(68,-35,6,70,2,vert(-35,35,'#08080a','#766c60','#302b27','#070606'));
    for(let j=-4;j<=4;j++){
     const y=34*sin((j+angle)*.31);
     line(69,y,73,y,'#0c0807',2.65);
     line(69,y+1,73,y+1,'#c1b297',.84)
    }
   },0,side,1);
   if(angle===0||angle===1)fixed(angle?nightCard:lightCard,angle===0);
   else if(abs(co)>.004){
    const data=co<0?nightCard:lightCard;
    const proj=v=>1/(1-.086*v*sn);
    const steps=max(3,Math.ceil(abs(co)*16));
    for(let j=0;j<steps;j++){
     const u=j/steps,v=(j+1)/steps,q=proj(u),r=proj(v);
     const sy=(co>0?1-v:1+u)*data.height/2;
     const y0=-co*99.5*u*q,y1=-co*99.5*v*r;
     engine.c.drawImage(data,0,sy,data.width,data.height/(2*steps),-72*q,min(y0,y1),144*(q+r)/2,abs(y1-y0)+.64)
    }
    const tip=-co*97*proj(1),w=71*proj(1);
    poly([-71,0,71,0,w,tip,-w,tip],co>0?'rgba(9,5,3,'+sn*.67+')':'rgba(255,230,200,'+sn*.13+')');
    fade(sn,()=>poly([-70,0,70,0,w,tip,-w,tip],vert(0,tip||1,'#0a06054d','#f3ce8d10','#fffcdd62')));
    const thick=1.2+sn*2.32;
    box(-w+3,tip-thick*.25,w*2-6,thick,1.15,vert(tip-1,tip+thick,...((co>0)!==reverse?['#fff8e5','#baa389','#463a30']:['#89807a','#24262d','#060608'])));
    fade(sn*.6,()=>rect(-w+2,tip+thick*.74,2*w-4,8,vert(tip+thick*.74,tip+thick+7,'#13111393','#0000')))
   }
   if(abs(co)<.045)box(-72,-2,144,5,1,vert(-2,3,'#e7cf9e','#755f47','#161315'));
   else line(-71,0,71,0,'#030304ed',2.5);
   line(-65,.9,65,.9,'#100b0850',.66);
   for(let side of [-1,1]){
    let x=side*70;
    box(x-4,-12,8,24,2,'#121014');
    box(x-3,-10,6,20,1.2,vert(-10,10,'#3a3634','#aaa08d','#272324','#080606','#736557'));
    line(x-2,-6,x+2,-6,'#e1d5c376',1.3);
    box(x-4,-3,8,6,1,vert(-3,3,'#927b59','#fff2ce','#876544','#28212a','#805e40'));
    line(x-3,4,x+3,4,'#080408da',1.65);
    line(x-2.6,-2,x+2.6,-2,'#fff8bbce',.64);
    dot(x,0,2.76,'#151114','#c59c6d',.68);
    dot(x,0,2.17,grad(x-2,-2,x+1,2,'#fff1cb','#ac8e66','#53402f'));
    group(x,0,()=>line(-1.8,0,1.8,0,'#201710',.92),angle*PI+.42);
    for(const sign of [-1,1]){
     const y=sign*94;
     box(x*.84-4,y-5,8,10,1.4,vert(y-5,y+5,'#1c1919','#92806a','#302a29','#161414'));
     line(x*.84-3,y-2,x*.84+3,y-2,'#ead3b0',.83)
    }
   }
   }
   if(angle===0||angle===1)engine.stamp('module'+i+q+reverse,-75,-103,150,206,moduleFace);
   else moduleFace();
  })
 }
 scope(()=>{
  box(118,195,764,210,10);engine.c.clip();
  const x=393+engine.hoverX*238+sin(.87*t)*33;
  path('M116 195H782L180 268L116 264Z',vert(195,266,'#fcffff18','#fff0'));
  path('M652 401L885 377V406Z',vert(376,410,'#fff0','#f0eaff12'));
  rect(116,193,767,214,grad(x-72,271,x+159,403,'#fff0','#fffde625','#fff0'));
  fade(.35+engine.press*.1,()=>rect(116,196,765,205,vert(196,401,'#1d0c05ae',[.11,'#12070900'],[.88,'#08051200'],'#12090a94')))
 });
}



}
