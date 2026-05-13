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
        <button
          class="md:hidden flex items-center justify-center p-2"
          @click="isMenuOpen = !isMenuOpen"
        >
          <UIcon
            :name="isMenuOpen ? 'i-lucide-x' : 'i-lucide-menu'"
            class="size-6 text-[#2A2A2A]"
          />
        </button>
      </header>
      <nav v-if="isMenuOpen" class="md:hidden mt-4 pb-4 border-t border-[#F0F0F0] pt-4">
        <ul class="flex flex-col gap-6 font-semibold text-[20px]/[28px] font-afacad">
          <li
            v-for="link in links"
            :key="link.to"
            @click="isMenuOpen = false"
          >
            <NuxtLink
              :to="link.to"
              :class="isActive(link.to) ? 'text-[#2A2A2A]' : 'text-[#999999]'"
            >
              {{ link.label }}
            </NuxtLink>
          </li>
        </ul>
      </nav>
    </div>
  </section>
</template>
