# Validation record
Local production build on Windows with Node 24, Next 16.5, desktop Chrome and Playwright. The capture script allows SwiftShader. Results are single samples from one browser context with cache reuse, no network shaping and no physical mobile hardware.

| Capture | Viewport | LCP ms | CLS | Longest observed interaction ms |
| --- | --- | ---: | ---: | ---: |
| Opening | 1440 × 900 | 1328 | 0 | 24 |
| Opening | 390 × 844 | 80 | 0 | 48 |
| Opening | 820 × 1180 | 1032 | 0 | 48 |
| Lookbook | 1366 × 768 | 116 | 0 | — |
| Product | 375 × 812 | 64 | 0 | — |

The interaction sample was a next-look action. It cannot establish field INP. Small cached timings do not predict cold mobile load. No field percentile, GPU frame rate or accessibility certification is claimed.

## Phase gates
0. Inspected archive and existing checkout, recorded inventory and rights in IMPLEMENTATION_PLAN.md.
1. Installed locked dependencies, verified strict TS and ESLint. ESLint 9 reports upstream deprecation. Check compatibility before upgrading.
2. Reviewed three generated compositions and local font notices. Checked desktop, tablet and phone screenshots. Adjusted title spacing.
3. Production build completed with 34 generated entries including framework routes. All 29 application URLs served successfully, missing URL returned 404. Corrected the order-total test locator.
4. Confirmed live canvas, pause, material change, reduced motion and unavailable WebGL fallback. Corrected lookbook remount on swipe.
5. Playwright passed 8/8 in 10.1 seconds after fixing a 408 px product row on 375 px screens. All application pages checked for overflow at 375 px and page exceptions. Other checks include filtering, sort, search, zoom, saved items, variants, persistence, quantity, removal, checkout, mobile navigation, keyboard, drag, hotspot, lens and empty views.
6. Screenshots, workflow and case study included. Workflow execution on GitHub, real touch and assistive technology checks, Safari/Firefox, forced loading and error boundaries, fullscreen on hardware, deployment origin, a verified WELSE contact destination and field measurements remain open.
