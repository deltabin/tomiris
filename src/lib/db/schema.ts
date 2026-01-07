import { sql } from 'drizzle-orm'
import { boolean, date, pgTable, text, timestamp } from 'drizzle-orm/pg-core'

export const user = pgTable('user', {
	id: text('id').primaryKey(),
	email: text('email').notNull().unique(),
	name: text('name'),
	emailVerified: boolean('email_verified').notNull().default(false),
	createdAt: timestamp('created_at', {
		mode: 'date',
		precision: 3,
		withTimezone: true
	}).default(sql`CURRENT_TIMESTAMP`),
	updatedAt: timestamp('updated_at', {
		mode: 'date',
		precision: 3,
		withTimezone: true
	}).$onUpdate(() => new Date())
})

export const account = pgTable('account', {
	id: text('id').primaryKey(),
	accountId: text('accountId').notNull(),
	providerId: text('providerId').notNull(),
	userId: text('userId')
		.notNull()
		.references(() => user.id, { onDelete: 'cascade' }),
	accessToken: text('accessToken'),
	refreshToken: text('refreshToken'),
	idToken: text('idToken'),
	accessTokenExpiresAt: timestamp('accessTokenExpiresAt'),
	refreshTokenExpiresAt: timestamp('refreshTokenExpiresAt'),
	scope: text('scope'),
	password: text('password'),
	createdAt: timestamp('created_at', {
		mode: 'date',
		precision: 3,
		withTimezone: true
	}).default(sql`CURRENT_TIMESTAMP`),
	updatedAt: timestamp('updated_at', {
		mode: 'date',
		precision: 3,
		withTimezone: true
	}).$onUpdate(() => new Date())
})

export const session = pgTable('session', {
	id: text().primaryKey(),
	userId: text('user_id')
		.notNull()
		.references(() => user.id, { onDelete: 'cascade' }),
	expiresAt: date('expires_at').notNull(),
	token: text('token'),
	ipAddress: text('ip_address'),
	userAgent: text('user_agent'),
	createdAt: timestamp('created_at', {
		mode: 'date',
		precision: 3,
		withTimezone: true
	}).default(sql`CURRENT_TIMESTAMP`),
	updatedAt: timestamp('updated_at', {
		mode: 'date',
		precision: 3,
		withTimezone: true
	}).$onUpdate(() => new Date())
})
