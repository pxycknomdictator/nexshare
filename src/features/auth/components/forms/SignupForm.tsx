"use client";

import Link from "next/link";

export function SignupForm() {
    return (
        <div>
            <form className="p-4">
                <section>
                    <h1 className="text-2xl font-medium">Sign up!</h1>
                </section>
                <section className="space-y-2">
                    <div>
                        <label htmlFor="name">Name</label>
                        <input type="text" id="name" name="name" />
                    </div>
                    <div>
                        <label htmlFor="email">Email</label>
                        <input type="email" id="email" name="email" />
                    </div>
                    <div>
                        <label htmlFor="password">Password</label>
                        <input type="password" id="password" name="password" />
                    </div>
                </section>
                <section>
                    <button type="submit">Sign up</button>
                    <span>
                        Already have an account?{" "}
                        <Link href="/sign-in">Sign in</Link>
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
