// One email check for the contact form and the newsletter.
// Name part: no leading, trailing or double dots. Domain: dot-separated labels and a letter ending.
const atom = "[\\p{L}\\p{M}\\p{N}!#$%&'*+/=?^_`{|}~-]+";
const label = "[\\p{L}\\p{M}\\p{N}]+(?:-+[\\p{L}\\p{M}\\p{N}]+)*";
const EMAIL = new RegExp(`^${atom}(?:\\.${atom})*@(?:${label}\\.)+(?:\\p{L}[\\p{L}\\p{M}]+|xn--[a-z0-9-]+)$`, "iu");

// The length check runs first, so the pattern only ever sees short input.
export const isValidEmail = (email) => email.length <= 254 && EMAIL.test(email);
