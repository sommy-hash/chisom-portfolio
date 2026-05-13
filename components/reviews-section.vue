<script setup>
const reviews = [
  {
    text: `<b><span class="underline-dots">Chisom</span></b> is great to work with she's my go to designer, understands everything and knows exactly what I want. Very quick and fast as well. Lovely working with her. Easy, fast and uncomplicated ❤️`,
    name: "Artus G.",
    role: "Founder",
    company: "Lunar Agency",
    avatar: "/clients/artus.jpg",
    col: "left",
  },
  {
    text: `<b><span class="underline-dots">Chisom is more than a designer</span></b> - she's a strategic partner. She turns complex ideas into intuitive, high-quality designs while maintaining speed and attention to detail. Her work consistently delivers polished, scalable products that stand out. A truly valuable partner to any team!`,
    name: "Sylvester-Paul E.",
    role: "CTO",
    company: "GrayCrest Technologies Limited",
    avatar: "/clients/sylvester.jpg",
    col: "left",
  },
  {
    text: `I had the pleasure of working with <b>Chisom</b> on a food delivery app and a cake company website. She showed <b><span class="underline-dots">A Strong Understanding Of Product Vision And User Needs</span></b>, while remaining highly responsive and adaptable throughout. Her thoughtful, user-focused approach made the collaboration a great experience.`,
    name: "Abayomi A.",
    role: "Founder",
    company: "Larvabox",
    avatar: "/clients/abayomi.png",
    col: "right",
  },
];

const left = reviews.filter((r) => r.col === "left");
const right = reviews.filter((r) => r.col === "right");
</script>

<template>
  <section>
    <img src="/other-patterns.png" class="w-full" />
    <div class="container mx-auto pt-[124px] pb-38 max-md:pt-12 max-md:pb-16 max-md:px-4">
      <h2
        class="text-[#2A2A2A] font-afacad text-[32px] max-md:text-[22px] font-semibold flex items-center gap-4"
      >
        <icons-medal /> Client Reviews
      </h2>

      <div class="grid grid-cols-2 gap-x-18 mt-16 max-md:grid-cols-1 max-md:mt-8">
        <div>
          <div v-for="review in left" :key="review.name" class="pb-10 mb-10">
            <p
              class="font-mulish text-[#2A2A2A] text-[28px]/[38px] max-md:text-[15px]/[24px] font-semibold"
              v-html="review.text"
            />
            <div class="mt-8 flex items-center gap-5">
              <img
                :src="review.avatar"
                :alt="review.name"
                class="size-[70px] max-md:size-[48px] rounded-full object-cover"
              />
              <div>
                <p
                  class="font-mulish font-bold text-[#2A2A2A] text-[26px]/[33px] max-md:text-[14px]/[20px]"
                >
                  {{ review.name }}
                </p>
                <p class="font-mulish text-[#999999] text-[26px]/[33px] max-md:text-[13px]/[18px] mt-1">
                  {{ review.role }} at
                  <span class="text-[#2A2A2A]">{{ review.company }}</span>
                </p>
              </div>
            </div>
            <dashed-divider class="mt-14 max-md:mt-8" />
          </div>
        </div>

        <div>
          <div v-for="review in right" :key="review.name" class="pb-10 mb-10">
            <p
              class="font-mulish text-[#2A2A2A] text-[28px]/[38px] max-md:text-[15px]/[24px] font-semibold"
              v-html="review.text"
            />
            <div class="mt-8 flex items-center gap-4">
              <img
                :src="review.avatar"
                :alt="review.name"
                class="size-[70px] max-md:size-[48px] rounded-full object-cover"
              />
              <div>
                <p
                  class="font-mulish font-bold text-[#2A2A2A] text-[26px]/[33px] max-md:text-[14px]/[20px]"
                >
                  {{ review.name }}
                </p>
                <p class="font-mulish text-[#999999] text-[26px]/[33px] max-md:text-[13px]/[18px] mt-1">
                  {{ review.role }} at
                  <span class="text-[#2A2A2A]">{{ review.company }}</span>
                </p>
              </div>
            </div>
            <dashed-divider class="mt-14 max-md:mt-8" />
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
