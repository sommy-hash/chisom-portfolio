import { prisma } from '~/server/utils/prisma'

export default defineEventHandler(async () => {
  const about = await prisma.aboutContent.findFirst()
  if (!about) throw createError({ statusCode: 404, statusMessage: 'About content not found' })
  return about
})
