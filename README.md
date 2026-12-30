# Northgate Retail Partners

B2B commercial website for Northgate Retail Partners: commission-based Amazon brand representation, authorized supplier-fulfilled FBM wholesale, and B2B commercial brokerage.

The production site is a static export hosted at [https://northgate-retail-partners.netlify.app/](https://northgate-retail-partners.netlify.app/).

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Update contact details

Edit `src/config/site.ts`. The `contactEmail` value, commercial team copy, location, and social links are read from that file across the site.

## Static export

```bash
npm run build
```

This writes the static site to `out/`, including Netlify `_headers`, `robots.txt`, `sitemap.xml`, and public images.

## Inquiry delivery

On the static site, validated inquiries are submitted to FormSubmit using the centralized `contactEmail`. If delivery fails, the form shows a mailto fallback.

FormSubmit sends a confirmation email the first time a new address is used. Open that message and confirm the address before live inquiries can be delivered.

## Language

The site defaults to English. Use the EN / ES toggle in the navigation to review the Spanish version.

## Scripts

- `npm run dev` — local development
- `npm run build` — static production build
- `npm run preview` — serve the `out/` directory
- `npm run lint` — ESLint
