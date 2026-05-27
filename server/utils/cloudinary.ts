import { Readable } from 'node:stream'
import { v2 as cloudinary, type UploadApiResponse } from 'cloudinary'

let configured = false

function configure() {
  if (configured) return
  const config = useRuntimeConfig()
  cloudinary.config({
    cloud_name: config.cloudinaryCloudName,
    api_key: config.cloudinaryApiKey,
    api_secret: config.cloudinaryApiSecret,
  })
  configured = true
}

export async function uploadImage(buffer: Buffer, _mimeType: string): Promise<string> {
  configure()

  const result = await new Promise<UploadApiResponse>((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder: 'chisom',
        resource_type: 'image',
        allowed_formats: ['jpg', 'jpeg', 'png', 'webp', 'gif'],
        timeout: 60_000,
      },
      (err, res) => {
        if (err || !res) reject(err ?? new Error('Cloudinary returned no result'))
        else resolve(res)
      },
    )
    Readable.from(buffer).pipe(stream)
  })

  return result.secure_url
}

export async function uploadDocument(
  buffer: Buffer,
  _mimeType: string,
  filename: string,
): Promise<string> {
  configure()

  // For raw uploads, Cloudinary uses public_id verbatim (extension included)
  // as the URL path, so we set it explicitly with a unique suffix.
  const dot = filename.lastIndexOf('.')
  const base = dot > 0 ? filename.slice(0, dot) : filename
  const ext = dot > 0 ? filename.slice(dot + 1) : ''
  const suffix = Math.random().toString(36).slice(2, 8)
  const publicId = ext ? `${base}-${suffix}.${ext}` : `${base}-${suffix}`

  const result = await new Promise<UploadApiResponse>((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder: 'chisom/docs',
        resource_type: 'raw',
        public_id: publicId,
      },
      (err, res) => {
        if (err || !res) reject(err ?? new Error('Cloudinary returned no result'))
        else resolve(res)
      },
    )
    Readable.from(buffer).pipe(stream)
  })

  // Add fl_attachment so the browser downloads the file instead of viewing it inline.
  // The HTML `download` attribute is ignored cross-origin, so we make the server send
  // Content-Disposition: attachment via Cloudinary's transformation flag.
  return result.secure_url.replace(/\/upload\//, '/upload/fl_attachment/')
}
