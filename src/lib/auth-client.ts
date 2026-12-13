import type { auth } from "@/lib/auth";
import { createAuthClient } from "better-auth/react";
import {
    adminClient,
    lastLoginMethodClient,
    twoFactorClient,
    inferAdditionalFields
} from "better-auth/client/plugins";
import { passkeyClient } from "@better-auth/passkey/client";

export const authClient = createAuthClient({
    baseURL: process.env.NEXT_BETTER_AUTH_URL,
    plugins: [
        adminClient(),
        lastLoginMethodClient(),
        twoFactorClient(),
        passkeyClient(),
        inferAdditionalFields<typeof auth>()
    ]
});
