<script setup>
const items = [
  "Products that feel intuitive from the first interaction",
  "The tiny details people don't consciously notice, but definitely feel",
  "Structure, spacing, and visual rhythm",
  "Why plantain tastes better when fried (Remains a mystery to me)",
];
</script>

<template>
  <div>
    <div class="container mx-auto pt-10 pb-30 max-md:pb-16 max-md:px-4">
      <p class="font-ibm-plex-mono text-[#999999] text-[16px]/none mb-24 max-md:mb-10 max-md:text-[12px]/none">
        [Status: Probably inside Figma right now.]
      </p>

      <h1 class="font-afacad text-[#2A2A2A] text-[48px]/[56px] max-md:text-[28px]/[36px] font-bold">
        Is This Mic On?<br />
        Alright, let's do this properly.
      </h1>

      <div
        class="mt-7 space-y-6 font-mulish text-[#999999] text-[26px]/[33px] max-md:text-[14px]/[22px] font-semibold"
      >
        <p>
          I studied Chemistry before finding my way into
          <b class="text-[#2A2A2A]">product design</b> — which explains why I
          naturally obsess over systems, structure, and how things work beneath
          the surface.
        </p>
        <p>
          What started as curiosity quickly turned into a full-blown rabbit
          hole.
        </p>
        <p>
          Now, I spend my days <b class="text-[#2A2A2A]">designing</b> digital
          products, <b class="text-[#2A2A2A]">refining</b> user flows,
          <b class="text-[#2A2A2A]">building</b> interfaces, and
          <b class="text-[#2A2A2A]">helping</b> teams turn complex ideas into
          experiences people can actually enjoy using.
        </p>
      </div>

      <div class="mt-30 max-md:mt-14">
        <h2 class="font-afacad font-bold text-[#2A2A2A] text-[24px]/none max-md:text-[18px]/none mb-16 max-md:mb-8">
          Things Permanently Taking Up Space In My Head...
        </h2>

        <div class="max-w-[1001px] mx-auto space-y-2">
          <div v-for="item in items" :key="item" class="">
            <div class="flex items-center gap-6 max-md:gap-3">
              <icons-arrow-right />
              <div
                class="font-mulish text-[#999999] text-2xl/none max-md:text-sm/none font-semibold py-8 max-md:py-4"
              >
                {{ item }}
              </div>
            </div>
            <dashed-divider />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
