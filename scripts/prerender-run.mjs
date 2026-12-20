// Draait in een eigen proces na de build. Gebruik: prerender-run.mjs <dist-ssr> <dist>
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const [ssrDir, distDir] = process.argv.slice(2);
const SITE = "https://www.automobieltaxaties.nl";
// Ruim onder de grens van 50.000 bestanden per publicatie.
const MAX_PRERENDER_PAGES = Number(process.env.MAX_PRERENDER_PAGES ?? 500);

const escapeHtml = (value) =>
  value.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const template = fs.readFileSync(path.join(distDir, "index.html"), "utf8");
const { render, LEGACY_REDIRECTS, artikelPaden } = await import(
  pathToFileURL(path.join(ssrDir, "entry-server.mjs")).href
);

const sitemap = fs.readFileSync(path.join(distDir, "sitemap.xml"), "utf8");
const sitemapPaden = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
const paden = [...new Set([...sitemapPaden, ...artikelPaden])]
  .map((p) => (p.length > 1 ? p.replace(/\/+$/, "") : p))
  .filter((p) => !p.startsWith("/intern"))
  .slice(0, MAX_PRERENDER_PAGES);

// Wist de vooraf opgebouwde inhoud als dit bestand voor een ander adres wordt getoond.
const bewaker =
  "<script>(function(){var r=document.getElementById('root');var p=location.pathname.replace(/\\/+$/,'')||'/';" +
  "if(r&&r.getAttribute('data-prerendered')!==p){r.innerHTML='';r.removeAttribute('data-prerendered');" +
  "var c=document.querySelector('link[rel=\"canonical\"]');if(c)c.remove();}})();</script>";

const setMeta = (html, attr, name, content) => {
  const tag = `<meta ${attr}="${name}" content="${escapeHtml(content)}">`;
  const pattern = new RegExp(`<meta\\s+${attr}="${name}"[^>]*>`);
  return pattern.test(html) ? html.replace(pattern, () => tag) : html.replace("</head>", () => `  ${tag}\n</head>`);
};

const bouwPagina = (pad, { html, head }) => {
  if (!head) throw new Error(`geen title en description gevonden voor ${pad}`);
  const url = `${SITE}${pad}`;
  let pagina = template.replace(/<title>[\s\S]*?<\/title>/, () => `<title>${escapeHtml(head.title)}</title>`);
  pagina = setMeta(pagina, "name", "description", head.description);
  pagina = setMeta(pagina, "property", "og:title", head.title);
  pagina = setMeta(pagina, "property", "og:description", head.description);
  pagina = setMeta(pagina, "property", "og:url", url);
  pagina = setMeta(pagina, "name", "twitter:title", head.title);
  pagina = setMeta(pagina, "name", "twitter:description", head.description);
  pagina = pagina.replace("</head>", () => `  <link rel="canonical" href="${url}">\n</head>`);
  if (!pagina.includes('<div id="root"></div>')) throw new Error("root-element niet gevonden in index.html");
  return pagina.replace(
    '<div id="root"></div>',
    () => `<div id="root" data-prerendered="${pad}">${html}</div>${bewaker}`,
  );
};

const bouwDoorverwijzing = (naar) => {
  const url = `${SITE}${naar}`;
  return `<!doctype html>
<html lang="nl">
  <head>
    <meta charset="UTF-8">
    <title>Deze pagina is verhuisd | Automobiel Taxaties</title>
    <meta http-equiv="refresh" content="0; url=${naar}">
    <link rel="canonical" href="${url}">
    <meta name="robots" content="noindex, follow">
    <script>location.replace(${JSON.stringify(naar)} + location.search + location.hash);</script>
  </head>
  <body>
    <p>Deze pagina is verhuisd naar <a href="${naar}">${url}</a>.</p>
  </body>
</html>
`;
};

// Schrijft zowel /pad/index.html als /pad.html, zodat het adres met en zonder slash werkt.
const schrijf = (pad, inhoud) => {
  if (pad === "/") {
    fs.writeFileSync(path.join(distDir, "index.html"), inhoud);
    return;
  }
  const map = path.join(distDir, pad);
  fs.mkdirSync(map, { recursive: true });
  fs.writeFileSync(path.join(map, "index.html"), inhoud);
  fs.writeFileSync(`${map}.html`, inhoud);
};

const paginas = [];
const fouten = [];
for (const pad of paden) {
  try {
    const resultaat = await render(pad);
    if (!resultaat) throw new Error("pad verwijst door of bestaat niet");
    paginas.push([pad, bouwPagina(pad, resultaat)]);
  } catch (error) {
    fouten.push(`${pad}: ${error?.message ?? error}`);
  }
}

// De homepage als laatste, omdat index.html ook de basis is voor alle andere pagina's.
for (const [pad, inhoud] of paginas.filter(([pad]) => pad !== "/")) schrijf(pad, inhoud);
const home = paginas.find(([pad]) => pad === "/");
if (home) schrijf("/", home[1]);

let doorverwijzingen = 0;
for (const [van, naar] of Object.entries(LEGACY_REDIRECTS)) {
  if (van.includes("*")) continue;
  schrijf(van, bouwDoorverwijzing(naar));
  doorverwijzingen += 1;
}

console.log(`[prerender] ${paginas.length} pagina's en ${doorverwijzingen} doorverwijzingen opgebouwd.`);
if (fouten.length) console.warn(`[prerender] niet gelukt:\n  ${fouten.join("\n  ")}`);
process.exit(0);
