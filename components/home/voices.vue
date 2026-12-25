<script setup lang="ts">
// One voice at a time, set large. Pick a face to hear from someone else.
defineProps<{ reviews: { id: string, name: string, role: string, company: string, avatar: string, parts: string[] }[] }>()
const { pick } = useSound()
const now = ref(0)
function choose(i: number) {
  if (i === now.value) return
  now.value = i
  pick(i)
}
</script>

<template>
  <div>
    <div class="quotes" aria-live="polite">
      <blockquote v-for="(r, i) in reviews" :key="r.id" :class="{ on: i === now }"><component :is="p % 2 ? 'strong' : 'span'" v-for="(part, p) in r.parts" :key="p">{{ part }}</component></blockquote>
    </div>
    <div class="faces">
      <button v-for="(r, i) in reviews" :key="r.id" type="button" :aria-pressed="i === now" data-cursor="Hear me out" @click="choose(i)">
        <img :src="r.avatar" alt="" width="48" height="48" loading="lazy">
        <span><b>{{ r.name }}</b>{{ r.role }}, {{ r.company }}</span>
      </button>
    </div>
  </div>
</template>

<style scoped>
/* Every quote shares one cell, so the page never jumps when they change. */
.quotes { display: grid; }
blockquote { grid-area: 1 / 1; font-size: clamp(1.25rem, 2.9vw, 1.5rem); font-weight: 500; line-height: 1.42; letter-spacing: -.012em; text-wrap: pretty; opacity: 0; visibility: hidden; transform: translateY(12px); transition: opacity .18s, transform .18s, visibility 0s .18s; }
blockquote.on { opacity: 1; visibility: visible; transform: none; transition: opacity .45s .14s, transform .6s .14s cubic-bezier(.22, 1, .36, 1), visibility 0s .14s; }
.faces { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px 16px; margin-top: 32px; }
button { display: flex; align-items: center; gap: 12px; min-height: 56px; text-align: left; cursor: pointer; opacity: .72; transition: opacity .25s; }
button:hover, button[aria-pressed='true'] { opacity: 1; }
img { flex: none; width: 44px; height: 44px; border-radius: 50%; object-fit: cover; filter: grayscale(1); transform: scale(.86); transition: transform .5s cubic-bezier(.2, 1.6, .4, 1), filter .25s; }
button:hover img, button[aria-pressed='true'] img { filter: none; transform: none; }
blockquote { color: var(--soft); }
strong { color: var(--ink); font-weight: 500; }
button span { color: var(--soft); font-size: .88rem; line-height: 1.4; }
b { display: block; color: var(--ink); font-weight: 500; }
@media (max-width: 560px) { .faces { grid-template-columns: 1fr; } }
@media (prefers-reduced-motion: reduce) { blockquote, blockquote.on, button, img { transition: none; } }
</style>
