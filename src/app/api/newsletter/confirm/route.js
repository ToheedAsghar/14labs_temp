import { NextResponse } from "next/server";
import { confirmSubscription } from "@/lib/subscribers";
import { readJson } from "@/lib/readJson";

// POST { token } -> confirms a subscription. Called by the button on
// /newsletter/confirm, never by opening the emailed link itself, so email
// scanners that open links can't confirm anyone.
export async function POST(request) {
  try {
    const token = (await readJson(request))?.token;
    const email = confirmSubscription(token);
    if (!email) {
      return NextResponse.json({ error: "This link is invalid or has expired." }, { status: 400 });
    }
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Newsletter confirm error:", err);
    return NextResponse.json({ error: "Something went wrong. Please try again later." }, { status: 500 });
  }
}
