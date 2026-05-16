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

const { data: images } = await useCachedAsyncData('all-playground', () => $fetch('/api/playground'))
</script>

<template>
  <div class="container mx-auto pt-[147px] max-md:pt-[70px] pb-30 max-md:pb-16 max-md:px-4">
    <NuxtLink
      to="/"
      class="group font-mulish text-[#999999] text-[24px]/none max-md:text-[14px]/none font-semibold flex items-center gap-4 max-md:gap-2 mb-15 max-md:mb-8 transition-colors duration-200 hover:text-[#2A2A2A]"
    >
      <span class="inline-flex transition-transform duration-300 ease-out group-hover:-translate-x-[3px]">
        <icons-arrow-left />
      </span>
      Back to home
    </NuxtLink>

    <h1
      data-aos="fade-up"
      class="font-afacad font-bold text-[#2A2A2A] text-[32px]/none max-md:text-[22px]/none flex items-center gap-4"
    >
      <icons-star /> UI Playground
    </h1>
    <p
      data-aos="fade-up"
      data-aos-delay="80"
      class="font-mulish text-[#999999] text-[18px]/[28px] max-md:text-[13px]/[20px] font-semibold mt-4 max-w-[640px]"
    >
      A space for visual experiments, unfinished thoughts, and interfaces
      created for the fun of figuring things out.
    </p>

    <div
      class="grid grid-cols-2 gap-x-6 gap-y-10 max-md:gap-y-6 mt-15 max-md:mt-8 max-md:grid-cols-1"
    >
      <div v-for="(img, i) in images" :key="img.id" data-aos="fade-up" :data-aos-delay="i * 80" class="group">
        <div class="rounded-[20px] overflow-hidden">
          <img
            :src="img.src"
            :alt="img.label"
            class="w-full object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
            draggable="false"
          />
        </div>
        <div class="mt-6 max-md:mt-3 flex items-center justify-between">
          <span
            class="font-mulish font-semibold text-[#999999] text-2xl/none max-md:text-sm/none transition-colors duration-200 group-hover:text-[#2A2A2A]"
          >
            {{ img.label }}
          </span>
          <span class="inline-flex text-[#999999] transition-transform duration-300 ease-out group-hover:-translate-y-[2px] group-hover:translate-x-[2px]">
            <icons-arrow-up />
          </span>
        </div>
      </div>
    </div>
  </div>
</template>
