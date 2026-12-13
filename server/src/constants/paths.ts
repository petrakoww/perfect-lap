import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
export const rootPath = path.join(__dirname, '../')

export const staticPath = path.join(__dirname, '../../static')
export const assetsStaticPath = path.join(staticPath, 'assets')
export const carsStaticPath = path.join(staticPath, 'cars')

export const adminJsComponentsPath = path.join(rootPath, 'admin', 'Components')
