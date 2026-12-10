import os from "node:os";
import crypto from "node:crypto";
import * as argon2 from "argon2";

type VerifyPasswordParams = {
    hash: string;
    password: string;
};

class PasswordService {
    private readonly argon2HashOptions: argon2.HashOptions = {
        type: argon2.argon2id,
        hashLength: 69,
        parallelism: os.cpus().length,
        memoryCost: 2 ** 16,
        salt: crypto.randomBytes(16),
        secret: this.getArgon2Key()
    };

    private readonly argon2VerifyOptions: argon2.VerifyOptions = {
        secret: this.getArgon2Key()
    };

    private getArgon2Key() {
        const secretKey = process.env.ARGON2_SECRET;
        if (!secretKey) {
            throw new Error("ARGON2_SECRET environment variable is not set");
        }
        return Buffer.from(secretKey, "hex");
    }

    public async hash(password: string): Promise<string> {
        try {
            const hashed = await argon2.hash(password, this.argon2HashOptions);
            return hashed;
        } catch (e) {
            const message = e instanceof Error ? e.message : String(e);
            throw new Error("failed to hash password: ", { cause: message });
        }
    }

    public async verify({
        hash,
        password
    }: VerifyPasswordParams): Promise<boolean> {
        try {
            const isMatch = await argon2.verify(
                hash,
                password,
                this.argon2VerifyOptions
            );
            return isMatch;
        } catch (e) {
            const message = e instanceof Error ? e.message : String(e);
            throw new Error("failed to verify password: ", { cause: message });
        }
    }
}

export const passwordService = new PasswordService();
