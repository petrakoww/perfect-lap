import rateLimit from 'express-rate-limit'

const devLimit = process.env.NODE_ENV === 'development' ? 10000 : undefined

export const apiRateLimiter = rateLimit({
  windowMs: 60 * 1000,
  limit: devLimit || 360,
  standardHeaders: 'draft-8',
  legacyHeaders: false
})

export const customerRequestLimiter = rateLimit({
  windowMs: 60 * 1000,
  limit: devLimit || 5,
  standardHeaders: 'draft-8',
  legacyHeaders: false
})

export const staticsRateLimiter = rateLimit({
  windowMs: 60 * 1000,
  limit: devLimit || 360,
  standardHeaders: 'draft-8',
  legacyHeaders: false
})

export const adminPanelRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: devLimit || 360,
  standardHeaders: 'draft-8',
  legacyHeaders: false
})
