import type { NextFunction, Request, Response } from 'express'
import { Car } from '../models/car.js'
import type ICar from '../types/models/ICar.js'
import { IGetCarsQuery, IGetCarsResponse } from '../types/common.js'

export const listCars = async (
  req: Request<object, IGetCarsResponse, object, IGetCarsQuery>,
  res: Response<IGetCarsResponse>,
  next: NextFunction
) => {
  try {
    const {
      search,
      sort = 'newest',
      fuelType,
      pageIndex = '0',
      pageSize = '9'
    } = req.query

    // Pagination (0-based pageIndex)
    const parsedPageIndex = Number(pageIndex)
    const parsedPageSize = Number(pageSize)

    const currentPageIndex =
      Number.isSafeInteger(parsedPageIndex) && parsedPageIndex >= 0
        ? parsedPageIndex
        : 0

    const limit =
      Number.isSafeInteger(parsedPageSize) && parsedPageSize > 0
        ? Math.min(parsedPageSize, 50)
        : 9

    const filterQuery: Record<string, unknown> = {
      ...(search
        ? {
            $or: [
              { brand: { $regex: search, $options: 'i' } },
              { model: { $regex: search, $options: 'i' } }
            ]
          }
        : {}),
      ...(fuelType ? { fuelType } : {})
    }

    let sortQuery: Record<string, 1 | -1>

    switch (sort) {
      case 'price-up':
        sortQuery = { price: 1, _id: 1 }
        break

      case 'price-down':
        sortQuery = { price: -1, _id: -1 }
        break

      case 'yearAsc':
        sortQuery = { year: 1, _id: 1 }
        break

      case 'yearDesc':
        sortQuery = { year: -1, _id: -1 }
        break

      case 'newest':
      default:
        sortQuery = { createdAt: -1, _id: -1 }
    }

    // Count all cars matching filters
    const total = await Car.countDocuments(filterQuery)

    const totalPages = Math.ceil(total / limit)

    // Prevent requests outside the available pages
    const safePageIndex = Math.min(
      currentPageIndex,
      Math.max(totalPages - 1, 0)
    )

    const skip = safePageIndex * limit

    // Fetch only cars for the requested page
    const cars = await Car.find(filterQuery)
      .sort(sortQuery)
      .skip(skip)
      .limit(limit)
      .lean<ICar[]>()

    return res.status(200).json({
      cars,
      pagination: {
        page: safePageIndex + 1,
        limit,
        total,
        totalPages,
        hasNextPage: safePageIndex + 1 < totalPages,
        hasPreviousPage: safePageIndex > 0
      }
    })
  } catch (error) {
    next(error)
  }
}
