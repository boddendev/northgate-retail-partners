export type Locale = "en" | "es";

export const locales: Locale[] = ["en", "es"];

export const inquiryTypes = [
  "brand_partnership",
  "wholesale_account",
  "b2b_brokerage",
] as const;

export type InquiryType = (typeof inquiryTypes)[number];

export const copy = {
  en: {
    metaTitle: "Northgate Retail Partners | Authorized Amazon & Wholesale Distribution",
    metaDescription:
      "Northgate Retail Partners works with US brands, manufacturers, and wholesale distributors on authorized Amazon brand partnership, FBM wholesale, and B2B commercial brokerage. Miami, FL · US Market Operations (Eastern Time).",
    skipToContent: "Skip to content",
    nav: {
      models: "Partnership Models",
      standards: "Brand Standards",
      onboarding: "Onboarding",
      contact: "Contact",
      cta: "Partner With Us",
      openMenu: "Open menu",
      closeMenu: "Close menu",
      language: "Language",
    },
    hero: {
      eyebrow: "Authorized Amazon channel & wholesale distribution",
      headline: "Authorized Amazon brand growth and wholesale distribution for US brands.",
      subheadline:
        "Northgate Retail Partners represents brands through a disciplined operating model: MAP compliance, listing integrity, and documented authorized distribution that can scale without compromising brand control.",
      primaryCta: "Request Partnership",
      secondaryCta: "View Models",
      cardEyebrow: "Engagement summary",
      cardTitle: "Three ways to work together",
      cardModels: [
        {
          title: "Brand Partner",
          detail: "Commission-based Amazon channel representation",
        },
        {
          title: "Authorized FBM Wholesale",
          detail: "Direct wholesale with MAP and guideline adherence",
        },
        {
          title: "B2B Commercial Brokerage",
          detail: "Introductions between verified suppliers and qualified buyers",
        },
      ],
      commitmentsTitle: "Operating commitments",
      commitments: [
        "MAP Compliance",
        "Authorized Distribution",
        "Dedicated Account Management",
      ],
    },
    models: {
      eyebrow: "Partnership models",
      title: "Clear structures for brand, wholesale, and brokerage work",
      intro:
        "Each engagement is scoped in writing before distribution begins. We do not open marketplace activity, wholesale fulfillment, or buyer introductions until authorization, pricing policy, and reporting expectations are aligned.",
      items: [
        {
          id: "brand-partner",
          kicker: "01",
          title: "Brand Partner",
          subtitle: "Commission-Based",
          body: "End-to-end Amazon channel representation, catalog optimization, and growth aligned on performance-based commission. We operate the brand’s marketplace presence under written guidelines, with listing quality and MAP policy treated as operating requirements.",
          points: [
            "Amazon channel representation under brand authorization",
            "Catalog structure, listing quality, and content alignment",
            "Growth work compensated through agreed commission terms",
          ],
        },
        {
          id: "fbm-wholesale",
          kicker: "02",
          title: "Authorized FBM Wholesale",
          subtitle: "Fulfilled by Merchant",
          body: "Direct authorized wholesale distribution via Fulfilled by Merchant (FBM), with strict adherence to MAP pricing and brand guidelines. Inventory is offered only within the authorization granted, and pricing is managed to the brand’s published policy.",
          points: [
            "Authorized wholesale purchasing and FBM fulfillment",
            "MAP pricing observed on listings we control",
            "Brand guidelines applied to presentation and offer structure",
          ],
        },
        {
          id: "brokerage",
          kicker: "03",
          title: "B2B Commercial Brokerage",
          subtitle: "Verified introductions",
          body: "Connecting verified US suppliers, manufacturers, and distributors with qualified commercial buyers and retail channels. Introductions are documented, and both sides are reviewed for trade legitimacy before a commercial conversation is opened.",
          points: [
            "Supplier and buyer screening before introduction",
            "Documented brokerage conversations and scope",
            "Focus on qualified commercial and retail demand",
          ],
        },
      ],
    },
    standards: {
      eyebrow: "Brand protection",
      title: "Compliance standards that brands can review",
      intro:
        "Trade approval depends on how a partner behaves after the account is opened. These are the standards we apply to marketplace representation, wholesale distribution, and brokerage introductions.",
      items: [
        {
          title: "Strict MAP Policy Enforcement",
          body: "We price and present offers in line with the brand’s published MAP policy. Promotional exceptions are requested in writing. We do not treat MAP as optional once an account is authorized.",
        },
        {
          title: "Listing Quality & Brand Representation",
          body: "Titles, imagery, bullets, and enhanced content follow brand assets and voice. We do not recast a brand into generic marketplace copy, and we correct listing issues that misrepresent the product or the brand.",
        },
        {
          title: "Authorized Reseller Transparency & Documentation",
          body: "Trade accounts, authorization records, and supporting invoices are kept current and available for brand review. We operate only within the authorization that has been granted.",
        },
        {
          title: "Dedicated Managing Partner Point of Contact",
          body: "Cesar Bodden, Managing Partner, is the named contact for brand, wholesale, and brokerage relationships. Partners have a single accountable contact for policy questions, catalog issues, and commercial terms.",
        },
      ],
    },
    onboarding: {
      eyebrow: "Trade onboarding",
      title: "A simple three-step path from review to active distribution",
      intro:
        "Onboarding is sequential. We review the catalog and policy first, align terms in writing, and only then begin authorized distribution with transparent reporting.",
      steps: [
        {
          number: "1",
          title: "Discovery & Catalog Review",
          body: "We review the catalog, current marketplace presence, MAP policy, and any distribution restrictions before proposing a partnership structure.",
        },
        {
          number: "2",
          title: "Trade Terms & Brand Policy Alignment",
          body: "Pricing, fulfillment method, authorization scope, and reporting cadence are agreed in writing so both sides share the same operating rules.",
        },
        {
          number: "3",
          title: "Active Distribution & Transparent Reporting",
          body: "Once authorized, we operate the agreed channel and report on listing status, pricing compliance, and account activity.",
        },
      ],
    },
    inquiry: {
      eyebrow: "Trade inquiry",
      title: "Request a partnership review",
      intro:
        "Use this form for brand partnership, wholesale account, or B2B brokerage inquiries. A managing partner reviews each submission against the information provided.",
      formTitle: "Trade & Partnership Inquiry",
      fullName: "Full Name",
      companyName: "Company Name",
      businessEmail: "Business Email",
      inquiryType: "Inquiry Type",
      inquiryTypePlaceholder: "Select an inquiry type",
      inquiryTypes: {
        brand_partnership: "Brand Partnership",
        wholesale_account: "Wholesale Account",
        b2b_brokerage: "B2B Brokerage",
      },
      catalogUrl: "Company Website or Catalog URL",
      catalogUrlOptional: "Optional",
      message: "Message",
      messageHint: "Include catalog scope, authorization status, or the commercial need you want reviewed.",
      submit: "Submit Inquiry",
      submitting: "Submitting…",
      required: "Required",
      errors: {
        fullName: "Enter your full name.",
        companyName: "Enter your company name.",
        businessEmail: "Enter a valid business email.",
        inquiryType: "Select an inquiry type.",
        catalogUrl: "Enter a valid website or catalog URL, or leave this field blank.",
        message: "Enter a message of at least 10 characters.",
        generic: "The inquiry could not be submitted. Please review the form and try again.",
        network: "The inquiry could not be sent. Please try again in a moment.",
        fallback: "You can also send this inquiry by email.",
      },
      successTitle: "Inquiry received",
      successBody:
        "Thank you. Your submission has been recorded for review. A managing partner will respond through the business email you provided.",
      successRef: "Reference",
      successAgain: "Submit another inquiry",
      contactTitle: "Partnerships desk",
      contactRole: "Managing Partner",
      contactEmailLabel: "Business email",
      contactLocationLabel: "Operations",
      contactNote:
        "Correspondence is handled through the partnerships desk.",
      mailtoCta: "Email the partnerships desk",
    },
    footer: {
      statement:
        "Authorized Amazon brand partnership, wholesale distribution, and B2B brokerage for US brands, manufacturers, and commercial buyers.",
      rights: "All rights reserved.",
    },
  },
  es: {
    metaTitle: "Northgate Retail Partners | Amazon autorizado y distribución mayorista",
    metaDescription:
      "Northgate Retail Partners trabaja con marcas, fabricantes y distribuidores mayoristas de EE. UU. en asociación de marca en Amazon, mayoreo FBM autorizado e intermediación comercial B2B. Miami, FL · Operaciones para el Mercado de EE. UU. (Hora del Este).",
    skipToContent: "Saltar al contenido",
    nav: {
      models: "Modelos de asociación",
      standards: "Estándares de marca",
      onboarding: "Incorporación",
      contact: "Contacto",
      cta: "Asociarse con nosotros",
      openMenu: "Abrir menú",
      closeMenu: "Cerrar menú",
      language: "Idioma",
    },
    hero: {
      eyebrow: "Canal autorizado de Amazon y distribución mayorista",
      headline:
        "Crecimiento autorizado de marcas en Amazon y distribución mayorista para marcas de EE. UU.",
      subheadline:
        "Northgate Retail Partners representa marcas con un modelo operativo disciplinado: cumplimiento de MAP, integridad de los listados y distribución autorizada documentada, capaz de escalar sin ceder el control de la marca.",
      primaryCta: "Solicitar asociación",
      secondaryCta: "Ver modelos",
      cardEyebrow: "Resumen de colaboración",
      cardTitle: "Tres formas de trabajar juntos",
      cardModels: [
        {
          title: "Socio de marca",
          detail: "Representación del canal Amazon basada en comisión",
        },
        {
          title: "Mayoreo FBM autorizado",
          detail: "Mayoreo directo con apego a MAP y a las directrices de marca",
        },
        {
          title: "Intermediación comercial B2B",
          detail: "Presentaciones entre proveedores verificados y compradores calificados",
        },
      ],
      commitmentsTitle: "Compromisos operativos",
      commitments: [
        "Cumplimiento de MAP",
        "Distribución autorizada",
        "Gestión de cuenta dedicada",
      ],
    },
    models: {
      eyebrow: "Modelos de asociación",
      title: "Estructuras claras para marca, mayoreo e intermediación",
      intro:
        "Cada colaboración se define por escrito antes de iniciar la distribución. No abrimos actividad en marketplaces, surtido mayorista ni presentaciones comerciales hasta alinear la autorización, la política de precios y las expectativas de reporte.",
      items: [
        {
          id: "brand-partner",
          kicker: "01",
          title: "Socio de marca",
          subtitle: "Basado en comisión",
          body: "Representación integral del canal Amazon, optimización de catálogo y crecimiento alineado a una comisión por desempeño. Operamos la presencia de la marca en el marketplace bajo directrices escritas, con la calidad del listado y la política MAP como requisitos de operación.",
          points: [
            "Representación del canal Amazon bajo autorización de marca",
            "Estructura de catálogo, calidad de listados y alineación de contenido",
            "Trabajo de crecimiento compensado según los términos de comisión acordados",
          ],
        },
        {
          id: "fbm-wholesale",
          kicker: "02",
          title: "Mayoreo FBM autorizado",
          subtitle: "Gestionado por el vendedor",
          body: "Distribución mayorista autorizada y directa mediante Fulfilled by Merchant (FBM), con apego estricto a los precios MAP y a las directrices de marca. El inventario se ofrece solo dentro de la autorización otorgada, y el precio se gestiona conforme a la política publicada por la marca.",
          points: [
            "Compra mayorista autorizada y cumplimiento FBM",
            "Precios MAP observados en los listados que controlamos",
            "Directrices de marca aplicadas a la presentación y a la estructura de la oferta",
          ],
        },
        {
          id: "brokerage",
          kicker: "03",
          title: "Intermediación comercial B2B",
          subtitle: "Presentaciones verificadas",
          body: "Conectamos a proveedores, fabricantes y distribuidores verificados de EE. UU. con compradores comerciales calificados y canales minoristas. Las presentaciones quedan documentadas, y ambas partes se revisan por legitimidad comercial antes de abrir una conversación.",
          points: [
            "Revisión de proveedores y compradores antes de la presentación",
            "Conversaciones de intermediación y alcance documentados",
            "Enfoque en demanda comercial y minorista calificada",
          ],
        },
      ],
    },
    standards: {
      eyebrow: "Protección de marca",
      title: "Estándares de cumplimiento que una marca puede revisar",
      intro:
        "La aprobación comercial depende de cómo se comporta un socio después de abrir la cuenta. Estos son los estándares que aplicamos a la representación en marketplaces, la distribución mayorista y las presentaciones de intermediación.",
      items: [
        {
          title: "Cumplimiento estricto de la política MAP",
          body: "Fijamos y presentamos ofertas conforme a la política MAP publicada por la marca. Las excepciones promocionales se solicitan por escrito. No tratamos el MAP como opcional una vez autorizada la cuenta.",
        },
        {
          title: "Calidad del listado y representación de marca",
          body: "Títulos, imágenes, viñetas y contenido enriquecido siguen los activos y la voz de la marca. No convertimos una marca en texto genérico de marketplace, y corregimos listados que tergiversen el producto o la marca.",
        },
        {
          title: "Transparencia y documentación como revendedor autorizado",
          body: "Las cuentas comerciales, los registros de autorización y las facturas de respaldo se mantienen vigentes y disponibles para revisión de la marca. Operamos solo dentro de la autorización otorgada.",
        },
        {
          title: "Punto de contacto dedicado del socio director",
          body: "Cesar Bodden, Socio Director, es el contacto designado para relaciones de marca, mayoreo e intermediación. Los socios cuentan con un único responsable para consultas de política, incidencias de catálogo y términos comerciales.",
        },
      ],
    },
    onboarding: {
      eyebrow: "Incorporación comercial",
      title: "Un proceso de tres pasos, de la revisión a la distribución activa",
      intro:
        "La incorporación es secuencial. Primero revisamos el catálogo y la política, luego alineamos los términos por escrito, y solo entonces iniciamos la distribución autorizada con reportes transparentes.",
      steps: [
        {
          number: "1",
          title: "Descubrimiento y revisión de catálogo",
          body: "Revisamos el catálogo, la presencia actual en marketplaces, la política MAP y cualquier restricción de distribución antes de proponer una estructura de asociación.",
        },
        {
          number: "2",
          title: "Alineación de términos comerciales y política de marca",
          body: "El precio, el método de cumplimiento, el alcance de la autorización y la cadencia de reportes se acuerdan por escrito, para que ambas partes operen con las mismas reglas.",
        },
        {
          number: "3",
          title: "Distribución activa y reportes transparentes",
          body: "Una vez autorizados, operamos el canal acordado e informamos el estado de los listados, el cumplimiento de precios y la actividad de la cuenta.",
        },
      ],
    },
    inquiry: {
      eyebrow: "Consulta comercial",
      title: "Solicite una revisión de asociación",
      intro:
        "Utilice este formulario para consultas de asociación de marca, cuenta mayorista o intermediación B2B. Un socio director revisa cada envío con base en la información proporcionada.",
      formTitle: "Consulta comercial y de asociación",
      fullName: "Nombre completo",
      companyName: "Nombre de la empresa",
      businessEmail: "Correo empresarial",
      inquiryType: "Tipo de consulta",
      inquiryTypePlaceholder: "Seleccione un tipo de consulta",
      inquiryTypes: {
        brand_partnership: "Asociación de marca",
        wholesale_account: "Cuenta mayorista",
        b2b_brokerage: "Intermediación B2B",
      },
      catalogUrl: "Sitio web o URL de catálogo",
      catalogUrlOptional: "Opcional",
      message: "Mensaje",
      messageHint:
        "Incluya el alcance del catálogo, el estado de autorización o la necesidad comercial que desea revisar.",
      submit: "Enviar consulta",
      submitting: "Enviando…",
      required: "Obligatorio",
      errors: {
        fullName: "Ingrese su nombre completo.",
        companyName: "Ingrese el nombre de su empresa.",
        businessEmail: "Ingrese un correo empresarial válido.",
        inquiryType: "Seleccione un tipo de consulta.",
        catalogUrl:
          "Ingrese un sitio web o URL de catálogo válido, o deje este campo en blanco.",
        message: "Ingrese un mensaje de al menos 10 caracteres.",
        generic:
          "No fue posible enviar la consulta. Revise el formulario e inténtelo de nuevo.",
        network:
          "No fue posible enviar la consulta. Inténtelo de nuevo en un momento.",
        fallback: "También puede enviar esta consulta por correo.",
      },
      successTitle: "Consulta recibida",
      successBody:
        "Gracias. Su envío quedó registrado para revisión. Un socio director responderá a través del correo empresarial que proporcionó.",
      successRef: "Referencia",
      successAgain: "Enviar otra consulta",
      contactTitle: "Mesa de asociaciones",
      contactRole: "Socio Director",
      contactEmailLabel: "Correo empresarial",
      contactLocationLabel: "Operaciones",
      contactNote:
        "La correspondencia se atiende a través de la mesa de asociaciones.",
      mailtoCta: "Escribir a la mesa de asociaciones",
    },
    footer: {
      statement:
        "Asociación de marca autorizada en Amazon, distribución mayorista e intermediación B2B para marcas, fabricantes y compradores comerciales de EE. UU.",
      rights: "Todos los derechos reservados.",
    },
  },
} as const;

export type Copy = (typeof copy)[Locale];
