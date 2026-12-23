// Total Eclipse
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


export const spec = specimen('total-eclipse', 'Eclipse', 'shutter', ['191923', '170e17', '693319', 'f0a04f21'], {
  darkRoom: true,
})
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

  const iris = spring(10, 0.89)
  // Fraction of the solar disk visible behind an equal-radius occulting disk.
  function exposed(p) {
    const d = clamp((p * 428) / 218)
    return (2 * (Math.asin(d) + d * sqrt(1 - d * d))) / PI
  }
  const seed = rnd(795)
  const stars = Array.from({ length: 38 }, () => [
    seed() * 742 - 371,
    seed() * 290 - 145,
    0.3 + seed() ** 2,
  ])
  // Fine streamers, drawn once and turned slowly against each other so the corona never holds still.
  function streamers(seedling) {
    const rand = rnd(seedling)
    const lobes = Array.from({ length: 7 }, () => [rand() * TAU, 0.16 + rand() * 0.3, 26 + rand() * 40])
    e.c.globalCompositeOperation = 'lighter'
    for (let i = 0; i < 1500; i++) {
      const a = rand() * TAU
      let reach = 13 + 9 * rand()
      for (const [m, w, k] of lobes) {
        const q = Math.atan2(sin(a - m), cos(a - m)) / w
        reach += k * Math.exp(-q * q) * (0.35 + 0.65 * rand())
      }
      const x = cos(a),
        y = sin(a),
        R = 106 + reach,
        bend = 0.05 * (rand() - 0.5)
      path(
        'M' + x * 104 + ' ' + y * 104 + ' Q' + (x + bend * y) * (106 + reach * 0.5) + ' ' + (y - bend * x) * (106 + reach * 0.5) + ' ' + x * R + ' ' + y * R,
        null,
        rad(0, 0, R, 'rgba(255,214,140,0)', [104 / R, 'rgba(255,222,156,' + (0.1 + 0.16 * rand()) + ')'], 'rgba(255,140,50,0)'),
        0.5 + rand() * 1.5,
      )
    }
  }
  function corona() {
    const rand = rnd(178)
    glow(0, 0, 204, '#ff802558')
    for (let j = 0; j < 32; j++) {
      const a = rand() * TAU
      const k = rand() ** 2
      group(0, 0, () => glow(104, 0, 42 + 46 * k, '#f68b3529', 0.09 + 0.2 * k), a)
    }
    dot(
      0,
      0,
      152,
      rad(
        0,
        0,
        152,
        '#ff9d00',
        [0.706, '#ffe594'],
        [0.76, '#ffbb3d8f'],
        [0.86, '#ff670528'],
        '#ff750000',
      ),
    )
    dot(0, 0, 108, rad(-11, -10, 120, '#ffffff', '#fffff4', '#fffaad', '#ffc347'), '#ffffc3', 3)
    scope(() => {
      dot(0, 0, 106)
      e.c.clip()
      grain(-110, -110, 220, 220, 0.22)
    })
    dot(0, 0, 109, null, vert(-109, 109, '#fff', '#ffebb3', '#fffac7', '#ffb863'), 1.75)
  }
  function lunar() {
    dot(0, 0, 110, vert(-109, 110, '#838796', '#242530', '#070709', '#33313e', '#868288'))
    dot(0, 0, 107, rad(-47, -84, 202, '#343746', '#171922', '#0b0c14', '#030409', '#15151c'))
    dot(0, 0, 103, null, vert(-103, 103, '#ffffff16', '#ffffff03', '#ffffff0d'), 1.4)
    scope(() => {
      dot(0, 0, 106)
      e.c.clip()
      const rand = rnd(17)
      for (let i = 0; i < 620; i++) {
        const a = rand() * TAU,
          r = 105 * sqrt(rand())
        const v = 1 + rand() ** 5 * 18
        glow(cos(a) * r, sin(a) * r, v, rand() > 0.56 ? '#06050e21' : '#b7b2a409')
      }
      grain(-110, -110, 220, 220, 0.19)
    })
    path('M-106 -14 Q-91 -99 -9 -107 Q-91 -93 -106 -14', '#ffffff48')
  }
  return control(e, {
    distance: 428,
    k: 10.7,
    damp: 0.93,
    alive: () => true,
    grab(q, d, sound) {
      sound('touch', 0.45, 1, 5, (e.pos - 0.5) * 0.6)
    },
    land(p, k, sound) {
      sound(p ? 'on' : 'off', 0.55 + 0.4 * k, 1, p ? 15 : [6, 40, 12], p ? 0.3 : -0.3)
    },
    hum(dt, p) {
      const m = Math.min(1, abs(e.velocity) * 0.3)
      const light = clamp(iris.x)
      if (m > 0.02) e.effects.drone('total-eclipse', 'slide', 0.36 * m, 0.6 + 0.3 * m, (p - 0.5) * 0.6)
      e.effects.drone('total-eclipse', 'corona', 0.05 + 0.2 * light, 0.72 + 0.28 * light, -0.3)
    },
    reset(p) {
      iris.reset(exposed(p))
    },
    tick(h, p) {
      iris.step(h, exposed(p))
    },
    moving: () => !!iris.v,
    level: (p) => 0.19 * p + 0.13 * exposed(p) + 0.68 * iris.x,
    draw(p, { impact, y }) {
      shell('graphite', ['#9b9190', '#44414a', '#1b1921', '#05050b'], 1.65)
      const x = 428 * p - 214,
        open = exposed(p),
        shine = clamp(iris.x * 0.69 + 0.31 * open)
      const cy = y * 6
      clip(() => {
        stamp('sky', -363, -146, 726, 292, () => {
          rect(-364, -146, 728, 292, vert(-144, 144, '#05050a', '#100f18', '#191a28', '#070810'))
          const rand = rnd(75)
          for (let i = 0; i < 137; i++) {
            const X = rand() * 724 - 362,
              Y = rand() * 288 - 144,
              r = rand() ** 4
            dot(X, Y, 0.28 + r * 0.88, 'rgba(255,239,211,' + (0.24 + rand() * 0.6) + ')')
            if (r > 0.83) glow(X, Y, 6, '#ffc07864')
          }
        })
        fade(0.79 - 0.59 * shine, () => {
          for (const [X, Y, k] of stars) {
            const a = X - k * (p * 19 - e.hoverX * 3),
              b = Y + k * (e.hoverY * 4 + cy)
            const twinkle = 0.72 + 0.28 * sin(e.clock * (1.1 + k) + X)
            dot(a, b, k * twinkle, '#fff5da')
            if (k > 1) glow(a, b, 5, '#afa9ff68')
          }
        })
        fade(shine, () => {
          glow(-207, -6, 640, '#ed6008ce', 0.69)
          glow(-85, 127, 391, '#ffa23f7a', 0.29)
        })
        fade(shine * 0.6, () => glow(154, 117, 482, '#dd48075e', 0.2))
        const beat = e.clock
        group(-214, 0, () => {
          stamp('sun', -221, -180, 442, 360, corona)
          for (const [i, seedling, turn] of [
            [0, 91, 0.021],
            [1, 412, -0.014],
          ])
            fade(0.72 + 0.28 * sin(beat * 0.7 + i * 2.4), () =>
              group(0, 0, () => stamp('streamers' + i, -180, -180, 360, 360, () => streamers(seedling)), beat * turn),
            )
          dot(0, 0, 108, rad(-11, -10, 120, '#ffffff', '#fffff4', '#fffaad', '#ffc347'))
        })
        fade(shine * 0.72, () => {
          glow(-207, 0, 257, '#fff280bb')
          glow(-195, 0, 543, '#ffd1685c', 0.06)
        })
        fade(open * 0.71, () => {
          glow(-98, 0, 107, '#ffb24288')
          glow(-102, 1, 331, '#fffde46e', 0.031)
          glow(98 + p * 30, 1, 39, '#ffbc4527')
        })
        group(
          x,
          cy,
          () => {
            stamp('moon', -114, -114, 228, 228, lunar)
            dot(0, 0, 109, null, grad(-105, -20, 83, 43, '#ffdb93', '#d38f423d', '#00000000'), 2.4)
            fade(1 - open, () => {
              dot(0, 0, 108, null, vert(-107, 107, '#ffce62', '#fff9c4', '#faac46'), 3.3)
              dot(0, 0, 109, rad(0, 0, 109, '#ff780000', [0.89, '#ff710000'], '#ff95004a'))
            })
            fade(open, () => {
              dot(0, 0, 107, horiz(-107, 71, '#ff963a63', '#89310017', '#e4944200'))
              dot(0, 0, 108, null, grad(-107, -19, 12, 34, '#ffffe6', '#ffb8567a', '#ff811600'), 2.1)
              dot(0, 0, 105, rad(-119, -24, 132, '#ffa53645', '#faa45009', '#ffbf6600'))
            })
          },
          0,
          1 - 0.023 * e.press + impact * 0.022,
        )
        const flash = (1 - ramp(p, 0.001, 0.079)) * (0.75 + 0.25 * e.press)
        fade(flash, () => {
          const phase = 0.61 - 0.115 * e.hoverY
          const xx = -214 - 108 * cos(phase),
            yy = -108 * sin(phase)
          glow(xx, yy, 42, '#ff9f25ee')
          glow(xx, yy, 85, '#ffce728a', 0.06)
          glow(xx, yy, 15, '#ffffebff')
          oval(xx, yy, 5, 3, '#fff')
        })
        const dx = p * 428,
          d = Math.hypot(dx, cy),
          h = sqrt(Math.max(0, 109 ** 2 - d * d * 0.25))
        fade(ramp(d, 4, 35) * (1 - ramp(d, 182, 218)), () => {
          const xx = -214 + 0.5 * dx + (h * cy) / d,
            yy = 0.5 * cy - (h * dx) / d
          glow(xx, yy, 50, '#ffab38a8')
          glow(xx, yy, 13, '#fffcc7fa')
          glow(xx, yy, 98, '#fff5c8c9', 0.025)
          glow(xx, yy, 26, '#fff4c1b2', 0.16)
          glow(-214 + 0.5 * dx - (h * cy) / d, 0.5 * cy + (h * dx) / d, 27, '#ffcb6284')
        })
        glow(-191, 139, 233, '#ffb84c90', 0.058)
      })
      lid(0.28, '#08030eb0')
    },
  })
}

