import { body, param, query } from 'express-validator'
import {
  cannotBeEmptyError,
  internalErrors,
  notFoundError
} from '../../../constants/errorStatuses.js'

export const notEmptyValidator = (fieldName: string, field?: string) =>
  body(fieldName).notEmpty().withMessage(cannotBeEmptyError(field))

export const notEmptyQuery = (fieldName: string, field?: string) =>
  query(fieldName).notEmpty().withMessage(cannotBeEmptyError(field))

export const notEmptyParam = (fieldName: string, field?: string) =>
  param(fieldName).exists().notEmpty().withMessage(cannotBeEmptyError(field))

export const mongoIdParamValidator = (fieldName: string) =>
  param(fieldName)
    .notEmpty()
    .withMessage(cannotBeEmptyError(fieldName))
    .isMongoId()
    .withMessage(internalErrors.INVALID_ID)

export const findDocumentByIdValidator = (
  fieldName: string,
  Model: any,
  errorField = 'model'
) => {
  return param(fieldName).custom(async (_id, meta) => {
    if (!_id) {
      throw new Error(internalErrors.EMPTY_FIELD)
    }
    const model = await Model.findById(_id)
    if (!model) {
      throw new Error(notFoundError(errorField))
    } else {
      meta.req.body.document = model
      return true
    }
  })
}
