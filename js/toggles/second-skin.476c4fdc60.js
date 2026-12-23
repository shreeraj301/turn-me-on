// Second Skin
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


export const spec = specimen('second-skin', 'Skin', 'silicone dome', [
  'f2ded2',
  '4b1e1a',
  'ba4823',
  'e5a57d2c',
])
const domeMaps = []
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

  const expWeight = (r) => Math.exp(-((r - 115) ** 2) / 4700)
  let tipX = 0,
    tipY = 0
  function skin() {
    for (const [dx, dy, b, a] of [
      [8, 27, 28, '#7c321d39'],
      [3, 10, 9, '#65250b53'],
      [1, 4, 4, '#8f421c55'],
    ]) {
      shadow(dx, dy, b, a)
      box(-374, -151, 748, 314, 157, '#cb956c')
      unshadow()
    }
    box(
      -379,
      -162,
      758,
      326,
      163,
      vert(-162, 164, '#fffff9', '#fff6eb', '#f8e1cc', '#ce9e80', '#bb7b55'),
    )
    box(
      -378,
      -162,
      756,
      319,
      160,
      vert(-162, 155, '#fffdf6', '#fff3e5', '#f5ddc7', '#fcf0de', '#eacbb9'),
    )
    box(-368, -150, 736, 298, 149, null, vert(-150, 148, '#dbb39e', '#f3d6be', '#fff8e9'), 2)
    box(-363, -145, 726, 288, 144, null, vert(-145, 143, '#fffcf4', '#fff4dc', '#d6ab94'), 2)
  }
  // Bake a small height field with broad key, soft backlight and a contact trough.
  function dome(on) {
    if (domeMaps[+on]) {
      e.c.drawImage(domeMaps[+on], -210, -210, 420, 420)
      return
    }
    const pixels = 560,
      cv = e.buffer(pixels, pixels),
      ctx = cv.getContext('2d'),
      img = ctx.createImageData(pixels, pixels)
    const exp = Math.exp,
      rand = rnd(792)
    for (let i = 0; i < pixels * pixels; i++) {
      const x = ((i % pixels) - 280) / 194.67,
        y = (Math.floor(i / pixels) - 280) / 194.67,
        r = Math.hypot(x, y)
      if (r > 1.02) continue
      // Slope of the moulding: a full dome, a tight crease, then a thin raised lip that blends into the sheet.
      const d =
        1.62 * (r / 0.82) ** 2.3 * (1 - ramp(r, 0.8, 0.868)) -
        0.62 * exp(-(((r - 0.885) / 0.02) ** 2)) +
        0.5 * exp(-(((r - 0.932) / 0.024) ** 2))
      const norm = 1 / sqrt(1 + d * d),
        l = (-0.37 * x - 0.51 * y) / (r + 0.0001),
        key = (l * d * 1.18 + 0.74) * norm
      const gloss =
        0.75 * Math.pow(clamp((l * d * 0.66 + 0.907) * norm), 24) +
        1.5 * exp(-((x + 0.33) ** 2 / 0.026 + (y + 0.42) ** 2 / 0.012 + ((x + 0.33) * (y + 0.42)) / 0.02))
      const sheen = exp(-(((r - 0.9) / 0.014) ** 2)) * clamp(0.35 + l)
      const edge = exp(-(((r - 0.79) / 0.05) ** 2)) * clamp(-l + 0.2)
      const contact = exp(-(((r - 0.868) / 0.018) ** 2)) * 1.5
      const albedo = on ? [255, 74, 7] : [250, 206, 168]
      const col = on ? [255, 152, 31] : [255, 236, 211]
      const grain = (rand() - 0.5) * 6
      for (let j = 0; j < 3; j++) {
        // Past the crease the material thins back into the sheet it was moulded from.
        const base = mix(mix(albedo[j], col[j], clamp(0.81 - r)), (on ? [255, 158, 98] : [246, 224, 204])[j], ramp(r, 0.86, 0.94))
        img.data[i * 4 + j] =
          base * (0.655 + 0.49 * key) +
          gloss * (on ? 56 : 32) +
          grain -
          contact * [21, 29, 29][j] * (1 - l) +
          [11, 0, 0][j] +
          sheen * 32 +
          edge * (on ? [38, 16, 4][j] : [18, 4, -8][j])
      }
      img.data[i * 4 + 3] = 255 * (1 - ramp(r, 0.93, 0.99))
    }
    ctx.putImageData(img, 0, 0)
    domeMaps[+on] = cv
    e.c.drawImage(cv, -210, -210, 420, 420)
  }
  return control(e, {
    distance: 420,
    k: 12.6,
    damp: 0.755,
    follow: 14,
    elastic: 19,
    grab(q, d, sound) {
      sound('touch', 0.6, 1, 7, (e.pos - 0.5) * 0.6)
      tipX = clamp(q.x - 500 - (e.pos - 0.5) * 420, -64, 64)
      tipY = clamp(q.y - 297, -66, 66)
    },
    land(p, k, sound) {
      sound(p ? 'on' : 'off', 0.5 + 0.5 * k, 1, p ? [10, 24, 16] : 12, p ? 0.3 : -0.3)
    },
    hum(dt, p) {
      const m = Math.min(1, abs(e.velocity) * 0.34)
      if (m > 0.02) e.effects.drone('second-skin', 'drag', 0.12 + 0.4 * m, 0.72 + 0.4 * m, (p - 0.5) * 0.6)
    },
    draw(p, { stretch: s, impact, y }) {
      stamp('silicone', -465, -220, 930, 468, skin)
      const x = (p - 0.5) * 420,
        cy = y * 14,
        g = abs(s)
      clip(() => {
        rect(-363, -146, 726, 292, vert(-146, 146, '#f7e1ce', '#ffeedd', '#f4dcc6', '#edd1b8'))
        fade(p, () =>
          rect(-363, -146, 726, 292, vert(-146, 146, '#ee7746', '#ffae72', '#ff8444', '#fda15e')),
        )
        // A field of tiny moulded dimples bends around the moving core.
        for (let row = -3; row <= 3; row++)
          for (let i = -17; i <= 17; i++) {
            const dx = i * 16 - x,
              dy = row * 14 - cy
            const distance = Math.hypot(dx, dy)
            const strength =
              0.57 * ramp(distance, 106, 199) * (1 - ramp(abs(row), 1, 4)) * (1 - ramp(abs(i), 13, 18))
            if (strength < 0.018) continue
            const size = 1.85 * strength + 0.45,
              u = i * 16 + dx * expWeight(distance) * 0.054,
              v = 14 * row + dy * expWeight(distance) * 0.16
            dot(u, v + 0.9, size, 'rgba(255,255,242,' + strength + ')')
            dot(u, v, size, 'rgba(148,53,15,' + strength * 0.56 + ')')
          }
        glow(x + 23, cy + 32, 149, '#89340993', 0.82)
        glow(x - 27, cy - 32, 148, '#ffffffba', 0.86)
        group(
          x,
          cy,
          () => {
            stamp('off', -211, -211, 422, 422, () => dome(false))
            fade(clamp(p + 0.28 * g + e.press * 0.24), () =>
              stamp('on', -211, -211, 422, 422, () => dome(true)),
            )
            // The sheet drags behind the core as one broad, shallow fold.
            fade(g * 0.8, () => {
              const back = s > 0 ? -1 : 1
              group(back * 128, 0, () => {
                glow(back * 16, 0, 74, '#fff3e066', 1.25)
                glow(back * 52, 4, 66, '#8a2f0a3d', 1.35)
              })
            })
            fade(e.press, () =>
              group(tipX * 0.74 - s * 21, tipY * 0.74 + y * 16, () => {
                glow(9, 21, 61, '#fff4bead', 0.75)
                glow(-5, -9, 59, '#922c0082', 0.95)
                dot(0, 0, 61, rad(-5, -6, 54, '#a5380046', '#9c320029', '#cc620000'))
                path('M-51 -3 Q-37 -52 5 -44 Q-32 -40 -51 -3', '#9b430025')
                path('M44 12 Q22 45 -12 39 Q23 49 44 12', '#fff5c03b')
              }),
            )
          },
          s * 0.13,
          1 + 0.103 * g - impact * 0.14 + e.press * 0.038,
          1 - 0.095 * g + impact * 0.18 - e.press * 0.076,
        )
        grain(-368, -147, 736, 294, 0.15, 0.83)
      })
    },
  })
}

