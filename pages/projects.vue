<script setup lang="ts">
definePageMeta({ layout: 'inner' })

useSeoMeta({
  title: 'Projects — Chisom Chukwuemeka-Eke',
  description: 'Completed product design work by Chisom Chukwuemeka-Eke — apps, websites, and digital products turned from ideas into real experiences.',
  ogTitle: 'Projects — Chisom Chukwuemeka-Eke',
  ogDescription: 'Completed product design work — apps, websites, and digital products turned from ideas into real experiences.',
  ogImage: 'https://chisomce.com/og/projects.jpg?v=2',
  ogImageWidth: 1200,
  ogImageHeight: 630,
  ogImageType: 'image/jpeg',
  ogUrl: 'https://chisomce.com/projects',
  ogType: 'website',
  twitterCard: 'summary_large_image',
  twitterTitle: 'Projects — Chisom Chukwuemeka-Eke',
  twitterDescription: 'Completed product design work — apps, websites, and digital products.',
  twitterImage: 'https://chisomce.com/og/projects.jpg?v=2',
})

useHead({
  link: [{ rel: 'canonical', href: 'https://chisomce.com/projects' }],
})

const { data: projects } = await useCachedAsyncData('all-projects', () => $fetch('/api/projects'))
</script>

<template>
  <div class="container mx-auto pt-[60px] max-md:pt-[40px] pb-[80px] max-md:pb-[64px]">
    <NuxtLink
      to="/"
      class="group font-mulish text-[#999999] text-[14px]/[20px] tracking-[0.02em] font-medium flex items-center gap-[8px] max-md:gap-[6px] mb-[26px] max-md:mb-[18px] transition-colors duration-200 hover:text-[#2A2A2A]"
    >
      <span class="inline-flex transition-transform duration-300 ease-out group-hover:-translate-x-[3px]">
        <icons-arrow-left />
      </span>
      Back to home
    </NuxtLink>

    <h1
      data-aos="fade-up"
      class="font-afacad font-medium text-[#2A2A2A] text-[32px]/[43px] max-md:text-[24px]/[32px] flex items-center gap-[8px]"
    >
      <icons-bag /> Completed Projects
    </h1>
    <p
      data-aos="fade-up"
      data-aos-delay="80"
      class="font-mulish text-[#999999] text-[15px]/[22px] max-md:text-[14px]/[20px] font-medium mt-[10px]"
    >
      A few projects I've helped turn from ideas into actual products. Some are
      live, some are evolving, and I'll keep updating this section as new work
      gets released.
    </p>

    <div
      class="grid grid-cols-2 gap-x-[32px] gap-y-[64px] mt-[32px] max-md:grid-cols-1 max-md:gap-y-[48px]"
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
