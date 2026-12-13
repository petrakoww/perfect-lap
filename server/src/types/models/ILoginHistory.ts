import { Types } from 'mongoose'

export type LoginHistoryStatus = 'success' | 'failed'

export default interface ILoginHistory<T = Types.ObjectId> {
  _id: T
  email: string
  ip?: string
  userAgent?: string
  status: LoginHistoryStatus
  createdAt: number
}
