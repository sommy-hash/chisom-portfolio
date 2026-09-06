import { z } from 'zod'
import { prisma } from '~/server/utils/prisma'
import { safeAssetUrl, lenientUrl, orderField, parseBody } from '~/server/utils/validators'

const schema = z.object({
  image: safeAssetUrl,
  name: z.string().min(1).max(200),
  tags: z.array(z.string().max(100)).max(20),
  categories: z.array(z.string().max(100)).max(20),
  description: z.string().min(1).max(2000),
  href: lenientUrl.default('#'),
  order: orderField.default(0),
  featured: z.boolean().default(true),
})

export default defineEventHandler(async (event) => {
  await requireAdmin(event)
  const data = parseBody(schema, await readBody(event))
  const project = await prisma.project.create({ data })
  return project
})
