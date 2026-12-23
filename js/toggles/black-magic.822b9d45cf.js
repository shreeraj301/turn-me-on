// Black Magic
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
    sound: true,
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
    pointOver(q) {
      m.watch?.(q)
    },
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
export const spec = specimen('black-magic', 'Magic', 'magnet', ['dce0e3', '10151d', '495864', '53658323'])
// The surface is stored in material coordinates. Each column is projected
// towards the camera from the front contact line, hiding the far sides.
function bath(e) {
  const { clamp, ramp, buffer } = e
  const scale = 1.25,
    w = 320,
    h = 350,
    R = 125
  const img = buffer(w, h),
    ctx = img.getContext('2d')
  const frame = ctx.createImageData(w, h),
    rgba = new Uint32Array(frame.data.buffer)
  const a = () => new Float32Array(w * w)
  const lower = a(),
    height = a(),
    gx = a(),
    gy = a(),
    fx = a(),
    fy = a(),
    span = new Int16Array(w)
  const light = new Uint32Array(512 * 512)
  const sq = (x) => x * x
  const bell = (x) => Math.exp(-x * x)
  // A broad overhead diffuser, its seam, a narrow strip and a dark flag.
  // Index the studio by half vector, so the lights stay fixed in the room.
  for (let i = 0; i < light.length; i++) {
    const x = ((i % 512) - 256) / 255,
      y = ((i >> 9) - 256) / 255
    const r = Math.sqrt(x * x + y * y)
    const u = 0.85 * x - 0.527 * y,
      v = 0.527 * x + 0.85 * y + 0.689 - 0.53 * u * u
    const window = bell((u + 0.042) / 0.41)
    const key =
      window * (98 * bell(v / 0.11) + 155 * bell((v + 0.028) / 0.046) + 97 * bell((v - 0.06) / 0.015))
    const strip = bell((x - 0.698 + 0.56 * sq(y + 0.08)) / 0.029) * bell((y + 0.1) / 0.46)
    const rim = bell((r - 0.829) / 0.047) * (0.4 + 0.6 * bell((x + 0.5) / 0.39))
    const horizon = bell((y - 0.61 + 0.45 * x * x) / 0.069) * bell((x - 0.18) / 0.56)
    const b =
      3 +
      key +
      53 * bell((y + 0.52 + 0.12 * x - 0.64 * x * x) / 0.095) * bell((x + 0.25) / 0.55) +
      strip * 170 +
      rim * 82 +
      65 * horizon +
      22 * bell((v + 0.07) / 0.28) * window +
      65 * bell((x + 0.78 - 0.6 * y * y) / 0.023) * bell(y / 0.37) +
      22 * bell((r - 0.924) / 0.09)
    light[i] =
      (255 << 24) |
      (Math.min(255, b * 1.09 + 6) << 16) |
      (Math.min(255, b * 1.033 + 2) << 8) |
      Math.min(255, b)
  }
  // A triangular lattice. Each rounded cusp and its skirt contribute to
  // the same height field, including the saddles between neighbours.
  const pitch = 37
  for (let j = -4; j <= 4; j++)
    for (let k = -4; k <= 4; k++) {
      let u = (k + 0.5 * (j & 1)) * pitch,
        v = j * pitch * 0.866
      let x = u * 0.986 - v * 0.167 + 2,
        y = v * 0.986 + u * 0.167 - 1
      let r = Math.hypot(x, y)
      if (r > 118) continue
      let amp = (73 - 16 * sq(r / R)) * (1 + 0.037 * Math.sin(k * 12 + j * 7))
      for (
        let ix = Math.max(0, Math.floor((x - 36) * scale + w / 2));
        ix < Math.min(w, (x + 36) * scale + w / 2);
        ix++
      )
        for (
          let iy = Math.max(0, Math.floor((y - 36) * scale + w / 2));
          iy < Math.min(w, (y + 36) * scale + w / 2);
          iy++
        ) {
          const d = Math.sqrt(sq((ix - w / 2) / scale - x) + sq((iy - w / 2) / scale - y) + 1.05)
          height[ix * w + iy] += amp * Math.exp(-0.06 * d - 0.002 * d * d)
        }
    }
  for (let ix = 0; ix < w; ix++)
    for (let iy = 0; iy < w; iy++) {
      const x = (ix - w / 2) / scale,
        y = (iy - w / 2) / scale,
        t = Math.sqrt(x * x + y * y) / R
      if (t >= 1) continue
      const i = ix * w + iy,
        core = Math.sqrt(1 - t * t)
      lower[i] = 65 * core * (1 - 0.19 * t * t + 0.032 * Math.cos(x * 0.048 + y * 0.031))
      height[i] = (height[i] - 9) * ramp(1 - t, 0, 0.13)
      span[ix] = iy - w / 2
    }
  for (let i = w; i < w * w - w; i++) {
    gx[i] = (lower[i + w] - lower[i - w]) * 0.5 * scale
    gy[i] = (lower[i + 1] - lower[i - 1]) * 0.5 * scale
    fx[i] = (height[i + w] - height[i - w]) * 0.5 * scale
    fy[i] = (height[i + 1] - height[i - 1]) * 0.5 * scale
  }
  // The near-field falloff and its derivative also deform the normals.
  const influence = new Float32Array(32768)
  for (let i = 0; i < influence.length; i++) influence[i] = Math.exp(-i / 2850)
  function render(field, px, py, pull, lean, squash) {
    // With the magnet let go, a nearby pointer lifts the pool as one smooth swell.
    const tip = 0.56 * clamp(field * 1.6)
    rgba.fill(0)
    const base = 1 - 0.31 * field - 0.12 * squash
    const surface = 0.86,
      tilt = 0.51
    for (let ix = 1; ix < w - 1; ix++) {
      let top = h
      const x = (ix - w / 2) / scale - px,
        xx = x * x
      const len = span[ix]
      for (let iy = w / 2 + len; iy >= w / 2 - len; iy--) {
        const i = ix * w + iy
        if (!len) break
        const y = (iy - w / 2) / scale - py
        const d = (xx + y * y) | 0
        const near = d < 32768 ? pull * influence[d] : 0
        const f = field + near * tip
        const z = (base + near * 0.38) * lower[i] + height[i] * f
        const extra = near * (lower[i] * 0.38 + height[i] * tip)
        const t = surface * (iy - w / 2) + h / 2 + 13 * scale - tilt * scale * z
        const stop = Math.max(0, (t + 0.5) | 0)
        if (stop >= top) continue
        let dx = gx[i] * (base + near * 0.38) + fx[i] * f - (x * extra) / 1425 + lean * 0.13
        let dy = gy[i] * (base + near * 0.38) + fy[i] * f - (y * extra) / 1425
        const inv = 255 / Math.sqrt(1 + dx * dx + dy * dy)
        const col = light[((256 - dx * inv) | 0) + (((256 - (dy * surface + tilt) * inv) | 0) << 9)]
        if (top === h) top = stop + 1
        for (let row = top - 1; row >= stop; row--) {
          rgba[row * w + ix] = col
        }
        top = stop
      }
    }
    ctx.putImageData(frame, 0, 0)
    return img
  }
  return render
}

export function create(e) {
  const {
    stamp,
    group,
    scope,
    fade,
    box,
    dot,
    glow,
    grad,
    vert,
    rad,
    oval,
    shadow,
    unshadow,
    track,
    grain,
    clamp,
    ramp,
    abs,
  } = e
  const field = spring(19, 0.64),
    pull = spring(23, 0.72)
  const trails = [spring(6, 0.93), spring(8, 0.93), spring(10, 0.93), spring(12, 0.93)]
  let crackle = 0,
    render,
    pointerX = 0,
    pointerY = 0,
    reachX = 0,
    reachY = 0
  function vessel() {
    const shell = (r, y, paint) => box(-217 - r, y - r, 434 + 2 * r, 2 * r, r, paint)
    shadow(12, 19, 28, '#131d2e55')
    shell(159, 6, '#434c59')
    unshadow()
    shadow(3, 6, 7, '#08162780')
    shell(160, 4, '#48525e')
    unshadow()
    shell(161, 2, vert(-160, 163, '#f8fcff', '#858e99', '#313a44', '#8d98a4', '#404850'))
    const metal = grad(
      -362,
      -88,
      370,
      63,
      '#79808a',
      '#fafcff',
      '#78828f',
      '#edf4f9',
      '#525b63',
      '#fdfefe',
      '#90969c',
    )
    shell(161, -2, metal)
    shell(159, -2, vert(-162, 157, '#ffffff', '#e6ecf1', '#bac1ca', '#687482', '#f8ffff'))
    shell(
      157,
      -2,
      grad(-330, -111, 329, 110, '#6b7988', '#f6faff', '#dce3ea', '#818893', '#fff', '#758697'),
    )
    shell(155, -2, grad(-194, -153, 121, 142, '#fff', '#d6dce1', '#adb4bf', '#f4f7f9', '#919aa4'))
    shell(153, -2, grad(-310, 0, 310, 60, '#536173', '#ffffff', '#929dad', '#eaf1f4', '#eff7ff', '#7c838c'))
    shell(152, -2, vert(-154, 153, '#f7fcff', '#fff', '#b3c2cd'))
    shell(150, -2, vert(-152, 149, '#99a1a9', '#eceff5', '#fbffff'))
    shell(148, -2, vert(-152, 149, '#222936', '#67717f', '#424b58', '#dee7f1'))
    shell(144, 0, vert(-144, 144, '#323945', '#acb6c0', '#edf2f6'))
    shell(140, 1, grad(-287, -129, 225, 143, '#a9b3bf', '#f1f5f6', '#c8d1da', '#9da9b7'))
    scope(() => {
      box(-357, -139, 714, 280, 140)
      e.c.clip()
      glow(-112, -11, 390, '#ffffff94', 0.65)
      glow(120, 122, 359, '#f9ffff9c', 0.38)
      track(-357, -139, 714, 280, 140, 38, 8, 23, '#0b192980')
      track(-357, -139, 714, 280, 140, 7, 1, 4, '#1219297a')
    })
    scope(() => {
      box(-378, -163, 756, 322, 161)
      e.c.clip()
      grain(-380, -166, 760, 332, 0.12, 0.56)
    })
  }
  return control(e, {
    distance: 426,
    k: 12.45,
    damp: 0.79,
    follow: 15,
    watch(q) {
      pointerX = q.x - 500
      pointerY = q.y - 297
    },
    grab(q, d, sound) {
      pointerX = q.x - 500
      pointerY = q.y - 297
      sound('touch', 0.45, 1, [4, 18, 4, 14, 4, 11, 4], (e.pos - 0.5) * 0.6)
    },
    land(p, k, sound) {
      sound(p ? 'on' : 'off', 0.5 + 0.5 * k, 1, 14, p ? 0.3 : -0.3)
    },
    hum(dt, p) {
      const f = clamp(field.x + pull.x * 0.35),
        rate = abs(field.v) + abs(pull.v) * 0.35
      if (rate > 0.25 && f > 0.3) crackle += dt * (6 + 26 * Math.min(1, rate * 0.2 + abs(e.velocity) * 0.2))
      while (crackle > 1) {
        crackle -= 1 + Math.random() * 0.7
        e.effects.foley(
          'black-magic',
          'prick',
          0.12 + 0.3 * f * Math.random(),
          (p - 0.5) * 0.6 + (Math.random() - 0.5) * 0.4,
          0.8 + 0.6 * Math.random(),
          0,
        )
      }
      const m = Math.min(1, abs(e.velocity) * 0.3)
      if (m > 0.02) e.effects.drone('black-magic', 'ooze', 0.42 * m, 0.7 + 0.35 * m, (p - 0.5) * 0.6)
    },
    reset(p) {
      field.reset(0.86 * (1 - p))
      pull.reset()
      crackle = reachX = reachY = 0
      for (const a of trails) a.reset(p)
    },
    tick(h, p, { stretch }) {
      const x = pointerX - (426 * p - 213),
        y = pointerY * 1.1
      const dist = Math.hypot(x, y),
        factor = Math.min(1, 95 / (dist + 0.001))
      const follow = 1 - Math.exp(-h * 26)
      reachX += (x * factor - reachX) * follow
      reachY += (y * factor - reachY) * follow
      pull.step(h, e.hover * (1 - ramp(dist, 102, 245)))
      field.step(h, clamp(0.86 * (1 - p) + e.press * 0.32 + abs(stretch) * 0.65))
      for (const a of trails) a.step(h, p)
    },
    moving: () => !!(field.v || pull.v || trails.some((t) => t.v)),
    draw(p, { stretch, impact, y }) {
      if (!render) render = bath(e)
      stamp('vessel', -449, -216, 898, 468, vessel)
      const x = p * 426 - 213,
        cy = 4 + y * 8,
        f = clamp(field.x),
        near = clamp(pull.x)
      const sx = 1 - 0.055 * f + 0.16 * abs(stretch) - 0.21 * impact + 0.026 * e.press
      const sy = 1 - 0.05 * f - 0.12 * abs(stretch) + 0.15 * impact
      const layer = render(f, reachX, reachY, near, stretch, e.press)
      scope(() => {
        box(-357, -139, 714, 280, 140)
        e.c.clip()
        fade(p, () =>
          box(-358, -140, 716, 282, 141, grad(-140, -190, 138, 176, '#0b131fa6', '#4050688c', '#152539b0')),
        )
        const length = (trails[0].x - p) * 426
        if (abs(length) > 20) {
          group(
            x,
            cy,
            () => {
              const l = abs(length)
              fade(0.68 * ramp(l, 20, 185), () => {
                oval(
                  l * 0.48,
                  9,
                  l * 0.58,
                  76,
                  vert(-68, 85, '#26364808', '#1d2b3f55', '#53657950', '#111b2e50', '#ffffff40'),
                )
                oval(l * 0.46, 11, l * 0.6, 62, null, vert(-52, 76, '#16263755', '#fff0', '#ffffff94'), 1.2)
              })
            },
            0,
            Math.sign(length),
            1,
          )
        }
        glow(x + 17, cy + 26, 190, '#11182998', 0.81)
        glow(x + 6, cy + 17, 148, '#081225e6', 0.86)
        group(
          x + reachX * near * 0.07,
          cy + reachY * near * 0.066,
          () => {
            // A compressed return of the liquid on the curved lower wall.
            group(
              0,
              17,
              () => {
                dot(
                  0,
                  0,
                  143,
                  rad(0, 0, 143, '#040b14b3', [0.82, '#040a17be'], [0.9, '#040a1770'], '#040a1700'),
                )
                fade(0.145, () => e.c.drawImage(layer, -139, -148, 278, 296))
              },
              0,
              1,
              -0.88,
            )
            stamp('wet contact', -164, -142, 328, 307, () => {
              shadow(4, 6, 9, '#060d1bb0')
              oval(0, 13, 127, 107, '#131b28')
              unshadow()
            })
            oval(0, 11, 128, 110, rad(0, 24, 135, '#090c12', '#151926', '#111722', '#7c8a98'))
            oval(0, 12, 126, 109, null, vert(-94, 119, '#080915', '#151823', '#f0fcff'), 1.6)
            e.c.drawImage(layer, -128, -140, 256, 280)
            oval(0, 13, 124, 107, null, vert(-88, 120, '#07091000', '#0b0d1400', '#161b25ce'), 2)
          },
          stretch * 0.051,
          sx,
          sy,
        )
        trails.forEach((t, i) => {
          const dx = (t.x - p) * 426
          const r = [4, 7, 3, 10][i] * ramp(abs(dx), 100, 176)
          if (r < 0.05) return
          const tx = x + dx,
            ty = [29, -19, -44, 12][i]
          glow(tx + 2, ty + r * 0.64, r * 1.75, '#0a0e1dd9', 0.77)
          oval(
            tx,
            ty,
            r * 1.24,
            r,
            rad(
              tx - r * 0.43,
              ty - r * 0.59,
              r * 1.64,
              '#e6f6ff',
              '#283240',
              '#05070c',
              '#080b12',
              '#748495',
            ),
          )
        })
      })
    },
  })
}
