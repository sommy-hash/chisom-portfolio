import { z } from 'zod'
import { prisma } from '~/server/utils/prisma'

const schema = z.object({
  availableForWork: z.boolean(),
})

export default defineEventHandler(async (event) => {
  await requireAdmin(event)
  const data = schema.parse(await readBody(event))
  const existing = await prisma.siteConfig.findFirst()
  if (!existing) throw createError({ statusCode: 404, statusMessage: 'Site config not found' })
  return prisma.siteConfig.update({ where: { id: existing.id }, data })
})
