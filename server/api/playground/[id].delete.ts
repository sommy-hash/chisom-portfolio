import { prisma } from '~/server/utils/prisma'

export default defineEventHandler(async (event) => {
  await requireAdmin(event)
  const id = getRouterParam(event, 'id')!
  await prisma.playgroundImage.delete({ where: { id } })
  return { ok: true }
})
