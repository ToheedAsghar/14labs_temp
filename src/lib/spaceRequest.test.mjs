import assert from "node:assert/strict";
import { test } from "node:test";
import { articleFor, formatSize, mailtoLink, requestMessage, sampleRange, sampleSize } from "./spaceRequest.js";

// The sentence of the email, without the greeting and the closing.
const sentence = (use, min, max) => requestMessage({ use, city: "Dallas", min, max }).split("\n")[2];

test("the email names the business, city and size range", () => {
  assert.equal(sentence("bank branch", "4,000", "6,000"), "We’re looking for a bank branch in Dallas, between 4,000 and 6,000 square feet.");
});

test("sizes in the wrong order are swapped", () => {
  assert.equal(sentence("gym", "9,000", "3,000"), "We’re looking for a gym in Dallas, between 3,000 and 9,000 square feet.");
});

test("missing or equal sizes still make a sentence", () => {
  assert.equal(sentence("office", "5,000", ""), "We’re looking for an office in Dallas, at least 5,000 square feet.");
  assert.equal(sentence("shop", "", "5,000"), "We’re looking for a shop in Dallas, up to 5,000 square feet.");
  assert.equal(sentence("shop", "5,000", "5,000"), "We’re looking for a shop in Dallas, about 5,000 square feet.");
  assert.equal(sentence("shop", "", ""), "We’re looking for a shop in Dallas.");
});

test("an empty business becomes \"space\" and extra spaces go", () => {
  assert.equal(sentence("  ", "", ""), "We’re looking for a space in Dallas.");
  assert.equal(sentence("  coffee   shop ", "", ""), "We’re looking for a coffee shop in Dallas.");
});

test("\"a\" or \"an\" follows the sound of the first word", () => {
  for (const words of ["office", "ice cream shop", "urgent care clinic", "umbrella shop"]) assert.equal(articleFor(words), "an", words);
  for (const words of ["gym", "university", "one-room office", ""]) assert.equal(articleFor(words), "a", words);
});

test("a typed size keeps only its digits, seven at most", () => {
  assert.equal(formatSize("4000 sq ft"), "4,000");
  assert.equal(formatSize("000012"), "12");
  assert.equal(formatSize("99999999999"), "9,999,999");
  assert.equal(formatSize("abc"), "");
  assert.equal(formatSize("0"), "");
});

test("typed text can't add fields to the mail link", () => {
  const link = mailtoLink({ address: "a@example.com", subject: "Hi", message: "x&cc=b@example.com\n?bcc=c" });
  assert.equal(link, "mailto:a@example.com?subject=Hi&body=x%26cc%3Db%40example.com%0D%0A%3Fbcc%3Dc");
});

test("sample sizes stay inside the range asked for", () => {
  assert.deepEqual(sampleRange("", "", [4000, 6000]), [4000, 6000]);
  assert.deepEqual(sampleRange("6,000", "4,000", [1, 2]), [4000, 6000]);
  assert.deepEqual(sampleRange("4,000", "", [1, 2]), [4000, 6000]);
  assert.deepEqual(sampleRange("", "6,000", [1, 2]), [4000, 6000]);
  assert.equal(sampleSize([4000, 6000], 0.425), "4,850");
  assert.equal(sampleSize([5, 7], 0.5), "7");
});
