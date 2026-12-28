import { NextResponse } from "next/server";
import { adminGuard } from "@/lib/adminAuth";
import { getTransporter, siteUrl } from "@/lib/mailer";
import { newsletterMailOptions } from "@/lib/newsletterSender";
import { issueEmail } from "@/lib/newsletterEmail";
import { countSent, isValidEmail, listRecipients, normalizeEmail, recordSend } from "@/lib/subscribers";
import { getNewsletterIssueForSending } from "@/services/newsService";
import { readJson } from "@/lib/readJson";

// Sends a newsletter issue. Private: needs `Authorization: Bearer <NEWSLETTER_ADMIN_TOKEN>`;
// 5 wrong tokens from one IP lock it out for 15 minutes. Easiest to call with
// `npm run newsletter` (scripts/newsletter.mjs):
//
//   POST /api/newsletter/send  { "issueId": "…", "dryRun": true }   count recipients only
//   POST /api/newsletter/send  { "issueId": "…", "testTo": "you@…" } send one test email
//   POST /api/newsletter/send  { "issueId": "…", "limit": 50 }      send to at most 50 subscribers
//   POST /api/newsletter/send  { "issueId": "…" }                   send to all subscribers
//
// Every send is recorded, so running it again never sends anyone the same issue
// twice, and a send that stopped halfway continues where it stopped. `limit` keeps
// each call short (Cloudflare drops requests after 100 s); the reply's `remaining`
// says how many are still to go. See docs/NEWSLETTER_PLAN.md, section 8.

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// True while a send is running. One server process, so memory is enough.
let sending = false;

const unsubscribeLink = (token) => `${siteUrl()}/newsletter/unsubscribe?token=${token}`;
const oneClickLink = (token) => `${siteUrl()}/api/newsletter/unsubscribe?token=${token}`;

async function sendTo(issue, to, token) {
  const mail = issueEmail(issue, { unsubscribeUrl: unsubscribeLink(token) });
  await getTransporter().sendMail({
    ...newsletterMailOptions(),
    to,
    subject: mail.subject,
    html: mail.html,
    text: mail.text,
    // Gives Gmail and Outlook their own one-click "Unsubscribe" button.
    list: { unsubscribe: oneClickLink(token) },
    headers: { "List-Unsubscribe-Post": "List-Unsubscribe=One-Click" },
  });
}

export async function POST(request) {
  const denied = adminGuard(request);
  if (denied) return denied;

  const body = await readJson(request);
  if (!body) return NextResponse.json({ error: "Send JSON: { issueId, testTo?, dryRun? }" }, { status: 400 });

  const issue = getNewsletterIssueForSending(body.issueId);
  if (!issue) return NextResponse.json({ error: `No issue with id "${body.issueId}"` }, { status: 404 });

  try {
    if (body.testTo) {
      const to = normalizeEmail(body.testTo);
      if (!isValidEmail(to)) return NextResponse.json({ error: "testTo is not a valid email address" }, { status: 400 });
      // A test email's unsubscribe link deliberately leads nowhere.
      await sendTo(issue, to, "test-email-no-subscriber");
      return NextResponse.json({ issueId: issue.id, test: true, sentTo: to });
    }

    if (issue.draft) {
      return NextResponse.json({ error: "This issue is a draft. Remove `draft: true` and deploy before sending it to subscribers." }, { status: 400 });
    }

    const allRecipients = listRecipients(issue.id);
    const limit = Number.isInteger(body.limit) && body.limit > 0 ? body.limit : allRecipients.length;
    const recipients = allRecipients.slice(0, limit);
    const alreadySent = countSent(issue.id);
    if (body.dryRun) {
      return NextResponse.json({ issueId: issue.id, dryRun: true, toSend: allRecipients.length, alreadySent });
    }

    // Two sends at once would both see the same people as "not sent" and email them twice.
    if (sending) {
      return NextResponse.json({ error: "A send is still running. Wait for it to finish, then run the command again." }, { status: 409 });
    }
    sending = true;
    try {
      const delay = Number(process.env.NEWSLETTER_SEND_DELAY_MS ?? 1000);
      let sent = 0;
      const failed = [];
      for (const [i, subscriber] of recipients.entries()) {
        try {
          await sendTo(issue, subscriber.email, subscriber.unsubscribe_token);
          recordSend(issue.id, subscriber.id);
          sent += 1;
        } catch (err) {
          recordSend(issue.id, subscriber.id, String(err?.message ?? err).slice(0, 500));
          failed.push({ email: subscriber.email, error: String(err?.message ?? err) });
        }
        if (i < recipients.length - 1) await sleep(delay);
      }

      const remaining = allRecipients.length - recipients.length;
      console.log(`Newsletter ${issue.id}: sent ${sent}, failed ${failed.length}, sent before ${alreadySent}, remaining ${remaining}`);
      return NextResponse.json({ issueId: issue.id, sent, failed, alreadySent, remaining });
    } finally {
      sending = false;
    }
  } catch (err) {
    console.error("Newsletter send error:", err);
    return NextResponse.json({ error: String(err?.message ?? err) }, { status: 500 });
  }
}
