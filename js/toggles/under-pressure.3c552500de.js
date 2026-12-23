// Under Pressure
function specimen(slug, face, what, palette, opts = {}) {
  const name = slug
    .split('-')
    .map((s) => s[0].toUpperCase() + s.slice(1))
    .join(' ')
  const [day, night, glow, cast] = palette
  return {
    slug,
    model: slug,
    name,
    face,
    label: what,
    gesture: 'slide the ' + what + ' right',
    reverse: 'slide the ' + what + ' left',
    bounds: [500, 300, 758, 322, 161],
    grip: [500, 300, 758, 322],
    day,
    night,
    glow,
    cast: '#' + cast,
    span: 1100,
    cell: 0.864,
    phone: 0.995,
    cursor: 'grab',
    physical: true,
    direct: true,
    assets: {},
    sound: false,
    fonts: ['24px ' + face],
    ...opts,
  }
}

function spring(rate, damping = 0.72) {
  let p = 0,
    v = 0
  return {
    get x() {
      return p
    },
    get v() {
      return v
    },
    reset(x = 0) {
      p = x
      v = 0
    },
    kick(u) {
      v += u
    },
    step(h, target = 0) {
      v += ((target - p) * rate * rate - 2 * damping * rate * v) * h
      p += v * h
      if (Math.abs(p - target) + Math.abs(v) < 0.00012) {
        p = target
        v = 0
      }
      return p
    },
  }
}

function control(e, m) {
  const { clamp, wake, state, motion, scalarSpring } = e
  let landed = 0,
    energy = 0
  const exposure = spring(21, 0.88)
  const lag = spring(m.follow || 13, 0.76),
    bounce = spring(m.elastic || 21, 0.35),
    drift = spring(15, 0.66)
  function sound(key, level = 0.5, pitch = 1, pulse = 0, pan = 0) {
    e.effects.foley(e.s.model, key, level, pan, pitch, pulse)
  }
  const props = { lag: 0, stretch: 0, impact: 0, y: 0 }
  function reset(p) {
    landed = p
    energy = 0
    exposure.reset(p)
    lag.reset(p)
    bounce.reset()
    drift.reset()
    Object.assign(props, { lag: p, stretch: 0, impact: 0, y: 0 })
    m.reset?.(p)
  }
  function quiet() {}
  return {
    draw(p, t) {
      e.group(500, 297, () => m.draw(p, props, t))
    },
    soundFrame(dt) {
      if (!motion.matches) m.hum?.(dt, e.pos, props)
    },
    reset,
    hide: quiet,
    blur: quiet,
    quiet,
    light: () => e.ease(m.level?.(e.pos) ?? exposure.x),
    pointOver() {},
    pressButton() {
      if (motion.matches) sound(e.goal ? 'off' : 'on', 0.7, 1, 12)
      state(!e.goal)
    },
    begin(q, d) {
      e.velocity = 0
      d.lift = drift.x
      m.grab?.(q, d, sound)
    },
    drag(d, q, x, y, dt) {
      const p = clamp(d.start + x / m.distance)
      d.lift = clamp(y / 100, -1, 1)
      e.velocity += (clamp((p - d.prev) / dt, -6, 6) - e.velocity) * -Math.expm1(-dt * 42)
      e.pos = d.prev = p
    },
    release(d, cancel, fresh) {
      if (!fresh || cancel) e.velocity = 0
      if (cancel) {
        state(d.was)
        return
      }
      const v = e.velocity
      const dest = +(e.pos + clamp(v * 0.064, -0.24, 0.24) > 0.5)
      const limit = (m.k || 13) * (0.06 + Math.abs(dest - e.pos) * 1.28)
      e.velocity = Math.sign(v) * Math.min(Math.abs(v), limit)
      state(dest)
    },
    step(h) {
      if (!e.down) scalarSpring(h, m.k || 13, e.goal, m.damp || 0.81)
      else h *= e.speed
      const p = e.pos
      exposure.step(h, p)
      energy = Math.max(Math.min(1, Math.abs(e.velocity) * 0.23), energy * Math.exp(-h * 8))
      props.lag = lag.step(h, p)
      props.stretch = clamp((p - props.lag) * 2.25, -1, 1)
      props.y = drift.step(h, e.down?.lift || 0)
      if (p > 0.03 && p < 0.97) landed = -1
      else if ((p < 0.012 || p > 0.988) && landed !== Math.round(p)) {
        landed = Math.round(p)
        const impulse = clamp(
          0.045 + energy * 0.52 + Math.abs(lag.v) * 0.22 + Math.abs(props.stretch) * 0.28,
        )
        bounce.kick(11 * impulse)
        m.land?.(landed, impulse, sound)
      }
      props.impact = bounce.step(h)
      m.tick?.(h, p, props, sound)
    },
    scheduleNext() {
      if (
        (!e.down && e.pos !== e.goal) ||
        e.velocity ||
        exposure.v ||
        exposure.x !== e.pos ||
        lag.v ||
        lag.x !== e.pos ||
        bounce.v ||
        drift.v ||
        m.moving?.() ||
        Math.abs(e.hover - e.hot) > 0.001 ||
        Math.abs(e.hoverX - e.fx) > 0.001 ||
        Math.abs(e.hoverY - e.fy) > 0.001 ||
        Math.abs(e.press - Number(!!e.down)) > 0.0005
      )
        wake()
      else if (e.selected === e.item && m.alive?.()) wake(m.pace || 34)
    },
  }
}
// A front and back shell share the same optical centre. Moving parts are
// clipped inside the rear shell and receive the front reflections last.

function studio(e) {
  const {
    group,
    box,
    dot,
    oval,
    rect,
    rad,
    horiz,
    vert,
    grad,
    fade,
    glow,
    shadow,
    unshadow,
    track,
    stamp,
    path,
    grain,
    line,
    scope,
  } = e
  function shell(key, colors, depth = 1) {
    stamp('case' + key, -479, -241, 958, 510, () => {
      const [a, b, c, d] = colors
      for (const [x, y, blur, al] of [
        [8, 29, 34, 0.18],
        [4, 13, 14, 0.22],
        [1, 6, 5, 0.25],
      ]) {
        shadow(x, y, blur, 'rgba(30,18,12,' + al * depth + ')')
        box(-372, -151, 744, 310, 155, c)
        unshadow()
      }
      box(-379, -158, 758, 324, 162, vert(-158, 166, b, a, c, b, d, c, a))
      box(
        -379,
        -162,
        758,
        322,
        161,
        grad(-47, -161, 56, 158, a, b, c, a, b, d, b),
        vert(-162, 160, a, b, d, c),
        1.5,
      )
      box(-374, -157, 748, 312, 156, vert(-157, 155, b, c, d, b, c, a))
      box(-369, -152, 738, 302, 151, grad(-263, -151, 125, 151, a, c, b, d, b, a, c))
      box(
        -373,
        -156,
        746,
        310,
        155,
        null,
        grad(-302, 106, 317, -118, '#0d151f49', '#fff5', '#fff1', '#13132147', '#fff9'),
        2.5,
      )
      path(
        'M-341 -97 Q-290 -165 -190 -159 H133 Q-10 -156 -193 -154 Q-283 -158 -341 -97',
        horiz(-341, 133, '#fff0', '#fffe', '#fff3', '#fff0'),
      )
      box(-363, -146, 726, 292, 146, d, vert(-146, 146, c, d, c, b, a), 2)
    })
  }
  function clip(fn, r = 144) {
    scope(() => {
      box(-217 - r, -r, 434 + 2 * r, r * 2, r)
      e.c.clip()
      fn()
    })
  }
  function lid(strength = 1, tint = '#1e345173') {
    stamp('lip', -380, -166, 760, 332, () => {
      track(-361, -144, 722, 288, 144, 26, 5, 15, tint)
      fade(strength, () => {
        box(
          -361,
          -144,
          722,
          288,
          144,
          vert(-144, 144, '#ffffff29', '#ffffff00', '#ffffff00', '#ffffff05', '#ffffff51'),
          vert(-144, 144, '#11141b39', '#fff6', '#fff'),
          2,
        )
        box(
          -354,
          -137,
          708,
          274,
          137,
          null,
          vert(-137, 137, '#ffffff50', '#fff0', '#fff1', '#ffffffb3'),
          1.5,
        )
        path(
          'M-361 10Q-376 -139 -222 -154H195 Q-27 -136 -190 -139 Q-348 -145 -361 10',
          horiz(-362, 195, '#fff0', '#ffffffdf', '#fff7', '#fff0'),
        )
        path(
          'M-327 -82 Q-288 -139 -214 -139 H151 Q-133 -130 -219 -132 Q-286 -133 -327 -82',
          horiz(-327, 151, '#fff4', '#fff', '#fff8', '#fff0'),
        )
        path(
          'M-212 141 H209 Q337 141 359 34 Q337 150 207 150Z',
          horiz(-212, 351, '#fff0', '#fffe', '#fff4'),
        )
        line(-241, -151, 139, -151, horiz(-241, 139, '#fff0', [0.12, '#fffe'], [0.7, '#fffc'], '#fff0'), 2.4)
        path('M354 -39 Q378 55 298 114 Q367 49 354 -39', '#fffc')
      })
    })
    const u = e.hoverX * 198
    fade(strength, () => {
      glow(u, -141, 141, '#ffffff73', 0.063)
      glow(-u * 0.79, 143, 130, '#ffffff6c', 0.052)
    })
    fade(e.hover * 0.22 * strength, () =>
      clip(() => {
        rect(
          -362,
          -145,
          724,
          290,
          grad(u - 153, -136, u + 74, 91, '#fff0', '#ffffff59', '#ffffff15', '#fff0'),
        )
        glow(u, -133, 95, '#ffffffff', 0.2)
      }),
    )
  }
  function lens(x, y, r, ink = '#914405') {
    dot(x, y, r, vert(y - r, y + r, ink + 'a0', ink + '33', '#ffffff77'), ink + '70', 0.9)
    oval(x - 0.28 * r, y - 0.5 * r, 0.31 * r, 0.19 * r, '#fffffff2')
    oval(x + 0.2 * r, y + 0.63 * r, 0.35 * r, 0.13 * r, '#ffffffb5')
  }
  return { shell, clip, lid, lens }
}


export const spec = specimen('under-pressure', 'Press', 'bubble', ['ffe8b1', '401904', 'b35409', 'ffab0045'])
export function create(e) {
  const {
    group,
    stamp,
    rect,
    box,
    dot,
    path,
    shadow,
    unshadow,
    vert,
    grad,
    horiz,
    scope,
    grain,
    glow,
    fade,
    oval,
    line,
    clamp,
    ramp,
    rad,
    track,
    sin,
    cos,
    PI,
    TAU,
    poly,
    fill,
    stroke,
    abs,
    mix,
    sqrt,
    rnd,
    gloss,
    gleam,
    color,
  } = e
  const { shell, clip, lid, lens } = studio(e)

  const rng = rnd(103),
    dust = Array.from({ length: 69 }, (_, i) => [
      rng() * 675 - 337,
      rng() * 256 - 128,
      i % 7 === 0 ? 6 + rng() * 5 : 1 + rng() * 3,
    ])
  let fizzing = 0
  const drops = [spring(5.7, 0.79), spring(7.6, 0.78), spring(9.1, 0.79), spring(4.9, 0.81)]
  function bubble() {
    dot(
      0,
      0,
      118,
      rad(
        1,
        -5,
        124,
        '#ffe5a1',
        '#ffc447',
        [0.73, '#ffa511'],
        [0.84, '#f78302'],
        [0.91, '#ba4902'],
        [0.95, '#fff4c8'],
        '#ff991c',
      ),
      '#a34c0677',
      2,
    )
    dot(
      0,
      0,
      114,
      vert(-114, 114, '#833705b0', '#ee750055', '#fff9cf14', '#fff4b54d', '#ffffe4da', '#fff3d6bd'),
    )
    path(
      'M-111 -6 Q-86 -130 48 -91 Q93 -65 108 -21 Q22 -95 -111 -6',
      vert(-91, -6, '#ffebae', '#ffffff00'),
    )
    path(
      'M-101 32 Q-16 148 99 30 Q44 149 -61 88 Q-89 64 -101 32',
      vert(32, 108, '#ffffd900', '#ffffe1', '#fff'),
    )
    path('M-90 62 Q-48 104 4 102 Q-6 112 -49 97 Q-73 86 -90 62', '#ffefd0')
    path('M-109 -31 C-77 -141 82 -136 110 -28 C74 -146 -79 -142 -109 -31', '#fff9d9')
    path('M58 -93 Q107 -67 109 4 Q95 -69 58 -93', '#fffbe6d9')
    glow(20, 75, 76, '#fffcc440', 0.26)
  }
  return control(e, {
    distance: 420,
    k: 9.12,
    damp: 0.895,
    follow: 8.6,
    elastic: 14,
    alive: () => true,
    grab(q, d, sound) {
      sound('touch', 0.45, 1, 6, (e.pos - 0.5) * 0.6)
    },
    land(p, k, sound) {
      sound(p ? 'on' : 'off', 0.45 + 0.5 * k, 1, [8, 22, 13], p ? 0.3 : -0.3)
    },
    hum(dt, p, { stretch }) {
      const m = Math.min(1, abs(e.velocity) * 0.34 + abs(stretch) * 0.3)
      if (m > 0.03) e.effects.drone('under-pressure', 'glug', 0.55 * m, 0.55 + 0.4 * m, (p - 0.5) * 0.6)
      fizzing += dt * m * 7
      if (fizzing > 1) {
        fizzing = -Math.random()
        e.effects.foley('under-pressure', 'blip', 0.16 + 0.2 * m, (p - 0.5) * 0.6, 0.75 + 0.5 * Math.random(), 0)
      }
    },
    reset(p) {
      for (const a of drops) a.reset(p)
    },
    tick(h, p) {
      for (const a of drops) a.step(h, p)
    },
    moving: () => drops.some((a) => a.v),
    draw(p, { stretch: s, impact, y, lag }) {
      const x = p * 420 - 210,
        cy = y * 14 + impact * 7
      shell('amber', ['#fffbe0', '#ffdc8b', '#bd5a0d', '#803300'])
      clip(() => {
        rect(
          -365,
          -145,
          730,
          290,
          vert(-145, 145, '#8b2b00', '#cf5000', '#f77a02', '#ffa612', '#ffca23', '#ff9a04', '#ffec86'),
        )
        glow(-152 + 340 * p, 67, 306, '#fff48bdb', 0.48)
        glow(x, 115, 183, '#fffec2ee', 0.25)
        const wake = abs(s)
        fade(0.76, () => {
          glow(x + 14, 17, 139, '#99430560', 0.91)
          glow(x - 8, 124, 98, '#fffad8ef', 0.095)
          glow(x + 58, 121, 64, '#ffffffb2', 0.027)
        })
        stamp('amber specks', -360, -144, 720, 288, () => {
          const seed = rnd(35)
          for (let i = 0; i < 190; i++) {
            const a = seed() * 718 - 359,
              b = seed() * 260 - 130
            dot(a, b, 0.3 + seed() * 0.91, seed() > 0.45 ? '#fffec397' : '#a3470156')
          }
        })

        function fizz(inside) {
          for (const [u, home, r] of dust) {
            // Bigger bubbles climb faster and fade in again at the bottom.
            const travel = (home + 134 - e.clock * (0.9 + r * 0.62)) % 268
            const v = (travel < 0 ? travel + 268 : travel) - 134
            const d = Math.hypot(u - x, v - cy)
            const b = Math.exp((-d * d) / 23000)
            const angle = (u - x) / 54
            const xx = u + 39 * s * b + 9 * b * sin(v / 25),
              yy = v + 30 * s * b * sin(angle) + 8 * y * b

            if (inside) {
              if (d > 145) continue
              const ratio = 1.16 + 0.38 * (d / 110) ** 2
              lens(x + (xx - x) * ratio, cy + (yy - cy) * ratio, 1.46 * r, '#9b4412')
            } else fade((1 - ramp(abs(yy), 104, 134)) , () => lens(xx, yy, r, '#b64902'))
          }
        }
        fizz(false)
        let loss = 0
        for (let i = 0; i < 4; i++) {
          const tx = drops[i].x * 420 - 210,
            ty = cy + [-35, 28, -7, 61][i] * ramp(abs(tx - x), 70, 216)
          const d = Math.hypot(tx - x, ty - cy),
            r = [31, 24, 14, 10][i] * ramp(d, 97, 175)
          if (r > 0.01) {
            loss += r * r
            group(
              x,
              cy,
              () => {
                let neck = 1 - ramp(d, 142, 204 - i * 5)
                if (neck > 0.01)
                  group(
                    0,
                    0,
                    () => {
                      path(
                        'M50 -66 Q112 -9 ' + d + ' -' + r * 0.77 + ' V' + r * 0.77 + ' Q112 8 50 66Z',
                        vert(-22, 22, '#ed8a07', '#ffcb4a', '#fff69b'),
                        '#ffc964',
                        2,
                      )
                    },
                    0,
                    1,
                    neck,
                  )
              },
              Math.atan2(ty - cy, tx - x),
            )
            group(
              tx,
              ty,
              () => {
                stamp('air', -121, -121, 242, 242, bubble)
                oval(-50, -71, 33, 13, '#fff')
              },
              -0.33,
              r / 118,
            )
          }
        }
        const wobble = 0.011 * sin(e.clock * 1.3)
        const sx = 1 + 0.17 * wake - 0.34 * impact + 0.047 * e.press + wobble,
          sy = (1 - loss / 27300) / sx
        const tail = 60 * wake * (0.62 + 0.38 * abs(s))
        const L = -117 - (s > 0 ? tail : 0),
          R = 117 + (s < 0 ? tail : 0)
        const D =
          'M0 -117 C73 -117 ' +
          R +
          ' -57 ' +
          R +
          ' 0 C' +
          R +
          ' 57 75 117 0 117 C-72 117 ' +
          L +
          ' 56 ' +
          L +
          ' 0 C' +
          L +
          ' -56 -72 -117 0 -117Z'
        group(
          x,
          cy,
          () => {
            scope(() => {
              e.c.clip(path(D))
              // Refract the bubble toward the wake without moving its leading highlight.
              group(
                (R + L) / 2,
                0,
                () => stamp('air', -121, -121, 242, 242, bubble),
                0,
                (R - L) / 234,
                1,
              )
            })
            path(D, null, vert(-117, 117, '#fff6b7', '#bc500377', '#ffec8d', '#fffdfa'), 2.3)
            scope(() => {
              dot(0, 0, 99)
              e.c.clip()
              fade(0.7, () => {
                e.c.scale(1 / sx, 1 / sy)
                e.c.translate(-x, -cy)
                fizz(true)
              })
            })
            group(
              -45 + e.hoverX * 13 - 12 * s,
              -72 + e.hoverY * 9,
              () => {
                glow(0, 0, 65, '#fffbe3cc', 0.6)
                oval(0, 0, 36, 11, '#fffff2')
                dot(-43, 4, 4.5, '#fff')
              },
              -0.49 + s * 0.14,
            )
            path('M95 21 Q92 53 63 67 Q80 63 95 21', '#fffcea')
            glow(-12, 100, 51, '#ffffff93', 0.09)
            path('M-112 -5 Q-119 59 -45 102 Q-105 61 -112 -5', '#fff8dc9e')
            glow(-5, 111, 62, '#fffea4c9', 0.12)
          },
          -0.075 * s,
          sx,
          sy,
        )
      })
      lid(1, '#a13a00be')
    },
  })
}

