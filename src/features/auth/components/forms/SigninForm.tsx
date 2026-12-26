"use client";

import Link from "next/link";

export function SigninForm() {
    return (
        <div>
            <form className="p-4">
                <section>
                    <h1 className="text-2xl font-medium">Sign in!</h1>
                </section>
                <section className="space-y-2">
                    <div>
                        <label htmlFor="email">Email</label>
                        <input type="email" id="email" name="email" />
                    </div>
                    <div>
                        <div>
                            <label htmlFor="password">Password</label>
                            <Link href="/forgot-password">
                                Forgot Password?
                            </Link>
                        </div>
                        <input type="password" id="password" name="password" />
                    </div>
                    <div>
                        <input
                            type="checkbox"
                            id="rememberMe"
                            name="rememberMe"
                        />
                        <label htmlFor="rememberMe">Remember me</label>
                    </div>
                </section>
                <section>
                    <button type="submit">Sign in</button>
                    <span>
                        Don't have an account?{" "}
                        <Link href="/sign-up">Sign up</Link>
                    </span>
                    <div>
                        <button type="button">Github</button>
                        <button type="button">Microsoft</button>
                    </div>
                </section>
            </form>
        </div>
    );
}
