// Paper Valley
export const spec = {
  "sound": true,
  "day": "f4f1e9",
  "night": "101828",
  "glow": "273d60",
  "cast": "#fff5dd40",
  "bounds": [
    500,
    300,
    796,
    351,
    175
  ],
  "gesture": "slide the sun",
  "reverse": "slide the moon",
  "distance": 426,
  "stiffness": 12.8,
  "damping": 0.78,
  "throwTime": 0.071,
  "tilt": 1.6,
  "assets": {
    "valley": "/images/paper-valley/valley.a8f551224d.webp?v=r18h",
    "valleyN": "/images/paper-valley/valleyN.c2f101d145.webp?v=r18h",
    "rim": "/images/paper-valley/rim.831a63f933.webp?v=r18h",
    "rimN": "/images/paper-valley/rimN.861856eff7.webp?v=r18h",
    "disc": "/images/paper-valley/disc.8f9ad2a921.webp?v=r18h",
    "discN": "/images/paper-valley/discN.3dbd77ecac.webp?v=r18h"
  },
  "scale": 1.01,
  "cursor": "ew-resize",
  "slug": "paper-valley",
  "name": "Paper Valley",
  "model": "valley",
  "label": "Moonlight",
  "face": "Valley",
  "span": 1190,
  "phone": 1,
  "cell": 0.87,
  "fonts": [],
  "twilight": true,
  "overtravel": 0.008
};

export function create(engine) {
  const { PI, TAU, abs, box, clamp, color, cos, dot, fade, gloss, glow, grad, grain, group, horiz, line, lit, mix, motion, oval, part, path, plinth, poly, pow, rad, ramp, rect, rnd, s, scope, shadow, sin, stamp, star, state, thumb, track, unshadow, vert, wake } = engine;

  // The accordion folds shear slightly as the carrier crosses the track.
  let flex=0, flexV=0;
  let armed=false;
  function cue(...args){
    if(armed&&engine.visible)engine.effects.contact(s.model,...args)
  }
  function quiet(){
    armed=false;
    engine.effects.silence(s.model)
  }
  // Leave the magnetic seat, sweep the felt, then strike the opposite ceramic stop.
  let last=0,seat=0,distanceSinceRub=0,nextGrain=0;
  function listen(){
    const p=clamp(engine.raw),ds=abs(p-last),right=p>last;
    last=p;
    if(!ds||!armed)return;
    const pan=(p-.5)*.53;
    if(seat!==null&&abs(seat-p)>.027){
      cue('unseat',right?.49:.36,pan,right?1.03:1.2);
      seat=null
    }
    distanceSinceRub+=ds;
    if(seat===null&&distanceSinceRub>.009&&engine.clock>=nextGrain){
      const load=clamp(distanceSinceRub*4.7);
      cue('suede',.23+.49*load,pan,.79+load*.37);
      distanceSinceRub=0;nextGrain=engine.clock+.037*engine.speed
    }
    if(seat===null&&(p<=.003||p>=.997)){
      seat=+(p>.5);distanceSinceRub=0;
      cue('porcelain',seat?.79:.6,pan,seat?.95:1.12,8)
    }
  }
  function reset(p) {
    flex=flexV=0;
    armed=false;last=p;seat=p;distanceSinceRub=nextGrain=0;
  }
  function advance(h) {
    const w = s.stiffness, damp = s.damping;
    let force = engine.goal - engine.pos;
    force *= 1 + .35 * pow(cos(engine.pos * PI), 6);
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
    flexV+=(-205*flex-15*flexV-136*clamp(engine.velocity,-4,4))*h;
    flex+=flexV*h;
    listen();
  }
  function light() {
    let v = clamp(engine.raw);
    v = ramp(engine.raw, .32, .91);
    return v;
  }
  function scheduleNext() {
    const moving = abs(engine.velocity) + abs(engine.hoverX - engine.fx) + abs(engine.hoverY - engine.fy) + abs(engine.hot - engine.hover) + abs(+!!engine.down - engine.press) > .0001 || !engine.down && engine.pos !== engine.goal;
    if(moving||abs(flexV)+abs(flex)>.004)wake();
    else if(engine.selected===engine.item)wake();
  }
  function pressButton() {
    armed=true;
    if(motion.matches)cue('porcelain',.61,0,engine.goal?1.12:.95,8);
    state(!engine.goal);
  }
  function begin(q) {
    armed=true;
    engine.velocity = 0;
  }
  function pointOver(q, e) {}
  function drag(d, q, dx, dy, age) {
    let u = dx / s.distance, next = d.start + u;
    next -= .006 * sin(next * TAU) * ramp(next, 0, .095) * ramp(next, 1, .905);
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
    if(motion.matches&&+finish!==d.was){armed=true;cue('porcelain',.61,0,engine.goal?1.12:.95,8)}
    state(finish);
  }
  return {
    draw: valley,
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

// 01 · Independently lit mountains, water, atmosphere, turned bezel and sliding thumb.
function valley(p,t){
 const k=ramp(p,.31,.885),amber=pow(sin(PI*ramp(p,.13,.84)),1.55),blue=ramp(p,.50,.91),peek=thumb?0:engine.hoverX,touch=thumb?0:engine.hoverY;
 const X=287+426*engine.raw,Y=299-sin(p*PI)*8+engine.press*2.2;
 plinth('mini',103,126,794,352,175,k);
 scope(()=>{
  box(120,142,760,316,158);engine.c.clip();
  const sky=(n)=>{
   rect(113,137,774,245,n?vert(146,330,'#040c2b','#163585','#827aff'):vert(140,328,'#2689d4','#8ed9ff','#ffe0b2'));
   const rand=rnd(413);
   if(n){
    for(let j=0;j<205;j++){
     const x=136+rand()*735,y=150+rand()*151;
     dot(x,y,.22+rand()*1.18,'#cff7ffb0')
    }
    for(let i=0;i<=520;i++){
     const x=130+i*1.25,y=193+18*sin(i*.015)+9*cos(i*.033),h=67+sin(i*.056)*7+rand()*5;
     const col=i<200?'#22ffb82d':'#50ddff2b';
     line(x+41,y-h,x,y+16,grad(x+41,y-h,x,y+16,'#18c5ff00',[.79,col],'#1bffff00'),2.7)
    }
   }else{
    glow(323,209,203,'#ffefb898');
    for(let i=0;i<14;i++){
     let x=100+rand()*798,y=179+rand()*56,r=rand()*57+14;
     glow(x,y,r,'#fff9ee68',.14)
    }
   }
   grain(113,137,774,245,.11)
  };
  stamp('air',113,137,774,247,()=>sky(false));
  fade(amber,()=>{
   rect(113,137,774,245,vert(144,295,'#834f78','#f88254','#ffd280','#fff2b1'));
   glow(X+58,235,247,'#ffea8985',.49)
  });
  stamp('aurora',113,137,774,247,()=>sky(true),9*sin(.28*t),4*sin(.47*t),blue);
  fade(blue,()=>{
   glow(341+sin(t*.32)*92,184,139,'#51ffc338',.22);
   for(let i=0;i<15;i++){
    let x=176+(i*137.8)%627,y=167+(i*46.23)%76;
    star(x,y,1.5+3*(1+sin(t*1.31+i*9.26))*.5,'#f9f4da')
   }
   let a=(t+2.4)%13;
   if(a<1.35)fade(sin(a/1.35*PI),()=>{
    let x=529-170*a,y=137+59*a;star(x,y,4,'#faf9ff');line(x,y,x+72,y-25,grad(x,y,x+72,y-25,'#ffffff','#ffffff00'),1.5)
   })
  });
  fade((1-k)*(1-.52*amber),()=>stamp('cloud',70,155,860,145,()=>{
   let r=rnd(179);
   for(let [x,y,w] of [[475,202,50],[718,222,86],[797,196,39],[315,198,25],[398,237,42]]){
    for(let j=0;j<21;j++){
     let a=r()*.98,h=(.28+sin(PI*a))*w*r()*.192;
     oval(x+w*(a-.5)*1.82,y-h*.5,h*1.9,h,vert(y-2*h,y+h,'#fffef4','#fff9ed','#edf8ffab'))
    }
   }
  },peek*6+sin(t*.22)*12-45*p,-12*p));
  fade(1-k,()=>{
   for(let [x,y,s] of [[643,186,1],[662,178,.68],[677,190,.8]]){
    group(x+sin(t*.37)*7-15*p,y+sin(t*1.2+s*10)*2,()=>{
     const v=sin(t*3+s*5.4)*2;
     path('M-9 '+(-4+v)+'Q-4 -4 0 1Q3 -5 9 '+(-6+v),null,'#162f48',1.55)
    },-.04,s)
   }
  });
  const slide=peek*6+p*10-5+flex,lift=touch*2+1;
  group(slide,lift,()=>{
   lit('valley',65,134,870,332,k);
   // Uneven bleaching at the exposed ends of the print.
   fade(.11-.07*k,()=>rect(108,148,785,311,horiz(108,893,'#e9c885','#fff3ca00','#fff2bf00','#e4c383')));
   // The cabins sit on folded tabs. Cast shadows shorten under the disc.
   for(const [x,y,w] of [[325,348,36],[658,360,39],[474,350,24]]){
    const dir=clamp((x-X)/324,-1,1);
    glow(x+dir*8,y+2,w*1.48,'#1220328c',.26);
    glow(x,y,w,'#1f111689',.091);
   }
   // Wind at different depths in the cut paper forest.
   for(const [x,y,h] of [[225,425,51],[239,445,63],[261,457,48],[743,450,59],[759,448,68],[780,444,52],[427,343,23],[585,337,21]]){
    const bent=sin(.98*t+x*.08)*.02+sin(t*1.67+.02*x)*.009;
    group(x,y,()=>{
     line(0,-h*.6,0,6,color("533928","121e3a",k),h*.04);for(let j=0;j<3;j++){
      const w=h*(.117+j*.027),a=-h*(1-.26*j),b=a+h*.52;
      poly([0,a,-w,b,w,b],color('0a3932','061436',k));
      poly([0,a,-w,b,-w*.25,b-2],color('2e5944','254483',k));
      fade(amber,()=>line(0,a,(X<x?-1:1)*w,b,'#f7aa526a',1.2))
     }
    },bent+flex*.019)
   }
   fade(amber,()=>{
    rect(111,140,783,317,vert(150,449,'#f1662800','#ffac6152','#bb433431','#ff733b66'));
    glow(X-102,268,327,'#ffe49940',.53);
    rect(128,197,741,264,vert(197,461,'#fff00000','#ffcd8021','#68234611'))
   });
   // Independent window banks with light spill onto the slope.
   for(const [x,y,h,z] of [[317,332,10,.345],[347,330,9,.435],[332,314,7,.55],[634,335,11,.49],[671,340,12,.38],[652,314,9,.58]]){
    const light=ramp(p,z,z+.089)*(.86+.08*sin(t*3.7+x)+.055*sin(t*6.3+y));
    fade(light,()=>{
     glow(x,y,h*2.22,'#ff8b235f');
     for(let a of [-1,1])for(let b of [-1,1])rect(x+a*h*.24-h*.19,y+b*h*.24-h*.2,h*.38,h*.4,'#ffdd8ada');
     glow(x,y+h*1.26,h*1.35,'#ffa7352f',.43)
    })
   }
   // Narrow ripples catch the moving source from the far bank to the near shore.
   scope(()=>{
    engine.c.clip(new Path2D('M381 361L609 361L605 394L637 416L696 453H302L361 411L389 394Z'));
    const a=mix(350,644,p);
    fade(.37,()=>glow(a,425,129,color('fcd28f','76b8f5',blue),.62));
    const rr=rnd(411);
    for(let j=0;j<51;j++){
     const y=365+rr()*84,x=a+(rr()-.5)*(77+y-367)+5*sin(t+j*5),w=rr()*27+4;
     fade(.14+.38*(.5+.5*sin(t*2+5.1*j)),()=>line(x-w,y,x+w,y,horiz(x-w,x+w,'#fff0',color('fff4bd','a1eaff',blue),'#fff0'),.56+rr()*1.2))
    }
   });
   fade(k,()=>{
    for(let [a,b] of [[324,334],[644,340],[670,341]])glow(a,b,22,'#ff963252',.85)
   });
   // Both cap openings are in print space. Sample parcels by age, so a gust
   // propagates up the plume instead of rotating the whole column at once.
   for(const [a,b] of [[682.5,280],[332.6,286]]){
    const phase=t+a*.07;
    fade(k,()=>glow(a,b-3,10,'#ffb56851'));
    // A continuous hot core bridges the interval between rising parcels.
    fade(.33,()=>glow(a,b-2.8,2.85,color('c8c7c1','ffd2a1',k),1.68));
    for(let j=0;j<38;j++){
      const age=(phase*.22+j/38)%1;
      const born=phase-age/.22;
      const rise=76*(1-Math.exp(-1.63*age));
      const drift=age*age*(-42+10*sin(born*.71)+5*peek);
      const eddy=age*(4*sin(born*2.2)+2*sin(born*4.17));
      const x=a+drift+eddy,y=b-rise;
      const w=2.65+age*11+age*age*9;
      const density=(.24+.2*k)*(1-age)**1.65*(.77+.2*sin(born*3.66));
      const warm=age<.18&&k>.4;
      group(x,y,()=>stamp(warm?'litSmoke':'smoke',-16,-16,32,32,()=>{
       glow(0,0,16,warm?'#ffd8ac':'#e5e6ee');
      },0,0,density),0,w/16,1.38*w/16);
    }
   }
   const r=rnd(129);
   for(let i=0;i<29;i++){
    const x=413+r()*167,y=374+60*r();
    const len=r()*15+4;
    fade((.48+.45*sin(t*(1+r())+i*1.76))*(1-k*.5),()=>{line(x,y,x+len,y,horiz(x,x+len,'#fffffe00','#fffce8','#fffff700'),1.15)})
   }
  });
  // Warm alpenglow is strongest between the two detents.
  fade(.55*amber,()=>{rect(110,141,780,323,vert(145,412,'#ff633613','#ffbe3736','#f73f531b'))});
  // Light scattered through the cut edges, then refracted by the cover.
  fade(.24+.39*amber,()=>{
   glow(X+flex*9,238,218,k>.68?'#a4c7ff63':'#ffdb838f',.64)
  });
  const v=peek*38-p*19;
  group(v,0,()=>{
   path('M108 233Q238 125 624 155L442 165Q247 179 158 298Z',grad(257,146,285,239,'#fffef549','#fff0'));
   path('M598 449Q837 444 864 288Q864 435 635 456Z',vert(325,454,'#e6faff08','#d8fcff3c'))
  });
  stamp('pocket',109,124,782,357,()=>{track(126,149,748,302,151,22,4,11,'#040717a8');track(127,150,746,300,150,5,0,2,'#0812277b')})
 });
 lit('rim',98,121,804,358,k);
 stamp('glaze',97,117,806,364,()=>{
  const shape=new Path2D();shape.roundRect(104,126,792,348,174);shape.roundRect(122,146,756,308,154);
  engine.c.clip(shape,'evenodd');grain(101,123,800,350,.094,.69);
  const r=rnd(271);
  // Branching cracks under the glaze and small losses at impact sites.
  for(const [x,y,angle,size] of [[167,177,-.74,4],[110,312,1.44,3],[356,467,0,5],[781,455,-.4,3],[885,269,1.3,4],[623,131,.05,2],[465,144,0,2]]){
   group(x,y,()=>{
    for(let j=0;j<5;j++){
     let a=0,b=0,theta=j*1.26+r();
     for(let q=0;q<6;q++){
      theta+=r()*1.4-.7;
      const u=a+cos(theta)*(2+r()*6),v=b+sin(theta)*(2+r()*6);
      line(a,b,u,v,'#43241965',.72);
      line(a,b+.68,u,v+.68,'#fff1c747',.49);
      a=u;b=v
     }
    }
    poly([-1.4,0,-.7,-.8,.4,-.65,1.28,-.12,.77,.62,-.5,.73],vert(-1,1,'#604232','#c69f76','#f5dfb4'));
    line(-1.2,.25,-.5,.78,'#ffffdec4',.25);
   },angle,size*.65)
  }
  for(let j=0;j<420;j++){
   const x=261+473*r(),y=454+6*r()**3;
   dot(x,y,r()**3+.18,'#4e2d1a62')
  }
  for(let i=0;i<980;i++){
   const x=101+r()*798,y=123+r()*350;
   dot(x,y,.19+r()**4*.95,i%3?'#632a1545':'#fffde7ab')
  }
 });
 fade(.52-.25*k,()=>{
  const u=425+peek*128;
  box(111,134,778,332,166,null,horiz(u-155,u+155,'#ffffed00','#fffde4aa','#fffde400'),4);
 });
 box(120,142,760,316,158,null,grad(179,153,794,441,'#fffef4ac','#8459374d','#3122317b','#fff8e983'),2.3);
 box(125,148,750,304,152,null,vert(148,451,'#fffa','#f4fac000','#d4eff94f'),1.1);
 path('M259 152Q289 145 341 147H625',null,horiz(267,625,'#fff0','#fffe','#fff0'),2.6);
 group(X,Y,()=>{
  const r=1+engine.hover*.009-.037*engine.press;
  group(0,0,()=>{
   stamp('sunshadow',-177,-167,357,359,()=>{
    shadow(8,14,22,'#0b0f2296');dot(0,0,121,'#171829');unshadow();shadow(1,4,6,'#17132086');dot(0,0,121,'#191123')
   },5*peek+8*(p-.5),-engine.press*6);
   dot(3,6-engine.press*4,134,rad(0,3,134,'#19102299',[.87,'#120b2078'],'#1c102200'));
   fade(1-k,()=>{glow(0,0,148,'#ffe434af');group(0,0,()=>stamp('rays',-146,-146,292,292,()=>{
    for(let j=0;j<40;j++)group(0,0,()=>{
     box(-1.4,-141,2.8,j%2?8:13,2,vert(-141,-128,'#fff9c679','#fff3a2'))
    },TAU*j/40)
   }),p*1.87+peek*.028)});
   fade(k,()=>glow(0,0,144,'#a6d9ff6d'));
   // A rolling silver edge sweeps over the amber ceramic.
   if(p<.8){
    part('disc',-133,-133,266,266);
    scope(()=>{engine.c.globalCompositeOperation='overlay';dot(0,0,116,rad(-38,-63,194,'#fff549a5','#f8b32197','#dc721784'))})
   }
   let a=ramp(p,.23,.8);
   if(a>0)scope(()=>{
    if(a<1){engine.c.beginPath();engine.c.arc(-257+(257*a),-40+40*a,125,0,TAU);engine.c.clip()}
    group(0,0,()=>part('discN',-133,-133,266,266),(p-1)*1.43+peek*.025)
   });
   fade(1-k,()=>{
    stamp('stardust',-118,-118,236,236,()=>{
     dot(0,0,116);engine.c.clip();
     const seed=rnd(2622);
     for(let i=0;i<1250;i++){
      const x=seed()*234-117,y=seed()*234-117;
      dot(x,y,seed()**4*1.1+.24,i%7?'#ffc66042':'#fffed797')
     }
     grain(-118,-118,236,236,.036);
    });
    dot(0,0,119,rad(0,0,120,'#ffd66000',[.84,'#ffe65f00'],[.956,'#ff8b3557'],'#ffec86aa'))
   });
   group(peek*6,touch*7,()=>{
    path('M-95 -45Q-58 -123 37 -105Q-41 -105 -87 -35Z',grad(-80,-112,-38,-49,'#fff7','#fff0'));
    oval(-57,-72,10,4,'#fffff828')
   });
   dot(0,0,122,null,grad(-60,-94,69,118,'#fffadce6','#fff4bc11','#46231e69','#f5b271bc'),1.35);
   group(0,0,()=>{
    path('M-108 -40 Q-84 -107 -8 -114',null,grad(-105,-43,-8,-114,'#fff0','#fffed8bf','#fff0'),2.15);
    path('M35 110 Q92 91 108 40',null,'#fff9df55',1.62);
   },peek*.35-flex*.09);
   // Fine lathe marks and a worn thumb patch in the gloss.
   stamp('porcelain',-125,-125,250,250,()=>{
    const rand=rnd(80);
    for(let i=0;i<94;i++){
     const a=rand()*TAU,d=114+rand()*8;
     engine.c.beginPath();engine.c.arc(0,0,d,a,a+.012+rand()*.08);
     engine.stroke(i%3?'#72361549':'#fffbd57e',.34+rand()*.55)
    }
    for(let i=0;i<180;i++){
     const a=rand()*TAU,d=rand()*47;
     const x=21+cos(a)*d,y=13+sin(a)*d;
     line(x,y,x+rand()*3,y-rand()*2,'#fffde431',.64)
    }
   });
   dot(0,0,117,null,grad(-88,-81,90,82,'#fffde4b8','#fff0','#32213f59'),2.4);
   gloss(0,0,124,.36+engine.hover*.15)
  },0,r)
 });
}



}
