import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";

const url = process.env.DATABASE_URL;

if (!url){
  throw new Error('Database_url is not set');
}

export const db = drizzle(neon(url));