<script setup lang="ts">
const { data: faqs } = await useCachedAsyncData('faqs', () => $fetch('/api/faqs'))

const open = ref<string | null>(null)

function toggle(id: string) {
  open.value = open.value === id ? null : id
}

watchEffect(() => {
  if (!faqs.value?.length) return
  useHead({
    script: [
      {
        type: 'application/ld+json',
        key: 'faq-schema',
        innerHTML: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: faqs.value.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: faq.answer,
            },
          })),
        }),
      },
    ],
  })
})
</script>

<template>
  <section>
    <NuxtImg src="/other-patterns.png" alt="" format="webp" loading="lazy" class="w-full h-[24px] max-md:h-[18px] object-cover" />
    <div class="container mx-auto pt-[60px] pb-[80px] max-md:pt-[40px] max-md:pb-[64px]">
      <h2
        data-aos="fade-up"
        class="text-[#2A2A2A] font-afacad text-[22px]/[28px] max-md:text-[18px]/[24px] font-medium flex items-center gap-[8px]"
      >
        <icons-faq />
        FAQs
      </h2>

      <div class="mt-[32px] max-md:mt-[24px] mx-auto space-y-[8px]">
        <div v-for="(faq, i) in faqs" :key="faq.id" data-aos="fade-up" :data-aos-delay="i * 70">
          <button
            class="w-full flex items-center justify-between py-[18px] max-md:py-[14px] text-left px-[4px]"
            :aria-expanded="open === faq.id"
            @click="toggle(faq.id)"
          >
            <span
              class="font-afacad font-medium text-[#2A2A2A] text-[18px]/[26px] max-md:text-[16px]/[24px] tracking-[0.02em]"
            >
              {{ faq.question }}
            </span>
            <span
              class="flex-none transition-transform duration-200 ease-out"
              :class="open === faq.id ? 'rotate-180' : ''"
            >
              <UIcon name="i-lucide-chevron-down" class="size-4 text-[#999999]" />
            </span>
          </button>

          <div
            class="grid transition-[grid-template-rows] duration-300 ease-in-out"
            :class="open === faq.id ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'"
          >
            <div class="overflow-hidden">
              <p
                class="font-mulish text-[#999999] text-[15px]/[22px] max-md:text-[14px]/[20px] font-medium pb-[18px] max-md:pb-[14px] px-[4px]"
              >
                {{ faq.answer }}
              </p>
            </div>
          </div>

          <dashed-divider />
        </div>
      </div>
    </div>
  </section>
</template>
