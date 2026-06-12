require("dotenv/config");
const { defineConfig } = require("drizzle-kit");

module.exports = defineConfig({
	out: "./src/db/migrations",
	schema: "./src/db/schema/*.ts",
	dialect: "postgresql",
	dbCredentials: {
		host: process.env.DB_HOST || "localhost",
		port: Number(process.env.DB_PORT || 5432),
		user: process.env.DB_USER || "postgres",
		password: process.env.DB_PASS || "",
		database: process.env.DB_NAME || "postgres",
	},
});