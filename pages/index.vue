<script setup lang="ts">
useSeoMeta({
  title: 'Chisom Chukwuemeka-Eke — Product Designer',
  description: 'Product designer crafting thoughtful digital experiences for apps and web products. Available for freelance and contract work.',
  ogTitle: 'Chisom Chukwuemeka-Eke — Product Designer',
  ogDescription: 'Product designer crafting thoughtful digital experiences for apps and web products. Available for freelance and contract work.',
  ogImage: 'https://chisomce.com/og/home.jpg?v=2',
  ogImageWidth: 1200,
  ogImageHeight: 630,
  ogImageType: 'image/jpeg',
  ogUrl: 'https://chisomce.com',
  ogType: 'website',
  twitterCard: 'summary_large_image',
  twitterTitle: 'Chisom Chukwuemeka-Eke — Product Designer',
  twitterDescription: 'Product designer crafting thoughtful digital experiences for apps and web products.',
  twitterImage: 'https://chisomce.com/og/home.jpg?v=2',
})

useHead({
  link: [{ rel: 'canonical', href: 'https://chisomce.com' }],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Person',
        name: 'Chisom Chukwuemeka-Eke',
        jobTitle: 'Product Designer',
        url: 'https://chisomce.com',
        image: 'https://chisomce.com/chisom.jpg',
        sameAs: [
          'https://linkedin.com/in/chisom-chukwuemeka-eke/',
          'https://x.com/_nanasommy_',
        ],
      }),
    },
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: 'Chisom Chukwuemeka-Eke',
        url: 'https://chisomce.com',
      }),
    },
  ],
})
</script>

<template>
  <hero-section />
  <projects-section />
  <tools-section />
  <playground-section />
  <reviews-section />
  <services-section />
  <faq-section />
</template>
