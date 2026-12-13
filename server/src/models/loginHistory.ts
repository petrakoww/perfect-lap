import { model, Schema } from 'mongoose'
import ILoginHistory from '../types/models/ILoginHistory.js'
import dayjs from 'dayjs'
import { LoginHistoryStatus } from '../enums/common.js'

const loginHistorySchema = new Schema<ILoginHistory>(
  {
    email: { type: String, required: true },
    ip: { type: String },
    userAgent: { type: String },
    status: {
      type: String,
      enum: Object.values(LoginHistoryStatus),
      required: true
    },
    createdAt: { type: Number }
  },
  {
    versionKey: false,
    timestamps: {
      createdAt: true,
      updatedAt: false,
      currentTime: () => dayjs().unix()
    }
  }
)

export const LoginHistory = model<ILoginHistory>(
  'LoginHistory',
  loginHistorySchema
)
