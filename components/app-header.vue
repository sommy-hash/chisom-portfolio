<script setup>
import { Motion, AnimatePresence } from "motion-v";

const route = useRoute();
const isMenuOpen = ref(false);

const links = [
  { label: "Home", to: "/" },
  { label: "About me", to: "/about" },
  { label: "Contact", to: "/contact" },
];

const isActive = (to) =>
  to === "/" ? route.path === "/" : route.path.startsWith(to);

const closeMenu = () => { isMenuOpen.value = false; };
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
          <ul
            class="flex items-center gap-10 font-semibold text-[28px]/[37px] font-afacad text-[#999999]"
          >
            <li
              v-for="link in links"
              :key="link.to"
              class="relative pb-[10px] h-[51px]"
            >
              <NuxtLink
                :to="link.to"
                :class="isActive(link.to) ? 'text-[#2A2A2A]' : 'text-[#999999]'"
              >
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
        <button
          class="md:hidden flex items-center justify-center"
          aria-label="Open menu"
          @click="isMenuOpen = true"
        >
          <UIcon name="i-lucide-menu" class="size-6 text-[#2A2A2A]" />
        </button>
      </header>
    </div>

    <!-- Mobile full-screen overlay -->
    <AnimatePresence>
      <Motion
        v-if="isMenuOpen"
        key="mobile-nav"
        :initial="{ y: '-100%' }"
        :animate="{ y: '0%' }"
        :exit="{ y: '-100%' }"
        :transition="{ duration: 0.48, ease: [0.87, 0, 0.13, 1] }"
        class="md:hidden fixed inset-0 z-[9000] bg-white flex flex-col px-6 pt-6 pb-10"
      >
        <!-- Top row -->
        <div class="flex items-center justify-between">
          <div class="flex gap-3 items-center">
            <div class="size-9 rounded-[6px] overflow-hidden">
              <img src="/chisom.jpg" class="w-full h-full object-cover" />
            </div>
            <span class="font-mulish font-bold text-[#2A2A2A] text-[13px]/none">
              Chisom Chukwuemeka-Eke
            </span>
          </div>
          <button
            class="flex items-center justify-center p-1"
            aria-label="Close menu"
            @click="closeMenu"
          >
            <UIcon name="i-lucide-x" class="size-5 text-[#2A2A2A]" />
          </button>
        </div>

        <!-- Nav links -->
        <nav class="flex-1 flex flex-col justify-center gap-1">
          <Motion
            v-for="(link, i) in links"
            :key="link.to"
            :initial="{ opacity: 0, y: 20 }"
            :animate="{ opacity: 1, y: 0 }"
            :transition="{ duration: 0.35, delay: 0.12 + i * 0.07, ease: 'easeOut' }"
          >
            <NuxtLink
              :to="link.to"
              class="font-afacad font-bold text-[56px]/[64px] block"
              :class="isActive(link.to) ? 'text-[#2A2A2A]' : 'text-[#CCCCCC]'"
              @click="closeMenu"
            >
              {{ link.label }}
            </NuxtLink>
          </Motion>
        </nav>

        <!-- Bottom -->
        <Motion
          :initial="{ opacity: 0 }"
          :animate="{ opacity: 1 }"
          :transition="{ duration: 0.3, delay: 0.38 }"
        >
          <dashed-divider class="mb-5" />
          <a
            href="mailto:sommyeke@gmail.com"
            class="font-mulish text-[#999999] text-[13px]/none font-semibold"
          >
            sommyeke@gmail.com
          </a>
        </Motion>
      </Motion>
    </AnimatePresence>
  </section>
</template>
