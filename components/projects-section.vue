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
    <NuxtImg src="/other-patterns.png" alt="" format="webp" loading="lazy" class="w-full h-[24px] max-md:h-[18px] object-cover" />
    <div class="container mx-auto pt-[60px] pb-[80px] max-md:pt-[40px] max-md:pb-[64px]">
      <div
        data-aos="fade-up"
        class="flex items-center justify-between max-md:flex-col max-md:items-start max-md:gap-4"
      >
        <h2
          class="text-[#2A2A2A] font-afacad text-[22px]/[28px] max-md:text-[18px]/[24px] font-medium flex items-center gap-[8px]"
        >
          <icons-bag /> Completed Projects
        </h2>
        <project-tabs v-model="activeTab" />
      </div>
      <div
        class="grid grid-cols-2 gap-x-[32px] gap-y-[64px] mt-[32px] max-md:grid-cols-1 max-md:gap-y-[48px] max-md:mt-[24px]"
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
      <div data-aos="fade-up" class="flex justify-center mt-[60px] max-md:mt-[40px]">
        <NuxtLink
          to="/projects"
          class="group p-[2px] bg-[#F5F5F5] rounded-[28px] text-[#2A2A2A] text-[14px]/[20px] tracking-[0.02em] font-mulish font-medium transition-transform duration-200 ease-out hover:-translate-y-[2px] active:translate-y-0 active:scale-[0.98]"
        >
          <div
            class="rounded-[28px] bg-[#F5F5F5] px-[26px] py-[10px] flex items-center gap-[8px]"
          >
            View more
          </div>
        </NuxtLink>
      </div>
    </div>
  </div>
</template>
