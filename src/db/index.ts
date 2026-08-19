import 'dotenv/config';
import { drizzle } from 'drizzle-orm/node-sqlite';

export const db = drizzle({
	connection: { path: process.env.DB_FILE_NAME },
});

// const result = await db.execute('select 1');
