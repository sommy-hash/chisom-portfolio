<script setup lang="ts">
definePageMeta({ layout: 'studio' })

const title = 'Mediconect — Case Study — Chisom Chukwuemeka-Eke'
const description = 'Case study: Mediconect, a telehealth concept for finding a doctor, booking a time and meeting on video. Designed for web and phone, from wireframes to a live demo.'
const image = 'https://chisomce.com/og/mediconect.jpg'
const url = 'https://chisomce.com/case-study/mediconect'
useSeoMeta({
  title,
  description,
  ogTitle: title,
  ogDescription: description,
  ogImage: image,
  ogImageWidth: 1200,
  ogImageHeight: 630,
  ogImageType: 'image/jpeg',
  ogUrl: url,
  ogType: 'article',
  twitterCard: 'summary_large_image',
  twitterTitle: title,
  twitterDescription: description,
  twitterImage: image,
})
useHead({ link: [{ rel: 'canonical', href: url }] })

// Opens the demo itself; the site's front door is a login form.
const demo = 'https://mediconect-six.vercel.app/home'

const heroScreens = [
  { file: 'book', alt: 'Doctor profile with experience, location and consultation fee' },
  { file: 'home', alt: 'Home screen with search, specialties and top rated doctors' },
  { file: 'meet', alt: 'Video consultation between a doctor and a patient' },
  { file: 'details', alt: 'Consultation details with date, duration and vital signs' },
]

const facts = [
  { label: 'My role', value: 'Product design' },
  { label: 'Type', value: 'Telehealth concept' },
  { label: 'Made with', value: 'Figma' },
  { label: 'Delivered', value: 'Web and phone screens, live demo' },
]

const wireframe = [{ light: '/case-study/mediconect-wire.webp', dark: '/case-study/mediconect-final.webp', alt: 'Mediconect home screen, from wireframe to final design' }]

const colours = [
  { name: 'Blue', hex: '#2952A3' },
  { name: 'Navy', hex: '#142952' },
  { name: 'Pale blue', hex: '#ADC2EB' },
  { name: 'Green', hex: '#33CC33' },
  { name: 'Red', hex: '#DE2121' },
]
</script>

<template>
  <article class="mediconect">
    <header class="text-col">
      <NuxtLink to="/#work" class="back">Back to work</NuxtLink>
      <h1>Mediconect brings the doctor to you.</h1>
      <p>
        Find a doctor, pick a time and talk on video. What they said and what they prescribed is
        still there after you hang up.
      </p>
      <p class="stores">
        <a :href="demo" target="_blank" rel="noopener" data-cursor="Open demo">Live demo <svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2.500 9.500l7-7M4 2.500h5.500V8" /></svg></a>
      </p>
    </header>

    <div class="wide shot phones">
      <img v-for="s in heroScreens" :key="s.file" :src="`/case-study/mediconect-${s.file}.webp`" :alt="s.alt" width="600" height="1298">
    </div>

    <dl class="text-col facts">
      <div v-for="f in facts" :key="f.label"><dt>{{ f.label }}</dt><dd>{{ f.value }}</dd></div>
    </dl>

    <section class="text-col">
      <h2>The problem</h2>
      <p class="big">Seeing a doctor can take a whole day. The talking takes ten minutes.</p>
      <p>
        The rest is getting there, waiting your turn, and finding out the price at the desk. And you
        often do it on the day you feel worst.
      </p>
      <p>
        Mediconect keeps the ten minutes. <strong>Who the doctor is, when they're free and what
        they charge</strong> are all on the table before you commit to anything.
      </p>
    </section>

    <section class="wide try">
      <div class="play"><home-mediconect-booking /></div>
      <div>
        <h2>Try it</h2>
        <p class="big">Pick a time. The button wakes up.</p>
        <p>
          You can't pay for a visit you haven't finished choosing. The summary fills in as you go,
          and the button says exactly what you're about to spend.
        </p>
      </div>
    </section>

    <section>
      <div class="text-col">
        <h2>Wireframes</h2>
        <p class="big">Grey boxes first, colour last.</p>
        <p>
          I laid out every screen in grey before styling any of them, so the order had to make sense
          without colour helping. Drag across to see the home screen go from one to the other.
        </p>
      </div>
      <div class="wide wiper"><theme-wipe wide :screens="wireframe" label="Wipe between the wireframe and the final design" /></div>
    </section>

    <section>
      <div class="text-col">
        <h2>Signing up</h2>
        <p class="big">A medical form that doesn't feel like one.</p>
        <p>
          A doctor needs your details, your history and someone to call. Asked all at once, that's a
          wall. So it's three short steps with one subject each, and a bar that shows how much is left.
        </p>
      </div>
      <drag-strip src="/case-study/mediconect-signup.webp" alt="Three sign up steps: personal information, medical history and emergency contact" :width="1539" :height="1041" />
    </section>

    <section>
      <div class="text-col">
        <h2>Booking</h2>
        <p class="big">Everything you'd ask is on the card.</p>
        <p>
          Specialty, rating, experience, location, next opening and price. You can compare doctors
          without opening a single profile, then book from the same card.
        </p>
      </div>
      <drag-strip src="/case-study/mediconect-booking.webp" alt="Booking flow from the doctor list to a confirmed appointment" :width="2597" :height="1041" />
    </section>

    <section>
      <div class="text-col">
        <h2>After the call</h2>
        <p class="big">You shouldn't have to remember what the doctor said.</p>
        <p>
          Every visit leaves a summary: vital signs, diagnosis, what to take and when, and the
          doctor's notes. The follow-up is one tap away, and the whole thing downloads as a PDF.
        </p>
      </div>
      <drag-strip src="/case-study/mediconect-summary.webp" alt="Consultation summary with vital signs, diagnosis, prescription, follow-up and notes" :width="2068" :height="1041" />
    </section>

    <section class="bigger">
      <div class="text-col">
        <h2>On a bigger screen</h2>
        <p class="big">Same three steps, more room.</p>
        <p>On the web, the chat sits beside the video instead of under it, and the calendar sits beside the doctor.</p>
      </div>
      <div class="wide desk"><home-mediconect-tour /></div>
    </section>

    <section>
      <div class="text-col">
        <h2>Design system</h2>
        <p class="big">Colour only speaks when it matters.</p>
        <p>
          Blue is for what you can do next. Green means yes: available, confirmed, completed. Red is
          for leaving a call or a doctor who isn't free. Specialties get soft tints of their own, and
          everything else stays white and grey.
        </p>
      </div>
      <ul class="wide colours">
        <li v-for="c in colours" :key="c.hex" tabindex="0" :style="{ background: c.hex }" :class="{ light: ['#ADC2EB', '#33CC33'].includes(c.hex) }"><span>{{ c.name }}<br>{{ c.hex }}</span></li>
      </ul>
      <p class="text-col type"><span>Inter throughout</span><span>8 to 24px, four weights</span></p>
    </section>

    <section class="text-col">
      <h2>Where it stands</h2>
      <p class="big">It's a concept you can click through.</p>
      <p>
        The doctors are made up and nobody has been treated here, so there are no results to show.
        The demo is live though, and you don't need an account to look around.
      </p>
      <p class="stores">
        <a :href="demo" target="_blank" rel="noopener" data-cursor="Open demo">Live demo <svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2.500 9.500l7-7M4 2.500h5.500V8" /></svg></a>
      </p>
    </section>

    <nav class="text-col next" aria-label="Next case study">
      <h2>Next case study</h2>
      <NuxtLink to="/case-study/rambini">Rambini turns “what do I eat?” into a swipe</NuxtLink>
    </nav>
  </article>
</template>

<style scoped src="~/assets/css/case-study.css"></style>
<style scoped>
.phones { display: flex; justify-content: center; gap: 2.6%; aspect-ratio: 1440 / 600; background: #dfe7f6; }
.phones img { flex: none; width: 20.5%; height: auto; align-self: flex-start; margin-top: 5%; mix-blend-mode: normal; }
.phones img:nth-child(even) { margin-top: 9%; }
.play, .desk { background: #dfe7f6; }
:global(html[data-theme='dark'] .studio .mediconect .phones) { background: #16233f; }
:global(html[data-theme='dark'] .studio .mediconect .play) { background: #16233f; }
:global(html[data-theme='dark'] .studio .mediconect .desk) { background: #16233f; }
.wiper, .desk { margin-top: 40px; }
.desk { overflow: clip; border-radius: 20px; }
@media (max-width: 720px) {
  .bigger { display: none; }
  .phones { height: 320px; aspect-ratio: auto; gap: 14px; }
  .shot.phones img { width: 40%; height: auto; }
}
</style>
