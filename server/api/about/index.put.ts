import { z } from 'zod'
import { prisma } from '~/server/utils/prisma'
import { sanitizeRichText } from '~/server/utils/sanitize'

const schema = z.object({
  statusText: z.string().max(200).optional(),
  headline: z.string().max(300).optional(),
  paragraphs: z.array(z.string().max(2000).transform(sanitizeRichText)).max(20).optional(),
  sectionTitle: z.string().max(300).optional(),
  items: z.array(z.string().max(500)).max(20).optional(),
})

export default defineEventHandler(async (event) => {
  await requireAdmin(event)
  const data = schema.parse(await readBody(event))
  const existing = await prisma.aboutContent.findFirst()
  if (!existing) throw createError({ statusCode: 404, statusMessage: 'About content not found' })
  return prisma.aboutContent.update({ where: { id: existing.id }, data })
})
