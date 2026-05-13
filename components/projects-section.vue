<script setup>
const activeTab = ref("All");

const projects = [
  {
    image: "/projects/konectgate.png",
    name: "Konectgate",
    tags: ["Web App", "Website"],
    categories: ["apps", "websites"],
    description:
      "As the founding designer at Konectgate, I led the design of the open banking ecosystem, across web apps, developer tools, and internal admin platforms.",
    href: "#",
  },
  {
    image: "/projects/resolve.png",
    name: "Revolve",
    tags: ["Website"],
    categories: ["websites"],
    description:
      "I led the redesign of the cross-border payment platform to improve conversion and clearly communicate the product's value and business objectives.",
    href: "#",
  },
  {
    image: "/projects/dubby.png",
    name: "Dubby Educators",
    tags: ["Website"],
    categories: ["websites"],
    description:
      "Designed the website for Dubby Educators, crafting a structured digital presence for an academy offering educational programs and learning opportunities.",
    href: "#",
  },
  {
    image: "/projects/rambini.png",
    name: "Rambini",
    tags: ["Mobile App"],
    categories: ["apps"],
    description:
      "I designed Rambini, a Tinder-style food delivery app that allows users to discover meals through swipe-based interactions, making food selection more engaging.",
    href: "#",
  },
];

const filtered = computed(() => {
  if (activeTab.value === "All") return projects;
  if (activeTab.value === "Apps")
    return projects.filter((p) => p.categories.includes("apps"));
  if (activeTab.value === "Websites")
    return projects.filter((p) => p.categories.includes("websites"));
  return projects;
});
</script>

<template>
  <div>
    <img src="/other-patterns.png" class="w-full" />
    <div class="container mx-auto pt-[124px] pb-30 max-md:pt-12 max-md:pb-16 max-md:px-4">
      <div class="flex items-center justify-between max-md:flex-col max-md:items-start max-md:gap-4">
        <h2
          class="text-[#2A2A2A] font-afacad text-[32px] max-md:text-[22px] font-semibold flex items-center gap-4"
        >
          <icons-bag /> Completed Projects
        </h2>
        <project-tabs v-model="activeTab" />
      </div>
      <div class="grid grid-cols-2 gap-x-20 gap-y-30 mt-12 max-md:grid-cols-1 max-md:gap-y-12 max-md:mt-8">
        <project-card
          v-for="project in filtered"
          :key="project.name"
          :image="project.image"
          :name="project.name"
          :tags="project.tags"
          :description="project.description"
          :href="project.href"
        />
      </div>
      <div class="flex justify-center mt-24 max-md:mt-12">
        <NuxtLink
          to="/projects"
          class="p-[2px] bg-[#F5F5F5] rounded-full text-[#2A2A2A] text-2xl/[30px] max-md:text-base/none font-mulish font-bold"
        >
          <div
            class="rounded-[100px] bg-[#F5F5F5] px-8 py-6 max-md:px-6 max-md:py-4 flex items-center gap-4"
          >
            View more
          </div>
        </NuxtLink>
      </div>
    </div>
  </div>
</template>
