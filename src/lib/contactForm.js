// Limits and checks for the contact form, shared by the form and the API route.
import { isValidEmail } from "./email.js";

export const CONTACT_LIMITS = { name: 100, email: 254, subject: 200, message: 5000 };

// Returns { data } with trimmed fields, or { error } with a message for the visitor.
export function readContact(body) {
    const data = {};
    for (const [field, limit] of Object.entries(CONTACT_LIMITS)) {
        const value = body?.[field] ?? "";
        if (typeof value !== "string") return { error: "Invalid request" };
        data[field] = value.trim();
        if (data[field].length > limit) return { error: `The ${field} is too long (${limit} characters at most).` };
    }
    // Subject and message are each optional, but at least one must be filled in.
    if (!data.name || !data.email || (!data.subject && !data.message)) return { error: "Missing required fields" };
    if (!isValidEmail(data.email)) {
        return { error: "Please enter a full email address, like name@example.com." };
    }
    return { data };
}
