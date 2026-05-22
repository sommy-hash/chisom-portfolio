<script setup>
const route = useRoute();
const router = useRouter();

// Two pieces of state so the overlay can animate OUT before unmounting.
const isMounted = ref(false);
const isOpen = ref(false);

const overlayRef = ref(null);
const burgerRef = ref(null);
const closeRef = ref(null);

const { data: hero } = await useCachedAsyncData('hero', () => $fetch('/api/hero'));

const links = [
  { label: "Home", to: "/" },
  { label: "About me", to: "/about" },
  { label: "Contact", to: "/contact" },
];

const isActive = (to) =>
  to === "/" ? route.path === "/" : route.path.startsWith(to);

const setBodyLock = (lock) => {
  if (typeof document === 'undefined') return;
  document.documentElement.classList.toggle('nav-open', lock);
};

const openMenu = async () => {
  isMounted.value = true;
  setBodyLock(true);
  // Wait for mount, then trigger the transition on the next frame so the
  // browser actually paints the starting state (translateY(-100%)) first.
  await nextTick();
  requestAnimationFrame(() => {
    isOpen.value = true;
  });
  await nextTick();
  closeRef.value?.focus();
};

const closeMenu = () => {
  if (!isMounted.value) return;
  isOpen.value = false;
  // transitionend handler unmounts and restores focus
};

const onTransitionEnd = (e) => {
  if (e.target !== overlayRef.value) return;
  if (e.propertyName !== 'transform') return;
  if (isOpen.value) return;
  isMounted.value = false;
  setBodyLock(false);
  burgerRef.value?.focus();
};

const handleMobileNavClick = (to) => {
  // Drop the blur + scroll-lock immediately so the new page isn't
  // visible through them while the overlay still slides up.
  setBodyLock(false);
  closeMenu();
  router.push(to);
};

const onKeydown = (e) => {
  if (e.key === 'Escape' && isMounted.value) closeMenu();
};

onMounted(() => {
  window.addEventListener('keydown', onKeydown);
});

onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKeydown);
  setBodyLock(false);
});
</script>

<template>
  <section>
    <NuxtImg src="/hero.png" alt="" format="webp" class="w-full h-[24px] max-md:h-[18px] object-cover" />
    <div class="container mx-auto mt-[60px] max-md:mt-6">
      <header class="flex justify-between items-center">

        <div class="flex gap-[12px] max-md:gap-[10px] items-center">
          <div class="size-[48px] max-md:size-[40px] rounded-[10px] overflow-hidden">
            <img src="/chisom.jpg" alt="Chisom Chukwuemeka-Eke" class="w-full h-full object-cover" />
          </div>
          <div class="space-y-[2px] font-mulish">
            <p class="text-[#2A2A2A] text-[20px]/[26px] max-md:text-[16px]/[22px] font-medium">
              Chisom Chukwuemeka-Eke
            </p>
            <p class="text-[#999999] text-[15px]/[20px] max-md:text-[13px]/[18px] tracking-[0.02em] font-medium">
              Product Designer
            </p>
          </div>
        </div>

        <!-- Desktop nav -->
        <nav class="max-md:hidden">
          <ul class="flex items-center gap-[28px] font-medium text-[18px]/[24px] tracking-[0.02em] font-afacad text-[#999999]">
            <li v-for="link in links" :key="link.to" class="relative pb-[10px]">
              <NuxtLink
                :to="link.to"
                :class="isActive(link.to) ? 'text-[#2A2A2A]' : 'text-[#999999]'"
                class="transition-colors duration-200 hover:text-[#2A2A2A]"
              >
                {{ link.label }}
              </NuxtLink>
              <span
                v-if="isActive(link.to)"
                class="absolute bottom-[2px] left-1/2 -translate-x-1/2 w-[20px] h-[3px] bg-[#2A2A2A] rounded-full"
              />
            </li>
          </ul>
        </nav>

        <!-- Mobile burger -->
        <button
          ref="burgerRef"
          type="button"
          class="md:hidden p-1"
          :aria-expanded="isOpen"
          aria-controls="mobile-nav"
          aria-label="Open menu"
          @click="openMenu"
        >
          <UIcon name="i-lucide-menu" class="size-6 text-[#2A2A2A]" />
        </button>

      </header>
    </div>

    <!-- Mobile menu -->
    <Teleport to="body">
      <div
        v-if="isMounted"
        id="mobile-nav"
        ref="overlayRef"
        role="dialog"
        aria-modal="true"
        aria-label="Site navigation"
        class="mobile-nav fixed inset-0 z-[9000] bg-white flex flex-col px-6 pt-6 pb-10"
        :class="{ 'is-open': isOpen }"
        @transitionend="onTransitionEnd"
      >
        <!-- Header row -->
        <div class="flex items-center justify-between">
          <div class="flex items-center gap-[12px]">
            <div class="size-9 rounded-[10px] overflow-hidden flex-none">
              <img src="/chisom.jpg" alt="Chisom Chukwuemeka-Eke" class="w-full h-full object-cover" />
            </div>
            <span class="font-mulish font-medium text-[14px]/[20px] tracking-[0.02em] text-[#2A2A2A]">
              Chisom Chukwuemeka-Eke
            </span>
          </div>
          <button
            ref="closeRef"
            type="button"
            class="p-1"
            aria-label="Close menu"
            @click="closeMenu"
          >
            <UIcon name="i-lucide-x" class="size-5 text-[#2A2A2A]" />
          </button>
        </div>

        <!-- Links -->
        <nav class="flex-1 flex flex-col justify-center">
          <button
            v-for="(link, i) in links"
            :key="link.to"
            class="menu-link font-afacad font-medium text-[32px]/[43px] text-left"
            :class="isActive(link.to) ? 'text-[#2A2A2A]' : 'text-[#CCCCCC]'"
            :style="{ '--i': i }"
            @click="handleMobileNavClick(link.to)"
          >
            {{ link.label }}
          </button>
        </nav>

        <!-- Footer -->
        <div class="menu-footer">
          <dashed-divider class="mb-5" />
          <a
            :href="`mailto:${hero?.email}`"
            class="font-mulish font-medium text-[12px]/[140%] tracking-[0.02em] text-[#999999]"
          >
            {{ hero?.email }}
          </a>
        </div>
      </div>
    </Teleport>
  </section>
</template>

<style scoped>
/* Slide-down panel — CSS transition so close animates back out */
.mobile-nav {
  transform: translateY(-100%);
  transition: transform 0.44s cubic-bezier(0.87, 0, 0.13, 1);
  will-change: transform;
}
.mobile-nav.is-open {
  transform: translateY(0);
}

/* Links stagger up, footer fades — only run forward when the panel is open */
.menu-link {
  opacity: 0;
  transform: translateY(12px);
  transition: opacity 0.32s ease, transform 0.32s ease;
  transition-delay: calc(0.08s + var(--i) * 0.06s);
}
.mobile-nav.is-open .menu-link {
  opacity: 1;
  transform: translateY(0);
}

.menu-footer {
  opacity: 0;
  transition: opacity 0.3s ease 0.26s;
}
.mobile-nav.is-open .menu-footer {
  opacity: 1;
}

@media (prefers-reduced-motion: reduce) {
  .mobile-nav,
  .menu-link,
  .menu-footer {
    transition: none;
  }
}
</style>
