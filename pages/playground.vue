<script setup lang="ts">
definePageMeta({ layout: 'inner' })

useSeoMeta({
  title: 'UI Playground — Chisom Chukwuemeka-Eke',
  description: 'Visual experiments, UI explorations, and interface concepts from Chisom Chukwuemeka-Eke\'s design practice.',
  ogTitle: 'UI Playground — Chisom Chukwuemeka-Eke',
  ogDescription: 'Visual experiments, UI explorations, and interface concepts from Chisom\'s design practice.',
  ogImage: 'https://chisomce.com/chisom.jpg',
  ogUrl: 'https://chisomce.com/playground',
  ogType: 'website',
  twitterCard: 'summary_large_image',
  twitterTitle: 'UI Playground — Chisom Chukwuemeka-Eke',
  twitterDescription: 'Visual experiments and UI explorations.',
  twitterImage: 'https://chisomce.com/chisom.jpg',
})

useHead({
  link: [{ rel: 'canonical', href: 'https://chisomce.com/playground' }],
})

const { data: images } = await useAsyncData('all-playground', () => $fetch('/api/playground'))
</script>

<template>
  <div class="container mx-auto pt-[147px] max-md:pt-[70px] pb-30 max-md:pb-16 max-md:px-4">
    <NuxtLink
      to="/"
      class="font-mulish text-[#999999] text-[24px]/none max-md:text-[14px]/none font-semibold flex items-center gap-4 max-md:gap-2 mb-15 max-md:mb-8"
    >
      <icons-arrow-left />
      Back to home
    </NuxtLink>

    <h1
      class="font-afacad font-bold text-[#2A2A2A] text-[32px]/none max-md:text-[22px]/none flex items-center gap-4"
    >
      <icons-star /> UI Playground
    </h1>
    <p
      class="font-mulish text-[#999999] text-[18px]/[28px] max-md:text-[13px]/[20px] font-semibold mt-4 max-w-[640px]"
    >
      A space for visual experiments, unfinished thoughts, and interfaces
      created for the fun of figuring things out.
    </p>

    <div
      class="grid grid-cols-2 gap-x-6 gap-y-10 max-md:gap-y-6 mt-15 max-md:mt-8 max-md:grid-cols-1"
    >
      <div v-for="img in images" :key="img.id">
        <div class="rounded-[20px] overflow-hidden">
          <img :src="img.src" :alt="img.label" class="w-full object-cover" draggable="false" />
        </div>
        <div class="mt-6 max-md:mt-3 flex items-center justify-between">
          <span
            class="font-mulish font-semibold text-[#999999] text-2xl/none max-md:text-sm/none"
          >
            {{ img.label }}
          </span>
          <icons-arrow-up class="text-[#999999]" />
        </div>
      </div>
    </div>
  </div>
</template>
