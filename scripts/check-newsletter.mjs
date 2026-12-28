// Self-check for rate limits and signup retries: node scripts/check-newsletter.mjs
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { allow } from "../src/lib/rateLimit.js";

// A short-window cleanup must not wipe a day-long counter.
const realNow = Date.now;
let time = realNow();
Date.now = () => time;
for (let i = 0; i < 5; i++) allow("email:a", 5, 86_400_000);
time += 11 * 60_000;
for (let i = 0; i < 5001; i++) allow(`ip:${i}`, 5, 600_000);
assert.equal(allow("email:a", 5, 86_400_000), false);
Date.now = realNow;

const dir = fs.mkdtempSync(path.join(os.tmpdir(), "nl-"));
process.env.DATA_DIR = dir;
const { confirmSubscription, findPendingByToken, forgetConfirmationSent, listRecipients, listSubscribers, normalizeEmail, recordSend, requestSubscription, unsubscribe } = await import("../src/lib/subscribers.js");
assert.ok(requestSubscription("a@example.com"));
assert.equal(requestSubscription("a@example.com"), null); // just sent
forgetConfirmationSent("a@example.com"); // the send failed
assert.ok(requestSubscription("a@example.com"));
assert.equal(normalizeEmail({ toString: 1 }), ""); // malformed input must not throw

// Someone else entering an unsubscribed address changes nothing until its owner confirms.
const statusOf = (email) => listSubscribers().subscribers.find((s) => s.email === email)?.status;
const token = requestSubscription("b@example.com");
const { id, unsubscribe_token: leave } = findPendingByToken(token);
assert.equal(confirmSubscription(token), "b@example.com");
recordSend("issue-1", id);
assert.ok(unsubscribe(leave));
const again = requestSubscription("b@example.com");
assert.ok(again);
assert.equal(statusOf("b@example.com"), "unsubscribed");
assert.equal(confirmSubscription(again), "b@example.com");
assert.equal(statusOf("b@example.com"), "confirmed");
assert.equal(listRecipients("issue-1").length, 0); // already had this issue

// A new subscriber never inherits the sends of a deleted one.
recordSend("issue-1", id + 1);
const fresh = requestSubscription("c@example.com");
assert.equal(findPendingByToken(fresh).id, id + 1);
confirmSubscription(fresh);
assert.equal(listRecipients("issue-1").length, 1);
console.log("newsletter checks passed");
