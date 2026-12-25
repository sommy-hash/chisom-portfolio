<script setup lang="ts">
// The Rambini gesture, playable: right to order, left to pass.
// Works by drag, by button and with the arrow keys.
interface Dish { id: number; name: string; vendor: string; time: string; distance: string; price: number; note: string; image: string }
interface Card { uid: number; dish: Dish }

const dishes: Dish[] = [
  { id: 0, name: 'Spicy chicken burger', vendor: 'Burger Corner', time: '15-25 min', distance: '1.2km', price: 7000, note: 'Chicken patty with spicy sauce, lettuce and pickles on a toasted brioche bun', image: '/home/burger.webp' },
  { id: 1, name: 'Puff puff', vendor: 'Iya Oyo', time: '10-15 min', distance: '0.6km', price: 2000, note: 'Soft, golden and still warm. A bowl that was meant for sharing', image: '/home/puffpuff.webp' },
  { id: 2, name: 'Moi moi', vendor: 'Iya Oyo', time: '15-25 min', distance: '1.2km', price: 14000, note: 'Steamed bean pudding with egg and fresh herbs', image: '/home/moimoi.webp' },
  { id: 3, name: 'Raspberry yoghurt', vendor: 'Cold Spoon', time: '5-10 min', distance: '0.9km', price: 3500, note: 'Thick yoghurt layered with crushed raspberries', image: '/home/yoghurt.webp' },
]

const queue = ref<Card[]>(dishes.map((dish, uid) => ({ uid, dish })))
const leaving = ref<{ card: Card; dir: 1 | -1; y: number }[]>([])
const orders = ref<Dish[]>([])
const announcement = ref('')
const drag = reactive({ x: 0, y: 0, active: false })
const touched = ref(false)
const root = ref<HTMLElement | null>(null)

let nextUid = dishes.length
let start = { x: 0, y: 0, t: 0 }
let pointer: number | null = null
const timers: ReturnType<typeof setTimeout>[] = []

const visible = computed(() => [
  ...leaving.value.map(l => ({ card: l.card, pos: -1, leave: l })),
  ...queue.value.slice(0, 3).map((card, pos) => ({ card, pos, leave: null })),
])
const total = computed(() => orders.value.reduce((sum, d) => sum + d.price, 0))
const naira = (n: number) => `₦${n.toLocaleString('en-NG')}`

function cardStyle(item: (typeof visible.value)[number]) {
  if (item.leave) {
    const { dir, y } = item.leave
    return { transform: `translate3d(${dir * 150}%, ${y + 40}px, 0) rotate(${dir * 14}deg)`, zIndex: 10 }
  }
  if (item.pos === 0) {
    return {
      transform: `translate3d(${drag.x}px, ${drag.y}px, 0) rotate(${drag.x * 0.04}deg)`,
      transition: drag.active ? 'none' : undefined,
      zIndex: 5,
    }
  }
  // Cards underneath rise as the top card is pulled away.
  const pull = Math.min(Math.abs(drag.x) / 140, 1)
  const depth = item.pos - pull
  return {
    transform: `translate3d(0, ${depth * 10}px, 0) scale(${1 - depth * 0.05})`,
    transition: drag.active ? 'none' : undefined,
    zIndex: 5 - item.pos,
  }
}
const stamp = (item: (typeof visible.value)[number], dir: 1 | -1) => {
  if (item.leave) return item.leave.dir === dir ? 1 : 0
  if (item.pos !== 0) return 0
  return Math.max(0, Math.min((drag.x * dir - 12) / 80, 1))
}

function decide(dir: 1 | -1) {
  const card = queue.value[0]
  if (!card) return
  touched.value = true
  const leave = { card, dir, y: drag.y }
  leaving.value.push(leave)
  queue.value = [...queue.value.slice(1), { uid: nextUid++, dish: card.dish }]
  drag.x = 0
  drag.y = 0
  drag.active = false
  if (dir === 1) orders.value.push(card.dish)
  announcement.value = `${card.dish.name} ${dir === 1 ? 'added to your order' : 'passed'}. Next: ${queue.value[0]!.dish.name}.`
  timers.push(setTimeout(() => {
    leaving.value = leaving.value.filter(l => l.card.uid !== card.uid)
  }, 480))
}

function onDown(e: PointerEvent) {
  if (pointer !== null || (e.pointerType === 'mouse' && e.button !== 0)) return
  pointer = e.pointerId
  touched.value = true
  start = { x: e.clientX, y: e.clientY, t: performance.now() }
  drag.active = true
  ;(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId)
}
function onMove(e: PointerEvent) {
  if (e.pointerId !== pointer) return
  drag.x = e.clientX - start.x
  drag.y = (e.clientY - start.y) * 0.35
}
function onUp(e: PointerEvent) {
  if (e.pointerId !== pointer) return
  pointer = null
  const speed = drag.x / Math.max(performance.now() - start.t, 1)
  const cancelled = e.type === 'pointercancel'
  if (!cancelled && (Math.abs(drag.x) > 80 || (Math.abs(speed) > 0.5 && Math.abs(drag.x) > 30))) {
    decide(drag.x > 0 ? 1 : -1)
    return
  }
  drag.active = false
  drag.x = 0
  drag.y = 0
}
function onKey(e: KeyboardEvent) {
  if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return
  e.preventDefault()
  decide(e.key === 'ArrowRight' ? 1 : -1)
}

// One small nudge the first time the deck is seen, to show it can be moved.
let seen: IntersectionObserver | null = null
onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  seen = new IntersectionObserver(([entry]) => {
    if (!entry?.isIntersecting) return
    seen?.disconnect()
    const nudge = (x: number, wait: number) => timers.push(setTimeout(() => {
      if (!touched.value) drag.x = x
    }, wait))
    nudge(44, 600)
    nudge(-30, 1050)
    nudge(0, 1500)
  }, { threshold: 0.7 })
  if (root.value) seen.observe(root.value)
})
onBeforeUnmount(() => {
  seen?.disconnect()
  timers.forEach(clearTimeout)
})
</script>

<template>
  <div ref="root" class="swipe">
    <div
      class="deck"
      tabindex="0"
      role="group"
      aria-label="Rambini meal cards. Press the right arrow to order or the left arrow to pass."
      @keydown="onKey"
    >
      <article
        v-for="item in visible"
        :key="item.card.uid"
        class="card"
        :class="{ top: item.pos === 0 }"
        :style="cardStyle(item)"
        :aria-hidden="item.pos !== 0"
        @pointerdown="item.pos === 0 && onDown($event)"
        @pointermove="onMove"
        @pointerup="onUp"
        @pointercancel="onUp"
      >
        <div class="photo">
          <img :src="item.card.dish.image" :alt="item.card.dish.name" draggable="false">
          <span class="stamp order" :style="{ opacity: stamp(item, 1) }" aria-hidden="true">Order</span>
          <span class="stamp pass" :style="{ opacity: stamp(item, -1) }" aria-hidden="true">Pass</span>
        </div>
        <div class="info">
          <h4>{{ item.card.dish.name }}</h4>
          <p>{{ item.card.dish.time }} · {{ item.card.dish.distance }}</p>
          <p class="price">{{ naira(item.card.dish.price) }}</p>
        </div>
      </article>
    </div>
    <div class="actions">
      <button type="button" class="no" aria-label="Pass on this meal" @click="decide(-1)">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
      </button>
      <p>{{ orders.length ? naira(total) : 'Swipe to decide' }}</p>
      <button type="button" class="yes" aria-label="Order this meal" @click="decide(1)">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
      </button>
    </div>
    <p class="sr-only" aria-live="polite">{{ announcement }}</p>
  </div>
</template>

<style scoped>
.swipe { width: 236px; }
.deck { position: relative; height: 312px; }
.card {
  position: absolute; inset: 0; overflow: hidden; border-radius: 20px; background: #fff; color: #1c1c1c;
  box-shadow: 0 0 0 1px rgb(0 0 0 / .06), 0 10px 24px rgb(0 0 0 / .08);
  transition: transform .5s cubic-bezier(.22, 1, .36, 1); user-select: none; -webkit-user-select: none;
}
.card.top { cursor: grab; touch-action: pan-y; }
.card.top:active { cursor: grabbing; }
.photo { position: relative; height: 202px; background: #eee; }
.photo img { width: 100%; height: 100%; object-fit: cover; }
.info { padding: 14px 16px; font-size: .9rem; line-height: 1.45; color: #666; }
.info h4 { color: #1c1c1c; font-size: 1rem; font-weight: 600; }
.price { color: #1c1c1c; font-weight: 500; }
.stamp { position: absolute; top: 14px; padding: 4px 12px; border-radius: 99px; color: #fff; font-size: .9rem; font-weight: 600; }
.order { left: 14px; background: #04803a; }
.pass { right: 14px; background: #c01f1f; }
.actions { display: flex; align-items: center; justify-content: space-between; margin-top: 32px; font-size: .94rem; color: var(--soft); font-variant-numeric: tabular-nums; }
.actions button { display: grid; place-items: center; width: 46px; height: 46px; border-radius: 50%; background: var(--bg); cursor: pointer; transition: transform .2s; }
.actions button:active { transform: scale(.92); }
.actions svg { width: 20px; fill: none; stroke: currentColor; stroke-width: 2.2; stroke-linecap: round; stroke-linejoin: round; }
.no { color: #d72323; }
.yes { color: #0a9447; }
@media (prefers-reduced-motion: reduce) { .card, .actions button { transition-duration: .01s; } }
</style>
