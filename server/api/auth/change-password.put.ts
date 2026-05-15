import bcrypt from 'bcryptjs'
import { z } from 'zod'
import { prisma } from '~/server/utils/prisma'

const schema = z.object({
  currentPassword: z.string().min(1),
  newPassword: z.string().min(8),
})

export default defineEventHandler(async (event) => {
  const adminUser = await requireAdmin(event)
  const { currentPassword, newPassword } = schema.parse(await readBody(event))

  const user = await prisma.adminUser.findUnique({ where: { id: adminUser.id } })
  if (!user) throw createError({ statusCode: 404, statusMessage: 'User not found' })

  const valid = await bcrypt.compare(currentPassword, user.passwordHash)
  if (!valid) throw createError({ statusCode: 401, statusMessage: 'Current password is incorrect' })

  const passwordHash = await bcrypt.hash(newPassword, 12)
  await prisma.adminUser.update({ where: { id: user.id }, data: { passwordHash } })

  return { ok: true }
})
