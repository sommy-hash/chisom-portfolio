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
  <article class="nexo">
    <header class="text-col">
      <NuxtLink to="/#work" class="back">Back to work</NuxtLink>
      <h1>Nexo gives every checkout its own card.</h1>
      <p>
        A fintech concept for paying online without handing over your real card. You make a virtual
        card for one shop, set what it can spend, and freeze it if something feels off.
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
      <p class="big">We type the same card number into every site.</p>
      <p>
        The shop you trust gets it. So does the one you found ten minutes ago, and the free trial
        you meant to cancel. If one of them leaks it, you have to block
        <strong>the card that pays for everything else</strong>.
      </p>
      <p>
        I wanted a problem on one site to stay on that site. So in Nexo, every shop gets a card of
        its own, with its own limit, and you decide when it stops working.
      </p>
    </section>

    <section class="wide try">
      <div class="play" data-cursor="Freeze me"><home-nexo-card /></div>
      <div>
        <h2>Try it</h2>
        <p class="big">Freeze one card. The rest carry on.</p>
        <p>
          If a site worries you, you're probably in a hurry. So Freeze sits right under the card, not
          inside settings. Your other cards belong to other shops, so your subscriptions keep going.
        </p>
      </div>
    </section>

    <ol class="wide takeaways">
      <li>Name the card after the shop.</li>
      <li>Show the limit on the card itself.</li>
      <li>Keep Freeze one tap away.</li>
    </ol>

    <section>
      <div class="text-col">
        <h2>Onboarding</h2>
        <p class="big">The idea had to make sense before the sign-up.</p>
        <p>
          A card you can throw away takes some explaining. I kept it to three short screens and made
          the cards the biggest thing on each one, so the picture does most of the work.
        </p>
        <p>
          The last screen lets you in as a guest. An app about sharing less shouldn't start by asking
          for everything.
        </p>
      </div>
      <drag-strip src="/case-study/nexo-onboarding.webp" alt="Onboarding screens in light and dark" :width="3086" :height="1041" />
    </section>

    <section>
      <div class="text-col">
        <h2>Everyday use</h2>
        <p class="big">More cards meant a new problem: telling them apart.</p>
        <p>
          Nobody remembers a card by its number. So each one carries the shop's name, what it's for,
          its limit, and whether it's active or frozen. Each has its own colour too, and I kept the
          rest of the app mostly black, white and grey so the cards stand out.
        </p>
        <p>
          You'd usually open a card's details halfway through paying for something. That's why the
          name, number, CVV and expiry date each have their own copy button.
        </p>
      </div>
      <div class="wide wiper"><theme-wipe :screens="themes" /></div>
    </section>

    <section>
      <div class="text-col">
        <h2>The landing page</h2>
        <p class="big">The app stays calm, so the page could be louder.</p>
        <p>
          Card safety isn't a thrilling subject, so I gave the page some attitude. It opens with
          “Nothing should outlive the purchase”, and later has a word with the site that made you type
          your CVV in Comic Sans.
        </p>
        <p>
          I designed it in Figma and built it with Claude, which let me try ideas in the browser
          quickly instead of guessing how they'd feel.
        </p>
      </div>
      <div class="wide shot"><img src="/case-study/nexo-landing.webp" alt="Nexo landing page: Nothing should outlive the purchase" width="1800" height="1223" loading="lazy"></div>
      <p class="text-col">I'd rather show a feature than describe it. As you scroll, you see a card to freeze, cards with their limits, and payments coming in as alerts.</p>
      <drag-strip src="/case-study/nexo-features.webp" alt="Landing page sections for freeze, limits and alerts" :width="4368" :height="874" />
    </section>

    <section class="text-col">
      <h2>Where it stands</h2>
      <p class="big">It's a concept, so there are no user numbers to show.</p>
      <p>
        The app screens are designed in light and dark, and the landing page is live. The first thing
        I'd test next is the habit: would people make a new card for each shop, or make one and use
        it everywhere?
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
:global(html[data-theme='dark'] .studio .nexo .phones) { background: #1e1a33; }
:global(html[data-theme='dark'] .studio .nexo .play) { background: #1e1a33; }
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
