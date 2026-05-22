import { z } from 'zod'
import { prisma } from '~/server/utils/prisma'
import { safeUrl, validateDownloadHref } from '~/server/utils/validators'

const schema = z.object({
  label: z.string().min(1).max(100),
  value: z.string().min(1).max(500),
  href: safeUrl.pipe(z.string().max(500)),
  external: z.boolean().default(false),
  download: z.boolean().default(false),
  iconName: z.string().min(1).max(50).regex(/^[a-z0-9-]+$/i, 'Invalid icon name'),
  order: z.number().int().default(0),
}).superRefine((val, ctx) => {
  // A `download` link is rendered to public visitors as a forced download;
  // pin it to our Cloudinary docs folder so a compromised admin can't ship
  // arbitrary executable-bearing files to visitors.
  if (val.download && !validateDownloadHref(val.href) && !val.href.startsWith('/')) {
    ctx.addIssue({
      code: 'custom',
      path: ['href'],
      message: 'Download links must point to a same-origin path or our Cloudinary docs folder',
    })
  }
})

export default defineEventHandler(async (event) => {
  await requireAdmin(event)
  const data = schema.parse(await readBody(event))
  return prisma.contactLink.create({ data })
})
