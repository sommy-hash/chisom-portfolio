import { z } from 'zod'
import { prisma } from '~/server/utils/prisma'
import { safeUrl } from '~/server/utils/validators'

const schema = z.object({
  label: z.string().min(1).max(100),
  value: z.string().min(1).max(500),
  href: safeUrl.pipe(z.string().max(500)),
  external: z.boolean().default(false),
  download: z.boolean().default(false),
  iconName: z.string().min(1).max(50),
  order: z.number().int().default(0),
})

export default defineEventHandler(async (event) => {
  await requireAdmin(event)
  const data = schema.parse(await readBody(event))
  return prisma.contactLink.create({ data })
})
