import { prisma } from '~/server/utils/prisma'

export default defineEventHandler(async (event) => {
  const id = getRouterParam(event, 'id')!
  const faq = await prisma.fAQ.findUnique({ where: { id } })
  if (!faq) throw createError({ statusCode: 404, statusMessage: 'FAQ not found' })
  return faq
})
