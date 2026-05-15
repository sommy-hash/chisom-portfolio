import { z } from 'zod'

const SAFE_SCHEMES = ['http:', 'https:', 'mailto:']

function isSafeUrl(url: string): boolean {
  if (!url || url === '#') return true
  try {
    return SAFE_SCHEMES.includes(new URL(url).protocol)
  } catch {
    return false
  }
}

export const safeUrl = z
  .string()
  .refine(isSafeUrl, { message: 'URL must use http, https, or mailto scheme' })

export const safeOptionalUrl = z
  .string()
  .optional()
  .refine((u) => u == null || isSafeUrl(u), { message: 'URL must use http, https, or mailto scheme' })
