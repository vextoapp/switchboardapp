import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { TextConverterShell } from "../components/TextConverterShell";
import { escapeText, unescapeText, type EscapeMode } from "../lib/converters/escape";

export const Route = createFileRoute("/escape")({
  head: () => ({
    meta: [
      { title: "String Escape — HTML, JS, CSS, Regex, SQL, URL" },
      { name: "description", content: "Escape and unescape strings for HTML entities, JavaScript literals, CSS identifiers, regex, SQL, and URL components." },
      { property: "og:title", content: "String Escape — Switchboard" },
      { property: "og:description", content: "Two-way escapers for HTML, JS, CSS, regex, SQL, URL." },
      { property: "og:url", content: "https://switchboard.vexto.app/escape" },
    ],
    links: [{ rel: "canonical", href: "https://switchboard.vexto.app/escape" }],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: 'String Escape',
        applicationCategory: "UtilitiesApplication",
        operatingSystem: "Browser",
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      }),
    }],
  }),
  component: Page,
});

const MODES: { value: EscapeMode; label: string }[] = [
  { value: "html", label: "HTML entities" },
  { value: "js", label: "JS string" },
  { value: "css", label: "CSS identifier" },
  { value: "regex", label: "Regex" },
  { value: "sql", label: "SQL (single quote)" },
  { value: "url", label: "URL component" },
];

const SAMPLE = `Hello "world" & <friends>`;

function Page() {
  const [input, setInput] = useState(SAMPLE);
  const [mode, setMode] = useState<EscapeMode>("html");
  const [direction, setDirection] = useState<"escape" | "unescape">("escape");
  const output = useMemo(() => {
    try { return direction === "escape" ? escapeText(input, mode) : unescapeText(input, mode); }
    catch { return ""; }
  }, [input, mode, direction]);

  return (
    <TextConverterShell
      title="String Escape"
      toolPath="/escape"
      input={input}
      onInputChange={setInput}
      output={output}
      leftLabel={direction === "escape" ? "Raw" : "Escaped"}
      rightLabel={direction === "escape" ? "Escaped" : "Raw"}
      downloadName="escape.txt"
      onSwap={() => { setInput(output); setDirection((d) => d === "escape" ? "unescape" : "escape"); }}
      sample={SAMPLE}
      options={
        <div className="flex flex-wrap items-center gap-4 text-xs">
          <label className="flex items-center gap-2">
            <span className="text-muted-foreground font-semibold uppercase tracking-wider text-[10px]">Mode</span>
            <select value={mode} onChange={(e) => setMode(e.target.value as EscapeMode)} className="bg-transparent border border-border rounded-md px-2 py-1 outline-none focus:border-brand">
              {MODES.map((m) => <option key={m.value} value={m.value}>{m.label}</option>)}
            </select>
          </label>
          <div className="flex items-center gap-1 p-0.5 bg-surface-muted/40 border border-border rounded-md">
            {(["escape", "unescape"] as const).map((d) => (
              <button key={d} onClick={() => setDirection(d)} className={`px-2 py-0.5 rounded text-[11px] font-semibold transition-colors ${direction === d ? "bg-brand text-brand-foreground" : "text-muted-foreground hover:text-foreground"}`}>{d}</button>
            ))}
          </div>
        </div>
      }
    />
  );
}