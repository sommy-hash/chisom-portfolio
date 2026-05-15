import { prisma } from '~/server/utils/prisma'

export default defineEventHandler(async () => {
  const config = await prisma.siteConfig.findFirst()
  if (!config) throw createError({ statusCode: 404, statusMessage: 'Site config not found' })
  return config
})
