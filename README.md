# SÉVRA · The Art of Form

![Champagne silk opening](docs/desktop.jpg)

An independent fictional fashion house and interactive portfolio project for WELSE. Follow a fold of silk from a real-time material study to the garments, accessories and journal of four collections.

[Lookbook](docs/look.jpg) · [Mobile opening](docs/phone.jpg) · [Catalog](docs/pieces.jpg) · [Product](docs/product.jpg) · [Case study](docs/CASE_STUDY.md)

## Run
Use Node 24 and npm inside sevra-fashion-experience.

```sh
npm ci
npm run dev
```

Open [localhost](http://localhost:3000). Use npm run build then npm start for production. Run npm run lint, npm run typecheck and npm test. Playwright launches the production server on port 3220 and uses installed Chrome locally. CI installs Chromium. For screenshots, run npm start -- --hostname 127.0.0.1 --port 3223 and node tests/capture.mjs in separate terminals.

## Explore
- Navigate four collections by season. Swipe or drag a portrait, use arrow keys, inspect the fabric with the lens, and open its hotspot to select a piece.
- Search eight pieces, sort and filter, save a wishlist and select size and colour. The bag and display currency persist locally. Currency conversions are illustrative fixed rates.
- Complete a simulated checkout without submitting data. The contact page explains the project. No commercial service is connected.

## Engineering
Next.js App Router, React, strict TypeScript, native dialogs, CSS, Three.js and GLSL. Server-rendered routes share a typed product and editorial registry. The graphics layer loads independently. Visible focus, keyboard controls, reduced motion and still imagery keep the primary journey usable without animation.

[Architecture](docs/ARCHITECTURE.md) · [Design system](docs/DESIGN_SYSTEM.md) · [Motion](docs/ANIMATION_SYSTEM.md) · [Rendering](docs/WEBGL_EXPERIENCES.md) · [Validation](docs/PERFORMANCE.md)

## Deployment
Set the project root to sevra-fashion-experience on a Next.js host. Set SITE_URL to the public HTTPS origin without a trailing slash **before building** for social images, sitemap and robots. Run npm ci and npm run build. Use the host's Next adapter or npm start. Confirm routes, social previews and measurements on the deployment. No public deployment yet.

## Credits
WELSE creative direction and development concept. Adapted interactions from the supplied Obverse Fashion Lookbook ZIP. Original generated campaign assets and supporting studies are described in [Art direction](docs/ART_DIRECTION.md). Cormorant Garamond and Manrope copyright their respective project authors, SIL OFL 1.1 in licenses. See [audit and migration plan](IMPLEMENTATION_PLAN.md). No new license is granted to external work.

## Spatial gallery
[Gallery preview](docs/gallery.jpg) · [Expanded lookbook](docs/runway.jpg) · [Preservation report](docs/PRESERVATION.md)

Use the Collections entrance or scroll past the Material Study. Open a portrait to inspect a look or an accessory to view its details.
