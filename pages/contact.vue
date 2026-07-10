<script setup lang="ts">
import IconsSms from '~/components/icons/sms.vue'
import IconsLinkedin from '~/components/icons/linkedin.vue'
import IconsX from '~/components/icons/x.vue'
import IconsBehance from '~/components/icons/behance.vue'
import IconsDocument from '~/components/icons/document.vue'
import { markRaw } from 'vue'

useSeoMeta({
  title: 'Contact — Chisom Chukwuemeka-Eke',
  description: 'Get in touch with Chisom Chukwuemeka-Eke. Open to freelance, contract, and full-time product design opportunities.',
  ogTitle: 'Contact Chisom Chukwuemeka-Eke — Product Designer',
  ogDescription: 'Open to freelance, contract, and full-time product design opportunities. Reach out via email, LinkedIn, or book a call.',
  ogImage: 'https://chisomce.com/og/contact.jpg?v=2',
  ogImageWidth: 1200,
  ogImageHeight: 630,
  ogImageType: 'image/jpeg',
  ogUrl: 'https://chisomce.com/contact',
  ogType: 'website',
  twitterCard: 'summary_large_image',
  twitterTitle: 'Contact Chisom Chukwuemeka-Eke — Product Designer',
  twitterDescription: 'Open to freelance, contract, and full-time product design opportunities.',
  twitterImage: 'https://chisomce.com/og/contact.jpg?v=2',
})

useHead({
  link: [{ rel: 'canonical', href: 'https://chisomce.com/contact' }],
})

const { data: links } = await useCachedAsyncData('contact-links', () => $fetch('/api/contact'))

const iconMap = {
  sms: markRaw(IconsSms),
  linkedin: markRaw(IconsLinkedin),
  x: markRaw(IconsX),
  behance: markRaw(IconsBehance),
  document: markRaw(IconsDocument),
}
</script>

<template>
  <div class="container mx-auto">
    <div class="pt-[60px] pb-[80px] max-md:pt-[40px] max-md:pb-[64px]">
      <h1 data-aos="fade-up" class="font-afacad text-[#2A2A2A] text-[32px]/[43px] max-md:text-[24px]/[32px] font-medium">
        Still Here?<br />
        We should probably talk.
      </h1>
      <p
        data-aos="fade-up"
        data-aos-delay="120"
        class="mt-[18px] font-mulish text-[#999999] text-[16px]/[22px] max-md:text-[14px]/[20px] font-medium"
      >
        I'm open to freelance, contract, and full-time opportunities. Whether
        you're <b class="text-[#2A2A2A]">building</b> from scratch or
        <b class="text-[#2A2A2A]">refining</b> an existing product, I'd
        <b class="text-[#2A2A2A]">love</b> to hear about it!
      </p>
    </div>

    <div class="mt-[24px] max-md:mt-[16px]">
      <h2
        data-aos="fade-up"
        class="font-afacad font-medium text-[#2A2A2A] text-[22px]/[28px] max-md:text-[18px]/[24px] mb-[26px] max-md:mb-[18px]"
      >
        Best Ways To Reach Me
      </h2>

      <div class="mx-auto space-y-[8px]">
        <div v-for="(item, i) in links" :key="item.id" data-aos="fade-up" :data-aos-delay="i * 90" class="pt-[18px] max-md:pt-[14px]">
          <div class="flex items-center gap-[8px] mb-[6px]">
            <component :is="iconMap[item.iconName as keyof typeof iconMap]" />
            <span class="font-afacad font-medium text-[#2A2A2A] text-[18px]/[26px] max-md:text-[16px]/[24px] tracking-[0.02em]">
              {{ item.label }}
            </span>
          </div>
          <a
            :href="item.href"
            :target="item.external ? '_blank' : undefined"
            :rel="item.external ? 'noopener noreferrer' : undefined"
            :download="item.download ? '' : undefined"
            class="group inline-flex items-center gap-[3px] font-mulish text-[#999999] text-[16px]/[22px] max-md:text-[14px]/[20px] tracking-[0.02em] font-medium hover:text-[#2A2A2A] transition-colors break-all"
          >
            {{ item.value }}
            <span class="inline-flex transition-transform duration-300 ease-out group-hover:-translate-y-[2px] group-hover:translate-x-[2px]">
              <icons-download v-if="item.download" />
              <icons-arrow-up v-else class="flex-none" />
            </span>
          </a>
          <dashed-divider class="mt-[18px] max-md:mt-[14px]" />
        </div>
      </div>
    </div>
  </div>
</template>
