import {
  authErrors,
  internalErrors,
  invalidFieldError
} from '../../constants/errorStatuses.js'
import { notEmptyValidator } from '../validators/common/validators.js'
import { badRequestMiddleware } from '../../middlewares/errorHandler.js'
import { CustomerEnumType } from '../../enums/common.js'
import { body } from 'express-validator'

const customerRequestValidation = [
  [
    notEmptyValidator('email', 'email')
      .isEmail()
      .withMessage(authErrors.INVALID_EMAIL)
      .isLength({ max: 60 })
      .withMessage(invalidFieldError('email')),

    body('phone')
      .optional({ values: 'falsy' })
      .isString()
      .withMessage(invalidFieldError('phone'))
      .isLength({ max: 20 })
      .withMessage(invalidFieldError('phone')),

    notEmptyValidator('service', 'service')
      .isIn(Object.values(CustomerEnumType))
      .withMessage(invalidFieldError('service')),

    notEmptyValidator('message', 'message')
      .isString()
      .withMessage(invalidFieldError('message'))
      .isLength({ max: 4000 })
      .withMessage(internalErrors.MESSAGE_IS_TOO_LONG)
  ],
  badRequestMiddleware
]

export default customerRequestValidation
