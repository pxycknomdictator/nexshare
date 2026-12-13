import { Resend } from "resend";

if (!process.env.RESEND_API_KEY) {
    throw new Error("RESEND_API_KEY environment variable is not set");
}

const resend = new Resend(process.env.RESEND_API_KEY);

type SendEmailParams = {
    to: string | string[];
    subject: string;
    html: string;
};

export async function sendEmail({ to, subject, html }: SendEmailParams) {
    const from = process.env.RESEND_FROM_EMAIL || "noreply@nexshare.com";
    try {
        const { error } = await resend.emails.send({ from, to, subject, html });
        if (error) throw new Error(error.message);
    } catch (e) {
        const message = e instanceof Error ? e.message : "Unknown error";
        throw new Error("filed to send email: ", { cause: message });
    }
}
