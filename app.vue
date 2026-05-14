<script setup>
const pageTransition = { name: 'page', mode: 'out-in' }
</script>

<template>
  <UApp>
    <NuxtLayout>
      <NuxtPage :transition="pageTransition" />
    </NuxtLayout>
  </UApp>
</template>
