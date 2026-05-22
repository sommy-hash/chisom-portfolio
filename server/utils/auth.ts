import type { H3Event } from 'h3'
import { prisma } from '~/server/utils/prisma'

export type AdminSessionUser = {
  id: string
  email: string
  name: string
  isAdmin: true
  sessionVersion: number
}

export async function requireAdmin(event: H3Event): Promise<AdminSessionUser> {
  const session = await getUserSession(event)
  const user = session?.user as Partial<AdminSessionUser> | undefined
  if (!user?.isAdmin || !user.id) {
    throw createError({ statusCode: 401, statusMessage: 'Unauthorized' })
  }

  // Bind the session to the user's current sessionVersion. Any password
  // change or explicit revocation increments the version, immediately
  // invalidating every outstanding cookie.
  const current = await prisma.adminUser.findUnique({
    where: { id: user.id },
    select: { sessionVersion: true },
  })
  if (!current || current.sessionVersion !== user.sessionVersion) {
    await clearUserSession(event)
    throw createError({ statusCode: 401, statusMessage: 'Session expired' })
  }

  return user as AdminSessionUser
}
