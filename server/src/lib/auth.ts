import { db } from "@/db";
import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { admin, twoFactor, lastLoginMethod } from "better-auth/plugins";

export const auth = betterAuth({
    appName: "nexshare",
    baseURL: process.env.BETTER_AUTH_URL,
    secret: process.env.BETTER_AUTH_SECRET,
    trustedOrigins: [process.env.CLIENT_ORIGIN as string],
    database: drizzleAdapter(db, { provider: "pg", usePlural: true }),
    verification: { storeIdentifier: "hashed", storeInDatabase: true },
    emailAndPassword: { enabled: true },
    plugins: [admin(), twoFactor(), lastLoginMethod()]
});
