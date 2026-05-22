// Stamp every inline <script> the SSR pipeline emits with the per-request
// nonce produced in middleware/01.security-headers.ts. Without this hook the
// inline hydration scripts Nuxt injects would be blocked by the strict CSP.
export default defineNitroPlugin((nitroApp) => {
  nitroApp.hooks.hook('render:html', (html, { event }) => {
    const nonce = event?.context?.cspNonce
    if (!nonce) return

    const apply = (chunks: string[]) =>
      chunks.map((chunk) =>
        chunk.replace(/<script(?![^>]*\bnonce=)/g, `<script nonce="${nonce}"`),
      )

    html.head = apply(html.head)
    html.bodyPrepend = apply(html.bodyPrepend)
    html.bodyAppend = apply(html.bodyAppend)
  })
})
