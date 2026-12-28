// The services page became the AI engineering page. A route handler, not a redirect in
// next.config, because Next.js leaves the security headers off config redirects.
export const GET = () => new Response(null, { status: 308, headers: { Location: "/ai-engineering" } });
