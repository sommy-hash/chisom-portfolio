<script setup>
import { Motion, AnimatePresence } from "motion-v";

const open = ref(null);

const toggle = (i) => {
  open.value = open.value === i ? null : i;
};

const faqs = [
  {
    q: "What types of projects do you work on?",
    a: "I work on mobile apps, web apps, websites, and landing pages — primarily in fintech and digital platforms. I'm comfortable across the full product lifecycle, from early-stage concepts to polished, dev-ready designs.",
  },
  {
    q: "What's your typical process like?",
    a: "I start with understanding the problem — the users, the business goals, and the constraints. From there I move into wireframes, iterate quickly, and get to high-fidelity designs with detailed specs for handoff. I stay involved through development to make sure things land right.",
  },
  {
    q: "Do you work with developers?",
    a: "Yes, and I enjoy it. I design with implementation in mind — using components, clear specs, and organised Figma files. I'm comfortable hopping into a call to walk through designs and answer questions during build.",
  },
  {
    q: "How much do you charge?",
    a: "It depends on the scope, timeline, and type of engagement. I work on project-based and retainer arrangements. Reach out with some details and I'll get back to you with a number that makes sense.",
  },
];
</script>

<template>
  <section>
    <img src="/other-patterns.png" class="w-full" />
    <div class="container mx-auto pt-[124px] pb-30 max-md:pt-12 max-md:pb-16 max-md:px-4">
      <h2
        class="text-[#2A2A2A] font-afacad text-[32px] max-md:text-[22px] font-semibold flex items-center gap-4"
      >
        <icons-faq />
        FAQs
      </h2>

      <div class="mt-20 max-md:mt-10 max-w-[912px] mx-auto space-y-2">
        <div v-for="(faq, i) in faqs" :key="i">
          <button
            class="w-full flex items-center justify-between py-8 max-md:py-5 text-left px-4"
            @click="toggle(i)"
          >
            <span
              class="font-afacad font-semibold text-[#2A2A2A] text-[26px]/none max-md:text-[15px]/none"
            >
              {{ faq.q }}
            </span>
            <Motion
              :animate="{ rotate: open === i ? 180 : 0 }"
              :transition="{ duration: 0.2 }"
              class="flex-none"
            >
              <UIcon
                name="i-lucide-chevron-down"
                class="size-4 text-[#999999]"
              />
            </Motion>
          </button>

          <AnimatePresence>
            <Motion
              v-if="open === i"
              key="answer"
              :initial="{ height: 0, opacity: 0 }"
              :animate="{ height: 'auto', opacity: 1 }"
              :exit="{ height: 0, opacity: 0 }"
              :transition="{ duration: 0.25, ease: 'easeInOut' }"
              class="overflow-hidden"
            >
              <p
                class="font-mulish text-[#999999] text-[18px]/[28px] max-md:text-[13px]/[20px] font-semibold pb-8 max-md:pb-5"
              >
                {{ faq.a }}
              </p>
            </Motion>
          </AnimatePresence>

          <dashed-divider />
        </div>
      </div>
    </div>
  </section>
</template>
