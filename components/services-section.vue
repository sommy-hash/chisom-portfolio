<script setup>
const services = [
  {
    title: "Mobile & Web Apps",
    description:
      "End-to-end product design covering user flows, information architecture, and high-fidelity interfaces with clarity, usability, and smooth development prioritized.",
  },
  {
    title: "Websites & Landing Pages",
    description:
      "Structured, conversion-focused designs with clear hierarchy and detailed prototypes that define how the final experience should look and perform.",
  },
];
</script>

<template>
  <section>
    <img src="/other-patterns.png" class="w-full" />
    <div class="container mx-auto pt-[124px] pb-30 max-md:pt-12 max-md:pb-16 max-md:px-4">
      <div class="flex items-center justify-between max-md:flex-col max-md:items-start max-md:gap-2">
        <h2
          class="text-[#2A2A2A] font-afacad text-[32px] max-md:text-[22px] font-semibold flex items-center gap-4"
        >
          <icons-pen /> Design Services
        </h2>
        <p class="font-afacad font-semibold text-[#00CF2D] text-[28px]/none max-md:text-[16px]/none">
          • Currently available to work!
        </p>
      </div>

      <div class="grid grid-cols-2 gap-x-20 mt-16 max-md:grid-cols-1 max-md:gap-y-12 max-md:mt-8">
        <div v-for="service in services" :key="service.title">
          <div class="h-[180px] rounded-[31px] overflow-hidden mb-[30px]">
            <img src="/design.png" class="w-full h-full object-cover" />
          </div>
          <h3 class="font-afacad font-bold text-[#2A2A2A] text-[36px]/none max-md:text-[24px]/none">
            {{ service.title }}
          </h3>
          <p
            class="font-mulish text-[#999999] text-[22px]/[28px] max-md:text-[14px]/[22px] font-semibold mt-4"
          >
            {{ service.description }}
          </p>
          <button
            class="mt-10 max-md:mt-6 font-mulish font-bold text-[#2A2A2A] text-[24px]/none max-md:text-[16px]/none bg-[#F5F5F5] rounded-full px-8 py-5 max-md:px-6 max-md:py-3"
          >
            Book a call
          </button>
        </div>
      </div>

      <p
        class="mt-20 max-md:mt-10 text-center font-mulish text-[#999999] text-[26px]/none max-md:text-[14px]/none font-semibold flex items-center justify-center gap-2 flex-wrap"
      >
        <icons-warning />
        Can't find what you're looking for?
        <span
          class="text-[#2A2A2A] font-mulish font-bold text-[26px]/none max-md:text-[14px]/none underline-dots"
        >
          Text me!
        </span>
      </p>
    </div>
  </section>
</template>
