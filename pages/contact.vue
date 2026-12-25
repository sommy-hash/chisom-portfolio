<script setup lang="ts">
definePageMeta({ layout: 'studio' })

useSeoMeta({
  title: 'Contact — Chisom Chukwuemeka-Eke',
  description: 'Get in touch with Chisom Chukwuemeka-Eke. Open to freelance, contract, and full-time product design opportunities.',
  ogTitle: 'Contact Chisom Chukwuemeka-Eke — Product Designer',
  ogDescription: 'Open to freelance, contract, and full-time product design opportunities. Reach out via email, LinkedIn, or book a call.',
  ogImage: 'https://chisomce.com/og/contact.jpg?v=2',
  ogImageWidth: 1200,
  ogImageHeight: 630,
  ogImageType: 'image/jpeg',
  ogUrl: 'https://chisomce.com/contact',
  ogType: 'website',
  twitterCard: 'summary_large_image',
  twitterTitle: 'Contact Chisom Chukwuemeka-Eke — Product Designer',
  twitterDescription: 'Open to freelance, contract, and full-time product design opportunities.',
  twitterImage: 'https://chisomce.com/og/contact.jpg?v=2',
})

useHead({
  link: [{ rel: 'canonical', href: 'https://chisomce.com/contact' }],
})

const { data: saved } = await useCachedAsyncData('contact-links', () => $fetch('/api/contact'))
// The resume always comes from the site, so it matches the one in the menu.
const links = computed(() => (saved.value?.length ? saved.value : fallbackContact).map(l => l.download ? { ...l, href: resumeFile } : l))
</script>

<template>
  <section class="text-col">
    <h1>Say hello.</h1>
    <p>
      I'm open to freelance, contract, and full-time opportunities. Whether you're
      <b>building</b> from scratch or <b>refining</b> an existing product, I'd <b>love</b> to hear about it!
    </p>
    <ul>
      <li v-for="l in links" :key="l.id">
        <span>{{ l.label }}</span>
        <a :href="l.href" :target="l.external ? '_blank' : undefined" :rel="l.external ? 'noopener' : undefined" :download="l.download ? '' : undefined">{{ l.value.replace('linkedin.com/', '').replace(/\/$/, '') }}</a>
      </li>
    </ul>
  </section>
</template>

<style scoped>
section { margin-block: clamp(52px, 7vw, 84px) clamp(88px, 11vw, 136px); }
h1 { font-size: clamp(1.85rem, 4.6vw, 2.5rem); font-weight: 500; line-height: 1.18; letter-spacing: -.03em; }
p { margin-top: 14px; color: var(--soft); text-wrap: pretty; }
b { color: var(--ink); font-weight: 500; }
ul { margin-top: 44px; }
li { position: relative; display: flex; justify-content: space-between; gap: 20px; padding: 11px 0; }
span { color: var(--soft); }
a { font-weight: 500; text-align: right; overflow-wrap: anywhere; text-decoration: underline; text-decoration-color: transparent; text-decoration-thickness: 1.5px; text-underline-offset: 5px; transition: text-decoration-color .2s; }
a::after { content: ''; position: absolute; inset: 0; }
li:hover a { text-decoration-color: currentColor; }
@media (prefers-reduced-motion: no-preference) {
  section > * { animation: rise .8s cubic-bezier(.22, 1, .36, 1) backwards; }
  section > :nth-child(2) { animation-delay: .08s; }
  section > :nth-child(3) { animation-delay: .16s; }
}
@keyframes rise { from { opacity: 0; transform: translateY(14px); } }
</style>
