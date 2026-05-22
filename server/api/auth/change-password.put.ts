import bcrypt from 'bcryptjs'
import { z } from 'zod'
import { prisma } from '~/server/utils/prisma'

const schema = z.object({
  currentPassword: z.string().min(1),
  newPassword: z.string().min(12).max(200),
})

export default defineEventHandler(async (event) => {
  const adminUser = await requireAdmin(event)
  const parsed = schema.safeParse(await readBody(event))
  if (!parsed.success) {
    throw createError({ statusCode: 400, statusMessage: 'Password must be at least 12 characters' })
  }
  const { currentPassword, newPassword } = parsed.data

  if (currentPassword === newPassword) {
    throw createError({ statusCode: 400, statusMessage: 'New password must differ from current password' })
  }

  const user = await prisma.adminUser.findUnique({ where: { id: adminUser.id } })
  if (!user) throw createError({ statusCode: 404, statusMessage: 'User not found' })

  const valid = await bcrypt.compare(currentPassword, user.passwordHash)
  if (!valid) throw createError({ statusCode: 401, statusMessage: 'Current password is incorrect' })

  const passwordHash = await bcrypt.hash(newPassword, 12)
  const updated = await prisma.adminUser.update({
    where: { id: user.id },
    data: { passwordHash, sessionVersion: { increment: 1 } },
  })

  // Re-mint the cookie so the caller stays logged in with a token bound
  // to the new sessionVersion; every other outstanding session is invalidated.
  await setUserSession(event, {
    user: {
      id: updated.id,
      email: updated.email,
      name: updated.name,
      isAdmin: true,
      sessionVersion: updated.sessionVersion,
    },
  })

  return { ok: true }
})
