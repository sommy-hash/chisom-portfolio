import { z } from 'zod'
import { prisma } from '~/server/utils/prisma'
import { objectId } from '~/server/utils/validators'

const schema = z.object({ ids: z.array(objectId).max(500) })

export default defineEventHandler(async (event) => {
  await requireAdmin(event)
  const { ids } = schema.parse(await readBody(event))
  await prisma.$transaction(
    ids.map((id, index) => prisma.playgroundImage.update({ where: { id }, data: { order: index } })),
  )
  return { ok: true }
})
