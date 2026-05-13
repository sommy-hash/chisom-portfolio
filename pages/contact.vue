<script setup>
import IconsSms from "~/components/icons/sms.vue";
import IconsLinkedin from "~/components/icons/linkedin.vue";
import IconsX from "~/components/icons/x.vue";
import IconsBehance from "~/components/icons/behance.vue";
import IconsDocument from "~/components/icons/document.vue";
import IconsArrowUp from "~/components/icons/arrow-up.vue";
import { markRaw } from "vue";

const contacts = [
  {
    icon: markRaw(IconsSms),
    label: "Email",
    value: "sommyeke@gmail.com",
    href: "mailto:sommyeke@gmail.com",
    external: false,
    download: false,
  },
  {
    icon: markRaw(IconsLinkedin),
    label: "LinkedIn",
    value: "linkedin.com/in/chisom-chukwuemeka-eke/",
    href: "https://linkedin.com/in/chisom-chukwuemeka-eke/",
    external: true,
    download: false,
  },
  {
    icon: markRaw(IconsX),
    label: "Twitter/X",
    value: "@_nanasommy_",
    href: "https://x.com/_nanasommy_",
    external: true,
    download: false,
  },
  {
    icon: markRaw(IconsBehance),
    label: "Behance",
    value: "behance.net/chisomeke",
    href: "https://behance.net/chisomeke",
    external: true,
    download: false,
  },
  {
    icon: markRaw(IconsDocument),
    label: "Resume",
    value: "Download PDF",
    href: "/resume.pdf",
    external: false,
    download: true,
  },
];
</script>

<template>
  <div class="container mx-auto max-md:px-4">
    <div class="pt-40 pb-50 max-md:pt-10 max-md:pb-16">
      <h1 class="font-afacad text-[#2A2A2A] text-[48px]/[56px] max-md:text-[28px]/[36px] font-bold">
        Still Here?<br />
        We should probably talk.
      </h1>
      <p
        class="mt-6 font-mulish text-[#999999] text-[20px]/[30px] max-md:text-[14px]/[22px] font-semibold max-w-[1260px]"
      >
        I'm open to freelance, contract, and full-time opportunities. Whether
        you're <b class="text-[#2A2A2A]">building</b> from scratch or
        <b class="text-[#2A2A2A]">refining</b> an existing product, I'd
        <b class="text-[#2A2A2A]">love</b> to hear about it!
      </p>
    </div>

    <div class="mt-24 max-md:mt-8">
      <h2
        class="font-afacad font-semibold text-[#2A2A2A] text-[32px]/none max-md:text-[20px]/none mb-16 max-md:mb-8"
      >
        Best Ways To Reach Me
      </h2>

      <div class="max-w-[912px] mx-auto space-y-2">
        <div v-for="item in contacts" :key="item.label" class="pt-8 max-md:pt-5">
          <div class="flex items-center gap-4 mb-4">
            <component :is="item.icon" />
            <span class="font-afacad font-bold text-[#2A2A2A] text-[32px]/none max-md:text-[20px]/none">
              {{ item.label }}
            </span>
          </div>
          <div class="flex items-center gap-4">
            <a
              :href="item.href"
              :target="item.external ? '_blank' : undefined"
              :download="item.download ? '' : undefined"
              class="font-mulish text-[#999999] text-[26px]/[33px] max-md:text-[14px]/[20px] font-semibold hover:text-[#2A2A2A] transition-colors break-all"
            >
              {{ item.value }}
            </a>
            <icons-download v-if="item.download" />
            <icons-arrow-up v-else class="text-[#999999] flex-none" />
          </div>
          <dashed-divider class="mt-8 max-md:mt-5" />
        </div>
      </div>
    </div>
  </div>
</template>
