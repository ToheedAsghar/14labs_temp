// Self-check for the contact form rules: node scripts/check-contact.mjs
import assert from "node:assert/strict";
import { readContact } from "../src/lib/contactForm.js";
import { readJson } from "../src/lib/readJson.js";

const ok = { name: " A ", email: "a@example.com", message: "Hi" };
assert.equal(readContact(ok).data.name, "A");
assert.match(readContact({ ...ok, email: "a".repeat(47000) + "@x.com" }).error, /too long/);
assert.match(readContact({ ...ok, message: "m".repeat(5001) }).error, /too long/);
assert.match(readContact({ ...ok, email: "a@b" }).error, /full email/);
assert.equal(readContact({ ...ok, name: ["x"] }).error, "Invalid request");
assert.equal(readContact({ ...ok, message: "" }).error, "Missing required fields");
assert.equal(readContact(null).error, "Missing required fields");
for (const email of ["x@y..com", "<x>@y.com", '"q@w.com', "a(@b.com", ".a@b.com", "a..b@c.com", "a@-b.com", "a@b.c0m"]) {
    assert.ok(readContact({ ...ok, email }).error, email);
}
for (const email of ["a.b+c@sub.example.co.uk", "o'neil@uet.edu.pk", "ü@exämple.com", "a@xn--bcher-kva.example"]) {
    assert.ok(readContact({ ...ok, email }).data, email);
}

const req = (body) => new Request("http://x", { method: "POST", body });
assert.deepEqual(await readJson(req('{"a":1}')), { a: 1 });
assert.equal(await readJson(req("{")), null);
assert.equal(await readJson(req(JSON.stringify("m".repeat(70000)))), null);
console.log("contact form checks passed");
