<script setup lang="ts">
definePageMeta({ layout: 'studio' })

useSeoMeta({
  title: 'UI Playground — Chisom Chukwuemeka-Eke',
  description: 'Visual experiments, UI explorations, and interface concepts from Chisom Chukwuemeka-Eke\'s design practice.',
  ogTitle: 'UI Playground — Chisom Chukwuemeka-Eke',
  ogDescription: 'Visual experiments, UI explorations, and interface concepts from Chisom\'s design practice.',
  ogImage: 'https://chisomce.com/og/playground.jpg?v=2',
  ogImageWidth: 1200,
  ogImageHeight: 630,
  ogImageType: 'image/jpeg',
  ogUrl: 'https://chisomce.com/playground',
  ogType: 'website',
  twitterCard: 'summary_large_image',
  twitterTitle: 'UI Playground — Chisom Chukwuemeka-Eke',
  twitterDescription: 'Visual experiments and UI explorations.',
  twitterImage: 'https://chisomce.com/og/playground.jpg?v=2',
})

useHead({
  link: [{ rel: 'canonical', href: 'https://chisomce.com/playground' }],
})

const { data: saved } = await useCachedAsyncData('all-playground', () => $fetch('/api/playground'))
// The images that ship with the site also have a light WebP copy.
const shipped = new Set(fallbackPlayground.map(i => i.src))
const images = computed(() => (saved.value?.length ? saved.value : fallbackPlayground)
  .map(i => ({ ...i, src: shipped.has(i.src) ? i.src.replace('.png', '.webp') : i.src })))

// Just enough double-size frames to leave no hole in the four-column wall.
const large = computed(() => [0, 7, 10].slice(0, images.value.length % 4))

const viewer = ref<HTMLDialogElement>()
const open = ref(0)
function show(i: number) {
  open.value = i
  viewer.value?.showModal()
}
function step(by: number) {
  open.value = (open.value + by + images.value.length) % images.value.length
}
</script>

<template>
  <div>
    <header class="text-col">
      <h1>UI playground</h1>
      <p>
        A space for visual experiments, unfinished thoughts, and interfaces created for the fun of
        figuring things out.
      </p>
    </header>

    <ul class="wall">
      <li v-for="(img, i) in images" :key="img.id" :class="{ large: large.includes(i) }" :style="{ '--i': i % 4 }">
        <component
          :is="img.href ? 'a' : 'button'" :href="img.href || undefined" :target="img.href ? '_blank' : undefined" :rel="img.href ? 'noopener' : undefined" :type="img.href ? undefined : 'button'"
          :data-cursor="img.href ? 'Visit' : 'Look closer'" @click="!img.href && show(i)"
        >
          <img :src="img.src" :alt="img.label" width="1256" height="1448" :loading="i < 5 ? 'eager' : 'lazy'" draggable="false">
        </component>
      </li>
    </ul>

    <dialog ref="viewer" aria-label="Larger view" @click="viewer?.close()" @keydown.left.prevent="step(-1)" @keydown.right.prevent="step(1)">
      <template v-if="images[open]">
        <img :src="images[open]!.src" :alt="images[open]!.label" width="1256" height="1448">
        <div class="bar" @click.stop>
          <button type="button" aria-label="Previous" @click="step(-1)"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.500 6l-6 6 6 6" /></svg></button>
          <span aria-live="polite">{{ images[open]!.label }}</span>
          <button type="button" aria-label="Next" @click="step(1)"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9.500 6l6 6-6 6" /></svg></button>
          <button type="button" class="close" @click="viewer?.close()">Close</button>
        </div>
      </template>
      <studio-cursor />
    </dialog>
  </div>
</template>

<style scoped>
header { margin-block: clamp(52px, 7vw, 84px) clamp(40px, 5vw, 56px); }
h1 { font-size: clamp(1.85rem, 4.6vw, 2.5rem); font-weight: 500; line-height: 1.18; letter-spacing: -.03em; }
header p { margin-top: 14px; color: var(--soft); text-wrap: pretty; }

.wall { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); grid-auto-flow: dense; gap: 6px; width: min(100% - 40px, 1320px); margin: 0 auto clamp(88px, 11vw, 136px); }
.large { grid-column: span 2; grid-row: span 2; }
.wall button, .wall a { display: block; width: 100%; height: 100%; overflow: hidden; border-radius: 12px; cursor: pointer; }
.wall img { width: 100%; height: 100%; object-fit: cover; transition: transform .8s cubic-bezier(.22, 1, .36, 1); }
.wall button:hover img, .wall a:hover img { transform: scale(1.03); }

dialog { width: 100%; max-width: none; height: 100%; max-height: none; padding: 20px; background: none; color: var(--ink); }
dialog[open] { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 16px; }
dialog::backdrop { background: rgb(16 16 16 / .88); }
dialog > img { width: auto; max-width: 100%; height: auto; max-height: calc(100% - 72px); border-radius: 16px; }
.bar { display: flex; align-items: center; gap: 4px; min-height: 48px; padding: 0 4px; border-radius: 99px; background: var(--bg); }
.bar span { min-width: 11.5em; font-size: .94rem; text-align: center; }
.bar button { display: grid; place-items: center; min-width: 40px; height: 40px; border-radius: 99px; cursor: pointer; }
.bar button:hover { background: var(--tile); }
.bar .close { padding: 0 14px; color: var(--soft); font-size: .94rem; }
svg { width: 20px; fill: none; stroke: currentColor; stroke-width: 1.7; stroke-linecap: round; stroke-linejoin: round; }

@media (prefers-reduced-motion: no-preference) {
  header > *, .wall li { animation: rise .8s cubic-bezier(.22, 1, .36, 1) backwards; }
  .wall li { animation-delay: calc(.12s + var(--i) * .06s); }
  dialog[open] > img { animation: rise .4s cubic-bezier(.22, 1, .36, 1); }
}
@keyframes rise { from { opacity: 0; transform: translateY(14px); } }
@media (prefers-reduced-motion: reduce) { .wall img { transition: none; } }
@media (max-width: 720px) {
  .wall { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .large { grid-column: auto; grid-row: auto; }
  /* An odd number of images would leave a hole at the end. */
  .wall li:first-child:nth-last-child(odd) { grid-column: span 2; grid-row: span 2; }
}
</style>
