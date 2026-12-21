import { db } from "@/db";
import { sendEmail } from "@/lib/email";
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
        requireEmailVerification: true,
        revokeSessionsOnPasswordReset: true,
        resetPasswordTokenExpiresIn: 1000 * 60 * 15,
        password: {
            async hash(password) {
                return await passwordService.hash(password);
            },
            async verify({ hash, password }) {
                return await passwordService.verify({ hash, password });
            }
        },
        async sendResetPassword({ user, url }) {
            void sendEmail({
                to: user.email,
                subject: "Reset your password",
                html: `<p>Click the following link to reset your password: <a href="${url}">Reset Password</a></p>`
            });
        },
        async onExistingUserSignUp({ user }) {
            void sendEmail({
                to: user.email,
                subject: "New signup attempt detected",
                html: `<p>A signup attempt was detected using your email address. If this wasn't you, you can safely ignore this email.</p>`
            });
        },
        async onPasswordReset({ user }) {
            void sendEmail({
                to: user.email,
                subject: "Password changed successfully",
                html: `<p>Your account password has been successfully changed. If you didn't make this change, please contact us immediately.</p>`
            });
        }
    },
    emailVerification: {
        expiresIn: 1000 * 60 * 15,
        autoSignInAfterVerification: true,
        async beforeEmailVerification({ id }) {
            const user = await db.query.users.findFirst({
                where: (users, { eq }) => eq(users.id, id)
            });
            if (!user) throw new Error("user not found");
            if (user.emailVerified) {
                throw new Error("email is already verified");
            }
        },
        async sendVerificationEmail({ user, url }) {
            void sendEmail({
                to: user.email,
                subject: "Verify your email",
                html: `<p>Click the following link to verify your email: <a href="${url}">Verify Email</a></p>`
            });
        }
    },
    database: drizzleAdapter(db, { provider: "pg", usePlural: true }),
    rateLimit: {
        enabled: true,
        max: 100,
        window: 60,
        storage: "secondary-storage",
        customRules: {
            "/sign-in/**": { window: 60, max: 5 },
            "/sign-up/**": { window: 60, max: 5 },
            "/change-password": { window: 60, max: 5 },
            "/change-email": { window: 60, max: 5 },
            "/request-password-reset": { window: 60, max: 3 },
            "/forget-password/**": { window: 60, max: 3 },
            "/reset-password": { window: 60, max: 3 },
            "/reset-password/**": { window: 60, max: 3 },
            "/send-verification-email": { window: 60, max: 3 },
            "/verify-email": { window: 60, max: 5 },
            "/two-factor/**": { window: 60, max: 5 },
            "/passkey/**": { window: 60, max: 10 },
            "**": { window: 60, max: 100 }
        }
    },
    user: {
        changeEmail: {
            enabled: true,
            updateEmailWithoutVerification: false,
            async sendChangeEmailConfirmation({ user, url, newEmail }) {
                void sendEmail({
                    to: newEmail,
                    subject: "Confirm your new email address",
                    html: `<p>Click the following link to confirm your new email address: <a href="${url}">Confirm Email</a></p>`
                });
                void sendEmail({
                    to: user.email,
                    subject: "Email change requested",
                    html: `<p>A request was made to change your email address. If this wasn't you, you can safely ignore this email.</p>`
                });
            }
        },
        deleteUser: {
            enabled: true,
            deleteTokenExpiresIn: 1000 * 60 * 15,
            async beforeDelete(user) {
                void sendEmail({
                    to: user.email,
                    subject: "Account deletion requested",
                    html: `<p>A request was made to delete your account. If this wasn't you, you can safely ignore this email.</p>`
                });
            },
            async sendDeleteAccountVerification({ user, url }) {
                void sendEmail({
                    to: user.email,
                    subject: "Confirm your account deletion",
                    html: `<p>Click the following link to confirm your account deletion: <a href="${url}">Delete Account</a></p>`
                });
            }
        }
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
    plugins: [admin(), lastLoginMethod(), twoFactor(), passkey(), nextCookies()]
});

export type AuthUser = typeof auth.$Infer.Session.user;
export type AuthSession = typeof auth.$Infer.Session.session;
