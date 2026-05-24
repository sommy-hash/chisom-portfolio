import { z } from 'zod'
import { prisma } from '~/server/utils/prisma'
import { safeAssetUrl, safeOptionalUrl } from '~/server/utils/validators'

const schema = z.object({
  src: safeAssetUrl,
  label: z.string().min(1).max(200),
  href: safeOptionalUrl,
  order: z.number().int().default(0),
})

export default defineEventHandler(async (event) => {
  await requireAdmin(event)
  const data = schema.parse(await readBody(event))
  return prisma.playgroundImage.create({ data })
})
