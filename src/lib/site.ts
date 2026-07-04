/** Global site configuration used for SEO, metadata and links. */
export const siteConfig = {
  name: "Calcverse",
  title: "Calcverse — 70+ Free Online Calculators",
  description:
    "A modern collection of 70+ free calculators for finance, health, education, engineering, math, construction, travel, conversions, programming and AI. Fast, private and beautiful.",
  // Set NEXT_PUBLIC_SITE_URL in Vercel for correct canonical/OG URLs.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://calcverse.vercel.app",
  ogImage: "/opengraph-image",
  keywords: [
    "calculator",
    "online calculator",
    "free calculator",
    "finance calculator",
    "EMI calculator",
    "BMI calculator",
    "SIP calculator",
    "scientific calculator",
    "unit converter",
  ],
  author: "Calcverse",
} as const;

export type SiteConfig = typeof siteConfig;
