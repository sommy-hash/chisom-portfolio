<script setup lang="ts">
const { data: reviews } = await useCachedAsyncData('reviews', () => $fetch('/api/reviews'))

const left = computed(() => (reviews.value ?? []).filter((r) => r.col === 'left'))
const right = computed(() => (reviews.value ?? []).filter((r) => r.col === 'right'))
</script>

<template>
  <section>
    <NuxtImg src="/other-patterns.png" alt="" format="webp" loading="lazy" class="w-full h-[24px] max-md:h-[18px] object-cover" />
    <div class="container mx-auto pt-[60px] pb-[100px] max-md:pt-[40px] max-md:pb-[64px]">
      <h2
        data-aos="fade-up"
        class="text-[#2A2A2A] font-afacad text-[22px]/[28px] max-md:text-[18px]/[24px] font-medium flex items-center gap-[8px]"
      >
        <icons-medal /> Client Reviews
      </h2>

      <div class="grid grid-cols-2 gap-x-[32px] mt-[32px] max-md:grid-cols-1 max-md:mt-[24px]">
        <div>
          <div v-for="(review, i) in left" :key="review.id" data-aos="fade-up" :data-aos-delay="i * 120" class="pb-[26px] mb-[26px]">
            <!-- eslint-disable-next-line vue/no-v-html -->
            <p
              class="font-mulish text-[#2A2A2A] text-[16px]/[24px] max-md:text-[14px]/[22px] font-medium tracking-[0.02em]"
              v-html="review.text"
            />
            <div class="mt-[18px] flex items-center gap-[12px]">
              <img
                :src="review.avatar"
                :alt="review.name"
                class="size-[40px] max-md:size-[36px] rounded-full object-cover"
              />
              <div>
                <p class="font-mulish font-medium text-[#2A2A2A] text-[16px]/[22px] tracking-[0.02em]">
                  {{ review.name }}
                </p>
                <p class="font-mulish text-[#999999] text-[14px]/[20px] tracking-[0.02em] mt-[2px]">
                  {{ review.role }} at
                  <span class="text-[#2A2A2A]">{{ review.company }}</span>
                </p>
              </div>
            </div>
            <dashed-divider class="mt-[26px] max-md:mt-[24px]" />
          </div>
        </div>

        <div>
          <div v-for="(review, i) in right" :key="review.id" data-aos="fade-up" :data-aos-delay="i * 120" class="pb-[26px] mb-[26px]">
            <!-- eslint-disable-next-line vue/no-v-html -->
            <p
              class="font-mulish text-[#2A2A2A] text-[16px]/[24px] max-md:text-[14px]/[22px] font-medium tracking-[0.02em]"
              v-html="review.text"
            />
            <div class="mt-[18px] flex items-center gap-[12px]">
              <img
                :src="review.avatar"
                :alt="review.name"
                class="size-[40px] max-md:size-[36px] rounded-full object-cover"
              />
              <div>
                <p class="font-mulish font-medium text-[#2A2A2A] text-[16px]/[22px] tracking-[0.02em]">
                  {{ review.name }}
                </p>
                <p class="font-mulish text-[#999999] text-[14px]/[20px] tracking-[0.02em] mt-[2px]">
                  {{ review.role }} at
                  <span class="text-[#2A2A2A]">{{ review.company }}</span>
                </p>
              </div>
            </div>
            <dashed-divider class="mt-[26px] max-md:mt-[24px]" />
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
