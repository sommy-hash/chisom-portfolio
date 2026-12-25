<script setup lang="ts">
// A slim row of projects: swipe, trackpad, mouse drag, arrows or Tab.
const row = ref<HTMLElement>()
const atStart = ref(true)
const atEnd = ref(false)
let grip: { id: number, x: number, from: number } | undefined
let moved = false

function look() {
  const el = row.value
  if (!el) return
  atStart.value = el.scrollLeft < 4
  atEnd.value = el.scrollLeft + el.clientWidth > el.scrollWidth - 4
}
function go(way: number) {
  const card = row.value!.querySelector('li')!
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  row.value!.scrollBy({ left: way * (card.offsetWidth + 6) * 2, behavior: calm ? 'auto' : 'smooth' })
}
function grab(e: PointerEvent) {
  moved = false
  if (e.pointerType === 'mouse' && e.button === 0) grip = { id: e.pointerId, x: e.clientX, from: row.value!.scrollLeft }
}
function drag(e: PointerEvent) {
  if (grip?.id !== e.pointerId) return
  // A few pixels of wobble is still a click on the card.
  if (!moved && Math.abs(e.clientX - grip.x) < 6) return
  if (!moved) {
    moved = true
    row.value!.setPointerCapture(e.pointerId)
    row.value!.classList.add('dragging')
  }
  row.value!.scrollLeft = grip.from + grip.x - e.clientX
}
function release() {
  grip = undefined
  row.value?.classList.remove('dragging')
}
function click(e: MouseEvent) { if (moved && e.detail) e.preventDefault() }
onMounted(() => { look(); window.addEventListener('resize', look) })
onBeforeUnmount(() => window.removeEventListener('resize', look))
</script>

<template>
  <div class="cards">
    <div class="text-col top">
      <slot />
      <p>
        <button type="button" aria-label="Previous projects" :disabled="atStart" @click="go(-1)"><svg viewBox="0 0 12 12" aria-hidden="true"><path d="M7.500 2 3.500 6l4 4" /></svg></button>
        <button type="button" aria-label="More projects" :disabled="atEnd" @click="go(1)"><svg viewBox="0 0 12 12" aria-hidden="true"><path d="m4.500 2 4 4-4 4" /></svg></button>
      </p>
    </div>
    <ul ref="row" @scroll.passive="look" @pointerdown="grab" @pointermove="drag" @pointerup="release" @pointercancel="release" @dragstart.prevent @click.capture="click">
      <li v-for="(c, i) in projectCards" :key="c.name" :data-tint="[5, 1, 3, 4, 2][i]" :style="{ '--i': i }">
        <NuxtLink :to="c.to" :target="c.to.startsWith('http') ? '_blank' : undefined" :class="c.kind" :style="{ background: c.tone }" :data-cursor="c.to.startsWith('http') ? 'Visit site' : 'Have a look'">
          <b>{{ c.name }}</b>
          <span>{{ c.line }}</span>
          <img :src="`/cards/${c.image}.webp`" alt="" :width="c.width" :height="c.height" loading="lazy" draggable="false">
        </NuxtLink>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.cards { margin-bottom: 26px; view-timeline: --cards; }
.top { display: flex; align-items: center; justify-content: space-between; }
.top p { display: flex; margin: 0 -14px 12px 0; }
button { display: grid; place-items: center; width: 44px; height: 44px; cursor: pointer; transition: opacity .2s; }
button:disabled { opacity: .3; cursor: default; }
button svg { width: 14px; fill: none; stroke: currentColor; stroke-width: 1.4; stroke-linecap: round; stroke-linejoin: round; }
ul { --edge: max(20px, calc((100% - 680px) / 2)); display: flex; gap: 6px; padding-inline: var(--edge); overflow-x: auto; overscroll-behavior-x: contain; scroll-snap-type: x proximity; scroll-padding-inline: var(--edge); scrollbar-width: none; user-select: none; -webkit-user-select: none; }
ul::-webkit-scrollbar { display: none; }
.dragging { scroll-snap-type: none; }
li { flex: none; width: 222px; scroll-snap-align: start; }
a { position: relative; display: block; height: 284px; padding: 16px 18px; overflow: hidden; border-radius: 10px; color: #fff; }
.studio a:focus-visible { outline-color: #fff; outline-offset: -5px; border-radius: 10px; }
b, span { display: block; font-size: .94rem; line-height: 1.4; }
b { font-weight: 500; }
span { color: rgb(255 255 255 / .78); }
img { position: absolute; top: 96px; max-width: none; height: auto; transition: transform .6s cubic-bezier(.22, 1, .36, 1); }
.phone img { left: 22%; width: 56%; border-radius: 16px; }
.site img { left: 18px; width: 290px; border-radius: 8px; }
@media (hover: hover) {
  .phone:hover img { transform: translateY(-12px) rotate(-3deg); }
  .site:hover img { transform: translate(-14px, -8px); }
}
/* The cards deal in from the right as the row scrolls into view. */
@media (prefers-reduced-motion: no-preference) {
  @supports (animation-timeline: view()) {
    li { animation: deal linear both; animation-timeline: --cards; animation-range: entry 0% entry calc(70% + var(--i) * 10%); }
  }
}
@keyframes deal { from { opacity: 0; transform: translateX(calc(60px + var(--i) * 40px)); } }
@media (prefers-reduced-motion: reduce) { img, button { transition: none; } }
</style>
