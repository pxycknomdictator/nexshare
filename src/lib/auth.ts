import { db } from "@/db";
import { redis } from "@/lib/storage";
import { passwordService } from "@/services/password";
import { passkey } from "@better-auth/passkey";
import { redisStorage } from "@better-auth/redis-storage";
import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { nextCookies } from "better-auth/next-js";
import { admin, lastLoginMethod, twoFactor } from "better-auth/plugins";

export const auth = betterAuth({
    appName: "nexshare",
    baseURL: process.env.BETTER_AUTH_URL,
    secret: process.env.BETTER_AUTH_SECRET,
    verification: { storeIdentifier: "hashed", storeInDatabase: true },
    secondaryStorage: redisStorage({
        client: redis,
        keyPrefix: "better-auth:"
    }),
    session: {
        storeSessionInDatabase: true,
        preserveSessionInDatabase: true
    },
    advanced: {
        cookiePrefix: "nexshare",
        disableCSRFCheck: false,
        useSecureCookies: process.env.NODE_ENV === "production",
        database: { generateId: "uuid", validateSchema: true }
    },
    account: {
        storeStateStrategy: "database",
        accountLinking: {
            enabled: true,
            allowUnlinkingAll: true,
            trustedProviders: ["email-password", "github"]
        }
    },
    emailAndPassword: {
        enabled: true,
        password: {
            async hash(password) {
                return await passwordService.hash(password);
            },
            async verify({ hash, password }) {
                return await passwordService.verify({ hash, password });
            }
        }
    },
    database: drizzleAdapter(db, { provider: "pg", usePlural: true }),
    plugins: [admin(), lastLoginMethod(), twoFactor(), passkey(), nextCookies()]
});
