<script setup lang="ts">
definePageMeta({ layout: 'inner' })

useSeoMeta({
  title: 'UI Playground — Chisom Chukwuemeka-Eke',
  description: 'Visual experiments, UI explorations, and interface concepts from Chisom Chukwuemeka-Eke\'s design practice.',
  ogTitle: 'UI Playground — Chisom Chukwuemeka-Eke',
  ogDescription: 'Visual experiments, UI explorations, and interface concepts from Chisom\'s design practice.',
  ogImage: 'https://chisomce.com/og/playground.jpg?v=2',
  ogImageWidth: 1200,
  ogImageHeight: 630,
  ogImageType: 'image/jpeg',
  ogUrl: 'https://chisomce.com/playground',
  ogType: 'website',
  twitterCard: 'summary_large_image',
  twitterTitle: 'UI Playground — Chisom Chukwuemeka-Eke',
  twitterDescription: 'Visual experiments and UI explorations.',
  twitterImage: 'https://chisomce.com/og/playground.jpg?v=2',
})

useHead({
  link: [{ rel: 'canonical', href: 'https://chisomce.com/playground' }],
})

const { data: images } = await useCachedAsyncData('all-playground', () => $fetch('/api/playground'))
</script>

<template>
  <div class="container mx-auto pt-[60px] max-md:pt-[40px] pb-[80px] max-md:pb-[64px]">
    <NuxtLink
      to="/"
      class="group font-mulish text-[#999999] text-[14px]/[20px] tracking-[0.02em] font-medium flex items-center gap-[8px] max-md:gap-[6px] mb-[26px] max-md:mb-[18px] transition-colors duration-200 hover:text-[#2A2A2A]"
    >
      <span class="inline-flex transition-transform duration-300 ease-out group-hover:-translate-x-[3px]">
        <icons-arrow-left />
      </span>
      Back to home
    </NuxtLink>

    <h1
      data-aos="fade-up"
      class="font-afacad font-medium text-[#2A2A2A] text-[32px]/[43px] max-md:text-[24px]/[32px] flex items-center gap-[8px]"
    >
      <icons-star /> UI Playground
    </h1>
    <p
      data-aos="fade-up"
      data-aos-delay="80"
      class="font-mulish text-[#999999] text-[15px]/[22px] max-md:text-[14px]/[20px] font-medium mt-[10px]"
    >
      A space for visual experiments, unfinished thoughts, and interfaces
      created for the fun of figuring things out.
    </p>

    <div
      class="grid grid-cols-2 gap-x-[18px] gap-y-[32px] max-md:gap-y-[24px] mt-[32px] max-md:mt-[24px] max-md:grid-cols-1"
    >
      <component
        :is="img.href ? 'a' : 'div'"
        v-for="(img, i) in images"
        :key="img.id"
        :href="img.href || undefined"
        :target="img.href ? '_blank' : undefined"
        :rel="img.href ? 'noopener noreferrer' : undefined"
        data-aos="fade-up"
        :data-aos-delay="i * 80"
        class="group"
      >
        <div class="rounded-[10px] overflow-hidden h-[420px] max-md:h-[280px]">
          <img
            :src="img.src"
            :alt="img.label"
            class="w-full h-full object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
            draggable="false"
          />
        </div>
        <div class="mt-[14px] max-md:mt-[10px] flex items-center justify-between">
          <span
            class="font-mulish font-medium text-[#999999] text-[16px]/[22px] max-md:text-[14px]/[20px] tracking-[0.02em] transition-colors duration-200 group-hover:text-[#2A2A2A]"
          >
            {{ img.label }}
          </span>
          <span class="inline-flex text-[#999999] transition-transform duration-300 ease-out group-hover:-translate-y-[2px] group-hover:translate-x-[2px]">
            <icons-arrow-up />
          </span>
        </div>
      </component>
    </div>
  </div>
</template>
