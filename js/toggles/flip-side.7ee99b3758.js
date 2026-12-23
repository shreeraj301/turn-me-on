// Flip Side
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
  'flip-side',
  'Flip Side',
  'Flip',
  'Rocker switch',
  'slide up to switch on',
  [500, 300, 360, 449, 54],
  ['ede9e3', '271921', '682622', 'ff5e253d'],
  1140,
  { cell: 0.62, phone: 0.85, reverse: 'slide down to switch off' },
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
  } = e
  let live = false,
    angle = 0,
    angular = 0,
    lamp = 0,
    struck = 9
  function base() {
    shadow(4, 14, 12, '#2c1c1289')
    box(-180, -218, 360, 447, 59, '#6e5040')
    unshadow()
    shadow(10, 19, 28, '#3117117a')
    box(-182, -216, 366, 450, 62, '#826d5e')
    unshadow()
    box(
      -184,
      -222,
      368,
      454,
      64,
      horiz(-184, 184, '#977d64', '#ecdfcd', '#b99e81', '#866f5d', '#baa58b'),
    )
    box(
      -185,
      -226,
      370,
      450,
      64,
      grad(-142, -212, 135, 213, '#fffefa', '#efe3cd', '#c9bda7', '#9b846f'),
    )
    box(-181, -223, 362, 440, 61, vert(-224, 218, '#fff', '#fcf9ee', '#ded1bf', '#b7a28b'))
    box(-169, -212, 338, 416, 51, grad(-153, -180, 174, 202, '#fff9e9', '#f2ebde', '#e9ddcd'))
    box(-165, -208, 330, 408, 45, null, vert(-208, 201, '#b79e8145', '#ffffffa9'), 1.7)
    box(-162, -205, 324, 402, 42, null, vert(-208, 201, '#fff', '#aa8a6733'), 1.1)
    box(-143, -186, 286, 366, 38, vert(-185, 180, '#967661', '#fff6e1'))
    box(
      -138,
      -181,
      276,
      356,
      34,
      grad(-137, -182, 140, 175, '#75736f', '#3d3833', '#151412', '#413c36'),
    )
    box(-134, -177, 268, 347, 31, '#23201e')
    box(-124, -168, 248, 329, 23, vert(-168, 161, '#080404', '#120b09', '#655b53'))
    box(-120, -164, 240, 319, 20, '#0e0503')
    box(
      -134,
      -177,
      268,
      346,
      30,
      null,
      grad(-120, -151, 98, 153, '#c4b9ab', '#382d26', '#141211', '#706a60'),
      2.8,
    )
    for (const x of [-118, 118]) {
      box(x - 3, -16, 6, 28, 3, vert(-16, 12, '#130900', '#ae917c', '#332522', '#080505'))
    }
    scope(() => {
      box(-182, -220, 364, 445, 60)
      e.c.clip()
      grain(-185, -224, 370, 452, 0.18)
    })
  }
  function key(t, p) {
    const y = -4 - 13 * t,
      h = 148 - 9 * t * t,
      w = 110
    const a = y - h,
      b = y + h,
      top = w - 6 * t,
      bot = w + 6 * t
    const surface =
      'M' +
      (-top + 16) +
      ' ' +
      a +
      ' H' +
      (top - 16) +
      ' Q' +
      top +
      ' ' +
      a +
      ' ' +
      top +
      ' ' +
      (a + 16) +
      ' L' +
      bot +
      ' ' +
      (b - 16) +
      ' Q' +
      bot +
      ' ' +
      b +
      ' ' +
      (bot - 16) +
      ' ' +
      b +
      ' H' +
      (-bot + 16) +
      ' Q' +
      -bot +
      ' ' +
      b +
      ' ' +
      -bot +
      ' ' +
      (b - 16) +
      ' L' +
      -top +
      ' ' +
      (a + 16) +
      ' Q' +
      -top +
      ' ' +
      a +
      ' ' +
      (-top + 16) +
      ' ' +
      a +
      'Z'
    box(
      -112,
      -160,
      224,
      312,
      19,
      horiz(-112, 112, '#2d0300', '#720900', '#460300', '#280200', '#6a0800', '#270100'),
    )
    fade(1 - p, () =>
      box(-112, -160, 224, 312, 19, vert(-160, -106, '#1b0504', '#a1210b', '#28000000')),
    )
    fade(p, () => box(-112, -160, 224, 312, 19, vert(103, 152, '#26000000', '#ad1608', '#2b0000')))
    shadow(0, 3, 6, '#0c0000c0')
    path(surface, '#a20b06')
    unshadow()
    scope(() => {
      e.c.clip(path(surface))
      rect(
        -120,
        a,
        240,
        2 * h,
        vert(a, b, '#ff2e16', [0.08, '#ff4225'], [0.43, '#de1003'], [0.88, '#bd0603'], '#790401'),
      )
      fade(1 - p, () => rect(-120, a, 240, 2 * h, vert(a, b, '#ffcb9b55', '#b2140000', '#3800008a')))
      fade(p, () => rect(-120, a, 240, 2 * h, vert(a, b, '#540000cf', '#b0130000', '#ff403e91')))
      fade(lamp, () => {
        glow(0, -29, 213, '#ff243edc')
        glow(0, -68, 94, '#ff942aba')
        glow(0, 85, 95, '#ff583780')
        // fine diffuser under the injection-moulded cap
        stamp('diffuser', -122, -163, 244, 326, () => {
          for (let i = -160; i < 163; i += 4) line(-120, i, 120, i, '#fff1bd17', 1.2)
        })
      })
      path(surface, null, vert(a, b, '#ffddd7', '#fa8b73', '#810900', '#fa5947', '#ffb28b'), 7)
      path(surface, null, grad(-120, a, 120, b, '#fff9', '#ffcf8e22', '#69110266', '#ff856088'), 3.3)
      const glint = y - 62 + 64 * t + e.hoverY * 8
      group(
        0,
        glint,
        () => {
          rect(
            -132,
            -66,
            264,
            129,
            vert(
              -66,
              63,
              '#fff0',
              [0.43, '#fff9ec33'],
              [0.55, '#ffe8d274'],
              [0.57, '#ffebdc29'],
              '#fff0',
            ),
          )
        },
        -0.035,
      )
      for (const sign of [1, -1]) {
        const edge = sign === 1 ? '#7b000490' : '#fff1bb91'
        line(sign * (top - 7), a + 16, sign * (bot - 7), b - 17, vert(a, b, '#fff7', edge, '#fff1'), 2)
        line(
          sign * (top - 12),
          a + 18,
          sign * (bot - 12),
          b - 19,
          vert(a, b, '#ffc49a4a', '#ffae8d19', '#5e020551'),
          7,
        )
      }
      group(
        0,
        y,
        () => {
          for (let i of [-1.6, 1.7, 0]) {
            const paint = i === 0 ? '#fffae6' : i < 0 ? '#730400ad' : '#ffdf9f98'
            line(0, -96 + i, 0, -47 + i, paint, 10)
            oval(0, 71 + i, 24 + t, 23 - t, null, paint, 9)
          }
        },
        0,
        1,
        h / 149,
      )
      line(-top + 18, a + 6, top - 18, a + 6, horiz(-95, 85, '#fff7', '#fff9', '#fff2'), 2.4)
      line(-bot + 18, b - 6, bot - 18, b - 6, '#ffcb99a0', 1.8)
      grain(-120, a, 240, h * 2, 0.185, 0.62)
    })
  }
  return control(e, {
    k: 21,
    damp: 0.79,
    reset(p) {
      live = p > 0.5
      lamp = angle = p
      angular = 0
    },
    drag(d, q, x, y) {
      return d.start - y / 147
    },
    tick(h, p, sound) {
      const next = p > (live ? 0.445 : 0.555)
      if (live !== next) {
        live = next
        struck = 0
        sound(next ? 'on' : 'off', 1, 1, next ? 20 : 15)
        angular += next ? 3.85 : -3.85
      }
      const target = 0.43 * p + 0.57 * ramp(p, 0.37, 0.63)
      angular += ((target - angle) * 2360 - 63 * angular) * h
      angle += angular * h
      struck += h
      // A neon indicator catches on the second try.
      const glowTo = next ? (struck < 0.05 ? 0.75 : struck < 0.11 ? 0.18 : 1) : 0
      lamp += (glowTo - lamp) * -Math.expm1(-h * (next ? 46 : 15))
    },
    alive: () => live,
    pace: 50,
    grab(q, d, sound) {
      sound('touch', 0.45, 1, 5)
    },
    moving: () =>
      struck < 0.3 ||
      Math.abs(angular) +
        Math.abs(lamp - Number(live)) +
        Math.abs(angle - (0.43 * e.pos + 0.57 * ramp(e.pos, 0.37, 0.63))) >
      0.001,
    land(p, sound) {
      sound('settle', 0.3, p ? 1.06 : 0.9)
    },
    draw(p) {
      group(500, 295, () => {
        stamp('base', -251, -272, 502, 572, base)
        const neon = lamp * (0.96 + 0.04 * Math.sin(e.clock * 13) * Math.sin(e.clock * 4.3))
        fade(neon, () => {
          glow(0, -7, 330, '#ff3b0052')
          glow(0, 136, 157, '#ff440041', 0.62)
        })
        const t = angle * 2 - 1 + e.press * (0.5 - p) * 0.08
        group(0, 0, () => key(t, clamp(angle)), 0, 1 - e.press * 0.009, 1 - e.press * 0.014)
      })
    },
  })
}

