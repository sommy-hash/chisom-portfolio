import { readMultipartFormData } from 'h3'
import { uploadDocument } from '~/server/utils/cloudinary'

const MAX_SIZE = 15 * 1024 * 1024 // 15 MB

const ALLOWED_MIME = new Set([
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
])

const EXT_BY_MIME: Record<string, string> = {
  'application/pdf': 'pdf',
  'application/msword': 'doc',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document': 'docx',
}

// Magic byte signatures
const MAGIC: Record<string, number[][]> = {
  'application/pdf': [[0x25, 0x50, 0x44, 0x46]], // %PDF
  'application/msword': [[0xd0, 0xcf, 0x11, 0xe0, 0xa1, 0xb1, 0x1a, 0xe1]], // OLE2 compound
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document': [[0x50, 0x4b, 0x03, 0x04]], // PK zip
}

function hasValidMagic(buf: Buffer, mime: string): boolean {
  const sigs = MAGIC[mime]
  if (!sigs) return false
  return sigs.some((sig) => sig.every((byte, i) => buf[i] === byte))
}

function sanitizeFilename(name: string, mime: string): string {
  const ext = EXT_BY_MIME[mime] ?? 'bin'
  const base = name
    .replace(/\.[^.]+$/, '')
    .replace(/[^a-zA-Z0-9-_]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60)
  return `${base || 'document'}.${ext}`
}

export default defineEventHandler(async (event) => {
  await requireAdmin(event)

  const contentLength = parseInt(getHeader(event, 'content-length') ?? '0', 10)
  if (contentLength > MAX_SIZE) {
    throw createError({ statusCode: 413, statusMessage: 'File too large (max 15 MB)' })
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
    throw createError({ statusCode: 413, statusMessage: 'File too large (max 15 MB)' })
  }

  const mimeType = filePart.type ?? ''
  if (!ALLOWED_MIME.has(mimeType)) {
    throw createError({ statusCode: 400, statusMessage: 'File type not allowed. Use PDF, DOC, or DOCX.' })
  }

  if (!hasValidMagic(filePart.data, mimeType)) {
    throw createError({ statusCode: 400, statusMessage: 'File content does not match declared type' })
  }

  const filename = sanitizeFilename(filePart.filename ?? 'document', mimeType)

  try {
    const url = await uploadDocument(filePart.data, mimeType, filename)
    return { url, filename }
  } catch (err) {
    const cloudErr = err as { message?: string; http_code?: number; error?: { message?: string } }
    const msg =
      cloudErr?.error?.message ||
      cloudErr?.message ||
      (err instanceof Error ? err.message : 'Unknown upload error')
    console.error('[upload/document] Cloudinary upload failed:', err)
    throw createError({
      statusCode: 502,
      statusMessage: 'Document upload failed',
      message: msg,
      data: { message: msg, cloudinaryCode: cloudErr?.http_code },
    })
  }
})
