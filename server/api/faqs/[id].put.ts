import { z } from 'zod'
import { prisma } from '~/server/utils/prisma'
import { requireObjectId } from '~/server/utils/validators'

const schema = z.object({
  question: z.string().min(1).max(500).optional(),
  answer: z.string().min(1).max(5000).optional(),
  order: z.number().int().optional(),
})

export default defineEventHandler(async (event) => {
  await requireAdmin(event)
  const id = requireObjectId(getRouterParam(event, 'id'))
  const data = schema.parse(await readBody(event))
  return prisma.fAQ.update({ where: { id }, data })
})
