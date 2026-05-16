<script setup lang="ts">
definePageMeta({ layout: 'inner' })

useSeoMeta({
  title: 'Projects — Chisom Chukwuemeka-Eke',
  description: 'Completed product design work by Chisom Chukwuemeka-Eke — apps, websites, and digital products turned from ideas into real experiences.',
  ogTitle: 'Projects — Chisom Chukwuemeka-Eke',
  ogDescription: 'Completed product design work — apps, websites, and digital products turned from ideas into real experiences.',
  ogImage: 'https://chisomce.com/chisom.jpg',
  ogUrl: 'https://chisomce.com/projects',
  ogType: 'website',
  twitterCard: 'summary_large_image',
  twitterTitle: 'Projects — Chisom Chukwuemeka-Eke',
  twitterDescription: 'Completed product design work — apps, websites, and digital products.',
  twitterImage: 'https://chisomce.com/chisom.jpg',
})

useHead({
  link: [{ rel: 'canonical', href: 'https://chisomce.com/projects' }],
})

const { data: projects } = await useCachedAsyncData('all-projects', () => $fetch('/api/projects'))
</script>

<template>
  <div class="container mx-auto pt-[147px] max-md:pt-[70px] pb-30 max-md:pb-16 max-md:px-4">
    <NuxtLink
      to="/"
      class="group font-mulish text-[#999999] text-[24px]/none max-md:text-[14px]/none font-semibold flex items-center gap-4 max-md:gap-2 mb-15 max-md:mb-8 transition-colors duration-200 hover:text-[#2A2A2A]"
    >
      <span class="inline-flex transition-transform duration-300 ease-out group-hover:-translate-x-[3px]">
        <icons-arrow-left />
      </span>
      Back to home
    </NuxtLink>

    <h1
      data-aos="fade-up"
      class="font-afacad font-bold text-[#2A2A2A] text-[32px]/none max-md:text-[22px]/none flex items-center gap-4"
    >
      <icons-bag /> Completed Projects
    </h1>
    <p
      data-aos="fade-up"
      data-aos-delay="80"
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
        v-for="(project, i) in projects"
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
  </div>
</template>
