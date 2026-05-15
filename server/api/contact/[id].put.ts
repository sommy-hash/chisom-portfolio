import { z } from 'zod'
import { prisma } from '~/server/utils/prisma'
import { safeOptionalUrl } from '~/server/utils/validators'

const schema = z.object({
  label: z.string().min(1).max(100).optional(),
  value: z.string().min(1).max(500).optional(),
  href: safeOptionalUrl,
  external: z.boolean().optional(),
  download: z.boolean().optional(),
  iconName: z.string().max(50).optional(),
  order: z.number().int().optional(),
})

export default defineEventHandler(async (event) => {
  await requireAdmin(event)
  const id = getRouterParam(event, 'id')!
  const data = schema.parse(await readBody(event))
  return prisma.contactLink.update({ where: { id }, data })
})
