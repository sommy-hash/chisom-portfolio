import { z } from 'zod'
import { prisma } from '~/server/utils/prisma'
import { requireObjectId, safeAssetUrl } from '~/server/utils/validators'

const schema = z.object({
  title: z.string().min(1).max(200).optional(),
  description: z.string().min(1).max(2000).optional(),
  image: safeAssetUrl.optional(),
  order: z.number().int().optional(),
})

export default defineEventHandler(async (event) => {
  await requireAdmin(event)
  const id = requireObjectId(getRouterParam(event, 'id'))
  const data = schema.parse(await readBody(event))
  return prisma.service.update({ where: { id }, data })
})
