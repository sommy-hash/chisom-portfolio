import type { H3Event } from 'h3'

// Trust the platform's own forwarding header when present (Vercel rewrites
// `x-forwarded-for` so the right-most entry is the real edge). For
// untrusted setups we strip the attacker-controllable left-most hops and
// fall back to the socket address.
export function getClientIp(event: H3Event): string {
  const vercel = getHeader(event, 'x-vercel-forwarded-for')
  if (vercel) {
    const ip = vercel.split(',').pop()?.trim()
    if (ip) return ip
  }

  const xff = getHeader(event, 'x-forwarded-for')
  if (xff) {
    // Right-most non-empty hop is the closest trusted proxy — left-most is
    // attacker-supplied and must never be used as a rate-limit key.
    const hops = xff.split(',').map((s) => s.trim()).filter(Boolean)
    const rightmost = hops[hops.length - 1]
    if (rightmost) return rightmost
  }

  const real = getHeader(event, 'x-real-ip')
  if (real) return real.trim()

  const socket = event.node?.req?.socket?.remoteAddress
  return socket || 'unknown'
}
