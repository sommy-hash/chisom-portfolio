import { z } from 'zod'
import { prisma } from '~/server/utils/prisma'
import { requireObjectId, safeAssetUrl, lenientUrl, orderField, parseBody } from '~/server/utils/validators'

const schema = z.object({
  image: safeAssetUrl.optional(),
  name: z.string().min(1).max(200).optional(),
  tags: z.array(z.string().max(100)).max(20).optional(),
  categories: z.array(z.string().max(100)).max(20).optional(),
  description: z.string().min(1).max(2000).optional(),
  href: lenientUrl.optional(),
  order: orderField.optional(),
  featured: z.boolean().optional(),
})

export default defineEventHandler(async (event) => {
  await requireAdmin(event)
  const id = requireObjectId(getRouterParam(event, 'id'))
  const data = parseBody(schema, await readBody(event))
  return prisma.project.update({ where: { id }, data })
})
