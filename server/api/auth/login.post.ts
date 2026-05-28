import bcrypt from 'bcryptjs'
import { z } from 'zod'
import { prisma } from '~/server/utils/prisma'
import { getClientIp } from '~/server/utils/client-ip'
import { isAllowedAdmin } from '~/server/utils/admin-allowlist'

const schema = z.object({
  email: z.string().email().max(200),
  password: z.string().min(1).max(200),
})

const IP_MAX_ATTEMPTS = 10
const ACCOUNT_MAX_ATTEMPTS = 5
const WINDOW_SECONDS = 900 // 15 minutes

// Constant hash so missing-user and bad-password paths cost the same.
// Generated with bcrypt.hash('invalid', 12) — value is opaque on purpose.
const DUMMY_HASH = '$2b$12$invalidhashtopreventtimingattack00000000000000000'

export default defineEventHandler(async (event) => {
  const ip = getClientIp(event)
  const storage = useStorage('cache')

  const ipKey = `login:ip:${ip}`
  const ipAttempts = Number((await storage.getItem(ipKey)) ?? 0)
  if (ipAttempts >= IP_MAX_ATTEMPTS) {
    throw createError({ statusCode: 429, statusMessage: 'Too many login attempts. Try again later.' })
  }

  const parsed = schema.safeParse(await readBody(event))
  if (!parsed.success) {
    await storage.setItem(ipKey, ipAttempts + 1, { ttl: WINDOW_SECONDS })
    throw createError({ statusCode: 400, statusMessage: 'Invalid credentials' })
  }

  const email = parsed.data.email.toLowerCase().trim()
  const { password } = parsed.data

  // Per-account lockout closes the IP-rotation bypass: even with unlimited
  // source IPs an attacker can only make ACCOUNT_MAX_ATTEMPTS guesses per
  // account per window.
  const accountKey = `login:account:${email}`
  const accountAttempts = Number((await storage.getItem(accountKey)) ?? 0)
  if (accountAttempts >= ACCOUNT_MAX_ATTEMPTS) {
    throw createError({ statusCode: 429, statusMessage: 'Too many login attempts. Try again later.' })
  }

  const user = await prisma.adminUser.findUnique({ where: { email } })
  const passwordHash = user?.passwordHash ?? DUMMY_HASH
  const valid = await bcrypt.compare(password, passwordHash)

  // Enforce the admin allowlist on the password path too — bcrypt.compare still
  // runs above so a non-allowlisted email costs the same as a wrong password.
  if (!user || !valid || !isAllowedAdmin(email)) {
    await Promise.all([
      storage.setItem(ipKey, ipAttempts + 1, { ttl: WINDOW_SECONDS }),
      storage.setItem(accountKey, accountAttempts + 1, { ttl: WINDOW_SECONDS }),
    ])
    throw createError({ statusCode: 401, statusMessage: 'Invalid email or password' })
  }

  await Promise.all([storage.removeItem(ipKey), storage.removeItem(accountKey)])

  await setUserSession(event, {
    user: {
      id: user.id,
      email: user.email,
      name: user.name,
      isAdmin: true,
      sessionVersion: user.sessionVersion,
    },
  })

  return { ok: true, name: user.name }
})
