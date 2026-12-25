<script setup lang="ts">
// A desk of things to throw around: photo prints and a few small
// stickers. To add a photo, put it in assets/stickers, give it a line in
// scripts/scrapbook.mjs, run that, then give it a line here.
const sound = useSound()

const files = import.meta.glob<string>(['~/assets/scrapbook/*.webp', '~/assets/stickers/*.svg'], { eager: true, import: 'default', query: '?url' })
const file = (name: string) => Object.entries(files).find(([path]) => path.split('/').pop()!.startsWith(`${name}.`))?.[1] ?? ''

type Kind = 'polaroid' | 'print' | 'mark'
type Spot = [x: number, y: number, width: number]
// Spots are the middle of each piece, in % of the desk, then its width in px.
// Later lines lie on top of earlier ones.
const pieces: { file: string, kind: Kind, label: string, turn: number, desk: Spot, phone: Spot }[] = [
  { file: 'bus-stop', kind: 'print', label: 'Bus stop in Enfield', turn: -11, desk: [9, 40, 164], phone: [13, 50, 86] },
  { file: 'emirates', kind: 'print', label: 'Emirates Stadium', turn: 5, desk: [27, 27, 352], phone: [35, 11, 190] },
  { file: 'dog', kind: 'print', label: 'A sleeping dog', turn: 9, desk: [16, 77, 190], phone: [21, 70, 112] },
  { file: 'bag', kind: 'print', label: 'Bag with a cherry charm', turn: -9, desk: [91, 72, 166], phone: [21, 88, 86] },
  { file: 'puff-puff', kind: 'print', label: 'Puff puff', turn: -7, desk: [65, 80, 244], phone: [73, 86, 146] },
  { file: 'ice-cream', kind: 'print', label: 'Ice cream in a waffle cone', turn: 12, desk: [64, 28, 162], phone: [84, 17, 88] },
  { file: 'chisom', kind: 'polaroid', label: 'Me, in front of my books', turn: -6, desk: [46, 50, 296], phone: [43, 38, 168] },
  { file: 'meal', kind: 'print', label: 'Burger, fries and a shake', turn: 8, desk: [79, 47, 198], phone: [82, 44, 102] },
  { file: 'bracelets', kind: 'print', label: 'Bead bracelets', turn: -14, desk: [32, 81, 176], phone: [55, 67, 104] },
  { file: 'claude', kind: 'mark', label: 'Claude', turn: -8, desk: [9, 11, 74], phone: [9, 29, 46] },
  { file: 'figma', kind: 'mark', label: 'Figma', turn: 14, desk: [49, 10, 54], phone: [66, 5, 30] },
  { file: 'nigeria', kind: 'mark', label: 'Nigerian flag', turn: 9, desk: [90, 17, 104], phone: [88, 65, 52] },
  { file: 'chatgpt', kind: 'mark', label: 'ChatGPT', turn: 7, desk: [49, 91, 66], phone: [45, 94, 40] },
]
// Nobody drops a stack of prints the same way twice: every toss lands a little differently.
const luck = ref(pieces.map((_, i) => ({ x: 0, y: 0, turn: 0, over: i, wait: i * 45 })))
const roll = (most: number) => (Math.random() * 2 - 1) * most
const reshuffle = () => {
  luck.value = pieces.map((p, i) => ({
    x: roll(3.5),
    y: roll(4),
    turn: roll(p.kind === 'polaroid' ? 6 : 11),
    // The photos overlap in a new order, but nothing lands on my face. Logos go on top.
    over: p.kind === 'mark' ? 20 + i : p.kind === 'polaroid' ? 15 : Math.floor(Math.random() * 12),
    wait: Math.random() * 620,
  }))
}
const stickers = computed(() => pieces
  .map((p, i) => ({
    ...p,
    src: file(p.file),
    style: {
      '--x': `${p.desk[0] + luck.value[i]!.x}%`, '--y': `${p.desk[1] + luck.value[i]!.y}%`, '--w': p.desk[2],
      '--mx': `${p.phone[0] + luck.value[i]!.x * 0.7}%`, '--my': `${p.phone[1] + luck.value[i]!.y * 0.6}%`, '--mw': p.phone[2],
      '--r': `${(p.turn + luck.value[i]!.turn).toFixed(1)}deg`, '--z': luck.value[i]!.over, '--wait': `${luck.value[i]!.wait.toFixed(0)}ms`,
    },
  }))
  .filter(p => p.src))

const pile = ref<HTMLElement>()
const gathered = ref(false)
const landing = ref(false)
let timers: ReturnType<typeof setTimeout>[] = []
type Motion = { dx: number, dy: number, vx: number, vy: number, frame: number }
const motion = new Map<HTMLElement, Motion>()
let top = 40
let held: { el: HTMLElement, id: number, x: number, y: number, at: number } | undefined

const of = (el: HTMLElement) => {
  if (!motion.has(el)) motion.set(el, { dx: 0, dy: 0, vx: 0, vy: 0, frame: 0 })
  return motion.get(el)!
}
const paint = (el: HTMLElement, m: Motion) => {
  el.style.setProperty('--dx', `${m.dx.toFixed(1)}px`)
  el.style.setProperty('--dy', `${m.dy.toFixed(1)}px`)
  el.style.setProperty('--tilt', `${Math.max(-16, Math.min(16, m.vx * 0.7)).toFixed(1)}deg`)
}
/** Keep a sticker inside the pile. Returns how hard it hit the edge, if it did. */
function contain(el: HTMLElement, m: Motion) {
  const box = pile.value!
  const limit = (offset: number, size: number, space: number) => [size / 2 - offset, space - size / 2 - offset] as const
  const [left, right] = limit(el.offsetLeft, el.offsetWidth, box.clientWidth)
  const [up, down] = limit(el.offsetTop, el.offsetHeight, box.clientHeight)
  let hit = 0
  if (m.dx < left || m.dx > right) { m.dx = Math.max(left, Math.min(right, m.dx)); hit = Math.abs(m.vx); m.vx *= -0.55 }
  if (m.dy < up || m.dy > down) { m.dy = Math.max(up, Math.min(down, m.dy)); hit = Math.max(hit, Math.abs(m.vy)); m.vy *= -0.55 }
  return hit
}

function grab(e: PointerEvent, i: number) {
  if (held || e.button !== 0) return
  const el = e.currentTarget as HTMLElement
  const m = of(el)
  cancelAnimationFrame(m.frame)
  m.vx = m.vy = 0
  landing.value = false
  el.setPointerCapture(e.pointerId)
  el.style.zIndex = String(++top)
  el.classList.add('held')
  held = { el, id: e.pointerId, x: e.clientX, y: e.clientY, at: e.timeStamp }
  sound.pick(i)
}
function drag(e: PointerEvent) {
  if (!held || e.pointerId !== held.id) return
  const m = of(held.el)
  const frames = Math.max(1, (e.timeStamp - held.at) / 16.7)
  const mx = e.clientX - held.x
  const my = e.clientY - held.y
  m.dx += mx
  m.dy += my
  m.vx = m.vx * 0.5 + (mx / frames) * 0.5
  m.vy = m.vy * 0.5 + (my / frames) * 0.5
  Object.assign(held, { x: e.clientX, y: e.clientY, at: e.timeStamp })
  const { vx, vy } = m
  contain(held.el, m)
  Object.assign(m, { vx, vy })
  paint(held.el, m)
  sound.slide(Math.hypot(vx, vy))
}
function release(e: PointerEvent) {
  if (!held || e.pointerId !== held.id) return
  const { el, at } = held
  const m = of(el)
  held = undefined
  el.classList.remove('held')
  sound.slide(0)
  sound.drop()
  // A pause before letting go means "put it here", not "throw it".
  if (e.timeStamp - at > 80 || calm()) m.vx = m.vy = 0
  const cap = (v: number) => Math.max(-32, Math.min(32, v))
  m.vx = cap(m.vx)
  m.vy = cap(m.vy)
  coast(el, m)
}
function coast(el: HTMLElement, m: Motion) {
  m.dx += m.vx
  m.dy += m.vy
  m.vx *= 0.94
  m.vy *= 0.94
  const hit = contain(el, m)
  if (hit > 2) sound.knock(hit)
  const moving = Math.hypot(m.vx, m.vy) > 0.2
  if (!moving) m.vx = m.vy = 0
  paint(el, m)
  if (moving) m.frame = requestAnimationFrame(() => coast(el, m))
}
function nudge(e: KeyboardEvent, i: number) {
  const move = { ArrowLeft: [-24, 0], ArrowRight: [24, 0], ArrowUp: [0, -24], ArrowDown: [0, 24] }[e.key]
  if (!move) return
  e.preventDefault()
  const el = e.currentTarget as HTMLElement
  const m = of(el)
  cancelAnimationFrame(m.frame)
  m.dx += move[0]!
  m.dy += move[1]!
  m.vx = m.vy = 0
  contain(el, m)
  paint(el, m)
  if (!e.repeat) sound.pick(i)
}

const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
let seen: IntersectionObserver | undefined
let width = 0
// Turning a phone changes every starting spot, so begin again from there.
function resettle() {
  if (window.innerWidth === width) return
  width = window.innerWidth
  settle()
}
function settle() {
  motion.forEach((m, el) => { cancelAnimationFrame(m.frame); Object.assign(m, { dx: 0, dy: 0, vx: 0, vy: 0 }); paint(el, m); el.style.zIndex = '' })
}
/** Let the prints fall onto the page, one after another. */
function land() {
  landing.value = true
  gathered.value = false
  timers.push(setTimeout(() => { landing.value = false }, 1500))
}
function toss() {
  timers.forEach(clearTimeout)
  timers = []
  seen?.disconnect()
  settle()
  reshuffle()
  if (calm()) return
  landing.value = false
  gathered.value = true
  timers.push(setTimeout(land, 60), ...[180, 330, 520, 700].map(ms => setTimeout(sound.drop, ms)))
}
onMounted(() => {
  width = window.innerWidth
  window.addEventListener('resize', resettle)
  reshuffle()
  // They are tossed onto the page when you reach them.
  if (calm() || pile.value!.getBoundingClientRect().top < window.innerHeight) return
  gathered.value = true
  seen = new IntersectionObserver(([entry]) => {
    if (!entry?.isIntersecting) return
    land()
    seen?.disconnect()
  }, { rootMargin: '0px 0px -35% 0px' })
  seen.observe(pile.value!)
})
onBeforeUnmount(() => {
  window.removeEventListener('resize', resettle)
  seen?.disconnect()
  timers.forEach(clearTimeout)
  sound.slide(0)
  motion.forEach(m => cancelAnimationFrame(m.frame))
})
</script>

<template>
  <div>
    <div class="text-col bar">
      <p>Things permanently taking up space in my head. <span>Go on, throw them around.</span></p>
      <div>
      <button type="button" @click="toss">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h3c5 0 5 10 10 10h3M4 17h3c1.700 0 2.800-1.100 3.700-2.600M13.300 9.600C14.200 8.100 15.300 7 17 7h3M17.500 4.500 20 7l-2.500 2.500M17.500 14.500 20 17l-2.500 2.500" /></svg>
        <span>Toss again</span>
      </button>
      <button class="sound" type="button" :aria-pressed="sound.on.value" aria-label="Sound" @click="sound.toggle">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.500v5h3.500l4.500 4v-13l-4.500 4z" /><path v-if="sound.on.value" d="M15.500 9a4.200 4.200 0 0 1 0 6M18 6.500a7.800 7.800 0 0 1 0 11" /><path v-else d="m16 9.800 4.400 4.400m0-4.400L16 14.200" /></svg>
        <span aria-hidden="true">{{ sound.on.value ? 'Sound on' : 'Sound off' }}</span>
      </button>
      </div>
    </div>
    <ul ref="pile" class="pile" :class="{ gathered, landing }">
      <li
        v-for="(s, i) in stickers" :key="s.src" :class="[s.kind, s.file]" :style="s.style" tabindex="0" :data-cursor="s.kind === 'polaroid' ? 'Hi, it\'s me' : 'Throw me'"
        :aria-label="`${s.label}. Move with the arrow keys`"
        @pointerdown="grab($event, i)" @pointermove="drag" @pointerup="release" @pointercancel="release" @keydown="nudge($event, i)"
      >
        <img :src="s.src" alt="" draggable="false">
      </li>
    </ul>
  </div>
</template>

<style scoped>
.bar { display: flex; align-items: flex-start; justify-content: space-between; gap: 24px; }
.bar p { max-width: 25em; font-weight: 500; }
.bar p span { color: var(--soft); font-weight: 400; }
.bar div { display: flex; flex: none; gap: 20px; }
button { display: flex; flex: none; align-items: center; gap: 7px; min-height: 44px; margin-top: -9px; color: var(--soft); font-size: .94rem; cursor: pointer; transition: color .2s; }
button:hover { color: var(--ink); }
svg { width: 20px; fill: none; stroke: currentColor; stroke-width: 1.7; stroke-linecap: round; stroke-linejoin: round; }

.pile { position: relative; width: min(100% - 40px, 1180px); height: 640px; margin: 28px auto 0; }
li {
  --dx: 0px; --dy: 0px; --tilt: 0deg; --size: 1; --fit: 1;
  position: absolute; left: var(--x); top: var(--y); width: calc(var(--w) * var(--fit) * 1px); cursor: grab; touch-action: pan-y; user-select: none; -webkit-user-select: none; -webkit-touch-callout: none;
  transform: translate(-50%, -50%) translate(var(--dx), var(--dy)) rotate(calc(var(--r) + var(--tilt))) scale(var(--size));
  z-index: var(--z);
}
/* In the air: closer to you, spinning, not on the page yet. */
.gathered li { opacity: 0; transform: translate(-50%, -50%) translateY(-130px) rotate(calc(var(--r) * -2.4)) scale(1.5); }
.landing li { transition: transform .62s cubic-bezier(.3, 1.25, .5, 1) var(--wait), opacity .18s var(--wait); }
li:hover { --size: 1.02; }
.held { --size: 1.06 !important; cursor: grabbing; }
li > * { pointer-events: none; }
img { display: block; width: 100%; height: auto; }

/* The paper, tape and shadow are part of the picture, in the empty space around the print. */
.print img, .polaroid img { width: 128%; max-width: none; margin: -14%; }
.print, .polaroid { transition: filter .25s; }
.print.held, .polaroid.held { filter: drop-shadow(0 16px 18px rgb(0 0 0 / .2)); }
.mark { filter: drop-shadow(0 3px 5px rgb(0 0 0 / .18)); }
/* A black mark needs to turn white on a dark page. */
:global(html[data-theme='dark'] .studio .pile .chatgpt img) { filter: invert(1); }
li:focus-visible { outline: 2px solid var(--ink); outline-offset: 6px; }

@media (max-width: 1080px) {
  .pile { height: 450px; }
  li { --fit: .68; }
}
@media (max-width: 720px) {
  .pile { height: 620px; }
  li { left: var(--mx); top: var(--my); width: calc(var(--mw) * 1px); }
  .bar .sound span { display: none; }
  .bar div { gap: 14px; }
}
@media (prefers-reduced-motion: reduce) { .landing li { transition: none; } }
</style>
