import fs from 'node:fs'
import path from 'path'
import { carsStaticPath } from '../constants/paths.js'

export const saveImageFromUrl = async ({
  carWebsiteId,
  carImage
}: {
  carWebsiteId: string
  carImage: string
}): Promise<void> => {
  try {
    const filePath = path.join(carsStaticPath, `${carWebsiteId}.png`)

    const response = await fetch(carImage)
    const blob = await response.blob()
    const arrayBuffer = await blob.arrayBuffer()
    const buffer = Buffer.from(arrayBuffer)
    fs.writeFile(filePath, buffer, (err) => {
      if (err) {
        console.error('Error writing file:', err)
      } else {
        console.log('File written successfully')
      }
    })
  } catch (error: unknown) {
    console.log('Error in saveImageFromUrl:', error)
  }
}
