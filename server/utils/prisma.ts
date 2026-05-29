import { PrismaClient } from '@prisma/client'
import { createError } from 'h3'

declare global {
  // eslint-disable-next-line no-var
  var __prisma: PrismaClient | undefined
}

const baseClient = globalThis.__prisma ?? new PrismaClient()

if (process.env.NODE_ENV !== 'production') {
  globalThis.__prisma = baseClient
}

export const prisma = baseClient.$extends({
  query: {
    $allModels: {
      async $allOperations({ args, query }) {
        try {
          return await query(args)
        } catch (err: unknown) {
          const msg = (err as Error)?.message ?? ''
          // Log the real Prisma error — the client-facing message below is
          // intentionally generic, so without this every DB fault is opaque.
          console.error('[prisma] operation failed:', err)
          const isTimeout = msg.includes('timeout') || msg.includes('Server selection') || msg.includes('ECONNREFUSED')
          throw createError({
            statusCode: isTimeout ? 503 : 500,
            statusMessage: isTimeout ? 'Database unavailable' : 'Database error',
          })
        }
      },
    },
  },
})
