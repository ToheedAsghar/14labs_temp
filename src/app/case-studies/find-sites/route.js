// An older address of the Find Sites page. A route handler, not a redirect in
// next.config, because Next.js leaves the security headers off config redirects.
export const GET = () => new Response(null, { status: 308, headers: { Location: "/case-studies/find-sites-workflow" } });
