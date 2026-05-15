import { z } from 'zod'
import { prisma } from '~/server/utils/prisma'

const schema = z.object({
  title: z.string().min(1).optional(),
  description: z.string().min(1).optional(),
  image: z.string().optional(),
  order: z.number().int().optional(),
})

export default defineEventHandler(async (event) => {
  await requireAdmin(event)
  const id = getRouterParam(event, 'id')!
  const data = schema.parse(await readBody(event))
  return prisma.service.update({ where: { id }, data })
})
