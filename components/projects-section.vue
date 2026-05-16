<script setup lang="ts">
const activeTab = ref('All')

const { data: allProjects } = await useCachedAsyncData('featured-projects', () =>
  $fetch('/api/projects', { query: { featured: 'true' } })
)

const filtered = computed(() => {
  const projects = allProjects.value ?? []
  if (activeTab.value === 'All') return projects
  if (activeTab.value === 'Apps') return projects.filter((p) => p.categories.includes('apps'))
  if (activeTab.value === 'Websites') return projects.filter((p) => p.categories.includes('websites'))
  return projects
})
</script>

<template>
  <div>
    <NuxtImg src="/other-patterns.png" alt="" format="webp" loading="lazy" class="w-full" />
    <div class="container mx-auto pt-[124px] pb-30 max-md:pt-12 max-md:pb-16 max-md:px-4">
      <div
        data-aos="fade-up"
        class="flex items-center justify-between max-md:flex-col max-md:items-start max-md:gap-4"
      >
        <h2
          class="text-[#2A2A2A] font-afacad text-[32px] max-md:text-[22px] font-semibold flex items-center gap-4"
        >
          <icons-bag /> Completed Projects
        </h2>
        <project-tabs v-model="activeTab" />
      </div>
      <div
        class="grid grid-cols-2 gap-x-20 gap-y-30 mt-12 max-md:grid-cols-1 max-md:gap-y-12 max-md:mt-8"
      >
        <project-card
          v-for="(project, i) in filtered"
          :key="project.id"
          :image="project.image"
          :name="project.name"
          :tags="project.tags"
          :description="project.description"
          :href="project.href"
          data-aos="fade-up"
          :data-aos-delay="i * 90"
        />
      </div>
      <div data-aos="fade-up" class="flex justify-center mt-24 max-md:mt-12">
        <NuxtLink
          to="/projects"
          class="group p-[2px] bg-[#F5F5F5] rounded-full text-[#2A2A2A] text-2xl/[30px] max-md:text-base/none font-mulish font-bold transition-transform duration-200 ease-out hover:-translate-y-[2px] active:translate-y-0 active:scale-[0.98]"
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
