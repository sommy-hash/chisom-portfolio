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
    window.scrollTo(0, 0)
    setTimeout(() => {
      curtainPhase.value = 'leaving'
      setTimeout(() => {
        curtainPhase.value = 'idle'
        done()
      }, 560)
    }, 50)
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
