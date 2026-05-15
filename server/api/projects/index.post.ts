import { z } from 'zod'
import { prisma } from '~/server/utils/prisma'
import { safeUrl } from '~/server/utils/validators'

const schema = z.object({
  image: z.string().min(1).max(500),
  name: z.string().min(1).max(200),
  tags: z.array(z.string().max(100)).max(20),
  categories: z.array(z.string().max(100)).max(20),
  description: z.string().min(1).max(2000),
  href: safeUrl.pipe(z.string().max(500)).default('#'),
  order: z.number().int().default(0),
  featured: z.boolean().default(true),
})

export default defineEventHandler(async (event) => {
  await requireAdmin(event)
  const data = schema.parse(await readBody(event))
  const project = await prisma.project.create({ data })
  return project
})
