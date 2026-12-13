import { NextFunction, Request, Response } from 'express'
import { CustomerRequest } from '../models/customerRequest.js'

export const postCustomerRequest = async (
  req: Request<any>,
  res: Response<{ actionResult: 'success' | 'failed' }>,
  next: NextFunction
) => {
  try {
    const customerRequest = await CustomerRequest.create(req.body)
    if (!customerRequest) {
      return res.status(500).json({ actionResult: 'failed' })
    }

    return res.status(200).json({ actionResult: 'success' })
  } catch (e: any) {
    next(e)
  }
}
