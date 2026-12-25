<script setup lang="ts">
// Mediconect's booking step, small enough to try: nothing can be paid for
// until a time is picked, and the summary fills in as you go.
const times = ['9:00 AM', '9:30 AM', '10:00 AM', '2:00 PM', '2:30 PM', '3:00 PM']
const time = ref('')
const booked = ref(false)
const again = ref<HTMLButtonElement>()
const first = ref<HTMLButtonElement[]>()

async function book() {
  booked.value = true
  await nextTick()
  again.value?.focus({ preventScroll: true })
}
async function restart() {
  booked.value = false
  time.value = ''
  await nextTick()
  first.value?.[0]?.focus({ preventScroll: true })
}
</script>

<template>
  <div class="booking">
    <div class="form" :inert="booked">
      <div class="doctor">
        <img src="/case-study/mediconect-doctor.webp" alt="" width="188" height="188">
        <div><b>Dr. Chris Hemsworth</b><span>Cardiologist, Abuja</span></div>
      </div>
      <div class="times" role="group" aria-label="Pick a time">
        <button v-for="t in times" :key="t" ref="first" type="button" :aria-pressed="time === t" @click="time = t">{{ t }}</button>
      </div>
      <dl aria-live="polite">
        <div><dt>Time</dt><dd :class="{ empty: !time }">{{ time || 'Not selected' }}</dd></div>
        <div><dt>Consultation fee</dt><dd>$500</dd></div>
      </dl>
      <button class="pay" type="button" :disabled="!time" @click="book">Confirm Booking &amp; Pay $500</button>
    </div>
    <Transition name="pop">
      <div v-if="booked" class="done" role="status">
        <svg viewBox="0 0 56 56" aria-hidden="true"><circle cx="28" cy="28" r="28" /><path d="M17 29l8 8 15-17" /></svg>
        <b>Booking confirmed!</b>
        <p>Video consultation at {{ time }}.</p>
        <button ref="again" class="pay" type="button" @click="restart">Book another time</button>
      </div>
    </Transition>
  </div>
</template>

<style scoped>
/* Product colours, the same in both themes, like the screens around it. */
.booking { position: relative; width: min(100%, 340px); padding: 20px; overflow: clip; border-radius: 24px; background: #fff; color: #1a1a1a; font-size: .92rem; box-shadow: 0 16px 36px rgb(20 41 82 / .14); }
.form { display: grid; gap: 18px; }
.doctor { display: flex; align-items: center; gap: 12px; }
.doctor img { width: 52px; height: 52px; border-radius: 50%; background: #ebf0fa; }
.doctor b, .doctor span { display: block; }
b { font-weight: 600; }
.doctor span, dt { color: #666; }
.times { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }
button { min-height: 44px; border-radius: 99px; font-size: .88rem; font-weight: 500; cursor: pointer; transition: background-color .25s, color .25s, box-shadow .25s, transform .2s; }
.times button { box-shadow: inset 0 0 0 1px #e6e6e6; }
.times button:hover { box-shadow: inset 0 0 0 1px #2952a3; }
.times button[aria-pressed='true'] { background: #2952a3; color: #fff; box-shadow: none; }
button:not(:disabled):active { transform: scale(.96); }
button:focus-visible { outline: 2px solid #2952a3; outline-offset: 2px; }
dl { display: grid; gap: 8px; padding: 14px 16px; border-radius: 14px; background: #f5f5f5; }
dl div { display: flex; justify-content: space-between; }
dd { font-weight: 600; }
dd.empty { color: #666; font-weight: 400; }
.pay { min-height: 48px; padding: 0 20px; border-radius: 14px; background: #2952a3; color: #fff; }
.pay:disabled { background: #adc2eb; color: #142952; cursor: not-allowed; }
.done { position: absolute; inset: 0; display: grid; align-content: center; justify-items: center; gap: 6px; padding: 20px; background: #fff; text-align: center; }
.done b { font-size: 1.25rem; }
article .done p { margin-bottom: 14px; color: #666; }
svg { width: 60px; margin-bottom: 10px; fill: none; stroke: #fff; stroke-width: 4; stroke-linecap: round; stroke-linejoin: round; }
circle { fill: #2952a3; stroke: none; }
path { stroke-dasharray: 36; }
.pop-enter-active, .pop-leave-active { transition: opacity .3s; }
.pop-enter-from, .pop-leave-to { opacity: 0; }
@media (prefers-reduced-motion: no-preference) {
  .done svg { animation: land .5s cubic-bezier(.34, 1.56, .64, 1) backwards; }
  .done path { animation: tick .4s .3s ease-out backwards; }
}
@keyframes land { from { transform: scale(.4); } }
@keyframes tick { from { stroke-dashoffset: 36; } }
</style>
