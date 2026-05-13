<script setup>
import { Motion } from 'motion-v'

const tabs = ['All', 'Apps', 'Websites']
const active = defineModel({ default: 'All' })
</script>

<template>
  <ul class="flex items-center gap-10 max-md:gap-5 font-semibold text-[28px]/[37px] max-md:text-[16px]/[24px] font-afacad text-[#999999]">
    <li v-for="tab in tabs" :key="tab" class="relative pb-[10px] h-[51px] max-md:h-8 max-md:pb-1 cursor-pointer" @click="active = tab">
      <span :class="active === tab ? 'text-[#2A2A2A]' : 'text-[#999999]'">
        {{ tab }}
      </span>
      <Motion
        v-if="active === tab"
        layout-id="projects-tab-indicator"
        :initial="false"
        class="absolute bottom-0 left-1/2 -translate-x-1/2 w-7 h-[6px] bg-[#2A2A2A] rounded-full"
      />
    </li>
  </ul>
</template>
