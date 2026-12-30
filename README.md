<div align="center">

# SÉVRA
### The Art of Form

Designed & Developed by **WELSE**

**[Live Experience ↗](https://sevra-fashion-experience.vercel.app)**　 ·　 [Spatial gallery](https://sevra-fashion-experience.vercel.app/#gallery)　 ·　 [Studio case study](docs/CASE-STUDY.md)

[![Champagne silk and refractive glass on the SÉVRA opening screen](docs/media/hero.jpg)](https://sevra-fashion-experience.vercel.app)

`Next.js 16`　 `TypeScript`　 `Three.js · GLSL`　 `Playwright`

</div>

SÉVRA is a fictional fashion house by WELSE. Four collections trace a line from an experiment with cloth to a finished silhouette. Visitors can inspect the cut, read the studio notes and assemble a look in a simulated shop.

WELSE set out to answer a practical design question. Can the same fold that introduces a collection help someone decide how a garment will sit on the shoulder?

## Creative direction

**Sculptural Monochrome Luxury × Champagne Liquid Glass × Organic Fluidity**

![Espresso #241914 · Bronze #946B50 · Sand #D6C1AA · Cream #F6F0E7 · Wine #49202B](docs/media/palette.svg)

Cream gives the opening room for type. Espresso isolates the sculpture. A bronze edge catches the light between them. Cormorant Garamond carries the signature and Manrope keeps the small controls legible. Directional light, stone walls and close crops let the folds hold the composition. Transparent controls borrow their colour from the image beneath them.

## A walk through the house

### The Art of Form

The opening starts with the crease of a champagne gown. Move the pointer and the glass edge shifts across it. The textured sheet and curved mesh share a time uniform, so the highlight follows the same rhythm as the cloth. Pause the scene or use the arrows to discover the other collections.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="docs/media/hero.jpg">
  <img width="100%" alt="The Art of Form in the running website" src="docs/media/hero.webp">
</picture>

[Still photograph](docs/media/hero.jpg)

### Material Study

Select Silk, Satin, Organza, Glass, Bronze or Light. One folded form gives the eye a constant reference while texture, transparency and highlight width change. Each selection mounts a new material mode and releases the previous WebGL resources.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="docs/media/study.jpg">
  <img width="100%" alt="Material Study in the running website" src="docs/media/study.webp">
</picture>

[Still photograph](docs/media/study.jpg)

### Spatial Gallery

Scroll between glass easels. The portraits lead into a look and the accessories open their product pages. CSS perspective places the rows along an aisle. An eased camera catches up with the scroll position, widening the view during fast movement.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="docs/media/gallery.jpg">
  <img width="100%" alt="Spatial Gallery in the running website" src="docs/media/gallery.webp">
</picture>

[Still photograph](docs/media/gallery.jpg)

### Editorial collections

Filter by season, then follow an asymmetric pairing of campaign stills into a collection. A single collection record supplies its narrative, featured pieces and journal entry, so the route from a silhouette to its construction stays short.

![Editorial collections in the running website](docs/media/collections.jpg)

### Interactive lookbook

Compare the full silhouette with a closer crop. Drag, swipe or use the arrow keys to move between looks. Directional masks reveal the next portrait, while a hotspot opens the garment and the magnifying lens follows the pointer. The address updates without resetting the viewer.

![Interactive lookbook in the running website](docs/media/lookbook.jpg)

### Fashion commerce

Find a piece by size, colour, material or name. Open a quick view, save a favourite or choose a variant. React context keeps the bag consistent across pages. Browser storage restores selections and currency. The demonstration ends without customer details or payment.

The shop opens in Algerian dinars. A bronze cuff costs **4 500 DA**, a folded clutch **12 500 DA** and the full-length trench **24 000 DA**. Each price reflects the construction of the piece within a fictional contemporary collection. The [catalog and conversion rules](docs/ARCHITECTURE.md#pricing) keep totals consistent across four currencies.

![Fashion commerce in the running website](docs/media/shop.jpg)

[Explore the glass filters](docs/DESIGN-SYSTEM.md#selection-controls) · [Release checklist](docs/PROGRESS.md)

### Champagne liquid glass

Look through the curved edge and watch the textile shift. Surface derivatives supply the normal for a refracted texture sample. Grazing highlights describe the thickness of the edge. The navigation uses a separate CSS treatment to keep lettering sharp.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="docs/media/glass.jpg">
  <img width="100%" alt="Champagne liquid glass in the running website" src="docs/media/glass.webp">
</picture>

[Still photograph](docs/media/glass.jpg)

### Automatic image magnification

Move across the product photograph to inspect the weave at 1.75×. Pointer coordinates set the transform origin. A click, tap or keyboard activation selects 2.1× zoom. Automatic enlargement stays off with reduced motion.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="docs/media/magnification.jpg">
  <img width="100%" alt="Automatic image magnification in the running website" src="docs/media/magnification.webp">
</picture>

[Still photograph](docs/media/magnification.jpg)

### Scroll-driven storytelling

The first scroll carries the eye from the abstract fold to its shape on a moving body. The opening responds to scroll position and selected editorial passages use CSS view timelines. The page keeps native scrolling throughout.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="docs/media/editorial.jpg">
  <img width="100%" alt="Scroll-driven storytelling in the running website" src="docs/media/scroll.webp">
</picture>

[Still photograph](docs/media/editorial.jpg)

## Across screens

<table><tr><td width="49%"><img alt="Tablet opening" src="docs/media/tablet.jpg"></td><td width="25%"><img alt="Mobile opening" src="docs/media/mobile.jpg"></td><td width="25%"><img alt="Mobile gallery" src="docs/media/mobile-gallery.jpg"></td></tr></table>

On a phone, the heading moves above the sculpture. A menu replaces the wide navigation, the catalog uses two columns and the lookbook puts the touch target first. Visitors who prefer less movement get direct collection links and still imagery.

## How it fits together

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

Next.js pre-renders 29 application paths from the TypeScript catalog. React owns the controls and session. CSS variables define colour, scale and easing. Three.js loads for a visible scene and releases its resources on exit. Local WebP images supply the portraits and textures. A shared formatter applies fixed illustrative prices in EUR, USD, GBP and DZD.

[Architecture](docs/ARCHITECTURE.md) · [Design system](docs/DESIGN-SYSTEM.md) · [Motion](docs/MOTION-SYSTEM.md) · [3D rendering](docs/3D-EXPERIENCES.md)

## Run the project

Use Node.js 24 and npm. Local development needs no account or secret.

```sh
git clone https://github.com/Leila-Serine/sevra-fashion-experience.git
cd sevra-fashion-experience
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). Stop the development server before building in the same directory.

```sh
npm run lint
npm run typecheck
npm run build
npm test
npm start
```

Local tests use installed Chrome and launch a production server on port 3220. GitHub Actions installs Chromium. Set TEST_ORIGIN to run the suite against an existing server. SITE_URL can override the deployment origin. See [deployment and rollback](docs/DEPLOYMENT.md).

## Performance and access

The opening has a responsive still while graphics load. Rendering stops offscreen. Focus outlines, a skip link, native dialogs, keyboard navigation and touch alternatives keep inspection and checkout accessible across input methods. See [measurements and limitations](docs/PERFORMANCE.md).

## WELSE

Creative direction, interaction design and development by **WELSE**. A conceptual portfolio project with no real sales. [Portfolio package](docs/portfolio/README.md) · [Asset credits and license notices](docs/ASSET-CREDITS.md)
