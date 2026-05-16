<script setup lang="ts">
const { data: services } = await useCachedAsyncData('services', () => $fetch('/api/services'))
const { data: siteConfig } = await useCachedAsyncData('site-config', () => $fetch('/api/site-config'))

const available = computed(() => siteConfig.value?.availableForWork ?? false)
</script>

<template>
  <section>
    <NuxtImg src="/other-patterns.png" alt="" format="webp" loading="lazy" class="w-full" />
    <div class="container mx-auto pt-[124px] pb-30 max-md:pt-12 max-md:pb-16 max-md:px-4">
      <div
        data-aos="fade-up"
        class="flex items-center justify-between max-md:flex-col max-md:items-start max-md:gap-2"
      >
        <h2
          class="text-[#2A2A2A] font-afacad text-[32px] max-md:text-[22px] font-semibold flex items-center gap-4"
        >
          <icons-pen /> Design Services
        </h2>
        <p
          v-if="available"
          class="font-afacad font-semibold text-[#00CF2D] text-[28px]/none max-md:text-[16px]/none"
        >
          <span class="dot-pulse">•</span> Currently available to work!
        </p>
        <p
          v-else
          class="font-afacad font-semibold text-[#999999] text-[28px]/none max-md:text-[16px]/none"
        >
          • Not currently available
        </p>
      </div>

      <div
        class="grid grid-cols-2 gap-x-20 mt-16 max-md:grid-cols-1 max-md:gap-y-12 max-md:mt-8"
      >
        <div v-for="(service, i) in services" :key="service.id" data-aos="fade-up" :data-aos-delay="i * 100" class="group">
          <div class="h-[180px] rounded-[31px] overflow-hidden mb-[30px]">
            <img
              :src="service.image"
              :alt="service.title"
              class="w-full h-full object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
            />
          </div>
          <h3 class="font-afacad font-bold text-[#2A2A2A] text-[36px]/none max-md:text-[24px]/none">
            {{ service.title }}
          </h3>
          <p
            class="font-mulish text-[#999999] text-[22px]/[28px] max-md:text-[14px]/[22px] font-semibold mt-4"
          >
            {{ service.description }}
          </p>
          <NuxtLink
            to="/contact"
            target="_blank"
            rel="noopener"
            class="inline-block mt-10 max-md:mt-6 font-mulish font-bold text-[#2A2A2A] text-[24px]/none max-md:text-[16px]/none bg-[#F5F5F5] rounded-full px-8 py-5 max-md:px-6 max-md:py-3 transition-transform duration-200 ease-out hover:-translate-y-[2px] active:translate-y-0 active:scale-[0.98]"
          >
            Book a call
          </NuxtLink>
        </div>
      </div>

      <p
        data-aos="fade-up"
        class="mt-20 max-md:mt-10 text-center font-mulish text-[#999999] text-[26px]/none max-md:text-[14px]/none font-semibold flex items-center justify-center gap-2 flex-wrap"
      >
        <icons-warning />
        Can't find what you're looking for?
        <span
          class="text-[#2A2A2A] font-mulish font-bold text-[26px]/none max-md:text-[14px]/none underline-dots"
        >
          Text me!
        </span>
      </p>
    </div>
  </section>
</template>

<style scoped>
/* Subtle breathing pulse on the "available" bullet — signals liveness */
.dot-pulse {
  display: inline-block;
  animation: dot-pulse 2.4s ease-in-out infinite;
}
@keyframes dot-pulse {
  0%, 100% { opacity: 1; transform: scale(1); }
  50%      { opacity: 0.55; transform: scale(0.92); }
}
@media (prefers-reduced-motion: reduce) {
  .dot-pulse { animation: none; }
}
</style>
