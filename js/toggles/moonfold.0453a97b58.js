// Moonfold
export const spec = {
  "sound": true,
  "day": "f5eade",
  "night": "191529",
  "glow": "382e46",
  "cast": "#ffcd9c54",
  "bounds": [
    500,
    301,
    770,
    529,
    165
  ],
  "gesture": "sweep the fan",
  "distance": 347,
  "stiffness": 6.4,
  "damping": 0.82,
  "throwTime": 0.057,
  "tilt": 0,
  "assets": {
    "seasons": "/images/moonfold/seasons.a4afe2a181.webp?v=r18h",
    "wood": "/images/moonfold/wood.04d53b0dbc.webp?v=r18h"
  },
  "scale": 1.055,
  "cursor": "ew-resize",
  "slug": "moonfold",
  "name": "Moonfold",
  "model": "fan",
  "label": "Moonlight",
  "face": "Moon",
  "span": 1120,
  "phone": 0.98,
  "cell": 0.84,
  "fonts": []
};

let lastPair = -1;
function choosePair() {
  // Remember across route changes and same-tab reloads, even if storage is blocked.
  try { lastPair = Number(sessionStorage.getItem('moonfold-pair') ?? lastPair) } catch {}
  const next = lastPair >= 0 ? (lastPair + 1 + Math.floor(Math.random()*4))%5 : Math.floor(Math.random()*5);
  try { sessionStorage.setItem('moonfold-pair',String(next)) } catch {}
  return lastPair = next;
}

export function create(engine) {
  let pair=0, active=false, seen=0, side=-1;
  function selectPrint(face) {
    if(engine.selected!==engine.item){ active=false; return }
    if(!active || (side!==face && (seen & (1<<face)))){
      pair=choosePair();
      seen=0;
      active=true;
    }
    side=face;
    seen|=1<<face;
  }
  const { PI, TAU, abs, box, buffer, cache, clamp, color, cos, defaults, dot, fade, fill, glow, grad, grain, ground, group, horiz, line, max, metal, mix, motion, parts, path, poly, pow, rad, ramp, rect, rnd, s, scope, sin, sqrt, star, state, stroke, thumb, vert, wake } = engine;
  let dragX = 0;
  let lean = 0, leanV = 0, tassel = 0, threadV = 0, tail = 0, tailV = 0;
  let armed=false;
  function cue(...args){
    if(armed&&engine.visible)engine.effects.contact(s.model,...args)
  }
  function quiet(){
    armed=false;
    engine.effects.silence(s.model)
  }
  // The fan closes against its guards halfway through either turn.
  let span=1,closed=false,seated=true;
  function listen(){
    const p=clamp(engine.raw),u=1-pow(sin(PI*p),1.93);
    if(u<.93)seated=false;
    if(u>.085)closed=false;
    if(u<.018&&!closed){
      closed=true;
      cue('bamboo',.54,0,.74,6)
    }
    if(abs(u-span)>.128){
      const open=u>span;span=u;
      cue('washi',open?.55:.32,(p-.5)*.47,(open?.85:1.07)+.18*u);
      if(open&&u>.57)cue('bamboo',.135,(u-.5)*.46,.83+.27*u)
    }
    if(!seated&&u>.999){
      seated=true;
      cue('binding',p>.5?.69:.51,0,p>.5?1.09:.88,7)
    }
  }
  function reset(p) {
    armed=false;span=1;closed=false;seated=true;
    dragX = 0;
    lean = leanV = tassel = threadV = tail = tailV = 0;
  }
  function bodyTick(dt) {
    if (motion.matches) return;
    const n = Math.ceil(dt * 200) || 1, h = dt / n;
    for (let q = 0; q < n; q++) {
      leanV += (117 * (clamp(engine.velocity, -2, 2) * .053 - lean) - leanV * 8.8) * h;
      lean += leanV * h;
      threadV += (61 * (2.45 * -lean - engine.velocity * .056 - tassel) - threadV * 4.1) * h;
      tassel = clamp(tassel + threadV * h, -.64, .64);
      tailV += (117 * (tassel - tail) - tailV * 6.1) * h;
      tail += tailV * h;
    }
  }
  function bodiesMoving() {
    return abs(leanV) + abs(lean) + abs(tassel) + abs(threadV) + abs(tail) + abs(tailV) > .0005;
  }
  function advance(h) {
    const w = s.stiffness, damp = s.damping;
    let force = engine.goal - engine.pos;
    force *= .91 + .52 * pow(sin(engine.pos * PI), 4);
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
    v = ramp(v, .22, .78);
    return v;
  }
  function scheduleNext() {
    const moving = abs(engine.velocity) + abs(engine.hoverX - engine.fx) + abs(engine.hoverY - engine.fy) + abs(engine.hot - engine.hover) + abs(+!!engine.down - engine.press) > .0001 || !engine.down && (engine.pos !== engine.goal || bodiesMoving()) || engine.down && (bodiesMoving());
    if(moving)wake();
    else if(engine.selected===engine.item)wake(28);
  }
  function pressButton() {
    armed=true;
    if(motion.matches)cue('binding',.54,0,engine.goal?.88:1.09,7);
    threadV += engine.goal ? -.33 : .33;
    state(!engine.goal);
  }
  function begin(q) {
    armed=true;
    dragX = 0;
    engine.velocity = 0;
  }
  function pointOver(q, e) {}
  function drag(d, q, dx, dy, age) {
    dragX = dx;
    let u = dx / s.distance, next = d.start + u;
    // Pick up a moving mechanism in place. Either sweep works from a stop.
    !d.sign && abs(u) > .003 && (d.sign = d.start > .07 && d.start < .93 ? 1 : (d.was ? -1 : 1) * Math.sign(u));
    next = d.start + u * d.sign;
    next -= .013 * sin(next * TAU * 2) * sin(clamp(next) * PI);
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
    threadV += clamp(dragX * .0011, -.48, .48);
    if(motion.matches&&+finish!==d.was){armed=true;cue('binding',.54,0,engine.goal?.88:1.09,7)}
    state(finish);
  }
  return {
    audioPose:()=>[1-pow(sin(PI*clamp(engine.raw)),1.93)],
    draw: fan,
    reset: reset,
    step: step,
    light: light,
    pressButton: pressButton,
    begin: begin,
    pointOver: pointOver,
    drag: drag,
    release: release,
    blur: quiet,
    hide(){active=false;quiet()},
    quiet,
    scheduleNext: scheduleNext
  };

// 06 · Radial pleats. Compress the tangential axis of each facet about its own rib.
function fan(p,t){
 const air=motion.matches||engine.selected!==engine.item?0:.012*sin(t*1.44)+.005*sin(t*2.17);
 // A new pair starts on entry, then after both faces have been seen.
 selectPrint(+(p>.5));
 const pivot=458,N=40,half=1.231,step=half*2/N;
 const fold=sin(PI*p),shut=pow(fold,1.93);
 const turn=ramp(p,.395,.605),flipping=sin(PI*turn);
 const u=1-.986*shut,twist=sin(2*p*PI)*.337+engine.hoverX*.036+(thumb?0:lean*.59),night=p>.5;
 // Each rib has its own travel. Integrate positive gaps, so that neighbours never cross.
 // Each fold takes up its slack in sequence. Preserve the total opening
 // angle and keep the left guard rigid in the hand, including the turnover.
 const angles=[-half];
 let total=0;
 for(let i=0;i<N;i++){
   const v=(i+.5)/N;
   const memory=.084*cos(i*1.71)*shut;
   const slack=.055+.945*ramp(u+.45*v,.04,.90);
   total+=slack*(1+memory);
   angles.push(total)
 }
 for(let i=1;i<=N;i++){
   const a=angles[i]/total;
   angles[i]=-half+2*half*u*a+lean*.29*a*sin(PI*u)
 }
 const foil=parts.wood;
 function wood(sx,sy,w,h,x,y,W,H){engine.c.drawImage(foil,sx*3,sy*3,w*3,h*3,x,y,W,H)}
 const arc=i=>angles[i];
 function artwork(n){
  const r=rnd(2571),F=(l,d)=>n?d:l;
  rect(-431,-430,862,440,grad(-310,-400,230,-88,...(n?['#181939','#363974','#60488c','#bb747e']:['#f2c380','#fdf1ce','#fff3d6','#ffc283'])));
  for(let i=0;i<510;i++){
   let x=r()*836-420,y=r()*320-419,w=1+r()*4;
   if(n&&i%13===0)star(x,y,w*2,'#fff2b9');
   else rect(x,y,w,w*r(),F('#bd7a2f65','#fcc76688'))
  }
  let x=n?123:-128,y=-281;
  dot(x,y,73,n?vert(-355,-209,'#fffbee','#ffd576'):vert(-354,-209,'#d52f18','#ff6129'));
  dot(x,y,80,null,F('#bc6a2b','#ffe8a2'),1.6);dot(x,y,84,null,F('#c7873b','#fada95'),.6);
  for(let i=0;i<18;i++){
   const a=r()*700-350,b=-r()*127-183;
   box(a,b,r()*109+23,2+r()*4,3,F('#fff3cfad','#eec47c7a'))
  }
  function clouds(x,y,s){
   group(x,y,()=>{
    path('M-90 0H-52C-76 -12 -52 -39 -30 -27C-30 -59 14 -60 17 -31Q44 -37 40 -10Q62 -11 62 0H100',null,F('#c18c42','#f7cb76'),2.3);
    path('M-40 0Q-60 -16 -40 -19Q-27 -22 -26 -10M-18 -9Q-29 -43 -3 -41Q15 -40 9 -24Q5 -13 -3 -20M11 -9Q21 -35 32 -17Q36 -6 22 -5',null,F('#c18c42','#f7cb76'),2.2)
   },0,s)
  }
  clouds(-238,-217,.92);clouds(191,-249,.98);clouds(n?-80:83,-321,.63);
  for(let j=0;j<8;j++)for(let i=-8;i<8;i++){
   const x=61*i+j%2*30,y=-196+j*18+sin(i*.87+j*.4)*19;
   engine.c.beginPath();engine.c.arc(x,y,32,PI,TAU);engine.c.lineTo(x+32,y+28);engine.c.lineTo(x-32,y+28);engine.c.closePath();fill(F(j%2?'#164454':'#073544',j%2?'#192846':'#0e1a37'));
   for(let k=6;k<=32;k+=5){engine.c.beginPath();engine.c.arc(x,y,k,PI,TAU);stroke(F('#d6b575','#e7b862'),1.45)}
  }
  function crane(x,y,s,angle){
   group(x,y,()=>{
    // Primary feathers, long legs and the fine vermilion crown.
    path('M-12 -1L-77 12M-14 5L-81 19',null,'#221b26',1.8);
    path('M-15 -3Q-34 -26 -38 -61L-23 -49L-25 -62Q7 -30 3 -6Z','#26222c');
    path('M-8 -9L-28 -45Q-3 -36 10 -9Z','#fff9e5');
    path('M-38 2Q-9 -14 18 -11Q33 -12 51 -23Q59 -26 64 -21Q47 -15 29 -3Q5 12 -38 2Z','#fff9e8','#352331',1.3);
    path('M14 -5Q23 -34 40 -50Q23 -45 12 -35Q18 -46 25 -50Q-6 -44 -10 1Z','#fff9e8','#352331',1.3);
    path('M14 -6Q20 -26 39 -49Q31 -45 22 -40L24 -47L12 -35L16 -44Q-3 -39 -10 -22L3 -25L-3 -17L10 -22Z','#211d28');
    path('M-39 2L-22 -7L-15 0L-22 5Z M61 -23L83 -25L62 -20Z','#211d28');dot(57,-24,3,'#d33823')
   },angle,s)
  }
  crane(n?-75:57,-275,.91,-.11);crane(n?-172:132,-252,.61,.12);
  // Fine strands, gold leaf and little plum blossoms in the printed paper.
  for(let i=0;i<5200;i++){
   const x=r()*819-410,y=-410+352*r();
   line(x,y,x+5.5*r()-2.75,y+4.7*r()-2.35,i%2?'#ffeac033':'#592f1a29',r()*.76+.2)
  }
  for(let side of [-1,1]){
   group(0,0,()=>{
    path('M-373 -145Q-317 -145 -302 -199Q-290 -244 -253 -247Q-291 -224 -285 -205Q-255 -220 -241 -205Q-283 -214 -302 -173L-338 -132Z',F('#352323','#bb8552'));
    for(let i=0;i<19;i++){
     let a=r(),x=-328+a*82,y=-157-84*a+32*(r()-.5);
     group(x,y,()=>{
      for(let j=0;j<5;j++)group(0,0,()=>{
       path('M0 0C-7 -3 -6 -13 0 -10C6 -13 7 -3 0 0',F(i%3?'#fcdbcb':'#da4931',i%3?'#ffcc74':'#fff0c8'),'#ad7539',.45);
       line(0,0,0,-5,'#da892d',.9)
      },j*TAU/5);
      dot(0,0,2,'#e6a841')
     },r()*PI,.44+r()*.76)
    }
   },0,side,1)
  }
  for(let i=0;i<1750;i++){
   const x=r()*821-409,y=-410+r()*290;
   line(x,y,x+11*r(),y+2*r()-.7,i%2?'#e4b7753d':'#5420061e',.56)
  }
  grain(-427,-412,854,398,.23,.61)
 }
  let key='pleat'+night+pair, sheet=cache.get(key);
 if(!sheet && !pair){
  const keep=engine.c;sheet=buffer(850,425,engine.dpr);engine.c=sheet.getContext('2d');engine.c.scale(engine.dpr,engine.dpr);engine.c.translate(425,425);defaults();artwork(night);
  const fibre=rnd(815);
  for(let j=0;j<1050;j++){
   const x=fibre()*800-400,y=-410+fibre()*280;
   line(x,y,x+fibre()*4,y+fibre()*6,j%3?'#fff5d046':'#43150034',.64)
  }
  cache.set(key,sheet);engine.c=keep
 }
 ground(500,490,75+u*218,.54);
 const swing=thumb?0:tassel+air+engine.hoverX*.021,trail=thumb?0:tail+air*1.6;
 // The cord eye stays on the pivot, with a second joint at the silk binding.
 group(500,pivot+11,()=>{
  path('M-5 0Q-11 24 -1 42Q11 24 4 -1',null,'#78251e',2.6);
  path('M-4 1Q-9 22 -1 40',null,'#ffb56d',.95);
  box(-5,37,10,14,4,metal(-5,10));
  for(let i=0;i<3;i++)line(-4,40+i*3,4,40+i*3,'#782e1f8f',.8);
  const rr=rnd(92);
  group(0,47,()=>{
   for(let i=0;i<61;i++){
    let v=rr()-.5;
    engine.c.beginPath();engine.c.moveTo(v*9,0);
    engine.c.quadraticCurveTo(v*22+trail*11,27,v*31+trail*22,45+rr()*10-abs(v)*10);
    stroke(['#63201c','#952110','#dd562e','#ad2b12','#ef764a','#b03313'][i%6],1.06)
   }
   box(-6,4,12,5,2,metal(-6,12))
  },(trail-swing)*.54)
 },-.155+swing,.92);
 group(500,pivot,()=>{
  const r=405,h=157,rr=i=>i%2===0?r:r-3-5*shut;
  for(let i=0;i<=N;i+=2)group(0,0,()=>{
   const w=max(3,6*sqrt(u));
   wood(45,224,16,222,-w,-183,w*2,201);
   rect(-w*.71,-160,w*1.42,164,vert(-160,0,'#290f00d7','#7e25020a','#3e1f0c6e'));
   line(-w*.82,-162,-w*.82,-5,'#ffedc592',.61);
   line(w*.86,-160,w*.86,-6,'#3117079d',.82);
   if(i%4===0)line(-w*.72,-146,w*.72,-146,'#ebc074',2)
  },arc(i));
  for(let i=0;i<N;i++){
   let mid=-half+(i+.5)*step,actual=(arc(i)+arc(i+1))/2,j=(arc(i+1)-arc(i))/2,A=rr(i),B=rr(i+1);
   group(0,0,()=>{
    const left=-sin(j)*A,right=sin(j)*B;
    poly([left-.43,-cos(j)*A,right+.43,-cos(j)*B,h*sin(j)+.4,-h*cos(j),-h*sin(j)-.4,-h*cos(j)],'#482b28');
    scope(()=>{
     engine.c.clip();
     // Cut the artwork into narrow texture strips once. A fold maps to its own strip.
     const id='facet'+night+'-'+i;
     let strip=cache.get(id);
     if(!strip || strip.print!==pair){
      strip=buffer(32,271,engine.dpr);
      const layer=strip.getContext('2d');layer.scale(strip.width/32,strip.height/271);
      if(pair){
       // Map the flat print into annular strips. Narrow the sample toward the outer edge.
       const row=[0,313,626,939,1254], top=row[pair-1]+3, height=row[pair]-top-3;
       const centre=(night?627:0)+4+619*(i+.5)/N;
       // A short band only changes width by a fraction of a texel.
       // Align bands to device pixels to avoid a hairline at each join.
       const dy=271/strip.height;
       layer.setTransform(1,0,0,1,0,0);
       const band=Math.max(1,Math.round(4/dy));
       for(let k=0;k<strip.height;k+=band){
         const radius=413-(k+band*.5)*dy, width=32*619/(N*radius*step);
         const y=top+height*clamp((k*dy-8)/248,0,.965);
         layer.drawImage(parts.seasons,centre-width/2,y,width,height*band*dy/248,0,k,strip.width,band);
       }
      }else{
       layer.translate(16,413);layer.rotate(-mid);layer.drawImage(sheet,-425,-425,850,425);
      }
      strip.print=pair;cache.set(id,strip)
     }
     engine.c.scale(sin(j)/sin(step/2),cos(j)/cos(step/2));engine.c.drawImage(strip,-16,-413,32,271)
    });
    const shine=sin(actual*1.24+engine.hoverX*.6);
    const sheen=sin(air*7+actual*5+engine.hoverX*2.9+twist*6);
    const grade=i%2?['#260e0a8f','#34150915']:['#fff6e03f','#fffce209'];
    // Reuse the pleat path for lighting instead of clipping the canvas twice.
    fill(horiz(left,right,...grade));
    // The thin outer paper transmits the key. The pasted inner edge stays dense.
    fill(vert(-405,-157,night?'#ffda9725':'#fff4b744','#ffe3a000','#2a100d37'));
    if(shut>.001)fill('rgba(25,10,4,'+(.49*shut)+')');
    if(sheen>.74)fill('rgba(255,225,145,'+(sheen-.74)*.55+')');
    if(shine>.2)fill('rgba(40,12,4,'+shine*.085+')');
    line(left,-A*cos(j),-h*sin(j),-h*cos(j),i%2?'#5329186b':'#fff0b68a',.91);
    line(left+1.35,-A*cos(j)+6,-h*sin(j)+.52,-h*cos(j),i%2?'#fff1be52':'#28102763',.87);
    const metalLight=pow(.5+.5*sheen,4);
    line(left,-A*cos(j),right,-B*cos(j),color('99551f','fffcb5',metalLight),2.25);
    if(metalLight>.64&&!thumb)fade((metalLight-.64)*2.32,()=>{
     glow(0,-A+5,10,'#fffac290',.49);
     line(left,-A+4,right,-B+4,'#fffbe4',.99);
     if(i%3===1)star(0,-A+4,3.61,'#fff7cb')
    });
    line(left,-(A-6)*cos(j),right,-(B-6)*cos(j),'#ffe093',1.3);
    line(-h*sin(j),-h*cos(j),h*sin(j),-h*cos(j),'#f5cb6f',2.6)
   },actual)
  }
  // At the turnover the bundle is edge-on. The illustrated faces change behind the guards.
  for(let a of (night?[1,-1]:[-1,1]))group(0,0,()=>{
   const w=a<0?24:24-8*flipping;
   wood(5,1,24,446,-w/2,-411,w,445);
   const glint=engine.hoverX*2+sin(arc(a<0?0:N))*2+lean*6;
   box(-w*.45,-407,w*.9,420,5,horiz(-11+glint,11+glint,'#25030077','#fffbc455','#bd3e1000','#34040483'));
   line(-w*.423,-405,-w*.423,-17,vert(-410,-10,'#fff6a684','#f4ba6676','#ffedb188'),.95);
   line(w*.41,-406,w*.41,-18,'#400d09bd',1.1);
   fade(a<0?0:flipping,()=>rect(-w*.5,-407,w,433,horiz(-w/2,w/2,'#3f140f','#832b17','#e6b75d','#592814')));
   for(let y=-389;y<=-70;y+=102){
    dot(0,y,3.2,null,'#f4c26bd1',.87);
    star(0,y,2.39,'#ffdf82')
   }
   line(-w*.28,-392,-w*.28,-48,vert(-392,-48,'#fff0','#fffdd39c','#fff0'),1.46);
   for(let j=0;j<9;j++)line(w*.36,-83-31*j,w*.39,-80-31*j,'#f8b66991',.87)
  },arc(a<0?0:N));
  glow(2,4,34,'#220803c2',.85);
  wood(70,389,39,40,-19.5,-20,39,40);
  dot(0,0,12.2,null,grad(-8,-12,5,10,'#fff7be','#914617','#ffde89'),1.15);
  dot(0,0,6.5,rad(-3+engine.hoverX*2,-3+engine.hoverY*2,11,'#ffffdd','#edc36c','#854013','#ffd982'));
  line(-3.55,-.47,3.55,.47,'#773a18',1.38)
  dot(0,0,9.2,null,grad(-6,-7,7,7,'#592810','#fff6ac','#673214'),1);
  dot(-2+engine.hoverX*2,-3+engine.hoverY*2,1.55,'#fffbd4')
 })
}



}
