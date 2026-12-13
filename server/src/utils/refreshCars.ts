import { BasicCrawler } from 'crawlee'
import { Car } from '../models/car.js'
import { CarStatus, CarWebsite } from '../enums/common.js'
import { gerCarDataFromUrl } from './gerCarDataFromUrl.js'
import { BulkCarResult } from '../types/common.js'

export const refreshCars = async ({ carIds = [] }: { carIds?: string[] }) => {
  const query = carIds.length ? { _id: { $in: carIds } } : {}

  const toBeUpdatedCarsUrls = await Car.distinct('carWebsiteUrl', {
    status: { $ne: CarStatus.sold },
    isFrost: { $ne: true },
    ...query
  })

  if (toBeUpdatedCarsUrls.length) {
    const results = await getBulkCarDataFromUrls({
      urls: toBeUpdatedCarsUrls,
      carWebsite: CarWebsite.mobileBg
    })

    await Promise.all(
      results.map(async (result) => {
        if (result.success && result.data) {
          const { data } = result
          await Car.updateOne({ carWebsiteUrl: result.url }, { $set: data })
        } else {
          console.error(
            `Failed to refresh car data for URL: ${result.url}. Error: ${result.error}`
          )
        }
      })
    )
  }
}

export const getBulkCarDataFromUrls = async ({
  urls,
  carWebsite = CarWebsite.mobileBg
}: {
  urls: string[]
  carWebsite: CarWebsite
}): Promise<BulkCarResult[]> => {
  if (carWebsite !== CarWebsite.mobileBg) {
    throw new Error('Currently only Mobile.bg is supported')
  }

  const results = new Map<string, BulkCarResult>()

  const validUrls: string[] = []

  for (const url of urls) {
    try {
      const parsed = new URL(url)

      if (
        parsed.protocol !== 'https:' ||
        !['mobile.bg', 'www.mobile.bg'].includes(parsed.hostname) ||
        !parsed.pathname.startsWith('/obiava-')
      ) {
        throw new Error('Invalid Mobile.bg URL')
      }

      validUrls.push(url)
    } catch {
      results.set(url, {
        url,
        data: null,
        success: false,
        error: 'Invalid URL'
      })
    }
  }

  const crawler = new BasicCrawler({
    // Максимум 3 едновременни обработки
    maxConcurrency: 3,
    minConcurrency: 1,

    // Ограничаваме броя заявки
    maxRequestsPerMinute: 15,

    // Повторни опити при хвърлена грешка
    maxRequestRetries: 2,

    async requestHandler({ request, log }) {
      const url = request.url

      log.info(`Processing car: ${url}`)

      const data = await gerCarDataFromUrl({
        carWebsiteUrl: url,
        carWebsite,
        updateImage: true,
        withCarWebsiteId: false
      })

      if (!data) {
        results.set(url, {
          url,
          data: null,
          success: false,
          error: 'Could not extract car data'
        })

        return
      }

      results.set(url, {
        url,
        data,
        success: true
      })

      log.info(`Car extracted: ${data.brand} ${data.model}`)
    },

    async failedRequestHandler({ request, log }) {
      log.error(`Failed: ${request.url}`)

      results.set(request.url, {
        url: request.url,
        data: null,
        success: false,
        error: 'Crawler request failed'
      })
    }
  })

  if (validUrls.length > 0) {
    await crawler.run(validUrls)
  }

  // Запазваме оригиналната последователност
  return urls.map((url) => {
    return (
      results.get(url) ?? {
        url,
        data: null,
        success: false,
        error: 'No result'
      }
    )
  })
}
