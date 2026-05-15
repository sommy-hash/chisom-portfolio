import { prisma } from '~/server/utils/prisma'

export default defineEventHandler(async () => {
  return prisma.fAQ.findMany({ orderBy: { order: 'asc' } })
})
