import { prisma } from '~/server/utils/prisma'

export default defineEventHandler(async () => {
  return prisma.review.findMany({ orderBy: { order: 'asc' } })
})
