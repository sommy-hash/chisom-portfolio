import { prisma } from '~/server/utils/prisma'
import { requireObjectId } from '~/server/utils/validators'

export default defineEventHandler(async (event) => {
  const id = requireObjectId(getRouterParam(event, 'id'))
  const faq = await prisma.fAQ.findUnique({ where: { id } })
  if (!faq) throw createError({ statusCode: 404, statusMessage: 'FAQ not found' })
  return faq
})
