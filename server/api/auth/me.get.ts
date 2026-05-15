export default defineEventHandler(async (event) => {
  const session = await getUserSession(event)
  if (!session?.user?.isAdmin) {
    throw createError({ statusCode: 401, statusMessage: 'Unauthorized' })
  }
  return session.user
})
