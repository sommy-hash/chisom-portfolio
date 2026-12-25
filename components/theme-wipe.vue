<script setup lang="ts">
// The same screens in light and dark. Drag, or use the arrow keys, to wipe between them.
// With wide, it wipes between two versions of one desktop screen instead.
withDefaults(defineProps<{ screens: { light: string, dark: string, alt: string }[], wide?: boolean, label?: string }>(), { label: 'Wipe between the light and dark theme' })
const at = ref(50)
</script>

<template>
  <div class="wipe" :class="{ full: wide }" :style="{ '--at': `${at}%` }" data-cursor="Drag me">
    <div v-for="mode in (['light', 'dark'] as const)" :key="mode" class="layer" :class="mode">
      <img v-for="s in screens" :key="s.alt" :src="s[mode]" :alt="mode === 'light' ? s.alt : ''" width="600" height="1298" loading="lazy" draggable="false">
    </div>
    <i aria-hidden="true" />
    <input v-model.number="at" type="range" min="0" max="100" step="0.5" :aria-label="label">
  </div>
</template>

<style scoped>
.wipe { position: relative; overflow: hidden; height: clamp(500px, 60vw, 700px); border-radius: 20px; user-select: none; -webkit-user-select: none; }
.layer { position: absolute; inset: 0; display: flex; align-items: flex-start; justify-content: center; gap: clamp(16px, 5vw, 64px); padding-top: clamp(36px, 5vw, 60px); background: #e6e3f4; }
.dark { background: #1e1a33; clip-path: inset(0 0 0 var(--at)); }
img { width: min(300px, 43%); height: auto; }
img + img { margin-top: 40px; }
i { position: absolute; inset: 0 auto 0 var(--at); width: 2px; margin-left: -1px; background: #fff; box-shadow: 0 0 0 1px rgb(0 0 0 / .08); }
i::after { content: ''; position: absolute; top: 50%; left: 50%; width: 40px; height: 40px; border-radius: 50%; background: #fff url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40' fill='none' stroke='%23141414' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M16 14l-6 6 6 6M24 14l6 6-6 6'/%3E%3C/svg%3E"); box-shadow: 0 2px 10px rgb(0 0 0 / .25); transform: translate(-50%, -50%); }
input { position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; opacity: 0; cursor: ew-resize; touch-action: pan-y; }
/* The size is the image's own, so the two versions line up exactly. */
.wipe.full { height: auto; aspect-ratio: 1800 / 1583; box-shadow: 0 0 0 1px var(--line); }
.full .layer { padding: 0; background: #fff; }
.full img { width: 100%; }
.wipe:has(input:focus-visible) { outline: 2px solid var(--ink); outline-offset: 4px; }
</style>
