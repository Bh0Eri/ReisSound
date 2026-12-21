// Local preview for the public pages of the Nitro Cloudflare build.
import { defineConfig } from "vite";
import { pathToFileURL } from "node:url";
import { resolve } from "node:path";
export default defineConfig({
  appType: "custom",
  build: { outDir: ".output/public" },
  plugins: [
    {
      name: "preview-nitro-pages",
      configurePreviewServer(server) {
        return () => {
          server.middlewares.use(async (req, res, next) => {
            if (req.method !== "GET" && req.method !== "HEAD") return next();
            try {
              const { default: worker } = await import(
                pathToFileURL(resolve(".output/server/index.mjs")).href
              );
              const url = new URL(req.url, "http://localhost");
              const response = await worker.fetch(
                new Request(url, { headers: { accept: "text/html" } }),
                {},
                { waitUntil() {} },
              );
              res.writeHead(response.status, Object.fromEntries(response.headers));
              res.end(Buffer.from(await response.arrayBuffer()));
            } catch (error) {
              next(error);
            }
          });
        };
      },
    },
  ],
});
