export const SITE_URL = "https://14labs.co";

// Metadata for a page with its own title, description and share image. A page's
// `openGraph` and `twitter` replace the root layout's whole objects, so both are
// written out in full here; with only `openGraph`, X shows the generic site card.
// `image`: a file in public/media; without it the site's own card is used.
export function pageMetadata({ title, description, path, image, imageAlt = "" }) {
  const images = [image ? { url: `/media/${image}`, alt: imageAlt } : { url: "/og.png", width: 1200, height: 630, alt: "14Labs" }];
  return {
    title,
    description,
    // The one address search engines should list, also for /contact?topic=… and the staging site.
    alternates: { canonical: path },
    openGraph: { type: "website", siteName: "14Labs", url: path, title, description, images },
    twitter: { card: "summary_large_image", site: "@14labs_co", title, description, images },
  };
}
