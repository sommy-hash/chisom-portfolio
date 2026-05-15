<script setup lang="ts">
const { data: hero } = await useAsyncData('hero', () => $fetch('/api/hero'))
</script>

<template>
  <footer>
    <div class="container mx-auto pt-24 pb-15 max-md:pt-12 max-md:pb-10 max-md:px-4">
      <div class="flex justify-center mb-15 max-md:mb-8">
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
        <h2 class="font-afacad font-bold text-[#2A2A2A] text-[36px]/[48px] max-md:text-[22px]/[30px]">
          Have A Product In Mind? Let's Make It Feel Effortless To Use.
        </h2>
        <NuxtLink
          to="/contact"
          class="inline-flex items-center gap-3 font-afacad font-semibold text-[#999999] text-[24px]/[30px] max-md:text-[15px]/[22px] mt-4"
        >
          Book a call <icons-arrow-up />
        </NuxtLink>
      </div>

      <dashed-divider class="mt-20 max-md:mt-10" />

      <div class="mt-10 flex items-center justify-between max-md:flex-col max-md:items-start max-md:gap-5">
        <a
          :href="`mailto:${hero?.email}`"
          class="font-mulish text-[#999999] text-2xl max-md:text-sm font-semibold flex items-center gap-3"
        >
          {{ hero?.email }}
          <icons-copy />
        </a>
        <div class="flex items-center gap-6 text-2xl max-md:text-sm text-[#2A2A2A] max-md:flex-col max-md:items-start max-md:gap-3">
          <a
            href="https://x.com/_nanasommy_"
            target="_blank"
            class="font-afacad font-semibold flex items-center gap-2"
          >
            X (formerly known as Twitter) <icons-arrow-up />
          </a>
          <a
            href="https://linkedin.com/in/chisom-chukwuemeka-eke/"
            target="_blank"
            class="font-afacad font-semibold flex items-center gap-2"
          >
            LinkedIn <icons-arrow-up />
          </a>
        </div>
      </div>

      <p
        class="mt-20 max-md:mt-8 text-center font-mulish text-[#999999] text-base/none max-md:text-[11px]/none font-semibold"
      >
        © 2026 Chisom Chukwuemeka-Eke. All rights reserved.
      </p>
    </div>
    <NuxtImg src="/hero.png" alt="" format="webp" loading="lazy" class="w-full" />
  </footer>
</template>
