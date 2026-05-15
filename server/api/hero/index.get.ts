import { prisma } from '~/server/utils/prisma'

export default defineEventHandler(async () => {
  const hero = await prisma.heroContent.findFirst()
  if (!hero) throw createError({ statusCode: 404, statusMessage: 'Hero content not found' })
  return hero
})
