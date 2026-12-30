# Signature preservation and spatial gallery

This record describes the gallery expansion before release. The standalone history reproduces the two original SÉVRA trees as edccccb and 6a1d171, with GitHub no-reply attribution. The release subsequently corrected texture sizing, dialog focus, pricing, product hover and loading height.

## Protected dependency graph
- app/page.tsx retains Hero, Manifesto, feature and Study in their original order. The original Study also appears on About. app/layout.tsx loads app/style.css and features/shell.tsx. These own the original navigation, glass, fonts, responsive design, easing, plate masks, pause button and reduced motion.
- features/editorial.tsx owns Hero slider state, pointer response on the CTA, pause, original Study copy and keyed remounts on all six material buttons. features/look.tsx supplies the shared Arrows component. features/data.ts supplies collection metadata, image paths and counter formatting.
- features/scene.tsx observes viewport, motion preference and visibility, dynamically imports features/render.ts and handles disposal. Hero mode −1 uses form.webp or form-small.webp, with slides 1–3 from the numbered originals. Study modes 0–5 use 0.webp, 4.webp, 2.webp, form.webp, 4.webp and 6.webp respectively.
- features/render.ts owns the Three.js orthographic camera, subdivided cloth, procedural ribbon and loop geometry, GLSL texture sampling, lighting and refraction, time step, pointer interpolation, scroll, adaptive pixel ratio and animation frame cleanup. No global scroll controller or animation scheduler was added.
- No changes to these original modules, assets, stylesheet, package manifest or lockfile. Runtime dependencies remain Next, React, React DOM, Three, Lucide, Manrope and Cormorant Garamond.

## New work
The [Codrops glass easels demo](https://tympanus.net/Demos/DepthScrollEffects/index10.html) and its [published motion source](https://github.com/codrops/DepthScrollEffects/blob/main/js/easels.js) informed a separate CSS perspective scene in features/gallery.tsx. Four chapters occupy a finite native scroll range. Two distant echoes extend the sightline. Pointer angle, speed-dependent view width, eased travel, reflections and attenuation run within the gallery. Rendering settles at rest. Small-height and reduced-motion layouts provide direct links. Use /#gallery or enter from Collections.

The four new 506 × 762 WebP portraits were generated from the campaign contact sheet and cropped for the gallery, runway diptychs and journal. features/runway.tsx composes the existing Look component, following its URL updates to pair the correct portrait, article and accessory. The original viewer owns drag, touch, lens, keyboard, shopping and fullscreen behavior. Both additions use local CSS modules.

## Reproducing the comparison
From this package, run node tests/signatures.mjs before PORT against the checkpoint server, then node tests/signatures.mjs after PORT against the expanded build. The script stores captures under .signature-check. It compares the visible portion of each section at 1366 × 768 and 390 × 844. It hides only the moving canvas for a separate still comparison and allows one 8-bit level in fewer than 0.01% of channels for compositing rounding. Live comparisons check changing frames, canvas lifecycle, all four slides and six materials. Free-running frames are not synchronized.

Run node tests/media.mjs against a production server on port 3234, or supply TEST_ORIGIN. The script captures release stills and motion previews.

## Final checks
The production build, lint, type check and 11 Playwright tests passed locally. This includes navigation through the gallery, a touch-emulated accessory tap, reduced-motion links and portrait synchronisation. The final comparison returned zero changed channels in the four visible still regions. Live canvases changed between frames and all controls passed on both widths. An intermediate run had eight one-level channel differences in the mobile opening. No signature code changed in response. Physical-device testing and frame-accurate motion comparison remain outside this check.

[Gallery](media/gallery.jpg) · [Phone](media/mobile-gallery.jpg) · [Runway](media/lookbook.jpg)


