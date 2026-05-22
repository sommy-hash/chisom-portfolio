import { z } from 'zod'
import { prisma } from '~/server/utils/prisma'
import { sanitizeRichText } from '~/server/utils/sanitize'
import { requireObjectId, safeAssetUrl } from '~/server/utils/validators'

const schema = z.object({
  text: z.string().min(1).max(5000).transform(sanitizeRichText).optional(),
  name: z.string().min(1).max(200).optional(),
  role: z.string().min(1).max(200).optional(),
  company: z.string().min(1).max(200).optional(),
  avatar: safeAssetUrl.optional(),
  col: z.enum(['left', 'right']).optional(),
  order: z.number().int().optional(),
})

export default defineEventHandler(async (event) => {
  await requireAdmin(event)
  const id = requireObjectId(getRouterParam(event, 'id'))
  const data = schema.parse(await readBody(event))
  return prisma.review.update({ where: { id }, data })
})
