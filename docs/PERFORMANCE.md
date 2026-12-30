# Performance and accessibility

## Release observations

The audit script opens Chrome at 1440 × 900 with SwiftShader available, waits for the hero canvas and samples the browser's largest contentful paint and layout-shift entries. It then visits each path from the public sitemap. These are individual lab observations. They do not establish field Core Web Vitals, INP, a device frame rate or a Lighthouse score.

| Public HTTPS sample | LCP | Observed layout shift |
| --- | ---: | ---: |
| Before reserving the loading viewport | 2672 ms | 0.15 |
| After reserving the loading viewport | 3120 ms | 0 |
| DZD and filter release | 1588 ms | 0.000375 |

The footer briefly entered the viewport while the loading boundary resolved. Reserving a full small viewport removed the shift in the follow-up sample. The first follow-up paint time still exceeded 2.5 seconds. Other runs varied with network and concurrent browser work, so this comparison cannot attribute paint speed to the fix. Profile the initial image, fonts and network waterfall on real phones before drawing a performance conclusion.

## Delivery choices

- The hero selects between 1024 and 1672 pixel WebP sources. Other campaign crops are local WebP. Fontsource serves the type locally. Below-fold images use lazy loading where appropriate.
- The browser loads Three.js when a scene enters view. A still remains available during loading, under reduced motion or without WebGL2. The renderer caps pixel ratio and tears down materials, textures and listeners when inactive.
- The gallery interpolates toward the native scroll offset and stops scheduling frames once settled. The documentation movies live outside public and are separate from the storefront.
- A responsive image's layout width can differ from the decoded file. The upload path now uses the intrinsic dimensions of the selected source. Regression checks watch for WebGL errors at 900, 430 and 1600 px.

## Checks and limits

The public audit verified direct navigation, 29 link targets, image decoding, first-tab skip navigation, Escape focus restoration and browser errors. Playwright covers the no-WebGL path, preference changes, all routes at 375 px, keyboard and pointer navigation, emulated touch, currency, persistence, variants and demonstration checkout.

Run the commands in [Deployment](DEPLOYMENT.md) against a production origin. The tests exercise Chrome and Chromium. Physical device coverage, screen-reader review, independent contrast evaluation and Firefox and Safari testing remain outstanding. No WCAG certification is implied.
