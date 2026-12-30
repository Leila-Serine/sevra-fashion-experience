# Champagne Glass
The first block of app/style.css defines the ten warm tones, semantic states, overlays, display face and easing. Espresso on cream carries reading text. Sand and ivory mark edges. Wine signals focus on light surfaces.

Cormorant Garamond regular and italic give the wordmark, headlines and signature their contrast. Manrope Variable carries interaction text. Both are locally bundled via Fontsource under SIL OFL 1.1. See licenses.

Navigation uses clear glass with an inset highlight. The search and product drawer use dense frost. Image hotspots use translucent espresso, the controls inherit bronze edging and the material study uses refractive WebGL. Reserve rounded shapes for actions.

The two-column opening moves typography above the sculpture on small portrait screens. The shop changes from four to two columns, and navigation folds into a native dialog. Keyboard focus uses a three-pixel outline.

![House palette](media/palette.svg)

## Scale and rhythm

| Token or role | Value | Use |
| --- | --- | --- |
| deep, ink, surface | #1A110D · #241914 · #38271E | Shadow, text and exhibition surfaces |
| hover, muted, bronze | #50382B · #72513D · #946B50 | Pressed surfaces and warm edges |
| glint, sand, line, paper | #B18D72 · #D6C1AA · #E8DCCE · #F6F0E7 | Borders, secondary type and page field |
| wine | #49202B | Focus and error emphasis |
| Display | 58–155 px at 7.5vw | Page title |
| Section | 44–120 px at 5.4vw | Collection and article headings |
| Subheading | 30–68 px at 3vw | Story and product group names |
| Body | 14 px interface, 16–24 px editorial | Manrope, up to 50 characters per line |

The standard gutter is 5vw. Editorial pairs use equal columns with 8vw between them. The feature portrait takes 1.25 shares to the text's one share. At 960px the product and story grids halve their column count. At 800px the paired layouts stack and the menu replaces the navigation pill.

## Interaction

Dark filled calls to action use ivory type. Circular icons separate quick view from save. Product cards use edge-to-edge photographs and a price line. The heart fills on save. Size controls expose aria-pressed and the bag action remains disabled until a size is available. Keyboard focus uses an offset outline. Dark scenes override the focus colour with sand.

![Catalog with quick view and save controls](media/shop.jpg)
![Product selection](media/product.jpg)

## Selection controls

![Category menu over the shop](media/filters.jpg)

[GlassSelect](../features/GlassSelect.tsx) pairs a champagne filter with an espresso footer variant. A thin reflected edge separates the list from the photography. A check marks the saved choice while a tinted row follows the keyboard. Enter or Space opens the list. Arrows, Home and End move focus within it. Enter accepts, Escape cancels and Tab continues through the page. A tap outside dismisses the panel. Colour and size buttons on product pages keep the available variants in sight.

<img width="300" alt="Currency menu opening above the footer on a phone" src="media/mobile-currency.jpg">
