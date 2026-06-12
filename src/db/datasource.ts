import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import { Env } from "../utils";
import * as schema from "./schema";

export const pool = new Pool({
	host: Env.DB_HOST,
	port: Env.DB_PORT,
	database: Env.DB_NAME,
	user: Env.DB_USER,
	password: Env.DB_PASS,
});

export const db = drizzle(pool, { schema });
