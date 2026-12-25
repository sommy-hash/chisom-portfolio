<script setup lang="ts">
// A multiplayer-style cursor with a name tag. Put data-cursor="Drag me" on
// anything to change what the tag says there. Mouse only: touch screens and
// forced-colour modes keep what they have.
const el = ref<HTMLElement>()
const label = ref('You')
const shown = ref(false)
const pressed = ref(false)
let x = 0
let y = 0
let tagX = 0
let tagY = 0
let frame = 0
let calm = false
let mouse: MediaQueryList | undefined

function read(target: EventTarget | null) {
  label.value = (target instanceof Element && target.closest<HTMLElement>('[data-cursor]')?.dataset.cursor) || 'You'
}
function draw() {
  const ease = calm ? 1 : 0.22
  tagX += (x - tagX) * ease
  tagY += (y - tagY) * ease
  const s = el.value?.style
  s?.setProperty('--x', `${x}px`)
  s?.setProperty('--y', `${y}px`)
  s?.setProperty('--tx', `${tagX.toFixed(1)}px`)
  s?.setProperty('--ty', `${tagY.toFixed(1)}px`)
  // Near the right edge the tag moves to the other side of the arrow.
  el.value?.classList.toggle('flip', x > window.innerWidth - 140)
  frame = Math.hypot(x - tagX, y - tagY) > 0.3 ? requestAnimationFrame(draw) : 0
}
function move(e: PointerEvent) {
  // Asked on every move: a mouse can be plugged in after the page has loaded.
  if (e.pointerType !== 'mouse' || !mouse?.matches) return hide()
  x = e.clientX
  y = e.clientY
  if (!shown.value) {
    tagX = x
    tagY = y
    shown.value = true
  }
  document.documentElement.classList.add('named-cursor')
  read(e.target)
  if (!frame) frame = requestAnimationFrame(draw)
}
function hide() {
  shown.value = false
  document.documentElement.classList.remove('named-cursor')
}
const press = () => { pressed.value = true }
// A press can change what the thing underneath does, so read its name again.
const lift = () => { pressed.value = false; requestAnimationFrame(() => scrolled()) }
// The page can move under a still mouse.
const scrolled = () => { if (shown.value && !pressed.value) read(document.elementFromPoint(x, y)) }

onMounted(() => {
  mouse = window.matchMedia('(hover: hover) and (pointer: fine) and (forced-colors: none)')
  calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  window.addEventListener('pointermove', move, { passive: true })
  window.addEventListener('pointerdown', press, { passive: true })
  window.addEventListener('pointerup', lift, { passive: true })
  window.addEventListener('pointercancel', lift, { passive: true })
  window.addEventListener('scroll', scrolled, { passive: true })
  document.documentElement.addEventListener('pointerleave', hide)
})
onBeforeUnmount(() => {
  cancelAnimationFrame(frame)
  window.removeEventListener('pointermove', move)
  window.removeEventListener('pointerdown', press)
  window.removeEventListener('pointerup', lift)
  window.removeEventListener('pointercancel', lift)
  window.removeEventListener('scroll', scrolled)
  document.documentElement.removeEventListener('pointerleave', hide)
  hide()
})
</script>

<template>
  <div ref="el" class="cursor" :class="{ shown, pressed }" aria-hidden="true">
    <svg viewBox="0 0 24 24"><path d="M4 3.500 20.500 10l-7.300 2.900L10.300 20.500z" /></svg>
    <span>{{ label }}</span>
  </div>
</template>

<style>
.named-cursor .studio, .named-cursor .studio * { cursor: none !important; }
</style>

<style scoped>
.cursor { position: fixed; z-index: 100; inset: 0 auto auto 0; pointer-events: none; opacity: 0; transition: opacity .15s; }
.shown { opacity: 1; }
svg { position: absolute; left: -4px; top: -3px; width: 24px; transform: translate(var(--x, 0), var(--y, 0)); fill: #2f6fed; stroke: #fff; stroke-width: 1.6; stroke-linejoin: round; filter: drop-shadow(0 1px 2px rgb(0 0 0 / .25)); }
span { position: absolute; left: 0; top: 0; padding: 4px 11px; border-radius: 4px 14px 14px; background: #2f6fed; color: #fff; font-size: .84rem; font-weight: 500; line-height: 1.45; white-space: nowrap; box-shadow: 0 2px 8px rgb(0 0 0 / .16); transform: translate(calc(var(--tx, 0px) + 15px), calc(var(--ty, 0px) + 17px)) scale(var(--push, 1)); transform-origin: 0 0; }
.flip span { border-radius: 14px 4px 14px 14px; transform: translate(calc(var(--tx, 0px) - 100% - 4px), calc(var(--ty, 0px) + 19px)) scale(var(--push, 1)); }
.pressed { --push: .93; }
</style>
