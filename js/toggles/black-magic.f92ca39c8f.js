// Black Magic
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


export const spec = specimen('black-magic', 'Magic', 'magnet', ['dce0e3', '10151d', '495864', '53658323'])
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

  const field = spring(16.8, 0.63),
    trails = Array.from({ length: 10 }, (_, i) => spring(5.6 + i * 0.77, 0.64))
  let crackle = 0
  const random = rnd(433)
  const cones = Array.from({ length: 26 }, (_, i) => [
    (i * TAU) / 26 + (random() - 0.5) * 0.046,
    random() * 0.38 + 0.64,
  ])
  function obsidian() {
    dot(
      0,
      0,
      118,
      rad(
        -41,
        -68,
        191,
        '#535b69',
        [0.29, '#1c222c'],
        [0.44, '#090b11'],
        [0.8, '#020205'],
        [0.895, '#191f27'],
        '#000106',
      ),
      '#030405',
      2,
    )
    path(
      'M-115 -12 C-105 -145 88 -152 115 -16 Q81 -93 18 -73 Q-92 -37 -115 -12',
      vert(-119, -27, '#ffffff99', '#afbfcd33', '#818f9e00'),
    )
    path(
      'M-95 -59 Q-65 -114 1 -108 Q-57 -103 -73 -57Z',
      grad(-72, -110, -58, -56, '#ffffffff', '#ffffff98', '#e6f9ff00'),
    )
    path('M33 -108 Q92 -96 110 -31 Q90 -83 33 -108', '#ffffff60')
    path(
      'M-111 21 C-85 109 46 127 104 41 Q83 117 4 117 Q-86 115 -111 21',
      vert(34, 118, '#11151b', '#626b76', '#151a22', '#050608'),
    )
    path('M-85 74 Q-39 112 41 98 Q-7 111 -56 95Z', '#f1fbff7d')
    path('M113 -23 Q123 35 71 85 Q108 49 113 -23', '#deeefeae')
    path('M-103 -47 Q-117 -16 -111 23 Q-122 -4 -103 -47', '#fff')
  }
  function spike() {
    const profile = 'M-24 10 C-7 -1 -5 -12 -1 -38 Q0 -41 1 -38 C4 -14 9 0 24 10Z'
    path(
      profile,
      horiz(-17, 16, '#05060a', '#151821', '#797f8c', '#12141e', '#000104', '#131925', '#000'),
    )
    path('M-19 8 Q-4 -4 -1 -39 Q-3 -7 -10 4Z', vert(-38, 7, '#fff', '#e7eafb', '#9caabc00'))
    path('M1 -31 Q5 -4 14 4 Q5 -1 1 -31', '#f1faffaa')
  }
  function peak() {
    const s = 'M-33 10 C-14 9 -9 -13 -2 -31 Q0 -35 2 -31 C8 -16 8 2 32 11 Q8 28 -33 10'
    path(s, grad(0, 8, 0, -32, '#06070a00', '#040509', '#060713', '#080b10'))
    path(
      'M-26 8 C-14 8 -5 -17 -1 -32 C-3 -10 -4 0 4 6 Q-6 17 -26 8',
      grad(-11, -21, 1, 11, '#f2faff', '#5c687a', '#171b25', '#04050700'),
    )
    path('M-17 4 C-10 0 -5 -20 -2 -26 Q-7 -2 -11 0Z', '#f5fbff')
    path('M4 -20 Q9 1 22 6 Q9 5 4 -20', '#cdd8ef99')
    path('M-9 9 Q-1 12 8 8 Q-3 17 -9 9', '#606d8380')
  }
  function pearl(x, y, r) {
    dot(
      x,
      y,
      r,
      rad(x - r * 0.42, y - r * 0.63, r * 1.6, '#8c929f', '#111624', '#010103', '#202531', '#020306'),
    )
    oval(x - 0.37 * r, y - r * 0.59, r * 0.28, r * 0.13, '#fff')
    oval(x + 0.16 * r, y + r * 0.7, r * 0.46, r * 0.09, '#afbacb')
  }
  return control(e, {
    distance: 426,
    k: 12.45,
    damp: 0.79,
    follow: 15,
    alive: () => true,
    grab(q, d, sound) {
      sound('touch', 0.45, 1, [4, 18, 4, 14, 4, 11, 4], (e.pos - 0.5) * 0.6)
    },
    land(p, k, sound) {
      sound(p ? 'on' : 'off', 0.5 + 0.5 * k, 1, 14, p ? 0.3 : -0.3)
    },
    hum(dt, p, { stretch }) {
      const f = clamp(field.x)
      const rate = abs(field.v)
      if (rate > 0.25 && f > 0.3) crackle += dt * (6 + 26 * Math.min(1, rate * 0.2 + abs(e.velocity) * 0.2))
      while (crackle > 1) {
        crackle -= 1 + Math.random() * 0.7
        e.effects.foley('black-magic', 'prick', 0.12 + 0.3 * f * Math.random(), (p - 0.5) * 0.6 + (Math.random() - 0.5) * 0.4, 0.8 + 0.6 * Math.random(), 0)
      }
      const m = Math.min(1, abs(e.velocity) * 0.3)
      if (m > 0.02) e.effects.drone('black-magic', 'ooze', 0.42 * m, 0.7 + 0.35 * m, (p - 0.5) * 0.6)
    },
    reset(p) {
      field.reset(0.38 * (1 - p))
      for (const a of trails) a.reset(p)
    },
    tick(h, p, { stretch }) {
      field.step(h, clamp(0.38 * (1 - p) + e.press * 0.56 + abs(stretch) * 1.5))
      for (const a of trails) a.step(h, p)
    },
    moving: () => !!field.v || trails.some((a) => a.v),
    draw(p, { stretch, impact, y }) {
      shell('chrome', ['#ffffff', '#c0c8cf', '#78828b', '#20242b'])
      const x = 426 * p - 213,
        f = clamp(field.x),
        cy = y * 9
      clip(() => {
        rect(
          -362,
          -146,
          724,
          292,
          vert(-144, 145, '#636973', '#c5cbd1', '#eceff2', '#d9dfe3', '#9da8b3', '#e9f1f4'),
        )
        fade(p, () =>
          rect(
            -362,
            -146,
            724,
            292,
            vert(-144, 144, '#242833', '#66747e', '#929ca7', '#444c59', '#c2cfdf'),
          ),
        )
        glow(x + 25, 34, 153, '#2225364a', 0.76)
        glow(x + 11, 104, 182, '#080919a5', 0.32)
        glow(x, 117, 121, '#03030abe', 0.14)
        for (let i = 0; i < trails.length; i++) {
          const a = trails[i],
            dx = (a.x - p) * 426,
            dy = (sin(i * 4.97 + 0.2) * 58 + cos(i * 1.04) * 11) * ramp(abs(dx), 26, 195),
            dist = Math.hypot(dx, dy)
          const r = (i % 3 === 0 ? 15 : 3 + i * 0.53) * ramp(dist, 76, 143)
          const tx = x + dx
          if (r > 0.03) {
            const gap = 1 - ramp(dist, 111, 156 + (i % 3) * 11)
            glow(tx + 3, dy + r * 1.2, r * 1.8, '#29263877', 0.4)
            group(
              x,
              cy,
              () => {
                fade(ramp(gap, 0.06, 0.48), () =>
                  group(
                    0,
                    0,
                    () => {
                      const z = dist - 1
                      path(
                        'M49 -68 C111 -69 94 -2 ' +
                          z +
                          ' -' +
                          r * 0.67 +
                          ' V' +
                          r * 0.67 +
                          ' C104 2 112 71 49 68Z',
                        vert(-11, 11, '#070809', '#707786', '#030408', '#171a24'),
                      )
                    },
                    0,
                    1,
                    gap,
                  ),
                )
              },
              Math.atan2(dy - cy, dx),
            )
            pearl(tx, dy, r)
          }
        }
        const px = 500 * e.hoverX - x,
          py = 300 * e.hoverY - cy,
          bearing = Math.atan2(px, -py),
          near = e.hover * (1 - ramp(Math.hypot(px, py), 150, 470))
        group(x, cy, () => {
          const radius = 1 - 0.181 * f - 0.045 * abs(stretch)
          group(
            0,
            0,
            () => {
              dot(0, 0, 119, '#040509')
              for (const [a, h] of cones) {
                const tilt = stretch * cos(a) * 0.23
                const u = a + tilt + f * 0.086
                const pull = near * Math.max(0, cos(u - bearing)) ** 5
                const alive = 0.045 * sin(e.clock * 1.7 + a * 3) * (0.25 + f)
                const len = clamp(f * 1.46 * h + 0.27 * stretch * sin(u) + 0.62 * pull * h + alive, 0, 1.28)
                if (len > 0.01)
                  group(
                    sin(u) * 112,
                    -cos(u) * 112,
                    () => stamp('point', -26, -43, 52, 58, spike),
                    u + tilt,
                    1.1,
                    len,
                  )
              }
              stamp('orb', -122, -122, 244, 244, obsidian)
              fade(ramp(f, 0.05, 0.94), () => {
                dot(0, 0, 117, rad(-45, -70, 190, '#464c58', '#151823', '#020308', '#090b11'))
                for (const [rr, count, phase] of [
                  [96, 17, 0.1],
                  [62, 11, 0.33],
                  [27, 5, 0],
                ]) {
                  for (let j = 0; j < count; j++) {
                    const a = (j * TAU) / count + phase + stretch * 0.21
                    const d = rr + 4 * sin(3.6 * j + f * 3)
                    const xx = sin(a) * d,
                      yy = -cos(a) * d
                    const shift = stretch * (1 - rr / 148)
                    const length = (0.41 + f * 0.68) * (0.9 + 0.18 * sin(a * 5 + stretch * 3))
                    group(
                      xx - shift * 16,
                      yy,
                      () => stamp('peak', -34, -36, 68, 64, peak),
                      a + shift * 0.51,
                      1.04,
                      length,
                    )
                  }
                }
                glow(-39 + 15 * e.hoverX, -63, 60, '#c1d1ee38', 0.56)
              })
              fade(1 - ramp(f, 0.16, 0.86) * 0.89, () =>
                group(
                  e.hoverX * 12 - stretch * 13,
                  e.hoverY * 8,
                  () => {
                    path(
                      'M-84 -49 C-74 -78 -35 -98 -4 -92 Q-22 -83 -30 -70 Q-61 -65 -84 -49',
                      '#ffffffdb',
                    )
                    path('M-70 -53 Q-57 -62 -32 -66 L-34 -62 Q-50 -62 -70 -53', '#f6ffff96')
                    path('M85 -66 Q118 -24 98 26 Q104 -18 85 -66', '#fbffffbf')
                  },
                  stretch * 0.22,
                ),
              )
            },
            0,
            radius * (1 + 0.21 * abs(stretch) - impact * 0.22),
            radius * (1 - 0.112 * abs(stretch) + impact * 0.14),
          )
        })
      })
      lid(0.79, '#10101ad1')
    },
  })
}

