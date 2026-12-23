// Blue Shift
function object(slug, name, face, label, gesture, bounds, palette, size, options = {}) {
  const [day, night, glow, cast] = palette
  return {
    slug,
    model: slug,
    name,
    face,
    label,
    gesture,
    bounds,
    grip: bounds.slice(0, 4),
    day,
    night,
    glow,
    cast: '#' + cast,
    span: size,
    cell: 0.82,
    phone: 0.93,
    cursor: 'grab',
    physical: true,
    direct: true,
    assets: {},
    sound: false,
    fonts: ['24px ' + face],
    ...options,
  }
}

function control(e, m) {
  const { s, clamp, wake, state, motion, scalarSpring } = e
  let landed = 0,
    lastRub = 0
  function sound(key, level = 0.5, pitch = 1, pulse = 0, pan = 0) {
    e.effects.foley(e.s.model, key, level, pan, pitch, pulse)
  }
  function reset(p) {
    landed = p
    lastRub = p
    m.reset?.(p)
  }
  function quiet() {}
  function settle(p) {
    if (landed !== p) {
      landed = p
      m.land?.(p, sound)
    }
  }
  function commit(p) {
    if (motion.matches && +p !== landed) {
      sound(p ? 'on' : 'off', 0.7, 1, 12)
      landed = +p
    }
    state(p)
  }
  return {
    draw: m.draw,
    soundFrame(dt) {
      if (!motion.matches) m.hum?.(dt, e.pos)
    },
    reset,
    hide: quiet,
    blur: quiet,
    quiet,
    light: () => e.ease(m.level?.() ?? e.pos),
    pointOver(q) {
      m.watch?.(q)
    },
    pressButton() {
      commit(!e.goal)
    },
    begin(q, d) {
      e.velocity = 0
      lastRub = e.pos
      m.grab?.(q, d, sound)
    },
    drag(d, q, x, y, dt) {
      const p = clamp(m.drag(d, q, x, y))
      const follow = 1 - Math.exp(-dt * 61)
      e.velocity += (clamp((p - d.prev) / dt, -6, 6) - e.velocity) * follow
      e.pos = d.prev = p
      if (!motion.matches) m.move?.(d, p, sound)
    },
    release(d, cancel, fresh) {
      if (!fresh || cancel) e.velocity = 0
      if (cancel) {
        quiet()
        state(d.was)
        return
      }
      commit(m.release?.(d) ?? e.pos + clamp(e.velocity * 0.069, -0.26, 0.26) > 0.5)
    },
    step(h) {
      if (!e.down) scalarSpring(h, m.k || 13, e.goal, m.damp || 0.81)
      const p = e.pos
      if (m.rub && Math.abs(p - lastRub) > m.rub[0]) {
        lastRub = p
        sound(m.rub[1], m.rub[2], 0.87 + Math.abs(e.velocity) * 0.08)
      }
      m.tick?.(h * (e.down ? e.speed : 1), p, sound)
      if (p < 0.006 || p > 0.994) settle(Math.round(p))
    },
    scheduleNext() {
      if (
        (!e.down && e.pos !== e.goal) ||
        e.velocity ||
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

export const spec = object(
  'blue-shift',
  'Blue Shift',
  'Shift',
  'Glass slider',
  'slide the droplet right',
  [500, 300, 758, 321, 160],
  ['e3f1f7', '102040', '1965b4', '3adaff40'],
  1140,
  { cell: 0.95, phone: 1, reverse: 'slide the droplet left' },
)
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
    PI,
  } = e
  let lag = 0,
    w = 0,
    k = 0,
    v = 0,
    swirl = 0,
    swirlV = 0,
    age = 2,
    side = 1,
    dropped = false,
    amount = 0
  function vessel() {
    shadow(4, 12, 12, '#083a6e77')
    box(-368, -151, 736, 312, 156, '#0b498c37')
    unshadow()
    shadow(5, 20, 26, '#12345259')
    box(-375, -152, 750, 318, 159, '#83bace44')
    unshadow()
    box(
      -378,
      -156,
      756,
      320,
      160,
      vert(-156, 164, '#578da5', '#c2efff', '#79aabe', '#43738d', '#c2edfc'),
      '#51839388',
      2,
    )
    box(
      -377,
      -161,
      754,
      320,
      160,
      grad(-195, -160, -170, 159, '#fcffff', '#d1effc', '#fcffff', '#9accdc', '#b8e6f6', '#f7ffff'),
    )
    box(
      -370,
      -154,
      740,
      305,
      153,
      vert(-154, 151, '#eefaff', '#70adc5', '#f2fdff', '#5d8fba', '#a4d2e5'),
    )
    box(
      -364,
      -148,
      728,
      294,
      147,
      vert(-147, 147, '#6293ad', '#c0e4f1', '#edf9fc', '#cbeaf6', '#97d7ee', '#fcffff'),
    )
    box(-355, -139, 710, 277, 139, null, vert(-139, 138, '#45748faf', '#f9ffff5a', '#fff'), 3)
    box(
      -372,
      -153,
      744,
      305,
      153,
      null,
      grad(-210, -142, -185, 148, '#fff', '#fff3', '#168fc083', '#fff'),
      2,
    )
    box(-362, -145, 724, 289, 145, null, vert(-145, 144, '#3883a79f', '#d9feff', '#fff9'), 3)
    path('M-344 -62 Q-306 -136 -213 -136 H31', null, horiz(-313, 21, '#e8ffff', '#fff0'), 4)
    path(
      'M-312 76 Q-281 115 -220 116 H201 Q295 117 339 54 Q304 130 215 133 H-219 Q-287 129 -312 76',
      vert(70, 132, '#ffffff00', '#eefefd99'),
    )
    track(-355, -139, 710, 277, 138, 32, 5, 20, '#2552738c')
    scope(() => {
      box(-375, -154, 750, 308, 154)
      e.c.clip()
      grain(-375, -155, 750, 310, 0.09)
    })
  }
  function caustics(x, p) {
    const t = e.clock * 0.8,
      ink = p > 0.5 ? '#b4feff' : '#ecfeff'
    for (let i = 0; i < 4; i++) {
      const a = t + i * 2.13
      glow(x + 30 + 27 * i - 44 + 12 * sin(a), 112 + 6 * sin(a * 1.3 + i), 46 + 11 * sin(a * 0.9 + 1), ink + '7a', 0.15 + 0.05 * sin(a * 1.1))
    }
  }
  function water(tail, p) {
    const left = Math.max(tail, 0),
      right = Math.max(-tail, 0)
    const L = -125 - left,
      R = 125 + right
    const D =
      'M0 -125 C76 -125 ' +
      R +
      ' ' +
      (-69 + right * 0.47) +
      ' ' +
      R +
      ' 0 C' +
      R +
      ' ' +
      (69 - right * 0.47) +
      ' 76 125 0 125 C-76 125 ' +
      L +
      ' ' +
      (69 - left * 0.47) +
      ' ' +
      L +
      ' 0 C' +
      L +
      ' ' +
      (-69 + left * 0.47) +
      ' -76 -125 0 -125Z'
    path(
      D,
      rad(
        -33,
        -59,
        188,
        '#6ddaff',
        [0.24, '#1f9eff'],
        [0.57, '#0751eb'],
        [0.76, '#0b21a2'],
        [0.9, '#0064f4'],
        '#58faff',
      ),
      '#195ecd',
      2,
    )
    scope(() => {
      e.c.clip(path(D))
      fade(p, () =>
        rect(
          -236,
          -125,
          472,
          250,
          rad(-23, -23, 155, '#32eaffc4', '#16cffff0', '#0379ff55', '#001c9300'),
        ),
      )
      path(D, null, vert(-125, 124, '#ebffffc7', '#0aa5dd22', '#0202aaab', '#e9ffffca'), 6)
      path(D, null, vert(-125, 124, '#3498f7', '#1224ca99', '#9affffec'), 2)
      glow(7, 96, 123, '#00fffabf', 0.66)
      glow(-6, -99, 123, '#aaffffc4', 0.35)
      path(
        'M-101 -48 C-52 -162 88 -122 112 -17 Q39 -108 -101 -48',
        vert(-118, -36, '#e1ffffaf', '#cbffff00'),
      )
      path('M-101 32 Q-57 160 77 80 Q-58 180 -101 32', '#b1ffff8e')
      group(
        -swirl * 18,
        swirl * 3,
        () => {
          path(
            'M-90 56 Q-32 136 70 76 Q25 120 -22 110 Q-67 100 -90 56',
            vert(55, 109, '#70f6ff00', '#9ffaff8c'),
          )
          path('M-84 70 Q-61 99 -29 102', null, '#efffff9c', 2.4)
        },
        swirl * 0.17,
      )
      for (let [x, y, r] of [
        [-74, 30, 9],
        [63, -39, 5],
        [70, 31, 14],
        [-58, 11, 4],
        [31, -71, 3],
        [9, 82, 7],
      ]) {
        x -= swirl * (0.8 + r * 0.93)
        y += swirl * (x / 19) - k * 27 + (1.2 + 16 / r) * sin(e.clock * 0.9 + r * 2.1)
        dot(x, y, r, vert(y - r, y + r, '#001974ab', '#1476e8ad', '#88ffffc4'), '#efffff69', 1)
        oval(x + r * 0.21, y + r * 0.64, r * 0.44, r * 0.12, '#9fffffcc')
        dot(x - 0.36 * r, y - 0.43 * r, r * 0.26, '#fff9')
      }
      grain(-246, -130, 492, 260, 0.1)
    })
  }
  return control(e, {
    k: 11.7,
    damp: 0.78,
    reset(p) {
      lag = p
      k = w = v = swirl = swirlV = 0
      age = 2
      dropped = false
    },
    drag(d, q, x) {
      return d.start + x / 423
    },
    tick(h, p, sound) {
      w += ((p - lag) * 104 - 17 * w) * h
      lag += w * h
      v += (-408 * k - 12 * v) * h
      k += v * h
      swirlV += ((clamp((p - lag) * 1.9, -1, 1) - swirl) * 216 - 16 * swirlV) * h
      swirl += swirlV * h
      age += h
      if (Math.abs(p - lag) > 0.421 && !dropped) {
        dropped = true
        sound('drop', 0.5, 1.2, 6, (lag - 0.5) * 0.6)
      }
      if (dropped && Math.abs(p - lag) < 0.288) {
        sound('drop', 0.55, 0.85, 5, (p - 0.5) * 0.6)
        dropped = false
      }
    },
    alive: () => true,
    grab(q, d, sound) {
      sound('touch', 0.5, 1, 5, (e.pos - 0.5) * 0.6)
    },
    hum(dt, p) {
      const m = clamp(Math.abs(w) * 0.42)
      if (m > 0.03) e.effects.drone('blue-shift', 'flow', 0.5 * m, 0.75 + 0.4 * m, (p - 0.5) * 0.6)
    },
    moving: () =>
      age < 0.86 ||
      Math.abs(lag - e.pos) +
        Math.abs(w) +
        Math.abs(k) +
        Math.abs(v) +
        Math.abs(swirl) +
        Math.abs(swirlV) >
        0.002,
    land(p, sound) {
      amount = clamp(0.35 + Math.abs(w) * 0.21)
      v += 4.2 * amount
      side = p ? 1 : -1
      age = 0
      sound(p ? 'on' : 'off', 0.55 + 0.4 * amount, 1, amount > 0.6 ? 17 : 12, side * 0.3)
    },
    draw(p) {
      group(500, 296, () => {
        stamp('vessel', -459, -206, 918, 442, vessel)
        fade(p, () => {
          box(
            -365,
            -149,
            730,
            296,
            148,
            vert(-149, 147, '#021968c7', '#005cc1bf', '#00b1ffb8', '#4efbff85'),
          )
          glow(65, 142, 362, '#36edffb2', 0.18)
        })
        const x = -211 + p * 422,
          delta = (p - lag) * 422,
          u = clamp(Math.abs(delta) / 214)
        const idle = 0.007 * sin(e.clock * 1.9)
        const sx = 1 + 0.13 * u - 0.33 * k + 0.034 * e.press + idle
        const sy = 1 - 0.115 * u + 0.249 * k - 0.036 * e.press - idle
        const offset = clamp(x + swirl * 2, -212, 212)
        const tail = Math.sign(delta) * u * (88 - 62 * ramp(u, 0.64, 0.99))
        scope(() => {
          box(-354, -137, 708, 274, 137)
          e.c.clip()
          glow(offset, 113, 177, '#00379adc', 0.32)
          glow(offset + 27, 121, 119, '#4ffbffaf', 0.16)
          // Light focused through the water wanders over the tray.
          caustics(offset, p)
          const wake = clamp(Math.abs(swirl) * 1.9)
          fade(wake, () => {
            glow(lag * 422 - 211, 16, 196, '#1aa7fff0', 0.32)
            glow(lag * 422 - 210, -12, 211, '#00efff64', 0.19)
          })
          if (age < 0.86)
            group(
              0,
              0,
              () => {
                for (let i = 0; i < 2; i++) {
                  const t = clamp((age - 0.1 * i) / 0.73)
                  fade(amount * sin(PI * t) * (1 - t), () => {
                    const c = 334 - 495 * t
                    group(c, 0, () => {
                      // The pressure front from the landing, wide and soft.
                      for (const [w, ink] of [
                        [46, '#d8fbff1c'],
                        [28, '#e4fdff24'],
                        [13, '#f2ffff2e'],
                      ])
                        path('M-83 -129 Q43 -16 -83 129', null, vert(-129, 129, ink.slice(0, 7) + '00', ink, ink.slice(0, 7) + '00'), w)
                    })
                  })
                }
              },
              0,
              side,
              1,
            )
          const gap = clamp(delta * 1.25, -365, 365),
            bead = clamp(offset - gap, -288, 288)
          const r = 26 * ramp(Math.abs(gap), 155, 229)
          if (r > 0.1) {
            const cy = 4 + swirl * 12
            const dist = Math.abs(offset - bead)
            const neck = 1 - ramp(dist, 180, 219)
            if (neck > 0.01)
              group(
                offset,
                cy,
                () => {
                  const b = -dist,
                    center = b + 31,
                    n = neck * 13
                  path(
                    'M-101 -56 Q' +
                      (center + 8) +
                      ' ' +
                      -n +
                      ' ' +
                      center +
                      ' ' +
                      -n +
                      ' Q' +
                      (b + 20) +
                      ' ' +
                      -n +
                      ' ' +
                      b +
                      ' -18 V18 Q' +
                      (b + 20) +
                      ' ' +
                      n +
                      ' ' +
                      center +
                      ' ' +
                      n +
                      ' Q' +
                      (center + 8) +
                      ' ' +
                      n +
                      ' -101 56Z',
                    vert(-26, 26, '#9aeaff', '#1586f3', '#0722b1', '#62eaff'),
                  )
                },
                0,
                Math.sign(delta),
                1,
              )
            dot(
              bead,
              cy,
              r,
              rad(bead - 0.28 * r, cy - 0.39 * r, r * 1.46, '#97efff', '#1596ef', '#062cab', '#87ffff'),
            )
            dot(bead - r * 0.32, cy - r * 0.54, r * 0.19, '#fff')
          }
          group(
            offset,
            2 + 4 * e.press,
            () => {
              water(tail, p)
              group(
                -57 + e.hoverX * 8 - swirl * 5,
                -77 + e.hoverY * 7 + k * 17,
                () => {
                  glow(0, 0, 56, '#efffff9e', 0.53)
                  oval(0, 0, 43, 12, vert(-12, 12, '#fff', '#e6ffff40'))
                  oval(-9, -5, 14, 4, '#fff')
                },
                -0.51 + swirl * 0.08,
              )
              path('M95 -56 Q128 -3 94 37 Q112 -11 95 -56', '#d8ffffbf')
            },
            0,
            sx,
            sy,
          )
        })
        fade(0.86, () => {
          glow(x * 0.89, 149, 93, '#62edffd9', 0.156)
          glow(x * 0.92, -127, 134, '#d2fcff91', 0.08)
        })
        path(
          'M-351 -55 Q-314 -146 -216 -145 L188 -145',
          null,
          horiz(-345, 191, '#fff8', '#fff', '#fff0'),
          6,
        )
        path('M349 60 Q317 137 214 144 L-219 144', null, horiz(-210, 338, '#fff0', '#fffe', '#fff6'), 5)
        line(-169, -129, 196, -129, '#ffffff84', 3)
        glow(-154 + e.hoverX * 64, -145, 92, '#ffffffed', 0.069)
        glow(192 + e.hoverX * 23, 147, 76, '#ffffffb5', 0.088)
      })
    },
  })
}

