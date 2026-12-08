export type ChangeGroup = {
  type: "Added" | "Improved" | "Fixed";
  items: string[];
};

export type Release = {
  version: string;
  date: string;
  summary: string;
  changes: ChangeGroup[];
};

/** Current app version, rendered in the footer. Bump here on release. */
export const APP_VERSION = "1.1";

export const RELEASES: Release[] = [
  {
    version: "1.1",
    date: "8 December 2026",
    summary:
      "Switchboard has moved to new hosting. Every tool works the same, and your saved inputs, pins and recent tools are untouched.",
    changes: [
      {
        type: "Improved",
        items: [
          "OCR for scanned PDFs now loads from Switchboard itself instead of outside servers, so it works offline once used and nothing goes to a third party.",
          "Fonts are served from Switchboard too, so pages no longer contact Google Fonts.",
          "Stricter security headers that only allow the services Switchboard actually uses.",
        ],
      },
      {
        type: "Fixed",
        items: [
          "Links to the source code and licence now open the public repository.",
          "Error reports are stripped of share links, so text in a #share link never leaves with one.",
        ],
      },
    ],
  },
  {
    version: "1.0",
    date: "31 August 2026",
    summary:
      "First public release of Switchboard, a local-first toolbox of 40+ converters that run entirely in your browser.",
    changes: [
      {
        type: "Added",
        items: [
          "Document tools: PDF → Markdown with OCR fallback for scans, Markdown ↔ HTML with live preview, HTML → Markdown, Markdown → PDF, and Markdown table builder.",
          "Image tools: WebP/PNG/JPG converter with quality control, Image → PDF, SVG ↔ PNG, and an EXIF viewer that can strip metadata.",
          "Data tools: CSV ↔ JSON, CSV ↔ XLSX, JSON ↔ YAML, JSON ↔ TOML, XML ↔ JSON, JSON formatter, and JSON → TypeScript interfaces.",
          "Developer tools: cURL → fetch, Base64, JWT decoder, URL encoder and parser, hash generator (MD5 through SHA-512), UUID/NanoID, timestamp converter, regex tester, cron explainer, SQL formatter, minifier, and diff viewer.",
          "Text and generators: case converter, slugify, line sorter, string escaping, word counter, lorem ipsum, password generator, colour converter, and QR code generator.",
          "Pinned tools and recent tools, so the converters you use most stay one click away.",
          "Command palette (⌘K / Ctrl+K) for jumping to any tool by name.",
          "Installable progressive web app with offline support, so the whole toolbox keeps working with no connection.",
        ],
      },
      {
        type: "Improved",
        items: [
          "Every conversion runs on-device: no uploads, no accounts, and no file-size quotas beyond your own memory.",
          "Responsive layout tuned for phones, tablets and desktop, with a dark, low-glare interface.",
        ],
      },
    ],
  },
];
