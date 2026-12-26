"use client";

import Link from "next/link";

export function ResetPasswordForm() {
    return (
        <div>
            <form className="p-4">
                <section>
                    <h1 className="text-2xl font-medium">Reset Password</h1>
                </section>
                <section className="space-y-2">
                    <div>
                        <label htmlFor="newPassword">New Password</label>
                        <input
                            type="password"
                            id="newPassword"
                            name="newPassword"
                        />
                    </div>
                </section>
                <section>
                    <button type="submit">Reset Password</button>
                    <span>
                        Remember your password?{" "}
                        <Link href="/sign-in">Sign in</Link>
                    </span>
                </section>
            </form>
        </div>
    );
}
