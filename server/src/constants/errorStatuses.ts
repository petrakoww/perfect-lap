export const authErrors = {
  PASSWORDS_DONT_MATCH: 'PASSWORDS_DONT_MATCH',
  UNSUCCESSFUL_REGISTRATION: 'UNSUCCESSFUL_REGISTRATION',
  INVALID_CREDENTIALS: 'INVALID_CREDENTIALS',
  SHORT_PASSWORD: 'SHORT_PASSWORD',
  LONG_PASSWORD: 'LONG_PASSWORD',
  WEAK_PASSWORD: 'WEAK_PASSWORD',
  INVALID_EMAIL: 'INVALID_EMAIL',
  USER_NOT_FOUND: 'USER_NOT_FOUND',
  USER_EXISTS: 'USER_EXISTS',
  EMAIL_BLACKLISTED: 'EMAIL_BLACKLISTED',
  INVALID_PHONE_NUMBER: 'INVALID_PHONE_NUMBER',
  EMAIL_EXISTS: 'EMAIL_EXISTS'
}

export const internalErrors = {
  BAD_REQUEST: 'BAD_REQUEST',
  FORBIDDEN: 'FORBIDDEN',
  SESSION_EXPIRED: 'SESSION_EXPIRED',
  SERVER_ERROR: 'SERVER_ERROR',
  NOT_FOUND: 'NOT_FOUND',
  VALIDATION_ERROR: 'VALIDATION_ERROR',
  MODEL_NOT_DELETED: 'MODEL_NOT_DELETED',
  EMPTY_FIELD: 'EMPTY_FIELD',
  CANT_MOVE_FILE: 'CANT_MOVE_FILE',
  LIMIT_REACHED: 'LIMIT_REACHED',

  TOKEN_ERROR: 'TOKEN_ERROR',
  TOKEN_EXPIRED: 'TOKEN_EXPIRED',
  INVALID_TOKEN: 'INVALID_TOKEN',

  SIZE_IS_TOO_BIG: 'SIZE_IS_TOO_BIG',
  NO_FILES_TO_UPLOAD_OR_WRONG_FILE_TYPE:
    'NO_FILES_TO_UPLOAD_OR_WRONG_FILE_TYPE',
  NOT_UPDATED: 'NOT_UPDATED',
  NOT_SAVED: 'NOT_SAVED',

  INVALID_ID: 'INVALID_ID',
  HASH_PASSWORD_ERROR: 'HASH_PASSWORD_ERROR',
  MESSAGE_IS_TOO_LONG: 'MESSAGE_IS_TOO_LONG'
}

export const notFoundError = (field?: string) => {
  return `${field && `${field.toUpperCase()}_`}NOT_FOUND`
}

export const notCreatedError = (field?: string) => {
  return `${field && `${field.toUpperCase()}_`}NOT_CREATED`
}

export const notUpdatedError = (field?: string) => {
  return `${field && `${field.toUpperCase()}_`}NOT_UPDATED`
}

export const notDeletedError = (field?: string) => {
  return `${field && `${field.toUpperCase()}_`}NOT_DELETED`
}

export const nothingToUpdateError = (field?: string) => {
  return `NOTHING_TO_UPDATE${field && `_IN_${field.toUpperCase()}`}`
}

export const cannotDeleteError = (field?: string) => {
  return `CANNOT_DELETE${field && `_${field.toUpperCase()}`}`
}

export const cannotBeEmptyError = (field?: string) => {
  return `${field && `${field.toUpperCase()}_`}CANNOT_BE_EMPTY`
}

export const emptyFieldError = (field: string) => {
  return `${field.toUpperCase()}_IS_EMPTY`
}

export const invalidFieldError = (field: string) => {
  return `${field.toUpperCase()}_IS_INVALID`
}

export const limitReachedError = (field: string) => {
  return `${field.toUpperCase()}_LIMIT_REACHED`
}
