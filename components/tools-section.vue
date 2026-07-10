<script setup lang="ts">
// Hardcoded for now — ask to make it admin-editable later if needed.
// `logo` = monochrome mark shown small on a light tile.
// `app`  = full-colour app icon that fills the tile.
const tools = [
  { name: 'Figma', logo: '/tools/figma.svg' },
  { name: 'FigJam', logo: '/tools/figma.svg' },
  { name: 'Framer', logo: '/tools/framer.svg' },
  { name: 'Canva', logo: '/tools/canva.svg' },
  { name: 'Jitter', app: '/tools/jitter.png' },
  { name: 'Claude', logo: '/tools/claude.svg' },
  { name: 'ChatGPT', logo: '/tools/chatgpt.svg' },
  { name: 'v0', logo: '/tools/v0.svg' },
  { name: 'Lovable', app: '/tools/lovable.jpeg' },
  { name: 'Higgsfield', app: '/tools/higgsfield.jpeg' },
]
</script>

<template>
  <section>
    <NuxtImg
      src="/other-patterns.png"
      alt=""
      format="webp"
      loading="lazy"
      class="w-full h-[24px] max-md:h-[18px] object-cover"
    />
    <div class="container mx-auto pt-[60px] pb-[80px] max-md:pt-[40px] max-md:pb-[64px]">
      <h2
        data-aos="fade-up"
        class="text-[#2A2A2A] font-afacad text-[22px]/[28px] max-md:text-[18px]/[24px] font-medium flex items-center gap-[8px]"
      >
        <icons-toolbox /> Tools I work with
      </h2>
      <p
        data-aos="fade-up"
        data-aos-delay="80"
        class="font-mulish text-[#999999] text-[15px]/[22px] max-md:text-[14px]/[20px] font-medium mt-[10px]"
      >
        The design and AI tools I reach for to take products from first sketch to shipped.
      </p>

      <div
        class="grid grid-cols-5 max-md:grid-cols-3 gap-x-[16px] gap-y-[28px] mt-[36px] max-md:mt-[28px]"
      >
        <div
          v-for="(tool, i) in tools"
          :key="tool.name"
          data-aos="fade-up"
          :data-aos-delay="i * 70"
          class="group flex flex-col items-center text-center"
        >
          <div
            class="w-[64px] h-[64px] max-md:w-[56px] max-md:h-[56px] rounded-[16px] overflow-hidden bg-[#F5F5F5] flex items-center justify-center transition-transform duration-300 ease-out group-hover:-translate-y-[3px]"
          >
            <img
              v-if="tool.app"
              :src="tool.app"
              :alt="`${tool.name} logo`"
              class="w-full h-full object-cover"
              draggable="false"
            />
            <img
              v-else
              :src="tool.logo"
              :alt="`${tool.name} logo`"
              class="w-[30px] h-[30px] max-md:w-[26px] max-md:h-[26px]"
              draggable="false"
            />
          </div>
          <p
            class="font-mulish font-medium text-[#2A2A2A] text-[13px]/[18px] max-md:text-[12px]/[16px] mt-[10px]"
          >
            {{ tool.name }}
          </p>
        </div>
      </div>
    </div>
  </section>
</template>
