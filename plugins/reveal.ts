// Scroll-reveal directive: tiny IntersectionObserver-driven fade-up.
// SSR sets data-reveal="" so HTML hydrates already-hidden (no flash).
// Client adds .has-js to html so non-JS users see content normally.

export default defineNuxtPlugin((nuxtApp) => {
  let observer: IntersectionObserver | null = null

  if (import.meta.client && typeof IntersectionObserver !== 'undefined') {
    document.documentElement.classList.add('has-js')

    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          entry.target.setAttribute('data-reveal', 'visible')
          observer!.unobserve(entry.target)
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.05 },
    )
  }

  type RevealOpts = { delay?: number; stagger?: number }

  const applyStagger = (el: Element, stagger: number) => {
    Array.from(el.children).forEach((child, i) => {
      ;(child as HTMLElement).setAttribute('data-reveal', '')
      ;(child as HTMLElement).style.setProperty('--reveal-delay', `${i * stagger}ms`)
      observer?.observe(child)
    })
  }

  nuxtApp.vueApp.directive<HTMLElement, RevealOpts | undefined>('reveal', {
    getSSRProps(binding) {
      const opts = binding.value || {}
      if (opts.stagger) return {}
      return { 'data-reveal': '' }
    },
    mounted(el, binding) {
      if (!observer) return
      const opts = binding.value || {}

      if (opts.stagger) {
        applyStagger(el, opts.stagger)
        return
      }

      el.setAttribute('data-reveal', '')
      if (opts.delay) el.style.setProperty('--reveal-delay', `${opts.delay}ms`)
      observer.observe(el)
    },
    updated(el, binding) {
      // Re-stagger when children change (e.g. useAsyncData resolves)
      if (!observer) return
      const opts = binding.value || {}
      if (!opts.stagger) return
      Array.from(el.children).forEach((child) => {
        if (!child.hasAttribute('data-reveal')) {
          observer!.observe(child)
        }
      })
      applyStagger(el, opts.stagger)
    },
    beforeUnmount(el, binding) {
      if (!observer) return
      const opts = binding.value || {}
      if (opts.stagger) {
        Array.from(el.children).forEach((child) => observer!.unobserve(child))
      } else {
        observer.unobserve(el)
      }
    },
  })
})
