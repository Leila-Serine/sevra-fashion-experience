# SÉVRA migration
Source inspected before implementation: obverse-fashion-lookbook-main.zip contains README, index.html and Inter Tight OFL only, no Git objects. The enclosing repository is a different NØVA site. Keep it and its untracked demos untouched. Work on a local feature branch in an independent package.

## Inventory and decisions
- Single full-screen header, stacked image layers, chrome and dialogs. Replace inline CSS, global JS, embedded font and manual wordmark sizing with fluid tokens and route components. Keep reduced motion, focus restoration, accessible names and announcements. Original breakpoints 1100/900/640 and short landscape require checks on small heights.
- Five fictional techwear collaborations, raw item arrays, image bounds and crop math. Replace with typed local products, portrait-relative hotspot coordinates and four stories. No rights granted to Higgsfield URLs or marks. No source code license found. Independently implement behavior, credit concept.
- Preserve directional clip masks, counter, index, drag, cursor, lens, keyboard, fullscreen, size and colour choice, search, currency and quantity persistence. Replace fly-to-bag with immediate feedback and bag review. Avoid all-layer preload and remote asset dependency.
- Build a wide original silk/glass plate, four campaign portraits and four detail studies. Use local webp. Test crop alignment. 
## Direction
Cream #F6F0E7, espresso #241914, sand #D6C1AA, bronze #946B50, wine #49202B. High contrast serif display and Manrope controls.
    
    SÉVRA      (navigation)       utilities
    The Art          /glass and silk/
    of Form         /              /
    discover       /              /
    scroll                 look controls

Prefer off-axis composition over a centered title obscuring the material. Recompose vertically for touch.
## Gates
0 Inventory complete. 1 Isolate strict Next app, verify dependency resolution. 2 Review local art, fonts, tokens and shell. 3 Pre-render routes, exercise storage and complete demo flow. 4 Layer real-time refractive geometry over static art, test motion and fallback. 5 Inspect mobile/desktop, verify routes, tests and build. 6 Document results, provenance, CI and release gaps. Risks include GPU limits, storage corruption, missing deployment origin and parent project discovery. Track results in docs/PERFORMANCE.md.
