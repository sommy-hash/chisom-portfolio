import type { H3Event } from 'h3'

// Origin/Referer CSRF defense for mutating API routes. SameSite=Lax already
// blocks the common case but this provides defense-in-depth against
// browser bugs, future GET side-effects, and same-site subdomain takeovers.
const MUTATING_METHODS = new Set(['POST', 'PUT', 'PATCH', 'DELETE'])

function originOf(value: string | undefined): string | null {
  if (!value) return null
  try {
    const u = new URL(value)
    return `${u.protocol}//${u.host}`
  } catch {
    return null
  }
}

function siteOrigin(event: H3Event): string {
  const host = getHeader(event, 'host')
  const proto = getHeader(event, 'x-forwarded-proto') || 'https'
  return `${proto}://${host}`
}

export default defineEventHandler((event) => {
  const url = event.node.req.url || ''
  if (!url.startsWith('/api/')) return
  const method = (event.node.req.method || 'GET').toUpperCase()
  if (!MUTATING_METHODS.has(method)) return

  const expected = siteOrigin(event)
  const origin = originOf(getHeader(event, 'origin'))
  const referer = originOf(getHeader(event, 'referer'))

  if (origin && origin === expected) return
  if (!origin && referer && referer === expected) return

  throw createError({ statusCode: 403, statusMessage: 'Cross-site request blocked' })
})
