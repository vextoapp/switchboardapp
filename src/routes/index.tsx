import { createFileRoute, Link } from "@tanstack/react-router";
import { Footer } from "../components/Footer";
import { usePinned } from "../hooks/usePinned";
import { Pin } from "lucide-react";
import {
  FileText,
  Image as ImageIcon,
  Code2,
  Database,
  ArrowRight,
  ShieldCheck,
  Zap,
  WifiOff,
  FileJson,
  Settings2,
  FileCode,
  Braces,
  Terminal,
  Binary,
  KeyRound,
  Link2,
  Hash,
  Fingerprint,
  Clock,
  Palette,
  QrCode,
  GitCompare,
  Regex,
  Pilcrow,
  Braces as BracesIcon,
  FileSpreadsheet,
  FilePlus,
  ImageDown,
  MapPin,
  KeyRound as KeyRound2,
  Link as LinkIcon,
  Type,
  CalendarClock,
  Tally5,
  Table,
  Binary as BinaryIcon,
  ArrowDownUp,
  Quote,
  Database as DatabaseIcon,
  Minimize2,
  Link as LinkIcon2,
} from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Switchboard — Offline Converter Toolbox" },
      { name: "description", content: "Convert PDF, images, Markdown, HTML, CSV and JSON in your browser. Local, offline, installable PWA." },
      { property: "og:title", content: "Switchboard — Offline Converter Toolbox" },
      { property: "og:description", content: "Local-first file converters. PDF, images, Markdown, CSV. Nothing leaves your device." },
      { property: "og:image", content: "https://switchboard.vexto.app/og-image.png" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "Switchboard — Offline Converter Toolbox" },
      { name: "twitter:image", content: "https://switchboard.vexto.app/og-image.png" },
      { name: "twitter:title", content: "Switchboard — Offline Converter Toolbox" },
      { name: "twitter:description", content: "Local-first file converters. PDF, images, Markdown, CSV. Nothing leaves your device." },
      { property: "og:url", content: "https://switchboard.vexto.app/" },
    ],
    links: [{ rel: "canonical", href: "https://switchboard.vexto.app/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: "Switchboard",
          url: "https://switchboard.vexto.app/",
          description:
            "Switchboard is a free, offline-first toolbox of 40+ browser-based converters for PDF, images, Markdown, HTML, CSV, JSON, YAML and developer utilities. Nothing is uploaded — every conversion runs locally on your device.",
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "Switchboard",
          url: "https://switchboard.vexto.app/",
          logo: "https://switchboard.vexto.app/icon-512.png",
        }),
      },
    ],
  }),
  component: Index,
});

type Tool = {
  to:
    | "/pdf-to-markdown"
    | "/image-converter"
    | "/markdown-html"
    | "/csv-json"
    | "/json-yaml"
    | "/json-toml"
    | "/xml-json"
    | "/html-to-markdown"
    | "/json-to-ts"
    | "/curl-to-fetch"
    | "/base64"
    | "/jwt"
    | "/url-encode"
    | "/hash"
    | "/uuid"
    | "/timestamp"
    | "/color"
    | "/qr"
    | "/diff"
    | "/regex"
    | "/lorem"
    | "/json-format"
    | "/csv-xlsx"
    | "/image-to-pdf"
    | "/svg-png"
    | "/exif"
    | "/password"
    | "/slugify"
    | "/case"
    | "/cron"
    | "/count"
    | "/markdown-table"
    | "/number"
    | "/sort"
    | "/escape"
    | "/sql-format"
    | "/minify"
    | "/url-parse"
    | "/markdown-to-pdf";
  title: string;
  desc: string;
  icon: typeof FileText;
  badge?: string;
};

const tools: Tool[] = [
  {
    to: "/pdf-to-markdown",
    title: "PDF to Markdown",
    desc: "Extract text and structure from PDFs. Falls back to OCR for scans.",
    icon: FileText,
    badge: "OCR Enabled",
  },
  {
    to: "/image-converter",
    title: "Image Converter",
    desc: "Convert between WebP, PNG, and JPG with quality control.",
    icon: ImageIcon,
  },
  {
    to: "/markdown-html",
    title: "Markdown ↔ HTML",
    desc: "Two-way conversion with live preview.",
    icon: Code2,
  },
  {
    to: "/markdown-to-pdf",
    title: "Markdown → PDF",
    desc: "Turn Markdown or .md files into a paginated PDF, locally.",
    icon: FileText,
  },
  {
    to: "/csv-json",
    title: "CSV ↔ JSON",
    desc: "Parse, validate and convert tabular data.",
    icon: Database,
  },
  {
    to: "/json-yaml",
    title: "JSON ↔ YAML",
    desc: "Two-way conversion between JSON and YAML.",
    icon: FileJson,
  },
  {
    to: "/json-toml",
    title: "JSON ↔ TOML",
    desc: "Round-trip JSON and TOML config files.",
    icon: Settings2,
  },
  {
    to: "/xml-json",
    title: "XML ↔ JSON",
    desc: "Attribute-aware XML / JSON conversion.",
    icon: Braces,
  },
  {
    to: "/html-to-markdown",
    title: "HTML → Markdown",
    desc: "Paste messy HTML, get clean sanitized Markdown.",
    icon: FileCode,
  },
  {
    to: "/json-to-ts",
    title: "JSON → TypeScript",
    desc: "Infer TypeScript interfaces from a JSON sample.",
    icon: Braces,
  },
  {
    to: "/curl-to-fetch",
    title: "cURL → fetch",
    desc: "Convert a curl command to JavaScript fetch().",
    icon: Terminal,
  },
  {
    to: "/base64",
    title: "Base64 ↔ Text",
    desc: "Encode and decode Base64 text instantly.",
    icon: Binary,
  },
  {
    to: "/jwt",
    title: "JWT Decoder",
    desc: "Inspect JWT header & payload. HS256 verify.",
    icon: KeyRound,
  },
  {
    to: "/url-encode",
    title: "URL Encoder",
    desc: "Encode and decode URL components.",
    icon: Link2,
  },
  {
    to: "/hash",
    title: "Hash Generator",
    desc: "MD5, SHA-1, SHA-256, SHA-384, SHA-512 for text or files.",
    icon: Hash,
  },
  {
    to: "/uuid",
    title: "UUID / NanoID",
    desc: "Bulk generate UUID v4, v7, NanoID, short IDs.",
    icon: Fingerprint,
  },
  {
    to: "/timestamp",
    title: "Timestamp",
    desc: "Unix ↔ ISO 8601 ↔ human date with timezones.",
    icon: Clock,
  },
  {
    to: "/color",
    title: "Color Converter",
    desc: "HEX, RGB, HSL, OKLCH, OKLAB with live preview.",
    icon: Palette,
  },
  {
    to: "/qr",
    title: "QR Code Generator",
    desc: "Text, URL, WiFi, vCard → PNG or SVG.",
    icon: QrCode,
  },
  {
    to: "/diff",
    title: "Diff Viewer",
    desc: "Compare text or JSON side-by-side with highlights.",
    icon: GitCompare,
  },
  {
    to: "/regex",
    title: "Regex Tester",
    desc: "Live match highlighting & capture-group inspector.",
    icon: Regex,
  },
  {
    to: "/lorem",
    title: "Lorem Ipsum",
    desc: "Lorem, Hipster, Pirate, Tech-jargon placeholder text.",
    icon: Pilcrow,
  },
  {
    to: "/json-format",
    title: "JSON Formatter",
    desc: "Pretty-print, minify, validate. Tolerates JSONC.",
    icon: BracesIcon,
  },
  { to: "/csv-xlsx", title: "CSV ↔ XLSX", desc: "Round-trip between CSV and Excel spreadsheets.", icon: FileSpreadsheet },
  { to: "/image-to-pdf", title: "Image → PDF", desc: "Stitch JPG/PNG images into a multi-page PDF.", icon: FilePlus },
  { to: "/svg-png", title: "SVG ↔ PNG", desc: "Rasterize SVG at any size or optimize SVG markup.", icon: ImageDown },
  { to: "/exif", title: "EXIF Viewer", desc: "Inspect or strip photo metadata locally.", icon: MapPin },
  { to: "/password", title: "Password Generator", desc: "Strong random passwords with entropy meter.", icon: KeyRound2 },
  { to: "/slugify", title: "Slugify", desc: "Clean URL slugs with custom separator and length.", icon: LinkIcon },
  { to: "/case", title: "Case Converter", desc: "camelCase, snake_case, kebab-case and more.", icon: Type },
  { to: "/cron", title: "Cron Explainer", desc: "Decode cron expressions plus the next 5 runs.", icon: CalendarClock },
  { to: "/count", title: "Word Counter", desc: "Characters, words, lines, reading time.", icon: Tally5 },
  { to: "/markdown-table", title: "Markdown Table", desc: "Paste CSV/TSV, get a clean Markdown table.", icon: Table },
  { to: "/number", title: "Number Base", desc: "Bin · Oct · Dec · Hex with BigInt and bitwise ops.", icon: BinaryIcon },
  { to: "/sort", title: "Line Sorter", desc: "Sort, dedupe, shuffle text lines instantly.", icon: ArrowDownUp },
  { to: "/escape", title: "String Escape", desc: "Escape HTML, JS, CSS, regex, SQL, URL — both ways.", icon: Quote },
  { to: "/sql-format", title: "SQL Formatter", desc: "Pretty-print SQL for PostgreSQL, MySQL, BigQuery + more.", icon: DatabaseIcon },
  { to: "/minify", title: "Minifier", desc: "Minify JS, CSS, and HTML with size savings.", icon: Minimize2 },
  { to: "/url-parse", title: "URL Parser", desc: "Decompose, edit query params, and rebuild URLs.", icon: LinkIcon2 },
];

function Index() {
  const { pinned } = usePinned();
  const pinnedTools = pinned
    .map((p) => tools.find((t) => t.to === p))
    .filter((t): t is Tool => !!t);
  return (
    <div className="flex-1 overflow-y-auto scrollbar-thin">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 lg:py-16">
        <div className="mb-12 max-w-2xl">
          <div className="animate-rise inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-soft text-brand text-[11px] font-bold uppercase tracking-wider mb-6">
            <WifiOff className="size-3" />
            Local-first
          </div>
          <h1 className="animate-rise stagger-1 text-3xl sm:text-4xl font-bold tracking-tight mb-3">
            Convert anything. <span className="text-muted-foreground">Locally.</span>
          </h1>
          <p className="animate-rise stagger-2 text-muted-foreground text-base sm:text-lg leading-relaxed">
            A small toolbox of file converters that run entirely in your browser.
            Nothing uploads. Install it once and use it offline forever.
          </p>
        </div>

        {pinnedTools.length > 0 && (
          <section className="mb-10">
            <div className="flex items-center gap-2 mb-4">
              <Pin className="size-3.5 text-brand" />
              <h2 className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
                Pinned
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {pinnedTools.map((t) => {
                const Icon = t.icon;
                return (
                  <Link
                    key={t.to}
                    to={t.to}
                    className="group sheen lift tap relative p-5 sm:p-6 bg-card border border-brand/40 rounded-2xl hover:border-brand hover:shadow-xl hover:shadow-brand-glow"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="size-10 rounded-lg bg-brand-soft text-brand grid place-items-center transition-transform duration-300 ease-out group-hover:scale-110 group-hover:-rotate-6">
                        <Icon className="size-5" />
                      </div>
                      <Pin className="size-3.5 text-brand opacity-80" />
                    </div>
                    <h3 className="font-semibold mb-1">{t.title}</h3>
                    <p className="text-sm text-muted-foreground">{t.desc}</p>
                  </Link>
                );
              })}
            </div>
          </section>
        )}

        <h2 className="sr-only">Available tools</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-16">
          {tools.map((t, i) => {
            const Icon = t.icon;
            // Cap stagger so cards beyond the fold don't pile up delay.
            const staggerIdx = Math.min(i + 3, 8);
            return (
              <Link
                key={t.to}
                to={t.to}
                className={`group sheen lift tap animate-rise stagger-${staggerIdx} relative p-5 sm:p-6 bg-card border border-border rounded-2xl hover:border-brand hover:shadow-xl hover:shadow-brand-glow`}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="size-10 rounded-lg bg-brand-soft text-brand grid place-items-center transition-transform duration-300 ease-out group-hover:scale-110 group-hover:-rotate-6">
                    <Icon className="size-5" />
                  </div>
                  {t.badge && (
                    <span className="text-[10px] font-bold text-accent uppercase tracking-wider transition-opacity duration-300 group-hover:opacity-100 opacity-80">
                      {t.badge}
                    </span>
                  )}
                </div>
                <h3 className="font-semibold mb-1 flex items-center gap-2">
                  {t.title}
                  <ArrowRight className="size-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 ease-out text-brand" />
                </h3>
                <p className="text-sm text-muted-foreground">{t.desc}</p>
              </Link>
            );
          })}
        </div>

        <h2 className="sr-only">Why Switchboard</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-sm">
          <div className="animate-fade stagger-6 flex items-start gap-3">
            <ShieldCheck className="size-5 text-accent shrink-0 mt-0.5" />
            <div>
              <div className="font-semibold mb-1">Zero uploads</div>
              <p className="text-muted-foreground text-xs leading-relaxed">
                Files are processed in your browser. They never touch a server.
              </p>
            </div>
          </div>
          <div className="animate-fade stagger-7 flex items-start gap-3">
            <WifiOff className="size-5 text-accent shrink-0 mt-0.5" />
            <div>
              <div className="font-semibold mb-1">Works offline</div>
              <p className="text-muted-foreground text-xs leading-relaxed">
                Install to your home screen. Use it on a plane.
              </p>
            </div>
          </div>
          <div className="animate-fade stagger-8 flex items-start gap-3">
            <Zap className="size-5 text-accent shrink-0 mt-0.5" />
            <div>
              <div className="font-semibold mb-1">Instant</div>
              <p className="text-muted-foreground text-xs leading-relaxed">
                No round-trips. Conversion is as fast as your device.
              </p>
            </div>
          </div>
        </div>

        <section className="mt-12 max-w-3xl space-y-3 text-sm text-muted-foreground leading-relaxed">
          <h2 className="text-foreground text-base font-bold">
            A free, offline-first converter toolbox
          </h2>
          <p>
            Switchboard is a collection of 40+ file and text converters that run entirely
            inside your browser. Convert PDF to Markdown with OCR for scanned documents,
            turn Markdown into a paginated PDF, change images between WebP, PNG and JPG,
            move data between CSV, JSON, YAML, TOML, XML and Excel, and generate TypeScript
            interfaces from JSON samples.
          </p>
          <p>
            Developer utilities cover Base64 encoding, JWT decoding, hashing (MD5 through
            SHA-512), UUID and NanoID generation, timestamp conversion, regular-expression
            testing, cron expression explanations, SQL formatting, minification, URL parsing,
            diffing, QR codes, colour conversion, EXIF inspection and password generation.
          </p>
          <p>
            Because every conversion happens locally, nothing is uploaded, there are no
            accounts and no file-size quotas beyond your own device's memory. Switchboard
            installs as a progressive web app, so the whole toolbox keeps working when you
            are offline.
          </p>
        </section>
      </div>

      <Footer />
    </div>
  );
}
