<script setup lang="ts">
// Companies drifting past. Four copies keep wide screens filled; the strip
// moves by exactly half its length, so the loop has no visible seam.
</script>

<template>
  <div class="strip" role="group" aria-label="Companies I've worked with">
    <ul class="sr-only"><li v-for="c in companies" :key="c.name">{{ c.name }}</li></ul>
    <div class="track" aria-hidden="true">
      <template v-for="copy in 4" :key="copy">
        <span v-for="c in companies" :key="c.name" class="company">
          <i v-if="c.logo" :style="{ height: `${c.height ?? 26}px`, width: `${(c.height ?? 26) * (c.ratio ?? 1)}px`, maskImage: `url(${c.logo})` }" />
          <b v-if="!c.logo || c.showName">{{ c.name }}</b>
        </span>
      </template>
    </div>
  </div>
</template>

<style scoped>
.strip { margin: 14px 0 22px; padding: 8px 0; overflow: clip; mask-image: linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent); }
.track { display: flex; width: max-content; animation: drift 70s linear infinite; }
.strip:hover .track { animation-play-state: paused; }
.company { display: flex; align-items: center; gap: 10px; padding-right: 52px; color: var(--soft); white-space: nowrap; }
i { background: currentColor; mask-position: center; mask-size: contain; mask-repeat: no-repeat; }
b { font-size: 1.3rem; font-weight: 600; letter-spacing: -.025em; }
@keyframes drift { to { transform: translateX(-50%); } }
@media (max-width: 720px) { .company { padding-right: 40px; } }
/* Less motion: the same single row, moved by swiping instead of by itself. */
@media (prefers-reduced-motion: reduce) { .strip { overflow: auto hidden; scrollbar-width: none; } .strip::-webkit-scrollbar { display: none; } .track { padding-inline: 10%; animation: none; } .company:nth-child(n + 7) { display: none; } }
</style>
