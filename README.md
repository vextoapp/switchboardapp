<div align="center">

# SwitchBoard

**An offline-first, local-only converter toolbox for the browser.**

Convert PDFs, images, Markdown, HTML, CSV, JSON, YAML, TOML, XML and more —
all in your browser. Nothing uploads. Install it once and use it offline forever.

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](./CONTRIBUTING.md)
[![Built with TanStack Start](https://img.shields.io/badge/built%20with-TanStack%20Start-1f6feb)](https://tanstack.com/start)
[![PWA](https://img.shields.io/badge/PWA-installable-5a45ff)](https://switchboard.vexto.app)
[![Part of Vexto Apps](https://img.shields.io/badge/part%20of-Vexto%20Apps-ff6b35)](https://vexto.app)

[Live app](https://switchboard.vexto.app) ·
[Report a bug](https://github.com/vextoapp/switchboard/issues/new) ·
[Request a feature](https://github.com/vextoapp/switchboard/issues/new) ·
[Vexto Apps](https://vexto.app)

</div>

---

## About

SwitchBoard is a small, fast toolbox of file and text converters that runs
entirely in your browser. There is no server, no upload step, no account, and
no tracking — your files never leave your device.

It's built for people who reach for a different one-off web tool every day
(JSON formatter, base64 encoder, QR generator, image resizer, regex tester…)
and would rather have all of them in one place that respects their data.

SwitchBoard is part of [**Vexto Apps**](https://vexto.app) — a family of
small, focused tools by Vexto.

## Highlights

- **Zero uploads.** Every conversion runs locally in your browser.
- **Works offline.** Installable as a PWA — pin it to your home screen and use
  it on a plane.
- **35+ tools** in one keyboard-driven interface.
- **Command palette** (`⌘K` / `Ctrl K`) to jump to any tool instantly.
- **Responsive.** Works on phones, tablets, and desktops.
- **Open source** under the MIT license.
- **No telemetry, no ads, no accounts.** Ever.

## All the tools

SwitchBoard ships with 37 converters, generators, and inspectors, grouped by
category.

### Documents

| Tool | What it does | Route |
| --- | --- | --- |
| PDF to Markdown | Extract text from PDFs with OCR fallback | `/pdf-to-markdown` |
| Markdown ↔ HTML | Two-way Markdown / HTML conversion with live preview | `/markdown-html` |
| HTML → Markdown | Sanitize messy HTML into clean Markdown | `/html-to-markdown` |
| Markdown Table | Turn CSV/TSV into a Markdown table | `/markdown-table` |

### Images & media

| Tool | What it does | Route |
| --- | --- | --- |
| Image Converter | Batch-convert WebP / PNG / JPG with resize | `/image-converter` |
| Image → PDF | Stitch images into a multi-page PDF | `/image-to-pdf` |
| SVG ↔ PNG | Rasterize SVG at any size, or optimize SVG markup | `/svg-png` |
| EXIF Viewer | Inspect or strip photo metadata locally | `/exif` |
| QR Code Generator | Text, URL, WiFi, vCard → PNG or SVG | `/qr` |
| Color Converter | HEX, RGB, HSL, OKLCH, OKLAB with live preview | `/color` |

### Data

| Tool | What it does | Route |
| --- | --- | --- |
| CSV ↔ JSON | Parse, validate, and convert tabular data | `/csv-json` |
| CSV ↔ XLSX | Round-trip CSV and Excel spreadsheets | `/csv-xlsx` |
| JSON ↔ YAML | Two-way JSON / YAML conversion | `/json-yaml` |
| JSON ↔ TOML | Round-trip JSON and TOML config | `/json-toml` |
| XML ↔ JSON | Attribute-aware XML / JSON conversion | `/xml-json` |
| JSON Formatter | Pretty-print, minify, validate (JSONC-tolerant) | `/json-format` |
| JSON → TypeScript | Infer TypeScript interfaces from a JSON sample | `/json-to-ts` |

### Developer

| Tool | What it does | Route |
| --- | --- | --- |
| cURL → fetch | Convert a curl command to JavaScript `fetch()` | `/curl-to-fetch` |
| Base64 ↔ Text | Encode and decode Base64 | `/base64` |
| JWT Decoder | Inspect JWT header / payload, verify HS256 | `/jwt` |
| URL Encoder | Encode and decode URL components | `/url-encode` |
| URL Parser | Decompose, edit query params, rebuild URLs | `/url-parse` |
| Hash Generator | MD5, SHA-1, SHA-256, SHA-384, SHA-512 (text or files) | `/hash` |
| UUID / NanoID | Bulk generate UUID v4 / v7, NanoID, short IDs | `/uuid` |
| Timestamp | Unix ↔ ISO 8601 ↔ human date with timezones | `/timestamp` |
| Diff Viewer | Compare text or JSON side-by-side | `/diff` |
| Regex Tester | Live match highlighting and capture groups | `/regex` |
| Cron Explainer | Decode cron expressions plus the next runs | `/cron` |
| SQL Formatter | Pretty-print SQL for many dialects | `/sql-format` |
| Minifier | Minify JS, CSS, and HTML with size savings | `/minify` |
| Number Base | Bin · Oct · Dec · Hex with BigInt and bitwise ops | `/number` |

### Text & generators

| Tool | What it does | Route |
| --- | --- | --- |
| Password Generator | Strong random passwords with entropy meter | `/password` |
| Lorem Ipsum | Lorem, Hipster, Pirate, Tech-jargon placeholder text | `/lorem` |
| Slugify | Clean URL slugs with custom separator | `/slugify` |
| Case Converter | camelCase, snake_case, kebab-case, and more | `/case` |
| Word Counter | Characters, words, lines, reading time | `/count` |
| Line Sorter | Sort, dedupe, shuffle text lines | `/sort` |
| String Escape | Escape HTML, JS, CSS, regex, SQL, URL — both ways | `/escape` |

## Tech stack

SwitchBoard is a modern React app built around TanStack Start. The SSR shell
runs at the edge; every conversion runs client-side.

- **Framework:** [TanStack Start](https://tanstack.com/start) v1 with
  [TanStack Router](https://tanstack.com/router) (file-based) and
  [TanStack Query](https://tanstack.com/query)
- **Build tool:** [Vite 7](https://vite.dev)
- **Language:** TypeScript (strict)
- **UI:** React 19, [Radix UI](https://www.radix-ui.com/) primitives,
  [lucide-react](https://lucide.dev) icons, [cmdk](https://cmdk.paco.me) for
  the command palette
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com) with semantic OKLCH
  design tokens in `src/styles.css`
- **PWA:** [vite-plugin-pwa](https://vite-pwa-org.netlify.app) +
  [workbox-window](https://developer.chrome.com/docs/workbox)
- **Runtime:** SSR on Cloudflare Workers; all conversion logic runs in the
  browser

### Notable conversion libraries

- **PDFs / OCR:** [`pdfjs-dist`](https://mozilla.github.io/pdf.js/),
  [`pdf-lib`](https://pdf-lib.js.org), [`tesseract.js`](https://tesseract.projectnaptha.com)
- **Spreadsheets:** [`xlsx`](https://sheetjs.com), [`papaparse`](https://www.papaparse.com)
- **Markup & data:** [`marked`](https://marked.js.org),
  [`turndown`](https://github.com/mixmark-io/turndown),
  [`dompurify`](https://github.com/cure53/DOMPurify),
  [`fast-xml-parser`](https://github.com/NaturalIntelligence/fast-xml-parser),
  [`yaml`](https://eemeli.org/yaml/), [`smol-toml`](https://github.com/squirrelchat/smol-toml)
- **Images & SVG:** [`svgo`](https://svgo.dev),
  [`exifr`](https://github.com/MikeKovarik/exifr),
  [`qrcode`](https://github.com/soldair/node-qrcode)
- **Developer tools:** [`quicktype-core`](https://quicktype.io),
  [`sql-formatter`](https://github.com/sql-formatter-org/sql-formatter),
  [`html-minifier-terser`](https://github.com/terser/html-minifier-terser),
  [`terser`](https://terser.org), [`csso`](https://github.com/css/csso),
  [`diff`](https://github.com/kpdecker/jsdiff),
  [`cron-parser`](https://github.com/harrisiirak/cron-parser) +
  [`cronstrue`](https://github.com/bradymholt/cRonstrue),
  [`nanoid`](https://github.com/ai/nanoid)

## Architecture

```text
 Browser
    │
    ├── TanStack Start SSR shell  ──►  Cloudflare Workers (edge)
    │       (HTML + asset manifest only)
    │
    ├── TanStack Router (file-based)   src/routes/*.tsx
    │       ├── index.tsx              (home grid)
    │       └── <tool>.tsx             (one route per tool)
    │
    ├── React 19 UI                    src/components/*
    │       ├── AppShell / Sidebar
    │       ├── ConverterHeader
    │       └── TextConverterShell
    │
    └── Pure converters                src/lib/converters/*
            (no DOM, no network — runs in a Web Worker
             or on the main thread, never on the server)
```

The rule of thumb: the server only ships HTML + JS. Your files stay on your
device.

## Getting started

Requirements:

- [Bun](https://bun.sh) (latest)
- Node.js 20+ (for editor tooling)

```bash
git clone https://github.com/vextoapp/switchboard.git
cd switchboard
bun install
bun run dev
```

Then open the local URL Vite prints (defaults to <http://localhost:5173>).

Production build:

```bash
bun run build
bun run preview
```

## Project structure

```text
switchboard/
├── public/                 # Static assets, manifest, llms.txt, robots.txt
├── src/
│   ├── routes/             # File-based TanStack Router routes (one per tool)
│   ├── components/         # Shared UI (AppShell, Sidebar, shells, …)
│   ├── lib/
│   │   └── converters/     # Pure conversion logic — no DOM, no network
│   ├── hooks/              # Reusable React hooks
│   ├── styles.css          # Tailwind v4 + OKLCH design tokens
│   ├── router.tsx          # Router bootstrap
│   └── start.ts            # TanStack Start entry
├── CONTRIBUTING.md
├── CODE_OF_CONDUCT.md
├── LICENSE
└── README.md
```

## Contributing

Pull requests are very welcome. Whether you're filing your first issue or
adding a brand-new converter, start with
[**CONTRIBUTING.md**](./CONTRIBUTING.md) — it covers dev setup, the step-by-step
checklist for adding a new tool, coding standards, and the PR checklist.

Good first issues are labeled
[`good first issue`](https://github.com/vextoapp/switchboard/labels/good%20first%20issue)
on the issue tracker.

By participating you agree to our
[Code of Conduct](./CODE_OF_CONDUCT.md).

## Roadmap

Ideas we'd love help with — none are locked in, all are open for discussion:

- More format converters (EPUB, ICS, OPML, BibTeX, …)
- Share-via-URL state for converter inputs (encoded locally, never uploaded)
- Internationalization (i18n) for tool UI
- Per-tool keyboard shortcuts and macro recording
- Web Worker offloading for the heaviest converters

Open an issue if you want to take one on or pitch a new one.

## Privacy

SwitchBoard does not collect telemetry, does not run analytics, does not
upload files, and does not require an account. Conversions happen in your
browser. See the full statement at
<https://switchboard.vexto.app/privacy>.

## License

SwitchBoard is released under the [MIT License](./LICENSE).

© Vexto. Part of [Vexto Apps](https://vexto.app).

## Acknowledgements

SwitchBoard stands on the shoulders of an enormous amount of open-source work.
Thanks in particular to the teams behind TanStack, Vite, React, Tailwind CSS,
Radix UI, pdf.js, Tesseract.js, SheetJS, PapaParse, Marked, Turndown, DOMPurify,
SVGO, and every other library listed above.

And thanks to everyone who files issues, sends PRs, or just shares the app
with a friend — you make it better.