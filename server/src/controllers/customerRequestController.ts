import { NextFunction, Request, Response } from 'express'
import { CustomerRequest } from '../models/customerRequest.js'

export const postCustomerRequest = async (
  req: Request<any>,
  res: Response<any>,
  next: NextFunction
) => {
  try {
    // todo add validator
    const customerRequest = await CustomerRequest.create(req.body)
    if (!customerRequest) {
      return res.status(500).json({ actionResult: 'failed' })
    }

    return res.status(200).json({ actionResult: 'success' })
  } catch (e: any) {
    next(e)
  }
}
