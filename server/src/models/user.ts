import { model, Schema } from 'mongoose'
import IUser from '../types/models/IUser.js'
import dayjs from 'dayjs'
import { UserRoles } from '../enums/common.js'

const userSchema = new Schema<IUser>(
  {
    email: {
      type: String,
      required: true,
      unique: true,
      index: { name: '_email_' }
    },
    password: {
      type: String,
      required: true
    },
    role: {
      type: String,
      enum: Object.values(UserRoles),
      default: UserRoles.user
    },
    createdAt: { type: Number },
    updatedAt: { type: Number }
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

export const User = model<IUser>('User', userSchema)
