import { randomBytes } from 'node:crypto'
import bcrypt from 'bcryptjs'
import { prisma } from '~/server/utils/prisma'
import { isAllowedAdmin } from '~/server/utils/admin-allowlist'

// Google OAuth login for the admin panel. The first hit (no ?code) redirects
// to Google's consent screen; Google then calls back here with a code that
// nuxt-auth-utils exchanges for the user's profile before invoking onSuccess.
export default defineOAuthGoogleEventHandler({
  config: {
    scope: ['email', 'profile'],
  },
  async onSuccess(event, { user }) {
    const email = (user.email as string | undefined)?.toLowerCase().trim()
    // Google sends email_verified as a boolean; guard against the string form too.
    const emailVerified = user.email_verified === true || user.email_verified === 'true'

    if (!email || !emailVerified || !isAllowedAdmin(email)) {
      return sendRedirect(event, '/admin/login?error=unauthorized')
    }

    // Map the Google identity onto an AdminUser row so the existing
    // sessionVersion revocation machinery (see requireAdmin) keeps working.
    // OAuth accounts get an unusable random password hash — they can never
    // sign in through the password form, only through Google.
    const name = (user.name as string | undefined)?.trim() || email.split('@')[0]
    const admin = await prisma.adminUser.upsert({
      where: { email },
      update: { name },
      create: {
        email,
        name,
        passwordHash: await bcrypt.hash(randomBytes(32).toString('hex'), 12),
      },
    })

    await setUserSession(event, {
      user: {
        id: admin.id,
        email: admin.email,
        name: admin.name,
        isAdmin: true,
        sessionVersion: admin.sessionVersion,
      },
    })

    return sendRedirect(event, '/admin')
  },
  onError(event, error) {
    console.error('[auth] Google OAuth error:', error)
    return sendRedirect(event, '/admin/login?error=oauth')
  },
})
