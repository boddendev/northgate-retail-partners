/**
 * Site-wide business details.
 * Update contact information here; the rest of the site reads from this file.
 */
export const siteConfig = {
  name: "Northgate Retail Partners",
  shortName: "Northgate",
  managingPartner: {
    name: "Cesar Bodden",
    title: {
      en: "Managing Partner",
      es: "Socio Director",
    },
  },
  /** Placeholder business email — replace with the live partnerships inbox. */
  contactEmail: "partnerships@northgateretailpartners.com",
  location: {
    en: "Miami, FL · US Market Operations (Eastern Time)",
    es: "Miami, FL · Operaciones para el Mercado de EE. UU. (Hora del Este)",
  },
} as const;

export type SiteConfig = typeof siteConfig;
