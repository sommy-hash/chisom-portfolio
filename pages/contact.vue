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
  ogImage: 'https://chisomce.com/chisom.jpg',
  ogUrl: 'https://chisomce.com/contact',
  ogType: 'website',
  twitterCard: 'summary_large_image',
  twitterTitle: 'Contact Chisom Chukwuemeka-Eke — Product Designer',
  twitterDescription: 'Open to freelance, contract, and full-time product design opportunities.',
  twitterImage: 'https://chisomce.com/chisom.jpg',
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
  <div class="container mx-auto max-md:px-4">
    <div class="pt-40 pb-50 max-md:pt-10 max-md:pb-16">
      <h1 data-aos="fade-up" class="font-afacad text-[#2A2A2A] text-[48px]/[56px] max-md:text-[28px]/[36px] font-bold">
        Still Here?<br />
        We should probably talk.
      </h1>
      <p
        data-aos="fade-up"
        data-aos-delay="120"
        class="mt-6 font-mulish text-[#999999] text-[20px]/[30px] max-md:text-[14px]/[22px] font-semibold max-w-[1260px]"
      >
        I'm open to freelance, contract, and full-time opportunities. Whether
        you're <b class="text-[#2A2A2A]">building</b> from scratch or
        <b class="text-[#2A2A2A]">refining</b> an existing product, I'd
        <b class="text-[#2A2A2A]">love</b> to hear about it!
      </p>
    </div>

    <div class="mt-24 max-md:mt-8">
      <h2
        data-aos="fade-up"
        class="font-afacad font-semibold text-[#2A2A2A] text-[32px]/none max-md:text-[20px]/none mb-16 max-md:mb-8"
      >
        Best Ways To Reach Me
      </h2>

      <div class="max-w-[912px] mx-auto space-y-2">
        <div v-for="(item, i) in links" :key="item.id" data-aos="fade-up" :data-aos-delay="i * 90" class="pt-8 max-md:pt-5">
          <div class="flex items-center gap-4 mb-4">
            <component :is="iconMap[item.iconName as keyof typeof iconMap]" />
            <span class="font-afacad font-bold text-[#2A2A2A] text-[32px]/none max-md:text-[20px]/none">
              {{ item.label }}
            </span>
          </div>
          <div class="group flex items-center gap-4">
            <a
              :href="item.href"
              :target="item.external ? '_blank' : undefined"
              :rel="item.external ? 'noopener noreferrer' : undefined"
              :download="item.download ? '' : undefined"
              class="font-mulish text-[#999999] text-[26px]/[33px] max-md:text-[14px]/[20px] font-semibold hover:text-[#2A2A2A] transition-colors break-all"
            >
              {{ item.value }}
            </a>
            <span class="inline-flex transition-transform duration-300 ease-out group-hover:-translate-y-[2px] group-hover:translate-x-[2px]">
              <icons-download v-if="item.download" />
              <icons-arrow-up v-else class="text-[#999999] flex-none" />
            </span>
          </div>
          <dashed-divider class="mt-8 max-md:mt-5" />
        </div>
      </div>
    </div>
  </div>
</template>
