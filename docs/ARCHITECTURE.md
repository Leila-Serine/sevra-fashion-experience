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
4. Only validated preferences, line items and saved IDs persist under sevra-v1. The initial render is DZD. A post-hydration read precedes writes. Denied storage leaves the in-memory session available.
5. The footer and catalog use GlassSelect. A portal to the document body keeps listboxes outside transformed and clipping ancestors. Checkout clears the simulated bag.

## Pricing

[Catalog](../features/data.ts) prices are whole Algerian dinars. The [pricing module](../features/pricing.ts) associates DZD with Algeria and the Algerian Dinar. The demonstration assumes one euro corresponds to 150 DZD, 1.10 USD or 0.86 GBP. These configurable figures are fictional. No market feed is used.

The formatter groups dinars with spaces and adds DA. For other currencies it converts one piece to integer cents or pence before multiplying by quantity. Two gowns at €123.33 therefore total €246.66. Saved bags store IDs and quantities so each render uses current catalog prices.

| Piece | DZD | Piece | DZD |
| --- | ---: | --- | ---: |
| Bias gown | 18 500 | Orbit cuff | 4 500 |
| Contour jacket | 15 900 | Fold clutch | 12 500 |
| Plume blouse | 7 900 | Ripple sash | 3 500 |
| Column trench | 24 000 | Arc hoops | 2 900 |

## Boundaries

The application has no inventory API, payment service, identity provider or customer database. Keep confidential information out of browser state. Do not treat browser-side totals as prices for real transactions.

Use the native history update for look changes so dragging does not remount the viewer. When adding a chapter, review the current four-look assumptions in the arrow counter, gallery and pair mapping. Update the 29-path assertion and check deep links before release.
