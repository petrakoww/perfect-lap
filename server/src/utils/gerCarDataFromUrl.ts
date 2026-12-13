import iconv from 'iconv-lite'
import * as cheerio from 'cheerio'
import axios from 'axios'
import { MobileBgFuelType, MobileBgGearboxType } from '../types/common.js'
import { saveImageFromUrl } from './common.js'
import { CarWebsite, FuelType, GearboxType } from '../enums/common.js'
import { carBrands } from '../constants/common.js'
import ICar from '../types/models/ICar.js'

export const gerCarDataFromUrl = async ({
  carWebsiteUrl,
  carWebsite,
  updateImage = true,
  withCarWebsiteId = true
}: {
  carWebsiteUrl: string
  carWebsite: CarWebsite
  updateImage?: boolean
  withCarWebsiteId?: boolean
}): Promise<Partial<
  Omit<ICar, '_id' | 'carWebsite' | 'carWebsiteUrl'>
> | null> => {
  try {
    if (carWebsite !== CarWebsite.mobileBg) {
      return null
    }

    const pathname = new URL(carWebsiteUrl).pathname
    const carWebsiteId = pathname.match(/^\/obiava-(\d+)/)?.[1] || ''

    const axiosResponse = await axios.get<ArrayBuffer>(carWebsiteUrl, {
      responseType: 'arraybuffer',
      timeout: 15000,
      headers: {
        'User-Agent': 'Mozilla/5.0',
        'Accept-Language': 'bg-BG,bg;q=0.9'
      }
    })

    // Mobile.bg използва Windows-1251
    const html = iconv.decode(Buffer.from(axiosResponse.data), 'win1251')

    const $ = cheerio.load(html)

    const clean = (value: string) => value.replace(/\s+/g, ' ').trim()

    const toNumber = (value: string): number | null => {
      const digits = value.replace(/[^\d]/g, '')
      return digits ? Number(digits) : null
    }

    // TITLE
    const title = clean(
      $('.obTitle h1').first().clone().find('.obiava').remove().end().text()
    )

    // Резервен вариант от galleryInfo
    const galleryTitle = clean($('.galleryInfo .title').first().text()).replace(
      /^[\d\s.,]+[€$лв]+\s*,?\s*/i,
      ''
    )

    const fullTitle = title || galleryTitle

    if (!fullTitle || !$('.techData').length) {
      return null
    }

    // BRAND + MODEL
    const brand = carBrands.find((b) =>
      fullTitle.toLowerCase().startsWith(b.toLowerCase() + ' ')
    )

    const model = brand ? fullTitle.slice(brand.length).trim() : undefined

    // TECHNICAL DATA
    const specs: Record<string, string> = {}

    $('.techData .items .item').each((_, el) => {
      const divs = $(el).children('div')

      const key = clean(divs.eq(0).text())
      const value = clean(divs.eq(1).text())

      if (key) specs[key] = value
    })

    // YEAR
    const yearText = clean($('.mainCarParams .proizvodstvo .mpInfo').text())

    const year = Number(yearText.match(/\b(?:19|20)\d{2}\b/)?.[0]) || undefined

    // ODOMETER
    const odometer =
      toNumber(clean($('.mainCarParams .probeg .mpInfo').text())) || undefined

    // FUEL
    const fuelType = sanitizeEngineType({
      fuelType: clean($('.mainCarParams .dvigatel .mpInfo').text()),
      carWebsite
    })

    // GEARBOX
    const gearboxType = sanitizeGearboxType({
      gearboxType: clean($('.mainCarParams .skorosti .mpInfo').text()),
      carWebsite
    })

    // POWER (HP)
    const power =
      toNumber(clean($('.mainCarParams .moshtnost .mpInfo').text())) ||
      undefined

    // PRICE
    // Приоритет: структурирана цена от страницата
    const priceText = clean($('.galleryInfo .title').first().text())

    const priceMatch = priceText.match(/([\d\s.,]+)\s*(€|EUR|лв\.?|BGN)/i)

    const price =
      (priceMatch ? toNumber(priceMatch[1]!) : undefined) || undefined

    // DESCRIPTION
    const description = clean($('.moreInfo .text').first().text())

    // MAIN IMAGE
    if (updateImage) {
      const ogImage = $('meta[property="og:image"]').attr('content')
      await saveImageFromUrl({
        carWebsiteId,
        carImage: ogImage ? new URL(ogImage, carWebsiteUrl).href : ''
      })
    }

    const response: Partial<
      Omit<ICar, '_id' | 'carWebsite' | 'carWebsiteUrl'>
    > = {
      brand,
      model,
      year,
      odometer,
      //todo status
      price,
      fuelType,
      gearboxType,
      power,
      description
    }
    withCarWebsiteId && (response.carWebsiteId = carWebsiteId)
    updateImage && (response.image = `${carWebsiteId}.png`)

    return response
  } catch (error: any) {
    console.log('Error in getDataFromCar:', error)
    return null
  }
}

const sanitizeEngineType = ({
  fuelType,
  carWebsite
}: {
  fuelType: MobileBgFuelType | string
  carWebsite: CarWebsite
}): FuelType => {
  if (carWebsite === CarWebsite.mobileBg) {
    switch (fuelType) {
      case 'Бензинов':
        return FuelType.petrol
      case 'Дизелов':
        return FuelType.diesel
      case 'Електрически':
        return FuelType.electric
      case 'Хибриден':
        return FuelType.hybrid
      case 'Plug-in хибрид':
        return FuelType.plugInHybrid
      case 'Газ':
        return FuelType.lpg
      case 'Метан':
        return FuelType.cng
      case 'Водород':
        return FuelType.hydrogen
      default:
        return FuelType.other
    }
  } else {
    return FuelType.other
  }
}

const sanitizeGearboxType = ({
  gearboxType,
  carWebsite
}: {
  gearboxType: MobileBgGearboxType | string
  carWebsite: CarWebsite
}): GearboxType => {
  if (carWebsite === CarWebsite.mobileBg) {
    switch (gearboxType) {
      case 'Автоматична':
        return GearboxType.automatic
      case 'Ръчна':
        return GearboxType.manual
      case 'Полу автоматична':
        return GearboxType.semiAutomatic
      default:
        return GearboxType.other
    }
  } else {
    return GearboxType.other
  }
}
