import { model, Schema } from 'mongoose'
import ICar from '../types/models/ICar.js'
import {
  CarStatus,
  CarWebsite,
  FuelType,
  GearboxType
} from '../enums/common.js'
import dayjs from 'dayjs'

const carSchema = new Schema<ICar>(
  {
    carWebsiteUrl: { type: String, required: true, trim: true },
    carWebsite: {
      type: String,
      required: true,
      enum: Object.values(CarWebsite)
    },
    carWebsiteId: { type: String, required: true, trim: true },
    brand: {
      type: String,
      required: true,
      trim: true,
      maxlength: 60,
      index: { name: 'brand_index' }
    },
    model: {
      type: String,
      required: true,
      trim: true,
      maxlength: 80,
      index: { name: 'model_index' }
    },
    year: { type: Number, required: true, min: 1950, max: 2100 },
    odometer: {
      type: Number,
      required: true,
      min: 0,
      max: 2000000,
      description: 'in km'
    },
    price: {
      type: Number,
      required: true,
      min: 0,
      max: 100000000,
      description: 'in EUR'
    },
    fuelType: {
      type: String,
      enum: Object.values(FuelType),
      required: false,
      index: { name: 'fuel_index' }
    },
    gearboxType: {
      type: String,
      enum: Object.values(GearboxType),
      required: false,
      index: { name: 'gearbox_index' }
    },
    power: {
      type: Number,
      min: 0,
      max: 2000,
      description: 'in hp',
      required: false
    },
    description: { type: String, trim: true, maxlength: 4000, default: '' },
    image: { type: String },
    //@ts-ignore
    images: { type: [String] },
    status: {
      type: String,
      enum: Object.values(CarStatus),
      default: CarStatus.available
    },
    isFrost: { type: Boolean },
    createdAt: { type: Number },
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
export const Car = model<ICar>('Car', carSchema)
