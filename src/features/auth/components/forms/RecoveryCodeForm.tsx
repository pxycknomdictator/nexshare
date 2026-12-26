"use client";

import Link from "next/link";

export function RecoveryCodeForm() {
    return (
        <div>
            <form className="p-4">
                <section>
                    <h1 className="text-2xl font-medium">
                        Recovery code form!
                    </h1>
                </section>
                <section className="space-y-2">
                    <div>
                        <label htmlFor="recovery_code">Recovery code</label>
                        <input
                            type="text"
                            id="recovery_code"
                            name="recovery_code"
                        />
                    </div>
                    <div>
                        <input
                            type="checkbox"
                            id="trustDevice"
                            name="trustDevice"
                        />
                        <label htmlFor="trustDevice">
                            Trust this device for 30 days
                        </label>
                    </div>
                </section>
                <section>
                    <button type="submit">Verify</button>
                    <div>
                        Don't have recovery codes?{" "}
                        <Link href="/two-factor/authenticator-app">
                            Authenticator app
                        </Link>
                    </div>
                </section>
            </form>
        </div>
    );
}
