<script setup lang="ts">
useSeoMeta({
  title: 'About — Chisom Chukwuemeka-Eke',
  description: 'Learn about Chisom Chukwuemeka-Eke — a product designer focused on building clear, intentional digital experiences.',
  ogTitle: 'About Chisom Chukwuemeka-Eke — Product Designer',
  ogDescription: 'Learn about Chisom Chukwuemeka-Eke — a product designer focused on building clear, intentional digital experiences.',
  ogImage: 'https://chisomce.com/og/about.jpg?v=2',
  ogImageWidth: 1200,
  ogImageHeight: 630,
  ogImageType: 'image/jpeg',
  ogUrl: 'https://chisomce.com/about',
  ogType: 'profile',
  twitterCard: 'summary_large_image',
  twitterTitle: 'About Chisom Chukwuemeka-Eke — Product Designer',
  twitterDescription: 'Product designer focused on building clear, intentional digital experiences.',
  twitterImage: 'https://chisomce.com/og/about.jpg?v=2',
})

useHead({
  link: [{ rel: 'canonical', href: 'https://chisomce.com/about' }],
})

const { data: about } = await useCachedAsyncData('about', () => $fetch('/api/about'))
</script>

<template>
  <div v-if="about">
    <div class="container mx-auto pt-[40px] pb-[80px] max-md:pb-[64px]">
      <p data-aos="fade-up" class="font-ibm-plex-mono text-[#999999] text-[14px]/[20px] tracking-[0.02em] mb-[60px] max-md:mb-[40px]">
        {{ about.statusText }}
      </p>

      <h1 data-aos="fade-up" data-aos-delay="80" class="font-afacad text-[#2A2A2A] text-[32px]/[43px] max-md:text-[24px]/[32px] font-medium whitespace-pre-line">
        {{ about.headline }}
      </h1>

      <div
        class="mt-[18px] space-y-[16px] font-mulish text-[#999999] text-[15px]/[22px] max-md:text-[14px]/[20px] font-medium"
      >
        <!-- eslint-disable-next-line vue/no-v-html -->
        <p v-for="(para, i) in about.paragraphs" :key="i" v-html="para" data-aos="fade-up" :data-aos-delay="i * 90" />
      </div>

      <div class="mt-[60px] max-md:mt-[40px]">
        <h2 data-aos="fade-up" class="font-afacad font-medium text-[#2A2A2A] text-[22px]/[28px] max-md:text-[18px]/[24px] mb-[26px] max-md:mb-[18px]">
          {{ about.sectionTitle }}
        </h2>

        <div class="mx-auto space-y-[8px]">
          <div v-for="(item, i) in about.items" :key="item" data-aos="fade-up" :data-aos-delay="i * 60" class="">
            <div class="flex items-center gap-[12px] max-md:gap-[10px]">
              <icons-arrow-right />
              <div
                class="font-mulish text-[#999999] text-[15px]/[22px] max-md:text-[14px]/[20px] font-medium py-[18px] max-md:py-[14px]"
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
