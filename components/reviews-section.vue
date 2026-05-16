<script setup lang="ts">
const { data: reviews } = await useCachedAsyncData('reviews', () => $fetch('/api/reviews'))

const left = computed(() => (reviews.value ?? []).filter((r) => r.col === 'left'))
const right = computed(() => (reviews.value ?? []).filter((r) => r.col === 'right'))
</script>

<template>
  <section>
    <NuxtImg src="/other-patterns.png" alt="" format="webp" loading="lazy" class="w-full" />
    <div class="container mx-auto pt-[124px] pb-38 max-md:pt-12 max-md:pb-16 max-md:px-4">
      <h2
        data-aos="fade-up"
        class="text-[#2A2A2A] font-afacad text-[32px] max-md:text-[22px] font-semibold flex items-center gap-4"
      >
        <icons-medal /> Client Reviews
      </h2>

      <div class="grid grid-cols-2 gap-x-18 mt-16 max-md:grid-cols-1 max-md:mt-8">
        <div>
          <div v-for="(review, i) in left" :key="review.id" data-aos="fade-up" :data-aos-delay="i * 120" class="pb-10 mb-10">
            <!-- eslint-disable-next-line vue/no-v-html -->
            <p
              class="font-mulish text-[#2A2A2A] text-[28px]/[38px] max-md:text-[15px]/[24px] font-semibold"
              v-html="review.text"
            />
            <div class="mt-8 flex items-center gap-5">
              <img
                :src="review.avatar"
                :alt="review.name"
                class="size-[70px] max-md:size-[48px] rounded-full object-cover"
              />
              <div>
                <p class="font-mulish font-bold text-[#2A2A2A] text-[26px]/[33px] max-md:text-[14px]/[20px]">
                  {{ review.name }}
                </p>
                <p class="font-mulish text-[#999999] text-[26px]/[33px] max-md:text-[13px]/[18px] mt-1">
                  {{ review.role }} at
                  <span class="text-[#2A2A2A]">{{ review.company }}</span>
                </p>
              </div>
            </div>
            <dashed-divider class="mt-14 max-md:mt-8" />
          </div>
        </div>

        <div>
          <div v-for="(review, i) in right" :key="review.id" data-aos="fade-up" :data-aos-delay="i * 120" class="pb-10 mb-10">
            <!-- eslint-disable-next-line vue/no-v-html -->
            <p
              class="font-mulish text-[#2A2A2A] text-[28px]/[38px] max-md:text-[15px]/[24px] font-semibold"
              v-html="review.text"
            />
            <div class="mt-8 flex items-center gap-4">
              <img
                :src="review.avatar"
                :alt="review.name"
                class="size-[70px] max-md:size-[48px] rounded-full object-cover"
              />
              <div>
                <p class="font-mulish font-bold text-[#2A2A2A] text-[26px]/[33px] max-md:text-[14px]/[20px]">
                  {{ review.name }}
                </p>
                <p class="font-mulish text-[#999999] text-[26px]/[33px] max-md:text-[13px]/[18px] mt-1">
                  {{ review.role }} at
                  <span class="text-[#2A2A2A]">{{ review.company }}</span>
                </p>
              </div>
            </div>
            <dashed-divider class="mt-14 max-md:mt-8" />
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
