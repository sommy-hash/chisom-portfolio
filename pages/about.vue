<script setup lang="ts">
definePageMeta({ layout: 'studio' })
useSeoMeta({
  title: 'About — Chisom Chukwuemeka-Eke',
  description: 'Learn about Chisom Chukwuemeka-Eke — a product designer focused on building clear, intentional digital experiences.',
  ogTitle: 'About Chisom Chukwuemeka-Eke — Product Designer',
  ogDescription: 'Learn about Chisom Chukwuemeka-Eke — a product designer focused on building clear, intentional digital experiences.',
  ogImage: 'https://chisomce.com/og/about.jpg?v=2',
  ogImageWidth: 1200,
  ogImageHeight: 630,
  ogImageType: 'image/jpeg',
  ogUrl: 'https://chisomce.com/about',
  ogType: 'profile',
  twitterCard: 'summary_large_image',
  twitterTitle: 'About Chisom Chukwuemeka-Eke — Product Designer',
  twitterDescription: 'Product designer focused on building clear, intentional digital experiences.',
  twitterImage: 'https://chisomce.com/og/about.jpg?v=2',
})

useHead({
  link: [{ rel: 'canonical', href: 'https://chisomce.com/about' }],
})

const { data: saved } = await useCachedAsyncData('about', () => $fetch('/api/about'))
const about = computed(() => saved.value ?? fallbackAbout)
const status = computed(() => about.value.statusText.replace(/^\[?(Status:\s*)?|\.?\]?$/gi, ''))

// The status is said out loud: dots while "typing", then the line. Tapping the face says it again.
const typing = ref(false)
const said = ref(0)
let timer: ReturnType<typeof setTimeout> | undefined
function say(wait: number) {
  clearTimeout(timer)
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  typing.value = true
  said.value++
  timer = setTimeout(() => { typing.value = false }, wait)
}
onMounted(() => say(1900))
onBeforeUnmount(() => clearTimeout(timer))

// The photo row, in order. Put an image in assets/photos and add its name here to show it.
const files = import.meta.glob<string>('~/assets/photos/*.{jpg,jpeg,png,webp,avif}', { eager: true, import: 'default', query: '?url' })
const photos = [
  { file: '10-chisom-portrait', alt: 'Chisom smiling at an outdoor cafe' },
  { file: '16-plane-window', alt: 'Clouds and a wing from a plane window' },
  { file: '01-chisom', alt: 'Chisom in front of a bookshelf in purple light' },
  { file: '05-creamery', alt: 'An ice cream shop with green velvet seats' },
  { file: '17-chisom-peace-sign', alt: 'Chisom making a peace sign' },
  { file: '12-desk', alt: 'A desk with Figma open, lit blue and red' },
  { file: '04-chisom-mirror', alt: 'Chisom taking a mirror photo' },
  { file: '14-ramen-shop', alt: 'Shelves of ramen in a yellow shop' },
  { file: '11-chisom-tablet', alt: 'Chisom taking a photo through a tablet' },
  { file: '18-river-walk', alt: 'A river path under a grey sky' },
].map(p => ({ ...p, src: Object.entries(files).find(([path]) => path.split('/').pop()!.startsWith(`${p.file}.`))?.[1] })).filter(p => p.src)

const numbers = [
  { value: '3+', label: 'years of experience' },
  { value: '10+', label: 'projects designed' },
  { value: '5+', label: 'countries' },
]
</script>

<template>
  <div>
    <section class="text-col">
      <h1>{{ about.headline }}</h1>
      <p class="lead">
        I'm Chisom,
        <span class="me">
          <button type="button" aria-label="Say it again" data-cursor="Say it again" @click="say(900)"><img src="/home/avatar.webp" alt="" width="60" height="60"></button>
          <span :key="`${said}${typing}`" class="bubble" :class="{ typing, first: said < 2 && typing }"><template v-if="typing"><i /><i /><i /></template><template v-else>{{ status }}</template></span>
        </span>
        a product designer <span>who sweats the details so your users never have to.</span>
      </p>
      <!-- eslint-disable-next-line vue/no-v-html -->
      <p v-for="(para, i) in about.paragraphs" :key="i" class="para" v-html="para" />
      <p class="actions">
        <a class="solid" href="https://calendly.com/sommyeke/30min" target="_blank" rel="noopener" data-cursor="Let's talk"><i class="beep" />Book a call</a>
        <a :href="resumeFile" target="_blank" rel="noopener">View resume</a>
      </p>
    </section>

    <drag-strip class="photos" alt="Photos of Chisom and places visited">
      <img v-for="(p, i) in photos" :key="p.file" :src="p.src" :alt="p.alt" :loading="i < 3 ? 'eager' : 'lazy'" draggable="false">
    </drag-strip>

    <dl class="text-col numbers">
      <div v-for="n in numbers" :key="n.value"><dt>{{ n.label }}</dt><dd>{{ n.value }}</dd></div>
    </dl>
  </div>
</template>

<style scoped>
section { margin-top: clamp(52px, 7vw, 84px); }
h1 { color: var(--soft); white-space: pre-line; }
.lead { margin: 56px 0 26px; font-size: clamp(1.85rem, 4.6vw, 2.5rem); font-weight: 500; line-height: 1.32; letter-spacing: -.03em; }
.lead > span:not(.me) { color: var(--soft); }
.me { position: relative; display: inline-block; vertical-align: -.3em; margin-inline: .06em; }
.me button { display: block; border-radius: 50%; cursor: pointer; transition: scale .2s; }
.me button:active { scale: .92; }
.me button:focus-visible { outline: 2px solid var(--ink); outline-offset: 3px; }
.me img { width: 1.3em; height: 1.3em; border-radius: 50%; }
/* A speech bubble over the face, its tail pointing at it. */
.bubble { position: absolute; bottom: calc(100% + 12px); left: 50%; translate: -50%; padding: 8px 16px; border-radius: 20px; background: #2f6fed; color: #fff; font-size: .97rem; line-height: 1.4; letter-spacing: 0; white-space: nowrap; pointer-events: none; transform-origin: 50% calc(100% + 10px); }
.bubble::after { content: ''; position: absolute; top: calc(100% - 1px); left: 50%; width: 18px; height: 11px; margin-left: -9px; background: inherit; clip-path: path('M0 0H18C13 1 10 5 8 11C7 6 5 2 0 0Z'); }
.typing { display: flex; align-items: center; gap: 5px; height: calc(1.4em + 16px); }
.typing i { width: 6px; height: 6px; border-radius: 50%; background: currentColor; animation: dot 1s infinite; }
.typing i:nth-child(2) { animation-delay: .14s; }
.typing i:nth-child(3) { animation-delay: .28s; }
.para { margin-top: 14px; color: var(--soft); }
/* Text saved in the admin carries the old site's dark colour. */
.para :deep(b) { color: var(--ink) !important; font-weight: 500; }
.actions { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 28px; }
.actions a { display: inline-flex; align-items: center; min-height: 46px; padding: 0 22px; border-radius: 99px; background: var(--tile); font-weight: 500; transition: background-color .2s, opacity .2s; }
.actions a:hover { background: var(--press); }
.actions .solid, .actions .solid:hover { background: var(--ink); color: var(--bg); }
.actions .solid:hover { opacity: .86; }

/* One row of photos: starts in line with the text, runs off the right edge. */
.photos.strip { display: flex; gap: 10px; margin-top: clamp(64px, 8vw, 104px); padding: 0 max(20px, calc((100% - 680px) / 2)); background: none; }
.photos img { flex: none; width: auto; min-width: 200px; max-width: min(600px, 80vw); height: clamp(320px, 32vw, 460px); border-radius: 14px; background: var(--tile); object-fit: cover; }

.numbers { display: flex; gap: 32px clamp(24px, 7vw, 72px); margin-block: clamp(56px, 7vw, 88px) clamp(88px, 11vw, 136px); }
.numbers div { display: flex; flex-direction: column-reverse; justify-content: flex-end; }
dt { max-width: 14em; color: var(--soft); }
dd { font-size: clamp(2.5rem, 5vw, 3.5rem); font-weight: 600; line-height: 1.15; letter-spacing: -.04em; }

@media (prefers-reduced-motion: no-preference) {
  section > * { animation: rise .8s cubic-bezier(.22, 1, .36, 1) backwards; }
  .bubble { animation: pop .45s cubic-bezier(.2, 1.5, .4, 1) backwards; }
  .bubble.first { animation-delay: .7s; }
}
@keyframes rise { from { opacity: 0; transform: translateY(14px); } }
@keyframes pop { from { opacity: 0; transform: scale(.3); } }
@keyframes dot { 0%, 60%, 100% { opacity: .45; transform: none; } 30% { opacity: 1; transform: translateY(-3px); } }
</style>
