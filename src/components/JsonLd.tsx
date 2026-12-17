import type { Graph } from "schema-dts";

import { site } from "@/lib/site";
import { courses, education, expertise } from "@/lib/content";

/**
 * Structured data describing Dagna as a Person, the website, and the profile page.
 * Validate with https://search.google.com/test/rich-results or https://validator.schema.org.
 */
export function JsonLd() {
  const personId = `${site.url}/#person`;
  const websiteId = `${site.url}/#website`;

  const graph: Graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": personId,
        name: site.name,
        givenName: site.givenName,
        familyName: site.familyName,
        jobTitle: site.jobTitle,
        description: site.description,
        url: site.url,
        image: `${site.url}/opengraph-image`,
        email: `mailto:${site.email}`,
        address: {
          "@type": "PostalAddress",
          addressLocality: site.location.city,
          addressCountry: site.location.countryCode,
        },
        homeLocation: {
          "@type": "Place",
          name: `${site.location.city}, ${site.location.country}`,
        },
        knowsAbout: [...expertise],
        knowsLanguage: "en",
        alumniOf: education.map((e) => ({
          "@type": "CollegeOrUniversity" as const,
          name: e.institution,
        })),
        hasCredential: [
          ...education.map((e) => ({
            "@type": "EducationalOccupationalCredential" as const,
            name: e.qualification,
            credentialCategory: "degree",
            recognizedBy: {
              "@type": "CollegeOrUniversity" as const,
              name: e.institution,
            },
          })),
          ...courses.map((c) => ({
            "@type": "EducationalOccupationalCredential" as const,
            name: c.title,
            credentialCategory: "certificate",
            recognizedBy: { "@type": "Organization" as const, name: c.provider },
          })),
        ],
        sameAs: [site.links.linkedin, site.links.elsbeth],
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: site.url,
        name: site.name,
        description: site.description,
        inLanguage: site.language,
        publisher: { "@id": personId },
      },
      {
        "@type": "ProfilePage",
        "@id": `${site.url}/#profilepage`,
        url: site.url,
        name: site.title,
        inLanguage: site.language,
        isPartOf: { "@id": websiteId },
        mainEntity: { "@id": personId },
        dateModified: site.lastModified,
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      // Escape "<" so the payload can never close the script tag.
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(graph).replace(/</g, "\\u003c"),
      }}
    />
  );
}
