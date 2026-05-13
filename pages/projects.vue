<script setup>
definePageMeta({ layout: "inner" });

const projects = [
  {
    image: "/projects/konectgate.png",
    name: "Konectgate",
    tags: ["Web App", "Website"],
    description:
      "As the founding designer at Konectgate, I led the design of the open banking ecosystem, across web apps, developer tools, and internal admin platforms.",
    href: "#",
  },
  {
    image: "/projects/resolve.png",
    name: "Revolve",
    tags: ["Website"],
    description:
      "I led the redesign of the cross-border payment platform to improve conversion and clearly communicate the product's value and business objectives.",
    href: "#",
  },
  {
    image: "/projects/rambini.png",
    name: "Rambini",
    tags: ["Mobile App"],
    description:
      "I designed Rambini, a Tinder-style food delivery app that allows users to discover meals through swipe-based interactions, making food selection more engaging.",
    href: "#",
  },
  {
    image: "/projects/dubby.png",
    name: "Dubby Educators",
    tags: ["Website"],
    description:
      "Designed the website for Dubby Educators, crafting a structured digital presence for an academy offering educational programs and learning opportunities.",
    href: "#",
  },
  {
    image: "/projects/graycrest.png",
    name: "Graycrest",
    tags: ["Website"],
    description:
      "The existing experience felt disconnected from the brand Graycrest had already become. This redesign focused on giving the company a sharper, more intentional online presence through cleaner structure and refined visuals.",
    href: "#",
  },
  {
    image: "/projects/hegal-cakes.png",
    name: "Hegal Cakes",
    tags: ["Website"],
    description:
      "I designed the digital experience for Hegal Cakes with a focus on strong product presentation, clear structure, and an inviting browsing experience that reflects the warmth of the brand.",
    href: "#",
  },
];
</script>

<template>
  <div class="container mx-auto pt-[147px] max-md:pt-[70px] pb-30 max-md:pb-16 max-md:px-4">
    <NuxtLink
      to="/"
      class="font-mulish text-[#999999] text-[24px]/none max-md:text-[14px]/none font-semibold flex items-center gap-4 max-md:gap-2 mb-15 max-md:mb-8"
    >
      <icons-arrow-left />
      Back to home
    </NuxtLink>

    <h1
      class="font-afacad font-bold text-[#2A2A2A] text-[32px]/none max-md:text-[22px]/none flex items-center gap-4"
    >
      <icons-bag /> Completed Projects
    </h1>
    <p
      class="font-mulish text-[#999999] text-[18px]/[28px] max-md:text-[13px]/[20px] font-semibold mt-4"
    >
      A few projects I've helped turn from ideas into actual products. Some are
      live, some are evolving, and I'll keep updating this section as new work
      gets released.
    </p>

    <div
      class="grid grid-cols-2 gap-x-20 gap-y-30 mt-12 max-md:grid-cols-1 max-md:gap-y-12"
    >
      <project-card
        v-for="project in projects"
        :key="project.name"
        :image="project.image"
        :name="project.name"
        :tags="project.tags"
        :description="project.description"
        :href="project.href"
      />
    </div>
  </div>
</template>
