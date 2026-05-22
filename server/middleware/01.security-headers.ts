import { randomBytes } from 'node:crypto'
import type { H3Event } from 'h3'

declare module 'h3' {
  interface H3EventContext {
    cspNonce?: string
  }
}

// Per-request nonce drives a strict CSP without the `'unsafe-inline'` escape
// hatch on script-src. The render:html hook in plugins/02.csp-nonce.ts
// stamps every inline <script> tag emitted by SSR with this nonce.
function generateNonce(): string {
  return randomBytes(16).toString('base64')
}

function buildCsp(nonce: string): string {
  return [
    `default-src 'self'`,
    // strict-dynamic lets nonced scripts load further scripts trustfully
    // (Nuxt's hydration → chunk loaders), while modern browsers ignore
    // the 'self' fallback in its presence. Legacy browsers fall back to
    // 'self' so the site still works.
    `script-src 'self' 'nonce-${nonce}' 'strict-dynamic'`,
    // Inline style attributes (Vue/Tailwind/UI emit some via :style) are
    // not coverable by nonces; keep 'unsafe-inline' for style only.
    `style-src 'self' 'unsafe-inline' https://fonts.googleapis.com`,
    `font-src 'self' https://fonts.gstatic.com`,
    `img-src 'self' data: blob: https://res.cloudinary.com`,
    `connect-src 'self'`,
    `frame-ancestors 'none'`,
    `object-src 'none'`,
    `base-uri 'self'`,
    `form-action 'self'`,
  ].join('; ')
}

export default defineEventHandler((event: H3Event) => {
  const nonce = generateNonce()
  event.context.cspNonce = nonce

  setResponseHeader(event, 'Content-Security-Policy', buildCsp(nonce))
  setResponseHeader(event, 'Strict-Transport-Security', 'max-age=63072000; includeSubDomains; preload')
  setResponseHeader(event, 'Cross-Origin-Opener-Policy', 'same-origin')
  setResponseHeader(event, 'Cross-Origin-Resource-Policy', 'same-origin')
  setResponseHeader(
    event,
    'Permissions-Policy',
    [
      'accelerometer=()',
      'autoplay=()',
      'camera=()',
      'clipboard-write=(self)',
      'fullscreen=(self)',
      'geolocation=()',
      'gyroscope=()',
      'interest-cohort=()',
      'magnetometer=()',
      'microphone=()',
      'payment=()',
      'picture-in-picture=()',
      'sync-xhr=(self)',
      'usb=()',
    ].join(', '),
  )
})
