<script setup>
defineProps({
  image: String,
  name: String,
  tags: Array,
  description: String,
  href: String,
});
</script>

<template>
  <div>
    <div class="rounded-[20px] overflow-hidden bg-[#F5F5F5]">
      <img :src="image" :alt="name" class="w-full h-full object-cover" />
    </div>
    <div class="mt-10 max-md:mt-4 flex items-center justify-between">
      <h3 class="font-afacad font-bold text-[#2A2A2A] text-[32px]/none max-md:text-[20px]/none">
        {{ name }}
      </h3>
      <a
        :href="href"
        target="_blank"
        class="font-afacad font-semibold text-[#999999] text-2xl/none max-md:text-sm/none flex items-center gap-3"
      >
        View
        <icons-arrow-up />
      </a>
    </div>
    <div class="mt-4 flex items-center gap-2.5 flex-wrap">
      <span
        v-for="tag in tags"
        :key="tag"
        class="font-mulish text-[#2A2A2A] text-[20px]/none max-md:text-[12px]/none bg-[#F5F5F5] rounded-full px-6 py-4 max-md:px-3 max-md:py-2 font-semibold"
      >
        {{ tag }}
      </span>
    </div>
    <p class="mt-4 font-mulish text-[#999999] text-[26px]/[33px] max-md:text-[13px]/[20px] font-semibold">
      {{ description }}
    </p>
  </div>
</template>
