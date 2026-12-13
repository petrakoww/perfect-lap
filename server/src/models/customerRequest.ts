import { model, Schema } from 'mongoose'
import ICustomerRequest from '../types/models/ICustomerRequest.js'
import { CustomerEnumType } from '../enums/common.js'
import dayjs from 'dayjs'

const customerRequestShema = new Schema<ICustomerRequest>(
  {
    name: { type: String, required: true, trim: true, maxlength: 60 },
    phone: { type: String, required: true, trim: true, maxlength: 20 },
    service: {
      type: String,
      required: true,
      enum: Object.values(CustomerEnumType)
    },
    message: { type: String, required: true, trim: true, maxlength: 4000 },
    responded: { type: Boolean, default: false },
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
export const CustomerRequest = model<ICustomerRequest>(
  'CustomerRequest',
  customerRequestShema
)
