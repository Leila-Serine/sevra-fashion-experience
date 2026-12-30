# Architecture

```mermaid
flowchart TD
  A[Next.js App Router] --> B[Shell and native dialogs]
  A --> C[Home and static routes]
  D[Typed collections and products] --> C
  D --> E[Shop and lookbook]
  B --> F[Session context]
  F <--> G[Browser storage]
  F --> E
  C --> H[Hero and Material Study]
  H --> I[Visible scene loader]
  I --> J[Three.js and GLSL]
  C --> K[Perspective gallery]
  K --> E
```

## Directory map

| Location | Responsibility |
| --- | --- |
| app/layout.tsx and app/style.css | English document, metadata, typography, design tokens, responsive shell |
| app/page.tsx | Opening, manifesto, campaign, material study, gallery, fittings, products and journal |
| app/[...path]/page.tsx | Static parameters, route validation, page titles and editorial composition |
| features/data.ts | Four collections, eight pieces, ordered IDs, variants, slugs and image mapping |
| features/shell.tsx and store.tsx | Navigation, native modal, search and shared session |
| features/shop.tsx | Filters, product gallery, quick view, saved items, bag and checkout |
| features/editorial.tsx, look.tsx and runway.tsx | Shared controls, material selection, viewing gestures and paired portraits |
| features/scene.tsx and render.ts | Runtime eligibility, texture selection and GPU lifecycle |
| features/gallery.tsx and local CSS modules | Scroll observer, perspective, glass panels and compact layouts |
| public, licenses and docs/media | Deployed artwork, redistribution notices and separate portfolio captures |
| tests and .github/workflows | Production browser checks, capture utilities and CI |

## A product through the system

1. The registry derives stable slugs and maps the first four IDs to garments. The item four positions later is its paired accessory. Preserve that ordering or migrate both look references and stored IDs.
2. The page checks the incoming path against the same list used for static generation and sitemap output. Unknown paths return the custom 404.
3. A hotspot requests a product panel. The layout keeps one session provider mounted across navigation. A native dialog handles modal focus. Size, colour and ID form a bag line. Repeating a choice increments quantity.
4. Only validated preferences, line items and saved IDs persist under sevra-v1. The initial render is EUR. A post-hydration read precedes writes. Denied storage leaves the in-memory session available.
5. The shared Intl.NumberFormat formatter uses en-GB and whole units. EUR, USD, GBP and DZD use fixed multipliers 1, 1.1, 0.86 and 150 respectively. These figures are illustrative. Checkout clears the simulated bag.

## Boundaries

The application has no inventory API, payment service, identity provider or customer database. Keep confidential information out of browser state. Do not treat browser-side totals as prices for real transactions.

Use the native history update for look changes so dragging does not remount the viewer. When adding a chapter, review the current four-look assumptions in the arrow counter, gallery and pair mapping. Update the 29-path assertion and check deep links before release.
