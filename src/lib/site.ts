/**
 * Central site configuration. Used by metadata, JSON-LD, sitemap, robots and the UI.
 *
 * The canonical URL resolves in this order:
 *   1. NEXT_PUBLIC_SITE_URL (set this once a custom domain is connected)
 *   2. VERCEL_PROJECT_PRODUCTION_URL (provided automatically by Vercel)
 *   3. http://localhost:3000 for local development
 */
function resolveSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/$/, "");

  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercel) return `https://${vercel}`;

  return "http://localhost:3000";
}

export const site = {
  url: resolveSiteUrl(),
  name: "Dagna Holdbrook",
  givenName: "Dagna",
  familyName: "Holdbrook",
  title: "Dagna Holdbrook — Brand Strategy & Communications",
  shortTitle: "Dagna Holdbrook",
  jobTitle: "Brand Communication Strategist",
  description:
    "Dagna Holdbrook — brand strategy, communications and copywriting. A portfolio of research, cultural storytelling and purposeful language, based in Accra, Ghana.",
  tagline: "Communication is strategy made human.",
  locale: "en_GB",
  language: "en-GB",
  location: {
    city: "Accra",
    country: "Ghana",
    countryCode: "GH",
  },
  email: "dagnaholdbrook12@gmail.com",
  links: {
    linkedin: "https://www.linkedin.com/in/dagna-holdbrook",
    elsbeth: "https://elsbeth.vercel.app",
  },
  keywords: [
    "Dagna Holdbrook",
    "brand strategist Ghana",
    "brand strategy Accra",
    "communications strategist",
    "copywriter Accra",
    "copywriting Ghana",
    "verbal identity",
    "brand communication",
    "cultural storytelling",
    "Brands and Communications Management",
    "portfolio",
  ],
  colors: {
    paper: "#F2F4F6",
    white: "#F8FAFB",
    ink: "#21191E",
    accent: "#751632",
    ice: "#C5E5FA",
  },
  /** Update when content changes meaningfully; used by the sitemap. */
  lastModified: "2026-12-17",
} as const;

export const navItems = [
  { href: "#work", label: "Work" },
  { href: "#practice", label: "Practice" },
  { href: "#about", label: "About" },
] as const;
