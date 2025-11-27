import type { Knex } from "knex";
import 'dotenv/config';

const config: { [key: string]: Knex.Config } = {
    development: {
        client: "pg",
        connection:  process.env.SUPABASE_DB_URL 
        ? {
            connectionString: process.env.SUPABASE_DB_URL,
            ssl: { rejectUnauthorized: false }
          }
        : '',
        pool: {
            min: 0,
            max: 1, // Pooler works better with smaller pool for migrations
            acquireTimeoutMillis: 30000,
            idleTimeoutMillis: 10000,
            createTimeoutMillis: 10000,
            destroyTimeoutMillis: 5000,
        },
        migrations: {
            directory: "./src/db/migrations",
        },
        seeds: {
            directory: "./src/db/seeds"
        }
    },
    production: {
        client: "pg",
        connection: process.env.SUPABASE_DB_URL 
        ? {
            connectionString: process.env.SUPABASE_DB_URL,
            ssl: { rejectUnauthorized: false }
          }
        : '',
        pool: {
            min: 1,
            max: 3, // Smaller pool for pooler
            acquireTimeoutMillis: 30000,
            idleTimeoutMillis: 10000,
            createTimeoutMillis: 10000,
            destroyTimeoutMillis: 5000,
        },
        migrations: {
            directory: "./src/db/migrations",
        },
        seeds: {
            directory: "./src/db/seeds"
        }
    }
};
  
  export default config;