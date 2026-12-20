// Bouwt na de gewone build voor elke openbare pagina een eigen HTML-bestand op,
// zodat zoekmachines de tekst kunnen lezen zonder JavaScript uit te voeren.
import { execFile } from "node:child_process";
import path from "node:path";
import { build, type Plugin, type ResolvedConfig } from "vite";
import react from "@vitejs/plugin-react-swc";

export function prerenderPlugin(): Plugin {
  let config: ResolvedConfig;

  return {
    name: "automobieltaxaties-prerender",
    apply: "build",
    configResolved(resolved) {
      config = resolved;
    },
    async closeBundle() {
      if (config.build.ssr) return;

      const root = config.root;
      const distDir = path.resolve(root, config.build.outDir);
      const ssrDir = path.resolve(root, "dist-ssr");

      try {
        await build({
          configFile: false,
          root,
          mode: "production",
          logLevel: "warn",
          plugins: [react()],
          resolve: { alias: { "@": path.resolve(root, "src") } },
          build: {
            ssr: "src/entry-server.tsx",
            outDir: ssrDir,
            emptyOutDir: true,
            copyPublicDir: false,
            rollupOptions: { output: { format: "esm", entryFileNames: "entry-server.mjs" } },
          },
        });

        const output = await new Promise<string>((resolve, reject) => {
          execFile(
            process.execPath,
            [path.resolve(root, "scripts/prerender-run.mjs"), ssrDir, distDir],
            { cwd: root, timeout: 240000, maxBuffer: 16 * 1024 * 1024 },
            (error, stdout, stderr) => (error ? reject(new Error(`${stdout}\n${stderr}`)) : resolve(stdout + stderr)),
          );
        });
        console.log(output.trim());
      } catch (error) {
        // De gewone site werkt ook zonder de vooraf opgebouwde HTML, dus de build gaat door.
        console.warn("\n[prerender] MISLUKT: de pagina's zijn niet vooraf opgebouwd.\n", error);
      }
    },
  };
}
