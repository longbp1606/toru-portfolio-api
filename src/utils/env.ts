import { config } from "dotenv";

config();

export const Env = {
	LISTEN_PORT: parseInt(process.env.LISTEN_PORT || "3000"),

	DB_HOST: process.env.DB_HOST || "localhost",
	DB_PORT: parseInt(process.env.DB_PORT || "5432"),
	DB_NAME: process.env.DB_NAME || "postgres",
	DB_USER: process.env.DB_USER || "postgres",
	DB_PASS: process.env.DB_PASS || "",

	ENABLE_SWAGGER: (process.env.ENABLE_SWAGGER || "false") == "true",
} as const;

console.log(Env);
