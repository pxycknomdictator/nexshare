import { db } from "@/db";
import { sendEmail } from "@/lib/email";
import { hashPassword, verifyPassword } from "@/lib/password";
import { betterAuth } from "better-auth";
import { passkey } from "@better-auth/passkey";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import {
    admin,
    twoFactor,
    lastLoginMethod,
    magicLink
} from "better-auth/plugins";

export const auth = betterAuth({
    appName: "nexshare",
    baseURL: process.env.BETTER_AUTH_URL,
    secret: process.env.BETTER_AUTH_SECRET,
    trustedOrigins: [process.env.CLIENT_ORIGIN as string],
    database: drizzleAdapter(db, { provider: "pg", usePlural: true }),
    verification: { storeIdentifier: "hashed", storeInDatabase: true },
    emailAndPassword: {
        enabled: true,
        revokeSessionsOnPasswordReset: true,
        resetPasswordTokenExpiresIn: 1000 * 60 * 15,
        async sendResetPassword({ user, url }) {
            void sendEmail({
                to: user.email,
                subject: "Reset your password",
                html: `Click the link to reset your password: ${url}`
            });
        },
        password: {
            hash: async (password) => await hashPassword(password),
            verify: async (data) => await verifyPassword(data)
        }
    },
    emailVerification: {
        expiresIn: 1000 * 60 * 15,
        autoSignInAfterVerification: true,
        async sendVerificationEmail({ user, url }) {
            void sendEmail({
                to: user.email,
                subject: "Verify your email address",
                html: `Click the link to verify your email: ${url}`
            });
        }
    },
    session: {
        storeSessionInDatabase: true,
        preserveSessionInDatabase: true,
        expiresIn: 1000 * 60 * 60 * 24 * 7
    },
    socialProviders: {
        github: {
            clientId: process.env.GITHUB_CLIENT_ID as string,
            clientSecret: process.env.GITHUB_CLIENT_SECRET as string
        },
        microsoft: {
            tenantId: process.env.MICROSOFT_TENANT_ID as string,
            clientId: process.env.MICROSOFT_CLIENT_ID as string,
            clientSecret: process.env.MICROSOFT_CLIENT_SECRET as string
        }
    },
    plugins: [
        admin(),
        twoFactor(),
        lastLoginMethod(),
        passkey(),
        magicLink({
            storeToken: "hashed",
            expiresIn: 1000 * 60 * 15,
            rateLimit: { window: 1000 * 60 * 15, max: 5 },
            async sendMagicLink({ email, url }) {
                void sendEmail({
                    to: email,
                    subject: "Your magic link",
                    html: `Click the link to sign in: ${url}`
                });
            }
        })
    ]
});
