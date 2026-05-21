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

  const result = await cloudinary.uploader.upload(dataUri, {
    folder: 'chisom/docs',
    resource_type: 'raw',
    use_filename: true,
    unique_filename: true,
    filename_override: filename,
  })

  return result.secure_url
}
