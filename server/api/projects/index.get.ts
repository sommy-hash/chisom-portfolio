import { prisma } from '~/server/utils/prisma'

export default defineEventHandler(async (event) => {
  const query = getQuery(event)
  const featuredOnly = query.featured === 'true'

  const projects = await prisma.project.findMany({
    where: featuredOnly ? { featured: true } : undefined,
    orderBy: { order: 'asc' },
  })

  return projects
})
