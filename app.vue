<template>
  <UApp>
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
    <!-- Not in <ClientOnly>: the loader must be in the SSR'd HTML so it paints
         on the first frame instead of the page flashing first. Its first-paint
         visibility is gated by html.loader-active (set pre-paint in nuxt.config.ts). -->
    <site-loader />
  </UApp>
</template>
