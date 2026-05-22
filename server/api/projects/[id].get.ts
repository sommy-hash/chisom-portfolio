import { prisma } from '~/server/utils/prisma'
import { requireObjectId } from '~/server/utils/validators'

export default defineEventHandler(async (event) => {
  const id = requireObjectId(getRouterParam(event, 'id'))
  const project = await prisma.project.findUnique({ where: { id } })
  if (!project) throw createError({ statusCode: 404, statusMessage: 'Project not found' })
  return project
})
