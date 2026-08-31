import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { TextConverterShell } from "../components/TextConverterShell";
import { htmlToMarkdownClean } from "../lib/converters/html-to-markdown";
import { useLocalStorageState } from "../hooks/useLocalStorageState";

export const Route = createFileRoute("/html-to-markdown")({
  head: () => ({
    meta: [
      { title: "HTML → Markdown — Switchboard" },
      { name: "description", content: "Convert messy HTML into clean Markdown in your browser." },
      { property: "og:title", content: "HTML → Markdown — Switchboard" },
      { property: "og:description", content: "Local HTML to Markdown converter." },
      { property: "og:url", content: "https://switchboard.vexto.app/html-to-markdown" },
    ],
    links: [{ rel: "canonical", href: "https://switchboard.vexto.app/html-to-markdown" }],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: 'HTML → Markdown',
        applicationCategory: "UtilitiesApplication",
        operatingSystem: "Browser",
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      }),
    }],
  }),
  component: Page,
});

const DEFAULT_HTML = `<h1>Hello</h1>\n<p>Paste any <strong>HTML</strong> here. Get clean <em>Markdown</em> on the right.</p>\n<ul>\n  <li>Sanitized</li>\n  <li>Offline</li>\n  <li>One-way</li>\n</ul>\n`;

function Page() {
  const [input, setInput] = useState(DEFAULT_HTML);
  const [gfm, setGfm] = useLocalStorageState("sb.h2m.gfm", true);

  const { output, error } = useMemo(() => {
    try {
      return { output: htmlToMarkdownClean(input, { gfm }), error: null as string | null };
    } catch (e) {
      return { output: "", error: e instanceof Error ? e.message : "Convert error" };
    }
  }, [input, gfm]);

  return (
    <TextConverterShell
      title="HTML → Markdown"
      toolPath="/html-to-markdown"
      input={input}
      onInputChange={setInput}
      output={output}
      error={error}
      leftLabel="HTML"
      rightLabel="Markdown"
      downloadName="document.md"
      downloadMime="text/markdown"
      fileAccept=".html,.htm,text/html"
      sample={DEFAULT_HTML}
      options={
        <label className="flex items-center gap-2">
          <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
            GFM
          </span>
          <input
            type="checkbox"
            checked={gfm}
            onChange={(e) => setGfm(e.target.checked)}
            className="accent-[var(--brand)]"
          />
        </label>
      }
    />
  );
}