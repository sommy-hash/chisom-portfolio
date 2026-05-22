import { prisma } from '~/server/utils/prisma'
import { requireObjectId } from '~/server/utils/validators'

export default defineEventHandler(async (event) => {
  await requireAdmin(event)
  const id = requireObjectId(getRouterParam(event, 'id'))
  await prisma.service.delete({ where: { id } })
  return { ok: true }
})
