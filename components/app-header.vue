<script setup>
import { Motion } from "motion-v";

const route = useRoute();
const isMenuOpen = ref(false);

const links = [
  { label: "Home", to: "/" },
  { label: "About me", to: "/about" },
  { label: "Contact", to: "/contact" },
];

const isActive = (to) =>
  to === "/" ? route.path === "/" : route.path.startsWith(to);

watch(() => route.path, () => { isMenuOpen.value = false; });
</script>

<template>
  <section>
    <img src="/hero.png" class="w-full" />
    <div class="container mx-auto mt-[140px] max-md:mt-6 max-md:px-4">
      <header class="flex justify-between items-center">
        <div class="flex gap-6 items-center">
          <div class="size-[100px] max-md:size-[56px] rounded-[8px] overflow-hidden">
            <img src="/chisom.jpg" class="w-full h-full object-cover" />
          </div>
          <div class="space-y-2 text-mulish">
            <h1 class="text-[#2A2A2A] text-[28px]/[35px] max-md:text-[16px]/[22px] font-bold">
              Chisom Chukwuemeka-Eke
            </h1>
            <p class="text-[#999999] text-2xl/[30px] max-md:text-sm/[18px] font-bold">
              Product Designer
            </p>
          </div>
        </div>

        <!-- Desktop nav -->
        <nav class="h-[51px] max-md:hidden">
          <ul class="flex items-center gap-10 font-semibold text-[28px]/[37px] font-afacad text-[#999999]">
            <li v-for="link in links" :key="link.to" class="relative pb-[10px] h-[51px]">
              <NuxtLink :to="link.to" :class="isActive(link.to) ? 'text-[#2A2A2A]' : 'text-[#999999]'">
                {{ link.label }}
              </NuxtLink>
              <Motion
                v-if="isActive(link.to)"
                layout-id="nav-indicator"
                :initial="false"
                class="absolute bottom-0 left-1/2 -translate-x-1/2 w-7 h-[6px] bg-[#2A2A2A] rounded-full"
              />
            </li>
          </ul>
        </nav>

        <!-- Mobile hamburger -->
        <button class="md:hidden p-1" @click="isMenuOpen = true">
          <UIcon name="i-lucide-menu" class="size-6 text-[#2A2A2A]" />
        </button>
      </header>
    </div>

    <!-- Mobile overlay — teleported to body to avoid stacking context issues -->
    <Teleport to="body">
      <div
        v-if="isMenuOpen"
        class="fixed inset-0 z-[9000] bg-white flex flex-col px-6 pt-6 pb-10"
      >
        <!-- Top row -->
        <div class="flex items-center justify-between">
          <div class="flex gap-3 items-center">
            <div class="size-9 rounded-[6px] overflow-hidden flex-none">
              <img src="/chisom.jpg" class="w-full h-full object-cover" />
            </div>
            <span class="font-mulish font-bold text-[#2A2A2A] text-[13px]/none">
              Chisom Chukwuemeka-Eke
            </span>
          </div>
          <button class="p-1" @click="isMenuOpen = false">
            <UIcon name="i-lucide-x" class="size-5 text-[#2A2A2A]" />
          </button>
        </div>

        <!-- Nav links -->
        <nav class="flex-1 flex flex-col justify-center gap-1">
          <NuxtLink
            v-for="link in links"
            :key="link.to"
            :to="link.to"
            class="font-afacad font-bold text-[56px]/[64px] block"
            :class="isActive(link.to) ? 'text-[#2A2A2A]' : 'text-[#CCCCCC]'"
            @click="isMenuOpen = false"
          >
            {{ link.label }}
          </NuxtLink>
        </nav>

        <!-- Bottom -->
        <div>
          <dashed-divider class="mb-5" />
          <a
            href="mailto:sommyeke@gmail.com"
            class="font-mulish text-[#999999] text-[13px]/none font-semibold"
          >
            sommyeke@gmail.com
          </a>
        </div>
      </div>
    </Teleport>
  </section>
</template>
