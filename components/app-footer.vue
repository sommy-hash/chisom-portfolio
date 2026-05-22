<script setup lang="ts">
const { data: hero } = await useCachedAsyncData('hero', () => $fetch('/api/hero'))
</script>

<template>
  <footer>
    <div class="container mx-auto pt-[60px] pb-[60px] max-md:pt-[40px] max-md:pb-[40px]">
      <div class="flex justify-center mb-[60px] max-md:mb-8">
        <NuxtImg
          src="/footer.png"
          alt=""
          format="webp"
          loading="lazy"
          draggable="false"
          class="max-w-[913px] max-md:max-w-full w-full"
        />
      </div>

      <div class="text-center">
        <h2 data-aos="fade-up" class="font-afacad font-medium text-[#2A2A2A] text-[28px]/[36px] max-md:text-[22px]/[28px]">
          Have A Product In Mind? Let's Make It Feel Effortless To Use.
        </h2>
        <NuxtLink
          data-aos="fade-up"
          data-aos-delay="120"
          to="/contact"
          target="_blank"
          rel="noopener"
          class="group inline-flex items-center gap-[3px] font-afacad font-medium text-[#999999] text-[16px]/[22px] tracking-[0.02em] mt-4 transition-colors duration-200 hover:text-[#2A2A2A]"
        >
          Book a call
          <span class="inline-flex transition-transform duration-300 ease-out group-hover:-translate-y-[2px] group-hover:translate-x-[2px]">
            <icons-arrow-up />
          </span>
        </NuxtLink>
      </div>

      <dashed-divider class="mt-[60px] max-md:mt-10" />

      <div class="mt-[26px] flex items-center justify-between max-md:flex-col max-md:items-start max-md:gap-5">
        <a
          :href="`mailto:${hero?.email}`"
          class="font-mulish text-[#999999] text-[14px]/[20px] tracking-[0.02em] font-medium transition-colors duration-200 hover:text-[#2A2A2A]"
        >
          {{ hero?.email }}
        </a>
        <div class="flex items-center gap-[18px] text-[16px]/[22px] tracking-[0.02em] text-[#2A2A2A] max-md:flex-col max-md:items-start max-md:gap-[10px]">
          <a
            href="https://x.com/_nanasommy_"
            target="_blank"
            class="group font-afacad font-medium flex items-center gap-[3px]"
          >
            X (formerly known as Twitter)
            <span class="inline-flex transition-transform duration-300 ease-out group-hover:-translate-y-[2px] group-hover:translate-x-[2px]">
              <icons-arrow-up />
            </span>
          </a>
          <a
            href="https://linkedin.com/in/chisom-chukwuemeka-eke/"
            target="_blank"
            class="group font-afacad font-medium flex items-center gap-[3px]"
          >
            LinkedIn
            <span class="inline-flex transition-transform duration-300 ease-out group-hover:-translate-y-[2px] group-hover:translate-x-[2px]">
              <icons-arrow-up />
            </span>
          </a>
        </div>
      </div>

      <p
        class="mt-[60px] max-md:mt-8 text-center font-mulish text-[#999999] text-[14px]/[20px] tracking-[0.02em] font-medium"
      >
        © 2026 Chisom Chukwuemeka-Eke. All rights reserved.
      </p>
    </div>
    <NuxtImg src="/hero.png" alt="" format="webp" loading="lazy" class="w-full h-[24px] max-md:h-[18px] object-cover" />
  </footer>
</template>
