export type Locale = "en" | "es";

export const inquiryTypes = [
  "Commission-Based Brand Partner",
  "Authorized Supplier-Fulfilled FBM",
  "B2B Commercial Brokerage",
  "General Trade Inquiry",
] as const;

export type InquiryType = (typeof inquiryTypes)[number];

export const copy = {
  en: {
    metaTitle:
      "Northgate Retail Partners | Amazon Representation on Commission, FBM & B2B",
    metaDescription:
      "Northgate Retail Partners provides US consumer goods companies with Amazon Brand Representation on Commission, Authorized Supplier-Fulfilled FBM Wholesale, and B2B Commercial Brokerage.",
    nav: {
      models: "Models",
      standards: "Standards",
      onboarding: "Onboarding",
      contact: "Inquiry",
      cta: "Partner Inquiry",
      openMenu: "Open menu",
      closeMenu: "Close menu",
      language: "Language",
    },
    hero: {
      eyebrow: "US MARKET · REMOTE OPERATIONS (EST)",
      headlineLead: "Direct Amazon representation",
      headlineAccent: "and authorized wholesale",
      headlineTail: "for US brands.",
      subheadline:
        "Northgate Retail Partners connects US consumer goods brands, manufacturers, and wholesalers with Amazon and B2B sales channels. We serve US brands and suppliers through remote operations (EST), without purchasing inventory in advance or holding stock. Our team is your direct point of contact for all commercial inquiries.",
      primaryCta: "Initiate Partnership Inquiry",
      secondaryCta: "Explore Commercial Models",
      panelTag: "COMMERCIAL MANDATE",
      panelTitle: "Three Commercial Models",
      panelCaption: "Each engagement is agreed in writing before any product is listed or introduced.",
      panelTracks: [
        {
          code: "01",
          title: "Commission-Based Brand Partner",
          detail: "Amazon sales management, positioning, and listing optimization on commission.",
        },
        {
          code: "02",
          title: "Authorized Supplier-Fulfilled FBM",
          detail: "Order-based wholesale distribution, shipped directly by the supplier to the customer.",
        },
        {
          code: "03",
          title: "B2B Commercial Brokerage",
          detail: "Direct introductions between US suppliers and qualified commercial buyers.",
        },
      ],
      panelFooterLabel: "OPERATING PRINCIPLE",
      panelFooterValue: "Written authorization before distribution.",
      imageAlt: "An executive managing a brand's online sales on a laptop at an ivory stone desk, with a notebook, a brass pen, and deep green catalog binders",
      imageTitle: "Brand representation, wholesale coordination & B2B partnerships",
      imageCaption: "We handle the commercial work: managing brands on Amazon, coordinating authorized wholesale orders, and connecting suppliers with buyers. Our partners keep and ship their own products.",
    },
    "work": {
        "label": "WHAT WE DO",
        "title": "How we work for brands, suppliers, and buyers.",
        "intro": "Northgate Retail Partners works as a commercial intermediary: we represent brands on Amazon, coordinate authorized wholesale orders, and introduce suppliers to commercial buyers. We do not buy inventory in advance or hold stock.",
        "items": [
          {
            "id": "brand",
            "title": "Amazon Brand Representation & Account Management",
            "body": "We manage your brand's presence on Amazon US under your written authorization: product positioning, listing optimization, and account coordination, following your pricing policies.",
            "alt": "Two e-commerce specialists reviewing a brand's online storefront strategy on a laptop beside an open catalog binder in a bright studio office"
          },
          {
            "id": "wholesale",
            "title": "Authorized Wholesale & Direct-Fulfillment Coordination",
            "body": "We list approved products and coordinate customer orders on Amazon. The brand or supplier keeps the inventory and ships each order directly to the customer.",
            "alt": "A retail operations coordinator reviewing inventory and fulfillment logistics on a tablet beside neatly organized shipping cartons in a sunlit distribution office"
          },
          {
            "id": "brokerage",
            "title": "B2B Commercial Brokerage & Supplier Partnerships",
            "body": "We identify and introduce qualified commercial buyers to verified US suppliers. Once introduced, both parties negotiate and complete the transaction directly.",
            "alt": "Three business professionals in a calm partnership meeting across a wood conference table with printed proposal folders and coffee cups"
          }
        ],
        "note": "In every model, products remain with the brand or supplier, which handles storage and shipping. Terms are agreed in writing before any work begins.",
        "cta": "Discuss a partnership",
        "cardLink": "See the commercial model"
      },
    marquee: [
      "STRICT MAP COMPLIANCE",
      "TRANSPARENT DOCUMENTATION",
      "US MARKET · REMOTE OPERATIONS (EST)",
      "DIRECT CONTACT WITH OUR TEAM",
      "NO ADVANCE INVENTORY PURCHASES",
    ],
    models: {
      index: "PARTNERSHIP MODELS",
      title: "Three ways to bring your catalog to the US market.",
      intro:
        "We are not limited to a single product category. We review each US consumer goods brand or wholesale catalog individually to determine which model fits its products, pricing, and fulfillment capabilities.",
      selectorLabel: "Select a commercial model",
      scopeHeading: "Operating Scope",
      alignmentHeading: "Commercial Alignment",
      fitHeading: "Best Suited For",
      discussCta: "Inquire about this model",
      items: [
        {
          id: "brand-partner",
          inquiryType: "Commission-Based Brand Partner" as InquiryType,
          code: "01",
          shortTitle: "Commission Brand Partner",
          title: "Commission-Based Brand Partner",
          tag: "Amazon US · Performance-Based Commission",
          summary:
            "Commercial management of your brand on Amazon under your written authorization. We work on product positioning, listing optimization, and opportunities to grow sales, following your brand's pricing policies and commercial guidelines.",
          alignment:
            "Commission based on documented results, with the rate, calculation, and payment terms agreed in writing before work begins. Any advertising or marketplace expenses remain subject to your approval.",
          fit: "US consumer goods brands and manufacturers that want direct support managing and improving their Amazon presence while retaining control of their brand.",
          points: [
            "Amazon US commercial management under written brand authorization",
            "Product positioning and optimization of titles, descriptions, and keywords",
            "Compliance with MAP pricing, Amazon policies, and brand guidelines",
            "Direct communication and clear reports on activity and sales",
          ],
        },
        {
          id: "fbm-wholesale",
          inquiryType: "Authorized Supplier-Fulfilled FBM" as InquiryType,
          code: "02",
          shortTitle: "Supplier-Fulfilled FBM",
          title: "Authorized Supplier-Fulfilled FBM",
          tag: "Authorized FBM Wholesale · Direct-to-Customer Fulfillment",
          summary:
            "Authorized wholesale distribution through Amazon Fulfilled by Merchant (FBM). We list approved products and manage customer orders on Amazon; the brand or wholesaler ships each order directly to the end customer. Northgate does not purchase inventory in advance or operate warehouses.",
          alignment:
            "Written authorization for direct-to-customer fulfillment before launch. Wholesale pricing, payment per order, availability updates, shipping responsibilities, and returns are agreed with the supplier, alongside strict adherence to MAP and brand policies.",
          fit: "US brands and wholesalers that can ship individual orders directly to customers and are open to an order-driven authorized distribution arrangement.",
          points: [
            "Documented reseller authorization, including permission for direct fulfillment",
            "Strict adherence to MAP pricing and the brand's advertising and sales policies",
            "Listings based on supplier-provided availability, shipping times, and approved product data",
            "Order coordination, tracking, and returns handled under the agreed process",
          ],
        },
        {
          id: "b2b-brokerage",
          inquiryType: "B2B Commercial Brokerage" as InquiryType,
          code: "03",
          shortTitle: "B2B Commercial Brokerage",
          title: "B2B Commercial Brokerage",
          tag: "Commercial Intermediation · Direct Introductions",
          summary:
            "Commercial brokerage that identifies and introduces prospective business buyers and distribution channels to verified US brands, manufacturers, and wholesalers. Once introduced, both parties negotiate and complete the transaction directly.",
          alignment:
            "Brokerage terms, including any commission, are agreed in writing before introductions begin. We verify the supplier and review each prospective buyer's business needs before making an introduction.",
          fit: "US suppliers seeking additional commercial buyers or distribution channels, including those with minimum order quantities or specific distribution requirements.",
          points: [
            "Identification and qualification of prospective US commercial buyers and channels",
            "Catalog presentation consistent with supplier terms and minimum order quantities",
            "Direct introductions with both parties' knowledge and consent",
            "Written brokerage agreement before any introduction",
          ],
        },
      ],
    },
    comparison: {
      index: "MODEL COMPARISON",
      title: "Northgate vs. traditional stock-buying resellers.",
      intro:
        "Many distributors and resellers buy inventory upfront and resell it. Northgate Retail Partners works differently: we represent and distribute under written authorization, without purchasing stock in advance.",
      tableLabel: "Comparison between Northgate Retail Partners and traditional stock-buying resellers",
      criterionLabel: "Criterion",
      northgateLabel: "Northgate Retail Partners",
      traditionalLabel: "Traditional stock-buying resellers",
      rows: [
        {
          criterion: "Inventory & upfront capital",
          northgate:
            "No upfront inventory purchase. Products stay with the brand or supplier until an order is placed.",
          traditional:
            "Buys stock in advance, so capital is committed to inventory before any sale.",
        },
        {
          criterion: "Brand authorization",
          northgate:
            "Written brand authorization from day one, before any product is listed, shared, or introduced.",
          traditional:
            "Sourcing can run through several intermediaries, and the brand's direct authorization is not always documented.",
        },
        {
          criterion: "Pricing & MAP",
          northgate:
            "Strict MAP compliance on the listings and promotions we manage, following the brand's pricing policies.",
          traditional:
            "Stock that must be sold can create pressure to discount, which may put MAP pricing at risk.",
        },
        {
          criterion: "Fulfillment",
          northgate:
            "Commission-based representation, or authorized FBM fulfilled directly by the supplier.",
          traditional:
            "The reseller stores and ships the inventory it purchased.",
        },
        {
          criterion: "Reporting & alignment",
          northgate:
            "Direct reporting to the brand or supplier, with scope and terms documented before launch.",
          traditional:
            "Alignment can be slower when the priority is moving purchased stock.",
        },
      ],
      note:
        "This comparison describes common differences between the two approaches. Practices vary from one reseller or distributor to another.",
    },
    compensation: {
      index: "COMPENSATION TRANSPARENCY",
      title: "How our compensation is structured and calculated.",
      intro:
        "Our compensation depends on the commercial model. The percentage, margin, or brokerage terms, how they are calculated, and when payment is due are agreed in writing before launch.",
      basisLabel: "What it is based on",
      calculationLabel: "How it is calculated",
      items: [
        {
          code: "01",
          title: "Commission-Based Brand Partner",
          basis: "Verified completed sales attributed to the engagement, as defined in the written agreement.",
          calculation:
            "An agreed percentage of those sales. The rate, the sales it applies to, and the payment schedule are documented before work begins.",
        },
        {
          code: "02",
          title: "Authorized Supplier-Fulfilled FBM",
          basis: "Orders completed under the wholesale terms agreed with the supplier.",
          calculation:
            "An agreed wholesale price or margin per order. Payment per order follows the terms confirmed with the supplier before launch.",
        },
        {
          code: "03",
          title: "B2B Commercial Brokerage",
          basis: "Transactions completed between the supplier and an introduced buyer, under the written brokerage agreement.",
          calculation:
            "Any brokerage commission, what counts as a completed transaction, and when it is due are defined in writing before introductions begin.",
        },
      ],
      principlesHeading: "What is agreed in writing",
      principles: [
        "No upfront retainers: compensation is tied to completed sales or the agreed commercial terms.",
        "No hidden fees. Any cost outside the agreed compensation requires your prior approval.",
        "Advertising or marketplace expenses remain subject to your approval.",
        "Scope, authorization, MAP and brand policies, and each party's responsibilities are documented before launch.",
      ],
      reportingHeading: "What we report",
      reporting: [
        "Activity and sales related to the engagement, shared directly by our team.",
        "The basis used to calculate compensation, consistent with the written agreement.",
        "Any proposed expense or change, presented for your approval before it is applied.",
      ],
    },
    standards: {
      index: "BRAND STANDARDS",
      title: "Clear terms and direct accountability from the start.",
      intro:
        "Every partnership begins with a written agreement. Pricing discipline, transparent documentation, and direct communication guide how we manage each engagement.",
      quote:
        "We do not list a product, share a catalog, or introduce a buyer without prior written agreement.",
      items: [
        {
          code: "01",
          title: "MAP & Brand Policy Compliance",
          body: "Listings and promotions we manage follow the brand's Minimum Advertised Price (MAP) policy, approved advertising materials, and other brand requirements. Changes are coordinated with the brand before implementation.",
        },
        {
          code: "02",
          title: "Transparent Documentation",
          body: "Each engagement documents the scope of work, authorization, commercial terms, and responsibilities of both parties, including fulfillment and returns where the supplier ships directly to customers.",
        },
        {
          code: "03",
          title: "Catalog & Brand Integrity",
          body: "For the listings under our responsibility, we use manufacturer-approved titles, specifications, and imagery, and follow the brand's guidelines for any changes.",
        },
        {
          code: "04",
          title: "Direct Contact with Our Team",
          body: "Our team handles each engagement directly, from the initial catalog review through ongoing management. Working this way keeps decisions and communication straightforward.",
        },
      ],
    },
    onboarding: {
      index: "ONBOARDING",
      title: "Three steps from initial inquiry to launch.",
      intro:
        "We follow a simple sequence to assess mutual fit, document terms, and confirm each party's responsibilities before starting.",
      stepLabel: "Step",
      steps: [
        {
          code: "01",
          phase: "Alignment",
          title: "Initial Review & Catalog Assessment",
          body: "Share your company overview, wholesale terms, or catalog link. We assess the products, pricing structure, and fulfillment options, then discuss which commercial model is most suitable.",
          deliverable: "Outcome: Proposed commercial model and confirmation of mutual interest",
        },
        {
          code: "02",
          phase: "Agreement",
          title: "Written Authorization & Operating Terms",
          body: "Before any marketplace activity or buyer introduction begins, we agree in writing on authorization, commission or wholesale terms, MAP and brand policies, and fulfillment and returns procedures where applicable.",
          deliverable: "Outcome: Written authorization and agreed operating scope",
        },
        {
          code: "03",
          phase: "Execution",
          title: "Coordinated Launch & Ongoing Management",
          body: "We begin with the agreed scope: commission-based Amazon representation, supplier-fulfilled FBM, or B2B introductions. Our team remains your direct contact and shares updates on progress.",
          deliverable: "Outcome: Launch under agreed terms and direct reporting",
        },
      ],
      noteLabel: "CLEAR RESPONSIBILITIES",
      noteText:
        "No product is published and no wholesale catalog is shared until Step 2 is confirmed in writing.",
    },
    inquiry: {
      index: "PARTNER INQUIRY",
      title: "Start a direct commercial conversation.",
      intro:
        "Share a brief overview of your brand, wholesale program, or distribution goals. Our team at Northgate Retail Partners reviews each inquiry directly. You can also email us at northgateretailpartners@gmail.com.",
      review: {
        label: "FREE REVIEW",
        title: "Free Amazon Catalog Readiness & MAP Protection Review",
        body:
          "Before deciding on a partnership, you can ask our team for a written review of the catalog information you share. We look at how ready your catalog is for Amazon US and how your MAP policy is set up. There is no cost and no obligation.",
        includesHeading: "What the review covers",
        includes: [
          "Catalog structure and product information readiness for Amazon US",
          "Your MAP policy and reseller requirements, based on what you share",
          "Your fulfillment setup and whether supplier-fulfilled orders are feasible",
          "Which of our commercial models may fit your catalog, if any",
        ],
        cta: "Request the free review",
        selected: "Free review added to your inquiry",
        note: "Requested through this inquiry form. The review is an assessment, not a guarantee of sales or results.",
        checkbox: "Include the free Amazon Catalog Readiness & MAP Protection Review with this inquiry.",
        submissionNote: "Requested: Free Amazon Catalog Readiness & MAP Protection Review.",
        prefill:
          "I would like to request the free Amazon Catalog Readiness & MAP Protection Review for our catalog.",
      },
      dossierHeading: "Direct Correspondence",
      partnerLabel: "Commercial Contact",
      operationsLabel: "Operations",
      emailLabel: "Business Email",
      copyEmail: "Copy email",
      copiedEmail: "Copied",
      checklistHeading: "Helpful to include",
      checklist: [
        "Your company name and website or catalog link",
        "Whether you are exploring Brand Partner, Supplier-Fulfilled FBM, or B2B Brokerage",
        "Your fulfillment capabilities and any MAP policy or reseller requirements",
      ],
      fields: {
        fullName: "Full name",
        fullNamePlaceholder: "Your full name",
        companyName: "Company or brand name",
        companyNamePlaceholder: "Your company or brand",
        businessEmail: "Business email",
        businessEmailPlaceholder: "name@company.com",
        inquiryType: "Partnership model",
        inquiryTypePlaceholder: "Select a commercial model",
        catalogUrl: "Website or catalog URL (optional)",
        catalogUrlPlaceholder: "https://yourbrand.com",
        message: "Commercial brief",
        messagePlaceholder:
          "Tell us about your product line, current Amazon or wholesale setup, fulfillment options, and any MAP or reseller requirements.",
      },
      inquiryTypeLabels: {
        "Commission-Based Brand Partner": "Commission-Based Brand Partner",
        "Authorized Supplier-Fulfilled FBM": "Authorized Supplier-Fulfilled FBM",
        "B2B Commercial Brokerage": "B2B Commercial Brokerage",
        "General Trade Inquiry": "General Trade Inquiry",
      } as Record<InquiryType, string>,
      submit: "Send Partnership Inquiry",
      submitting: "Sending inquiry…",
      privacyNote:
        "This form uses FormSubmit to deliver your inquiry by email to northgateretailpartners@gmail.com. We do not share supplier catalogs or pricing sheets with buyers or other commercial parties without written consent.",
      successTitle: "Inquiry submitted.",
      successBody:
        "Thank you for reaching out to Northgate Retail Partners. Your inquiry was submitted for direct review by the Northgate Retail Partners team.",
      referenceLabel: "Reference",
      sendAnother: "Submit another inquiry",
      errorBanner:
        "Please review the highlighted fields before submitting.",
      deliveryError:
        "We could not complete the form submission right now. You can send the same message using your email application below.",
      openMailto: "Open pre-filled email",
      errors: {
        fullName: "Please enter your full name.",
        companyName: "Please enter your company or brand name.",
        businessEmail: "Please enter a valid business email address.",
        inquiryType: "Please select a partnership model.",
        catalogUrl: "Please enter a valid website URL (e.g. https://brand.com).",
        message: "Please include at least a brief note (10+ characters).",
      },
    },
    footer: {
      tagline:
        "Commercial intermediary for US consumer goods brands and suppliers: commission-based Amazon representation, authorized supplier-fulfilled FBM, and B2B commercial brokerage.",
      navigationHeading: "Navigation",
      correspondenceHeading: "Correspondence",
      socialHeading: "Follow us",
      opensInNewTab: "(opens in a new tab)",
      rights: "All rights reserved.",
      disclaimer:
        "Independent commercial intermediary serving the US market through remote operations (EST). Not affiliated with Amazon.com, Inc.",
    },
  },
  es: {
    metaTitle:
      "Northgate Retail Partners | Representación en Amazon a Comisión, FBM y B2B",
    metaDescription:
      "Northgate Retail Partners ofrece a empresas de consumo de EE. UU. representación de marca en Amazon a comisión, FBM mayorista autorizado con despacho desde el proveedor e intermediación comercial B2B.",
    nav: {
      models: "Modelos",
      standards: "Estándares",
      onboarding: "Proceso",
      contact: "Contacto",
      cta: "Proponer una alianza",
      openMenu: "Abrir menú",
      closeMenu: "Cerrar menú",
      language: "Idioma",
    },
    hero: {
      eyebrow: "MERCADO EE. UU. · OPERACIONES REMOTAS (EST)",
      headlineLead: "Representación directa en Amazon",
      headlineAccent: "y distribución mayorista autorizada",
      headlineTail: "para marcas de EE.\u00A0UU.",
      subheadline:
        "Northgate Retail Partners conecta marcas, fabricantes y mayoristas de bienes de consumo de Estados Unidos con Amazon y canales de venta B2B. Operamos de forma remota para el mercado de EE. UU. (EST), sin comprar inventario por adelantado ni mantener existencias propias. Nuestro equipo es tu contacto directo para todas las consultas comerciales.",
      primaryCta: "Iniciar consulta comercial",
      secondaryCta: "Explorar modelos comerciales",
      panelTag: "MANDATO COMERCIAL",
      panelTitle: "Tres modelos comerciales",
      panelCaption:
        "Cada colaboración se acuerda por escrito antes de publicar o presentar un producto.",
      panelTracks: [
        {
          code: "01",
          title: "Socio de Marca a Comisión",
          detail: "Gestión comercial en Amazon, posicionamiento y optimización de listados a comisión.",
        },
        {
          code: "02",
          title: "FBM Mayorista Autorizado",
          detail: "Distribución por pedido, con despacho directo desde el proveedor al cliente final.",
        },
        {
          code: "03",
          title: "Intermediación Comercial B2B",
          detail: "Conexión directa entre proveedores de EE. UU. y compradores comerciales calificados.",
        },
      ],
      panelFooterLabel: "PRINCIPIO OPERATIVO",
      panelFooterValue: "Autorización escrita antes de distribuir.",
      imageAlt: "Un ejecutivo gestionando las ventas en línea de una marca en una laptop, en un escritorio de piedra color marfil, con una libreta, un bolígrafo de latón y catálogos verde oscuro",
      imageTitle: "Representación de marcas, coordinación mayorista y alianzas B2B",
      imageCaption: "Nos encargamos del trabajo comercial: gestionamos marcas en Amazon, coordinamos pedidos mayoristas autorizados y conectamos proveedores con compradores. Nuestros socios conservan y envían sus propios productos.",
    },
    "work": {
        "label": "A QUÉ NOS DEDICAMOS",
        "title": "Cómo trabajamos para marcas, proveedores y compradores.",
        "intro": "Northgate Retail Partners trabaja como intermediario comercial: representamos marcas en Amazon, coordinamos pedidos mayoristas autorizados y presentamos proveedores a compradores comerciales. No compramos inventario por adelantado ni almacenamos mercancía.",
        "items": [
          {
            "id": "brand",
            "title": "Representación de marcas y gestión de cuentas en Amazon",
            "body": "Gestionamos la presencia de tu marca en Amazon EE. UU. bajo tu autorización escrita: posicionamiento de productos, optimización de publicaciones y coordinación de la cuenta, respetando tus políticas de precios.",
            "alt": "Dos especialistas en comercio electrónico revisando la estrategia de la tienda en línea de una marca en una laptop, junto a un catálogo abierto, en una oficina luminosa"
          },
          {
            "id": "wholesale",
            "title": "Distribución mayorista autorizada y coordinación de envíos directos",
            "body": "Publicamos los productos aprobados y coordinamos los pedidos de clientes en Amazon. La marca o el proveedor conserva el inventario y envía cada pedido directamente al cliente.",
            "alt": "Una coordinadora de operaciones revisando el inventario y la logística de envíos en una tableta, junto a cajas de envío ordenadas en una oficina de distribución iluminada"
          },
          {
            "id": "brokerage",
            "title": "Intermediación comercial B2B y alianzas con proveedores",
            "body": "Identificamos y presentamos compradores comerciales calificados a proveedores verificados de EE. UU. Después de la presentación, ambas partes negocian y cierran la operación directamente.",
            "alt": "Tres profesionales en una reunión de alianza comercial alrededor de una mesa de madera, con carpetas de propuestas y tazas de café"
          }
        ],
        "note": "En todos los modelos, los productos permanecen con la marca o el proveedor, que se encarga de almacenarlos y enviarlos. Los términos se acuerdan por escrito antes de comenzar cualquier trabajo.",
        "cta": "Consulta sobre una alianza",
        "cardLink": "Ver el modelo comercial"
      },
    marquee: [
      "CUMPLIMIENTO ESTRICTO DE POLÍTICAS MAP",
      "DOCUMENTACIÓN TRANSPARENTE",
      "MERCADO EE. UU. · OPERACIONES REMOTAS (EST)",
      "TRATO DIRECTO CON NUESTRO EQUIPO",
      "SIN COMPRA PREVIA DE INVENTARIO",
    ],
    models: {
      index: "MODELOS COMERCIALES",
      title: "Tres formas de llevar tu catálogo al mercado de EE. UU.",
      intro:
        "No nos limitamos a una sola categoría de productos. Revisamos individualmente cada marca o catálogo mayorista de bienes de consumo de EE. UU. para determinar qué modelo se ajusta a sus productos, precios y capacidad de despacho.",
      selectorLabel: "Selecciona un modelo comercial",
      scopeHeading: "Alcance operativo",
      alignmentHeading: "Condiciones comerciales",
      fitHeading: "Ideal para",
      discussCta: "Consultar sobre este modelo",
      items: [
        {
          id: "brand-partner",
          inquiryType: "Commission-Based Brand Partner" as InquiryType,
          code: "01",
          shortTitle: "Socio de Marca",
          title: "Socio de Marca a Comisión",
          tag: "Amazon EE. UU. · Comisión por Resultados",
          summary:
            "Gestión comercial de tu marca en Amazon bajo tu autorización por escrito. Trabajamos en el posicionamiento de los productos, la optimización de los listados y las oportunidades de crecimiento de ventas, respetando las políticas de precios y los lineamientos comerciales de tu marca.",
          alignment:
            "Comisión basada en resultados documentados. El porcentaje, la forma de cálculo y las condiciones de pago se acuerdan por escrito antes de comenzar. Cualquier gasto en publicidad o en el marketplace queda sujeto a tu aprobación.",
          fit: "Marcas y fabricantes de bienes de consumo de EE. UU. que buscan apoyo directo para gestionar y mejorar su presencia en Amazon, manteniendo el control de su marca.",
          points: [
            "Gestión comercial en Amazon EE. UU. con autorización escrita de la marca",
            "Posicionamiento de productos y optimización de títulos, descripciones y palabras clave",
            "Cumplimiento de precios MAP, políticas de Amazon y lineamientos de marca",
            "Comunicación directa e informes claros sobre la actividad y las ventas",
          ],
        },
        {
          id: "fbm-wholesale",
          inquiryType: "Authorized Supplier-Fulfilled FBM" as InquiryType,
          code: "02",
          shortTitle: "FBM Mayorista Autorizado",
          title: "FBM Mayorista Autorizado con Despacho Directo",
          tag: "Fulfilled by Merchant · Despacho desde el Proveedor",
          summary:
            "Distribución mayorista autorizada mediante la modalidad Fulfilled by Merchant (FBM) de Amazon. Publicamos los productos aprobados y gestionamos los pedidos en Amazon; la marca o el mayorista despacha cada pedido directamente al cliente final. Northgate no compra inventario por adelantado ni opera almacenes.",
          alignment:
            "Autorización por escrito para el despacho directo al cliente antes de comenzar. Con el proveedor se acuerdan los precios mayoristas, el pago por pedido, la actualización de disponibilidad, las responsabilidades de envío y las devoluciones, junto con el cumplimiento estricto de los precios MAP y las políticas de marca.",
          fit: "Marcas y mayoristas de EE. UU. que pueden enviar pedidos individuales directamente a los clientes y aceptan un esquema de distribución autorizada basado en pedidos.",
          points: [
            "Autorización documentada de reventa, incluido el permiso para despacho directo",
            "Cumplimiento estricto de los precios MAP y de las políticas de publicidad y venta de la marca",
            "Listados basados en la disponibilidad, los tiempos de envío y los datos aprobados que proporciona el proveedor",
            "Coordinación de pedidos, seguimiento y devoluciones según el proceso acordado",
          ],
        },
        {
          id: "b2b-brokerage",
          inquiryType: "B2B Commercial Brokerage" as InquiryType,
          code: "03",
          shortTitle: "Intermediación B2B",
          title: "Intermediación Comercial B2B",
          tag: "Intermediación Comercial · Presentaciones Directas",
          summary:
            "Intermediación comercial para identificar y presentar posibles compradores empresariales y canales de distribución a marcas, fabricantes y mayoristas verificados de EE. UU. Una vez establecidas las conexiones, ambas partes negocian y realizan la transacción directamente.",
          alignment:
            "Las condiciones de intermediación, incluida cualquier comisión, se acuerdan por escrito antes de realizar presentaciones. Verificamos al proveedor y revisamos las necesidades comerciales de cada posible comprador antes de conectarlos.",
          fit: "Proveedores de EE. UU. que buscan nuevos compradores comerciales o canales de distribución, incluidos aquellos con cantidades mínimas de pedido o requisitos específicos de distribución.",
          points: [
            "Identificación y calificación de posibles compradores comerciales y canales en EE. UU.",
            "Presentación del catálogo conforme a las condiciones del proveedor y sus pedidos mínimos",
            "Presentaciones directas con conocimiento y consentimiento de ambas partes",
            "Acuerdo de intermediación por escrito antes de cualquier presentación",
          ],
        },
      ],
    },
    comparison: {
      index: "COMPARATIVA DE MODELOS",
      title: "Northgate frente a los revendedores tradicionales que compran inventario.",
      intro:
        "Muchos distribuidores y revendedores compran inventario por adelantado para revenderlo. Northgate Retail Partners trabaja de otra forma: representamos y distribuimos bajo autorización escrita, sin comprar stock por adelantado.",
      tableLabel: "Comparativa entre Northgate Retail Partners y los revendedores tradicionales que compran inventario",
      criterionLabel: "Criterio",
      northgateLabel: "Northgate Retail Partners",
      traditionalLabel: "Revendedores tradicionales que compran inventario",
      rows: [
        {
          criterion: "Inventario y capital inicial",
          northgate:
            "Sin compra de inventario por adelantado. Los productos permanecen con la marca o el proveedor hasta que se realiza un pedido.",
          traditional:
            "Compra stock por adelantado, por lo que compromete capital en inventario antes de cualquier venta.",
        },
        {
          criterion: "Autorización de la marca",
          northgate:
            "Autorización escrita de la marca desde el primer día, antes de publicar, compartir o presentar cualquier producto.",
          traditional:
            "El abastecimiento puede pasar por varios intermediarios, y la autorización directa de la marca no siempre queda documentada.",
        },
        {
          criterion: "Precios y MAP",
          northgate:
            "Cumplimiento estricto del MAP en los listados y promociones que gestionamos, siguiendo las políticas de precios de la marca.",
          traditional:
            "El stock que debe venderse puede generar presión para hacer descuentos, lo que puede poner en riesgo los precios MAP.",
        },
        {
          criterion: "Despacho",
          northgate:
            "Representación a comisión o FBM autorizado con despacho directo desde el proveedor.",
          traditional:
            "El revendedor guarda y envía el inventario que compró.",
        },
        {
          criterion: "Informes y alineación",
          northgate:
            "Informes directos a la marca o al proveedor, con el alcance y las condiciones documentados antes del lanzamiento.",
          traditional:
            "La alineación puede ser más lenta cuando la prioridad es dar salida al stock comprado.",
        },
      ],
      note:
        "Esta comparativa describe diferencias habituales entre ambos enfoques. Las prácticas varían de un revendedor o distribuidor a otro.",
    },
    compensation: {
      index: "TRANSPARENCIA DE LA COMPENSACIÓN",
      title: "Cómo se estructura y se calcula nuestra compensación.",
      intro:
        "Nuestra compensación depende del modelo comercial. El porcentaje, el margen o las condiciones de intermediación, su forma de cálculo y el momento de pago se acuerdan por escrito antes del lanzamiento.",
      basisLabel: "En qué se basa",
      calculationLabel: "Cómo se calcula",
      items: [
        {
          code: "01",
          title: "Socio de Marca a Comisión",
          basis: "Ventas completadas y verificadas atribuidas al trabajo realizado, según lo definido en el acuerdo escrito.",
          calculation:
            "Un porcentaje acordado sobre esas ventas. La tasa, las ventas a las que se aplica y el calendario de pago se documentan antes de comenzar.",
        },
        {
          code: "02",
          title: "FBM Mayorista Autorizado con Despacho Directo",
          basis: "Pedidos completados bajo las condiciones mayoristas acordadas con el proveedor.",
          calculation:
            "Un precio mayorista o margen acordado por pedido. El pago por pedido sigue las condiciones confirmadas con el proveedor antes del lanzamiento.",
        },
        {
          code: "03",
          title: "Intermediación Comercial B2B",
          basis: "Transacciones completadas entre el proveedor y un comprador presentado, según el acuerdo de intermediación por escrito.",
          calculation:
            "Cualquier comisión de intermediación, qué se considera una transacción completada y cuándo se paga se definen por escrito antes de realizar presentaciones.",
        },
      ],
      principlesHeading: "Lo que se acuerda por escrito",
      principles: [
        "Sin pagos iniciales por adelantado: la compensación está ligada a ventas completadas o a las condiciones comerciales acordadas.",
        "Sin cargos ocultos. Cualquier costo fuera de la compensación acordada requiere tu aprobación previa.",
        "Los gastos de publicidad o del marketplace quedan sujetos a tu aprobación.",
        "El alcance, la autorización, las políticas MAP y de marca y las responsabilidades de cada parte se documentan antes del lanzamiento.",
      ],
      reportingHeading: "Qué informamos",
      reporting: [
        "La actividad y las ventas relacionadas con el trabajo realizado, comunicadas directamente por nuestro equipo.",
        "La base utilizada para calcular la compensación, conforme al acuerdo escrito.",
        "Cualquier gasto o cambio propuesto, presentado para tu aprobación antes de aplicarlo.",
      ],
    },
    standards: {
      index: "ESTÁNDARES DE MARCA",
      title: "Condiciones claras y trato directo desde el inicio.",
      intro:
        "Cada colaboración comienza con un acuerdo por escrito. La disciplina de precios, la documentación transparente y la comunicación directa guían nuestra forma de trabajar.",
      quote:
        "No publicamos un producto, compartimos un catálogo ni presentamos un comprador sin un acuerdo previo por escrito.",
      items: [
        {
          code: "01",
          title: "Cumplimiento de MAP y Políticas de Marca",
          body: "Los listados y las promociones que gestionamos respetan la política de Precio Mínimo Anunciado (MAP) de la marca, los materiales publicitarios aprobados y sus demás requisitos. Los cambios se coordinan con la marca antes de aplicarlos.",
        },
        {
          code: "02",
          title: "Documentación Transparente",
          body: "Cada colaboración documenta el alcance del trabajo, la autorización, las condiciones comerciales y las responsabilidades de ambas partes, incluidos el despacho y las devoluciones cuando el proveedor envía directamente al cliente.",
        },
        {
          code: "03",
          title: "Integridad de Catálogo y Marca",
          body: "En los listados bajo nuestra responsabilidad utilizamos títulos, especificaciones e imágenes aprobados por el fabricante, y seguimos los lineamientos de la marca para cualquier modificación.",
        },
        {
          code: "04",
          title: "Trato Directo con Nuestro Equipo",
          body: "Nuestro equipo atiende directamente cada colaboración, desde la revisión inicial del catálogo hasta la gestión continua. Esto permite tomar decisiones y comunicarnos de manera ágil y directa.",
        },
      ],
    },
    onboarding: {
      index: "PROCESO DE INCORPORACIÓN",
      title: "Tres pasos desde la consulta inicial hasta el lanzamiento.",
      intro:
        "Seguimos una secuencia sencilla para evaluar el encaje mutuo, documentar las condiciones y confirmar las responsabilidades de cada parte antes de comenzar.",
      stepLabel: "Paso",
      steps: [
        {
          code: "01",
          phase: "Alineación",
          title: "Revisión Inicial y Evaluación de Catálogo",
          body: "Comparte una breve presentación de tu empresa, tus condiciones mayoristas o el enlace de tu catálogo. Evaluamos los productos, la estructura de precios y las opciones de despacho, y conversamos sobre el modelo comercial más adecuado.",
          deliverable: "Resultado: Propuesta de modelo comercial y confirmación de interés mutuo",
        },
        {
          code: "02",
          phase: "Acuerdo",
          title: "Autorización Escrita y Condiciones Operativas",
          body: "Antes de iniciar actividad en el marketplace o presentar compradores, acordamos por escrito la autorización, la comisión o las condiciones mayoristas, los precios MAP, las políticas de marca y, cuando corresponda, los procedimientos de despacho y devolución.",
          deliverable: "Resultado: Autorización escrita y alcance operativo acordado",
        },
        {
          code: "03",
          phase: "Ejecución",
          title: "Lanzamiento Coordinado y Gestión Continua",
          body: "Comenzamos con el alcance acordado: representación en Amazon a comisión, FBM con despacho desde el proveedor o presentaciones B2B. Nuestro equipo continúa como tu contacto directo y te comparte actualizaciones sobre el avance.",
          deliverable: "Resultado: Inicio según lo acordado e informes directos",
        },
      ],
      noteLabel: "RESPONSABILIDADES CLARAS",
      noteText:
        "No se publica ningún producto ni se comparte ningún catálogo mayorista hasta confirmar el Paso 2 por escrito.",
    },
    inquiry: {
      index: "CONSULTA COMERCIAL",
      title: "Inicia una conversación comercial directa.",
      intro:
        "Comparte un breve resumen de tu marca, programa mayorista u objetivos de distribución. Nuestro equipo de Northgate Retail Partners revisa directamente cada consulta. También puedes escribirnos a northgateretailpartners@gmail.com.",
      review: {
        label: "REVISIÓN GRATUITA",
        title: "Revisión gratuita de preparación del catálogo para Amazon y protección MAP",
        body:
          "Antes de decidir una alianza, puedes pedir a nuestro equipo una revisión por escrito de la información de catálogo que compartas. Evaluamos qué tan preparado está tu catálogo para Amazon EE. UU. y cómo está definida tu política MAP. Sin costo y sin compromiso.",
        includesHeading: "Qué incluye la revisión",
        includes: [
          "Estructura del catálogo y preparación de la información de producto para Amazon EE. UU.",
          "Tu política MAP y tus requisitos para revendedores, según lo que compartas",
          "Tu esquema de despacho y si es viable enviar pedidos directamente desde el proveedor",
          "Cuál de nuestros modelos comerciales podría ajustarse a tu catálogo, si alguno",
        ],
        cta: "Solicitar la revisión gratuita",
        selected: "Revisión gratuita añadida a tu consulta",
        note: "Se solicita mediante este formulario de consulta. La revisión es una evaluación, no una garantía de ventas ni de resultados.",
        checkbox: "Incluir en esta consulta la revisión gratuita de preparación del catálogo para Amazon y protección MAP.",
        submissionNote: "Solicitud: revisión gratuita de preparación del catálogo para Amazon y protección MAP.",
        prefill:
          "Quisiera solicitar la revisión gratuita de preparación del catálogo para Amazon y protección MAP de nuestro catálogo.",
      },
      dossierHeading: "Correspondencia Directa",
      partnerLabel: "Contacto Comercial",
      operationsLabel: "Operaciones",
      emailLabel: "Correo Comercial",
      copyEmail: "Copiar correo",
      copiedEmail: "Copiado",
      checklistHeading: "Información útil",
      checklist: [
        "Nombre de tu empresa y sitio web o enlace de catálogo",
        "Si te interesa Socio de Marca, FBM con despacho desde proveedor o Intermediación B2B",
        "Tu capacidad de despacho y cualquier política MAP o requisito de distribución",
      ],
      fields: {
        fullName: "Nombre completo",
        fullNamePlaceholder: "Tu nombre completo",
        companyName: "Empresa o marca",
        companyNamePlaceholder: "Tu empresa o marca",
        businessEmail: "Correo comercial",
        businessEmailPlaceholder: "nombre@empresa.com",
        inquiryType: "Modelo de alianza",
        inquiryTypePlaceholder: "Selecciona un modelo comercial",
        catalogUrl: "Sitio web o URL de catálogo (opcional)",
        catalogUrlPlaceholder: "https://tumarca.com",
        message: "Resumen comercial",
        messagePlaceholder:
          "Cuéntanos sobre tu línea de productos, situación actual en Amazon o mayoreo, opciones de despacho y cualquier requisito MAP o de distribución.",
      },
      inquiryTypeLabels: {
        "Commission-Based Brand Partner": "Socio de Marca a Comisión",
        "Authorized Supplier-Fulfilled FBM": "FBM Mayorista Autorizado con Despacho Directo",
        "B2B Commercial Brokerage": "Intermediación Comercial B2B",
        "General Trade Inquiry": "Consulta Comercial General",
      } as Record<InquiryType, string>,
      submit: "Enviar consulta comercial",
      submitting: "Enviando consulta…",
      privacyNote:
        "Este formulario utiliza FormSubmit para enviar tu consulta por correo a northgateretailpartners@gmail.com. No compartimos catálogos ni listas de precios de proveedores con compradores u otras partes comerciales sin autorización escrita.",
      successTitle: "Consulta enviada.",
      successBody:
        "Gracias por contactar a Northgate Retail Partners. Tu consulta fue enviada para la revisión directa del equipo de Northgate Retail Partners.",
      referenceLabel: "Referencia",
      sendAnother: "Enviar otra consulta",
      errorBanner:
        "Por favor, revisa los campos señalados antes de enviar.",
      deliveryError:
        "No pudimos completar el envío del formulario en este momento. Puedes enviar el mismo mensaje desde tu aplicación de correo haciendo clic abajo.",
      openMailto: "Abrir correo prellenado",
      errors: {
        fullName: "Ingresa tu nombre completo.",
        companyName: "Ingresa el nombre de tu empresa o marca.",
        businessEmail: "Ingresa un correo comercial válido.",
        inquiryType: "Selecciona un modelo de alianza.",
        catalogUrl: "Ingresa una URL válida (ej. https://marca.com).",
        message: "Incluye un breve mensaje (mínimo 10 caracteres).",
      },
    },
    footer: {
      tagline:
        "Intermediario comercial para marcas y proveedores de bienes de consumo de EE. UU.: representación en Amazon a comisión, FBM autorizado con despacho directo desde el proveedor e intermediación comercial B2B.",
      navigationHeading: "Navegación",
      correspondenceHeading: "Correspondencia",
      socialHeading: "Síguenos",
      opensInNewTab: "(se abre en una nueva pestaña)",
      rights: "Todos los derechos reservados.",
      disclaimer:
        "Intermediario comercial independiente enfocado en el mercado de EE. UU., con operaciones remotas (EST). Sin afiliación con Amazon.com, Inc.",
    },
  },
} as const;

export type Copy = (typeof copy)[Locale];
