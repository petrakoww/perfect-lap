//todo validations
//todo emails - send and receive
import 'dotenv/config'
import express from 'express'
import mongoose from 'mongoose'
import helmet from 'helmet'
import carRoutes from './routes/carRoutes.js'
import customerRequestRoutes from './routes/customerRequestRoutes.js'
import cors from './middlewares/cors.js'
import { adminOptions } from './admin/adminOptions.js'
import { adminRouter } from './admin/adminRouter.js'
import { staticPath } from './constants/paths.js'
import {
  adminPanelRateLimiter,
  apiRateLimiter,
  customerRequestLimiter
} from './middlewares/rateLimiterMiddleware.js'
import { errorHandler, notFoundHandler } from './middlewares/errorHandler.js'

const app = express()

app.set('trust proxy', 1)
app.disable('x-powered-by')
app.use(helmet({ contentSecurityPolicy: false }))

app.use(adminOptions.options.rootPath, adminPanelRateLimiter, adminRouter)

app.use(express.json({ limit: '100kb' }))
app.use(
  express.urlencoded({
    extended: true,
    limit: '100kb'
  })
)

app.use('/api', cors())

app.use('/api/cars', apiRateLimiter, carRoutes)

app.use('/api/customer-requests', customerRequestLimiter, customerRequestRoutes)

app.use(
  '/public',
  express.static(staticPath, {
    setHeaders: (res) => {
      res.setHeader('Cross-Origin-Resource-Policy', 'cross-origin')
    }
  })
)

app.use(notFoundHandler)
app.use(errorHandler)

await mongoose.connect(process.env.MONGODB_URI!)

const server = app.listen(Number(process.env.PORT || 3000), '0.0.0.0', () =>
  console.info(`Port: ${process.env.PORT || 3000} on ${process.env.NODE_ENV}`)
)
const shutdown = (signal: string) => {
  console.info(`Received ${signal}, shutting down...`)

  server.close(async () => {
    try {
      await mongoose.disconnect()
      process.exit(0)
    } catch (error) {
      console.error('Shutdown failed:', error)
      process.exit(1)
    }
  })
}

process.once('SIGTERM', () => shutdown('SIGTERM'))
process.once('SIGINT', () => shutdown('SIGINT'))
