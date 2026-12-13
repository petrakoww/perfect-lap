import { NextFunction, Request, Response } from 'express'
// import { internalErrors } from '~constants/errorStatuses.js'
// import {
//   allowedHostsToUrlMapping,
//   defaultAllowedHosts,
//   localHost
// } from '~constants/urls.js'
//
// const cors =
//   (allowedHosts?: Set<string>) =>
//   async (req: Request, res: Response, next: NextFunction) => {
//     if (process.env.NODE_ENV === 'development') {
//       res.setHeader('Access-Control-Allow-Origin', '*')
//       return next()
//     }
//
//     try {
//       const referer = req.get('Referer')
//
//       const hostname = referer ? new URL(referer).hostname : req.hostname
//
//       if (!hostname) {
//         return res.status(403).json({ actionResult: internalErrors.FORBIDDEN })
//       }
//
//       if (!allowedHosts && !defaultAllowedHosts.has(hostname)) {
//         return res.status(403).json({ actionResult: internalErrors.FORBIDDEN })
//       }
//
//       if (allowedHosts && !allowedHosts.has(hostname)) {
//         return res.status(403).json({ actionResult: internalErrors.FORBIDDEN })
//       }
//
//       res.setHeader(
//         'Access-Control-Allow-Origin',
//         allowedHostsToUrlMapping[hostname]
//       )
//
//       next()
//     } catch (e: any) {
//       next(e)
//     }
//   }
//
// export const localHostCorsMiddleware = async (
//   req: Request,
//   res: Response,
//   next: NextFunction
// ) => {
//   if (process.env.NODE_ENV === 'development') {
//     res.setHeader('Access-Control-Allow-Origin', '*')
//     return next()
//   }
//
//   try {
//     const referer = req.get('Referer')
//
//     const hostname = referer ? new URL(referer).hostname : req.hostname
//
//     console.info('>>>>', referer, hostname, localHost)
//
//     if (!hostname || localHost !== hostname) {
//       return res.status(403).json({ actionResult: internalErrors.FORBIDDEN })
//     }
//
//     res.setHeader('Access-Control-Allow-Origin', `*`)
//
//     next()
//   } catch (e: any) {
//     next(e)
//   }
// }
//
export const allowAllCorsMiddleware = async (
  _req: Request,
  res: Response,
  next: NextFunction
) => {
  res.setHeader('Access-Control-Allow-Origin', '*')
  next()
}

const allowedOrigins = new Set(
  (process.env.CLIENT_URLS ?? '')
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean)
)

const cors =
  (origins: Set<string> = allowedOrigins) =>
  (req: Request, res: Response, next: NextFunction) => {
    const origin = req.get('Origin')

    // Responses can differ depending on request Origin.
    res.vary('Origin')

    // No Origin means this is not a browser CORS request.
    // Authentication and authorization must be handled separately.
    if (!origin) {
      return next()
    }

    if (!origins.has(origin)) {
      return res.status(403).json({
        error: 'Origin not allowed'
      })
    }

    res.setHeader('Access-Control-Allow-Origin', origin)

    res.setHeader(
      'Access-Control-Allow-Methods',
      'GET, POST, PUT, PATCH, DELETE, OPTIONS'
    )

    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization')

    res.setHeader('Access-Control-Max-Age', '600')

    if (req.method === 'OPTIONS') {
      return res.sendStatus(204)
    }

    next()
  }

export default cors
