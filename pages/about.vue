<script setup lang="ts">
useSeoMeta({
  title: 'About — Chisom Chukwuemeka-Eke',
  description: 'Learn about Chisom Chukwuemeka-Eke — a product designer focused on building clear, intentional digital experiences.',
  ogTitle: 'About Chisom Chukwuemeka-Eke — Product Designer',
  ogDescription: 'Learn about Chisom Chukwuemeka-Eke — a product designer focused on building clear, intentional digital experiences.',
  ogImage: 'https://chisomce.com/chisom.jpg',
  ogUrl: 'https://chisomce.com/about',
  ogType: 'profile',
  twitterCard: 'summary_large_image',
  twitterTitle: 'About Chisom Chukwuemeka-Eke — Product Designer',
  twitterDescription: 'Product designer focused on building clear, intentional digital experiences.',
  twitterImage: 'https://chisomce.com/chisom.jpg',
})

useHead({
  link: [{ rel: 'canonical', href: 'https://chisomce.com/about' }],
})

const { data: about } = await useCachedAsyncData('about', () => $fetch('/api/about'))
</script>

<template>
  <div v-if="about">
    <div class="container mx-auto pt-10 pb-30 max-md:pb-16 max-md:px-4">
      <p data-aos="fade-up" class="font-ibm-plex-mono text-[#999999] text-[16px]/none mb-24 max-md:mb-10 max-md:text-[12px]/none">
        {{ about.statusText }}
      </p>

      <h1 data-aos="fade-up" data-aos-delay="80" class="font-afacad text-[#2A2A2A] text-[48px]/[56px] max-md:text-[28px]/[36px] font-bold whitespace-pre-line">
        {{ about.headline }}
      </h1>

      <div
        class="mt-7 space-y-6 font-mulish text-[#999999] text-[26px]/[33px] max-md:text-[14px]/[22px] font-semibold"
      >
        <!-- eslint-disable-next-line vue/no-v-html -->
        <p v-for="(para, i) in about.paragraphs" :key="i" v-html="para" data-aos="fade-up" :data-aos-delay="i * 90" />
      </div>

      <div class="mt-30 max-md:mt-14">
        <h2 data-aos="fade-up" class="font-afacad font-bold text-[#2A2A2A] text-[24px]/none max-md:text-[18px]/none mb-16 max-md:mb-8">
          {{ about.sectionTitle }}
        </h2>

        <div class="max-w-[1001px] mx-auto space-y-2">
          <div v-for="(item, i) in about.items" :key="item" data-aos="fade-up" :data-aos-delay="i * 60" class="">
            <div class="flex items-center gap-6 max-md:gap-3">
              <icons-arrow-right />
              <div
                class="font-mulish text-[#999999] text-2xl/none max-md:text-sm/none font-semibold py-8 max-md:py-4"
              >
                {{ item }}
              </div>
            </div>
            <dashed-divider />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
