import {
  CarStatus,
  CarWebsite,
  FuelType,
  GearboxType,
} from "../enums/common.js";

export default interface ICar {
  _id: string;
  carWebsite: keyof typeof CarWebsite;
  carWebsiteId: string;
  carWebsiteUrl: string;
  brand: string;
  model: string;
  year: number;
  odometer: number;
  price: number;
  fuelType?: keyof typeof FuelType;
  gearboxType?: keyof typeof GearboxType;
  power?: number;
  description?: string;
  image?: string;
  images?: string[];
  status: keyof typeof CarStatus;
  isFrost?: boolean;
  createdAt: number;
  updatedAt?: number;
}
