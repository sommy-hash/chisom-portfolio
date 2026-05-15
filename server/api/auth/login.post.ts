import bcrypt from 'bcryptjs'
import { z } from 'zod'
import { prisma } from '~/server/utils/prisma'

const schema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
})

const MAX_ATTEMPTS = 5
const WINDOW_SECONDS = 900 // 15 minutes

export default defineEventHandler(async (event) => {
  const ip = (getHeader(event, 'x-forwarded-for') ?? getHeader(event, 'x-real-ip') ?? 'unknown')
    .split(',')[0]
    .trim()

  const storage = useStorage('cache')
  const rateLimitKey = `login:${ip}`
  const attempts = Number(await storage.getItem(rateLimitKey) ?? 0)

  if (attempts >= MAX_ATTEMPTS) {
    throw createError({ statusCode: 429, statusMessage: 'Too many login attempts. Try again later.' })
  }

  const body = await readBody(event)
  const parsed = schema.safeParse(body)

  if (!parsed.success) {
    throw createError({ statusCode: 400, statusMessage: 'Invalid credentials' })
  }

  const { email, password } = parsed.data

  const user = await prisma.adminUser.findUnique({ where: { email } })
  const passwordHash = user?.passwordHash ?? '$2b$12$invalidhashtopreventtimingattack00000000000000000'
  const valid = user ? await bcrypt.compare(password, passwordHash) : false

  if (!user || !valid) {
    await storage.setItem(rateLimitKey, attempts + 1, { ttl: WINDOW_SECONDS })
    throw createError({ statusCode: 401, statusMessage: 'Invalid email or password' })
  }

  await storage.removeItem(rateLimitKey)

  await setUserSession(event, {
    user: {
      id: user.id,
      email: user.email,
      name: user.name,
      isAdmin: true,
    },
  })

  return { ok: true, name: user.name }
})
