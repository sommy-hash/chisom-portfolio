<script setup>
import { Motion } from "motion-v";

const containerRef = ref(null);

const images = [
  "/playground/invite.png",
  "/playground/triply.png",
  "/playground/car-booking.png",
  "/playground/nexo-home.png",
  "/playground/booking.png",
  "/playground/delivery.png",
  "/playground/lyst.png",
  "/playground/fuel.png",
  "/playground/car.png",
  "/playground/nexo-cards.png",
  "/playground/nexo-onboarding.png",
  "/playground/next-onboarding-light.png",
  "/playground/subscription.png",
  "/playground/wakajeje.png",
];
</script>

<template>
  <section>
    <div>
      <img src="/other-patterns.png" class="w-full" />
      <div class="container mx-auto pt-[124px] pb-30 max-md:pt-12 max-md:pb-16 max-md:px-4">
        <div class="flex items-center justify-between max-md:flex-col max-md:items-start max-md:gap-3">
          <h2
            class="text-[#2A2A2A] font-afacad text-[32px] max-md:text-[22px] font-semibold flex items-center gap-4"
          >
            <icons-star /> UI playground
          </h2>
          <nuxt-link
            to="/playground"
            class="font-afacad font-semibold text-[#999999] text-2xl/none max-md:text-base/none flex items-center gap-3"
          >
            View more <icons-arrow-up />
          </nuxt-link>
        </div>

        <div class="bg-[#FAFAFA] rounded-[20px] py-8 mt-10">
          <div ref="containerRef" class="overflow-hidden px-8 max-md:px-4">
            <Motion
              drag="x"
              :drag-constraints="containerRef"
              :drag-transition="{ bounceStiffness: 300, bounceDamping: 30 }"
              class="flex gap-6 cursor-grab active:cursor-grabbing w-max"
            >
              <div
                v-for="img in images"
                :key="img"
                class="flex-none w-[370px] max-md:w-[260px] rounded-[20px] overflow-hidden select-none"
              >
                <img
                  :src="img"
                  class="w-full h-full object-cover pointer-events-none"
                  draggable="false"
                />
              </div>
            </Motion>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
