// Wordt alleen tijdens de build gebruikt om elke openbare pagina als HTML op te bouwen.
// Zie scripts/prerender-plugin.ts en scripts/prerender-run.mjs.
import { Suspense } from "react";
import { Writable } from "node:stream";
import { renderToPipeableStream } from "react-dom/server";
import { createStaticHandler, createStaticRouter, StaticRouterProvider } from "react-router-dom/server";
import App, { routes } from "./App";
import { collectedHead, type CollectedHead } from "./lib/headCollector";
import { LEGACY_REDIRECTS } from "./lib/legacyRedirects";
import eigenArtikelen from "./data/eigenArtikelen";

export { LEGACY_REDIRECTS };
export const artikelPaden = eigenArtikelen.map((artikel) => `/nieuws/${artikel.slug}`);

const handler = createStaticHandler(routes);

export interface RenderResult {
  html: string;
  head: CollectedHead | null;
}

// Geeft null terug als het pad doorverwijst of niet bestaat.
export async function render(path: string): Promise<RenderResult | null> {
  const context = await handler.query(new Request(`https://www.automobieltaxaties.nl${path}`));
  if (context instanceof Response) return null;

  const router = createStaticRouter(handler.dataRoutes, context);
  collectedHead.current = null;

  const html = await new Promise<string>((resolve, reject) => {
    const chunks: Buffer[] = [];
    const sink = new Writable({
      write(chunk, _encoding, callback) {
        chunks.push(Buffer.from(chunk));
        callback();
      },
      final(callback) {
        resolve(Buffer.concat(chunks).toString("utf8"));
        callback();
      },
    });
    const timer = setTimeout(() => {
      stream.abort();
      reject(new Error(`Opbouwen van ${path} duurde te lang`));
    }, 20000);
    const stream = renderToPipeableStream(
      <Suspense fallback={null}>
        <App
          pathname={path}
          routerElement={<StaticRouterProvider router={router} context={context} hydrate={false} />}
        />
      </Suspense>,
      {
        onAllReady() {
          clearTimeout(timer);
          stream.pipe(sink);
        },
        onShellError(error) {
          clearTimeout(timer);
          reject(error);
        },
        onError(error) {
          console.error(`[prerender] fout in ${path}:`, error);
        },
      },
    );
  });

  return { html, head: collectedHead.current };
}
