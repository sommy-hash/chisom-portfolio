import { prisma } from '~/server/utils/prisma'
import { requireObjectId } from '~/server/utils/validators'

export default defineEventHandler(async (event) => {
  const id = requireObjectId(getRouterParam(event, 'id'))
  const service = await prisma.service.findUnique({ where: { id } })
  if (!service) throw createError({ statusCode: 404, statusMessage: 'Service not found' })
  return service
})
