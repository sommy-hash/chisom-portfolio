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
          <div class="space-y-2 max-md:space-y-0.5 font-mulish">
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

        <!-- Mobile burger -->
        <button class="md:hidden p-1" @click="isMenuOpen = true">
          <UIcon name="i-lucide-menu" class="size-6 text-[#2A2A2A]" />
        </button>

      </header>
    </div>

    <!-- Mobile menu -->
    <Teleport to="body">
        <div
          v-if="isMenuOpen"
          class="mobile-nav fixed inset-0 z-[9000] bg-white flex flex-col px-6 pt-6 pb-10"
        >
          <!-- Header row -->
          <div class="flex items-center justify-between">
            <div class="flex items-center gap-3">
              <div class="size-9 rounded-[6px] overflow-hidden flex-none">
                <img src="/chisom.jpg" class="w-full h-full object-cover" />
              </div>
              <span class="font-mulish font-bold text-[13px]/none text-[#2A2A2A]">
                Chisom Chukwuemeka-Eke
              </span>
            </div>
            <button class="p-1" @click="isMenuOpen = false">
              <UIcon name="i-lucide-x" class="size-5 text-[#2A2A2A]" />
            </button>
          </div>

          <!-- Links -->
          <nav class="flex-1 flex flex-col justify-center">
            <NuxtLink
              v-for="(link, i) in links"
              :key="link.to"
              :to="link.to"
              class="menu-link font-afacad font-bold text-[52px]/[64px] block"
              :class="isActive(link.to) ? 'text-[#2A2A2A]' : 'text-[#CCCCCC]'"
              :style="{ '--i': i }"
              @click="isMenuOpen = false"
            >
              {{ link.label }}
            </NuxtLink>
          </nav>

          <!-- Footer -->
          <div class="menu-footer">
            <dashed-divider class="mb-5" />
            <a
              href="mailto:sommyeke@gmail.com"
              class="font-mulish font-semibold text-[13px]/none text-[#999999]"
            >
              sommyeke@gmail.com
            </a>
          </div>
        </div>
    </Teleport>
  </section>
</template>

<style scoped>
/* Overlay slides in from top on mount — v-if removes it instantly on close */
.mobile-nav {
  animation: nav-in 0.44s cubic-bezier(0.87, 0, 0.13, 1) both;
}

@keyframes nav-in {
  from { transform: translateY(-100%); }
  to   { transform: translateY(0); }
}

/* Links stagger up */
.menu-link {
  opacity: 0;
  transform: translateY(12px);
  animation: link-in 0.32s ease forwards calc(0.08s + var(--i) * 0.06s);
}

/* Footer fade */
.menu-footer {
  opacity: 0;
  animation: fade-in 0.3s ease forwards 0.26s;
}

@keyframes link-in {
  to { opacity: 1; transform: translateY(0); }
}

@keyframes fade-in {
  to { opacity: 1; }
}
</style>
