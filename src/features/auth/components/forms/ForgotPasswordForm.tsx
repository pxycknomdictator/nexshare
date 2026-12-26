"use client";

import Link from "next/link";

export function ForgotPasswordForm() {
    return (
        <div>
            <form className="p-4">
                <section>
                    <h1 className="text-2xl font-medium">Forgot Password?</h1>
                </section>
                <section className="space-y-2">
                    <div>
                        <label htmlFor="email">Email</label>
                        <input type="email" id="email" name="email" />
                    </div>
                </section>
                <section>
                    <button type="submit">Send Reset Link</button>
                    <span>
                        Remember your password?{" "}
                        <Link href="/sign-in">Sign in</Link>
                    </span>
                </section>
            </form>
        </div>
    );
}
