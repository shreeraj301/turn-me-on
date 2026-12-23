// Soft Spot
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
  'soft-spot',
  'Soft Spot',
  'Spot',
  'Silicone button',
  'press and slide down',
  [500, 300, 458, 458, 229],
  ['f4e6d5', '351a20', '9f4428', 'f7a0506b'],
  1190,
  { roundGrip: true, cell: 0.74, phone: 0.86, cursor: 'pointer' },
)
export function create(e) {
  const {
    group,
    dot,
    glow,
    grad,
    rad,
    oval,
    vert,
    shadow,
    unshadow,
    stamp,
    grain,
    scope,
    fade,
    sin,
    cos,
    TAU,
    clamp,
    ramp,
    path,
  } = e
  let wobble = 0,
    v = 0,
    buckled = false,
    sink = 0,
    ds = 0,
    tx = 0,
    ty = 0
  return control(e, {
    k: 16,
    damp: 0.84,
    reset(p) {
      buckled = p > 0.5
      wobble = v = ds = tx = ty = 0
      sink = p
    },
    grab(q, d, sound) {
      tx = clamp(q.x - 500, -126, 126)
      ty = clamp(q.y - 294, -126, 126)
      sound('touch', 0.5, 1, 6)
    },
    drag(d, q, x, y) {
      // A second stroke releases the catch under the inverted membrane.
      const u = clamp((Math.abs(y) + Math.abs(x) * 0.32) / 154)
      return d.start + (1 - d.was - d.start) * (0.63 * u + 0.37 * ramp(u, 0.42, 0.72))
    },
    release(d) {
      return e.pos + clamp(e.velocity * 0.028, -0.13, 0.13) > 0.5
    },
    tick(h, p, sound) {
      const next = p > (buckled ? 0.41 : 0.59)
      if (next !== buckled) {
        buckled = next
        v = next ? 8 : -8
        sound(next ? 'on' : 'off', 0.9, 1, next ? [9, 26, 15] : 11)
      }
      ds += ((p - sink) * 1540 - ds * 55) * h
      sink += ds * h
      v += (-1120 * wobble - 12.5 * v) * h
      wobble += v * h
    },
    moving: () => Math.abs(v) + Math.abs(wobble) + Math.abs(ds) + Math.abs(sink - e.pos) > 0.0008,
    land(p, sound) {
      sound('settle', 0.32, p ? 0.92 : 1.08)
    },
    draw(pos) {
      const p = clamp(sink)
      group(500, 296, () => {
        stamp('ceramic', -294, -282, 600, 580, () => {
          shadow(4, 11, 9, '#43110092')
          dot(0, 8, 222, '#51220a')
          unshadow()
          shadow(9, 21, 27, '#35190878')
          dot(0, 9, 225, '#775337')
          unshadow()
          dot(0, 10, 227, grad(-177, 0, 203, 41, '#ad8d6c', '#f6ead4', '#cbb9a5', '#96806b', '#ddd2c2'))
          dot(0, 4, 228, vert(-10, 231, '#efdec5', '#9d7450', '#97775c', '#765b44'))
          dot(0, 0, 228, grad(-137, -170, 147, 179, '#fff', '#fffaee', '#e9dac6', '#b79e87'))
          dot(0, -2, 225, rad(-85, -123, 354, '#fffef7', '#f3e9d9', '#e8d5bf'))
          dot(0, -2, 222, null, grad(-125, -157, 118, 147, '#ffffffea', '#fff4', '#a67c5340'), 4)
          dot(0, -2, 216, null, vert(-211, 217, '#fff5', '#fff9'), 1)
          dot(0, -2, 213, null, grad(-100, -200, 71, 205, '#a78b6844', '#fffffbb8'), 1.4)
          for (let i = 0; i < 64; i++)
            group(
              0,
              -2,
              () => {
                dot(0, -203.3, i % 16 ? 1.5 : 3.1, '#fff')
                dot(0, -204.5, i % 16 ? 1.45 : 3, '#b4997e')
              },
              (TAU * i) / 64,
            )
          dot(0, -2, 197, vert(-201, 195, '#ae8762', '#fffbee'))
          dot(0, -2, 193, vert(-185, 172, '#4f2416', '#913318', '#f6be7c'))
          dot(0, -2, 190, vert(-191, 187, '#5b1808', '#f2a347', '#9c3516'))
          dot(0, -2, 188, '#79301b')
          scope(() => {
            dot(0, 1, 226)
            e.c.clip()
            grain(-230, -232, 460, 470, 0.14)
          })
        })
        const press = e.press,
          fold = sin(Math.PI * p)
        fade(p, () => {
          dot(
            0,
            -2,
            201,
            null,
            rad(0, -2, 214, '#ff6a0000', [0.88, '#f8600000'], [0.912, '#ff800059'], '#fa531100'),
            18,
          )
        })
        const hx = e.hoverX,
          hy = e.hoverY
        group(
          0,
          -2,
          () => {
            dot(0, 0, 186, rad(0, -9, 199, '#ffbe46', '#ff5a19', '#b62c07', '#ff9834', '#f94004'))
            const R = 180 - fold * 6 + 8 * wobble
            dot(
              0,
              0,
              R,
              rad(
                -49,
                -75,
                257,
                '#ffdf87',
                [0.24, '#ffae48'],
                [0.55, '#ff671b'],
                [0.78, '#f34308'],
                [0.9, '#ff6322'],
                '#ffa33e',
              ),
            )
            dot(
              0,
              0,
              R,
              rad(0, 4, R, '#fff20000', [0.79, '#ffb62b00'], [0.92, '#ff812d70'], '#bc210665'),
            )
            dot(0, 0, R, null, vert(-R, R, '#ffea9970', '#ffffff00', '#ffce7655'), 2)
            fade(1 - p, () => {
              group(
                -65 + hx * 10,
                -104 + press * 11 + hy * 6 + fold * 12,
                () => {
                  glow(0, 0, 91, '#fffed890', 0.37)
                  oval(0, 0, 61, 14, vert(-14, 16, '#fffddbb8', '#fff6bc13'))
                  oval(-30, -5, 16, 3, '#fffde4a1')
                },
                -0.49,
                1 - 0.24 * press,
              )
              group(
                116 + hx * 4,
                -71 + hy * 6,
                () => {
                  glow(0, 0, 46, '#ffe49680', 0.33)
                  oval(0, 0, 34, 5, vert(-5, 5, '#fff9', '#ffefac00'))
                },
                1.02,
              )
              glow(80, 113, 91, '#ffcf354e', 0.5)
            })
            const dent = press * (1 - p) ** 2
            const r = R * (0.09 + 0.86 * Math.sqrt(p)) + wobble * 42 + dent * 31
            const reach = Math.min(dent * 0.76, Math.max(0, 172 - r) / Math.max(1, Math.hypot(tx, ty)))
            group(tx * reach, ty * reach, () => {
              fade(clamp(p * 3.6 + dent * 0.69), () => {
                dot(
                  0,
                  0,
                  r * 1.07,
                  rad(
                    0,
                    0,
                    r * 1.07,
                    '#97150000',
                    [0.78, '#ac1d0080'],
                    [0.88, '#ffd77789'],
                    [0.95, '#ff7a311c'],
                    '#aa200000',
                  ),
                )
                dot(
                  0,
                  0,
                  r,
                  rad(
                    19 * p,
                    0.59 * r,
                    r * 1.52,
                    '#ffe397',
                    [0.22, '#ffab3e'],
                    [0.5, '#ff611b'],
                    [0.74, '#ce2707'],
                    [0.91, '#921905'],
                    '#580e05',
                  ),
                )
                dot(
                  0,
                  0,
                  r,
                  rad(0, 0, r, '#ffb83a00', [0.77, '#ff6a0000'], [0.95, '#6f100235'], '#ffb94d73'),
                )
                dot(0, 0, r, null, vert(-r, r, '#ffcb8a91', '#ff6e0a33', '#fff8a9b8'), 1.7)
                // A shallow dent has no lip yet. The skin only creases once it is pulled over the ring.
                const young = 1 - ramp(p, 0.12, 0.66)
                fade(young, () =>
                  dot(
                    0,
                    0,
                    r * 1.3,
                    rad(
                      0,
                      0,
                      r * 1.3,
                      '#ff6a1f00',
                      [0.5, '#ff641a00'],
                      [0.68, '#ff6b2080'],
                      [0.77, '#ff7426ea'],
                      [0.86, '#ff7a2ab8'],
                      '#ff7a2a00',
                    ),
                  ),
                )
                group(
                  9 - hx * 7,
                  0.7 * r - hy * 4,
                  () => {
                    glow(0, 0, 0.54 * r, '#fff6b899', 0.29)
                    oval(0, 0, r * 0.29, r * 0.045, vert(-8, 7, '#fffbc19e', '#fffab000'))
                  },
                  -0.14,
                )
              })
            })
            fade(Math.abs(wobble) * 1.9, () => dot(0, 0, 162 + wobble * 45, null, '#ffd075', 3))
            scope(() => {
              dot(0, 0, 184)
              e.c.clip()
              grain(-186, -186, 372, 372, 0.21, 0.58)
            })
          },
          0,
          1 - 0.006 * press,
        )
      })
    },
  })
}

