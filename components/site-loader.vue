<script setup lang="ts">
// Wrapped in <ClientOnly> upstream, so browser APIs in setup are safe.
const alreadyShown =
  typeof sessionStorage !== 'undefined' && sessionStorage.getItem('site-loader-shown') === '1'

const visible = ref(!alreadyShown)
const fading = ref(false)

onMounted(async () => {
  if (alreadyShown) return

  document.documentElement.classList.add('loader-active')

  const minHold = new Promise<void>((r) => setTimeout(r, 700))
  const winLoad =
    document.readyState === 'complete'
      ? Promise.resolve()
      : new Promise<void>((r) => window.addEventListener('load', () => r(), { once: true }))

  await Promise.all([minHold, winLoad])

  fading.value = true
  setTimeout(() => {
    visible.value = false
    document.documentElement.classList.remove('loader-active')
    sessionStorage.setItem('site-loader-shown', '1')
  }, 480)
})

onBeforeUnmount(() => {
  if (typeof document !== 'undefined') {
    document.documentElement.classList.remove('loader-active')
  }
})
</script>

<template>
  <div
    v-if="visible"
    class="site-loader"
    :class="{ 'is-fading': fading }"
    role="status"
    aria-live="polite"
    aria-label="Loading"
  >
    <div class="site-loader-inner">
      <div class="size-[48px] rounded-[10px] overflow-hidden">
        <img src="/chisom.jpg" alt="" class="w-full h-full object-cover" draggable="false" />
      </div>
      <div class="font-mulish text-center space-y-[4px]">
        <p class="text-[#2A2A2A] text-[20px]/[26px] font-bold">
          Chisom Chukwuemeka-Eke
        </p>
        <p class="text-[#999999] text-[13px]/[18px] tracking-[0.06em] uppercase font-medium">
          <span class="loader-dot">•</span> Loading
        </p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.site-loader {
  position: fixed;
  inset: 0;
  z-index: 9999;
  background: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: opacity 0.48s ease;
  opacity: 1;
  will-change: opacity;
}
.site-loader.is-fading {
  opacity: 0;
}

.site-loader-inner {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 18px;
  animation: loader-rise 0.6s cubic-bezier(0.16, 1, 0.3, 1) both;
}

@keyframes loader-rise {
  from {
    opacity: 0;
    transform: translateY(6px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.loader-dot {
  display: inline-block;
  margin-right: 2px;
  color: #00CF2D;
  animation: loader-pulse 1.4s ease-in-out infinite;
}

@keyframes loader-pulse {
  0%, 100% {
    opacity: 1;
    transform: scale(1);
  }
  50% {
    opacity: 0.4;
    transform: scale(0.82);
  }
}

@media (prefers-reduced-motion: reduce) {
  .site-loader-inner,
  .loader-dot {
    animation: none;
  }
}
</style>
