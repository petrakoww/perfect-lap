import { Types } from 'mongoose'
import { UserRoles } from '../../enums/common.js'

export default interface IUser<T = Types.ObjectId> {
  _id: T
  email: string
  password: string
  role: keyof typeof UserRoles
  createdAt: number
  updatedAt?: number
}
