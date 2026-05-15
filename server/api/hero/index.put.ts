import { z } from 'zod'
import { prisma } from '~/server/utils/prisma'
import { sanitizeRichText } from '~/server/utils/sanitize'
import { safeOptionalUrl } from '~/server/utils/validators'

const schema = z.object({
  headline: z.string().min(1).max(300).optional(),
  subheadline: z.string().min(1).max(2000).transform(sanitizeRichText).optional(),
  ctaLabel: z.string().min(1).max(100).optional(),
  ctaLink: safeOptionalUrl,
  emailLabel: z.string().min(1).max(100).optional(),
  email: z.string().email().max(200).optional(),
})

export default defineEventHandler(async (event) => {
  await requireAdmin(event)
  const data = schema.parse(await readBody(event))
  const existing = await prisma.heroContent.findFirst()
  if (!existing) throw createError({ statusCode: 404, statusMessage: 'Hero content not found' })
  return prisma.heroContent.update({ where: { id: existing.id }, data })
})
