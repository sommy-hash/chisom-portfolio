import { prisma } from '~/server/utils/prisma'

export default defineEventHandler(async () => {
  return prisma.playgroundImage.findMany({ orderBy: { order: 'asc' } })
})
