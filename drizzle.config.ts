import { defineConfig } from "drizzle-kit";

if (!process.env.DATABASE_URL) {
    throw new Error("DATABASE_URL environment variable is not set");
}

const config = defineConfig({
    verbose: true,
    strict: true,
    dialect: "postgresql",
    schema: "./src/db/schema.ts",
    out: "./src/db/drizzle/migrations",
    dbCredentials: { url: process.env.DATABASE_URL }
});

export default config;
