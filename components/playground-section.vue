<script setup lang="ts">
const { data: images } = await useCachedAsyncData('playground-preview', () => $fetch('/api/playground'))
</script>

<template>
  <section>
    <div>
      <NuxtImg src="/other-patterns.png" alt="" format="webp" loading="lazy" class="w-full" />
      <div class="container mx-auto pt-[124px] pb-30 max-md:pt-12 max-md:pb-16 max-md:px-4">
        <div
          data-aos="fade-up"
          class="flex items-center justify-between max-md:flex-col max-md:items-start max-md:gap-3"
        >
          <h2
            class="text-[#2A2A2A] font-afacad text-[32px] max-md:text-[22px] font-semibold flex items-center gap-4"
          >
            <icons-star /> UI playground
          </h2>
          <nuxt-link
            to="/playground"
            class="group font-afacad font-semibold text-[#999999] text-2xl/none max-md:text-base/none flex items-center gap-3 transition-colors duration-200 hover:text-[#2A2A2A]"
          >
            View more
            <span class="inline-flex transition-transform duration-300 ease-out group-hover:-translate-y-[2px] group-hover:translate-x-[2px]">
              <icons-arrow-up />
            </span>
          </nuxt-link>
        </div>

        <div data-aos="fade-up" data-aos-delay="120" class="bg-[#FAFAFA] rounded-[20px] py-8 mt-10">
          <div class="overflow-x-auto overflow-y-hidden px-8 max-md:px-4 playground-scroll">
            <div class="flex gap-6 w-max">
              <div
                v-for="img in images"
                :key="img.id"
                class="flex-none w-[370px] max-md:w-[260px] rounded-[20px] overflow-hidden select-none"
              >
                <img
                  :src="img.src"
                  :alt="img.label"
                  class="w-full h-full object-cover pointer-events-none"
                  draggable="false"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.playground-scroll {
  scrollbar-width: none;
  -ms-overflow-style: none;
}
.playground-scroll::-webkit-scrollbar {
  display: none;
}
</style>
