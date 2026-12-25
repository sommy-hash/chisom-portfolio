<script setup lang="ts">
import type { NuxtError } from '#app'

// Anything that goes wrong lands here, in the same design as the rest of the site.
const props = defineProps<{ error: NuxtError }>()
const lost = computed(() => props.error?.statusCode === 404)
useHead({ title: () => `${lost.value ? 'Page not found' : 'Something broke'} — Chisom Chukwuemeka-Eke`, meta: [{ name: 'robots', content: 'noindex' }] })
</script>

<template>
  <NuxtLayout name="studio">
    <section class="text-col">
      <p>{{ lost ? '404' : 'Error' }}</p>
      <h1>{{ lost ? 'This page didn\'t make it past the wireframe.' : 'Something broke on my side.' }}</h1>
      <button type="button" @click="clearError({ redirect: '/' })">Back to home</button>
    </section>
  </NuxtLayout>
</template>

<style scoped>
section { margin-block: clamp(72px, 12vw, 150px) clamp(110px, 16vw, 200px); }
p { color: var(--soft); }
h1 { margin: 14px 0 28px; font-size: clamp(1.85rem, 4.6vw, 2.5rem); font-weight: 500; line-height: 1.18; letter-spacing: -.03em; text-wrap: balance; }
button { min-height: 46px; padding: 0 22px; border-radius: 99px; background: var(--ink); color: var(--bg); font-weight: 500; cursor: pointer; transition: opacity .2s; }
button:hover { opacity: .86; }
</style>
