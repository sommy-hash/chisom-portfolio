<script setup lang="ts">
// Mockups from the portfolio file, drifting past in one long row. It is a real
// scroll area, so swiping, trackpads and arrow keys all work. The row is drawn
// twice, which lets it loop without an end. Each card is then placed on the
// inside of a big cylinder, so the row wraps around whoever is looking at it.
const cards = [
  { src: 'nexo-hand', label: 'Nexo onboarding screen, held in a hand' },
  { src: 'capsule', label: 'Capsule, an outfit planner, showing today\'s outfit' },
  { src: 'invest', label: 'Investing app with a portfolio balance and watchlist' },
  { src: 'travel', label: 'Travel app home screen with a trip to Paris' },
  { src: 'run-watch', label: 'Running app on a watch, showing distance and pace' },
  { src: 'delivery', label: 'Delivery tracking screen with a rider on the way' },
  { src: 'gifts', label: 'Gifting app sign-up screen: No more boring gifts' },
  { src: 'nf-ticket', label: 'Concert ticket confirmation on a folding phone' },
  { src: 'nexo-card', label: 'Nexo disposable cards screen' },
  { src: 'fuel', label: 'Fuel delivery app home screen' },
  { src: 'run', label: 'Running app with a live route and pace' },
  { src: 'subscription', label: 'Subscription details screen with a pause button' },
  { src: 'capsule-ai', label: 'Capsule assistant asking: How can I style you today?' },
  { src: 'wakajeje', label: 'Wakajeje referral rewards screen' },
  { src: 'fuel-order', label: 'Fuel order placed screen' },
]

const row = ref<HTMLElement>()
const total = cards.length * 2
const dragging = ref(false)
let frame = 0
let last = 0
let x = 0
let speed = 0
let paused = false
let resumeAt = 0
let inView = false
let calm = false
let observer: IntersectionObserver | undefined
let grip: { id: number, x: number, at: number } | undefined

/** Bend the flat row around the viewer, based on where each card is now. */
let bentAt = ''
function bend(el: HTMLElement) {
  const view = el.clientWidth
  const at = `${el.scrollLeft} ${view}`
  if (at === bentAt) return
  bentAt = at
  const items = el.querySelectorAll('li')
  const pitch = lapOf(el) / cards.length
  const radius = Math.max(340, view * 0.55)
  // The turn between neighbours that makes flat frames meet edge to edge, so
  // the gap between them stays as tight on the curve as it is in the row.
  const turn = 2 * Math.atan(pitch / 2 / radius)
  for (let i = 0; i < total; i++) {
    const li = items[i]!
    const along = i * pitch + li.offsetWidth / 2 - el.scrollLeft - view / 2
    const angle = along / pitch * turn
    const hidden = Math.abs(angle) > 1.25
    li.style.visibility = hidden ? 'hidden' : ''
    li.style.transform = hidden
      ? ''
      : `translate3d(${(radius * Math.sin(angle) - along).toFixed(1)}px, 0, ${(radius * (1 - Math.cos(angle))).toFixed(1)}px) rotateY(${(-angle).toFixed(4)}rad)`
  }
}
// Always keep one spare card on the left, so the curve never starts with a gap.
const wrap = (at: number, lap: number) => {
  const spare = lap / cards.length
  return ((at - spare) % lap + lap) % lap + spare
}
const lapOf = (el: HTMLElement) => (el.firstElementChild as HTMLElement).offsetWidth

function tick(now: number) {
  frame = requestAnimationFrame(tick)
  const el = row.value
  if (!el) return
  const dt = Math.min(50, now - last) / 16.7
  last = now
  if (!inView) return
  bend(el)
  if (grip) return
  // Someone else moved it (touch, trackpad, keys): follow, and give them a moment.
  if (Math.abs(el.scrollLeft - x) > 2) {
    x = el.scrollLeft
    resumeAt = now + 1500
  }
  const drift = calm || paused || now < resumeAt ? 0 : 0.6
  speed += (drift - speed) * Math.min(1, 0.05 * dt)
  if (Math.abs(speed) > 0.01) x += speed * dt
  x = wrap(x, lapOf(el))
  if (Math.abs(el.scrollLeft - x) >= 0.5) el.scrollLeft = x
}

function grab(e: PointerEvent) {
  if (e.pointerType !== 'mouse' || e.button !== 0) return
  grip = { id: e.pointerId, x: e.clientX, at: e.timeStamp }
  row.value!.setPointerCapture(e.pointerId)
  dragging.value = true
  x = row.value!.scrollLeft
  speed = 0
}
function drag(e: PointerEvent) {
  if (grip?.id !== e.pointerId) return
  const el = row.value!
  const moved = grip.x - e.clientX
  x = wrap(x + moved, lapOf(el))
  el.scrollLeft = x
  speed = speed * 0.5 + (moved / Math.max(1, (e.timeStamp - grip.at) / 16.7)) * 0.5
  Object.assign(grip, { x: e.clientX, at: e.timeStamp })
}
function release(e: PointerEvent) {
  if (grip?.id !== e.pointerId) return
  if (calm || e.timeStamp - grip.at > 80) speed = 0
  speed = Math.max(-45, Math.min(45, speed))
  grip = undefined
  dragging.value = false
}

onMounted(() => {
  calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  observer = new IntersectionObserver(([e]) => { inView = !!e?.isIntersecting })
  observer.observe(row.value!)
  bend(row.value!)
  // It spins in, then settles into a slow drift.
  if (!calm) speed = 42
  frame = requestAnimationFrame(tick)
})
onBeforeUnmount(() => {
  cancelAnimationFrame(frame)
  observer?.disconnect()
})
</script>

<template>
  <div class="stage">
    <section
      ref="row" class="row" :class="{ dragging }" tabindex="0" data-cursor="Drag me" aria-label="Selected screens. Scroll sideways to see more"
      @pointerenter="paused = $event.pointerType === 'mouse'" @pointerleave="paused = false" @focusin="paused = row!.matches(':focus-visible')" @focusout="paused = false"
      @pointerdown="grab" @pointermove="drag" @pointerup="release" @pointercancel="release"
    >
      <ul v-for="copy in 2" :key="copy" :aria-hidden="copy === 2 || undefined">
        <li v-for="(c, i) in cards" :key="c.src">
          <img :src="`/mockups/${c.src}.webp`" :alt="copy === 1 ? c.label : ''" width="720" height="800" draggable="false" :loading="copy === 1 && i < 6 ? 'eager' : 'lazy'">
        </li>
      </ul>
    </section>
  </div>
</template>

<style scoped>
.stage { --fade: clamp(28px, 13vw, 220px); margin: -36px 0 clamp(36px, 5vw, 64px); mask-image: linear-gradient(90deg, transparent, #000 var(--fade), #000 calc(100% - var(--fade)), transparent); }
.row { display: flex; padding: 84px 0; perspective: 1200px; overflow-x: auto; overflow-y: hidden; overscroll-behavior-x: contain; scrollbar-width: none; cursor: grab; user-select: none; -webkit-user-select: none; }
.row::-webkit-scrollbar { display: none; }
.dragging { cursor: grabbing; }
/* Every card carries its own gap, so both copies are exactly the same width. */
ul { display: flex; flex: none; transform-style: preserve-3d; }
li { flex: none; width: clamp(252px, 26vw, 372px); margin-right: 5px; position: relative; overflow: hidden; border-radius: 3px; background: var(--wall, #fff); }
/* A gallery wall: three quiet papers, lit from above. */
li:nth-child(3n + 2) { --wall: #ecebe8; }
li:nth-child(3n) { --wall: #e3e6ea; }
li::after { content: ''; position: absolute; inset: 0; background: radial-gradient(120% 90% at 50% 0, transparent 45%, rgb(20 20 30 / .09)); box-shadow: inset 0 0 0 1px rgb(20 20 30 / .07); border-radius: inherit; pointer-events: none; }
img { display: block; width: 100%; height: auto; pointer-events: none; mix-blend-mode: multiply; }

@media (prefers-reduced-motion: no-preference) {
  .stage { animation: arrive 1.2s ease-out .15s backwards; }
  img { transition: transform .7s cubic-bezier(.22, 1, .36, 1); }
  li:hover img { transform: scale(1.035); }
}
@keyframes arrive { from { opacity: 0; } }
</style>
