/// <reference types="node" />

import { defineConfig } from "drizzle-kit";

const config = defineConfig({
    strict: true,
    verbose: true,
    dialect: "postgresql",
    schema: "./src/db/schema.ts",
    out: "./src/db/drizzle/migrations",
    dbCredentials: { url: process.env.DATABASE_URL! }
});

export default config;
