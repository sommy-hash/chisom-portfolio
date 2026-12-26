<script setup lang="ts">
// The tools I build with, and a memory game made of them. Watch the order,
// repeat it, ship a version. Each round adds one more tool.
const tools = [
  { name: 'Figma', file: 'figma.svg' }, { name: 'Claude', file: 'claude.svg' }, { name: 'ChatGPT', file: 'chatgpt.svg' },
  { name: 'v0', file: 'v0.svg' }, { name: 'Lovable', file: 'lovable-mark.png' }, { name: 'Framer', file: 'framer.svg' },
  { name: 'Jitter', file: 'jitter-mono.png' }, { name: 'Higgsfield', file: 'higgsfield-mono.png' }, { name: 'Canva', file: 'canva.svg' },
]
const { pick, drop } = useSound()
const stage = ref<'idle' | 'watch' | 'turn' | 'over'>('idle')
const order = ref<number[]>([])
const step = ref(0)
const lit = ref(-1)
const missed = ref(-1)
const best = ref(0)
const board = ref<HTMLElement>()
const shipped = computed(() => Math.max(0, order.value.length - 2))
let timer: ReturnType<typeof setTimeout> | undefined
let glow: ReturnType<typeof setTimeout> | undefined
let game = 0

const wait = (ms: number) => new Promise<void>((done) => { timer = setTimeout(done, ms) })
function light(i: number, ms: number) {
  clearTimeout(glow)
  lit.value = i
  pick(i)
  glow = setTimeout(() => { lit.value = -1 }, ms)
}
function add() {
  // Never the same tool twice in a row, so every step is easy to see.
  let next = Math.floor(Math.random() * tools.length)
  while (next === order.value.at(-1)) next = Math.floor(Math.random() * tools.length)
  order.value.push(next)
}
async function show() {
  const mine = game
  stage.value = 'watch'
  step.value = 0
  const beat = Math.max(330, 640 - order.value.length * 30)
  await wait(700)
  for (const i of order.value) {
    if (mine !== game) return
    light(i, beat * 0.68)
    await wait(beat)
  }
  if (mine === game) stage.value = 'turn'
}
function start() {
  game++
  clearTimeout(timer)
  missed.value = -1
  order.value = []
  add(); add()
  board.value?.scrollIntoView({ block: 'nearest' })
  show()
}
function press(i: number) {
  if (stage.value === 'watch') return
  if (stage.value !== 'turn') return light(i, 260)
  if (i !== order.value[step.value]) {
    missed.value = order.value[step.value]!
    lit.value = -1
    stage.value = 'over'
    drop()
    if (shipped.value > best.value) {
      best.value = shipped.value
      try { localStorage.setItem('ship-it', String(best.value)) } catch { /* private mode */ }
    }
    return
  }
  light(i, 240)
  if (++step.value === order.value.length) { add(); show() }
}
const line = computed(() => {
  if (stage.value === 'idle') return 'Watch the order, then repeat it. Every round you get right ships a version.'
  if (stage.value === 'watch') return shipped.value ? `v${shipped.value} shipped. Watch the next one.` : 'Watch closely.'
  if (stage.value === 'turn') return `Your turn. ${step.value} of ${order.value.length}`
  return `${shipped.value ? `You shipped v${shipped.value}` : 'Nothing shipped yet'}. The next one was ${tools[missed.value]!.name}.`
})
// Screen readers hear the order by name.
const spoken = computed(() => stage.value === 'watch' ? order.value.map(i => tools[i]!.name).join(', ') : '')

onMounted(() => { try { best.value = Number(localStorage.getItem('ship-it')) || 0 } catch { /* private mode */ } })
onBeforeUnmount(() => { game++; clearTimeout(timer); clearTimeout(glow) })
</script>

<template>
  <div class="ship">
    <div class="copy">
      <p class="big">I design it, then I build it with AI.</p>
      <p class="soft">This December I designed Secret Santa, a small app for running a gift exchange with friends, and built it with AI.</p>
      <a href="https://secretsanta.chisomce.com/" target="_blank" rel="noopener" data-cursor="Ho ho ho">Visit Secret Santa</a>
      <p class="soft">Nexo's landing page started in Figma and was built with Claude.</p>
      <a href="https://chisomce.com/nexo" target="_blank" rel="noopener" data-cursor="Visit site">See Nexo live</a>
      <div class="play">
        <p><b>Ship it</b><span v-if="best">Your best: v{{ best }}</span></p>
        <p class="soft status" role="status">{{ line }}<span class="sr">{{ spoken }}</span></p>
        <button type="button" class="start" data-cursor="Go on" @click="start">{{ stage === 'idle' ? 'Play' : stage === 'over' ? 'Play again' : 'Start over' }}</button>
      </div>
    </div>
    <ul ref="board" class="board" :class="stage">
      <li v-for="(t, i) in tools" :key="t.name">
        <button type="button" :class="{ lit: lit === i, missed: missed === i }" :aria-disabled="stage === 'watch'" :data-cursor="stage === 'watch' ? 'Watch' : stage === 'turn' ? 'This one?' : t.name" @pointerdown="press(i)" @keydown.enter.prevent="!$event.repeat && press(i)" @keydown.space.prevent="!$event.repeat && press(i)">
          <i :style="{ maskImage: `url(/tools/${t.file})` }" />{{ t.name }}
        </button>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.ship { display: grid; grid-template-columns: minmax(0, 1fr) 330px; gap: 40px; }
.copy { display: flex; flex-direction: column; align-items: flex-start; }
.big { font-size: clamp(1.45rem, 3.4vw, 1.75rem); font-weight: 500; line-height: 1.3; letter-spacing: -.02em; text-wrap: balance; }
.soft { margin-top: 12px; color: var(--soft); }
.copy > a { margin-top: 8px; padding: 6px 0; text-decoration: underline; text-decoration-color: var(--line); text-decoration-thickness: 1.5px; text-underline-offset: 5px; transition: text-decoration-color .2s; }
.copy > a:hover { text-decoration-color: currentColor; }
.play { width: 100%; margin-top: auto; padding-top: 28px; }
.play b { font-weight: 500; }
.play b + span { margin-left: 12px; color: var(--soft); font-size: .9rem; }
.status { min-height: 3.2em; margin-top: 2px; }
.start { min-height: 44px; margin-top: 12px; padding: 0 22px; border-radius: 99px; background: var(--ink); color: var(--bg); font-weight: 500; cursor: pointer; transition: opacity .2s, transform .2s; }
.start:hover { opacity: .86; }
.start:active { transform: scale(.97); }
.sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
.board { display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; align-self: start; }
.board button { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 10px; width: 100%; aspect-ratio: 1; border-radius: 14px; background: var(--tile); color: var(--soft); font-size: .84rem; line-height: 1.2; cursor: pointer; touch-action: manipulation; user-select: none; -webkit-user-select: none; transition: background-color .25s, color .25s, transform .45s cubic-bezier(.2, 1.6, .4, 1); }
.board i { width: 28px; height: 28px; background: var(--ink); mask: center / contain no-repeat; transition: background-color .25s; }
.board:not(.watch) button:hover { background: var(--press); color: var(--ink); }
.board .lit, .board:not(.watch) .lit:hover { background: #2f6fed; color: #fff; transform: scale(.94); transition-duration: .06s; }
.lit i { background: #fff; transition-duration: .06s; }
.missed { box-shadow: inset 0 0 0 2px #2f6fed; }
@media (max-width: 720px) {
  .ship { grid-template-columns: minmax(0, 1fr); gap: 24px; }
  .play { margin-top: 0; padding-top: 24px; }
  .status { min-height: 1.6em; }
}
@media (prefers-reduced-motion: reduce) { .board button, .start { transition: none; } .board .lit { transform: none; } }
</style>
