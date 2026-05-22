<script setup>
const tabs = ['All', 'Apps', 'Websites']
const active = defineModel({ default: 'All' })
</script>

<template>
  <ul class="flex items-center gap-[20px] max-md:gap-[14px] font-medium text-[16px]/[22px] max-md:text-[14px]/[20px] tracking-[0.02em] font-afacad text-[#999999]">
    <li v-for="tab in tabs" :key="tab" class="relative pb-[10px] cursor-pointer" @click="active = tab">
      <span :class="active === tab ? 'text-[#2A2A2A]' : 'text-[#999999]'">
        {{ tab }}
      </span>
      <span
        v-if="active === tab"
        class="absolute bottom-[2px] left-1/2 -translate-x-1/2 w-[18px] h-[3px] bg-[#2A2A2A] rounded-full"
      />
    </li>
  </ul>
</template>
