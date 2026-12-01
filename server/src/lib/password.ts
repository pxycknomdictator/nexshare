import * as argon2 from "argon2";

const argon2Options: argon2.HashOptions = {
    version: argon2.argon2id,
    hashLength: parseInt(process.env.ARGON2_HASH_LENGTH!),
    memoryCost: parseInt(process.env.ARGON2_MEMORY_COST!),
    timeCost: parseInt(process.env.ARGON2_TIME_COST!),
    secret: Buffer.from(process.env.ARGON2_SECRET!, "hex")
};

export async function hashPassword(password: string): Promise<string> {
    try {
        const hash = await argon2.hash(password, argon2Options);
        return hash;
    } catch (e) {
        const errorMessage = e instanceof Error ? e.message : String(e);
        throw new Error("failed to hash password:", { cause: errorMessage });
    }
}

type VerifyPasswordProps = {
    hash: string;
    password: string;
};

export async function verifyPassword({
    hash,
    password
}: VerifyPasswordProps): Promise<boolean> {
    try {
        const verify = await argon2.verify(hash, password, {
            secret: argon2Options.secret
        });
        return verify;
    } catch (e) {
        const errorMessage = e instanceof Error ? e.message : String(e);
        throw new Error("failed to verify password:", { cause: errorMessage });
    }
}
