// Turns the photos in assets/stickers into paper prints for the home page pile:
// torn edges with a white core, paper grain, masking tape and soft shadows.
// Run it after adding or changing a photo:  node scripts/scrapbook.mjs
import { mkdir } from 'node:fs/promises'
import sharp from 'sharp'

const SRC = 'assets/stickers'
const OUT = 'assets/scrapbook'
// Every picture has this much empty space around the print, for shadow and tape.
// The pile's --grow must match: 1 + 2 * ROOM.
const ROOM = 0.14

// torn: which sides are ripped. on: a sheet lying under the photo. tape: [x, y, length, angle],
// where x and y are the middle of the strip as a share of the print.
const prints = {
  'bus-stop': { on: { face: 'notebook', turn: 3.2, torn: 'b', out: 0.06 }, tape: [[0.5, 0, 0.42, -4]] },
  emirates: { on: { face: 'kraft', turn: 1.6, torn: 'tb', out: 0.045 }, tape: [[0.03, 0.05, 0.17, -47], [0.97, 0.05, 0.17, 44]] },
  dog: { torn: 'b', on: { face: 'kraft', turn: -3, torn: 'tr', out: 0.06 }, tape: [[0.3, 0, 0.36, 5]] },
  bag: { clear: true, tape: [[0.52, 0, 0.36, 3]] },
  'puff-puff': { on: { face: 'notebook', turn: -2.4, torn: 'r', out: 0.055 }, tape: [[0.22, 0, 0.26, -6]] },
  'ice-cream': { tape: [[0.5, 0, 0.44, 2]] },
  chisom: { polaroid: true, tape: [[0.5, 0, 0.3, -2]] },
  meal: { torn: 'l', crease: true },
  bracelets: { torn: 'br', clear: true, tape: [[0.2, 0.03, 0.34, -38]] },
}

const clamp = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v
const mix = (a, b, t) => a + (b - a) * t
const ease = t => t * t * (3 - 2 * t)
const hash = (x, y, s) => {
  let h = Math.imul(x, 374761393) ^ Math.imul(y, 668265263) ^ Math.imul(s, 1274126177)
  h = Math.imul(h ^ (h >>> 13), 1103515245)
  return ((h ^ (h >>> 16)) >>> 0) / 4294967295
}
/** Smooth random hills between 0 and 1. */
function noise(x, y, s) {
  const xi = Math.floor(x), yi = Math.floor(y), u = ease(x - xi), v = ease(y - yi)
  return mix(mix(hash(xi, yi, s), hash(xi + 1, yi, s), u), mix(hash(xi, yi + 1, s), hash(xi + 1, yi + 1, s), u), v)
}
const fbm = (x, y, s) => noise(x, y, s) * 0.55 + noise(x * 2.1, y * 2.1, s + 1) * 0.28 + noise(x * 4.3, y * 4.3, s + 2) * 0.17

function blur(src, w, h, radius) {
  let a = src, b = new Float32Array(src.length)
  const r = Math.max(1, Math.round(radius)), n = r * 2 + 1
  for (let pass = 0; pass < 3; pass++) {
    for (const [len, lines, step, jump] of [[w, h, 1, w], [h, w, w, 1]]) {
      for (let l = 0; l < lines; l++) {
        let sum = 0
        const at = i => i < 0 || i >= len ? 0 : a[l * jump + i * step]
        for (let i = -r; i <= r; i++) sum += at(i)
        for (let i = 0; i < len; i++) { b[l * jump + i * step] = sum / n; sum += at(i + r + 1) - at(i - r) }
      }
      ;[a, b] = [b, a === src ? new Float32Array(src.length) : a]
    }
  }
  return a
}

async function make(name, look, seed) {
  const photo = await sharp(`${SRC}/${name}.webp`).removeAlpha().raw().toBuffer({ resolveWithObject: true })
  const pw = photo.info.width, ph = photo.info.height
  const b = Math.round(pw * (look.polaroid ? 0.055 : 0.042))
  const foot = look.polaroid ? Math.round(pw * 0.2) : b
  const tornSide = s => look.torn?.includes(s) ? Math.round(pw * 0.028) : 0
  const pad = { l: b + tornSide('l'), r: b + tornSide('r'), t: b, b: foot + tornSide('b') }
  const w = pw + pad.l + pad.r, h = ph + pad.t + pad.b
  const m = Math.round(w * ROOM), W = w + m * 2, H = h + m * 2
  const k = pw / 460 // keep grain and rips the same size on every print
  const rgb = [0, 1, 2].map(() => new Float32Array(W * H))
  const alpha = new Float32Array(W * H)

  const over = (i, c, a) => {
    const under = alpha[i], out = a + under * (1 - a)
    if (out <= 0) return
    for (let j = 0; j < 3; j++) rgb[j][i] = (c[j] * a + rgb[j][i] * under * (1 - a)) / out
    alpha[i] = out
  }
  function shade(mask, dx, dy, radius, strength, s) {
    const soft = blur(mask, W, H, radius)
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const sx = x - Math.round(dx), sy = y - Math.round(dy)
      if (sx < 0 || sy < 0 || sx >= W || sy >= H) continue
      // Paper never lies quite flat, so the shadow is deeper in some places.
      const lift = 0.45 + 1.1 * noise(x / (W * 0.42), y / (H * 0.42), s)
      const a = soft[sy * W + sx] * strength * lift
      if (a > 0.002) over(y * W + x, [24, 18, 12], clamp(a))
    }
  }

  function sheet({ sw, sh, turn = 0, torn = '', face, s, crease }) {
    const cx = W / 2, cy = H / 2, ca = Math.cos(turn * Math.PI / 180), sa = Math.sin(turn * Math.PI / 180)
    const mask = new Float32Array(W * H), top = new Float32Array(W * H), us = new Float32Array(W * H), vs = new Float32Array(W * H)
    const sides = ['t', 'r', 'b', 'l']
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const i = y * W + x, X = x - cx, Y = y - cy
      const u = X * ca + Y * sa + sw / 2, v = -X * sa + Y * ca + sh / 2
      us[i] = u; vs[i] = v
      const far = [v, sw - u, sh - v, u], along = [u, v, u, v]
      let d = 1e9, f = 1e9
      for (let e = 0; e < 4; e++) {
        if (far[e] > 60 * k) { d = Math.min(d, far[e]); f = Math.min(f, far[e]); continue }
        const t = along[e] / k, q = s + e * 11
        if (torn.includes(sides[e])) {
          // A long wander, some shorter bites, then loose fibres.
          const rip = (fbm(t / 95, 1, q) * 17 + noise(t / 21, 5, q) * 5.5 + noise(t / 6, 9, q) * 2 + noise(x / 1.7, y / 1.7, q) * 1.8) * k
          const lip = (1.5 + 11 * noise(t / 34, 3, q + 4) ** 2 + noise(t / 7, 2, q + 5) * 2.2 + noise(x / 2, y / 2, q + 6) * 1.6) * k
          d = Math.min(d, far[e] - rip); f = Math.min(f, far[e] - rip - lip)
        }
        else {
          const wear = noise(t / 130, 4, q) * 1.1 + noise(t / 9, 4, q) * 0.35
          d = Math.min(d, far[e] - wear); f = Math.min(f, far[e] - wear)
        }
      }
      // Corners get knocked soft.
      const r = 3.2 * k, qx = Math.max(r - Math.min(u, sw - u), 0), qy = Math.max(r - Math.min(v, sh - v), 0)
      if (qx && qy) { const c = r - Math.hypot(qx, qy); d = Math.min(d, c); f = Math.min(f, c) }
      mask[i] = clamp(d + 0.5); top[i] = clamp(f / 1.3 + 0.5)
    }
    shade(mask, 1.5 * k, 2.5 * k, 2.2 * k, 0.3, s + 70)
    shade(mask, 5 * k, 11 * k, 11 * k, 0.26, s + 71)
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const i = y * W + x
      if (!mask[i]) continue
      const u = us[i], v = vs[i]
      const grain = (noise(x / 1.3 + 0.8, y / 1.3 + 0.8, s + 30) - noise(x / 1.3, y / 1.3, s + 30)) * 9 + (fbm(x / (26 * k), y / (26 * k), s + 31) - 0.5) * 9
      const c = face(u, v, x, y, grain)
      if (crease) {
        const line = v - sh * 0.36 - u * 0.05 - (noise(u / (40 * k), 1, s + 40) - 0.5) * 5 * k
        const worn = noise(u / (9 * k), 2, s + 41)
        const g = Math.exp(-((line / (1.1 * k)) ** 2)) * 46 * worn - Math.exp(-(((line - 3 * k) / (3.5 * k)) ** 2)) * 20 + Math.exp(-(((line + 5 * k) / (6 * k)) ** 2)) * 8
        for (let j = 0; j < 3; j++) c[j] += g
      }
      const fibre = 238 + (noise(x / 2.4, y / 1.4, s + 50) - 0.5) * 26 + grain
      const core = [fibre, fibre - 3, fibre - 9]
      over(i, core.map((q, j) => clamp(mix(q, c[j], top[i]), 0, 255)), mask[i])
    }
  }

  function strip([tx, ty, length, turn], s) {
    const cx = m + w * tx, cy = m + h * ty + (Math.abs(turn) > 20 ? 0 : 3 * k), len = w * length, wide = (look.clear ? 40 : 46) * k * (look.polaroid ? 1.05 : 1)
    const ca = Math.cos(turn * Math.PI / 180), sa = Math.sin(turn * Math.PI / 180)
    const mask = new Float32Array(W * H)
    const local = (x, y) => [(x - cx) * ca + (y - cy) * sa + len / 2, -(x - cx) * sa + (y - cy) * ca + wide / 2]
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const [u, v] = local(x, y)
      if (u < -4 || v < -4 || u > len + 4 || v > wide + 4) continue
      const end = q => look.clear
        ? Math.abs(((v / (4.4 * k)) % 1) - 0.5) * 4.4 * k
        : (fbm(v / (15 * k), 1, s + q) * 13 + noise(v / (2.6 * k), 1, s + q + 3) * 2.6) * k
      const side = q => noise(u / (60 * k), 1, s + q) * 1.3
      mask[y * W + x] = clamp(Math.min(u - end(1), len - u - end(2), v - side(3), wide - v - side(4)) + 0.5)
    }
    shade(mask, 0.8 * k, 1.6 * k, 1.8 * k, look.clear ? 0.12 : 0.2, s + 9)
    // Two or three wrinkles where it didn't go down flat.
    const folds = [0, 1, 2].map(n => ({ at: len * (0.2 + 0.28 * n + 0.14 * hash(n, 1, s)), lean: (hash(n, 2, s) - 0.5) * 1.1, deep: hash(n, 3, s) }))
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const i = y * W + x
      if (!mask[i]) continue
      const [u, v] = local(x, y)
      let relief = 0
      for (const f of folds) {
        const d = (u - f.at - (v - wide / 2) * f.lean - (noise(v / (9 * k), 1, s + 20) - 0.5) * 4 * k) / k
        relief += (Math.exp(-((d / 1.2) ** 2)) - 0.8 * Math.exp(-(((d - 2.6) / 1.9) ** 2))) * f.deep
      }
      const had = alpha[i], under = rgb.map(q => q[i])
      let c, a
      if (look.clear) {
        // Old sticky tape: almost see-through, slightly yellow, shiny in patches.
        const shine = clamp(noise(u / (70 * k), v / (26 * k), s + 12) - 0.45) * 75
        c = under.map((q, j) => mix(q, [240, 231, 200][j], 0.27) + shine + relief * 34)
        a = had > 0.9 ? 1 : 0.4
        if (had <= 0.9) c = [236 + relief * 16, 227 + relief * 16, 198 + relief * 16]
      }
      else {
        const crepe = (noise(u / (1.5 * k), v / (13 * k), s + 13) - 0.5) * 15 + (fbm(u / (24 * k), v / (24 * k), s + 14) - 0.5) * 15 + relief * 21
        const tone = [226, 209, 170]
        // What's underneath shows through, darker.
        c = tone.map((q, j) => mix(q, q * under[j] / 255, 0.42 * had) + crepe)
        a = 0.93
      }
      over(i, c.map(q => clamp(q, 0, 255)), a * mask[i])
    }
  }

  const kraft = (u, v, x, y, g) => {
    const cloud = (fbm(x / (60 * k), y / (18 * k), seed + 200) - 0.5) * 26
    const thread = noise(u / (17 * k), v / (1.3 * k), seed + 201), fleck = thread > 0.83 ? 20 : thread < 0.15 ? -20 : 0
    return [189, 152, 109].map(q => q + cloud + fleck + g * 1.3)
  }
  const notebook = (u, v, x, y, g) => {
    const gap = 25 * k, line = Math.abs(((v + gap * 0.4) % gap) - gap / 2) / k
    const ink = clamp(1.25 - line) * (0.3 + 0.35 * noise(u / (7 * k), v / gap, seed + 210))
    const rule = clamp(1.4 - Math.abs(u - 30 * k) / k) * 0.42
    const age = fbm(u / (120 * k), v / (120 * k), seed + 211) * 9
    return [243 - age * 0.6, 238 - age, 222 - age * 1.7].map((q, j) => mix(mix(q, [112, 143, 176][j], ink), [198, 104, 98][j], rule) + g * 0.8)
  }
  const print = (u, v, x, y, g) => {
    const px = u - pad.l, py = v - pad.t
    const paper = [250, 248, 242].map(q => q - 3 + g * 0.55)
    const inside = clamp(Math.min(px, pw - px, py, ph - py) + 0.5)
    if (!inside) return paper
    const fx = clamp(px, 0, pw - 1.001), fy = clamp(py, 0, ph - 1.001), ix = Math.floor(fx), iy = Math.floor(fy)
    return paper.map((q, j) => {
      const at = (dx, dy) => photo.data[(Math.min(iy + dy, ph - 1) * pw + Math.min(ix + dx, pw - 1)) * 3 + j]
      return mix(q, mix(mix(at(0, 0), at(1, 0), fx - ix), mix(at(0, 1), at(1, 1), fx - ix), fy - iy), inside)
    })
  }

  if (look.on) {
    const out = look.on.out * w
    sheet({ sw: w + out * 2, sh: h + out * 2, turn: look.on.turn, torn: look.on.torn, face: look.on.face === 'kraft' ? kraft : notebook, s: seed + 100 })
  }
  sheet({ sw: w, sh: h, torn: look.torn, face: print, s: seed, crease: look.crease })
  look.tape?.forEach((t, i) => strip(t, seed + 300 + i * 40))

  const out = Buffer.alloc(W * H * 4)
  for (let i = 0; i < W * H; i++) {
    for (let j = 0; j < 3; j++) out[i * 4 + j] = clamp(rgb[j][i], 0, 255)
    out[i * 4 + 3] = clamp(alpha[i]) * 255
  }
  const { size } = await sharp(out, { raw: { width: W, height: H, channels: 4 } }).webp({ quality: 84, alphaQuality: 90, effort: 6 }).toFile(`${OUT}/${name}.webp`)
  console.log(name, `${W}x${H}`, `${Math.round(size / 1024)} KB`)
}

await mkdir(OUT, { recursive: true })
await Promise.all(Object.entries(prints).map(([name, look], i) => make(name, look, 1000 + i * 977)))
