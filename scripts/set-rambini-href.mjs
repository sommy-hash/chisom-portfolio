// One-off: point the Rambini project card at its case-study page.
// Run: node --env-file=.env scripts/set-rambini-href.mjs
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

const res = await prisma.project.updateMany({
  where: { name: 'Rambini' },
  data: { href: '/case-study/rambini' },
})

console.log(`Updated ${res.count} project(s) named "Rambini" -> href '/case-study/rambini'`)

await prisma.$disconnect()
