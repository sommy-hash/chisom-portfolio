<script setup lang="ts">
definePageMeta({ layout: 'studio' })

useSeoMeta({
  title: 'Rambini — Case Study — Chisom Chukwuemeka-Eke',
  description:
    'Case study: Rambini, a swipe-to-order food app. How I took a two-sided food marketplace from research to a production-ready design system and twelve end-to-end flows across diner, vendor, and admin surfaces.',
  ogTitle: 'Rambini — Case Study — Chisom Chukwuemeka-Eke',
  ogDescription:
    'A swipe-to-order food app — from research to a production-ready design system and twelve end-to-end flows across three surfaces.',
  ogImage: 'https://chisomce.com/og/rambini.jpg?v=2',
  ogImageWidth: 1200,
  ogImageHeight: 630,
  ogImageType: 'image/jpeg',
  ogUrl: 'https://chisomce.com/case-study/rambini',
  ogType: 'article',
  twitterCard: 'summary_large_image',
  twitterTitle: 'Rambini — Case Study — Chisom Chukwuemeka-Eke',
  twitterDescription:
    'A swipe-to-order food app — from research to a production-ready design system and twelve end-to-end flows.',
  twitterImage: 'https://chisomce.com/og/rambini.jpg?v=2',
})

useHead({
  link: [{ rel: 'canonical', href: 'https://chisomce.com/case-study/rambini' }],
})

// Live store listings.
const stores = [
  { name: 'App Store', url: 'https://apps.apple.com/ng/app/rambini/id6752489250' },
  { name: 'Google Play', url: 'https://play.google.com/store/apps/details?id=com.rambini.rambini' },
]

const facts = [
  { label: 'My role', value: 'Product designer, the only one' },
  { label: 'Timeline', value: '4 weeks' },
  { label: 'Made for', value: 'Diners, vendors and admins' },
  { label: 'Delivered', value: 'Research, design system, 12 flows' },
]

const interviews = [
  { role: 'Orders food often', quote: 'I usually open three or four restaurants before deciding. Most times I don\'t know what I want, I just know I\'m hungry.', pain: 'Too many options wear people out.' },
  { role: 'University student', quote: 'I order based on cravings. If I see something that looks good, that\'s usually what I buy.', pain: 'Looks matter more than restaurant names.' },
  { role: 'Young professional', quote: 'I spend more time choosing food than actually placing the order.', pain: 'Finding food feels slow.' },
  { role: 'Restaurant owner', quote: 'The bigger restaurants always appear first. Newer vendors barely get seen.', pain: 'Established vendors get all the attention.' },
  { role: 'Small food vendor', quote: 'We have great food but people don\'t reach our menu because they never discover us.', pain: 'Good food goes unseen.' },
]

const takeaways = [
  'Users decide by mood, not restaurant.',
  'Discovery should be visual.',
  'Vendors need fairer exposure.',
]

const colours = [
  { name: 'Primary 500', hex: '#D72323' },
  { name: 'Primary 700', hex: '#A61D1D' },
  { name: 'Primary 900', hex: '#590F0F' },
  { name: 'Success', hex: '#04B34F' },
  { name: 'Error', hex: '#A6192E' },
  { name: 'Warning', hex: '#FF9900' },
  { name: 'Text', hex: '#313131' },
  { name: 'Secondary text', hex: '#50555C' },
  { name: 'Grey 100', hex: '#D9D9D9' },
  { name: 'Black', hex: '#121212' },
]

const flows = [
  { name: 'Discover and order', file: 'flow-discover', width: 3577, text: 'The whole product lives or dies here. The card carries only what changes a decision: dish, vendor, price, distance and prep time. Order and Pass buttons make the gesture clear to first-timers, and a tap opens the full detail.' },
  { name: 'Onboarding', file: 'flow-onboarding', width: 6670, text: 'Getting in had to be near-frictionless: OTP over passwords, the fewest fields I could justify, and explicit typing, error and success states so people always knew where they stood.' },
  { name: 'Cart and payments', file: 'flow-cart', width: 3559, text: 'Once a craving becomes an order, the job is speed and trust: a clear cart, a wallet for repeat use, and a deliberate confirmation so no one clears an order by accident.' },
  { name: 'The vendor side', file: 'flow-vendor', width: 5353, text: 'A swipe is only delightful if a real vendor can fulfil it. Vendors register, get verified, manage their menu, take orders and withdraw payouts from a wallet. It\'s the unglamorous half that makes the marketplace work.' },
]
</script>

<template>
  <article class="rambini">
    <header class="text-col">
      <NuxtLink to="/#work" class="back">Back to work</NuxtLink>
      <h1>Rambini turns “what do I eat?” into a swipe.</h1>
      <p>
        Swipe right to order, left to pass. It turns the daily food decision into a few quick taps,
        and connects diners with the good vendors nearby.
      </p>
      <p class="stores">
        <a v-for="s in stores" :key="s.name" :href="s.url" target="_blank" rel="noopener" data-cursor="Get the app">{{ s.name }} <svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2.500 9.500l7-7M4 2.500h5.500V8" /></svg></a>
      </p>
    </header>

    <div class="wide shot"><img src="/case-study/impact-phones.webp" alt="Four Rambini screens: welcome, meal details, order confirmed and vendor orders" width="1440" height="560"></div>

    <dl class="text-col facts">
      <div v-for="f in facts" :key="f.label"><dt>{{ f.label }}</dt><dd>{{ f.value }}</dd></div>
    </dl>

    <section class="text-col">
      <h2>The problem</h2>
      <p class="big">Deciding what to eat is exhausting, and good vendors stay invisible.</p>
      <p>
        Open almost any food app and you're handed homework. Scroll a wall of menus, compare options
        you can't really picture, second-guess, abandon. All the effort sits with the diner, at the
        exact moment they're hungry and least patient. Meanwhile the smaller neighbourhood vendors
        get buried. Without the ratings or ad spend of the big chains, <strong>they're never found</strong>.
      </p>
      <p>
        That was the tension. <strong>Trim</strong> the options and you starve vendors of
        visibility. <strong>Show everything</strong> and you've rebuilt the endless menu. The swipe
        became the bridge: one dish at a time, decided in a second, weighted toward what's nearby.
      </p>
    </section>

    <section class="wide try">
      <div class="play" data-cursor="Swipe me"><home-rambini-swipe /></div>
      <div>
        <h2>Try it</h2>
        <p class="big">One dish, one decision.</p>
        <p>
          This is the whole idea. Price, distance and prep time sit on every card, so saying yes
          never feels like a gamble.
        </p>
      </div>
    </section>

    <section class="text-col">
      <h2>What people told me</h2>
      <p class="big">People don't browse with a goal. They decide by craving.</p>
      <p>
        I ordered food the way our users would, across the apps already out there, and talked to both
        sides: diners who order most weeks, and vendors trying to grow. It moved the brief from
        “build a better menu” to “help people decide”.
      </p>
      <ul class="notes">
        <li v-for="n in interviews" :key="n.role">
          <blockquote>“{{ n.quote }}”</blockquote>
          <span>{{ n.role }}</span><b>{{ n.pain }}</b>
        </li>
      </ul>
    </section>

    <ol class="wide takeaways">
      <li v-for="t in takeaways" :key="t">{{ t }}</li>
    </ol>

    <section>
      <div class="text-col">
        <h2>Sketching</h2>
        <p class="big">The hard part wasn't the gesture. It was the card.</p>
        <p>
          I tried the obvious layouts first, a scrollable feed and a category grid, and dropped them
          quickly because both rebuilt the scroll-and-compare fatigue. Then the real question: what
          does a hungry person need to commit in a second? I sketched versions with more and less on
          them until the card earned only the things that change a decision.
        </p>
      </div>
      <div class="wide shot"><img src="/case-study/wireframes.webp" alt="Hand-drawn wireframes on paper" width="1440" height="600" loading="lazy"></div>
    </section>

    <section>
      <div class="text-col">
        <h2>Testing</h2>
        <p class="big">Pretty cards made people hesitate.</p>
        <p>
          Early prototypes had beautiful, near-empty cards, and people didn't trust them. Putting
          price, distance and prep time right on the card removed that hesitation. I also made Order
          and Pass explicit instead of leaning on the gesture alone.
        </p>
      </div>
      <div class="wide shot"><img src="/case-study/before-after.webp" alt="The meal card before and after adding price, distance and prep time" width="1440" height="640" loading="lazy"></div>
      <p class="text-col">
        Testing also surfaced the unglamorous gaps: no vendors nearby, a cleared cart, a failed
        verification. So I designed the empty and error states as real screens.
      </p>
      <drag-strip src="/case-study/empty-states.webp" alt="Empty and error states" :width="4608" :height="1040" />
    </section>

    <section>
      <div class="text-col">
        <h2>The finished flows</h2>
        <p class="big">Both sides of the marketplace, grouped by what someone is trying to do.</p>
      </div>
      <div v-for="f in flows" :key="f.file" class="flow">
        <div class="text-col"><h3>{{ f.name }}</h3><p>{{ f.text }}</p></div>
        <drag-strip :src="`/case-study/${f.file}.webp`" :alt="`${f.name} screens`" :width="f.width" :height="1040" />
      </div>
    </section>

    <section>
      <div class="text-col">
        <h2>Design system</h2>
        <p class="big">One system across two apps and an admin portal.</p>
        <p>
          Three surfaces had to feel like one product, and I was the only person maintaining them. I
          defined every state up front, from buttons and fields to toasts, modals and the swipe card
          itself, so nothing was left for engineering to interpret. A new screen became assembly
          instead of invention.
        </p>
      </div>
      <ul class="wide colours">
        <li v-for="c in colours" :key="c.hex" tabindex="0" :style="{ background: c.hex }" :class="{ light: ['#D9D9D9', '#FF9900', '#04B34F'].includes(c.hex) }"><span>{{ c.name }}<br>{{ c.hex }}</span></li>
      </ul>
      <p class="text-col type"><span>Trujillo VF for display</span><span>Lato for body, 12 to 24px</span></p>
      <drag-strip src="/case-study/components.webp" alt="Buttons, dropdowns, verification cards, swipe cards and modals" :width="4117" :height="1500" tall />
    </section>

    <section class="text-col">
      <h2>Where it landed</h2>
      <p class="big">Rambini is live on iOS and Android.</p>
      <p>
        It came together as a production-ready design system and twelve end-to-end flows across three
        surfaces: a complete, buildable product rather than a handful of hero screens. That's what
        made covering both sides of the marketplace realistic for a single designer.
      </p>
      <p class="stores">
        <a v-for="s in stores" :key="s.name" :href="s.url" target="_blank" rel="noopener" data-cursor="Get the app">{{ s.name }} <svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2.500 9.500l7-7M4 2.500h5.500V8" /></svg></a>
      </p>
    </section>

    <nav class="text-col next" aria-label="Next case study">
      <h2>Next case study</h2>
      <NuxtLink to="/case-study/nexo">Nexo gives every checkout its own card</NuxtLink>
    </nav>
  </article>
</template>

<style scoped src="~/assets/css/case-study.css"></style>

<style scoped>
:global(html[data-theme='dark'] .studio .rambini .play) { background: #2b1a17; }
</style>
