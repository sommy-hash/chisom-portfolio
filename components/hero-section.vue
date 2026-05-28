<script setup lang="ts">
const { data: hero } = await useCachedAsyncData("hero", () =>
  $fetch("/api/hero"),
);

// CTA hover colours cycle one-per-hover, looping back to the first after the
// fifth. Purely a hover affordance — base button (#0A0A0A) and text are unchanged.
const ctaHoverColors = [
  "#4F46E5", // indigo
  "#059669", // emerald
  "#E11D48", // rose
  "#D97706", // amber
  "#7C3AED", // violet
];
const ctaHoverColor = ref(ctaHoverColors[0]);
let ctaHoverIndex = 0;

function cycleCtaHover() {
  ctaHoverColor.value = ctaHoverColors[ctaHoverIndex];
  ctaHoverIndex = (ctaHoverIndex + 1) % ctaHoverColors.length;
}
</script>

<template>
  <div
    v-if="hero"
    class="container mx-auto pt-[60px] pb-[100px] max-md:pt-[40px] max-md:pb-[64px]"
  >
    <div>
      <h1
        data-aos="fade-up"
        class="text-[#2A2A2A] text-[32px]/[43px] max-md:text-[24px]/[32px] font-medium font-afacad whitespace-pre-line"
      >
        {{ hero.headline }}
      </h1>
      <!-- eslint-disable-next-line vue/no-v-html -->
      <p
        data-aos="fade-up"
        data-aos-delay="120"
        class="mt-7 max-md:mt-4 text-[#999999] text-[16px]/[22px] max-md:text-[14px]/[20px] font-medium font-mulish"
        v-html="hero.subheadline"
      />
    </div>
    <div
      data-aos="fade-up"
      data-aos-delay="220"
      class="font-mulish text-[14px]/[20px] tracking-[0.02em] font-medium mt-[32px] max-md:mt-[20px] flex items-center gap-[10px] max-md:flex-col max-md:items-stretch"
    >
      <a
        :href="hero.ctaLink"
        :style="{ '--cta-hover': ctaHoverColor }"
        class="group gradient-border rounded-[28px] p-[2px] transition-transform duration-200 ease-out hover:-translate-y-[2px] active:translate-y-0 active:scale-[0.98]"
        @mouseenter="cycleCtaHover"
      >
        <div
          class="rounded-[28px] text-white bg-[#0A0A0A] pl-[26px] pr-[18px] py-[10px] shadow-[inset_6px_6px_12px_0px_rgba(255,255,255,0.25)] flex items-center justify-center gap-[8px] transition-colors duration-200 group-hover:bg-[var(--cta-hover)]"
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
        class="p-[2px] bg-[#F5F5F5] rounded-[28px] text-[#2A2A2A] transition-transform duration-200 ease-out hover:-translate-y-[2px] active:translate-y-0 active:scale-[0.98]"
      >
        <div
          class="rounded-[28px] bg-[#F5F5F5] px-[26px] py-[10px] flex items-center justify-center gap-[8px]"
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
  transition: background 200ms ease;
}
/* On hover the rim tracks the active hover colour, keeping the default's
   embossed look: a light tint of the same hue, slightly brighter at the
   top-left, matching the inner face's white inset highlight. */
.gradient-border:hover {
  background: linear-gradient(
    96.56deg,
    color-mix(in srgb, var(--cta-hover) 80%, #fff) 0%,
    color-mix(in srgb, var(--cta-hover) 92%, #fff) 100%
  );
}
</style>
