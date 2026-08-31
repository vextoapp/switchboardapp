import { Link } from "@tanstack/react-router";
import { Heart, Repeat } from "lucide-react";
import { APP_VERSION } from "../lib/releases";

type FooterLink = { to: string; label: string };

const toolLinks: { title: string; items: FooterLink[] }[] = [
  {
    title: "Documents",
    items: [
      { to: "/pdf-to-markdown", label: "PDF → Markdown" },
      { to: "/markdown-html", label: "Markdown ↔ HTML" },
      { to: "/html-to-markdown", label: "HTML → Markdown" },
    ],
  },
  {
    title: "Data",
    items: [
      { to: "/csv-json", label: "CSV ↔ JSON" },
      { to: "/json-yaml", label: "JSON ↔ YAML" },
      { to: "/xml-json", label: "XML ↔ JSON" },
    ],
  },
  {
    title: "Developer",
    items: [
      { to: "/json-format", label: "JSON Formatter" },
      { to: "/json-to-ts", label: "JSON → TypeScript" },
      { to: "/regex", label: "Regex Tester" },
    ],
  },
  {
    title: "Encode",
    items: [
      { to: "/base64", label: "Base64" },
      { to: "/jwt", label: "JWT Decoder" },
      { to: "/qr", label: "QR Code" },
    ],
  },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-16 border-t border-border bg-background">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand */}
          <div className="md:col-span-4">
            <Link to="/" className="inline-flex items-center gap-2.5 group">
              <div className="size-7 rounded-lg bg-brand grid place-items-center">
                <Repeat className="size-3.5 text-brand-foreground" />
              </div>
              <span className="font-semibold tracking-tight text-sm">Switchboard</span>
            </Link>
            <p className="mt-3 text-xs text-muted-foreground leading-relaxed max-w-xs">
              Local-first converter toolbox.
            </p>
          </div>

          {/* Tool columns */}
          <div className="md:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-6">
            {toolLinks.map((col) => (
              <div key={col.title}>
                <h4 className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground/60 mb-3">
                  {col.title}
                </h4>
                <ul className="space-y-2">
                  {col.items.map((it) => (
                    <li key={it.label}>
                      <Link
                        to={it.to}
                        className="text-xs text-muted-foreground hover:text-foreground transition-colors"
                      >
                        {it.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom row */}
        <div className="mt-10 pt-6 border-t border-border flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between text-xs text-muted-foreground">
          <span className="sm:flex-1">
            © {year} Switchboard ·{" "}
            <Link to="/releases" className="hover:text-foreground transition-colors">
              v{APP_VERSION}
            </Link>{" "}
            · Part of{" "}
            <a
              href="https://vexto.app"
              target="_blank"
              rel="noreferrer noopener"
              className="hover:text-foreground transition-colors"
            >
              Vexto Apps
            </a>
          </span>
          <div className="sm:flex-1 flex sm:justify-center">
            <a
              href="https://buymeacoffee.com/vextoapps"
              target="_blank"
              rel="noreferrer noopener"
              className="tap inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface-muted hover:bg-brand hover:text-brand-foreground hover:border-transparent px-3 py-1.5 text-xs font-medium text-foreground/80 transition-colors"
            >
              <Heart className="size-3.5" aria-hidden="true" />
              Support Switchboard
            </a>
          </div>
          <div className="sm:flex-1 flex flex-wrap items-center gap-x-5 gap-y-2 sm:justify-end">
            <Link to="/about" className="hover:text-foreground transition-colors">
              About
            </Link>
            <Link to="/contact" className="hover:text-foreground transition-colors">
              Contact
            </Link>
            <Link to="/terms" className="hover:text-foreground transition-colors">
              Terms
            </Link>
            <Link to="/privacy" className="hover:text-foreground transition-colors">
              Privacy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}