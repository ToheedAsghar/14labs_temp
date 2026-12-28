import { NextResponse } from "next/server";
import { getTransporter, siteUrl } from "@/lib/mailer";
import { newsletterMailOptions } from "@/lib/newsletterSender";
import { confirmationEmail } from "@/lib/newsletterEmail";
import { forgetConfirmationSent, isValidEmail, normalizeEmail, requestSubscription } from "@/lib/subscribers";
import { allow, clientIp } from "@/lib/rateLimit";
import { readJson } from "@/lib/readJson";

const TEN_MINUTES = 10 * 60 * 1000;
const ONE_DAY = 24 * 60 * 60 * 1000;

// POST { email, company } -> sends a confirmation email.
// The reply is the same whether or not the address is already subscribed, so
// nobody can use the form to find out who subscribes. `company` is a hidden
// field that people never fill in; bots often do.
export async function POST(request) {
  const body = await readJson(request);
  if (!body) return NextResponse.json({ error: "Invalid request" }, { status: 400 });

  if (body.company) return NextResponse.json({ ok: true }); // bot: pretend it worked

  const email = normalizeEmail(body.email);
  if (!isValidEmail(email)) {
    return NextResponse.json({ error: "Please enter a full email address, like name@example.com." }, { status: 400 });
  }

  if (!allow(`ip:${clientIp(request)}`, 5, TEN_MINUTES) || !allow(`email:${email}`, 5, ONE_DAY)) {
    return NextResponse.json({ error: "Too many attempts. Please try again later." }, { status: 429 });
  }

  let token;
  try {
    token = requestSubscription(email);
  } catch (err) {
    console.error("Newsletter storage error:", err);
    return NextResponse.json({ error: "Signup isn't available right now. Please try again later." }, { status: 503 });
  }

  if (token) {
    try {
      const mail = confirmationEmail({ confirmUrl: `${siteUrl()}/newsletter/confirm?token=${token}` });
      await getTransporter().sendMail({ ...newsletterMailOptions(), to: email, ...mail });
    } catch (err) {
      console.error("Newsletter confirmation email error:", err);
      forgetConfirmationSent(email);
      return NextResponse.json({ error: "We couldn't send the confirmation email. Please try again later." }, { status: 500 });
    }
  }

  return NextResponse.json({ ok: true });
}
