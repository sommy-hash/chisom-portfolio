import { z } from 'zod'
import { prisma } from '~/server/utils/prisma'

const schema = z.object({
  src: z.string().min(1),
  label: z.string().min(1),
  order: z.number().int().default(0),
})

export default defineEventHandler(async (event) => {
  await requireAdmin(event)
  const data = schema.parse(await readBody(event))
  return prisma.playgroundImage.create({ data })
})
