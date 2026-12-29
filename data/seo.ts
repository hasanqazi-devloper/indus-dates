import type { Metadata } from "next";

export interface PageSeoConfig {
  title: string;
  description: string;
  ogImage?: string;
  noIndex?: boolean;
}

export const SITE_SEO = {
  brandName: "INDUS DATES",
  company: "JAK Gateway (Pvt.) Ltd.",
  siteUrl: "https://www.indusdates.com",
  defaultOgImage: "/hero1.jpeg",
  locale: "en_US",
} as const;

export const PAGE_SEO: Record<string, PageSeoConfig> = {
  // Home
  "": {
    title: "Pakistani Aseel Dates Exporter",
    description:
      "Indus Dates (JAK Gateway Pvt. Ltd.) exports Khairpur Aseel, Saudi & Irani dates, Chuhara, and bulk date paste, powder & syrup worldwide.",
  },

  // Company & Legal Pages (6)
  about: {
    title: "About Indus Dates",
    description:
      "Learn about JAK Gateway (Pvt.) Ltd., Khairpur sourcing, grading standards, and B2B date export operations.",
  },
  "contact-us": {
    title: "Contact Export Desk",
    description:
      "Request bulk export quotes, container specs, samples, and private-label support from Indus Dates.",
  },
  "export-markets": {
    title: "Global Export Markets",
    description:
      "Bulk date supply and container shipments across the Middle East, Europe, Asia, and North America.",
  },
  "quality-certification": {
    title: "Quality & Certifications",
    description:
      "Export compliance, phytosanitary checks, food safety standards, and batch inspection at Indus Dates.",
  },
  "privacy-policy": {
    title: "Privacy Policy",
    description:
      "How Indus Dates and JAK Gateway (Pvt.) Ltd. collect, use, and protect inquiry and visitor data.",
    noIndex: true,
  },
  terms: {
    title: "Terms & Conditions",
    description:
      "Commercial inquiry terms, export documentation scope, and website usage terms for Indus Dates.",
    noIndex: true,
  },

  // Pakistani Dates (10)
  "fresh-table-dates": {
    title: "Fresh Table Dates Export",
    description:
      "Farm-direct Pakistani fresh table dates for wholesale retail and global B2B export.",
  },
  "aseel-dates-select": {
    title: "Aseel Dates Select Grade",
    description:
      "Select-grade Khairpur Aseel dates with uniform sizing for export markets.",
  },
  "aseel-dates-gaq": {
    title: "Aseel Dates GAQ Bulk Export",
    description:
      "Fair Average Quality Pakistani Aseel dates for bulk wholesale containers.",
  },
  "aseel-dates-faq": {
    title: "Aseel Dates FAQ Grade",
    description:
      "Commercial FAQ grade Aseel dates supplied by Indus Dates for global buyers.",
  },
  "aseel-dates-industrial": {
    title: "Aseel Dates Industrial",
    description:
      "Bulk Aseel dates for food processing, baking, and ingredient manufacturing.",
  },
  "begum-jungi": {
    title: "Begum Jungi Dates Export",
    description:
      "Firm, long-shelf-life Pakistani Begum Jungi dates for export distribution.",
  },
  "turbat-mix": {
    title: "Turbat Mix Dates Wholesale",
    description:
      "Balanced Turbat mix dates sourced for bulk trading and retail packing.",
  },
  "organic-dates": {
    title: "Organic Dates Bulk Export",
    description:
      "Cleanly sourced organic dates prepared for international food importers.",
  },
  "dry-dates-brown-chuhara": {
    title: "Brown Chuhara Dry Dates",
    description:
      "Dried brown Chuhara dates in export-ready sacks for wholesale buyers.",
  },
  "dry-dates-yellow-chuhara": {
    title: "Yellow Chuhara Dry Dates",
    description:
      "Dried yellow Chuhara dates with consistent grading for global trade.",
  },

  // Saudi Dates (4)
  ajwa: {
    title: "Ajwa Dates Wholesale Export",
    description:
      "Premium Ajwa dates supplied for retail chains and bulk B2B orders.",
  },
  amber: {
    title: "Amber Dates Export Supply",
    description:
      "Select Amber dates packaged for international wholesale distribution.",
  },
  sukri: {
    title: "Sukri Dates Bulk Export",
    description:
      "Crisp, naturally sweet Sukri dates for global importers and packers.",
  },
  medjool: {
    title: "Medjool Dates Wholesale",
    description:
      "Large Medjool dates graded for premium retail and export cartons.",
  },

  // Iranian Dates (3)
  mazafati: {
    title: "Mazafati Dates Export",
    description:
      "Moist dark Mazafati dates handled for cold-chain wholesale supply.",
  },
  rabi: {
    title: "Rabi Dates Bulk Supply",
    description:
      "Semi-dry Rabi dates with dependable shelf life for export buyers.",
  },
  zahedi: {
    title: "Zahedi Dates Wholesale",
    description:
      "Golden Zahedi dates suited for bulk export and processing markets.",
  },

  // Date Products (6)
  "chopped-diced-dates": {
    title: "Chopped & Diced Dates",
    description:
      "Uniform diced dates for bakeries, cereal brands, and snack makers.",
  },
  "date-paste": {
    title: "Industrial Date Paste",
    description:
      "Smooth bulk date paste for confectionery, bars, and food manufacturing.",
  },
  "sliced-dates": {
    title: "Sliced Dates Bulk Supply",
    description:
      "Cleanly sliced dates for commercial baking and retail ingredient packs.",
  },
  "date-powder": {
    title: "Natural Date Powder",
    description:
      "Fine date powder for clean-label sweeteners, beverages, and mixes.",
  },
  "date-syrup": {
    title: "Bulk Date Syrup Export",
    description:
      "Concentrated date syrup for food processors and private-label brands.",
  },
  "center-cut-dates": {
    title: "Center Cut Dates Supply",
    description:
      "Precision center-cut dates for filling, glazing, and industrial lines.",
  },
};

export type SeoRouteKey = keyof typeof PAGE_SEO;

export const ALL_SEO_ROUTES = Object.keys(PAGE_SEO) as SeoRouteKey[];

export function buildPageMetadata(route: SeoRouteKey): Metadata {
  const seo = PAGE_SEO[route] ?? PAGE_SEO[""];
  const canonicalPath = route === "" ? "/" : `/${route}`;
  const canonicalUrl = `${SITE_SEO.siteUrl}${canonicalPath}`;
  const ogImagePath = seo.ogImage ?? SITE_SEO.defaultOgImage;
  const ogImageUrl = ogImagePath.startsWith("http")
    ? ogImagePath
    : `${SITE_SEO.siteUrl}${ogImagePath}`;

  const fullTitle = `${seo.title} | ${SITE_SEO.brandName}`;

  return {
    title: route === "" ? { absolute: fullTitle } : seo.title,
    description: seo.description,
    alternates: {
      canonical: canonicalPath,
    },
    robots: seo.noIndex
      ? { index: false, follow: true }
      : { index: true, follow: true },
    openGraph: {
      title: fullTitle,
      description: seo.description,
      url: canonicalUrl,
      siteName: SITE_SEO.brandName,
      locale: SITE_SEO.locale,
      images: [{ url: ogImageUrl }],
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: seo.description,
      images: [ogImageUrl],
    },
  };
}