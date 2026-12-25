// Small sounds made in the browser, so there are no audio files to load.
// They only ever answer something the visitor does, and can be switched off.
const notes = [392, 440, 523.25, 587.33, 659.25, 783.99, 880, 1046.5, 1174.66]
let ctx: AudioContext | undefined
let noise: AudioBuffer | undefined
let rub: { source: AudioBufferSourceNode, gain: GainNode } | undefined

export function useSound() {
  const on = useState('sound', () => true)
  onMounted(() => { try { on.value = localStorage.getItem('sound') !== 'off' } catch { /* private mode */ } })

  // Browsers keep audio asleep until a real press. If waking it takes too long,
  // the moment has passed and the sound is dropped instead of playing late.
  async function play(make: (c: AudioContext, now: number) => void) {
    if (!on.value || !window.AudioContext) return
    const asked = performance.now()
    try {
      ctx ??= new AudioContext()
      if (ctx.state !== 'running') await ctx.resume()
      if (performance.now() - asked < 150) make(ctx, ctx.currentTime)
    } catch { /* no audio device: stay silent */ }
  }
  function hiss(c: AudioContext) {
    if (!noise) {
      noise = c.createBuffer(1, c.sampleRate, c.sampleRate)
      const data = noise.getChannelData(0)
      for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1
    }
    const source = c.createBufferSource()
    source.buffer = noise
    return source
  }
  function tone(c: AudioContext, now: number, type: OscillatorType, from: number, to: number, volume: number, length: number) {
    const osc = c.createOscillator()
    const gain = c.createGain()
    osc.type = type
    osc.frequency.setValueAtTime(from, now)
    osc.frequency.exponentialRampToValueAtTime(to, now + length)
    gain.gain.setValueAtTime(volume, now)
    gain.gain.exponentialRampToValueAtTime(0.0001, now + length)
    osc.connect(gain).connect(c.destination)
    osc.start(now)
    osc.stop(now + length)
  }
  function tick(c: AudioContext, now: number, pitch: number, volume: number) {
    const source = hiss(c)
    const filter = c.createBiquadFilter()
    const gain = c.createGain()
    filter.type = 'bandpass'
    filter.frequency.value = pitch
    gain.gain.setValueAtTime(volume, now)
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.04)
    source.connect(filter).connect(gain).connect(c.destination)
    source.start(now, Math.random() * 0.8, 0.05)
  }

  /** A sticker peeling off, or a letter being pressed: each has its own note. */
  const pick = (i: number) => play((c, now) => {
    const note = notes[i % notes.length]!
    tick(c, now, 3200, 0.16)
    tone(c, now, 'triangle', note, note * 1.01, 0.09, 0.24)
  })
  /** A sticker landing. */
  const drop = () => play((c, now) => { tick(c, now, 900, 0.22); tone(c, now, 'sine', 170, 68, 0.26, 0.14) })
  /** A thrown sticker hitting the edge; harder throws are louder. */
  const knock = (force: number) => play((c, now) => tone(c, now, 'sine', 330, 170, Math.min(0.18, force / 90), 0.08))
  /** Paper sliding while a sticker is dragged; 0 stops it. */
  function slide(speed: number) {
    if (!ctx || ctx.state !== 'running') return
    if (speed > 0 && on.value && !rub) {
      const source = hiss(ctx)
      const filter = ctx.createBiquadFilter()
      const gain = ctx.createGain()
      source.loop = true
      filter.type = 'bandpass'
      filter.frequency.value = 1500
      filter.Q.value = 0.6
      gain.gain.value = 0
      source.connect(filter).connect(gain).connect(ctx.destination)
      source.start()
      rub = { source, gain }
    }
    if (!rub) return
    rub.gain.gain.setTargetAtTime(Math.min(0.035, speed / 900), ctx.currentTime, 0.04)
    if (speed === 0) { rub.source.stop(ctx.currentTime + 0.2); rub = undefined }
  }
  function toggle() {
    on.value = !on.value
    try { localStorage.setItem('sound', on.value ? 'on' : 'off') } catch { /* private mode */ }
    if (on.value) pick(4)
  }
  return { on, toggle, pick, drop, knock, slide }
}
