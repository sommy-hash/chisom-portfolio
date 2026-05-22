export default defineEventHandler(async (event) => {
  // requireAdmin verifies the cookie's sessionVersion matches the user's
  // current sessionVersion, so a stolen token is invalidated by any password
  // change or explicit revocation.
  const user = await requireAdmin(event)
  return user
})
