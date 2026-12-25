// Light or dark for the redesigned pages. The first paint is handled by the
// inline script in nuxt.config.ts; until someone chooses, it follows the device.
export function useTheme() {
  function toggle() {
    const root = document.documentElement
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark'
    const apply = () => { root.dataset.theme = next }
    try { localStorage.setItem('theme', next) } catch { /* private mode: applies to this visit only */ }
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (document.startViewTransition && !calm) document.startViewTransition(apply)
    else apply()
  }
  return { toggle }
}
