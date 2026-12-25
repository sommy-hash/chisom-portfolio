<script setup lang="ts">
const { toggle } = useTheme()
const { pick } = useSound()

// Phones, tablets and small windows get a menu icon. The page behind is inert while the menu is open.
const menu = ref(false)
const burger = ref<HTMLButtonElement>()
const route = useRoute()
watch(() => route.fullPath, () => { menu.value = false })
watch(menu, (open) => { document.documentElement.style.overflow = open ? 'hidden' : '' })
const escape = (e: KeyboardEvent) => {
  if (e.key !== 'Escape' || !menu.value) return
  menu.value = false
  burger.value?.focus()
}
let wide: MediaQueryList | undefined
const widened = () => { if (wide?.matches) menu.value = false }
onMounted(() => {
  wide = window.matchMedia('(min-width: 901px)')
  wide.addEventListener('change', widened)
  window.addEventListener('keydown', escape)
})
onBeforeUnmount(() => {
  wide?.removeEventListener('change', widened)
  window.removeEventListener('keydown', escape)
  document.documentElement.style.overflow = ''
})

const social = [
  { name: 'LinkedIn', to: 'https://linkedin.com/in/chisom-chukwuemeka-eke/', icon: 'M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.75h4V21H3zM9.500 9.75h3.8v1.55h.05c.53-.95 1.83-1.95 3.77-1.95 4.03 0 4.78 2.55 4.78 5.87V21h-4v-5.1c0-1.22-.02-2.78-1.74-2.78-1.74 0-2 1.32-2 2.69V21H9.500z' },
  { name: 'X', to: 'https://x.com/_nanasommy_', icon: 'M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z' },
  { name: 'Behance', to: 'https://behance.net/chisomeke', icon: 'M16.969 16.927a2.561 2.561 0 0 0 1.901.677 2.501 2.501 0 0 0 1.531-.475c.362-.235.636-.584.779-.99h2.585a5.091 5.091 0 0 1-1.9 2.896 5.292 5.292 0 0 1-3.091.88 5.839 5.839 0 0 1-2.284-.433 4.871 4.871 0 0 1-1.723-1.211 5.657 5.657 0 0 1-1.08-1.874 7.057 7.057 0 0 1-.383-2.393c-.005-.8.129-1.595.396-2.349a5.313 5.313 0 0 1 5.088-3.604 4.87 4.87 0 0 1 2.376.563c.661.362 1.231.87 1.668 1.485a6.2 6.2 0 0 1 .943 2.133c.194.821.263 1.666.205 2.508h-7.699c-.063.79.184 1.574.688 2.187ZM6.947 4.084a8.065 8.065 0 0 1 1.928.198 4.29 4.29 0 0 1 1.49.638c.418.303.748.711.958 1.182.241.579.357 1.203.341 1.83a3.506 3.506 0 0 1-.506 1.961 3.726 3.726 0 0 1-1.503 1.287 3.588 3.588 0 0 1 2.027 1.437c.464.747.697 1.615.67 2.494a4.593 4.593 0 0 1-.423 2.032 3.945 3.945 0 0 1-1.163 1.413 5.114 5.114 0 0 1-1.683.807 7.135 7.135 0 0 1-1.928.259H0V4.084h6.947Zm-.235 12.9c.308.004.616-.029.916-.099a2.18 2.18 0 0 0 .766-.332c.228-.158.411-.371.534-.619.142-.317.208-.663.191-1.009a2.08 2.08 0 0 0-.642-1.715 2.618 2.618 0 0 0-1.696-.505h-3.54v4.279h3.471Zm13.635-5.967a2.13 2.13 0 0 0-1.654-.619 2.336 2.336 0 0 0-1.163.259 2.474 2.474 0 0 0-.738.62 2.359 2.359 0 0 0-.396.792c-.074.239-.12.485-.137.734h4.769a3.239 3.239 0 0 0-.679-1.785l-.002-.001Zm-13.813-.648a2.254 2.254 0 0 0 1.423-.433c.399-.355.607-.88.56-1.413a1.916 1.916 0 0 0-.178-.891 1.298 1.298 0 0 0-.495-.533 1.851 1.851 0 0 0-.711-.274 3.966 3.966 0 0 0-.835-.073H3.241v3.631h3.293v-.014ZM21.62 5.122h-5.976v1.527h5.976V5.122Z' },
]

const copied = ref(false)
async function copyEmail() {
  try {
    await navigator.clipboard.writeText('sommyeke@gmail.com')
    copied.value = true
    setTimeout(() => { copied.value = false }, 1800)
  } catch {
    window.location.href = 'mailto:sommyeke@gmail.com'
  }
}

const time = ref('')
let clock: ReturnType<typeof setInterval> | undefined
const tick = () => { time.value = new Date().toLocaleTimeString('en-GB', { timeZone: 'Africa/Lagos', hour: 'numeric', minute: '2-digit', hour12: true }) }
onMounted(() => { tick(); clock = setInterval(tick, 15000) })
onBeforeUnmount(() => clearInterval(clock))
useHead({
  link: [
    { rel: 'preload', as: 'image', href: '/home/signature.webp' },
    { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
    { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;500;600;700&display=swap' },
  ],
})
</script>

<template>
  <div class="studio">
    <a class="skip" href="#main">Skip to content</a>
    <header class="text-col" :class="{ open: menu }">
      <NuxtLink to="/" class="name" aria-label="Chisom Chukwuemeka-Eke, home">
        <img src="/home/avatar.webp" alt="" width="40" height="40">
        <!-- The pen's route through the signature image, which cuts the ink to shape. -->
        <span class="signature">
          <svg viewBox="0 0 417 120" aria-hidden="true">
            <path pathLength="1" d="M94 51C93 60 103 59 112 54C130 44 145 26 145 13C145 4 136 2 126 2C85 2 5 55 2 98C1 112 10 118 20 118C45 118 100 84 130 64C150 52 175 32 182 16C183 13 180 13 177 15C160 24 140 48 128 64C122 73 115 82 109 92C122 80 140 67 147 67C152 68 142 76 143 80C146 84 160 74 167 67C163 72 158 78 161 80C168 82 185 66 198 55C192 60 189 64 190 67C193 74 195 78 191 86C184 98 165 111 154 111C148 111 150 105 155 100C165 90 190 75 215 62C207 70 200 79 203 81C208 84 224 72 225 63C225 57 216 59 217 64C218 68 232 62 242 58C240 64 234 70 230 75C238 69 250 61 256 60C257 64 250 70 250 72C258 69 268 60 276 58C277 62 269 68 271 72C275 76 284 71 292 66" />
            <path pathLength="1" d="M181 48L170 59" />
            <path pathLength="1" d="M299 68L292 75" />
            <path pathLength="1" d="M324 58C327 50 318 53 313 58C307 63 303 71 307 73C316 77 335 64 345 58C353 53 356 47 352 48C342 50 330 65 336 71C345 78 370 63 395 63C410 64 416 68 415 75" />
          </svg>
        </span>
      </NuxtLink>
      <nav aria-label="Main">
        <div id="menu" class="links-main" :class="{ open: menu }">
          <NuxtLink to="/#work" @click="menu = false">Work</NuxtLink>
          <NuxtLink to="/playground" @click="menu = false">Playground</NuxtLink>
          <NuxtLink to="/about" @click="menu = false">Chisom</NuxtLink>
          <a data-cursor="Take one" :href="resumeFile" target="_blank" rel="noopener" @click="menu = false">Resume</a>
        </div>
        <button type="button" class="theme" aria-label="Switch between light and dark theme" title="Light or dark" @click="toggle">
          <svg class="sun" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.2" /><path d="M12 2.8v2M12 19.2v2M2.8 12h2M19.2 12h2M5.5 5.5l1.4 1.4M17.1 17.1l1.4 1.4M18.5 5.5l-1.4 1.4M6.9 17.1l-1.4 1.4" /></svg>
          <svg class="moon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.2A8.2 8.2 0 0 1 9.8 4a8.2 8.2 0 1 0 10.2 10.2Z" /></svg>
        </button>
        <button ref="burger" type="button" class="burger" :aria-expanded="menu" aria-controls="menu" :aria-label="menu ? 'Close menu' : 'Open menu'" @click="menu = !menu"><i /><i /></button>
      </nav>
    </header>
    <main id="main" :inert="menu"><slot /></main>
    <footer :inert="menu">
      <div class="text-col ask">
        <p class="top"><span>Still here? We should probably talk.</span><span v-if="time">{{ time }}</span></p>
        <h2>Have a product in mind? Let's make it feel effortless to use.</h2>
        <div class="actions">
          <a class="solid" href="https://calendly.com/sommyeke/30min" target="_blank" rel="noopener" data-cursor="Let's talk"><i class="beep" />Book a call</a>
          <button type="button" data-cursor="Copy" @click="copyEmail"><span aria-live="polite">{{ copied ? 'Email copied' : 'sommyeke@gmail.com' }}</span></button>
        </div>
      </div>
      <div class="text-col base">
        <p>Open to full-time, contract and freelance</p>
        <p class="links">
          <a v-for="l in social" :key="l.name" :href="l.to" target="_blank" rel="noopener" :aria-label="l.name" :data-cursor="l.name"><svg viewBox="0 0 24 24" aria-hidden="true"><path :d="l.icon" /></svg></a>
        </p>
      </div>
      <!-- Each letter hops and plays a note when pressed. -->
      <div class="giant" aria-hidden="true" data-cursor="Play me"><b v-for="(letter, i) in 'Chisom'" :key="i" @pointerdown="pick(i)"><i>{{ letter }}</i></b></div>
    </footer>
    <studio-cursor />
  </div>
</template>

<style>
.studio {
  --bg: #fafafa; --ink: #141414; --soft: #666; --line: #e4e4e4; --tile: #efefef; --press: #e2e2e2; --ghost: #e6e6e6;
  display: flex; flex-direction: column; min-height: 100vh; min-height: 100dvh; overflow-x: clip; background: var(--bg); color: var(--ink); color-scheme: light;
  font: 400 1rem/1.6 'Instrument Sans', system-ui, sans-serif;
}
html[data-theme='dark'] .studio { --bg: #101010; --ink: #ededed; --soft: #9b9b9b; --line: #292929; --tile: #1b1b1b; --press: #2c2c2c; --ghost: #232323; color-scheme: dark; }
html:has(.studio), html:has(.studio) body { background: #fafafa; }
html[data-theme='dark']:has(.studio), html[data-theme='dark']:has(.studio) body { background: #101010; }
.studio .text-col { width: min(100% - 40px, 680px); margin-inline: auto; }
.studio .wide { width: min(100% - 40px, 1080px); margin-inline: auto; }
.studio [id] { scroll-margin-top: 32px; }
.studio :is(a, button):focus-visible { outline: 2px solid var(--ink); outline-offset: 4px; border-radius: 6px; }
/* A green light on every "Book a call" button: open for work. */
.studio .beep { position: relative; flex: none; width: 8px; height: 8px; margin-right: 10px; border-radius: 50%; background: #22c55e; }
@media (prefers-reduced-motion: no-preference) {
  html:has(.studio) { scroll-behavior: smooth; }
  .studio .beep::after { content: ''; position: absolute; inset: 0; border-radius: 50%; background: #22c55e; animation: beep 1.8s cubic-bezier(0, 0, .2, 1) infinite; }
}
@keyframes beep { from { opacity: .75; } 75%, to { opacity: 0; transform: scale(3); } }
::view-transition-old(root), ::view-transition-new(root) { animation-duration: .3s; }
</style>

<style scoped>
.skip { position: fixed; z-index: 60; top: 10px; left: 10px; padding: 10px 16px; border-radius: 8px; background: var(--ink); color: var(--bg); transform: translateY(-200%); }
.skip:focus { transform: none; }
header { display: flex; align-items: center; justify-content: space-between; padding-top: 28px; }
.name { display: flex; align-items: center; gap: 12px; min-height: 44px; }
.name img { border-radius: 50%; }
.signature { width: 104px; height: 30px; background: var(--ink); mask: url('/home/signature.webp') center / contain no-repeat; }
.signature svg { display: block; width: 100%; height: 100%; fill: none; stroke: var(--ink); stroke-width: 11; stroke-linejoin: round; }
.signature path { stroke-dasharray: 1 2; }
nav, .links-main { display: flex; align-items: center; gap: 22px; color: var(--soft); }
.burger { display: none; }
nav a { padding: 10px 0; transition: color .2s; }
nav a:hover, .links a:hover { color: var(--ink); }
.theme { display: grid; place-items: center; width: 44px; height: 44px; margin-right: -12px; cursor: pointer; color: var(--ink); }
.theme svg { grid-area: 1 / 1; width: 20px; fill: none; stroke: currentColor; stroke-width: 1.7; stroke-linecap: round; stroke-linejoin: round; transition: transform .4s cubic-bezier(.2, .8, .2, 1), opacity .2s; }
/* The icon shows where the switch takes you. */
.sun, :global(html[data-theme='dark'] .theme .moon) { opacity: 0; transform: rotate(-60deg) scale(.6); }
:global(html[data-theme='dark'] .theme .sun) { opacity: 1; transform: none; }
nav .router-link-exact-active:is([href='/about'], [href='/playground']) { color: var(--ink); }
/* On a page shorter than the screen, the footer still ends at the bottom edge. */
main { flex: 1 0 auto; width: 100%; }
/* `hidden` is for older phones that don't know `clip`: without it, the big name adds blank space below. */
footer { flex: none; overflow: hidden; overflow: clip; padding-top: clamp(20px, 3vw, 40px); }
.ask p, .base { color: var(--soft); }
h2 { margin-top: 18px; font-size: clamp(2.1rem, 6vw, 3.25rem); font-weight: 500; line-height: 1.1; letter-spacing: -.035em; text-wrap: balance; }
.actions { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 32px; }
.actions > * { display: inline-flex; align-items: center; justify-content: center; min-height: 52px; padding: 0 26px; border-radius: 99px; background: var(--tile); font-weight: 500; cursor: pointer; transition: opacity .2s, transform .2s; }
.actions > :hover { opacity: .85; }
.actions > :active { transform: scale(.97); }
.actions .solid { background: var(--ink); color: var(--bg); }
.actions button { min-width: 232px; }
.base { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 6px 24px; margin-top: clamp(48px, 6vw, 72px); }
.top { display: flex; justify-content: space-between; gap: 16px; }
.links { display: flex; margin-inline: -12px; }
.links a { display: grid; place-items: center; width: 44px; height: 44px; transition: color .2s, transform .3s cubic-bezier(.22, 1, .36, 1); }
.links a:hover { transform: translateY(-2px); }
.links svg { width: 20px; fill: currentColor; }
/* Greyed out, edge to edge, and sinking off the bottom of the page. */
.giant { container-type: inline-size; display: flex; justify-content: space-between; margin-top: clamp(28px, 4vw, 56px); padding-inline: .5vw; color: var(--ghost); user-select: none; -webkit-user-select: none; }
.giant b { font-size: 28.4cqw; font-weight: 700; line-height: .98; height: .66em; letter-spacing: -.04em; cursor: pointer; transition: color .3s; }
/* iPhones add their own space under the page, for the floating address bar, so a
   name cut off there hangs in mid-air. Show all of it instead. */
@supports (-webkit-touch-callout: none) { .giant b { height: .87em; } }
.giant b:hover { color: var(--ink); }
.giant i { display: inline-block; font-style: normal; transition: transform .5s cubic-bezier(.2, 1.6, .4, 1); }
.giant b:hover i { transform: translateY(-5%); }
.giant b:active i { transform: translateY(2%) scale(.97); transition-duration: .08s; }
@media (max-width: 560px) { .top { gap: 8px; font-size: .8rem; white-space: nowrap; } }
@media (max-width: 900px) {
  header { position: relative; z-index: 50; }
  .name { position: relative; z-index: 1; }
  nav { gap: 4px; }
  .theme { position: relative; z-index: 1; margin-right: 0; }
  /* Two lines that cross into an X. */
  .burger { position: relative; z-index: 1; display: grid; place-items: center; width: 44px; height: 44px; margin-right: -11px; color: var(--ink); cursor: pointer; }
  .burger i { grid-area: 1 / 1; width: 22px; height: 1.8px; border-radius: 2px; background: currentColor; transform: translateY(-3.5px); transition: transform .4s cubic-bezier(.22, 1, .36, 1); }
  .burger i + i { transform: translateY(3.5px); }
  .open .burger i { transform: rotate(45deg); }
  .open .burger i + i { transform: rotate(-45deg); }
  .links-main { position: fixed; inset: 0; flex-direction: column; align-items: flex-start; justify-content: center; gap: 4px; padding: 96px max(20px, calc((100% - 680px) / 2)) 48px; background: var(--bg); color: var(--ink); opacity: 0; visibility: hidden; transition: opacity .25s, visibility 0s .25s; }
  .links-main.open { opacity: 1; visibility: visible; transition-delay: 0s; }
  .links-main a { padding: 6px 0; font-size: 2.6rem; font-weight: 500; line-height: 1.2; letter-spacing: -.035em; transform: translateY(24px); transition: transform .3s; }
  .links-main.open a { transform: none; transition: transform .6s cubic-bezier(.22, 1, .36, 1); }
  .links-main.open a:nth-child(2) { transition-delay: .05s; }
  .links-main.open a:nth-child(3) { transition-delay: .1s; }
  .links-main.open a:nth-child(4) { transition-delay: .15s; }
}
@media (prefers-reduced-motion: reduce) { .burger i, .links-main, .links-main a, .theme svg, .giant b, .giant i, .actions > *, .links a { transition: none; } }
/* Signs itself on load: the name, its two dots, then "ce". It is small, brief and
   stays in place, so it also plays when a phone asks for less motion. */
.signature { animation: inked .01s 2.75s backwards; }
.signature path { animation: sign 1.7s cubic-bezier(.4, .15, .6, .9) .25s backwards; }
.signature path:nth-child(2) { animation-duration: .08s; animation-delay: 2s; }
.signature path:nth-child(3) { animation-duration: .08s; animation-delay: 2.12s; }
.signature path:nth-child(4) { animation-duration: .5s; animation-delay: 2.22s; }
@keyframes sign { from { stroke-dashoffset: 1; } }
@keyframes inked { from { background: transparent; } }
</style>
