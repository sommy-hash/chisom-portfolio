<script setup>
import { Motion } from "motion-v";

const route = useRoute();

const links = [
  { label: "Home", to: "/" },
  { label: "About me", to: "/about" },
  { label: "Contact", to: "/contact" },
];

const isActive = (to) =>
  to === "/" ? route.path === "/" : route.path.startsWith(to);
</script>

<template>
  <div>
    <NuxtImg src="/hero.png" alt="" format="webp" class="w-full" />
    <slot />
    <app-footer />
  </div>
</template>
