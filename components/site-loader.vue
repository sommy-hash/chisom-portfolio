<script setup lang="ts">
// SSR'd into the initial HTML (not <ClientOnly>) so the curtain paints on the
// first frame — otherwise the real page flashes before the loader mounts.
// `mounted` must start true on both server and client so hydration matches;
// the once-per-session decision reads sessionStorage in onMounted (client
// only). First-paint visibility is gated by the html.loader-active class
// (set pre-paint in nuxt.config.ts) via the CSS rule below.
const mounted = ref(true)
const leaving = ref(false)
const count = ref(0)

const display = computed(() => count.value.toString().padStart(2, '0'))

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

// Eased counter — fast at first, slow at the tail (looks like real loading).
function animateCount(durationMs: number): Promise<void> {
  return new Promise((resolve) => {
    const start = performance.now()
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / durationMs)
      // easeOutCubic
      const eased = 1 - Math.pow(1 - t, 3)
      count.value = Math.round(eased * 100)
      if (t < 1) requestAnimationFrame(tick)
      else resolve()
    }
    requestAnimationFrame(tick)
  })
}

onMounted(async () => {
  const alreadyShown = sessionStorage.getItem('site-loader-shown') === '1'
  if (alreadyShown) {
    // Repeat visit this session: the curtain was kept hidden via CSS (no
    // loader-active class), so nothing flashed — just drop the SSR'd node.
    mounted.value = false
    return
  }

  document.documentElement.classList.add('loader-active')

  if (prefersReducedMotion()) {
    count.value = 100
    await new Promise((r) => setTimeout(r, 400))
  } else {
    const winLoad =
      document.readyState === 'complete'
        ? Promise.resolve()
        : new Promise<void>((r) => window.addEventListener('load', () => r(), { once: true }))
    await Promise.all([animateCount(1700), winLoad])
    // hold for a beat once we hit 100
    await new Promise((r) => setTimeout(r, 240))
  }

  leaving.value = true
  // curtain exit duration
  setTimeout(() => {
    mounted.value = false
    document.documentElement.classList.remove('loader-active')
    sessionStorage.setItem('site-loader-shown', '1')
  }, 880)
})

onBeforeUnmount(() => {
  if (typeof document !== 'undefined') {
    document.documentElement.classList.remove('loader-active')
  }
})
</script>

<template>
  <div
    v-if="mounted"
    class="site-loader"
    :class="{ 'is-leaving': leaving }"
    role="status"
    aria-live="polite"
    aria-label="Loading"
  >
    <!-- TOP BAR -->
    <div class="loader-top">
      <div class="loader-id">
        <div class="loader-avatar">
          <img src="/chisom.jpg" alt="" draggable="false" />
        </div>
        <p class="loader-name">Chisom Chukwuemeka-Eke</p>
      </div>
    </div>

    <!-- CENTER COUNTER -->
    <div class="loader-stage">
      <div class="loader-counter" :class="{ 'is-done': count >= 100 }">
        {{ display }}
      </div>
    </div>

    <!-- BOTTOM PROGRESS -->
    <div class="loader-bottom">
      <div class="loader-progress-track">
        <div class="loader-progress-fill" :style="{ width: count + '%' }" />
      </div>
    </div>
  </div>
</template>

<style scoped>
/* ───────── Curtain ───────── */
.site-loader {
  position: fixed;
  inset: 0;
  z-index: 9999;
  background: #ffffff;
  display: grid;
  grid-template-rows: auto 1fr auto;
  padding: 28px 32px;
  transform: translateY(0);
  transition: transform 0.88s cubic-bezier(0.87, 0, 0.13, 1);
  will-change: transform;
}
.site-loader.is-leaving {
  transform: translateY(-101%);
}
/* The curtain is SSR'd into every page but only painted on the first visit of
   a session: the pre-paint inline bootstrap (nuxt.config.ts) adds
   html.loader-active. Without it — repeat visits, or before that script runs —
   the curtain stays hidden so the real page never flashes behind it. The class
   is removed at the end of the exit animation (see onMounted), by which point
   `mounted` has gone false and the node is unmounted anyway. */
html:not(.loader-active) .site-loader {
  display: none;
}

/* ───────── Top bar (mirrors the page header) ───────── */
.loader-top {
  animation: loader-fade-in 0.7s ease-out 0.05s both;
}
.loader-id {
  display: flex;
  align-items: center;
  gap: 12px;
}
.loader-avatar {
  width: 48px;
  height: 48px;
  border-radius: 10px;
  overflow: hidden;
  flex: none;
}
.loader-avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.loader-name {
  font-family: 'Mulish', sans-serif;
  color: #2A2A2A;
  font-size: 20px;
  line-height: 26px;
  font-weight: 700;
}

/* ───────── Counter ───────── */
.loader-stage {
  display: flex;
  align-items: center;
  justify-content: center;
}
.loader-counter {
  font-family: 'Afacad', sans-serif;
  font-weight: 500;
  color: #2A2A2A;
  font-size: clamp(120px, 22vw, 280px);
  line-height: 0.9;
  letter-spacing: -0.04em;
  font-variant-numeric: tabular-nums;
  transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1);
}
.loader-counter.is-done {
  transform: scale(1.04);
}

/* ───────── Bottom progress ───────── */
.loader-progress-track {
  position: relative;
  width: 100%;
  height: 1px;
  background: #EEEEEE;
  overflow: hidden;
}
.loader-progress-fill {
  position: absolute;
  inset: 0 auto 0 0;
  background: #2A2A2A;
  transition: width 0.12s linear;
}

/* ───────── Entrance ───────── */
@keyframes loader-fade-in {
  from { opacity: 0; transform: translateY(6px); }
  to   { opacity: 1; transform: translateY(0); }
}

/* ───────── Mobile ───────── */
@media (max-width: 640px) {
  .site-loader {
    padding: 20px 18px;
  }
  .loader-avatar {
    width: 40px;
    height: 40px;
  }
  .loader-name {
    font-size: 16px;
    line-height: 22px;
  }
  .loader-counter {
    font-size: clamp(96px, 32vw, 160px);
  }
}

/* ───────── Reduced motion ───────── */
@media (prefers-reduced-motion: reduce) {
  .site-loader {
    transition: opacity 0.3s ease;
    transform: none !important;
  }
  .site-loader.is-leaving {
    opacity: 0;
  }
  .loader-top,
  .loader-counter {
    animation: none;
    transition: none;
  }
}
</style>
