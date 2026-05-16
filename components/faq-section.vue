<script setup lang="ts">
import { Motion, AnimatePresence } from 'motion-v'

const { data: faqs } = await useAsyncData('faqs', () => $fetch('/api/faqs'))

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
    <NuxtImg src="/other-patterns.png" alt="" format="webp" loading="lazy" class="w-full" />
    <div class="container mx-auto pt-[124px] pb-30 max-md:pt-12 max-md:pb-16 max-md:px-4">
      <h2
        v-reveal
        class="text-[#2A2A2A] font-afacad text-[32px] max-md:text-[22px] font-semibold flex items-center gap-4"
      >
        <icons-faq />
        FAQs
      </h2>

      <div v-reveal="{ stagger: 70 }" class="mt-20 max-md:mt-10 max-w-[912px] mx-auto space-y-2">
        <div v-for="faq in faqs" :key="faq.id">
          <button
            class="w-full flex items-center justify-between py-8 max-md:py-5 text-left px-4"
            @click="toggle(faq.id)"
          >
            <span
              class="font-afacad font-semibold text-[#2A2A2A] text-[26px]/none max-md:text-[15px]/none"
            >
              {{ faq.question }}
            </span>
            <ClientOnly>
              <Motion
                :animate="{ rotate: open === faq.id ? 180 : 0 }"
                :transition="{ duration: 0.2 }"
                class="flex-none"
              >
                <UIcon name="i-lucide-chevron-down" class="size-4 text-[#999999]" />
              </Motion>
              <template #fallback>
                <span class="flex-none">
                  <UIcon name="i-lucide-chevron-down" class="size-4 text-[#999999]" />
                </span>
              </template>
            </ClientOnly>
          </button>

          <ClientOnly>
            <AnimatePresence>
              <Motion
                v-if="open === faq.id"
                key="answer"
                :initial="{ height: 0, opacity: 0 }"
                :animate="{ height: 'auto', opacity: 1 }"
                :exit="{ height: 0, opacity: 0 }"
                :transition="{ duration: 0.25, ease: 'easeInOut' }"
                class="overflow-hidden"
              >
                <p
                  class="font-mulish text-[#999999] text-[18px]/[28px] max-md:text-[13px]/[20px] font-semibold pb-8 max-md:pb-5"
                >
                  {{ faq.answer }}
                </p>
              </Motion>
            </AnimatePresence>
          </ClientOnly>

          <dashed-divider />
        </div>
      </div>
    </div>
  </section>
</template>
