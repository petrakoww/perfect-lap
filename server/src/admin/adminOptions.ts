import AdminJS, {
  AdminJSOptions,
  ComponentLoader,
  ResourceWithOptions,
  ValidationError
} from 'adminjs'
import { Database, Resource } from '@adminjs/mongoose'
import { Car } from '../models/car.js'
import { User } from '../models/user.js'
import { CustomerRequest } from '../models/customerRequest.js'
import { LoginHistory } from '../models/loginHistory.js'
import { gerCarDataFromUrl } from '../utils/gerCarDataFromUrl.js'
import { CarWebsite, UserRoles } from '../enums/common.js'
import {
  sanitizeQuery,
  unixWithMilliseconds,
  hashPassword
} from './adminHelpers.js'
import { refreshCars } from '../utils/refreshCars.js'
import {
  getAdminPanelLogoUrl,
  getAdminPanelFavIconUrl
} from '../constants/urls.js'
import path from 'path'
import { adminJsComponentsPath } from '../constants/paths.js'

AdminJS.registerAdapter({ Database, Resource })

const componentLoader = new ComponentLoader()
const Components = {
  Image: componentLoader.add('Image', path.join(adminJsComponentsPath, 'Image'))
}

const options: AdminJSOptions = {
  componentLoader,
  resources: <ResourceWithOptions[]>[
    {
      resource: Car,
      options: {
        properties: {
          _id: { isVisible: false },
          carWebsiteUrl: {
            isVisible: { edit: true, show: false, list: false, filter: false }
          },
          carWebsite: {
            isVisible: { edit: true, show: true, list: true, filter: true }
          },
          carWebsiteId: {
            isVisible: { edit: false, show: false, list: false, filter: false }
          },
          brand: {
            isRequired: false,
            isVisible: { edit: true, show: true, list: true, filter: true },
            position: 4
          },
          model: {
            isRequired: false,
            isVisible: { edit: true, show: true, list: true, filter: true },
            position: 5
          },
          year: {
            isRequired: false,
            isVisible: { edit: true, show: true, list: true, filter: true },
            position: 6
          },
          odometer: {
            isRequired: false,
            isVisible: { edit: false, show: true, list: true, filter: true },
            position: 7
          },
          price: {
            isRequired: false,
            isVisible: { edit: true, show: true, list: true, filter: true }
          },
          fuelType: {
            isVisible: { edit: true, show: true, list: true, filter: true }
          },
          gearboxType: {
            isVisible: { edit: true, show: true, list: true, filter: true }
          },
          power: {
            isVisible: { edit: true, show: true, list: true, filter: true }
          },
          description: {
            isVisible: { edit: true, show: true, list: true, filter: true }
          },
          status: {
            isVisible: { edit: false, show: true, list: true, filter: true },
            position: 3
          },
          image: {
            isVisible: { edit: false, show: true, list: true, filter: false },
            position: 2,
            components: {
              list: Components.Image,
              show: Components.Image
            }
          },
          createdAt: {
            type: 'datetime',
            isVisible: { edit: false, show: true, list: true, filter: true },
            position: 1
          },
          updatedAt: { isVisible: false }
        },
        // todo add refresh when in show only, and show refresh all only in list
        actions: {
          new: {
            before: async (request) => {
              // check for existing car with the same URL
              if (!request.payload?.carWebsiteUrl) {
                throw new ValidationError({
                  carWebsiteUrl: { message: 'URL is required.' }
                })
              }

              if (request.payload?.carWebsiteUrl) {
                const existingCar = await Car.findOne({
                  carWebsiteUrl: request.payload.carWebsiteUrl
                })
                if (existingCar) {
                  throw new ValidationError({
                    carWebsiteUrl: {
                      message:
                        'A car with this URL already exists in the database.'
                    }
                  })
                }
              }

              const carData = await gerCarDataFromUrl({
                carWebsiteUrl: request.payload.carWebsiteUrl as string,
                carWebsite: request.payload.carWebsite as CarWebsite
              })

              request.payload = {
                ...carData,
                ...request.payload,
                createdAt: Math.floor(Date.now() / 1000)
              }

              return request
            }
          },
          list: {
            before: async (request) => {
              if (request.query) {
                request.query = sanitizeQuery(request.query, ['createdAt'])
              }

              return request
            },
            after: async (response: any) => {
              response.records.forEach((record: any) => {
                record.params.createdAt = unixWithMilliseconds(
                  record.params.createdAt
                )
                record.params.deliveryDate = unixWithMilliseconds(
                  record.params.deliveryDate
                )
              })
              return response
            }
          },
          show: {
            after: async (response: any) => {
              response.record.params.createdAt = unixWithMilliseconds(
                response.record.params.createdAt
              )
              response.record.params.deliveryDate = unixWithMilliseconds(
                response.record.params.deliveryDate
              )
              return response
            }
          },
          refreshSelectedCars: {
            icon: 'RefreshCw',
            actionType: 'bulk',
            component: false,
            guard:
              'Do you really want to refresh the selected cars? This action cannot be undone.',
            handler: async (_request, _response, { records }) => {
              const ids = records?.map((record) => record.id()) || []

              if (!ids.length) {
                return {
                  records,
                  notice: {
                    message: 'No cars selected for refresh.',
                    type: 'error'
                  }
                }
              }

              try {
                await refreshCars({ carIds: ids })
              } catch (error) {
                console.error('Error refreshing cars:', error)
                return {
                  records,
                  notice: {
                    type: 'error',
                    message:
                      'Error refreshing cars. Check server logs for details.'
                  }
                }
              }

              return {
                records,
                notice: {
                  message: `Processed ${ids.length} cars`,
                  type: 'success'
                }
              }
            }
          },
          refreshAllCars: {
            icon: 'RefreshCw',
            actionType: 'resource',
            component: false,
            guard:
              'Do you really want to refresh all cars? This action is irreversible.',
            handler: async () => {
              try {
                await refreshCars({})
              } catch (error) {
                console.error('Error refreshing cars:', error)
                return {
                  notice: {
                    type: 'error',
                    message:
                      'Error refreshing cars. Check server logs for details.'
                  }
                }
              }

              return {
                notice: {
                  type: 'success',
                  message: 'All cars refreshed successfully'
                }
              }
            }
          }
        }
      }
    },

    {
      resource: CustomerRequest,
      options: {
        properties: {
          _id: { isVisible: false },
          updatedAt: { isVisible: false }
        },
        actions: {
          list: {
            before: async (request) => {
              if (request.query) {
                request.query = sanitizeQuery(request.query, ['createdAt'])
              }

              return request
            },
            after: async (response: any) => {
              response.records.forEach((record: any) => {
                record.params.createdAt = unixWithMilliseconds(
                  record.params.createdAt
                )
              })
              return response
            }
          },
          show: {
            after: async (response: any) => {
              response.record.params.createdAt = unixWithMilliseconds(
                response.record.params.createdAt
              )
              return response
            }
          }
        }
      }
    },

    {
      resource: User,
      options: {
        properties: {
          _id: { isVisible: false },
          password: { isVisible: false },
          newPassword: {
            isRequired: ({ record }: { record: any }) =>
              !record || !record.id(),
            isVisible: { edit: true }
          },
          createdAt: {
            isVisible: { edit: false, show: true, list: true, filter: true },
            position: 1,
            type: 'datetime'
          },
          role: {
            availableValues: [
              { value: UserRoles.user, label: 'User' },
              { value: UserRoles.admin, label: 'Admin' }
            ]
          },
          updatedAt: { isVisible: false }
        },
        actions: {
          list: {
            before: async (request) => {
              if (request.query) {
                request.query = sanitizeQuery(request.query, ['createdAt'])
              }

              return request
            },
            after: async (response: any) => {
              response.records.forEach((record: any) => {
                record.params.createdAt = unixWithMilliseconds(
                  record.params.createdAt
                )
              })
              return response
            }
          },
          show: {
            after: async (response: any) => {
              response.record.params.createdAt = unixWithMilliseconds(
                response.record.params.createdAt
              )
              return response
            }
          },
          new: { before: async (request) => await hashPassword(request) },
          edit: { before: async (request) => await hashPassword(request) }
        }
      }
    },

    {
      resource: LoginHistory,
      options: {
        properties: {
          _id: { isVisible: false },
          createdAt: {
            isVisible: { edit: false, show: true, list: true, filter: true },
            position: 1,
            type: 'datetime'
          }
        },
        actions: {
          list: {
            before: async (request) => {
              if (request.query) {
                request.query = sanitizeQuery(request.query, ['createdAt'])
              }

              return request
            },
            after: async (response: any) => {
              response.records.forEach((record: any) => {
                record.params.createdAt = unixWithMilliseconds(
                  record.params.createdAt
                )
              })
              return response
            }
          },
          show: {
            after: async (response: any) => {
              response.record.params.createdAt = unixWithMilliseconds(
                response.record.params.createdAt
              )
              return response
            }
          }
        }
      }
    }
  ],

  locale: {
    language: 'en',
    translations: {
      en: { components: { Login: { welcomeHeader: '', welcomeMessage: '' } } }
    }
  },

  branding: {
    withMadeWithLove: false,
    companyName: 'Perfect Lap',
    logo: getAdminPanelLogoUrl(),
    favicon: getAdminPanelFavIconUrl()
  },

  rootPath: '/admin',
  logoutPath: '/admin/logout'
}

export const adminOptions = new AdminJS(options)
