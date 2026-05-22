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
