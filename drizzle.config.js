import { config as loadEnv } from 'dotenv';

loadEnv({ path: '.env.local' });
loadEnv();

const databaseUrl =
  process.env.DATABASE_URL ?? process.env.NEXT_PUBLIC_DB_CONNECTION_STRING;

/** @type { import("drizzle-kit").Config } */
export default {
  schema: "./configs/Schema.jsx",
  dialect: 'postgresql',
  dbCredentials: {
    url: databaseUrl,
  }
};
