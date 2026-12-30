# Application map
The enclosing Git project is NØVA. Its tsconfig excludes this independent package so its type checker cannot resolve SÉVRA imports against NØVA's aliases. The workflow lives at the Git root. Deploy the child directory alone.

The App Router pre-renders home separately. The catch-all page admits only paths in features/data.ts and resolves the collection, article or product at build time. The same registry supplies static parameters, titles, tests and sitemap. Unknown paths call notFound.

The layout owns a React context for bag, saved IDs, currency and overlay selection. A native modal dialog contains search, navigation or a product. Only validated cart lines, saved IDs and currency are written to sevra-v1 after hydration. Each line is keyed by product, size and colour. The checkout simulates completion by clearing the local bag. No backend, payment SDK, analytics or customer fields.

The lookbook updates the current URL in place to avoid reloading the viewer during gestures. Shell keys are stable within that route family. CSS owns transitions. The scene imports Three only while visible and motion is allowed.
