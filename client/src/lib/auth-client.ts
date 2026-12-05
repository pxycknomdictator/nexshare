import { createAuthClient } from "better-auth/react";
import {
    adminClient,
    twoFactorClient,
    lastLoginMethodClient,
    magicLinkClient
} from "better-auth/client/plugins";
import { passkeyClient } from "@better-auth/passkey/client";

export const authClient = createAuthClient({
    baseURL: import.meta.env.VITE_SERVER_ORIGIN,
    plugins: [
        adminClient(),
        twoFactorClient(),
        lastLoginMethodClient(),
        magicLinkClient(),
        passkeyClient()
    ]
});
