import { prisma } from '~/server/utils/prisma'

export default defineEventHandler(async () => {
  return prisma.contactLink.findMany({ orderBy: { order: 'asc' } })
})
