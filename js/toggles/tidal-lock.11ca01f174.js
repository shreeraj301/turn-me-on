// Tidal Lock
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


export const spec = specimen('tidal-lock', 'Lock', 'glass piston', ['d6ecf1', '0c2443', '115dab', '399eff28'])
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

  const flow = spring(9, 0.54),
    wave = spring(12.5, 0.17)
  const r = rnd(729)
  const bubbles = Array.from({ length: 94 }, (_, i) => ({
    side: i % 2 ? 1 : -1,
    t: 0.015 + r() * 0.97,
    y: r() * 190 - 95,
    radius: 1.2 + 6.4 * r() ** 3,
    phase: r() * TAU,
  }))
  const channel = Array.from({ length: 46 }, (_, i) => [
    r() * 848,
    1.2 + 3 * r() ** 2,
    r() * 6 - 3,
    i % 2 ? 1 : -1,
  ])
  // Render the fixed optical profile once per ink at the stage resolution.
  function bead(a, b, size, ink) {
    group(
      a,
      b,
      () =>
        stamp('droplet' + ink, -11, -11, 22, 22, () => {
          dot(0, 0, 9, vert(-9, 9, ink + 'ac', ink + '30', '#ffffff80'), ink + '86', 1.6)
          oval(-2.8, -4.5, 3, 1.85, '#ffffff')
          oval(1.7, 5.8, 3.5, 1.15, '#ffffffd9')
        }),
      0,
      size / 9,
    )
  }
  function chamber() {
    box(
      -338,
      -121,
      676,
      242,
      121,
      vert(-121, 121, '#28648a', '#acd1da', '#ffffff', '#7fadc1', '#548abc', '#c4f3fe'),
    )
    box(-334, -117, 668, 234, 117, '#395771', '#ffffffa8', 1)
  }
  function piston() {
    const steel = vert(
      -112,
      112,
      '#2a5872',
      '#cde8f1',
      '#fff',
      '#77a2b8',
      '#314f70',
      '#f7fcff',
      '#6193aa',
      '#274469',
    )
    for (const sign of [-1, 1])
      group(
        0,
        0,
        () => {
          box(-63, -122, 31, 244, 7, steel, '#203d5a', 1.8)
          box(
            -58,
            -120,
            8,
            240,
            3,
            vert(-108, 116, '#0c233c', '#576e82', '#0d2541', '#172332', '#0c2231'),
          )
          line(-56, -113, -56, 110, '#ffffff55', 1.6)
          line(-60.5, -116, -60.5, 116, '#cdf6ff', 1)
          line(-48, -118, -48, 118, '#0d2a4f92', 2)
          line(-45.5, -117, -45.5, 117, '#fff8', 1.3)
          for (const k of [-1, 1])
            box(-48, 85 * k, 13, 5, 1, vert(85 * k, 85 * k + 5, '#113751', '#b9e8ff', '#fff'))
          line(-40, -111, -40, 111, '#fffe', 2)
          line(-34, -109, -34, 109, '#194461', 2)
        },
        0,
        sign,
        1,
      )
    box(
      -36,
      -121,
      72,
      242,
      9,
      horiz(-36, 36, '#164973', '#e4fbff', '#b7e2f6', '#eefeff', '#5da0cd', '#215584'),
      '#d6f3ff',
      1.6,
    )
    box(
      -32,
      -119,
      64,
      238,
      7,
      vert(
        -119,
        119,
        '#134a84',
        '#ebfcff',
        '#ffffff79',
        '#4d9ae230',
        '#3789e68d',
        '#dcfcff',
        '#338bba',
      ),
    )
    box(-29, -116, 58, 232, 7, null, vert(-116, 116, '#ffffffca', '#18435c55', '#fff', '#376698'), 1.6)
    path('M-30 -17 Q-4 -47 30 -47 V-69 Q2 -67 -30 -41Z', '#fff4')
    for (const i of [-1, 0, 1]) {
      const x = i * 14
      box(x - 4, -28, 8, 57, 4, horiz(x - 4, x + 4, '#2d669a', '#77a6c4', '#fcffff'))
      line(x - 2.5, -24, x - 2.5, 23, '#1b5684', 1.5)
      line(x + 2.5, -24, x + 2.5, 23, '#fffe', 1.6)
    }
    line(-21, -92, -21, -42, '#ffffffd9', 3)
    line(-21, 46, -21, 85, '#ffffff9c', 3)
  }
  function ring(d) {
    const a = 434,
      b = PI * 132,
      L = 2 * (a + b)
    d = ((d % L) + L) % L
    if (d < a) return [d - 217, -132]
    if (d < a + b) {
      const t = (d - a) / 132
      return [217 + 132 * sin(t), -132 * cos(t)]
    }
    if (d < 2 * a + b) return [217 - (d - a - b), 132]
    const t = (d - 2 * a - b) / 132
    return [-217 - 132 * sin(t), 132 * cos(t)]
  }
  return control(e, {
    distance: 468,
    k: 12.6,
    damp: 0.85,
    follow: 11,
    reset(p) {
      flow.reset(p)
      wave.reset()
    },
    tick(h, p) {
      flow.step(h, p)
      wave.step(h, clamp(e.velocity * 0.36, -1, 1))
    },
    alive: () => true,
    grab(q, d, sound) {
      sound('touch', 0.5, 1, 6, (e.pos - 0.5) * 0.6)
    },
    hum(dt, p) {
      const m = Math.min(1, abs(e.velocity) * 0.34),
        slosh = Math.min(1, abs(wave.v) * 0.1)
      if (m > 0.02) e.effects.drone('tidal-lock', 'rush', 0.6 * m, 0.7 + 0.45 * m, (p - 0.5) * 0.7)
      if (slosh > 0.03) e.effects.drone('tidal-lock', 'slosh', 0.3 * slosh, 0.7 + 0.25 * slosh, clamp(wave.x, -1, 1) * 0.4)
    },
    land(p, k, sound) {
      sound(p ? 'on' : 'off', 0.55 + 0.45 * k, 1, [12, 45, 7, 60, 4], p ? 0.35 : -0.35)
      wave.kick((p ? 1 : -1) * 13 * k)
    },
    moving: () => !!flow.v || !!wave.v,
    draw(p, { stretch: s, impact, lag, y }) {
      shell('quartz', ['#ffffff', '#bce4f2', '#78a2b6', '#194c77'])
      const x = 468 * p - 234,
        v = clamp(wave.x, -1, 1)
      clip(() => {
        box(-361, -144, 722, 288, 144, vert(-144, 144, '#75a3c6', '#e5fcff', '#a0c7db', '#c6f4fb'))
        box(
          -350,
          -133,
          700,
          266,
          133,
          null,
          vert(-133, 133, '#0631aa', '#36c4fc', '#0368f5', '#62edff'),
          17,
        )
        // Two symmetric return paths run opposite the swept volume.
        const offset = 817 * (flow.x * 0.72 + lag * 0.28)
        const speed = clamp(abs(flow.v) * 0.27 + abs(v) * 0.36)
        for (const [seed, size, lane, side] of channel) {
          const d = 631.4 + ((seed - offset + 2546.07) % 848.69)
          const [a, b] = ring(d),
            [c, f] = ring(d + 1)
          const nx = (f - b) * lane,
            ny = (a - c) * lane
          fade(ramp(abs(b), 0, 65), () => {
            const u = a + nx,
              w = (b + ny) * side
            if (speed > 0.02) {
              const len = Math.min((31 * speed * size) / 3, 1480 - d)
              const end = ring(d + len)
              const U = end[0] + nx,
                V = (end[1] + ny) * side
              // A tapered wake uses the channel tangent, including the curved end caps.
              const dx = (f - b) * size * 0.54 * side,
                dy = (a - c) * size * 0.54
              poly([u - dx, w - dy, u + dx, w + dy, U, V], '#dbfbff92')
            }
            bead(u, w, size, '#083d9d')
          })
        }
        stamp('walls', -341, -123, 682, 246, chamber)
        clip(() => {
          rect(
            -334,
            -118,
            670,
            236,
            vert(-117, 117, '#7fa8c5', '#effaff', '#ffffff', '#edf4f7', '#c8e0ee', '#ffffff'),
          )
          const blue = vert(
            -116,
            116,
            '#00114d',
            '#003ddc',
            '#028bff',
            '#0053f5',
            '#041eb9',
            '#006bfa',
            '#54ffff',
          )
          rect(-336, -118, 336 + x, 236, blue)
          glow(x - 83, 73, 165, '#16fcff9c', 0.43)
          glow(-156, -62, 235, '#31fcff99', 0.31)
          glow(x + 77, 0, 130, '#6fb1d99c')
          // A travelling arc tightens at the leading face and loosens in its wake.
          for (const sign of [-1, 1])
            group(
              x,
              0,
              () => {
                const ink = sign < 0 ? '#60fdff' : '#238bdc'
                rect(47, -117, 50, 234, horiz(47, 97, '#051d5487', '#183d6300'))
                glow(72, 49 * sign * v, 61, ink + '92', 1.93)
                const power = clamp(0.68 * abs(v) + 0.4 * abs(s) + 0.8 * abs(impact))
                const amplitude = clamp(0.19 + power * 0.69)
                for (let j = 0; j < 3; j++) {
                  const phase = sign * (v * 1.4 + s * 1.8) + j * 1.23
                  const X = 62 + (15 + j * j * 19) * (1 + 0.4 * power - 0.22 * v * sign)
                  const bow = (10 + 28 * power) * sin(phase) + s * sign * 27
                  const arc =
                    'M' +
                    X +
                    ' -119 C' +
                    (X + bow) +
                    ' -61 ' +
                    (X + bow * 0.43 + power * 50) +
                    ' 69 ' +
                    (X - 7) +
                    ' 119'
                  fade(amplitude / (j + 1), () => {
                    path(
                      arc,
                      null,
                      vert(-116, 116, ink + '00', ink + '5c', '#fff4', ink + '99', ink + '00'),
                      13 + 4 * j,
                    )
                    path(arc, null, vert(-116, 116, ink + '00', '#fff0', '#fff9', ink + '00'), 2)
                  })
                }
              },
              0,
              sign,
              1,
            )
          for (const { side, t, y: base, radius, phase } of bubbles) {
            const swash = (v * 19 + s * 8) * sin(phase + 4 * t + side * flow.x * 4) + 2.4 * sin(e.clock * (0.7 + 0.1 * radius) + phase)
            const yy = base + swash * (1 - abs(base) / 134)
            const wall = 217 + sqrt(Math.max(0, 107 ** 2 - yy ** 2))
            const width = wall - 67 - side * x
            if (width <= 1) continue
            const drift = t + (v * 0.32 + s * 0.2) * t * (1 - t) * cos(phase + yy / 38)
            const xx = x + side * (67 + width * drift)
            const intensity = ramp(width * t, 0, 22) * ramp(width * (0.94 - t * 0.83), 0, 31)
            const size = radius * (0.52 + 0.48 * ramp(width, 0, 260)) * (1 + 0.16 * v * side)
            fade(intensity, () => {
              if (size > 3.5)
                glow(xx + 1, yy + size * 1.6, size * 1.6, side < 0 ? '#00fbffc4' : '#2676b057', 0.34)
              bead(xx, yy, size, side < 0 ? '#00117d' : '#2876a7')
            })
          }
          glow(x + 6, 0, 116, '#051a488e', 1.84)
          group(
            x,
            0,
            () => {
              stamp('rod', -69, -125, 138, 250, piston)
              const q = e.hoverX * 8 + v * 7
              box(
                -31,
                -117,
                62,
                234,
                6,
                horiz(-32 + q, 32 + q, '#015dab59', '#0c64f30d', '#fff7', '#2154a100', '#04368950'),
              )
              glow(q - 19, 74 + v * 37, 9, '#f1ffffca', 4)
              fade(e.press * 0.33, () => box(-30, -117, 60, 234, 5, '#36b6ff'))
              glow(-14 + 10 * e.hoverX, -66 + e.hoverY * 16, 26, '#ffffffc4', 1.7)
            },
            0.039 * v + 0.024 * y,
            1 - e.press * 0.05 + impact * 0.1,
            1.04,
          )
        }, 116)
        box(-333, -116, 666, 232, 116, null, vert(-116, 116, '#01143c98', '#fff3', '#ffffffde'), 2)
        path(
          'M-296 -70 Q-272 -108 -208 -108 H198 Q276 -111 302 -68 C196 -94 -203 -92 -296 -70',
          vert(-112, -70, '#fff8', '#fff0'),
        )
      })
      lid(0.91, '#072d6177')
    },
  })
}

