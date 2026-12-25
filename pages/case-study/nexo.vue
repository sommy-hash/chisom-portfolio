<script setup lang="ts">
definePageMeta({ layout: 'studio' })

const description = 'Case study: Nexo, a fintech concept that gives every online checkout its own virtual card. I designed the app and landing page in Figma and built the page with Claude.'
useSeoMeta({
  title: 'Nexo — Case Study — Chisom Chukwuemeka-Eke',
  description,
  ogTitle: 'Nexo — Case Study — Chisom Chukwuemeka-Eke',
  ogDescription: description,
  ogImage: 'https://chisomce.com/og/nexo.jpg',
  ogImageWidth: 1200,
  ogImageHeight: 630,
  ogImageType: 'image/jpeg',
  ogUrl: 'https://chisomce.com/case-study/nexo',
  ogType: 'article',
  twitterCard: 'summary_large_image',
  twitterTitle: 'Nexo — Case Study — Chisom Chukwuemeka-Eke',
  twitterDescription: description,
  twitterImage: 'https://chisomce.com/og/nexo.jpg',
})
useHead({ link: [{ rel: 'canonical', href: 'https://chisomce.com/case-study/nexo' }] })

const livePage = 'https://chisomce.com/nexo'

const heroScreens = [
  { file: 'on2', alt: 'Onboarding screen with a blue disposable card' },
  { file: 'home', alt: 'Home screen with balance, active cards and recent activity' },
  { file: 'cards-dark', alt: 'Card details screen in the dark theme' },
  { file: 'on3', alt: 'Onboarding screen with three cards in a wallet' },
]

const facts = [
  { label: 'My role', value: 'Design and build' },
  { label: 'Type', value: 'Fintech concept' },
  { label: 'Made with', value: 'Figma and Claude' },
  { label: 'Delivered', value: 'App screens, live landing page' },
]

const themes = [
  { light: '/case-study/nexo-home.webp', dark: '/case-study/nexo-home-dark.webp', alt: 'Nexo home screen' },
  { light: '/case-study/nexo-cards.webp', dark: '/case-study/nexo-cards-dark.webp', alt: 'Nexo card details screen' },
]
</script>

<template>
  <article>
    <header class="text-col">
      <NuxtLink to="/#work" class="back">Back to work</NuxtLink>
      <h1>Nexo gives every checkout its own card.</h1>
      <p>
        Make a card for one shop, cap what it can spend, and freeze it the moment something feels
        off. Your real card stays out of it.
      </p>
      <p class="stores">
        <a :href="livePage" target="_blank" rel="noopener" data-cursor="Visit site">Live page <svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2.500 9.500l7-7M4 2.500h5.500V8" /></svg></a>
      </p>
    </header>

    <div class="wide shot phones">
      <img v-for="s in heroScreens" :key="s.file" :src="`/case-study/nexo-${s.file}.webp`" :alt="s.alt" width="600" height="1298">
    </div>

    <dl class="text-col facts">
      <div v-for="f in facts" :key="f.label"><dt>{{ f.label }}</dt><dd>{{ f.value }}</dd></div>
    </dl>

    <section class="text-col">
      <h2>The problem</h2>
      <p class="big">Your card number has been places you haven't.</p>
      <p>
        You gave it to a shop that no longer exists, and to a free trial you meant to cancel. It's
        one number, shared with every merchant you've ever trusted for four minutes. If one of them
        slips, <strong>the card you use for everything is exposed</strong>.
      </p>
      <p>
        Nexo turns that around. Each merchant gets a card of its own, and you decide when that card
        ends.
      </p>
    </section>

    <section class="wide try">
      <div class="play" data-cursor="Freeze me"><home-nexo-card /></div>
      <div>
        <h2>Try it</h2>
        <p class="big">Freeze one card. The rest carry on.</p>
        <p>
          When a site feels off, one tap pauses the card you gave it. Your other cards belong to
          other shops, so nothing else stops.
        </p>
      </div>
    </section>

    <ol class="wide takeaways">
      <li>One card.</li>
      <li>One site.</li>
      <li>One life.</li>
    </ol>

    <section>
      <div class="text-col">
        <h2>Onboarding</h2>
        <p class="big">Three screens, one promise each.</p>
        <p>
          Make a card in seconds. Use it on sites you don't trust. Keep them all in one wallet. The
          card is the biggest thing on every screen, so the idea lands before you've read a word.
          You can also look around as a guest before signing up.
        </p>
      </div>
      <drag-strip src="/case-study/nexo-onboarding.webp" alt="Onboarding screens in light and dark" :width="3086" :height="1041" />
    </section>

    <section>
      <div class="text-col">
        <h2>Everyday use</h2>
        <p class="big">Every card says what it's for.</p>
        <p>
          Each one is named after the shop it belongs to, and shows its limit, what's been spent and
          whether it's active or frozen. Each has its own colour too, so you can spot the right card
          before reading it. The rest of the app stays black, white and grey.
        </p>
        <p>
          On the card screen, every detail has its own copy button, because the next stop is usually
          a checkout form.
        </p>
      </div>
      <div class="wide wiper"><theme-wipe :screens="themes" /></div>
    </section>

    <section>
      <div class="text-col">
        <h2>The landing page</h2>
        <p class="big">The app is calm. The page gets to be loud.</p>
        <p>
          Its job is to make you want a card, so it opens with “Nothing should outlive the purchase”
          and keeps that voice all the way down. I designed it in Figma, then built it with Claude.
        </p>
      </div>
      <div class="wide shot"><img src="/case-study/nexo-landing.webp" alt="Nexo landing page: Nothing should outlive the purchase" width="1800" height="1223" loading="lazy"></div>
      <p class="text-col">Freeze, limits and alerts each get a moment of their own as you scroll.</p>
      <drag-strip src="/case-study/nexo-features.webp" alt="Landing page sections for freeze, limits and alerts" :width="4368" :height="874" />
    </section>

    <section class="text-col">
      <h2>Where it stands</h2>
      <p class="big">It's a concept, with a page you can use today.</p>
      <p>
        Nexo isn't a real bank, so there are no user numbers to show. What you can do is open the
        page and freeze a card yourself.
      </p>
      <p class="stores">
        <a :href="livePage" target="_blank" rel="noopener" data-cursor="Visit site">Live page <svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2.500 9.500l7-7M4 2.500h5.500V8" /></svg></a>
      </p>
    </section>

    <nav class="text-col next" aria-label="Next case study">
      <h2>Next case study</h2>
      <NuxtLink to="/case-study/mediconect">Mediconect brings the doctor to you</NuxtLink>
    </nav>
  </article>
</template>

<style scoped src="~/assets/css/case-study.css"></style>
<style scoped>
.phones { --tint: #e6e3f4; display: flex; justify-content: center; gap: 2.6%; aspect-ratio: 1440 / 600; background: var(--tint); }
.phones img { flex: none; width: 20.5%; height: auto; align-self: flex-start; margin-top: 5%; mix-blend-mode: normal; }
.phones img:nth-child(even) { margin-top: 9%; }
.play { background: #e6e3f4; }
:global(html[data-theme='dark'] .studio .phones) { background: #1e1a33; }
:global(html[data-theme='dark'] .studio article .play) { background: #1e1a33; }
/* The three card colours from the app. */
.takeaways li { background: #35208f; }
.takeaways li:nth-child(2) { background: #1a5c94; }
.takeaways li:nth-child(3) { background: #0a6149; }
.wiper { margin-top: 40px; }
@media (max-width: 720px) {
  .phones { height: 320px; aspect-ratio: auto; gap: 14px; }
  .shot.phones img { width: 40%; height: auto; }
  .shot:not(.phones) img { height: auto; }
}
</style>
