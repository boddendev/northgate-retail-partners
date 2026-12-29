# Northgate Retail Partners

B2B commercial website for Northgate Retail Partners: authorized Amazon brand partnership, FBM wholesale distribution, and B2B commercial brokerage.

The production site is a static export intended for GitHub Pages at [https://boddendev.github.io/northgate-retail-partners/](https://boddendev.github.io/northgate-retail-partners/).

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Update contact details

Edit `src/config/site.ts`. The `contactEmail` value and managing partner name are read from that file across the site.

## Static export

```bash
npm run build
```

This writes the static site to `out/`. For GitHub Pages, build with the project base path:

```bash
NEXT_PUBLIC_BASE_PATH=/northgate-retail-partners npm run build
```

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
