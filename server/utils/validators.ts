import { z } from 'zod'

const SAFE_LINK_SCHEMES = ['http:', 'https:', 'mailto:']

function isSafeLinkUrl(url: string): boolean {
  if (!url || url === '#') return true
  try {
    return SAFE_LINK_SCHEMES.includes(new URL(url).protocol)
  } catch {
    return false
  }
}

export const safeUrl = z
  .string()
  .refine(isSafeLinkUrl, { message: 'URL must use http, https, or mailto scheme' })

/**
 * Accept a link the way a person actually types it.
 *
 * Typing "konectgate.com" into a URL field is the obvious thing to do, and it
 * was being rejected outright — the admin form then showed a generic failure,
 * so the cause was invisible. Anything that already carries a scheme, is
 * empty, is "#", or is a root-relative path is passed through untouched;
 * a bare host gets https:// prepended and is still validated afterwards.
 */
function normaliseHref(value: unknown): unknown {
  if (typeof value !== 'string') return value
  const v = value.trim()
  if (!v || v === '#' || v.startsWith('/')) return v
  if (/^[a-z][a-z0-9+.-]*:/i.test(v)) return v
  // Looks like a bare host (has a dot, no whitespace) → assume https.
  if (/^[^\s/]+\.[^\s/]+/.test(v)) return `https://${v}`
  return v
}

/** Link field that tolerates a bare host and still enforces a safe scheme. */
export const lenientUrl = z.preprocess(
  normaliseHref,
  z
    .string()
    .max(500)
    .refine(isSafeLinkUrl, {
      message: 'Enter a full web address, like https://example.com — or leave it as #',
    }),
)

/**
 * Parse a request body and fail with a 400 that CARRIES THE FIELD ISSUES.
 *
 * `schema.parse()` throws a raw ZodError, which Nitro reports as an unhandled
 * 500 with `data: undefined`. The browser then has nothing to show but a
 * generic failure — which is exactly why a one-field problem in the admin
 * looked like an unexplained outage.
 *
 * Returning 400 with the issues attached lets the client name the field and
 * say what is wrong with it.
 */
export function parseBody<T>(schema: z.ZodType<T>, body: unknown): T {
  const result = schema.safeParse(body)
  if (result.success) return result.data

  throw createError({
    statusCode: 400,
    statusMessage: 'Validation failed',
    data: result.error.issues.map((i) => ({
      path: i.path,
      message: i.message,
    })),
  })
}

/**
 * Numeric field from an HTML number input.
 *
 * Clearing the input yields "" (or NaN via v-model.number), which a plain
 * z.number() rejects — another silent save failure. Treat "empty" as the
 * default rather than as an error.
 */
export const orderField = z.preprocess((v) => {
  if (v === '' || v === null || v === undefined) return 0
  if (typeof v === 'number' && Number.isNaN(v)) return 0
  if (typeof v === 'string') {
    const n = Number(v)
    return Number.isFinite(n) ? n : 0
  }
  return v
}, z.number().int())

export const safeOptionalUrl = z
  .string()
  .optional()
  .refine((u) => u == null || isSafeLinkUrl(u), { message: 'URL must use http, https, or mailto scheme' })

// Asset URLs (images, avatars, src) must be relative to the site OR served
// from our Cloudinary cloud. This prevents stored `javascript:` schemes from
// ever leaking into a future render path that drops the value into an `href`.
const CLOUDINARY_CLOUD = process.env.CLOUDINARY_CLOUD_NAME || ''
const CLOUDINARY_HOST = 'res.cloudinary.com'

function isSafeAssetUrl(url: string): boolean {
  if (!url) return false
  if (url.startsWith('/') && !url.startsWith('//')) return true
  try {
    const parsed = new URL(url)
    if (parsed.protocol !== 'https:') return false
    if (parsed.hostname !== CLOUDINARY_HOST) return false
    if (!CLOUDINARY_CLOUD) return true
    return parsed.pathname.startsWith(`/${CLOUDINARY_CLOUD}/`)
  } catch {
    return false
  }
}

export const safeAssetUrl = z
  .string()
  .min(1)
  .max(500)
  .refine(isSafeAssetUrl, {
    message: 'URL must be a same-origin path or a Cloudinary URL on this account',
  })

export const safeOptionalAssetUrl = safeAssetUrl.optional()

// Download links: must point to our Cloudinary chisom/docs folder so an admin
// cannot weaponize the public site to push arbitrary external files.
function isSafeDownloadUrl(url: string): boolean {
  try {
    const parsed = new URL(url)
    if (parsed.protocol !== 'https:') return false
    if (parsed.hostname !== CLOUDINARY_HOST) return false
    return /\/chisom\/docs\//.test(parsed.pathname)
  } catch {
    return false
  }
}

export function validateDownloadHref(href: string): boolean {
  return isSafeDownloadUrl(href)
}

// MongoDB ObjectId: 24 hex chars
const OBJECT_ID_RE = /^[0-9a-fA-F]{24}$/

export const objectId = z.string().regex(OBJECT_ID_RE, 'Invalid id')

export function requireObjectId(value: string | undefined): string {
  if (!value || !OBJECT_ID_RE.test(value)) {
    throw createError({ statusCode: 400, statusMessage: 'Invalid id' })
  }
  return value
}
