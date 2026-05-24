import { z } from 'zod'
import { prisma } from '~/server/utils/prisma'
import { requireObjectId, safeAssetUrl, safeOptionalUrl } from '~/server/utils/validators'

const schema = z.object({
  src: safeAssetUrl.optional(),
  label: z.string().min(1).max(200).optional(),
  href: safeOptionalUrl,
  order: z.number().int().optional(),
})

export default defineEventHandler(async (event) => {
  await requireAdmin(event)
  const id = requireObjectId(getRouterParam(event, 'id'))
  const data = schema.parse(await readBody(event))
  return prisma.playgroundImage.update({ where: { id }, data })
})
