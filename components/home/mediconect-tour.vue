<script setup lang="ts">
// Mediconect in three screens. It plays through once when it comes into view,
// then stays put; choosing a step stops it straight away.
const steps = [
  { id: 'find', label: 'Find a doctor', alt: 'Mediconect home screen with a directory of doctors, their ratings and prices' },
  { id: 'book', label: 'Book a time', alt: 'Mediconect booking screen with a calendar, time slots and a booking summary' },
  { id: 'meet', label: 'Meet on video', alt: 'Mediconect video consultation between a doctor and a patient, with chat beside it' },
]
const current = ref(0)
const root = ref<HTMLElement | null>(null)
let timer: ReturnType<typeof setInterval> | undefined
let observer: IntersectionObserver | undefined

function stop() {
  observer?.disconnect()
  clearInterval(timer)
}
function choose(i: number) {
  stop()
  current.value = i
}
onMounted(() => {
  if (!root.value || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  observer = new IntersectionObserver(([entry]) => {
    if (!entry?.isIntersecting) return
    observer?.disconnect()
    timer = setInterval(() => {
      current.value++
      if (current.value >= steps.length - 1) clearInterval(timer)
    }, 2400)
  }, { threshold: 0.6 })
  observer.observe(root.value)
})
onBeforeUnmount(stop)
</script>

<template>
  <div ref="root" class="tour">
    <div class="steps" role="group" aria-label="Mediconect screens">
      <button v-for="(step, i) in steps" :key="step.id" type="button" :aria-pressed="current === i" @click="choose(i)">{{ step.label }}</button>
    </div>
    <div class="screen">
      <picture v-for="(step, i) in steps" :key="step.id" :class="{ on: current === i }" :aria-hidden="current !== i">
        <source media="(max-width: 720px)" :srcset="`/home/mediconect-${step.id}-phone.webp`" width="780" height="1688">
        <img :src="`/home/mediconect-${step.id}.webp`" :alt="step.alt" loading="lazy" width="1800" height="1263">
      </picture>
    </div>
  </div>
</template>

<style scoped>
.tour { display: grid; justify-items: center; gap: 28px; width: 100%; padding-top: 28px; }
.steps { display: flex; gap: 4px; }
button { min-height: 44px; padding: 0 18px; border-radius: 99px; color: var(--soft); font-size: .94rem; font-weight: 500; cursor: pointer; transition: background-color .3s, color .3s; }
button:hover { color: var(--ink); }
button[aria-pressed='true'] { background: var(--bg); color: var(--ink); }
.screen { position: relative; overflow: clip; width: 80%; aspect-ratio: 1800 / 1150; border-radius: 14px 14px 0 0; background: #fff; box-shadow: 0 8px 28px rgb(0 0 0 / .1); }
picture { position: absolute; inset: 0; opacity: 0; transform: translateY(18px); transition: opacity .45s, transform .7s cubic-bezier(.22, 1, .36, 1); }
.on { z-index: 1; opacity: 1; transform: none; }
img { width: 100%; height: auto; }
@media (max-width: 720px) {
  .tour { gap: 20px; padding-top: 20px; }
  .steps { gap: 0; }
  button { padding: 0 11px; font-size: .88rem; }
  .screen { width: 262px; aspect-ratio: 390 / 700; border-radius: 26px 26px 0 0; }
}
@media (prefers-reduced-motion: reduce) { picture { transform: none; transition: none; } }
</style>
