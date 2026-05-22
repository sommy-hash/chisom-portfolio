import { z } from 'zod'
import { prisma } from '~/server/utils/prisma'
import { sanitizeRichText } from '~/server/utils/sanitize'
import { safeAssetUrl } from '~/server/utils/validators'

const schema = z.object({
  text: z.string().min(1).max(5000).transform(sanitizeRichText),
  name: z.string().min(1).max(200),
  role: z.string().min(1).max(200),
  company: z.string().min(1).max(200),
  avatar: safeAssetUrl,
  col: z.enum(['left', 'right']).default('left'),
  order: z.number().int().default(0),
})

export default defineEventHandler(async (event) => {
  await requireAdmin(event)
  const data = schema.parse(await readBody(event))
  return prisma.review.create({ data })
})
