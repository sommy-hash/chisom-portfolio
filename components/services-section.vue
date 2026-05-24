<script setup lang="ts">
const { data: services } = await useCachedAsyncData('services', () => $fetch('/api/services'))
const { data: siteConfig } = await useCachedAsyncData('site-config', () => $fetch('/api/site-config'))
const { data: hero } = await useCachedAsyncData('hero', () => $fetch('/api/hero'))

const available = computed(() => siteConfig.value?.availableForWork ?? false)
</script>

<template>
  <section>
    <NuxtImg src="/other-patterns.png" alt="" format="webp" loading="lazy" class="w-full h-[24px] max-md:h-[18px] object-cover" />
    <div class="container mx-auto pt-[60px] pb-[80px] max-md:pt-[40px] max-md:pb-[64px]">
      <div
        data-aos="fade-up"
        class="flex items-center justify-between max-md:flex-col max-md:items-start max-md:gap-2"
      >
        <h2
          class="text-[#2A2A2A] font-afacad text-[22px]/[28px] max-md:text-[18px]/[24px] font-medium flex items-center gap-[8px]"
        >
          <icons-pen /> Design Services
        </h2>
        <p
          v-if="available"
          class="font-afacad font-medium text-[#00CF2D] text-[14px]/[20px] tracking-[0.02em]"
        >
          <span class="dot-pulse">•</span> Currently available to work!
        </p>
        <p
          v-else
          class="font-afacad font-medium text-[#999999] text-[14px]/[20px] tracking-[0.02em]"
        >
          • Not currently available
        </p>
      </div>

      <div
        class="grid grid-cols-2 gap-x-[32px] mt-[32px] max-md:grid-cols-1 max-md:gap-y-[48px] max-md:mt-[24px]"
      >
        <div v-for="(service, i) in services" :key="service.id" data-aos="fade-up" :data-aos-delay="i * 100" class="group">
          <div class="h-[180px] rounded-[10px] overflow-hidden mb-[18px]">
            <img
              :src="service.image"
              :alt="service.title"
              class="w-full h-full object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
            />
          </div>
          <h3 class="font-afacad font-medium text-[#2A2A2A] text-[20px]/[26px] max-md:text-[18px]/[24px]">
            {{ service.title }}
          </h3>
          <p
            class="font-mulish text-[#999999] text-[15px]/[22px] max-md:text-[14px]/[20px] font-medium mt-[10px]"
          >
            {{ service.description }}
          </p>
          <NuxtLink
            to="/contact"
            target="_blank"
            rel="noopener"
            class="inline-block mt-[18px] max-md:mt-[16px] font-mulish font-medium text-[#2A2A2A] text-[14px]/[20px] tracking-[0.02em] bg-[#F5F5F5] rounded-[28px] px-[26px] py-[10px] transition-transform duration-200 ease-out hover:-translate-y-[2px] active:translate-y-0 active:scale-[0.98]"
          >
            Book a call
          </NuxtLink>
        </div>
      </div>

      <p
        data-aos="fade-up"
        class="mt-[60px] max-md:mt-[40px] text-center font-mulish text-[#999999] text-[15px]/[22px] max-md:text-[14px]/[20px] font-medium flex items-center justify-center gap-[8px] flex-wrap"
      >
        <icons-warning />
        Can't find what you're looking for?
        <a
          v-if="hero?.email"
          :href="`mailto:${hero.email}`"
          class="text-[#2A2A2A] font-mulish font-medium text-[15px]/[22px] max-md:text-[14px]/[20px] underline-dots"
        >
          Text me!
        </a>
        <span
          v-else
          class="text-[#2A2A2A] font-mulish font-medium text-[15px]/[22px] max-md:text-[14px]/[20px] underline-dots"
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
