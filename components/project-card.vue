<script setup>
const props = defineProps({
  image: String,
  name: String,
  tags: Array,
  description: String,
  href: String,
});

// Internal case-study routes (e.g. /case-study/rambini) open in-app via
// <NuxtLink>; external links keep opening in a new tab.
const isInternal = computed(() => !!props.href && props.href.startsWith('/'));
</script>

<template>
  <div class="group">
    <NuxtLink
      v-if="isInternal"
      :to="href"
      class="block rounded-[10px] overflow-hidden bg-[#F5F5F5]"
    >
      <img
        :src="image"
        :alt="name"
        class="w-full h-full object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
      />
    </NuxtLink>
    <a
      v-else
      :href="href"
      target="_blank"
      class="block rounded-[10px] overflow-hidden bg-[#F5F5F5]"
    >
      <img
        :src="image"
        :alt="name"
        class="w-full h-full object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
      />
    </a>
    <div class="mt-[18px] max-md:mt-[12px] flex items-center justify-between">
      <h3
        class="font-afacad font-medium text-[#2A2A2A] text-[20px]/[26px] max-md:text-[18px]/[24px]"
      >
        {{ name }}
      </h3>
      <NuxtLink
        v-if="isInternal"
        :to="href"
        class="font-afacad font-medium text-[#999999] text-[16px]/[22px] max-md:text-[14px]/[20px] tracking-[0.02em] flex items-center gap-[3px] transition-colors duration-200 hover:text-[#2A2A2A]"
      >
        View case study
        <span
          class="inline-flex transition-transform duration-300 ease-out group-hover:-translate-y-[2px] group-hover:translate-x-[2px]"
        >
          <icons-arrow-up />
        </span>
      </NuxtLink>
      <a
        v-else
        :href="href"
        target="_blank"
        class="font-afacad font-medium text-[#999999] text-[16px]/[22px] max-md:text-[14px]/[20px] tracking-[0.02em] flex items-center gap-[3px] transition-colors duration-200 hover:text-[#2A2A2A]"
      >
        View
        <span
          class="inline-flex transition-transform duration-300 ease-out group-hover:-translate-y-[2px] group-hover:translate-x-[2px]"
        >
          <icons-arrow-up />
        </span>
      </a>
    </div>
    <div class="mt-[10px] flex items-center gap-[6px] flex-wrap">
      <span
        v-for="tag in tags"
        :key="tag"
        class="font-mulish text-[#2A2A2A] text-[12px]/[18px] tracking-[0.02em] bg-[#F5F5F5] rounded-full px-[8px] py-[3px] font-medium"
      >
        {{ tag }}
      </span>
    </div>
    <p
      class="mt-[10px] font-mulish text-[#999999] text-[15px]/[22px] max-md:text-[14px]/[20px] font-medium"
    >
      {{ description }}
    </p>
  </div>
</template>
