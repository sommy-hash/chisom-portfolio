import { z } from 'zod'
import { prisma } from '~/server/utils/prisma'
import { requireObjectId, safeOptionalUrl, validateDownloadHref } from '~/server/utils/validators'

const schema = z.object({
  label: z.string().min(1).max(100).optional(),
  value: z.string().min(1).max(500).optional(),
  href: safeOptionalUrl,
  external: z.boolean().optional(),
  download: z.boolean().optional(),
  iconName: z.string().max(50).regex(/^[a-z0-9-]+$/i, 'Invalid icon name').optional(),
  order: z.number().int().optional(),
}).superRefine((val, ctx) => {
  if (val.download === true && val.href !== undefined) {
    if (!validateDownloadHref(val.href) && !val.href.startsWith('/')) {
      ctx.addIssue({
        code: 'custom',
        path: ['href'],
        message: 'Download links must point to a same-origin path or our Cloudinary docs folder',
      })
    }
  }
})

export default defineEventHandler(async (event) => {
  await requireAdmin(event)
  const id = requireObjectId(getRouterParam(event, 'id'))
  const body = schema.parse(await readBody(event))

  // If the caller is flipping `download` to true without resetting href,
  // re-validate the existing href against our download policy.
  if (body.download === true && body.href === undefined) {
    const current = await prisma.contactLink.findUnique({ where: { id }, select: { href: true } })
    if (!current) throw createError({ statusCode: 404, statusMessage: 'Contact link not found' })
    if (!validateDownloadHref(current.href) && !current.href.startsWith('/')) {
      throw createError({
        statusCode: 400,
        statusMessage: 'Existing href is not allowed as a download target — update the href first',
      })
    }
  }

  return prisma.contactLink.update({ where: { id }, data: body })
})
