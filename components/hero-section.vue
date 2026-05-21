<script setup lang="ts">
const { data: hero } = await useCachedAsyncData("hero", () =>
  $fetch("/api/hero"),
);
</script>

<template>
  <div
    v-if="hero"
    class="container mx-auto pt-24 pb-50 max-md:pt-10 max-md:pb-16 max-md:px-4"
  >
    <div>
      <h1
        data-aos="fade-up"
        class="text-[#2A2A2A] text-[48px]/[64px] max-md:text-[28px]/[36px] font-bold font-afacad whitespace-pre-line"
      >
        {{ hero.headline }}
      </h1>
      <!-- eslint-disable-next-line vue/no-v-html -->
      <p
        data-aos="fade-up"
        data-aos-delay="120"
        class="mt-7 max-md:mt-4 text-[#999999] text-[26px]/[33px] max-md:text-[15px]/[22px] font-semibold font-mulish"
        v-html="hero.subheadline"
      />
    </div>
    <div
      data-aos="fade-up"
      data-aos-delay="220"
      class="font-mulish text-2xl/none max-md:text-base/none font-semibold mt-18 max-md:mt-8 flex items-center gap-4 max-md:flex-col max-md:items-stretch"
    >
      <a
        :href="hero.ctaLink"
        class="group gradient-border rounded-[100px] p-[2px] transition-transform duration-200 ease-out hover:-translate-y-[2px] active:translate-y-0 active:scale-[0.98]"
      >
        <div
          class="rounded-[100px] text-white bg-[#0A0A0A] px-8 py-6 max-md:px-6 max-md:py-4 shadow-[inset_6px_6px_12px_0px_rgba(255,255,255,0.25)] flex items-center justify-center gap-4"
        >
          {{ hero.ctaLabel }}
          <span
            class="inline-flex transition-transform duration-300 ease-out group-hover:rotate-[10deg]"
          >
            <icons-phone />
          </span>
        </div>
      </a>
      <a
        :href="`mailto:${hero.email}`"
        class="p-[2px] bg-[#F5F5F5] rounded-full text-[#2A2A2A] transition-transform duration-200 ease-out hover:-translate-y-[2px] active:translate-y-0 active:scale-[0.98]"
      >
        <div
          class="rounded-[100px] bg-[#F5F5F5] px-8 py-6 max-md:px-6 max-md:py-4 flex items-center justify-center gap-4"
        >
          {{ hero.emailLabel }}
        </div>
      </a>
    </div>
  </div>
</template>

<style lang="css" scoped>
.gradient-border {
  background: linear-gradient(96.56deg, #2a2a2a 0%, #212121 100%);
}
</style>
