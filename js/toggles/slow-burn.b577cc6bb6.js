// Slow Burn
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
  'slow-burn',
  'Slow Burn',
  'Burn',
  'Filament lamp',
  'slide the switch right',
  [500, 303, 372, 548, 118],
  ['f4ebde', '2c1d22', '995525', 'ffa73748'],
  1250,
  { cell: 0.93, phone: 1, reverse: 'slide the switch left' },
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
    ground,
    sin,
    PI,
  } = e
  let heat = 0,
    on = false,
    flash = 0,
    strike = 0
  const glass = 'M-69 82 C-69 15 -157 14 -157 -112 A157 151 0 1 1 157 -112 C157 14 69 15 69 82Z'
  const element = 'M-67 -120 L-37 -64 L0 -126 L36 -64 L67 -120'
  const metal = (w) =>
    horiz(
      -w,
      w,
      '#2f231f',
      '#97856f',
      '#f2e6c8',
      '#fffde0',
      '#9b8c7c',
      '#493b31',
      '#1c1511',
      '#a39175',
      '#332520',
    )
  const ebony = (w) =>
    horiz(-w, w, '#171517', '#494446', '#292427', '#1b191b', '#0b090c', '#1b191c', '#080709')
  function base() {
    ground(0, 248, 241)
    glow(7, 254, 165, '#24180ead', 0.083)
    glow(12, 247, 217, '#1b100870', 0.12)
    box(-74, 74, 148, 97, 22, metal(74))
    for (let i = 0; i < 4; i++)
      group(
        0,
        88 + i * 16,
        () => {
          box(-77, -9, 154, 21, 9, metal(77))
          box(-77, -9, 154, 21, 9, vert(-9, 12, '#483729', '#fff8', '#3d2d2222', '#1a100cee'))
          line(-65, -5, 57, -5, horiz(-65, 60, '#fff1', '#fff9', '#fff1'), 1.5)
        },
        -0.079,
      )
    scope(() => {
      box(-77, 78, 154, 62, 9)
      e.c.clip()
      grain(-77, 78, 154, 62, 0.21, 0.58)
    })
    box(-94, 139, 188, 56, 13, ebony(94), '#0e0b09', 2)
    box(-98, 139, 196, 11, 5, vert(139, 150, '#060504', '#827971', '#242021', '#050407'))
    for (let i = -15; i <= 15; i++) {
      const x = 91 * sin(i * 0.099)
      line(x, 154, x, 179, '#000a', 3.4)
      line(x + 1.9, 154, x + 1.9, 178, '#fff3', 1.5)
    }
    box(-147, 196, 294, 56, 16, '#161317')
    const body =
      'M-148 230 Q-149 178 -87 173 L87 173 Q149 178 148 230 Q148 247 123 247 L-123 247 Q-148 247 -148 230Z'
    path(body, ebony(149), '#15100e', 2)
    scope(() => {
      e.c.clip(path(body))
      rect(
        -150,
        173,
        300,
        76,
        vert(173, 247, '#0c0907', '#544b47ac', '#fffce43a', '#1110', '#1110', '#0009'),
      )
      grain(-150, 173, 300, 76, 0.24)
    })
    path('M112 181 Q143 193 141 223 Q134 195 112 181', '#ffffff31')
    path('M-133 193 Q-104 175 -58 182 L-68 186 Q-111 185 -133 193', '#fff7')
    box(-56, 195, 112, 42, 21, vert(195, 237, '#080609', '#605a56'))
    box(-53, 197, 106, 37, 18, '#050405')
  }
  function globe() {
    path(
      glass,
      rad(
        -15,
        -116,
        209,
        '#ffdb811c',
        [0.45, '#efc6812e'],
        [0.64, '#ae643536'],
        [0.73, '#fff5d17d'],
        [0.8, '#95522e66'],
        '#e6ba7031',
      ),
      vert(-263, 78, '#9f886c', '#ccb495', '#b49470', '#766452'),
      3.4,
    )
    scope(() => {
      e.c.clip(path(glass))
      rect(
        -158,
        -266,
        316,
        356,
        horiz(
          -155,
          155,
          '#47321b6b',
          [0.055, '#fffbe49e'],
          [0.16, '#ffe99700'],
          [0.7, '#fff0'],
          [0.94, '#925b3041'],
          '#fffde9',
        ),
      )
      path(
        'M-61 74 Q-62 28 -103 -1 Q-69 31 0 32 Q72 33 99 6 Q72 31 60 75Z',
        vert(10, 75, '#40240b00', '#56360822', '#3d230678'),
      )
      path(
        'M-40 83 Q-15 64 -21 6 Q-23 -21 0 -20 Q23 -21 21 6 Q15 64 40 83Z',
        horiz(-26, 26, '#423221b0', '#fffeed', '#a48756aa', '#fffedb', '#695444aa'),
        '#876737',
        2,
      )
      for (let s of [-1, 1]) {
        path('M' + s * 14 + ' 84 L' + s * 13 + ' -4 L' + s * 67 + ' -120', null, '#53453e', 3.1)
        line(s * 4, -5, s * 36, -64, '#89745a', 1.7)
        line(s * 10, 64, s * 10, -1, '#ffffefad', 2)
        dot(67 * s, -120, 4, metal(78), '#624927', 0.9)
        dot(36 * s, -64, 3, '#795934')
        oval(0, 67, 58, 6, null, '#fff6', 1.6)
      }
      line(0, -9, 0, -126, '#968673', 1.6)
      dot(0, -125, 3, '#71523b')
      dot(0, -14, 8, rad(-4, -17, 15, '#fff', '#d2ad77', '#61594c'))
      path(element, null, '#412513', 2.1)
      const knots = [
        [-67, -120],
        [-37, -64],
        [0, -126],
        [36, -64],
        [67, -120],
      ]
      for (let i = 1; i < 5; i++) {
        const [x, y] = knots[i - 1],
          dx = knots[i][0] - x,
          dy = knots[i][1] - y
        const count = Math.round(Math.hypot(dx, dy) / 3.15)
        group(
          x,
          y,
          () => {
            for (let n = 0; n < count; n++) {
              const px = (n * Math.hypot(dx, dy)) / count
              line(px, -2.6, px + 1.1, 2.6, '#493327', 2.3)
              line(px + 0.45, -1.9, px + 1.15, 0.3, '#ecad67', 1.25)
            }
          },
          Math.atan2(dy, dx),
        )
      }
      path(
        'M-143 -87 C-142 2 -2 65 108 -25 Q11 77 -116 -20Z',
        vert(-78, 23, '#fffbeb00', '#ffeec73a', '#ffffee69'),
      )
      grain(-158, -264, 316, 347, 0.095)
    })
  }
  function gloss() {
    path(
      'M-137 -138 C-132 -219 -40 -267 30 -244 Q-29 -245 -77 -190 Q-121 -169 -137 -138',
      grad(-138, -212, -47, -143, '#fff1', '#ffffffb0', '#fff0'),
    )
    path('M-132 -159 Q-112 -218 -47 -238 Q-100 -213 -132 -159', grad(-132, -159, -47, -238, '#fffeef22', '#fffeef', '#fffeef33'))
    path(
      'M-136 -138 Q-110 -170 -88 -175 Q-96 -138 -106 -129 Q-129 -116 -139 -100Z',
      vert(-180, -103, '#ffffff4a', '#ffffea00'),
    )
    path('M-116 -188 Q-70 -249 -4 -250', null, '#fffffabb', 1.6)
    path('M111 -204 Q155 -153 147 -91', null, '#fffff7d9', 2.4)
    path('M99 -217 Q153 -181 142 -96 Q134 -90 129 -109 Q129 -167 99 -217', vert(-217, -92, '#fff0', '#fff9', '#fff0'))
    path('M-139 -59 Q-131 -14 -86 18 Q-126 -22 -139 -59', '#fff9')
    path('M131 -53 Q117 -13 85 8 L81 3 Q112 -20 131 -53', '#fffffca1')
    path('M-63 63 Q-64 19 -95 3 Q-54 20 -54 67Z', '#fff8')
  }
  return control(e, {
    k: 18,
    damp: 0.78,
    reset(p) {
      heat = p
      on = p > 0.5
      strike = flash = 0
    },
    level: () => heat,
    drag(d, q, x) {
      return d.start + x / 77
    },
    tick(h, p, sound) {
      const next = p > (on ? 0.36 : 0.62)
      if (next !== on) {
        on = next
        strike = on ? 1 : -1
        sound(on ? 'on' : 'off', 0.85, 1, on ? [11, 60, 4, 70, 5, 80, 7] : 10)
      }
      // While held it is a dimmer. Let go and the filament finishes warming or cooling on its own.
      const aim = e.down?.moved ? ramp(p, 0.06, 0.98) : +on
      heat += (aim - heat) * -Math.expm1(-h * (aim > heat ? 2.1 + 3.6 * heat : 1.15 + 1.9 * heat))
      flash += (strike - flash) * -Math.expm1(-h * 27)
      strike *= Math.exp(-h * 12)
      if (Math.abs(aim - heat) < 0.001) heat = aim
    },
    grab(q, d, sound) {
      sound('touch', 0.4, 1, 4)
    },
    hum(dt) {
      const rise = heat < 0.96 && on ? heat * (1 - heat) * 4 : 0
      if (rise > 0.02) e.effects.drone('slow-burn', 'sing', 0.16 * rise, 0.9 + 0.2 * heat, 0)
      if (heat > 0.2) e.effects.drone('slow-burn', 'hum', 0.075 * heat, 1, 0)
    },
    alive: () => heat > 0.3,
    pace: 50,
    moving: () => heat !== (e.down?.moved ? ramp(e.pos, 0.06, 0.98) : +on),
    land(p, sound) {
      sound('settle', 0.25, p ? 1.05 : 0.93, 4)
    },
    draw(p) {
      group(500, 307, () => {
        const breath = 1 - 0.022 * (1 + sin(e.clock * 7.3) * sin(e.clock * 2.9))
        const hot = ramp(heat, 0.42, 1) * breath
        const ember = ramp(heat, 0.02, 0.46)
        fade(heat * heat * breath, () => {
          glow(0, -80, 338, '#ff9f308e', 0.62)
          glow(0, -95, 195, '#ffad309a')
        })
        stamp('glass', -164, -268, 328, 362, globe)
        fade(ramp(heat, 0.12, 1) * breath, () => {
          path(
            glass,
            rad(0, -108, 216, '#fff293de', '#ffbc4585', '#ff901622', '#ffdf7461'),
            '#fff2a5',
            2,
          )
          glow(0, -88, 158, '#ff622491')
        })
        fade(ember, () => {
          stamp('ember', -136, -183, 272, 180, () => {
            shadow(0, 0, 15, '#ff2f00')
            path(element, null, '#e0310a', 7.4)
            unshadow()
            path(element, null, '#ff7a1c', 3.6)
          })
        })
        fade(ramp(heat, 0.24, 0.66), () =>
          stamp('amber', -136, -183, 272, 180, () => {
            shadow(0, 0, 18, '#ff8a00')
            path(element, null, '#ffa21f', 8)
            unshadow()
            path(element, null, '#ffd15c', 4.4)
          }),
        )
        fade(hot, () => {
          stamp('light', -144, -205, 288, 225, () => {
            shadow(0, 0, 24, '#ffed6a')
            path(element, null, '#ffdc51', 13)
            unshadow()
            shadow(0, 0, 9, '#fffda4')
            path(element, null, '#fffde0', 7)
            unshadow()
            path(element, null, '#fff', 4.5)
            glow(0, -91, 109, '#ffffd697')
          })
          glow(0, 17, 70, '#fffac566', 0.15)
          glow(-4, 49, 35, '#ffcc568e', 0.7)
          path('M-142 -74 Q-119 7 -52 32 M142 -74 Q119 7 52 32', null, '#fffbc58f', 2)
        })
        fade(Math.max(0, flash), () => glow(0, -94, 171, '#ffefaa93'))
        group(e.hoverX * 6, e.hoverY * 2, gloss)
        stamp('base', -251, 68, 502, 225, base)
        fade(heat, () => {
          glow(0, 82, 150, '#ffb02c6b', 0.33)
          glow(0, 141, 138, '#ffa6337d', 0.13)
        })
        fade(heat, () => {
          glow(0, 173, 127, '#ffa34355', 0.19)
          glow(0, 260, 235, '#ffc35230', 0.093)
        })
        group(
          -34 + 68 * p + flash * 2,
          215,
          () => {
            shadow(2, 3, 6, '#000')
            dot(0, 0, 20, '#654321')
            unshadow()
            dot(0, 0, 20, vert(-20, 20, '#fffde1', '#f7c87d', '#72401c'))
            dot(0, -1, 16, grad(-9, -17, 12, 13, '#fffdea', '#efb15e', '#ca883b', '#ffd897'))
            dot(0, -1, 14, null, vert(-15, 13, '#73462491', '#ffe797'), 1.1)
            glow(-6, -8, 10, '#fff8d1a8', 0.31)
          },
          0,
          1 - 0.077 * e.press,
        )
      })
    },
  })
}

