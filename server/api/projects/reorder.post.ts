import { z } from 'zod'
import { prisma } from '~/server/utils/prisma'

const schema = z.object({
  ids: z.array(z.string()).max(500),
})

export default defineEventHandler(async (event) => {
  await requireAdmin(event)
  const { ids } = schema.parse(await readBody(event))

  await Promise.all(
    ids.map((id, index) => prisma.project.update({ where: { id }, data: { order: index } }))
  )

  return { ok: true }
})
