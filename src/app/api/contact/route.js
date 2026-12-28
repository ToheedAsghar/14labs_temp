import { NextResponse } from "next/server";
import { defaultSender, escapeHtml, getTransporter } from "@/lib/mailer";
import { allow, clientIp } from "@/lib/rateLimit";
import { readContact } from "@/lib/contactForm";
import { readJson } from "@/lib/readJson";

const DESTINATION = "contact@14labs.co";
const TEN_MINUTES = 10 * 60 * 1000;

export async function POST(request) {
    try {
        const body = await readJson(request);
        if (body?.company) return NextResponse.json({ ok: true }); // bot: pretend it worked

        const { data, error } = readContact(body);
        if (error) return NextResponse.json({ error }, { status: 400 });

        if (!allow(`contact:${clientIp(request)}`, 5, TEN_MINUTES)) {
            return NextResponse.json(
                { error: "Too many messages. Please try again later or email us directly." },
                { status: 429 }
            );
        }

        const { name, email, subject, message } = data;

        const emailSubject = subject || `Message from ${name}`;
        const messageText = message || "(No message)";

        await getTransporter().sendMail({
            from: `"14Labs Website" <${defaultSender()}>`,
            to: DESTINATION,
            replyTo: email,
            subject: `[Contact Form] ${emailSubject}`,
            text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject || "(No subject)"}\n\n${messageText}`,
            html: `
                <div style="font-family: sans-serif; max-width: 600px;">
                    <h2 style="color: #0a3b60;">New contact form submission</h2>
                    <p><strong>Name:</strong> ${escapeHtml(name)}</p>
                    <p><strong>Email:</strong> ${escapeHtml(email)}</p>
                    <p><strong>Subject:</strong> ${escapeHtml(subject || "(No subject)")}</p>
                    <p><strong>Message:</strong></p>
                    <p style="white-space: pre-wrap; padding: 12px; background: #f5f5f5; border-radius: 8px;">${escapeHtml(messageText)}</p>
                </div>
            `,
        });

        return NextResponse.json({ ok: true });
    } catch (err) {
        console.error("Contact form error:", err);
        return NextResponse.json(
            { error: "Failed to send message" },
            { status: 500 }
        );
    }
}
