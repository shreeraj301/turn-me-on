// First Kiss
export const spec = {
  "cursor": "grab",
  "multi": true,
  "physical": true,
  "model": "pendants",
  "slug": "first-kiss",
  "name": "First Kiss",
  "face": "Silk",
  "label": "Lamp lit",
  "gesture": "bring either half inward",
  "reverse": "pull either half away",
  "day": "e9c2bc",
  "night": "241417",
  "glow": "854122",
  "cast": "#fae5d757",
  "start": 0,
  "bounds": [
    500,
    315,
    552,
    351,
    170
  ],
  "grip": [
    500,
    315,
    524,
    294
  ],
  "assets": {},
  "span": 1190,
  "phone": 0.96,
  "cell": 0.86,
  "tilt": 0,
  "distance": 102,
  "stiffness": 10.8,
  "damping": 0.66,
  "throwTime": 0.053,
  "fonts": [],
  "stageClass": "pair",
  "sound": true
};

export function create(engine) {
  const { PI, abs, box, clamp, cos, dot, effects, fade, glow, grad, grain, group, horiz, item, line, max, metal, min, mix, motion, rad, ramp, rect, s, scalarSpring, scope, sin, snap, sqrt, stage, stamp, state, tile, vert, wake } = engine;
  let dragX = 0, dragY = 0, releaseT = -9, cord = 0, cordV = 0, toss = 0;
  const B = {};
  const impact = (key, level, pan, pitch, pulse) => {
    engine.visible && !B.mute && effects.contact(s.model, key, level, pan, pitch, pulse);
  };
  function joints(p) {
    Object.assign(B, {
      age: 2,
      elapsed: 0,
      kick: 0,
      kickV: 0,
      done: true,
      mute: false,
      load: 0,
      slip: 0,
      lamp: p,
      l: p,
      r: p,
      lv: 0,
      rv: 0,
      left: 0,
      right: 0,
      Lw: 0,
      Rw: 0,
      locked: !!p,
      hit: !!p
    });
  }
  joints(engine.goal);
  // A finger owns a half until it leaves. Free halves follow magnetic attraction.
  const hands = new Map();
  const eyes=[-1,1].map(()=>{
    const eye=document.createElement('i');
    eye.setAttribute('aria-hidden','true');eye.className='ferrule';
    tile.append(eye);return eye
  });
  function begin(q,d){
    const side=q.x<500?'l':'r';
    if(hands.has(side))return false;
    Object.assign(d,{finger:side,sign:side==='l'?1:-1,origin:B[side],delta:0,v:0,force:0});
    B.seeking=false;
    hands.set(side,d);
    if(hands.size===2)for(const h of hands.values())h.paired=true;
    B[side+'v']=0;
    B.done=B.mute=false;
    return true
  }
  function closeGap(){
    if(B.locked||B.blocked||B.l+B.r<1.987)return;
    B.locked=true;B.l=B.r=1;B.lv=B.rv=B.load=0;
    B.kickV=26;B.done=false;
    for(const h of hands.values()){
      h.origin=1-h.delta;h.tripped=true;h.force=0
    }
    state(true);impact('join',1,0,1.03,12)
  }
  function separate(){
    if(!B.locked)return;
    B.locked=false;B.blocked=true;B.load=0;B.done=false;
    B.Lw=-.42;B.Rw=.42;
    for(const k of ['l','r']){
      const h=hands.get(k);
      B[k+'v']=h?0:-1.85;
      if(h){
        B[k]-=max(0,h.force-.306);
        h.tripped=true;h.low=h.delta;h.origin=B[k]-h.delta;h.force=0
      }
    }
    state(false);impact('break',.86,0,1.11,8)
  }
  function drag(d,q,dx,dy,age){
    const k=d.finger;
    d.delta=d.sign*dx/102;
    B.done=false;
    if(B.locked){
      d.force=clamp(1-d.origin-d.delta,0,.5);
      const l=hands.get('l')?.force||0,r=hands.get('r')?.force||0;
      B.load=.92*(r-l);
      if(l+r>.306)separate();
    }
    if(!B.locked){
      const next=clamp(d.origin+d.delta,-.33,1);
      d.v=mix(d.v,clamp((next-B[k])/age,-6,6),.77);
      B[k]=next;B[k+'v']=0;
      if(B.blocked){
        d.low=min(d.low??d.delta,d.delta);
        if(d.delta-d.low>.115&&B.l+B.r<1.95)B.blocked=false
      }
      closeGap()
    }
    engine.pos=(B.l+B.r)*.5;
    if(motion.matches){
      if(hands.size===1&&!B.blocked&&!B.locked)B[k==='l'?'r':'l']=clamp(B[k]);
      closeGap();B.lamp=+B.locked
    }
  }
  function end(d){
    hands.delete(d.finger);
    B.load=0;
    if(!hands.size)B.blocked=false
  }
  function release(d,cancel,fresh){
    const broken=B.blocked;
    end(d);
    B.done=false;
    if(!B.locked){
      const v=cancel||!fresh?0:clamp(d.v,-3.6,3.6);
      B[d.finger+'v']=v;
      if(!hands.size){
        B.seeking=!cancel&&!broken&&B[d.finger]+v*.051>.835;
        if(!B.seeking)state(false)
      }
    }
    if(motion.matches&&!hands.size){
      if(B.seeking){B.l=B.r=1;closeGap()}
      reset(engine.goal)
    }
    wake()
  }
  function reset(p){
    if(!hands.size){
      joints(p);engine.pos=p;B.blocked=B.seeking=false
    }
  }
  function pressButton(){
    B.mute=B.done=false;
    if(B.locked){separate();B.blocked=B.seeking=false}
    else B.seeking=!B.seeking;
    if(motion.matches){
      if(B.seeking){B.l=B.r=1;closeGap()}
      reset(engine.goal)
    }
    wake()
  }
  function animateBody(h){
    let moving=false;
    if(!B.locked){
      for(const k of ['l','r']){
        const hand=hands.get(k),v=k+'v';
        if(hand)continue;
        const twin=B[k==='l'?'r':'l'];
        const near=hands.size?(B.blocked?0:ramp(twin,.27,.96)):+!!B.seeking;
        const target=near>.965?1.045:near*(.47+.43*near);
        B[v]+=((target-B[k])*(near>.55?161:59)-(near>.55?13.8:7.6)*B[v])*h;
        B[k]=clamp(B[k]+B[v]*h,-.38,1);
        if(B[k]===1&&B[v]>0)B[v]=0;
        if(!near&&abs(B[k])+abs(B[v])<.00065)B[k]=B[v]=0;
        moving ||= abs(B[k]-min(target,1))+abs(B[v])>.0005;
      }
      if(B.seeking||hands.size)closeGap();
      if(B.locked)B.seeking=false
    }
    for(const [x,v,k] of [['left','Lw','l'],['right','Rw','r']]){
      const grip=hands.get(k);
      const drive=grip&&performance.now()-grip.sample<50?grip.v:B[k+'v'];
      const target=B.locked?0:(k==='l'?1:-1)*clamp(drive*.023,-.09,.09)*(1-B[k]);
      B[v]+=((target-B[x])*147-9*B[v])*h;B[x]+=B[v]*h;
      moving ||= abs(B[x])+abs(B[v])>.0004
    }
    B.kickV+=(-565*B.kick-19*B.kickV)*h;B.kick+=B.kickV*h;
    engine.pos=(B.l+B.r)*.5;
    B.lamp=snap(B.lamp,+B.locked,B.locked?19:9.5,h,.0004);
    B.done=!(moving||abs(B.kickV)+abs(B.kick)>.001||B.lamp!==+B.locked)
  }
  function shadeLevel(){return B.lamp}
  function pointOver(){}
  function blur(){effects.silence(s.model);B.mute=true;B.seeking=false}
  function hide(){hands.clear();reset(engine.goal)}
  function scheduleNext(){
    if(!B.done||abs(engine.hoverX-engine.fx)+abs(engine.hoverY-engine.fy)+abs(+!!engine.down-engine.press)>.001)wake()
  }
  return {
    draw: pendants,
    end,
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

function pendants(p,t){
 const r=157,cy=313,b=B.lamp,center=500,rod=60;
 const cutoff=parseFloat(tile.style.getPropertyValue('--header-limit'))||0;
 const width=stage.offsetWidth||1000;
 const stageTop=parseFloat(stage.style.getPropertyValue('--stage-top'));
 const free=cutoff?(stageTop-cutoff)*1000/width:((tile.clientHeight||600)*.5)*1000/width-300;
 const extra=max(0,free);
 if(cutoff)eyes.forEach((eye,i)=>eye.style.setProperty('--anchor',(i?1:-1)*.162*width+'px'));
 const cable=extra+182,slip=B.load*24;
 const half=(q,sign)=>{
   const anchor=center+sign*162,attach=anchor-sign*q*102+slip;
   const rise=cable-sqrt(max(0,cable**2-(attach-anchor)**2));
   const x=attach-sign*rod+sign*2.4,y=cy+12-rise+B.kick*.64+engine.press*.74;
   return {x,y,sign,attach,anchor,angle:sign<0?B.left:B.right}
 };
 const bulbs=[half(B.l,-1),half(B.r,1)];
 // Spill from the wall fades to zero before the upper and lower canvas edges.
 // Each diffuser carries the smaller reflected pool as the magnet releases.
 fade(b,()=>{
   glow(500+slip,301,394,'#ff91277d',.742);
   for(const bulb of bulbs)glow(bulb.x+bulb.sign*35,bulb.y,237,'#ffb7418b',.98)
 });
 for(let {x,y,sign,angle,attach,anchor} of bulbs){
  const sx=x+sign*69;
  glow(sx+8,528,170,'#210e064a',.13);glow(sx,527,108,'#36170e38',.064);
  fade(b,()=>glow(sx,529,158,'#ffbe5e8e',.101));
  const ex=x+sign*60*cos(angle)+142*sin(angle),ey=y+sign*60*sin(angle)-142*cos(angle);
  // Cable exits the canvas at a fixed ceiling eye, with a changing line of tension.
  const run=cutoff?free:extra;
  const px=anchor+(ex-anchor)*run/(ey+run+1);
  const rope=Math.atan2(px-ex,ey+1),prefix=sign<0?'--l':'--r';
  stage.style.setProperty(prefix+'x',(px*.1).toFixed(4)+'%');
  stage.style.setProperty(prefix+'a',rope.toFixed(5)+'rad');
  group(px,-1,()=>{
    const length=Math.hypot(ex-px,ey+1);
    group(0,0,()=>{
     stamp('braid',-9,-3,18,214,()=>{
      rect(-5,-2,10,217,horiz(-5,5,'#490d05','#f54b1e','#b5220c','#661003','#300603'));
      for(let j=-12;j<220;j+=5){
       line(-4,j,4.4,j+7,'#4b0d05b0',1.51);line(-4,j-1,1,j+3.4,'#ff906372',1.05);
       line(0,j+4,4,j+2.1,'#17020199',.9)
      }
     });
    },0,1,length/210)
  },rope);
  group(x,y,()=>{
    const ax=sign*60;
    group(ax,-142,()=>{
      box(-11,-31,22,22,3,metal(-11,22),'#623c22',.7);
      box(-17,-23,34,34,4,metal(-17,34),'#784516',.95);
      for(let i=0;i<17;i++)line(-14+i*1.7,-21,-14+i*1.7,-5,'#42140063',.72);
      box(-19,-5,38,15,3,metal(-19,38),'#65402b',.7)
    },sign*.31);
    scope(()=>{
     const lo=sign===1?0:-r;
     engine.c.beginPath();engine.c.moveTo(0,-r);engine.c.arc(0,0,r,-PI/2,PI/2,sign<0);engine.c.closePath();engine.c.clip();
     const id=sign<0?'l':'r';
     const light=(lit)=>{
      stamp('opal'+id+lit,lo-1,-r-2,r+2,r*2+4,()=>{
       rect(lo,-r,r,r*2,lit?
        rad(0,-19,189,'#fffde9','#fff2be','#ffd68c','#ffb65b','#ed8840'):
        rad(-39,-80,268,'#fffef7','#f4e9de','#e6d7c8','#c1a295','#866960'));
       rect(lo,-r,r,r*2,grad(lo,-r,lo+r*.2,r,lit?'#fffee181':'#fff9f6a3','#fff7ed00',lit?'#ca5b0719':'#71432a17'));
       dot(0,0,r,rad(0,0,r,[0,'#fff0'],[.86,'#fff0'],[.96,lit?'#ffa92f38':'#71462524'],[1,'#ffebc36d']));
       grain(lo,-r,r,r*2,.195,.72);
       rect(lo,-r,r,r*2,grad(0,0,16*sign,0,lit?'#a9642947':'#481d043b','#6a280000'));
       dot(0,0,r-1,null,'#fff8df9f',1.6);
      })
     };
     if(b<.999)light(false);fade(b,()=>light(true));
     glow(-83+engine.hoverX*15,-91+engine.hoverY*8,56,'#fffdf753',.55);
     glow(109+engine.hoverX*9,-74+engine.hoverY*11,35,'#fff9f73f',1.23);
     fade((1-b)*ramp(p,.3,.98),()=>glow(sign*2,25,108,'#ffa74666',1.42));
    });
    box(-2.48,-r,4.96,r*2,2,vert(-r,r,'#67371b','#ffe381','#b57525','#fff7b4','#8e5115','#eabe63','#62300e'));
    line(-1,-r+3,-1,r-3,'#fffaddaf',.97);
    fade(b,()=>glow(-sign*6,3,12,'#ffe592a3',13.4))
  },angle)
 }
}


}
