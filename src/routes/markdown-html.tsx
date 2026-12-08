import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { TextConverterShell } from "../components/TextConverterShell";
import { markdownToHtml, htmlToMarkdown, sanitizeHtml } from "../lib/converters/md-html";
import { useLocalStorageState } from "../hooks/useLocalStorageState";
import { Eye, Code as CodeIcon } from "lucide-react";

export const Route = createFileRoute("/markdown-html")({
  head: () => ({
    meta: [
      { title: "Markdown ↔ HTML | Switchboard" },
      { name: "description", content: "Two-way Markdown and HTML conversion with live preview." },
      { property: "og:title", content: "Markdown ↔ HTML | Switchboard" },
      { property: "og:description", content: "Local Markdown / HTML converter." },
      { property: "og:url", content: "https://switchboard.vexto.app/markdown-html" },
    ],
    links: [{ rel: "canonical", href: "https://switchboard.vexto.app/markdown-html" }],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: 'Markdown ↔ HTML',
        applicationCategory: "UtilitiesApplication",
        operatingSystem: "Browser",
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      }),
    }],
  }),
  component: Page,
});

const DEFAULT_MD = `# Hello\n\nType **Markdown** on the left, get HTML on the right.\n\n- Live preview\n- Two-way conversion\n- Fully offline\n`;

function Page() {
  const [direction, setDirection] = useState<"md2html" | "html2md">("md2html");
  const [input, setInput] = useState(DEFAULT_MD);
  const [gfm, setGfm] = useLocalStorageState<boolean>("sb.md.gfm", true);
  const [view, setView] = useLocalStorageState<"code" | "preview">("sb.md.view", "code");

  const output = useMemo(() => {
    try {
      return direction === "md2html"
        ? markdownToHtml(input, { gfm })
        : htmlToMarkdown(input, { gfm, sanitize: true });
    } catch (e) {
      return e instanceof Error ? e.message : "Conversion error";
    }
  }, [input, direction, gfm]);

  const previewHtml = useMemo(() => {
    if (direction === "md2html") return sanitizeHtml(output);
    return sanitizeHtml(input);
  }, [direction, output, input]);

  const flip = () => {
    setDirection((d) => (d === "md2html" ? "html2md" : "md2html"));
    setInput(output);
  };

  const leftLabel = direction === "md2html" ? "Markdown" : "HTML";
  const rightLabel = direction === "md2html" ? "HTML" : "Markdown";
  const isHtmlOut = direction === "md2html";

  return (
    <TextConverterShell
      title="Markdown ↔ HTML"
      toolPath="/markdown-html"
      input={input}
      onInputChange={setInput}
      output={output}
      leftLabel={leftLabel}
      rightLabel={rightLabel}
      downloadName={isHtmlOut ? "document.html" : "document.md"}
      downloadMime={isHtmlOut ? "text/html" : "text/markdown"}
      fileAccept=".md,.markdown,.html,.htm,text/markdown,text/html"
      onSwap={flip}
      sample={DEFAULT_MD}
      onLoadFile={(f) => {
        setDirection(f.name.toLowerCase().endsWith(".html") ? "html2md" : "md2html");
      }}
      headerActions={
        <label className="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground">
          <input
            type="checkbox"
            checked={gfm}
            onChange={(e) => setGfm(e.target.checked)}
            className="accent-[var(--brand)]"
          />
          GFM
        </label>
      }
      rightHeaderExtras={
        <div className="flex rounded-md overflow-hidden border border-border mr-1">
          <button
            onClick={() => setView("code")}
            className={`flex items-center gap-1 px-2 py-1 text-[11px] font-semibold ${view === "code" ? "bg-brand text-brand-foreground" : "hover:bg-surface-muted"}`}
          >
            <CodeIcon className="size-3" /> Code
          </button>
          <button
            onClick={() => setView("preview")}
            className={`flex items-center gap-1 px-2 py-1 text-[11px] font-semibold ${view === "preview" ? "bg-brand text-brand-foreground" : "hover:bg-surface-muted"}`}
          >
            <Eye className="size-3" /> Preview
          </button>
        </div>
      }
      renderOutput={
        view === "preview"
          ? () => (
              <div
                className="p-6 prose prose-sm max-w-none"
                dangerouslySetInnerHTML={{ __html: previewHtml }}
              />
            )
          : undefined
      }
    />
  );
}