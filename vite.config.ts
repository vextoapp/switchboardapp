// Plain TanStack Start + Nitro build for Cloudflare Pages (replaced Lovable's
// @lovable.dev/vite-tanstack-config wrapper on 2026-12-08, same as TinyText and Vexto OS).
import { defineConfig, type Plugin } from "vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import { nitro } from "nitro/vite";
import viteReact from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import tsConfigPaths from "vite-tsconfig-paths";
import { VitePWA } from "vite-plugin-pwa";

// quicktype-core (JSON → TypeScript) uses readable-stream, which requires Node's `events`,
// `buffer` and `process`. In the browser build Vite swaps Node builtins for empty stubs and
// the tool crashed on load, so point them at the installed browser packages instead.
// Client only: the Cloudflare server build keeps the real Node APIs.
const BROWSER_SHIMS: Record<string, string> = {
  events: `${process.cwd()}/node_modules/events/events.js`,
  buffer: `${process.cwd()}/node_modules/buffer/index.js`,
  process: `${process.cwd()}/node_modules/process/browser.js`,
};
const browserNodeShims: Plugin = {
  name: "browser-node-shims",
  enforce: "pre",
  resolveId(id) {
    if (this.environment.name !== "client") return null;
    const name = id.match(/^(?:node:)?(events|buffer|process)\/?$/)?.[1];
    return name ? BROWSER_SHIMS[name] : null;
  },
};

export default defineConfig(({ command }) => ({
  resolve: {
    alias: { "@": `${process.cwd()}/src` },
    dedupe: [
      "react",
      "react-dom",
      "react/jsx-runtime",
      "react/jsx-dev-runtime",
      "@tanstack/react-query",
      "@tanstack/query-core",
    ],
  },
  server: { host: "::", port: 8080 },
  plugins: [
    browserNodeShims,
    tailwindcss(),
    tsConfigPaths({ projects: ["./tsconfig.json"] }),
    // src/server.ts wraps TanStack Start's server entry (friendly SSR error page, security headers).
    tanstackStart({ server: { entry: "server" } }),
    command === "build" && nitro({ preset: "cloudflare-pages", cloudflare: { nodeCompat: true } }),
    viteReact(),
    VitePWA({
      registerType: "autoUpdate",
      // src/lib/pwa.ts registers /sw.js with workbox-window.
      injectRegister: false,
      devOptions: { enabled: false },
      // We ship our own public/manifest.webmanifest.
      manifest: false,
      workbox: {
        globPatterns: ["**/*.{js,css,html,svg,png,ico,woff2,wasm}"],
        // _worker.js/ is the server bundle; Pages never serves it, and one 404 here fails the
        // install. The OCR engine (~20 MB) is cached on first use instead of at install.
        globIgnores: ["_worker.js/**", "tesseract/**"],
        maximumFileSizeToCacheInBytes: 25 * 1024 * 1024,
        // No navigateFallback: pages are server-rendered, so there's no precached "/" to
        // fall back to (Workbox throws on install if there is). Visited pages are cached by
        // the NetworkFirst rule below, so they still open offline.
        navigateFallback: null,
        cleanupOutdatedCaches: true,
        runtimeCaching: [
          {
            urlPattern: ({ request }: { request: Request }) => request.mode === "navigate",
            handler: "NetworkFirst",
            options: { cacheName: "html", networkTimeoutSeconds: 3 },
          },
          {
            urlPattern: /\/tesseract\/.*\.(wasm|js|traineddata(\.gz)?)$/,
            handler: "CacheFirst",
            options: {
              cacheName: "tesseract-assets",
              expiration: { maxEntries: 20, maxAgeSeconds: 60 * 60 * 24 * 365 },
            },
          },
        ],
      },
    }),
  ].filter(Boolean),
}));
