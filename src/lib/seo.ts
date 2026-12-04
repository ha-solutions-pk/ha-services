import { siteConfig } from "./site-config";

export interface SEOProps {
  title: string;
  description?: string;
  canonicalPath?: string;
  ogImage?: string;
  ogType?: "website" | "article";
  noindex?: boolean;
  nofollow?: boolean;
}

export function buildCanonical(path: string): string {
  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  const withTrailing = cleanPath.endsWith("/") ? cleanPath : `${cleanPath}/`;
  return `${siteConfig.url}${withTrailing}`;
}

export function buildOgImageUrl(path: string): string {
  return `${siteConfig.url}${siteConfig.defaultOgImage}`;
}

export function buildOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    url: siteConfig.url,
    sameAs: ["https://www.linkedin.com/in/hanzlaahmadcheema/"],
    description: siteConfig.description,
    contactPoint: {
      "@type": "ContactPoint",
      telephone: siteConfig.social.whatsappDisplay,
      contactType: "customer service",
      availableLanguage: ["English", "Urdu"],
    },
  };
}

export function buildServiceSchema(service: {
  name: string;
  description: string;
  url: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    description: service.description,
    url: service.url,
    provider: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
    },
    areaServed: [
      { "@type": "Country", name: "Pakistan" },
      { "@type": "Country", name: "United Arab Emirates" },
      { "@type": "Country", name: "United States" },
      { "@type": "Country", name: "United Kingdom" },
      { "@type": "Country", name: "Canada" },
      { "@type": "Country", name: "Germany" },
    ],
  };
}
