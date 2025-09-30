import { prisma } from './prisma'

interface RateLimitOptions {
  userId: string
  action: string
  limit: number
  windowMs: number
}

export async function checkRateLimit({
  userId,
  action,
  limit,
  windowMs,
}: RateLimitOptions): Promise<{ success: boolean; reset?: number }> {
  const now = new Date()
  const _windowStart = new Date(now.getTime() - windowMs)

  // Find existing rate limit record
  const existingRecord = await prisma.rateLimit.findUnique({
    where: {
      userId_action: {
        userId,
        action,
      },
    },
  })

  // If no record exists or record is expired, create/update
  if (!existingRecord || existingRecord.resetAt < now) {
    await prisma.rateLimit.upsert({
      where: {
        userId_action: {
          userId,
          action,
        },
      },
      update: {
        count: 1,
        resetAt: new Date(now.getTime() + windowMs),
      },
      create: {
        userId,
        action,
        count: 1,
        resetAt: new Date(now.getTime() + windowMs),
      },
    })
    return { success: true }
  }

  // Check if limit exceeded
  if (existingRecord.count >= limit) {
    return {
      success: false,
      reset: existingRecord.resetAt.getTime(),
    }
  }

  // Increment counter
  await prisma.rateLimit.update({
    where: {
      userId_action: {
        userId,
        action,
      },
    },
    data: {
      count: {
        increment: 1,
      },
    },
  })

  return { success: true }
}

export async function getPostRateLimit(userId: string) {
  const maxPosts = parseInt(process.env.MAX_POSTS_PER_DAY || '5')
  return checkRateLimit({
    userId,
    action: 'create_post',
    limit: maxPosts,
    windowMs: 24 * 60 * 60 * 1000, // 24 hours
  })
}

export async function getCommentRateLimit(userId: string) {
  const maxComments = parseInt(process.env.MAX_COMMENTS_PER_HOUR || '10')
  return checkRateLimit({
    userId,
    action: 'create_comment',
    limit: maxComments,
    windowMs: 60 * 60 * 1000, // 1 hour
  })
}