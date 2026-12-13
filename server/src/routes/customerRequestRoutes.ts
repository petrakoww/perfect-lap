import { Router } from 'express'
import { postCustomerRequest } from '../controllers/customerRequestController.js'

const router = Router()

router.post('/', postCustomerRequest)

export default router
