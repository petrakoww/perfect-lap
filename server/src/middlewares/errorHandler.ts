import { Request, Response, NextFunction } from 'express'
import { validationResult } from 'express-validator'
import { internalErrors } from '../constants/errorStatuses.js'

export const errorHandler = (
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction
) => {
  console.error(err)

  res.status(500).json({
    error: internalErrors.SERVER_ERROR
  })
}

export const notFoundHandler = (_req: Request, res: Response) => {
  res.status(404).json({
    error: internalErrors.NOT_FOUND
  })
}

export const badRequestMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const errors = validationResult(req)
  if (!errors.isEmpty()) {
    return res.status(400).json({
      actionResult: errors.array()[0]?.msg || internalErrors.BAD_REQUEST
    })
  }
  next()
}
