import { gerCarDataFromUrl } from '../utils/gerCarDataFromUrl.js'
import type ICar from '../types/models/ICar.js'
import IUser from '../types/models/IUser.js'

export type MobileBgFuelType =
  | 'Бензинов'
  | 'Дизелов'
  | 'Електрически'
  | 'Хибриден'
  | 'Plug-in хибрид'
  | 'Газ'
  | 'Водород'
  | 'Друг'

export type MobileBgGearboxType =
  'Автоматична' | 'Полу автоматична' | 'Ръчна' | 'Друг'

export interface BulkCarResult {
  url: string
  data: Awaited<ReturnType<typeof gerCarDataFromUrl>>
  success: boolean
  error?: string
}

export interface IGetCarsQuery {
  pageIndex?: string
  pageSize?: string
  sort?: string
  search?: string
  fuelType?: string
}

export interface IPagination {
  page: number
  limit: number
  total: number
  totalPages: number
  hasNextPage: boolean
  hasPreviousPage: boolean
}

export interface IGetCarsResponse {
  cars: ICar[]
  pagination: IPagination
}

export type AuthenticateResponse = {
  id: IUser<string>['_id']
  email: IUser['email']
  title: IUser['role']
} | null
