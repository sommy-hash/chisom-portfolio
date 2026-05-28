// The complete set of email addresses permitted into the admin panel,
// regardless of login method (Google OAuth or password). Adding or removing an
// admin is a deliberate code change — there is no self-service account creation.
const ADMIN_EMAILS = new Set([
  'sommyeke@gmail.com',
  'lucasadomi@gmail.com',
])

export function isAllowedAdmin(email: string | null | undefined): boolean {
  if (!email) return false
  return ADMIN_EMAILS.has(email.toLowerCase().trim())
}
