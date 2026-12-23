// Jack In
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
  'jack-in',
  'Jack In',
  'Jack',
  'Audio connection',
  'slide the plug into the socket',
  [500, 300, 700, 155, 58],
  ['e8e5df', '161c21', '3c4d54', '838a9033'],
  1390,
  { stageClass: 'jackLead', phone: 1.12, landscape: 0.82, cell: 0.87, reverse: 'pull the plug out' },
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
  } = e
  let right = false,
    kick = 0,
    v = 0,
    inSocket = false,
    shift = 0,
    dy = 0,
    charge = 0,
    zone = 0,
    joined = 9
  const chrome = (r) =>
    vert(
      -r,
      r,
      '#5d5147',
      [0.07, '#ddd7c9'],
      [0.23, '#fffef7'],
      [0.29, '#b6b7b8'],
      [0.49, '#787877'],
      [0.52, '#45403e'],
      [0.67, '#221e1a'],
      [0.86, '#aba59b'],
      [0.92, '#e9e2d2'],
      '#4e4945',
    )
  const black = (r) =>
    vert(-r, r, '#171a1c', '#53585c', '#252629', '#161719', '#08090b', '#353537', '#101011')
  const orange = (r) =>
    vert(-r, r, '#af3309', '#ff8541', '#ff611e', '#f04b09', '#b62903', '#7e1f07', '#c8450a')
  const gold = (r) =>
    vert(
      -r,
      r,
      '#7b5125',
      '#ffe49b',
      '#fff6bf',
      '#daab58',
      '#754210',
      '#48220c',
      '#c78e42',
      '#ffe497',
      '#855026',
    )
  function lead(sign) {
    group(
      0,
      0,
      () => {
        path('M-234 -18 L-141 -32 V32 L-234 18 Q-242 0 -234 -18', black(27))
        for (let i = 0; i < 8; i++) {
          const r = 20 + i * 1.3
          box(-236 + i * 10, -r, 8, 2 * r, 3, black(r), '#141414', 0.75)
        }
        box(-160, -37, 24, 74, 8, black(37))
      },
      0,
      sign,
      1,
    )
  }
  function wire(sign, x, y) {
    group(
      0,
      0,
      () => {
        const left = sign * x - 224,
          bend = clamp((left + 396) / 154)
        const D = 'M-503 0 C-444 0 ' + (left - 67) + ' ' + (y + 16 * bend) + ' ' + left + ' ' + y
        glow((left - 492) / 2, 36, (left + 489) * 0.47, '#250f0328', 0.16)
        path(D, null, '#101215', 33)
        const colors = [
          '#171a1c',
          '#35383c',
          '#53585c',
          '#393c3f',
          '#252629',
          '#1e1f21',
          '#161719',
          '#0f1012',
          '#08090b',
          '#1e1f21',
          '#353537',
          '#242427',
          '#101011',
        ]
        for (let i = 0; i < 13; i++) group(0, -15 + i * 2.5, () => path(D, null, colors[i], 3))
        scope(() => {
          e.c.setLineDash([1.1, 4.4])
          group(0, -8, () => path(D, null, '#ffffff17', 1.1))
          group(0, -6, () => path(D, null, '#ffffff15', 1.2))
        })
      },
      0,
      sign,
      1,
    )
  }
  function turned(x, w, r) {
    const rand = e.rnd(7137)
    for (let i = x + 0.6; i < x + w - 1; i += 0.95) {
      line(i, -r, i, r, rand() < 0.53 ? '#fdfdff28' : '#18120825', rand() * 0.55 + 0.26)
    }
    rect(
      x,
      -r,
      w,
      r * 2,
      horiz(
        x,
        x + w,
        '#3723128c',
        [0.06, '#f9ffff67'],
        [0.14, '#fff0'],
        [0.84, '#fff0'],
        [0.94, '#eaeaea33'],
        '#160d05a1',
      ),
    )
  }
  function male() {
    lead(1)
    box(-23, -22, 164, 44, 4, gold(22))
    for (const x of [53, 104]) box(x, -22, 9, 44, 1, black(22))
    path(
      'M137 -22 Q146 -22 150 -16 Q156 -11 163 -18 Q168 -23 173 -20 L192 -8 Q197 0 192 8 L173 20 Q168 23 163 18 Q156 11 150 16 Q146 22 137 22Z',
      gold(22),
    )
    rect(14, -21, 38, 42, horiz(14, 52, '#3110008f', '#fff0'))
    box(-12, -34, 26, 68, 3, chrome(34))
    turned(-10, 24, 33)
    line(15, -14, 48, -14, '#fffada98', 1.6)
    line(64, -14, 100, -14, '#fffada98', 1.6)
    line(116, -14, 141, -14, '#fffada98', 1.6)
    rect(6, -33, 3, 66, '#20190690')
    box(-157, -46, 145, 92, 9, chrome(46))
    box(-148, -53, 135, 106, 13, orange(53))
    scope(() => {
      box(-148, -53, 135, 106, 13)
      e.c.clip()
      rect(
        -147,
        -53,
        133,
        106,
        horiz(
          -148,
          -13,
          '#9d200f88',
          [0.06, '#fff2'],
          [0.2, '#fff0'],
          [0.88, '#fc5d1300'],
          '#6916015e',
        ),
      )
      for (let i = 0; i < 3; i++) {
        const x = -125 + i * 10
        line(x, -53, x, 53, '#891d005c', 3)
        line(x + 2, -53, x + 2, 53, '#ffb66480', 1.6)
      }
      rect(
        -147,
        -53,
        128,
        106,
        vert(
          -53,
          53,
          '#43120355',
          [0.08, '#ffffff12'],
          [0.16, '#ffefbc6a'],
          [0.24, '#ffffff09'],
          [0.75, '#31050015'],
          [0.96, '#ffc67655'],
          '#28040055',
        ),
      )
      grain(-150, -54, 140, 108, 0.27, 0.52)
    })
    box(-42, -54, 23, 108, 2, chrome(54))
    turned(-42, 23, 53)
    for (let i = 0; i < 4; i++) line(-38 + i * 5, -53, -38 + i * 5, 53, '#49342799', 1.1)
    box(-21, -52, 13.4, 104, 3, black(52))
  }
  function socket() {
    lead(-1)
    box(13, -49, 147, 98, 12, black(49))
    box(-4, -57, 150, 114, 10, black(57))
    scope(() => {
      box(56, -56, 75, 112, 4)
      e.c.clip()
      for (let i = -48; i < 153; i += 4) {
        line(i, -60, i + 80, 60, '#00000088', 1.1)
        line(i + 1, -60, i + 81, 60, '#ffffff38', 0.7)
        line(i, 60, i + 80, -60, '#000000ab', 1.3)
      }
      rect(
        55,
        -57,
        78,
        114,
        vert(-57, 57, '#1314178c', '#eee5', '#1818193d', '#02030984', '#0008', '#fff1'),
      )
    })
    scope(() => {
      box(-4, -57, 150, 114, 10)
      e.c.clip()
      grain(-4, -57, 150, 114, 0.18)
      for (let i of [49, 53, 133, 137]) {
        line(i, -56, i, 56, '#050505cd', 2)
        line(i + 1, -56, i + 1, 56, '#ffffff46', 0.8)
      }
    })
    box(-8, -57, 29, 114, 5, chrome(57))
    turned(-5, 26, 56)
    box(-8, -55, 7, 110, 2, black(55))
    box(22, -57, 10, 114, 2, black(57))
    box(34, -57, 8, 114, 2, vert(-57, 57, '#434d46', '#abb4b3', '#484c50', '#1a1c1f'))
  }
  return control(e, {
    level: () => e.pos * 0.65 + charge * 0.35,
    k: 14,
    damp: 0.79,
    reset(p) {
      kick = v = shift = dy = 0
      zone = Math.round(p * 3)
      inSocket = !!p
      charge = p
    },
    grab(q, d, sound) {
      right = d.right = q.x > 500 + 73 * (1 - d.start)
      d.pull = 0
      sound('touch', 0.42, 1, 5, right ? 0.3 : -0.3)
    },
    drag(d, q, dx, y) {
      d.pull = clamp(y * 0.39, -19, 19)
      return d.start + dx * (d.right ? -1 / 108 : 1 / 155)
    },
    tick(h, p, sound) {
      const z = clamp(Math.floor((p - 0.05) * 3.6), 0, 3)
      if (zone !== z && Math.abs(p - (Math.max(zone, z) / 3.6 + 0.05)) > 0.006) {
        zone = z
        // Each insulated ring rides over the contact spring.
        v += (e.velocity < 0 ? -1 : 1) * 20
        sound('ring', 0.4 + Math.min(0.3, Math.abs(e.velocity) * 0.08), 0.92 + z * 0.07, 7, 0.1)
      }
      const next = p > (inSocket ? 0.92 : 0.981)
      if (next !== inSocket) {
        inSocket = next
        v = next ? 118 : -72
        joined = 0
        sound(next ? 'on' : 'off', 0.95, 1, next ? [14, 38, 22] : [10, 30, 8])
      }
      joined += h
      // The lamp stutters twice as the contacts bite, then holds.
      const bite = next && joined < 0.34 ? (joined % 0.14 < 0.075 ? 0.9 : 0.12) : +next
      charge += (bite - charge) * (1 - Math.exp(-h * (next ? 42 : 14)))
      v += (-670 * kick - 21 * v) * h
      kick += v * h
      dy += (((e.down?.pull || 0) - shift) * 870 - dy * 38) * h
      shift += dy * h
    },
    alive: () => inSocket,
    hum(dt, p) {
      const c = e.effects
      if (inSocket) c.drone('jack-in', 'hum', 0.2 * ramp(joined, 0.3, 1.2), 1, 0)
      const rub = Math.min(1, Math.abs(e.velocity) * 0.4)
      if (!inSocket && p > 0.06 && p < 0.97 && rub > 0.02)
        c.drone('jack-in', 'slide', 0.1 + 0.36 * rub, 0.8 + 0.35 * rub, 0.05)
    },
    moving: () =>
      joined < 0.5 ||
      Math.abs(v) +
        Math.abs(kick) +
        Math.abs(shift - (e.down?.pull || 0)) +
        Math.abs(dy) +
        Math.abs(charge - Number(inSocket)) >
      0.001,
    draw(p) {
      group(500, 300, () => {
        const gap = 254 * (1 - p),
          a = -gap * 0.6 + kick,
          b = gap * 0.4 + kick
        const lift = shift * (1 - 0.5 * p) - e.press * 3 + kick * 0.32
        const y1 = lift * (right ? ramp(p, 0.02, 0.21) : 1),
          y2 = lift * (right ? 1 : ramp(p, 0.02, 0.21))
        const hy = e.hoverY * 6
        wire(1, a, y1)
        wire(-1, b, y2)
        stamp(
          'shade',
          -242,
          0,
          484,
          104,
          () => {
            glow(0, 58, 188, '#170f095e', 0.18)
            glow(0, 57, 110, '#2111095c', 0.074)
          },
          a - 90,
          y1 * 0.18,
        )
        stamp('shade', -242, 0, 484, 104, null, b + 79, y2 * 0.18)
        glow((a + b) * 0.5 + 5, 53, 153, '#241b142a', 0.15)
        fade(1 - ramp(p, 0, 0.24), () => {
          oval(b - 7, y2, 6, 55, '#433d37')
          oval(b - 8, y2, 5, 33, '#060606')
        })
        group(a, y1, () => {
          stamp('jack', -242, -60, 442, 120, male)
          glow(-94 + e.hoverX * 17 + p * 12, -32 + hy, 57, '#ffdd9569', 0.12)
          glow(-30, -28 + hy, 13, '#fffbe97d', 0.45)
          scope(() => {
            box(14, -22, 179, 44, 8)
            e.c.clip()
            rect(gap - 42, -23, 37, 46, horiz(gap - 42, gap - 6, '#18090100', '#130804a1'))
          })
        })
        group(b, y2, () => {
          stamp('port', -10, -60, 252, 120, socket)
          glow(86 + e.hoverX * 14, -33 + hy, 43, '#e2f9ff30', 0.17)
          // Once connected the lamp follows a quiet signal, like a line level.
          const level = inSocket && joined > 0.5 ? 0.86 + 0.14 * Math.sin(e.clock * 5.1) * Math.sin(e.clock * 1.7 + 0.6) : 1
          fade(charge * level, () => {
            box(
              34,
              -57,
              8,
              114,
              2,
              vert(-57, 57, '#46f597', '#eaffef', '#66ffae', '#24fe8c', '#22c583'),
            )
            for (let y = -54; y < 60; y += 18) glow(38, y, 35, '#36ff9567')
            rect(9, -55, 12, 110, horiz(9, 21, '#82ffad00', '#61ffb68c'))
            glow(36, 72, 115, '#1fff9660', 0.143)
          })
        })
      })
    },
  })
}

