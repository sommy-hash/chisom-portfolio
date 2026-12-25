<script setup lang="ts">
// A quiet list. With a mouse, each row shows its screen beside the pointer.
// Rows with no page of their own open to show it, so phones see the work too.
const props = defineProps<{ rows: Row[] }>()
const outside = (to?: string) => !!to?.startsWith('http')
const look = (e: Row) => ({ '--tone': e.tone, '--zoom': e.zoom, '--side': e.side })
const pictured = computed(() => props.rows.some(e => e.image))
const card = ref<HTMLElement>()
const now = ref(-1)
const open = ref(-1)
const last = ref(0)
let calm = false
let frame = 0
let hold = 0
let x = 0
let y = 0
let px = 0
let py = 0

function draw() {
  const step = calm ? 1 : 0.16
  const drift = (x - px) * step
  px += drift
  py += (y - py) * step
  card.value?.style.setProperty('translate', `${px.toFixed(1)}px ${py.toFixed(1)}px`)
  // It leans into the way it's moving, like a card carried by one corner.
  card.value?.style.setProperty('rotate', calm ? '0deg' : `${Math.max(-7, Math.min(7, drift * 0.55)).toFixed(2)}deg`)
  frame = now.value >= 0 && Math.hypot(x - px, y - py) > 0.3 ? requestAnimationFrame(draw) : 0
}
function show(e: PointerEvent, i: number) {
  if (e.pointerType !== 'mouse' || !props.rows[i]?.image || open.value === i) return hide()
  const width = card.value!.offsetWidth
  const height = card.value!.offsetHeight
  // Beside the pointer, on whichever side has room.
  x = e.clientX + 34 + width > window.innerWidth - 16 ? e.clientX - width - 34 : e.clientX + 34
  y = Math.max(16, Math.min(window.innerHeight - height - 16, e.clientY - height * 0.62))
  if (now.value < 0) { px = x; py = y + 24 }
  now.value = last.value = i
  if (!frame) frame = requestAnimationFrame(draw)
}
function hide() { now.value = -1 }
function flip(e: MouseEvent, i: number) {
  const row = (e.currentTarget as HTMLElement).closest('li')!
  const from = row.getBoundingClientRect().top
  const swap = open.value >= 0 && open.value < i
  open.value = open.value === i ? -1 : i
  hide()
  // A picture closing above would drag this row up the screen. Keep it where you pressed it.
  if (!swap) return
  const until = performance.now() + 620
  const steady = () => {
    window.scrollBy({ top: row.getBoundingClientRect().top - from, behavior: 'instant' })
    if (performance.now() < until) hold = requestAnimationFrame(steady)
  }
  cancelAnimationFrame(hold)
  hold = requestAnimationFrame(steady)
}
const letGo = () => cancelAnimationFrame(hold)
onMounted(() => {
  calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  window.addEventListener('scroll', hide, { passive: true })
  window.addEventListener('wheel', letGo, { passive: true })
  window.addEventListener('touchmove', letGo, { passive: true })
})
onBeforeUnmount(() => {
  cancelAnimationFrame(frame)
  letGo()
  window.removeEventListener('scroll', hide)
  window.removeEventListener('wheel', letGo)
  window.removeEventListener('touchmove', letGo)
})
</script>

<template>
  <div>
    <ul :class="{ pictured }" @pointerleave="hide">
      <li v-for="(e, i) in rows" :key="e.name" :class="{ on: open === i }" :style="look(e)" :data-cursor="outside(e.to) ? 'Visit site' : e.to ? 'Have a look' : open === i ? 'Close' : 'Open'" @pointermove="show($event, i)">
        <div class="line">
          <i v-if="e.image" class="thumb" aria-hidden="true"><img :src="e.image" alt="" width="720" height="800" loading="lazy"></i>
          <NuxtLink v-if="e.to" :to="e.to" :target="outside(e.to) ? '_blank' : undefined">{{ e.name }} <svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2.500 9.500l7-7M4 2.500h5.500V8" /></svg></NuxtLink>
          <button v-else type="button" :aria-expanded="open === i" @click="flip($event, i)">{{ e.name }} <svg class="plus" viewBox="0 0 12 12" aria-hidden="true"><path d="M6 1.500v9M1.500 6h9" /></svg></button>
          <span>{{ e.what }}</span>
        </div>
        <div v-if="!e.to && e.image" class="peek"><div><p @click="flip($event, i)"><img :src="e.image" :alt="`${e.name}, ${e.what}`" width="720" height="800" loading="lazy"></p></div></div>
      </li>
    </ul>
    <div v-if="pictured" ref="card" class="card" :class="{ on: now >= 0 }" aria-hidden="true">
      <!-- Pictures above the current row wait above it, so they slide the way you move. -->
      <div v-for="(e, i) in rows" :key="e.name" :style="{ ...look(e), translate: `0 ${Math.sign(i - last) * 100}%` }"><img v-if="e.image" :src="e.image" alt="" width="720" height="800" loading="lazy"></div>
    </div>
  </div>
</template>

<style scoped>
li { transition: opacity .25s; }
.line { position: relative; display: flex; align-items: baseline; justify-content: space-between; gap: 20px; padding: 11px 0; }
/* The whole row answers to a click, not only the name. */
:is(a, button)::after { content: ''; position: absolute; inset: 0; }
button { cursor: pointer; }
button, a { text-align: left; font-weight: 500; text-decoration: underline; text-decoration-color: transparent; text-decoration-thickness: 1.5px; text-underline-offset: 5px; transition: text-decoration-color .2s; }
:is(a, button):focus-visible { outline: none; }
.line:has(:focus-visible) { outline: 2px solid var(--ink); outline-offset: 2px; border-radius: 6px; }
svg { display: inline-block; width: 11px; margin-left: 3px; fill: none; stroke: var(--soft); stroke-width: 1.3; transition: transform .35s cubic-bezier(.22, 1, .36, 1); }
li:hover svg { transform: translate(2px, -2px); }
li .plus, li:hover .plus { width: 10px; transform: none; }
li [aria-expanded='true'] .plus { transform: rotate(45deg); }
li:hover .line > :is(a, button) { text-decoration-color: currentColor; }
span { color: var(--soft); text-align: right; }

/* Every picture sits on a tint. Multiply turns the white behind the phone into it. */
.thumb, .peek p, .card div { background: var(--tone, #f1f1f1); }
img { display: block; width: 100%; height: 100%; object-fit: cover; mix-blend-mode: multiply; scale: var(--zoom, 1); transform-origin: var(--side, center) center; }
.thumb { display: none; }

.peek { display: grid; grid-template-rows: 0fr; visibility: hidden; transition: grid-template-rows .55s cubic-bezier(.22, 1, .36, 1), visibility 0s .55s; }
.on .peek { grid-template-rows: 1fr; visibility: visible; transition-delay: 0s; }
.peek > div { min-height: 0; overflow: hidden; }
.peek p { cursor: pointer; height: 480px; margin: 6px 0 18px; overflow: hidden; border-radius: 14px; }
/* The whole phone, not a slice of it. */
.peek img { object-fit: contain; object-position: var(--side, center) center; opacity: 0; translate: 0 26px; transition: opacity .3s, translate .8s cubic-bezier(.22, 1, .36, 1); }
.on .peek img { opacity: 1; translate: none; transition-delay: .1s; }

.card { position: fixed; z-index: 40; left: 0; top: 0; width: 248px; aspect-ratio: 9 / 10; overflow: hidden; border-radius: 14px; background: #f1f1f1; box-shadow: 0 2px 6px rgb(0 0 0 / .08), 0 18px 44px rgb(0 0 0 / .18); pointer-events: none; opacity: 0; scale: .9; visibility: hidden; transition: opacity .2s, scale .4s cubic-bezier(.22, 1, .36, 1), visibility 0s .2s; }
.card.on { opacity: 1; scale: 1; visibility: visible; transition-delay: 0s; }
.card div { position: absolute; inset: 0; overflow: hidden; transition: translate .5s cubic-bezier(.22, 1, .36, 1); }
/* Freshly shown, it opens on the right picture instead of sliding to it. */
.card:not(.on) div { transition: none; }

@media (hover: hover) { ul:hover li:not(:hover, .on) { opacity: .45; } }
/* No pointer to follow on a phone, so each row carries its own small picture. */
@media (max-width: 720px), (hover: none) {
  .pictured .line { display: grid; grid-template-columns: 60px minmax(0, 1fr); align-items: center; gap: 0 16px; padding: 8px 0; }
  .pictured .thumb { display: block; grid-row: 1 / 3; width: 60px; height: 60px; overflow: hidden; border-radius: 12px; }
  .pictured .thumb img { object-position: 50% 25%; }
  .pictured :is(a, button) { align-self: end; }
  .pictured span { grid-column: 2; align-self: start; text-align: left; }
  .peek p { height: min(104vw, 480px); margin: 8px 0 14px; }
}
/* Rows rise into place as they scroll in. Browsers without this just show them. */
@media (prefers-reduced-motion: no-preference) {
  @supports (animation-timeline: view()) {
    .line { animation: arrive linear both; animation-timeline: view(); animation-range: entry 0% entry 260%; }
  }
}
@keyframes arrive { from { opacity: 0; transform: translateY(26px); } }
@media (prefers-reduced-motion: reduce) { .card, .card div, .peek, .peek img, li, svg { transition: none; } }
</style>
