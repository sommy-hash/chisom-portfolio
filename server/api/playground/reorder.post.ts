import { z } from 'zod'
import { prisma } from '~/server/utils/prisma'

export default defineEventHandler(async (event) => {
  await requireAdmin(event)
  const { ids } = z.object({ ids: z.array(z.string()).max(500) }).parse(await readBody(event))
  await Promise.all(ids.map((id, index) => prisma.playgroundImage.update({ where: { id }, data: { order: index } })))
  return { ok: true }
})
