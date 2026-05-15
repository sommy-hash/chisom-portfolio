import { z } from 'zod'
import { prisma } from '~/server/utils/prisma'

const schema = z.object({
  src: z.string().min(1).optional(),
  label: z.string().min(1).optional(),
  order: z.number().int().optional(),
})

export default defineEventHandler(async (event) => {
  await requireAdmin(event)
  const id = getRouterParam(event, 'id')!
  const data = schema.parse(await readBody(event))
  return prisma.playgroundImage.update({ where: { id }, data })
})
