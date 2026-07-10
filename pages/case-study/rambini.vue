<script setup lang="ts">
definePageMeta({ layout: 'inner' })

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

const meta = [
  { label: 'Role', value: 'Product Designer' },
  { label: 'Timeline', value: '4 Weeks' },
  { label: 'Tools', value: 'Figma' },
  { label: 'Platform', value: 'iOS & Mobile' },
]

const snapshot = [
  { label: 'Context', value: 'Self-directed product project' },
  { label: 'Audience', value: 'Diners + Vendors + Admin' },
  { label: 'Deliverables', value: 'Research, design system, 12 hi-fi flows' },
]

const interviews = [
  {
    who: 'Participant 01',
    role: 'Frequent Food Delivery User',
    quote:
      '“I usually open three or four restaurants before deciding. Most times I don\'t know what I want, I just know I\'m hungry.”',
    pain: 'Decision fatigue from large menus and too many options.',
  },
  {
    who: 'Participant 02',
    role: 'University Student',
    quote: '“I order based on cravings. If I see something that looks good, that\'s usually what I buy.”',
    pain: 'Visual appeal influences decisions more than restaurant names.',
  },
  {
    who: 'Participant 03',
    role: 'Young Professional',
    quote: '“I spend more time choosing food than actually placing the order.”',
    pain: 'Discovery feels slow and overwhelming.',
  },
  {
    who: 'Participant 04',
    role: 'Restaurant Owner',
    quote: '“The bigger restaurants always appear first. Newer vendors barely get seen.”',
    pain: 'Visibility is concentrated among established vendors.',
  },
  {
    who: 'Participant 05',
    role: 'Small Food Vendor',
    quote: '“We have great food but people don\'t reach our menu because they never discover us.”',
    pain: 'Limited exposure despite quality offerings.',
  },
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
  { name: 'Secondary Text', hex: '#50555C' },
  { name: 'Grey 100', hex: '#D9D9D9' },
  { name: 'Black', hex: '#121212' },
]

const typeScale = [
  { size: '24px', label: 'Large Title', px: 24, weight: 700 },
  { size: '20px', label: 'Small Title', px: 20, weight: 700 },
  { size: '16px', label: 'Large Body Text', px: 16, weight: 500 },
  { size: '14px', label: 'Small Body Text', px: 14, weight: 500 },
  { size: '12px', label: 'Extra Small Body Text', px: 12, weight: 500 },
]

// Live store listings.
const appStoreUrl = 'https://apps.apple.com/ng/app/rambini/id6752489250'
const playStoreUrl = 'https://play.google.com/store/apps/details?id=com.rambini.rambini'
</script>

<template>
  <div class="max-w-[1120px] mx-auto px-[20px] pt-[60px] max-md:pt-[40px] pb-[80px] max-md:pb-[64px]">
    <!-- Back link -->
    <NuxtLink
      to="/projects"
      class="group font-mulish text-[#999999] text-[14px]/[20px] tracking-[0.02em] font-medium inline-flex items-center gap-[8px] max-md:gap-[6px] mb-[26px] max-md:mb-[18px] transition-colors duration-200 hover:text-[#2A2A2A]"
    >
      <span class="inline-flex transition-transform duration-300 ease-out group-hover:-translate-x-[3px]">
        <icons-arrow-left />
      </span>
      Back to Portfolio
    </NuxtLink>

    <!-- Title block -->
    <div data-aos="fade-up" class="flex items-center gap-[10px] mb-[18px]">
      <span class="font-mulish text-[#2A2A2A] text-[13px]/[18px] tracking-[0.02em] bg-[#F5F5F5] rounded-full px-[16px] py-[7px] font-semibold">
        Case Study
      </span>
      <span class="font-mulish text-[#2A2A2A] text-[13px]/[18px] tracking-[0.02em] bg-[#F5F5F5] rounded-full px-[16px] py-[7px] font-semibold">
        Mobile App
      </span>
    </div>
    <h1
      data-aos="fade-up"
      data-aos-delay="60"
      class="font-afacad font-medium text-[#2A2A2A] text-[44px]/[52px] max-md:text-[32px]/[40px]"
    >
      Rambini
    </h1>
    <p
      data-aos="fade-up"
      data-aos-delay="120"
      class="font-mulish text-[#999999] text-[18px]/[28px] max-md:text-[15px]/[24px] font-medium mt-[14px] max-w-[860px]"
    >
      A swipe-to-order food app — swipe right to order, left to pass — that turns the daily
      “what do I eat?” decision into a few quick taps, connecting diners with nearby vendors.
    </p>

    <div class="my-[36px] max-md:my-[28px]"><dashed-divider /></div>

    <!-- Meta row -->
    <div class="grid grid-cols-4 max-md:grid-cols-2 gap-y-[24px] gap-x-[24px]">
      <div v-for="(m, i) in meta" :key="m.label" data-aos="fade-up" :data-aos-delay="i * 80">
        <p class="font-mulish uppercase tracking-[0.08em] text-[#999999] text-[12px]/[16px] font-semibold">
          {{ m.label }}
        </p>
        <p class="font-afacad font-medium text-[#2A2A2A] text-[20px]/[26px] max-md:text-[18px]/[24px] mt-[8px]">
          {{ m.value }}
        </p>
      </div>
    </div>

    <!-- Hero phones -->
    <div class="mt-[44px] max-md:mt-[32px] overflow-x-auto cs-wide cs-scrollrow max-md:pb-[10px]" data-aos="fade-up">
      <img
        src="/case-study/hero-phones.png"
        alt="Rambini app — meal card, welcome screen, and home"
        class="w-full max-md:w-auto max-md:h-[460px] max-md:max-w-none"
      />
    </div>

    <div class="my-[56px] max-md:my-[40px]"><dashed-divider /></div>

    <!-- OVERVIEW -->
    <section class="grid grid-cols-[1.1fr_0.9fr] max-md:grid-cols-1 gap-[48px] max-md:gap-[28px] items-start">
      <div>
        <p data-aos="fade-up" class="cs-eyebrow">Overview</p>
        <h2 data-aos="fade-up" class="cs-h2 mt-[14px]">
          A Two-Sided Food Marketplace Built Around A Swipe
        </h2>
        <p data-aos="fade-up" data-aos-delay="80" class="cs-body mt-[18px]">
          Rambini reframes food ordering as discovery. Instead of scrolling endless menus, diners
          swipe through dishes from nearby vendors — right to order, left to pass — with price,
          distance and prep time surfaced on every card.
        </p>
        <p data-aos="fade-up" data-aos-delay="120" class="cs-body mt-[16px]">
          The product spans two audiences and an admin layer: a <strong class="cs-strong">diner app</strong>
          (discover, cart, payments, wallet, profile), a <strong class="cs-strong">vendor side</strong>
          (registration, menu, orders, wallet) and an <strong class="cs-strong">admin portal</strong> —
          all sharing one design system.
        </p>
      </div>

      <!-- Snapshot card -->
      <div data-aos="fade-up" data-aos-delay="120" class="bg-[#F5F5F5] rounded-[22px] p-[28px] max-md:p-[22px]">
        <div class="flex items-center justify-between">
          <p class="font-mulish uppercase tracking-[0.08em] text-[#999999] text-[12px]/[16px] font-semibold">
            Snapshot
          </p>
          <span class="w-[10px] h-[10px] rounded-full bg-[#0A0A0A] inline-block" />
        </div>
        <div class="mt-[22px] flex flex-col gap-[20px]">
          <div v-for="s in snapshot" :key="s.label">
            <p class="font-mulish uppercase tracking-[0.08em] text-[#999999] text-[12px]/[16px] font-semibold">
              {{ s.label }}
            </p>
            <p class="font-afacad font-medium text-[#2A2A2A] text-[19px]/[26px] max-md:text-[17px]/[24px] mt-[6px]">
              {{ s.value }}
            </p>
          </div>
        </div>
      </div>
    </section>

    <div class="my-[56px] max-md:my-[40px]"><dashed-divider /></div>

    <!-- THE PROBLEM -->
    <section class="grid grid-cols-[0.85fr_1.15fr] max-md:grid-cols-1 gap-[48px] max-md:gap-[24px] items-center">
      <div data-aos="fade-up" class="flex justify-center">
        <img src="/case-study/illustration.png" alt="A hungry diner scrolling on their phone" class="w-[78%] max-md:w-[58%]" />
      </div>
      <div>
        <p data-aos="fade-up" class="cs-eyebrow">The Problem</p>
        <h2 data-aos="fade-up" class="cs-h2 mt-[14px]">
          Deciding What To Eat Is Exhausting. Good Vendors Stay Invisible.
        </h2>
        <p data-aos="fade-up" data-aos-delay="80" class="cs-body mt-[18px]">
          Open almost any food app and you're handed homework. Scroll a wall of menus, compare
          options you can't really picture, second-guess, abandon. All the effort sits with the
          diner — at the exact moment they're hungry and least patient. At the same time, the
          smaller neighbourhood vendors people would actually love get buried: without the ratings
          volume or ad spend of the big chains, they never surface,
          <strong class="cs-strong">so they're never found</strong>.
        </p>
        <p data-aos="fade-up" data-aos-delay="120" class="cs-body mt-[16px]">
          That was the tension I had to design around. <strong class="cs-strong">Trim</strong> the
          diner's options to kill the fatigue and you starve vendors of visibility;
          <strong class="cs-strong">show everything</strong> to be fair to vendors and you've just
          rebuilt the endless menu. The swipe became the bridge — one dish at a time, decided in a
          second, with discovery weighted toward what's genuinely nearby.
        </p>
      </div>
    </section>

    <div class="my-[56px] max-md:my-[40px]"><dashed-divider /></div>

    <!-- MY ROLE -->
    <section class="grid grid-cols-[1.15fr_0.85fr] max-md:grid-cols-1 gap-[48px] max-md:gap-[24px] items-center">
      <div>
        <p data-aos="fade-up" class="cs-eyebrow">My Role</p>
        <h2 data-aos="fade-up" class="cs-h2 mt-[14px]">I Owned The Product End To End</h2>
        <p data-aos="fade-up" data-aos-delay="80" class="cs-body mt-[18px]">
          I took Rambini from early research through to a production-ready design system and
          high-fidelity UI across all three surfaces — the diner app, the vendor app, and the admin
          portal. That meant framing the problem, running the discovery, making the core interaction
          bet, and then building the system that held twelve flows together.
          <strong class="cs-strong">I was the only designer on it</strong>, so the system was as much
          a tool for keeping myself consistent as it was a deliverable for engineering.
        </p>
      </div>
      <div data-aos="fade-up" class="flex justify-center max-md:order-first">
        <img src="/case-study/icon-bulb.png" alt="" class="w-[180px] max-md:w-[130px]" />
      </div>
    </section>

    <div class="my-[56px] max-md:my-[40px]"><dashed-divider /></div>

    <!-- THE PROCESS -->
    <section>
      <p data-aos="fade-up" class="cs-eyebrow">The Process</p>
      <h2 data-aos="fade-up" class="cs-h2 mt-[14px]">From A Messy Idea To A Structured Product</h2>

      <!-- 1. Research & Framing -->
      <h3 data-aos="fade-up" class="cs-h3 mt-[44px] max-md:mt-[32px]">1.&nbsp;&nbsp;Research &amp; Framing</h3>
      <p data-aos="fade-up" data-aos-delay="80" class="cs-body mt-[16px]">
        I started by ordering food the way our users would — across the apps already out there — and
        talking to both sides of the transaction: diners who order most weeks, and vendors trying to
        grow. The same two things kept surfacing. Diners rarely browse with a goal; they decide by
        craving and mood, then reverse-engineer a choice from a menu that isn't built for that. And
        vendors described being buried — visibility flowed to whoever was biggest, not whoever was
        closest or best. That quietly reframed the brief from “build a better menu” to “help people
        decide,” which is what pointed me toward a swipe.
      </p>

      <p class="cs-eyebrow mt-[36px]" data-aos="fade-up">Interview Notes</p>
      <div class="mt-[20px] grid grid-cols-5 max-lg:grid-cols-3 max-md:grid-cols-1 gap-[18px] items-start">
        <div
          v-for="(n, i) in interviews"
          :key="n.who"
          data-aos="fade-up"
          :data-aos-delay="i * 70"
          class="cs-sticky cs-sticky--yellow"
        >
          <p class="font-mulish font-bold text-[#2A2A2A] text-[14px]/[20px]">{{ n.who }}</p>
          <p class="font-mulish text-[#2A2A2A] text-[13px]/[19px] mt-[2px]">{{ n.role }}</p>
          <p class="font-mulish text-[#2A2A2A]/85 text-[13px]/[19px] mt-[12px]">{{ n.quote }}</p>
          <p class="font-mulish font-bold text-[#2A2A2A] text-[13px]/[19px] mt-[14px]">Pain Point:</p>
          <p class="font-mulish text-[#2A2A2A]/85 text-[13px]/[19px] mt-[2px]">{{ n.pain }}</p>
          <p class="font-mulish italic text-[#2A2A2A]/45 text-[11px]/[16px] mt-[16px]">Chisom Chukwuemeka-Eke</p>
        </div>
      </div>

      <p class="cs-eyebrow mt-[40px]" data-aos="fade-up">My Takeaway</p>
      <div class="mt-[20px] grid grid-cols-3 max-md:grid-cols-1 gap-[18px] items-start">
        <div
          v-for="(t, i) in takeaways"
          :key="t"
          data-aos="fade-up"
          :data-aos-delay="i * 80"
          class="cs-sticky cs-sticky--pink min-h-[190px] flex flex-col"
        >
          <p class="font-mulish font-semibold text-[#2A2A2A] text-[16px]/[24px]">{{ t }}</p>
          <p class="font-mulish italic text-[#2A2A2A]/45 text-[11px]/[16px] mt-auto pt-[16px]">Chisom Chukwuemeka-Eke</p>
        </div>
      </div>

      <!-- 2. Low-Fidelity Wireframes -->
      <h3 data-aos="fade-up" class="cs-h3 mt-[52px] max-md:mt-[40px]">2.&nbsp;&nbsp;Low-Fidelity Wireframes</h3>
      <p data-aos="fade-up" data-aos-delay="80" class="cs-body mt-[16px]">
        In wireframes I tried the obvious layouts first; a scrollable feed, a category grid, and
        dropped them quickly: both just rebuilt the scroll-and-compare fatigue I was trying to
        remove. The swipe forced a healthier constraint; one dish, one decision, right or left. The
        harder problem at low fidelity wasn't the gesture, it was the card. What does a hungry person
        actually need to commit in a second? I sketched versions with more and less on them until the
        card earned only the things that change a decision, nothing else.
      </p>
      <div class="mt-[28px] cs-wide overflow-x-auto cs-scrollrow max-md:pb-[10px]" data-aos="fade-up">
        <img src="/case-study/wireframes.png" alt="Hand-drawn low-fidelity wireframes" class="w-full max-md:w-auto max-md:h-[460px] max-md:max-w-none" />
      </div>

      <!-- 3. Testing & Iteration -->
      <h3 data-aos="fade-up" class="cs-h3 mt-[52px] max-md:mt-[40px]">3.&nbsp;&nbsp;Testing &amp; Iteration</h3>
      <p data-aos="fade-up" data-aos-delay="80" class="cs-body mt-[16px]">
        Early prototypes had beautiful, near-empty cards — and people hesitated to swipe because they
        didn't trust them. Putting price, distance and prep time right on the card removed that
        hesitation; committing stopped feeling like a gamble. I also made the Order and Pass actions
        explicit instead of leaning on the gesture alone, so first-time users weren't left guessing.
        And testing surfaced the unglamorous gaps — no vendors nearby, a cleared cart, a failed
        verification — so I designed the empty and error states as real screens rather than
        afterthoughts.
      </p>
      <div class="mt-[28px] cs-wide overflow-x-auto cs-scrollrow max-md:pb-[10px]" data-aos="fade-up">
        <img src="/case-study/before-after.png" alt="Before and after — adding price, distance and prep time to the card" class="w-full max-md:w-auto max-md:h-[460px] max-md:max-w-none" />
      </div>
      <div class="mt-[28px] overflow-x-auto cs-scrollrow pb-[12px]" data-aos="fade-up">
        <img src="/case-study/empty-states.png" alt="Empty and error states designed as real screens" class="h-[600px] max-md:h-[440px] w-auto max-w-none" />
      </div>
      <p class="cs-caption mt-[14px]" data-aos="fade-up">Empty States</p>
    </section>

    <div class="my-[56px] max-md:my-[40px]"><dashed-divider /></div>

    <!-- DESIGN SYSTEM -->
    <section>
      <p data-aos="fade-up" class="cs-eyebrow">Design System</p>
      <h2 data-aos="fade-up" class="cs-h2 mt-[14px]">One System Across Two Apps And An Admin Portal</h2>
      <p data-aos="fade-up" data-aos-delay="80" class="cs-body mt-[18px] max-w-[900px]">
        Three surfaces — diner, vendor, admin — had to feel like one product, and I was the only
        person maintaining them. A component system was the only way to stay coherent and still move
        fast. I defined every state up front — buttons, fields, toasts, modals, the swipe card itself
        — so nothing was left for engineering to interpret, and a new screen became assembly instead
        of invention.
      </p>

      <!-- Colours -->
      <p class="cs-eyebrow mt-[40px]" data-aos="fade-up">Colours</p>
      <div class="mt-[20px] grid grid-cols-6 max-lg:grid-cols-4 max-sm:grid-cols-2 gap-[16px]">
        <div v-for="(c, i) in colours" :key="c.name" data-aos="fade-up" :data-aos-delay="i * 45" class="rounded-[12px] border border-[#EEEEEE] overflow-hidden">
          <div class="h-[110px]" :style="{ backgroundColor: c.hex }" />
          <div class="px-[12px] py-[12px]">
            <p class="font-afacad font-medium text-[#2A2A2A] text-[15px]/[20px]">{{ c.name }}</p>
            <p class="font-mulish text-[#999999] text-[13px]/[18px] mt-[2px]">{{ c.hex }}</p>
          </div>
        </div>
      </div>

      <!-- Type scale -->
      <p class="cs-eyebrow mt-[40px]" data-aos="fade-up">Type Scale — Trujillo VF (Display), Lato (Body)</p>
      <div class="mt-[16px]" data-aos="fade-up">
        <template v-for="(t, i) in typeScale" :key="t.label">
          <div v-if="i > 0" class="py-[2px]"><dashed-divider /></div>
          <div class="flex items-baseline gap-[24px] py-[14px]">
            <span class="font-mulish text-[#999999] text-[13px]/[18px] w-[48px] shrink-0">{{ t.size }}</span>
            <span
              class="font-afacad text-[#2A2A2A]"
              :style="{ fontSize: t.px + 'px', fontWeight: t.weight, lineHeight: 1.2 }"
            >{{ t.label }}</span>
          </div>
        </template>
      </div>
      <p data-aos="fade-up" class="cs-body mt-[20px]">
        Four weights across the scale — ExtraBold, Bold, Medium, Regular.
      </p>

      <!-- Components -->
      <p class="cs-eyebrow mt-[40px]" data-aos="fade-up">Components &amp; States</p>
      <div class="mt-[20px] overflow-x-auto cs-scrollrow pb-[12px]" data-aos="fade-up">
        <img src="/case-study/components.png" alt="Component library — buttons, dropdowns, verification cards, swipe cards and modals" class="h-[820px] max-md:h-[520px] w-auto max-w-none" />
      </div>
    </section>

    <div class="my-[56px] max-md:my-[40px]"><dashed-divider /></div>

    <!-- THE SOLUTION -->
    <section>
      <p data-aos="fade-up" class="cs-eyebrow">The Solution</p>
      <h2 data-aos="fade-up" class="cs-h2 mt-[14px]">The Finished Flows</h2>
      <p data-aos="fade-up" data-aos-delay="80" class="cs-body mt-[18px] max-w-[900px]">
        The finished product runs across both sides of the marketplace. Here are the flows, grouped
        by what someone is actually trying to do.
      </p>
      <p data-aos="fade-up" data-aos-delay="120" class="font-mulish text-[#B3B3B3] text-[13px]/[18px] italic mt-[12px] flex items-center gap-[6px]">
        <icons-arrow-right /> Each flow scrolls sideways — drag to see every screen.
      </p>

      <h3 data-aos="fade-up" class="cs-h3 mt-[44px] max-md:mt-[32px]">1.&nbsp;&nbsp;Onboarding &amp; Auth</h3>
      <p data-aos="fade-up" data-aos-delay="80" class="cs-body mt-[16px]">
        Getting in had to be near-frictionless — OTP over passwords, the fewest fields I could
        justify, and explicit typing, error and success states so people always knew where they
        stood.
      </p>
      <div class="mt-[28px] overflow-x-auto cs-scrollrow pb-[12px]" data-aos="fade-up">
        <img src="/case-study/flow-onboarding.png" alt="Onboarding and auth screens" class="h-[600px] max-md:h-[440px] w-auto max-w-none" />
      </div>

      <h3 data-aos="fade-up" class="cs-h3 mt-[52px] max-md:mt-[40px]">2.&nbsp;&nbsp;Discover &amp; Order — The Swipe</h3>
      <p data-aos="fade-up" data-aos-delay="80" class="cs-body mt-[16px]">
        The whole product lives or dies here. The card carries only what changes a decision — dish,
        vendor, price, distance, prep time — and the Order / Pass actions make the gesture legible to
        first-timers. Tap through for full detail when someone's ready to commit.
      </p>
      <div class="mt-[28px] overflow-x-auto cs-scrollrow pb-[12px]" data-aos="fade-up">
        <img src="/case-study/flow-discover.png" alt="Discover and order — the swipe flow" class="h-[600px] max-md:h-[440px] w-auto max-w-none" />
      </div>

      <h3 data-aos="fade-up" class="cs-h3 mt-[52px] max-md:mt-[40px]">3.&nbsp;&nbsp;Cart &amp; Payments</h3>
      <p data-aos="fade-up" data-aos-delay="80" class="cs-body mt-[16px]">
        Once a craving becomes an order, the job is speed and trust — a clear cart, a wallet for
        repeat use, and a deliberate clear-cart confirmation so no one loses an order by accident.
      </p>
      <div class="mt-[28px] overflow-x-auto cs-scrollrow pb-[12px]" data-aos="fade-up">
        <img src="/case-study/flow-cart.png" alt="Cart and payments flow" class="h-[600px] max-md:h-[440px] w-auto max-w-none" />
      </div>

      <h3 data-aos="fade-up" class="cs-h3 mt-[52px] max-md:mt-[40px]">4.&nbsp;&nbsp;Vendor Side</h3>
      <p data-aos="fade-up" data-aos-delay="80" class="cs-body mt-[16px]">
        A swipe is only delightful if a real vendor can fulfil it. The vendor app covers registration
        and verification, menu management, incoming orders, and a wallet for payouts — the
        unglamorous half that makes the marketplace actually work.
      </p>
      <div class="mt-[28px] overflow-x-auto cs-scrollrow pb-[12px]" data-aos="fade-up">
        <img src="/case-study/flow-vendor.png" alt="Vendor side flow" class="h-[600px] max-md:h-[440px] w-auto max-w-none" />
      </div>
    </section>

    <div class="my-[56px] max-md:my-[40px]"><dashed-divider /></div>

    <!-- IMPACT -->
    <section>
      <p data-aos="fade-up" class="cs-eyebrow">Impact</p>
      <h2 data-aos="fade-up" class="cs-h2 mt-[14px]">What It Added Up To</h2>
      <p data-aos="fade-up" data-aos-delay="80" class="cs-body mt-[18px] max-w-[920px]">
        Rambini came together as a production-ready design system and twelve end-to-end flows
        spanning three surfaces — a complete, buildable product rather than a handful of hero
        screens. The system meant any new screen could be assembled from defined components and
        states instead of designed from scratch, which is what made covering both sides of the
        marketplace realistic for a single designer.
      </p>
      <div class="mt-[36px] cs-wide overflow-x-auto cs-scrollrow max-md:pb-[10px]" data-aos="fade-up">
        <img src="/case-study/impact-phones.png" alt="Rambini — finished screens across the product" class="w-full max-md:w-auto max-md:h-[460px] max-md:max-w-none" />
      </div>
    </section>

    <div class="my-[56px] max-md:my-[40px]"><dashed-divider /></div>

    <!-- APP STORE -->
    <section class="text-center" data-aos="fade-up">
      <p class="cs-eyebrow">Now Available</p>
      <h2 class="cs-h2 mt-[14px]">Rambini Is Live On iOS &amp; Android</h2>
      <p class="cs-body mt-[16px] max-w-[600px] mx-auto">
        From concept to shipped product — Rambini is now live and available to download on the
        App Store and Google Play.
      </p>
      <div class="mt-[26px] flex items-center justify-center gap-[14px] flex-wrap">
        <a
          :href="appStoreUrl"
          target="_blank"
          rel="noopener"
          class="inline-flex items-center gap-[12px] bg-[#0A0A0A] text-white rounded-[14px] px-[24px] py-[13px] transition-transform duration-200 ease-out hover:-translate-y-[2px] active:translate-y-0 active:scale-[0.98]"
        >
          <svg viewBox="0 0 24 24" class="w-[26px] h-[26px] shrink-0" fill="currentColor" aria-hidden="true">
            <path d="M17.05 12.53c-.02-2.02 1.65-2.99 1.73-3.04-.94-1.38-2.4-1.57-2.92-1.59-1.24-.13-2.43.73-3.06.73-.63 0-1.6-.71-2.63-.69-1.35.02-2.6.79-3.3 2-1.41 2.44-.36 6.05 1.01 8.03.67.97 1.47 2.06 2.51 2.02 1.01-.04 1.39-.65 2.61-.65 1.22 0 1.56.65 2.63.63 1.09-.02 1.78-.99 2.44-1.96.77-1.12 1.09-2.21 1.11-2.27-.02-.01-2.13-.82-2.15-3.24zM15.03 6.6c.56-.68.94-1.62.83-2.56-.81.03-1.79.54-2.37 1.21-.52.6-.98 1.56-.86 2.48.9.07 1.83-.46 2.4-1.13z" />
          </svg>
          <span class="text-left leading-tight">
            <span class="block font-mulish text-[11px]/[14px] opacity-80">Download on the</span>
            <span class="block font-afacad font-medium text-[19px]/[23px]">App Store</span>
          </span>
        </a>
        <a
          :href="playStoreUrl"
          target="_blank"
          rel="noopener"
          class="inline-flex items-center gap-[12px] bg-[#0A0A0A] text-white rounded-[14px] px-[24px] py-[13px] transition-transform duration-200 ease-out hover:-translate-y-[2px] active:translate-y-0 active:scale-[0.98]"
        >
          <svg viewBox="0 0 24 24" class="w-[24px] h-[24px] shrink-0" fill="currentColor" aria-hidden="true">
            <path d="M22.018 13.298l-3.919 2.218-3.515-3.493 3.543-3.521 3.891 2.202a1.49 1.49 0 0 1 0 2.594zM1.337.924a1.486 1.486 0 0 0-.112.568v21.017c0 .217.045.419.124.6l11.155-11.087L1.337.924zm12.207 10.065l3.258-3.238L3.45.195a1.466 1.466 0 0 0-.946-.179l11.04 10.973zm0 2.067l-11 10.933c.298.036.612-.016.906-.183l13.324-7.54-3.23-3.21z" />
          </svg>
          <span class="text-left leading-tight">
            <span class="block font-mulish text-[11px]/[14px] opacity-80">Get it on</span>
            <span class="block font-afacad font-medium text-[19px]/[23px]">Google Play</span>
          </span>
        </a>
      </div>
    </section>
  </div>
</template>

<style scoped>
.cs-eyebrow {
  font-family: 'Mulish', sans-serif;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: #999999;
  font-size: 13px;
  line-height: 18px;
  font-weight: 700;
}
.cs-h2 {
  font-family: 'Afacad', sans-serif;
  font-weight: 500;
  color: #2a2a2a;
  font-size: 30px;
  line-height: 38px;
}
.cs-h3 {
  font-family: 'Afacad', sans-serif;
  font-weight: 600;
  color: #2a2a2a;
  font-size: 24px;
  line-height: 32px;
}
.cs-body {
  font-family: 'Mulish', sans-serif;
  color: #999999;
  font-size: 16px;
  line-height: 26px;
  font-weight: 500;
}
.cs-strong {
  color: #2a2a2a;
  font-weight: 700;
}
.cs-caption {
  font-family: 'Mulish', sans-serif;
  font-style: italic;
  color: #b3b3b3;
  font-size: 14px;
  line-height: 20px;
  text-align: center;
}
/* Showcase images break out wider than the text column (up to native 1440px)
   so the phones read larger while staying crisp. Centered on the viewport. */
.cs-wide {
  width: min(1440px, 96vw);
  /* Centre the wider-than-column image with negative margins (no transform,
     so it never adds horizontal scroll). */
  margin-left: calc((100% - min(1440px, 96vw)) / 2);
  margin-right: calc((100% - min(1440px, 96vw)) / 2);
}
/* Horizontal scroll rows for the full flow strips */
.cs-scrollrow {
  scrollbar-width: thin;
  scrollbar-color: #d9d9d9 transparent;
  -webkit-overflow-scrolling: touch;
  scroll-behavior: smooth;
}
.cs-scrollrow::-webkit-scrollbar {
  height: 8px;
}
.cs-scrollrow::-webkit-scrollbar-track {
  background: transparent;
}
.cs-scrollrow::-webkit-scrollbar-thumb {
  background: #e0e0e0;
  border-radius: 999px;
}
.cs-scrollrow::-webkit-scrollbar-thumb:hover {
  background: #cccccc;
}
.cs-sticky {
  border-radius: 4px;
  padding: 18px 18px 16px;
  box-shadow: 0 10px 24px -12px rgba(0, 0, 0, 0.25);
}
.cs-sticky--yellow {
  background: #fce38a;
}
.cs-sticky--yellow:nth-child(2n) {
  transform: rotate(-1.4deg);
}
.cs-sticky--yellow:nth-child(3n) {
  transform: rotate(1.1deg);
}
.cs-sticky--pink {
  background: #f7a9d4;
}
.cs-sticky--pink:nth-child(2n) {
  transform: rotate(1.2deg);
}
@media (max-width: 767px) {
  .cs-h2 {
    font-size: 24px;
    line-height: 30px;
  }
  .cs-h3 {
    font-size: 20px;
    line-height: 27px;
  }
  .cs-body {
    font-size: 15px;
    line-height: 24px;
  }
  .cs-sticky {
    transform: none !important;
  }
}
</style>
