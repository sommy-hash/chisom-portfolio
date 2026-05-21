import { v2 as cloudinary } from 'cloudinary'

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

export async function uploadImage(buffer: Buffer, mimeType: string): Promise<string> {
  configure()
  const dataUri = `data:${mimeType};base64,${buffer.toString('base64')}`

  const result = await cloudinary.uploader.upload(dataUri, {
    folder: 'chisom',
    resource_type: 'image',
    allowed_formats: ['jpg', 'jpeg', 'png', 'webp', 'gif'],
  })

  return result.secure_url
}

export async function uploadDocument(
  buffer: Buffer,
  mimeType: string,
  filename: string,
): Promise<string> {
  configure()
  const dataUri = `data:${mimeType};base64,${buffer.toString('base64')}`

  // For raw uploads, Cloudinary uses public_id verbatim (extension included)
  // as the URL path, so we set it explicitly with a unique suffix.
  const dot = filename.lastIndexOf('.')
  const base = dot > 0 ? filename.slice(0, dot) : filename
  const ext = dot > 0 ? filename.slice(dot + 1) : ''
  const suffix = Math.random().toString(36).slice(2, 8)
  const publicId = ext ? `${base}-${suffix}.${ext}` : `${base}-${suffix}`

  const result = await cloudinary.uploader.upload(dataUri, {
    folder: 'chisom/docs',
    resource_type: 'raw',
    public_id: publicId,
  })

  return result.secure_url
}
