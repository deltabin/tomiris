// import { createClient } from '@libsql/client'
import 'dotenv/config'
import { drizzle } from 'drizzle-orm/node-postgres'
import { Pool } from 'pg'

// const client = createClient({
// 	url: process.env.DB_FILE_NAME!
// })

const pool = new Pool({
	connectionString: process.env.DATABASE_URL!
})

export const db = drizzle(pool)
