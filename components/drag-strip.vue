<script setup lang="ts">
// A long image, or anything put inside, that you scroll sideways:
// swipe, trackpad, arrow keys or mouse drag.
defineProps<{ src?: string, alt: string, width?: number, height?: number, tall?: boolean }>()
const strip = ref<HTMLElement>()
let grip: { id: number, x: number, from: number } | undefined

function grab(e: PointerEvent) {
  if (e.pointerType !== 'mouse' || e.button !== 0) return
  grip = { id: e.pointerId, x: e.clientX, from: strip.value!.scrollLeft }
  strip.value!.setPointerCapture(e.pointerId)
}
function drag(e: PointerEvent) {
  if (grip?.id === e.pointerId) strip.value!.scrollLeft = grip.from + grip.x - e.clientX
}
function release(e: PointerEvent) {
  if (grip?.id === e.pointerId) grip = undefined
}
</script>

<template>
  <div
    ref="strip" class="strip" tabindex="0" role="region" :aria-label="`${alt}. Scroll sideways to see it all`" data-cursor="Drag me"
    @pointerdown="grab" @pointermove="drag" @pointerup="release" @pointercancel="release"
  >
    <slot>
      <img :src="src" :alt="alt" :width="width" :height="height" :class="{ tall }" loading="lazy" draggable="false">
    </slot>
  </div>
</template>

<style scoped>
.strip { padding: 28px max(20px, calc((100% - 1080px) / 2)); overflow-x: auto; background: var(--tile); scrollbar-width: none; cursor: grab; user-select: none; -webkit-user-select: none; }
.strip::-webkit-scrollbar { display: none; }
.strip:active { cursor: grabbing; }
.strip:focus-visible { outline: 2px solid var(--ink); outline-offset: -4px; }
img { width: auto; max-width: none; height: clamp(420px, 44vw, 560px); }
.tall { height: clamp(480px, 58vw, 760px); }
</style>
