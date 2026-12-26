"use client";

import Link from "next/link";

export function OTPForm() {
    return (
        <div>
            <form className="p-4">
                <section>
                    <h1 className="text-2xl font-medium">OTP form!</h1>
                </section>
                <section className="space-y-2">
                    <div>
                        <label htmlFor="code">OTP</label>
                        <input type="text" id="code" name="code" />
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
                    <span>
                        Didn't receive the OTP?{" "}
                        <button type="button">Resend OTP</button>
                    </span>
                    <div>
                        Don't have an OTP?{" "}
                        <Link href="/two-factor/authenticator-app">
                            Authenticator app
                        </Link>
                    </div>
                </section>
            </form>
        </div>
    );
}
