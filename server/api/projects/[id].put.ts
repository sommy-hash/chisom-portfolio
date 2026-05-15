import { z } from 'zod'
import { prisma } from '~/server/utils/prisma'
import { safeOptionalUrl } from '~/server/utils/validators'

const schema = z.object({
  image: z.string().min(1).max(500).optional(),
  name: z.string().min(1).max(200).optional(),
  tags: z.array(z.string().max(100)).max(20).optional(),
  categories: z.array(z.string().max(100)).max(20).optional(),
  description: z.string().min(1).max(2000).optional(),
  href: safeOptionalUrl,
  order: z.number().int().optional(),
  featured: z.boolean().optional(),
})

export default defineEventHandler(async (event) => {
  await requireAdmin(event)
  const id = getRouterParam(event, 'id')!
  const data = schema.parse(await readBody(event))
  const project = await prisma.project.update({ where: { id }, data })
  return project
})
