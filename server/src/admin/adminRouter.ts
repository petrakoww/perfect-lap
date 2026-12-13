import session from 'express-session'
import { default as connectMongoDBSession } from 'connect-mongodb-session'
import AdminJSExpress from '@adminjs/express'
import { User } from '../models/user.js'
import bcrypt from 'bcrypt'
import { adminOptions } from '../admin/adminOptions.js'
import { UserRoles } from '../enums/common.js'

const MongoDBStore = connectMongoDBSession(session)

export const adminRouter = AdminJSExpress.buildAuthenticatedRouter(
  adminOptions,
  {
    authenticate: async (email: string, pass: string) => {
      console.log('[AdminJS] Login attempt:', {
        email,
        time: new Date().toISOString()
      })

      const user = await User.findOne(
        { email },
        { email: 1, password: 1, role: 1 }
      ).lean()

      if (
        user &&
        (user.role === UserRoles.admin || user.role === UserRoles.superAdmin)
      ) {
        const matched = await bcrypt.compare(pass, user.password)
        if (matched) {
          return {
            id: user._id.toString(),
            email: user.email,
            title: user.role
          }
        }
      }
      return null
    },
    cookieName: 'perfect_lap_admin_dashboard',
    cookiePassword: `${process.env.ADMINJS_COOKIE_PASSWORD}`
  },

  null,
  {
    resave: false,
    saveUninitialized: true,
    secret: process.env.ADMINJS_SESSION_SECRET!,
    // TODO - breaks prod, need to research
    // cookie: {
    //   httpOnly: process.env.NODE_ENV === 'production',
    //   secure: process.env.NODE_ENV === 'production'
    // },
    store: new MongoDBStore({
      uri: process.env.MONGODB_URI!,
      collection: 'sessionsForAdminJS'
    })
  }
)
