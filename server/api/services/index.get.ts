import { prisma } from '~/server/utils/prisma'

export default defineEventHandler(async () => {
  return prisma.service.findMany({ orderBy: { order: 'asc' } })
})
