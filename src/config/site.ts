/**
 * Site-wide business details.
 * Update contact information here; the rest of the site reads from this file.
 */
export const siteConfig = {
  name: "Northgate Retail Partners",
  shortName: "Northgate",
  commercialTeam: {
    name: "Northgate Retail Partners",
    title: {
      en: "Direct commercial contact with our team",
      es: "Contacto comercial directo con nuestro equipo",
    },
  },
  contactEmail: "northgateretailpartners@gmail.com",
  socialLinks: [
    {
      id: "linkedin",
      label: "LinkedIn",
      href: "https://www.linkedin.com/company/northgate-retail-partners/",
    },
    {
      id: "instagram",
      label: "Instagram",
      href: "https://www.instagram.com/northgate.retailpartners/",
    },
    {
      id: "facebook",
      label: "Facebook",
      href: "https://www.facebook.com/profile.php?id=61598035419886",
    },
    {
      id: "tiktok",
      label: "TikTok",
      href: "https://www.tiktok.com/@northgateretailpa",
    },
  ],
  location: {
    en: "Serving US Brands & Suppliers · Remote Operations (EST)",
    es: "Operaciones Remotas para Marcas y Proveedores de EE. UU. (EST)",
  },
} as const;

export type SiteConfig = typeof siteConfig;
