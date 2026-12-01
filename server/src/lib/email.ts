import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

type EmailProps = {
    to: string | string[];
    subject: string;
    html: string;
};

export async function sendEmail({ to, subject, html }: EmailProps) {
    const from = process.env.RESEND_FROM_EMAIL || "";
    try {
        const { error } = await resend.emails.send({ from, to, subject, html });
        if (error) {
            throw new Error("failed to send email:", { cause: error.message });
        }
        return null;
    } catch (e) {
        const errorMessage = e instanceof Error ? e.message : String(e);
        throw new Error("failed to send email:", { cause: errorMessage });
    }
}
