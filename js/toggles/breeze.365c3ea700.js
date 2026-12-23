// Breeze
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
  'breeze',
  'Breeze',
  'Breeze',
  'Desk fan',
  'slide down to start the fan',
  [500, 300, 425, 523, 147],
  ['e5f0e7', '122733', '347775', '5bd8d340'],
  1210,
  { cell: 0.87, phone: 0.98, reverse: 'slide up to stop' },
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
    TAU,
    sin,
    cos,
    ground,
    abs,
  } = e
  let angle = 0,
    speed = 0,
    on = false,
    blow = 0,
    rock = 0,
    v = 0,
    lever = 0,
    v2 = 0
  const enamel = (w) =>
    horiz(-w, w, '#225454', '#5fa99e', '#a3d9c8', '#6ebbaa', '#439587', '#25655e', '#74b6a3')
  const wire = () => grad(-135, -153, 140, 183, '#777467', '#fffdec', '#c1c2b2', '#fafbee', '#717664')
  function stand() {
    ground(0, 251, 244)
    glow(14, 254, 192, '#07151075', 0.086)
    glow(21, 240, 157, '#0423274a', 0.21)
    oval(0, 236, 137, 22, '#0d2b28')
    const shell =
      'M-141 229 Q-142 248 -103 250 Q0 259 103 250 Q142 248 141 229 Q132 182 65 171 Q35 164 34 100 L-34 100 Q-35 164 -65 171 Q-132 182 -141 229Z'
    path(shell, enamel(141), '#345e54', 2)
    scope(() => {
      e.c.clip(path(shell))
      rect(
        -143,
        112,
        286,
        145,
        vert(
          112,
          256,
          '#112a2aee',
          [0.4, '#11272262'],
          [0.55, '#eeffeff0'],
          [0.6, '#eefffc6a'],
          [0.71, '#daffee11'],
          [0.89, '#143f3899'],
          [0.92, '#112622ef'],
          '#080f18',
        ),
      )
      glow(-84, 206, 56, '#f2ffff78', 0.56)
      glow(91, 207, 54, '#f7fff660', 0.38)
      glow(0, 141, 88, '#081b18cd', 0.52)
      grain(-143, 112, 286, 145, 0.21, 0.55)
    })
    path('M-137 232 Q0 251 137 232', null, '#d4ffeab0', 2.5)
    path('M-125 204 Q-106 183 -68 183 Q-113 194 -125 212Z', '#fff8')
    box(-28, 191, 56, 50, 17, vert(190, 242, '#34574b', '#d5fff0'))
    box(-24, 194, 48, 43, 14, '#10241e')
  }
  function rotor() {
    for (let i = 0; i < 4; i++)
      group(
        0,
        0,
        () => {
          const blade = 'M-2 -19 C-115 -113 -9 -202 78 -161 C120 -142 142 -67 92 -58 Q26 -46 15 3Z'
          path(
            blade,
            grad(-38, -141, 69, -40, '#0f766f', '#62c6b3', '#a2e1c9', '#65baa8', '#217268', '#07433f'),
            '#206056',
            2,
          )
          path('M-39 -88 C-32 -190 82 -185 102 -135 C33 -195 -28 -128 -39 -88', '#e1ffef93')
          dot(0, 0, 51, null, vert(-52, 52, '#484d4733', '#41473988', '#fcfff2'), 1.6)
          dot(0, 0, 44, null, vert(-50, 50, '#e0ffee80', '#fff0', '#ace9ce66'), 1.4)
          glow(22, 28, 17, '#cdfdec4a', 0.4)
          path('M-35 -87 Q-14 -171 77 -144 Q17 -151 -35 -87', '#ffffff3a')
          scope(() => {
            e.c.clip(path(blade))
            path(
              'M-66 -34 Q-23 -158 137 -148 L140 -76 Q72 -142 -66 -34',
              grad(0, -157, 45, -77, '#d7fffe00', '#b8f7ec99', '#e1fff500'),
            )
            path(blade, null, grad(-39, -161, 109, -54, '#effffa', '#98e9c5', '#063632'), 6)
            grain(-60, -184, 201, 190, 0.17)
          })
        },
        (i * TAU) / 4 + 0.28,
      )
  }
  // Two paper streamers tied to the guard. They hang when it is still and show the air when it runs.
  const ribbons = [
    { x: -34, y: 138, L: 74, a: 0.0, lean: -0.55, ink: ['#ffd9c2', '#ff7a55', '#c43a1d'] },
    { x: 30, y: 140, L: 86, a: 2.1, lean: 0.62, ink: ['#fffdf0', '#f3e3bd', '#b89c69'] },
  ]
  function ribbon({ x, y, L, a, lean, ink }) {
    const t = e.clock,
      n = 14,
      left = [],
      right = []
    let px = x,
      py = y,
      dir = 0
    const gust = blow * (0.86 + 0.14 * sin(t * 2.3 + a))
    for (let i = 0; i <= n; i++) {
      const u = i / n
      const flap =
        gust * (sin(t * 23 + a - u * 7.4) * 0.62 + sin(t * 37.7 + a * 3 - u * 12) * 0.24) * (0.25 + u)
      dir = lean * gust * (1.1 + 0.5 * u) + flap + rock * 5 * u + (1 - gust) * 0.05 * sin(a + u * 5)
      const w = 5.4 * (1 - 0.35 * gust * abs(sin(t * 19 + a - u * 6)))
      left.push([px - Math.cos(dir) * w, py + sin(dir) * w])
      right.push([px + Math.cos(dir) * w, py - sin(dir) * w])
      px += (sin(dir) * L) / n
      py += (Math.cos(dir) * L * (1 - 0.18 * gust)) / n
    }
    const pts = [...left, ...right.reverse()].flat()
    e.scope(() => {
      shadow(5, 9, 7, '#06241f88')
      e.poly(pts, ink[1])
    })
    e.poly(pts, grad(x - 14, y, x + 14, y + L * 0.6, ink[0], ink[1], ink[2], ink[1]))
    path('M' + left.map((q) => q.join(' ')).join(' L'), null, '#ffffff8c', 0.9)
    dot(x, y - 1, 5.6, rad(x - 2, y - 3, 8, ink[0], ink[1], ink[2]), '#0003', 0.8)
  }
  function grille() {
    dot(0, 0, 190, rad(0, 0, 190, '#071e21a8', [0.45, '#00423900'], [0.79, '#00393200'], '#00383080'))
    scope(() => {
      dot(0, 0, 194)
      e.c.clip()
      for (let i = 0; i < 32; i++)
        group(3.6, 6, () => line(0, -40, 0, -193, '#062c2230', 4), (i * TAU) / 32)
      for (let r of [87, 144, 184]) dot(4, 6, r, null, '#042b2426', 5)
    })
    dot(0, 0, 206, null, vert(-209, 209, '#fcfff8', '#507871', '#0e302b'), 3)
    dot(
      0,
      0,
      197,
      null,
      grad(-140, -160, 130, 165, '#fdfff2', '#94d7c7', '#397667', '#073c37', '#589c8d'),
      17,
    )
    dot(0, 0, 202, null, wire(), 3)
    dot(0, 0, 191, null, '#174d47', 5)
    dot(0, 0, 191, null, wire(), 3)
    for (let i = 0; i < 32; i++)
      group(
        0,
        0,
        () => {
          line(1, -40, 1, -190, '#10291ddd', 4.25)
          line(0, -40, 0, -190, vert(-190, -40, '#d8dac9', '#fffef1', '#aab2a6', '#f6f2e4'), 2.6)
          line(-0.8, -52, -0.8, -188, '#fff9', 0.86)
        },
        (i * TAU) / 32,
      )
    for (let r of [87, 144, 184]) {
      dot(0, 1, r, null, '#283d39a1', 5)
      dot(0, 0, r, null, wire(), 3.8)
    }
    for (let i = 0; i < 4; i++)
      group(
        0,
        0,
        () => {
          box(-8, -207, 16, 21, 4, horiz(-8, 8, '#58574a', '#fffdec', '#bbb9aa', '#8a8f82', '#e9e6da'))
          line(-6, -203, 6, -203, '#fff', 1)
          line(-6, -190, 6, -190, '#24262066', 2)
        },
        0.55 + (i * TAU) / 4,
      )
    shadow(0, 6, 9, '#08221f94')
    dot(0, 0, 56, '#304d45')
    unshadow()
    dot(0, 0, 55, wire())
    dot(0, 0, 49, vert(-49, 49, '#285e56', '#b4e4c7'))
    dot(0, 0, 46, rad(-15, -24, 72, '#bbf5dd', '#6db8a8', '#348677', '#20554d', '#579684'))
    path('M-35 -19 Q-20 -48 12 -36 Q-18 -32 -35 -19', '#fff9')
  }
  return control(e, {
    k: 17,
    damp: 0.81,
    reset(p) {
      lever = p
      rock = v = v2 = speed = 0
      angle = p * 0.67
      on = p > 0.5
    },
    grab(q, d, sound) {
      d.lever = q.y > 480
      sound('touch', 0.4, 1, 5)
    },
    drag(d, q, x, y) {
      return d.start + y / (d.lever ? 33 : 95)
    },
    tick(h, p, sound) {
      let next = p > (on ? 0.37 : 0.57)
      if (next !== on) {
        v = next ? -0.63 : 0.37
        on = next
        sound(next ? 'on' : 'off', 0.85, 1, next ? [13, 40, 6, 60, 5, 80, 4] : 12)
      }
      v += (-240 * rock - 14 * v) * h
      rock += v * h
      v2 += ((p - lever) * 2130 - 49 * v2) * h
      lever += v2 * h
      const target = on && e.selected === e.item ? 18 : 0
      speed = target
        ? speed + (target - speed) * -Math.expm1(-h * (0.7 + 2.1 * ramp(speed, 0, 9)))
        : Math.max(0, speed - h * (0.86 * speed + 1.1))
      blow += (clamp(speed / 18) - blow) * -Math.expm1(-h * 5)
      angle = (angle + speed * h) % TAU
    },
    hum() {
      const k = clamp(speed / 18)
      if (k < 0.01) return
      e.effects.drone('breeze', 'motor', 0.34 * k ** 0.7, 0.42 + 0.58 * k, 0)
      e.effects.drone('breeze', 'air', 0.5 * k ** 1.8, 0.7 + 0.3 * k, 0)
    },
    moving: () =>
      speed > 0.001 || blow > 0.002 || Math.abs(rock) + Math.abs(v) + Math.abs(v2) + Math.abs(lever - e.pos) > 0.001,
    draw(p) {
      group(500, 302, () => {
        stamp('stand', -245, 80, 490, 220, stand)
        group(0, 207 + 16 * lever + 2 * e.press, () => {
          shadow(0, 3, 4, '#000b')
          box(-20, -11, 40, 24, 10, vert(-11, 13, '#fffde6', '#af9f82'))
          unshadow()
          box(-19, -11, 38, 17, 8, vert(-11, 6, '#fff', '#ffffea', '#e7dbc0'))
        })
        for (let x = -6; x <= 6; x += 3) line(x, leverY(lever), x, leverY(lever) + 6, '#7a776552', 1.2)
        function leverY(n) {
          return 200 + 16 * n + 2 * e.press
        }
        const hum = blow * 0.55 * sin(e.clock * 71)
        group(rock * 125 + hum, -55 + hum * 0.6, () => {
          stamp('back', -225, -215, 450, 430, () => {
            dot(0, 0, 206, vert(-206, 206, '#83ae9f', '#d4e2d8', '#9fb5aa', '#6e9a89'))
            dot(0, 0, 191, rad(-26, -57, 245, '#fcfff4', '#e2eade', '#acc2b9', '#336f66'))
            dot(0, 0, 189, rad(0, 0, 190, '#1d474600', [0.85, '#092d2d00'], '#002c2ca6'))
          })
          const motion = clamp(speed / 18) * Math.sqrt(e.speed)
          group(
            0,
            0,
            () => stamp('blades', -192, -192, 384, 384, rotor, 0, 0, 1 - motion * 0.92),
            angle,
          )
          if (motion > 0.001)
            fade(motion, () =>
              group(
                0,
                0,
                () =>
                  stamp('blur', -192, -192, 384, 384, () => {
                    // Accumulate shutter samples into a single transparent sprite.
                    const sprite = e.cache.get('blades')
                    e.c.globalCompositeOperation = 'lighter'
                    e.c.globalAlpha = 1 / 16
                    for (let i = 0; i < 16; i++)
                      group(0, 0, () => e.c.drawImage(sprite, -192, -192, 384, 384), -i * 0.032)
                  }),
                angle,
                1,
              ),
            )
          stamp('grille', -212, -212, 424, 424, grille)
          for (const r of ribbons) ribbon(r)
          glow(-13 + e.hoverX * 5, -26 + e.hoverY * 4, 24, '#f6fff376', 0.34)
          group(
            0,
            0,
            () => {
              path('M-133 -147 Q-99 -177 -62 -187', null, '#ffffffbe', 2.6)
            },
            e.hoverX * 0.12,
          )
        })
      })
    },
  })
}

