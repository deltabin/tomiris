import { constConfig } from '@/config/const.config'
import { betterAuth } from 'better-auth'
import { drizzleAdapter } from 'better-auth/adapters/drizzle'
import { db } from './db'
import * as schema from './db/schema'

export const auth = betterAuth({
	database: drizzleAdapter(db, {
		provider: 'pg',
		schema
	}),
	emailAndPassword: {
		enabled: true
	},
	trustedOrigins: [constConfig.LOCAL_ADDRESS, constConfig.PRODUCTION_ADDRESS]
})

export type Session = typeof auth.$Infer.Session.session
export type User = typeof auth.$Infer.Session.user
