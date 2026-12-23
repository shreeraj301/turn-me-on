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
    sound: true,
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
// Slopes of a clamped silicone membrane. The raised cap, the inverted
// bowl and the rolled lip have different curvatures at the same radius.
function membrane(e) {
  const size = 232,
    r = size / 2
  const canvas = e.buffer(size, size),
    ctx = canvas.getContext('2d')
  const image = ctx.createImageData(size, size),
    pixels = image.data
  const make = () => new Float32Array(size * size)
  const xx = make(),
    yy = make(),
    raised = make(),
    hollow = make(),
    crimp = make(),
    edge = make(),
    shade = make()
  const soft = new Float32Array(65536)
  const lookup = new Uint32Array(512 * 512),
    exp = Math.exp
  const bell = (x) => exp(-x * x)
  const { ramp } = e
  for (let i = 0; i < soft.length; i++) soft[i] = exp(-i / 4600)
  // The colour table integrates a softbox and warm light scattered inside
  // the rubber. White specular light is strongest on the softbox side.
  for (let i = 0; i < lookup.length; i++) {
    const x = ((i % 512) - 256) / 255,
      y = ((i >> 9) - 256) / 255
    const z = Math.sqrt(Math.max(0, 1 - x * x - y * y))
    const key = 0.66 * z - 0.39 * x - 0.64 * y
    const diffuse = ramp(key, -0.85, 1)
    const a = 0.824 * x - 0.566 * y,
      b = 0.566 * x + 0.824 * y + 0.47
    const gloss =
      bell(a / 0.46) * bell(b / 0.275) * 0.72 + bell(a / 0.37) * bell((b + 0.054) / 0.136) * 0.28
    const scatter = bell((x - 0.74) / 0.18) * bell((y + 0.18) / 0.48)
    const base = bell((y - 0.76) / 0.2) * bell(x / 0.7)
    const red = 154 + 121 * diffuse + 15 * gloss + 79 * base + 41 * scatter
    const green = 24 + 90 * diffuse + 85 * gloss + 43 * base + 29 * scatter
    const blue = 4 + 26 * diffuse + 89 * gloss + 14 * base + 15 * scatter
    lookup[i] = Math.min(255, red) | (green << 8) | (blue << 16)
  }
  for (let i = 0; i < xx.length; i++) {
    const x = ((i % size) + 0.5 - r) / r,
      y = (((i / size) | 0) + 0.5 - r) / r
    const t = Math.sqrt(x * x + y * y)
    if (t >= 1) continue
    xx[i] = x
    yy[i] = y

    raised[i] = 0.94 / Math.sqrt(1 - 0.96 * t * t)
    hollow[i] = -1.13 + 0.12 * t * t + 3.95 * ramp(t, 0.73, 0.971)
    shade[i] = ramp(t, 0.49, 0.86) * (1 - ramp(t, 0.86, 0.958))
    edge[i] = bell((t - 0.931) / 0.053) * (0.5 + 0.22 * x + 0.45 * y) - 0.75 * ramp(t, 0.964, 1)
    const angle = Math.atan2(y, x)
    crimp[i] =
      bell((t - 0.819) / 0.119) *
      (0.096 * Math.sin(11 * angle + t * 3) + 0.031 * Math.cos(17 * angle - t * 4))
    pixels[i * 4 + 3] = Math.min(255, (1 - t) * r * 255)
  }
  function paint(sink, force, tx, ty, flutter, hx, hy) {
    const arc = 4 * sink * (1 - sink),
      wrinkle = force * 1.65 + arc * 0.7
    const width = 1 / (0.42 + force * 0.73),
      amp = force * 5.7 * width
    for (let i = 0; i < size * size; i++) {
      const k = i << 2
      if (!pixels[k + 3]) continue
      const x = xx[i],
        y = yy[i]
      const dx = x - tx,
        dy = y - ty
      const q = ((dx * dx + dy * dy) * 33124 * width) | 0
      const touch = q < 65536 ? soft[q] * amp : 0
      const slope =
        raised[i] + (hollow[i] - raised[i]) * sink + crimp[i] * wrinkle + flutter * (1.9 - 3 * shade[i])
      const nx = x * slope - dx * touch * (1 - 0.48 * shade[i]) + hx
      const ny = y * slope - dy * touch * (1 - 0.48 * shade[i]) + hy
      const d = 255 / Math.sqrt(1 + nx * nx + ny * ny)
      const rgb = lookup[((256 + nx * d) | 0) + (((256 + ny * d) | 0) << 9)]
      const ao = sink * shade[i] * (0.29 - 0.17 * y - 0.095 * x) + 0.068 * touch
      const rim = edge[i] * (1 + 0.46 * sink)
      pixels[k] = (rgb & 255) * (1 - ao * 0.69) + rim * 101
      pixels[k + 1] = ((rgb >> 8) & 255) * (1 - ao * 1.34) + rim * 85 + sink * 11
      pixels[k + 2] = (rgb >> 16) * (1 - ao * 1.47) + rim * 43
    }
    ctx.putImageData(image, 0, 0)
    return canvas
  }
  return paint
}

export function create(e) {
  const { group, stamp, dot, grad, rad, vert, shadow, unshadow, scope, grain, clamp, fade, ramp } = e
  let sink = 0,
    ds = 0,
    buckled = false,
    wave = 0,
    v = 0,
    px = 0,
    py = 0,
    paint
  function contact(q) {
    const x = q.x - 500,
      y = q.y - 294
    const k = Math.min(1, 107 / (Math.hypot(x, y) + 0.01))
    px = (x * k) / 182
    py = (y * k) / 182
  }
  function seat() {
    shadow(12, 24, 27, '#53240665')
    dot(0, 11, 227, '#713513')
    unshadow()
    shadow(4, 9, 12, '#632d0b91')
    dot(0, 10, 225, '#683316')
    unshadow()
    dot(0, 14, 226, vert(-209, 239, '#8c603b', '#9b714d', '#825437'))
    dot(0, 10, 227, grad(-213, 36, 208, 62, '#c5a789', '#fff3da', '#c5a381', '#946747', '#cbab88'))
    dot(0, 8, 228, vert(122, 237, '#ebd5b5', '#b09070', '#8d6546'))
    dot(0, 3, 228, grad(-159, -140, 163, 166, '#fffbec', '#fff4da', '#e3c6a5', '#b2906c'))
    dot(0, 0, 227, grad(-135, -175, 155, 166, '#fffef6', '#fff7e8', '#f4e2c8', '#c9ab86'))
    dot(0, 0, 225, null, vert(-225, 225, '#ffffff', '#fff5d8aa', '#b1917144'), 2)
    dot(0, 0, 221, rad(-75, -130, 374, '#fffcf1', '#f8ebd5', '#ebd7be'))
    dot(0, 0, 219, null, vert(-220, 220, '#ffffffaf', '#fff6dc44', '#eed1ab'), 1.5)
    // Recessed, rounded flutes in the porcelain rim.
    const under = vert(-216, 216, '#fffefa', '#fff2d6')
    const over = vert(-216, 216, '#ceb795', '#d6b994', '#c5a98b')
    for (let i = 0; i < 112; i++) {
      const theta = (i * Math.PI) / 56
      const x = Math.sin(theta),
        y = -Math.cos(theta)
      const mark = i % 28 === 0 ? 5.4 : 2.8
      for (let j = 0; j < 2; j++) {
        e.line(
          x * (208 - mark) - 0.45 * j,
          y * (208 - mark) - 0.92 * j,
          x * (208 + mark) - 0.45 * j,
          y * (208 + mark) - 0.92 * j,
          j === 0 ? under : over,
          i % 28 === 0 ? 2.4 : 1.35,
        )
      }
    }
    shadow(2, 3, 5, '#783c1936')
    dot(0, 0, 198, '#fff6dc')
    unshadow()
    dot(0, 0, 198, grad(-134, -145, 149, 136, '#b59671', '#e6ceb2', '#fff9e8'))
    dot(0, 0, 196, grad(-124, -154, 130, 168, '#775030', '#ae845f', '#eccea4', '#fcf4e3'))
    dot(0, 1, 192, vert(-190, 195, '#42210f', '#8a4c22', '#e39960', '#f4c389'))
    dot(0, 2, 189, vert(-187, 190, '#60280d', '#bd4717', '#cc4810', '#9b340f'))
    dot(0, 1, 186, grad(-114, -144, 122, 138, '#bc4c16', '#ff7829', '#ff9f4e', '#91350e'))
    dot(0, 0, 183, vert(-186, 185, '#862b0c', '#b83e0e', '#ff9442'))
    scope(() => {
      dot(0, 0, 228)
      e.c.clip()
      grain(-230, -230, 460, 460, 0.102, 0.46)
    })
  }
  return control(e, {
    k: 16,
    damp: 0.84,
    reset(p) {
      buckled = p > 0.5
      sink = +buckled
      ds = wave = v = px = py = 0
    },
    grab(q, d, sound) {
      contact(q)
      sound('touch', 0.5, 1, 6)
    },
    drag(d, q, x, y) {
      contact(q)
      const travel = clamp((Math.abs(y) + Math.abs(x) * 0.32) / 154)
      return d.start + (1 - d.was - d.start) * travel
    },
    release(d) {
      return e.pos + clamp(e.velocity * 0.028, -0.13, 0.13) > 0.5
    },
    tick(h, p, sound) {
      const next = p > (buckled ? 0.405 : 0.595)
      if (next !== buckled) {
        buckled = next
        v += next ? 4.4 : -4.4
        sound(next ? 'on' : 'off', 0.9, 1, next ? [9, 26, 15] : 11)
      }
      // Hysteresis keeps a held dome stable around the tipping point.
      ds += ((+buckled - sink) * 1936 - ds * 53) * h
      sink += ds * h
      v += (-1160 * wave - 13 * v) * h
      wave += v * h
    },
    level: () => 0.62 * clamp(sink) + 0.38 * e.pos,
    moving: () => Math.abs(v) + Math.abs(wave) + Math.abs(ds) + Math.abs(sink - +buckled) > 0.0008,
    land(p, sound) {
      sound('settle', 0.32, p ? 0.92 : 1.08)
    },
    draw(pos) {
      if (!paint) paint = membrane(e)
      const press = e.press,
        load = clamp((1 - clamp(sink)) * pos + clamp(sink) * (1 - pos))
      const force = e.motion.matches ? 0 : clamp(press * 0.24 + (press * 0.59 + 0.41) * load * 1.23)
      const t = clamp(sink, -0.09, 1.09)
      const skin = paint(t, force, px, py, wave, e.hoverX * -0.035, e.hoverY * -0.035)
      group(500, 294, () => {
        stamp('porcelain', -302, -283, 608, 588, seat)
        fade(clamp(t), () =>
          dot(0, 0, 193, null, rad(0, 0, 201, '#ff730000', [0.91, '#ff670060'], '#f8680000'), 14),
        )
        const radius = 182 + 0.9 * press + wave * 7
        e.c.drawImage(skin, -radius, -radius, radius * 2, radius * 2)
        stamp('frost', -184, -184, 368, 368, () => {
          dot(0, 0, 181)
          e.c.clip()
          grain(-183, -183, 366, 366, 0.048, 0.48)
        })
      })
    },
  })
}
