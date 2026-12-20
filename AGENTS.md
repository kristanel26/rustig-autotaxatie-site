# Projectregels

- Prerendering: `vite build` bouwt via `scripts/prerender-plugin.ts` (SSR-build van `src/entry-server.tsx`, daarna `scripts/prerender-run.mjs`) voor elke route uit `public/sitemap.xml` een eigen HTML-bestand en voor elk vast adres in `LEGACY_REDIRECTS` een meta-refresh-pagina. Waarom: zoekmachines en AI-crawlers lezen de tekst zonder JavaScript. Een nieuwe openbare pagina moet dus in de sitemap staan.
- Openbare pagina's moeten zonder browser kunnen renderen: gebruik `window`, `document` en `localStorage` alleen in effects of event handlers, en geef title en description door via `PageMeta`. Waarom: anders mislukt de prerender of wijkt de HTML af van wat de browser opbouwt.
- De router staat als `routes` in `src/App.tsx` en wordt alleen in de browser met `createBrowserRouter` gestart. Waarom: dezelfde routes worden tijdens de build met een statische router gerenderd.
