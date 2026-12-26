<script setup lang="ts">
definePageMeta({ layout: 'studio' })

const { data: savedReviews } = await useCachedAsyncData('reviews', () => $fetch('/api/reviews'))
const plain = (html: string) => html.replace(/<[^>]*>/g, '').replace(/&nbsp;/g, ' ').replace(/&#39;/g, '\'').replace(/&quot;/g, '"').replace(/&amp;/g, '&')
const reviews = computed(() => (savedReviews.value?.length ? savedReviews.value : fallbackReviews).map(r => ({ ...r, company: r.company.replace('Lunar Agency', 'Lunar Solutions').replace('GrayCrest Technologies Limited', 'Gray Crest'), parts: r.text.split(/<\/?b>/).map(plain) }))
  // Phrases marked bold in the admin land on the odd parts and stay highlighted.
  // Konectgate speaks first: the longest working relationship.
  .sort((a, b) => Number(b.company === 'Konectgate') - Number(a.company === 'Konectgate')))

// Split into words so each one lights up as you scroll.
const story = 'I studied chemistry before finding my way into product design, which explains why I naturally obsess over systems, structure and how things work beneath the surface.'.split(' ')

useSeoMeta({
  title: 'Chisom Chukwuemeka-Eke — Product Designer',
  description: 'Product designer for fintech and SaaS products, from research to the design system engineers build from. Open to full-time, contract and freelance work.',
  ogTitle: 'Chisom Chukwuemeka-Eke — Product Designer',
  ogDescription: 'Product designer for fintech and SaaS products, from research to the design system engineers build from. Open to full-time, contract and freelance work.',
  ogImage: 'https://chisomce.com/og/home.jpg?v=2',
  ogImageWidth: 1200,
  ogImageHeight: 630,
  ogImageType: 'image/jpeg',
  ogUrl: 'https://chisomce.com',
  ogType: 'website',
  twitterCard: 'summary_large_image',
  twitterTitle: 'Chisom Chukwuemeka-Eke — Product Designer',
  twitterDescription: 'Product designer for fintech and SaaS products, from research to the design system engineers build from. Open to full-time, contract and freelance work.',
  twitterImage: 'https://chisomce.com/og/home.jpg?v=2',
})

useHead({
  link: [{ rel: 'canonical', href: 'https://chisomce.com' }],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Person',
        name: 'Chisom Chukwuemeka-Eke',
        jobTitle: 'Product Designer',
        url: 'https://chisomce.com',
        image: 'https://chisomce.com/chisom.jpg',
        sameAs: [
          'https://linkedin.com/in/chisom-chukwuemeka-eke/',
          'https://x.com/_nanasommy_',
        ],
      }),
    },
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: 'Chisom Chukwuemeka-Eke',
        url: 'https://chisomce.com',
      }),
    },
  ],
})
</script>

<template>
  <div>
    <section class="hero text-col">
      <h1>Good products become great with the right designer.</h1>
      <p>
        I'm Chisom, a product designer who sweats the details so your users never have to, and your
        business always benefits. I design fintech and digital platforms. Right now I lead product
        design at Semplo, and before that I was the founding designer at Konectgate.
      </p>
      <div class="actions">
        <a data-cursor="Let's talk" class="btn solid" href="https://calendly.com/sommyeke/30min" target="_blank" rel="noopener"><i class="beep" />Book a call</a>
      </div>
    </section>

    <home-mockup-row />

    <section id="about">
      <div class="text-col intro">
        <h2>About me</h2>
        <p class="big"><span v-for="(word, i) in story" :key="i" :style="{ '--i': i }">{{ word + ' ' }}</span></p>
        <NuxtLink to="/about">More about me</NuxtLink>
      </div>
      <home-sticker-pile />
    </section>

    <section id="experience" class="text-col">
      <div class="head">
        <h2>Work experience</h2>
        <p>
          <a :href="resumeFile" target="_blank" rel="noopener">Resume</a>
          <a :href="resumeFile" download>Download</a>
        </p>
      </div>
      <home-company-strip />
      <ul class="jobs">
        <li v-for="job in jobs" :key="job.company">
          <h3>
            <a v-if="job.url" :href="job.url" target="_blank" rel="noopener" data-cursor="Visit">{{ job.company }}, {{ job.role }} <svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2.500 9.500l7-7M4 2.500h5.500V8" /></svg></a>
            <template v-else>{{ job.company }}, {{ job.role }}</template>
          </h3>
          <span>{{ job.dates }}</span>
          <p>{{ job.note }}</p>
        </li>
      </ul>
    </section>

    <section id="work">
      <home-project-cards><h2>Projects</h2></home-project-cards>
      <home-row-list class="text-col" :rows="projects" />
    </section>

    <section class="text-col">
      <h2>AI-assisted</h2>
      <home-ai-work />
    </section>

    <section class="text-col">
      <h2>Mini game</h2>
      <home-ship-it />
    </section>

    <section class="text-col">
      <h2>Explorations</h2>
      <home-row-list :rows="explorations" />
    </section>

    <section class="text-col">
      <h2>What people say</h2>
      <home-voices :reviews="reviews" />
    </section>

  </div>
</template>

<style scoped>
section { margin-bottom: clamp(76px, 8vw, 108px); }
h1 { font-size: clamp(1.85rem, 4.6vw, 2.5rem); font-weight: 500; line-height: 1.18; letter-spacing: -.03em; text-wrap: balance; }
.big { font-size: clamp(1.45rem, 3.4vw, 1.75rem); font-weight: 500; line-height: 1.38; letter-spacing: -.015em; text-wrap: pretty; }
h2 { margin-bottom: 18px; color: var(--soft); font-size: 1rem; font-weight: 400; }
h3 { font-size: 1rem; font-weight: 500; }
.hero > p { margin-top: 18px; color: var(--soft); }

.hero { margin: clamp(52px, 7vw, 84px) auto clamp(44px, 5vw, 64px); }
.actions { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 28px; }
.btn { display: inline-flex; align-items: center; justify-content: center; min-height: 46px; padding: 0 22px; border-radius: 99px; background: var(--tile); font-weight: 500; cursor: pointer; transition: background-color .2s, opacity .2s, transform .2s; }
.btn:hover { background: var(--press); }
.btn:active { transform: scale(.97); }
.solid, .solid:hover { background: var(--ink); color: var(--bg); }
.solid:hover { opacity: .86; }

.head a, .intro a { display: inline-block; padding: 6px 0; text-decoration: underline; text-decoration-color: var(--line); text-decoration-thickness: 1.5px; text-underline-offset: 5px; transition: text-decoration-color .2s; }
.head a:hover, .intro a:hover { text-decoration-color: currentColor; }

.intro { margin-bottom: 72px; }
.intro a { margin-top: 14px; }

.head { display: flex; align-items: baseline; justify-content: space-between; }
.head p { display: flex; gap: 20px; }
.jobs li { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 2px 20px; padding: 14px 0; }
.jobs svg { display: inline-block; width: 11px; margin-left: 3px; fill: none; stroke: var(--soft); stroke-width: 1.3; transition: transform .25s; }
.jobs h3 a:hover { text-decoration: underline; text-decoration-thickness: 1.5px; text-underline-offset: 5px; }
.jobs h3 a:hover svg { transform: translate(2px, -2px); }
.jobs span, .jobs p { color: var(--soft); }
.jobs p { grid-column: 1 / -1; max-width: 36em; }

/* Quiet arrival: a small rise, once. */
@media (prefers-reduced-motion: no-preference) {
  .hero > * { animation: rise .8s cubic-bezier(.22, 1, .36, 1) backwards; }
  .hero > :nth-child(2) { animation-delay: .08s; }
  .hero > :nth-child(3) { animation-delay: .16s; }
  /* Tied to the scroll itself. Browsers without this just show the text. */
  @supports (animation-timeline: view()) {
    .big { view-timeline: --story; }
    .big span { animation: light linear both; animation-timeline: --story; animation-range: cover calc(14% + var(--i) * 1.1%) cover calc(22% + var(--i) * 1.1%); }
    .jobs li { animation: arrive linear both; animation-timeline: view(); animation-range: entry 0% entry 130%; }
  }
}
@keyframes light { from { opacity: .22; } }
@keyframes arrive { from { opacity: 0; transform: translateY(26px); } }
@keyframes rise { from { opacity: 0; transform: translateY(14px); } }

@media (max-width: 720px) {
  .jobs li { grid-template-columns: minmax(0, 1fr); }
}
@media (prefers-reduced-motion: reduce) { .btn { transition: none; } }
</style>
