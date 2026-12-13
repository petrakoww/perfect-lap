import { Router } from 'express'
import { postCustomerRequest } from '../controllers/customerRequestController.js'
import customerRequestValidation from './validators/customerRequest.js'

const router = Router()

router.post('/', ...customerRequestValidation, postCustomerRequest)

export default router
