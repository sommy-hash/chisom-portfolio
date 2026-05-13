<script setup>
const curtainPhase = ref('idle') // idle → entering → covering → leaving → idle

const pageTransition = {
  name: 'page',
  mode: 'out-in',

  onLeave(_el, done) {
    curtainPhase.value = 'entering'
    setTimeout(() => {
      curtainPhase.value = 'covering'
      done()
    }, 510)
  },

  onEnter(_el, done) {
    window.scrollTo({ top: 0, behavior: 'instant' })
    // Double rAF ensures the browser has painted the 'covering' state
    // before we start the reveal animation, preventing a single-frame flash.
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        curtainPhase.value = 'leaving'
        setTimeout(() => {
          curtainPhase.value = 'idle'
          done()
        }, 540)
      })
    })
  },
}
</script>

<template>
  <UApp>
    <NuxtLayout>
      <NuxtPage :transition="pageTransition" />
    </NuxtLayout>

    <!-- Page transition curtain -->
    <div
      class="page-curtain"
      :class="{
        'is-entering': curtainPhase === 'entering',
        'is-covering': curtainPhase === 'covering',
        'is-leaving':  curtainPhase === 'leaving',
      }"
    />
  </UApp>
</template>
