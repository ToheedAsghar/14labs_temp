// The request's JSON body, or null if it isn't valid JSON or is larger than `maxBytes`.
// Stops reading at the limit, so a huge request is never held in memory.
export async function readJson(request, maxBytes = 64 * 1024) {
    const chunks = [];
    let size = 0;
    try {
        for await (const chunk of request.body ?? []) {
            size += chunk.length;
            if (size > maxBytes) return null;
            chunks.push(chunk);
        }
        return JSON.parse(Buffer.concat(chunks).toString("utf8"));
    } catch {
        return null;
    }
}
