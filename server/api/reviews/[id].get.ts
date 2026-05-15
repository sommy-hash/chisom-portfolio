import { prisma } from '~/server/utils/prisma'

export default defineEventHandler(async (event) => {
  const id = getRouterParam(event, 'id')!
  const review = await prisma.review.findUnique({ where: { id } })
  if (!review) throw createError({ statusCode: 404, statusMessage: 'Review not found' })
  return review
})
