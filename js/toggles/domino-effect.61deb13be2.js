// Domino Effect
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


export const spec = specimen('domino-effect', 'Domino', 'brass roller', [
  'e9e5da',
  '361b15',
  'a6341b',
  'b7945c1b',
])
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

  const blades = Array.from({ length: 30 }, (_, i) => spring(24 + cos(i * 2.7) * 2.6, 0.46))
  // Compress only the last few slats under the round ends of the housing.
  const contacts = blades.map((_, i) => {
    const x = ((i - 14.5) * 24.16) / 524
    return (
      0.5 +
      Math.sign(x) * (abs(x) < 0.35 ? abs(x) : 0.35 + 0.14 * (1 - Math.exp(-7.14 * (abs(x) - 0.35))))
    )
  })
  // Several slats are caught mid-fall at once, each a beat after its neighbour.
  const target = (p, i) => ramp(p, contacts[i] - 0.05, contacts[i] + 0.05)
  const face = []
  let front = 0,
    heard = -1
  const carriage = spring(25, 0.52)
  function handle() {
    const brass = horiz(
      -46,
      46,
      '#6d3514',
      '#df9451',
      '#ffca76',
      '#fff2b8',
      '#f9c061',
      '#cd7e29',
      '#985315',
      '#d5933f',
      '#794014',
    )
    shadow(5, 13, 14, '#1c0802a1')
    box(-47, -111, 94, 222, 27, '#512806')
    unshadow()
    box(
      -47,
      -116,
      94,
      227,
      29,
      vert(-116, 111, '#fff6cc', '#e8b26a', '#83511f', '#5d2c0b', '#ffcb6c', '#7a421c'),
      '#63310a',
      1.4,
    )
    box(-44, -113, 88, 219, 26, brass)
    box(-40, -111, 80, 214, 23, vert(-111, 103, '#fff7cdab', '#ffb23a00', '#fbe78f00', '#6a270544'))
    for (const side of [-1, 1])
      group(
        0,
        0,
        () => {
          box(-45, 77, 90, 9, 3, '#66310f')
          box(-45, 78, 90, 5, 2, brass)
          box(-44, 87, 88, 3, 1.5, '#ffe39c87')
          line(-24, 102, 24, 102, '#ffebab82', 1.3)
          line(-42, 84, 42, 84, '#401303cc', 1.1)
          box(-43, 88, 86, 2, 1, horiz(-43, 43, '#8e491e', '#fffdc8', '#ffffdc', '#e49735', '#7b3e13'))
          path(
            'M-42 91 Q-39 104 -26 105 H25 Q40 103 43 91 Q43 108 24 109 H-25 Q-42 107 -42 91',
            vert(90, 109, '#58210d70', '#743916', '#ffd771'),
          )
        },
        0,
        1,
        side,
      )
    box(-47, -75, 94, 150, 6, brass, '#b76716', 1)
    scope(() => {
      box(-46, -74, 92, 148, 6)
      e.c.clip()
      grain(-50, -75, 100, 151, 0.23, 0.54)
    })
    for (const t of [-1, 1]) {
      line(-45, 74 * t, 45, 74 * t, '#692d0e', 1.6)
      line(-44, 71 * t, 44, 71 * t, '#ffffc89c', 1.8)
    }
    line(-42, -72, -42, 72, '#ffe7a1', 1.4)
    line(42, -72, 42, 72, '#6432099c', 1.6)
  }
  return control(e, {
    distance: 524,
    k: 12.1,
    damp: 0.84,
    grab(q, d, sound) {
      sound('touch', 0.5, 1, 5, (e.pos - 0.5) * 0.7)
    },
    land(p, k, sound) {
      sound(p ? 'on' : 'off', 0.55 + 0.45 * k, 1, 18, p ? 0.35 : -0.35)
    },
    hum(dt, p) {
      const m = Math.min(1, abs(e.velocity) * 0.34)
      if (m > 0.02) e.effects.drone('domino-effect', 'roll', 0.1 + 0.36 * m, 0.7 + 0.5 * m, (p - 0.5) * 0.7)
    },
    reset(p) {
      front = p
      blades.forEach((a, i) => {
        a.reset(target(p, i))
        face[i] = p > 0.5
      })
      carriage.reset()
    },
    tick(h, p, props, sound) {
      front += clamp(p - front, -h * 3.7, h * 3.7)
      blades.forEach((a, i) => {
        a.step(h, target(front, i))
        // The clack belongs to the moment a slat lands flat, not to the roller passing it.
        if (face[i] !== a.x > 0.93 && (a.x > 0.93 || a.x < 0.07)) {
          face[i] = a.x > 0.93
          // Slats landing in the same instant are heard as one.
          if (e.clock - heard < 0.016) return
          heard = e.clock
          sound('slat', 0.26 + Math.min(0.4, abs(a.v) * 0.018), 0.9 + 0.22 * (i / 29) + (face[i] ? 0.05 : -0.04), i % 3 ? 0 : 5, (i - 14.5) / 24)
        }
      })
      carriage.step(h, clamp(e.velocity, -4, 4))
    },
    moving: () => !!carriage.v || blades.some((a) => a.v),
    draw(p, { impact, y }) {
      shell('alloy', ['#fffdf6', '#e4d9c5', '#b1a18c', '#443a32'])
      const x = 524 * p - 262
      clip(() => {
        rect(-362, -146, 724, 292, vert(-144, 144, '#1b1714', '#90816e', '#403932', '#17120f'))
        for (let i = 0; i < 30; i++) {
          const t = blades[i].x,
            a = t * PI,
            w = abs(cos(a)) * 22.9,
            n = abs(sin(a)),
            red = cos(a) < 0
          const X = (i - 14.5) * 24.16
          const k = clamp((abs(X) - 229) / 145)
          const h = 145 * sqrt(1 - k * k) + 5
          const base = red
            ? ['#ff9e74', '#ff562d', '#fc3712', '#df240b', '#be1f0d']
            : ['#fffefa', '#fffef8', '#f6efe4', '#efe5d3', '#d9cab3']
          group(
            X,
            n * 5,
            () => {
              box(-11.6, -h, 23.2, h * 2, 4, '#423429')
              const left = -w / 2 + sin(a) * 2.4
              fade(n, () =>
                box(-11.6, -h, 23.2, h * 2, 3, horiz(-11, 11, '#29160b', '#211007', '#643719')),
              )
              box(left - 5 * n, -h, w + 5 * n, 2 * h, 3, vert(-h, h, '#ccb99b', '#8b7961', '#4e3826'))
              if (w > 1) {
                box(left, -h, w, h * 2, Math.min(w * 0.3, 5), vert(-h, h, ...base))
                box(
                  left,
                  -h,
                  w,
                  h * 2,
                  4,
                  horiz(left, left + w, '#fff7', '#fff0', '#fff0', '#21090022'),
                )
                line(left + 1, -h + 4, left + 1, h - 5, red ? '#ffc18d' : '#fff', 1.4)
                const turn = sin(2 * a)
                fade(n, () => box(left, -h, w, h * 2, 3, turn > 0 ? '#4e1c03ab' : '#fff4baa8'))
                fade(Math.max(0, -turn), () =>
                  box(left, -h, w, 2 * h, 3, vert(-h, h, '#fff1', '#fffeb4af', '#fff0', '#fff2')),
                )
                fade(clamp(abs(blades[i].v) * 0.11), () =>
                  line(left + w - 1, -h + 5, left + w - 1, h - 6, '#fff7d5ad', 1),
                )
                const tilt = abs(sin((blades[i - 1]?.x || 0) * PI))
                fade(tilt * 0.56, () =>
                  box(left, -h, w, 2 * h, 3, horiz(left, left + w, '#49230cb0', '#49230c00')),
                )
              }
            },
            0,
            1,
            1 + n * 0.05,
          )
        }
        stamp('slots', -369, -149, 738, 298, () => {
          track(-361, -144, 722, 288, 144, 22, 4, 13, '#33170093')
          box(-357, -140, 714, 280, 140, null, vert(-140, 140, '#25170c66', '#81542e11', '#fff9'), 2)
        })
        const l = x * 0.51 + e.hoverX * 45
        rect(-362, -145, 724, 290, grad(l - 115, -150, l + 80, -92, '#fff0', '#fff7c538', '#fff0'))
        glow(x + 10, 16, 94, '#2b0c0094', 1.9)
        glow(x + 4, 0, 76, '#351000c4', 2.08)
        group(
          x,
          3 * e.press + 5 * y,
          () => {
            stamp('roller', -85, -146, 170, 302, handle)
            for (let j = 0; j < 33; j++) {
              const a = (j * TAU) / 33 + (p * 524) / 46
              if (cos(a) < 0.02) continue
              const u = sin(a) * 45
              fade(cos(a), () => {
                line(u, -69, u, 69, '#592004a0', 3 * cos(a))
                line(u + 1.25, -69, u + 1.25, 69, '#fffdd2c9', 1.55 * cos(a))
              })
            }
            glow(-12 + 8 * e.hoverX, -15, 16, '#fff7bb7a', 5.9)
            glow(-14 + 8 * e.hoverX, -94, 18, '#fffcdf99', 0.62)
            glow(30, 91, 8, '#ffec9580', 0.81)
          },
          -0.02 * carriage.x,
          1 - e.press * 0.03,
          1 - impact * 0.06,
        )
      })
    },
  })
}

