<script setup lang="ts">
const { data: images } = await useCachedAsyncData('playground-preview', () => $fetch('/api/playground'))
</script>

<template>
  <section>
    <div>
      <NuxtImg src="/other-patterns.png" alt="" format="webp" loading="lazy" class="w-full h-[24px] max-md:h-[18px] object-cover" />
      <div class="pt-[60px] pb-[80px] max-md:pt-[40px] max-md:pb-[64px]">
        <!-- Header stays in the 712px editorial column; only the card below
             opts into the wider default-container max-widths. -->
        <div class="container">
          <div
            data-aos="fade-up"
            class="flex items-center justify-between max-md:flex-col max-md:items-start max-md:gap-3"
          >
            <h2
              class="text-[#2A2A2A] font-afacad text-[22px]/[28px] max-md:text-[18px]/[24px] font-medium flex items-center gap-[8px]"
            >
              <icons-star /> UI playground
            </h2>
            <nuxt-link
              to="/playground"
              class="group font-afacad font-medium text-[#999999] text-[16px]/[22px] max-md:text-[14px]/[20px] tracking-[0.02em] flex items-center gap-[3px] transition-colors duration-200 hover:text-[#2A2A2A]"
            >
              View more
              <span class="inline-flex transition-transform duration-300 ease-out group-hover:-translate-y-[2px] group-hover:translate-x-[2px]">
                <icons-arrow-up />
              </span>
            </nuxt-link>
          </div>
        </div>

        <div class="w-full mx-auto px-5 md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1280px] 2xl:max-w-[1536px] mt-[24px]">
          <div data-aos="fade-up" data-aos-delay="120" class="bg-[#FAFAFA] rounded-[10px] py-[18px]">
            <div class="overflow-x-clip px-[18px] max-md:px-[12px] playground-marquee">
              <div class="flex w-max playground-marquee-track">
                <div class="flex gap-[18px] pr-[18px]">
                  <div
                    v-for="img in images"
                    :key="img.id"
                    class="flex-none w-[300px] max-md:w-[200px] lg:w-[340px] rounded-[10px] overflow-hidden select-none relative transition-transform duration-300 ease-out motion-safe:hover:scale-[1.06] hover:z-10"
                  >
                    <img
                      :src="img.src"
                      :alt="img.label"
                      class="w-full h-full object-cover pointer-events-none"
                      draggable="false"
                    />
                  </div>
                </div>
                <div class="flex gap-[18px] pr-[18px]" aria-hidden="true">
                  <div
                    v-for="img in images"
                    :key="`dup-${img.id}`"
                    class="flex-none w-[300px] max-md:w-[200px] lg:w-[340px] rounded-[10px] overflow-hidden select-none relative transition-transform duration-300 ease-out motion-safe:hover:scale-[1.06] hover:z-10"
                  >
                    <img
                      :src="img.src"
                      :alt="img.label"
                      class="w-full h-full object-cover pointer-events-none"
                      draggable="false"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
@media (prefers-reduced-motion: no-preference) {
  .playground-marquee-track {
    animation: playground-marquee 90s linear infinite;
    will-change: transform;
  }
}
.playground-marquee:hover .playground-marquee-track,
.playground-marquee:focus-within .playground-marquee-track {
  animation-play-state: paused;
}
@keyframes playground-marquee {
  from {
    transform: translateX(0);
  }
  to {
    transform: translateX(-50%);
  }
}
</style>
