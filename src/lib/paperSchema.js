import { SITE_URL } from "@/lib/pageMetadata";

// Search-engine data of a paper, always with its full formal title. A paper under
// review says so, and names no journal: it isn't published there yet.
export function paperSchema(paper, field) {
  const published = paper.status === "published";
  return {
    "@context": "https://schema.org",
    "@type": "ScholarlyArticle",
    headline: paper.title,
    name: paper.title,
    alternateName: paper.plainTitle,
    description: paper.result,
    about: field,
    keywords: paper.topics.join(", "),
    image: `${SITE_URL}/media/${paper.heroImg ?? paper.shareImg}`,
    mainEntityOfPage: `${SITE_URL}/research/${paper.id}`,
    ...(paper.authors.length && { author: paper.authors.map((name) => ({ "@type": "Person", name })) }),
    ...(published
      ? {
          url: paper.url,
          sameAs: `https://doi.org/${paper.doi}`,
          identifier: { "@type": "PropertyValue", propertyID: "DOI", value: paper.doi },
          datePublished: paper.published,
          isPartOf: { "@type": "PublicationVolume", volumeNumber: paper.volume, isPartOf: { "@type": "Periodical", name: paper.venue } },
          ...(paper.pages && { pagination: paper.pages }),
        }
      : { creativeWorkStatus: "Under review" }),
  };
}
