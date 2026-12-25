<script setup lang="ts">
// The Nexo idea in one gesture: a virtual card you can freeze.
const frozen = ref(false)
const stage = ref<HTMLElement | null>(null)

function tilt(e: PointerEvent) {
  const el = stage.value
  if (!el || e.pointerType !== 'mouse') return
  const r = el.getBoundingClientRect()
  el.style.setProperty('--ry', `${((e.clientX - r.left) / r.width - 0.5) * 16}deg`)
  el.style.setProperty('--rx', `${(0.5 - (e.clientY - r.top) / r.height) * 14}deg`)
}
function rest() {
  stage.value?.style.removeProperty('--rx')
  stage.value?.style.removeProperty('--ry')
}
</script>

<template>
  <div ref="stage" class="stage" @pointermove="tilt" @pointerleave="rest">
    <div class="card" :class="{ frozen }">
      <img src="/home/nexo-card.webp" alt="Purple Nexo virtual card" width="840" height="530" draggable="false">
      <img class="ice" src="/home/nexo-frozen.webp" alt="" width="840" height="530" draggable="false">
    </div>
    <button type="button" :aria-pressed="frozen" @click="frozen = !frozen">{{ frozen ? 'Unfreeze card' : 'Freeze card' }}</button>
  </div>
</template>

<style scoped>
.stage { display: grid; justify-items: center; gap: 34px; width: 100%; perspective: 1000px; }
.card {
  position: relative; width: min(100%, 370px); border-radius: 18px; box-shadow: 0 16px 32px rgb(0 0 0 / .18);
  transform: rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg)); transition: transform .4s ease-out;
}
.card img { display: block; width: 100%; height: auto; border-radius: inherit; }
/* Ice spreads across from the left when the card is frozen. */
.card .ice { position: absolute; inset: 0; clip-path: inset(0 100% 0 0); transition: clip-path .9s cubic-bezier(.22, 1, .36, 1); }
.frozen .ice { clip-path: inset(0); }
button { min-width: 148px; min-height: 46px; padding: 0 22px; border-radius: 99px; background: var(--bg); font-size: .94rem; font-weight: 500; cursor: pointer; transition: transform .2s; }
button:active { transform: scale(.96); }
@media (prefers-reduced-motion: reduce) { .card { transform: none; } .card, .card .ice, button { transition: none; } }
</style>
