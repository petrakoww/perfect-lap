import { Types } from 'mongoose'
import { CustomerEnumType } from '../../enums/common.js'

export default interface ICustomerRequest<T = Types.ObjectId> {
  _id: T
  email: string
  phone?: string
  service: keyof typeof CustomerEnumType
  message: string
  responded: boolean
  createdAt: number
  updatedAt?: number
}
