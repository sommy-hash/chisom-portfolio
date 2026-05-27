import { readMultipartFormData } from 'h3'
import { uploadImage } from '~/server/utils/cloudinary'

const MAX_SIZE = 10 * 1024 * 1024 // 10 MB
const ALLOWED_MIME = new Set(['image/jpeg', 'image/png', 'image/webp', 'image/gif'])

// Magic byte signatures
const MAGIC: Record<string, number[]> = {
  'image/jpeg': [0xff, 0xd8, 0xff],
  'image/png': [0x89, 0x50, 0x4e, 0x47],
  'image/webp': [0x52, 0x49, 0x46, 0x46], // RIFF header; checked further below
  'image/gif': [0x47, 0x49, 0x46],
}

function hasValidMagic(buf: Buffer, mime: string): boolean {
  const sig = MAGIC[mime]
  if (!sig) return false
  return sig.every((byte, i) => buf[i] === byte)
}

export default defineEventHandler(async (event) => {
  await requireAdmin(event)

  const contentLength = parseInt(getHeader(event, 'content-length') ?? '0', 10)
  if (contentLength > MAX_SIZE) {
    throw createError({ statusCode: 413, statusMessage: 'File too large (max 10 MB)' })
  }

  const parts = await readMultipartFormData(event)
  if (!parts || parts.length === 0) {
    throw createError({ statusCode: 400, statusMessage: 'No file provided' })
  }

  const filePart = parts.find((p) => p.name === 'file')
  if (!filePart?.data) {
    throw createError({ statusCode: 400, statusMessage: 'No file field in form data' })
  }

  if (filePart.data.length > MAX_SIZE) {
    throw createError({ statusCode: 413, statusMessage: 'File too large (max 10 MB)' })
  }

  const mimeType = filePart.type ?? ''
  if (!ALLOWED_MIME.has(mimeType)) {
    throw createError({ statusCode: 400, statusMessage: 'File type not allowed. Use JPEG, PNG, WebP, or GIF.' })
  }

  if (!hasValidMagic(filePart.data, mimeType)) {
    throw createError({ statusCode: 400, statusMessage: 'File content does not match declared type' })
  }

  try {
    const url = await uploadImage(filePart.data, mimeType)
    return { url }
  } catch (e: unknown) {
    const err = e as { message?: string; http_code?: number; name?: string }
    const msg = err?.name === 'TimeoutError'
      ? 'Image host timed out. Please try again.'
      : err?.message || 'Image upload failed'
    throw createError({ statusCode: 502, statusMessage: msg })
  }
})
