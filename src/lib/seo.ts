import ogImageDefault from "@/assets/Logo.png";
import { COMPANY } from "@/lib/company";

export const SEO_DEFAULTS = {
  baseUrl: COMPANY.website,
  siteName: COMPANY.name,
  ogImage: ogImageDefault,
} as const;

export function absoluteUrl(pathOrUrl: string) {
  if (pathOrUrl.startsWith("http://") || pathOrUrl.startsWith("https://"))
    return pathOrUrl;
  const normalized = pathOrUrl.startsWith("/") ? pathOrUrl : `/${pathOrUrl}`;
  return `${SEO_DEFAULTS.baseUrl}${normalized}`;
}

export const LOCAL_BUSINESS_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: COMPANY.name,
  url: COMPANY.website,
  telephone: COMPANY.phoneDisplay,
  email: COMPANY.email,
  address: {
    "@type": "PostalAddress",
    addressLocality: "New York",
    postalCode: "11753",
    addressCountry: "USA",
  },
  areaServed: "New York Metropolitan Area",
} as const;
