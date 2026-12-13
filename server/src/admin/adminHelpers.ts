import { ActionRequest } from 'adminjs'
import bcrypt from 'bcrypt'
import dayjs from 'dayjs'

export const hashPassword = async (request: ActionRequest) => {
  if (request.method === 'post' && request.payload?.newPassword) {
    request.payload = {
      ...request.payload,
      password: await bcrypt.hash(request.payload.newPassword, 12)
    }
    delete request.payload.newPassword
  }

  return request
}

export const sanitizeQuery = (query: any, fields: string[]) => {
  fields.forEach((field) => {
    const regex = new RegExp(`filters.${field}~~`)

    const keys = Object.keys(query).filter((key) => key.match(regex))
    if (keys.length) {
      if (`filters.${field}~~from` in query) {
        query[`filters.${field}~~$gte`] = dayjs(
          query[`filters.${field}~~from`]
        ).unix()

        delete query[`filters.${field}~~from`]
      }
      if (`filters.${field}~~to` in query) {
        query[`filters.${field}~~$lte`] = dayjs(
          query[`filters.${field}~~to`]
        ).unix()

        delete query[`filters.${field}~~to`]
      }
    }
  })
  return query
}

export const unixWithMilliseconds = (unix: number) => {
  return unix * 1000
}
