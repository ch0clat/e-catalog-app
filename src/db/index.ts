import 'dotenv/config';
import { drizzle } from 'drizzle-orm/node-sqlite';

const db =  drizzle({ connection: { path: process.env.DB_FILE_NAME }});

// const result = await db.execute('select 1');
