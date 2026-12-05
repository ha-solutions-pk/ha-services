const SITE_URL = import.meta.env.SITE_URL || "https://agency.hanzlaahmad.com";

export const siteConfig = {
  url: SITE_URL,
  name: "HA Solutions",
  tagline: "Growth | Visibility | Success",
  description:
    "Full-service development and technology company. Web development, Shopify, software, AI, cloud infrastructure, SEO, and technical support for businesses worldwide.",
  locale: "en",
  defaultOgImage: "/og-image.svg",
  social: {
    whatsapp: "https://wa.me/923266900001",
    whatsappDisplay: "+92 326 6900001",
    email: "mailto:hello@hanzlaahmad.com",
    emailDisplay: "hello@hanzlaahmad.com",
    phone: "tel:+923266900001",
    phoneDisplay: "+92 326 6900001",
    linkedin: "https://www.linkedin.com/in/hanzlaahmadcheema/",
  },
} as const;

export interface ServiceCategory {
  label: string;
  href: string;
  description: string;
}

export interface ServiceMegaGroup {
  heading: string;
  services: ServiceCategory[];
}

export const serviceGroups: ServiceMegaGroup[] = [
  {
    heading: "Development",
    services: [
      { label: "Web Development", href: "/services/web-development/", description: "Business websites, landing pages, web apps, dashboards" },
      { label: "Shopify Development", href: "/services/shopify-development/", description: "Custom stores, themes, Liquid, app integrations" },
      { label: "Software Development", href: "/services/software-development/", description: "Custom software, CRM, APIs, management systems" },
    ],
  },
  {
    heading: "AI & Infrastructure",
    services: [
      { label: "AI & Automation", href: "/services/ai-automation/", description: "AI chatbots, agents, workflow automation" },
      { label: "Cloud & Server", href: "/services/cloud-server/", description: "VPS, Linux, Docker, hosting, security" },
      { label: "SEO & Optimization", href: "/services/seo-optimization/", description: "Technical SEO, speed, analytics" },
      { label: "Automation & Integrations", href: "/services/automation-integrations/", description: "WhatsApp, Meta messaging, tool integrations" },
    ],
  },
  {
    heading: "Support & Growth",
    services: [
      { label: "Store Redesign & CRO", href: "/services/store-redesign-cro/", description: "Conversion-focused redesigns and optimization" },
      { label: "Meta Advertising", href: "/services/meta-advertising/", description: "Facebook & Instagram ad campaigns" },
      { label: "Maintenance & Support", href: "/services/maintenance-support/", description: "Bug fixes, updates, ongoing maintenance" },
    ],
  },
];

export const whiteLabelService = {
  label: "White-Label Development",
  href: "/services/white-label/",
  description: "Full development support for agencies",
};

export const navigation = {
  main: [
    { label: "Home", href: "/" },
    {
      label: "Services",
      href: "/services/",
      mega: true,
    },
    { label: "Work", href: "/#work" },
    { label: "About", href: "/about/" },
    { label: "Contact", href: "/contact/" },
  ],
} as const;
