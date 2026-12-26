"use client";

import Link from "next/link";

export function TOTPForm() {
    return (
        <div>
            <form className="p-4">
                <section>
                    <h1 className="text-2xl font-medium">TOTP form!</h1>
                </section>
                <section className="space-y-2">
                    <div>
                        <label htmlFor="totp">TOTP</label>
                        <input type="text" id="totp" name="totp" />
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
                        Don't have an auth app?{" "}
                        <Link href="/two-factor/recovery-code">
                            Recovery codes
                        </Link>
                    </div>
                </section>
            </form>
        </div>
    );
}
