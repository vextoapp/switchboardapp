import { createFileRoute } from "@tanstack/react-router";

const BASE_URL = "https://switchboard.vexto.app";

const ROUTES = [
  "/",
  "/pdf-to-markdown",
  "/image-converter",
  "/markdown-html",
  "/csv-json",
  "/json-yaml",
  "/json-toml",
  "/xml-json",
  "/html-to-markdown",
  "/markdown-to-pdf",
  "/json-to-ts",
  "/curl-to-fetch",
  "/base64",
  "/jwt",
  "/url-encode",
  "/hash",
  "/uuid",
  "/timestamp",
  "/color",
  "/qr",
  "/diff",
  "/regex",
  "/lorem",
  "/json-format",
  "/csv-xlsx",
  "/image-to-pdf",
  "/svg-png",
  "/exif",
  "/password",
  "/slugify",
  "/case",
  "/cron",
  "/count",
  "/markdown-table",
  "/number",
  "/sort",
  "/escape",
  "/sql-format",
  "/minify",
  "/url-parse",
  "/releases",
  "/about",
  "/contact",
  "/terms",
  "/privacy",
];

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const urls = ROUTES.map(
          (p) =>
            `  <url><loc>${BASE_URL}${p}</loc><changefreq>weekly</changefreq></url>`,
        ).join("\n");
        const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>`;
        return new Response(xml, {
          headers: {
            "Content-Type": "application/xml",
            "Cache-Control": "public, max-age=3600",
          },
        });
      },
    },
  },
});