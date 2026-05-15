import { z } from 'zod'
import { prisma } from '~/server/utils/prisma'

const schema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  image: z.string().default('/design.png'),
  order: z.number().int().default(0),
})

export default defineEventHandler(async (event) => {
  await requireAdmin(event)
  const data = schema.parse(await readBody(event))
  return prisma.service.create({ data })
})
