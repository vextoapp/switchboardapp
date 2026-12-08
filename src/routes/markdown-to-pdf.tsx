import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState, useEffect } from "react";
import { toast } from "sonner";
import { Download, Upload, Sparkles, Clipboard, X } from "lucide-react";
import { ConverterHeader } from "../components/ConverterHeader";
import { useLocalStorageState } from "../hooks/useLocalStorageState";
import { addRecent } from "../lib/recents";
import {
  markdownToHtmlForPdf,
  markdownToPdf,
  type PdfPageSize,
  type PdfOrientation,
} from "../lib/converters/md-to-pdf";
import { converted } from "@/lib/lighthouse";

export const Route = createFileRoute("/markdown-to-pdf")({
  head: () => ({
    meta: [
      { title: "Markdown to PDF Converter: Free, Offline .md to PDF" },
      {
        name: "description",
        content:
          "Convert Markdown to PDF in your browser. Paste .md or upload a file, pick page size, and download a print-ready PDF. Fully offline and private.",
      },
      { property: "og:title", content: "Markdown to PDF | Switchboard" },
      {
        property: "og:description",
        content: "Turn Markdown or .md files into clean, paginated PDFs, locally in your browser.",
      },
      { property: "og:url", content: "https://switchboard.vexto.app/markdown-to-pdf" },
    ],
    links: [{ rel: "canonical", href: "https://switchboard.vexto.app/markdown-to-pdf" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          name: "Markdown to PDF Converter",
          applicationCategory: "UtilitiesApplication",
          operatingSystem: "Browser",
          offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        }),
      },
    ],
  }),
  component: Page,
});

const SAMPLE = `# Markdown to PDF

Paste **Markdown** on the left, get a paginated **PDF** on the right.

## Features

- Runs entirely in your browser
- Supports GFM tables, code blocks, and lists
- A4 or Letter · portrait or landscape

> Everything stays local. Nothing is uploaded.

\`\`\`ts
function greet(name: string) {
  return \`Hello, \${name}!\`;
}
\`\`\`

| Format | Size |
| ------ | ---- |
| A4     | 210 × 297 mm |
| Letter | 8.5 × 11 in  |
`;

function Page() {
  const [input, setInput] = useLocalStorageState("sb.input./markdown-to-pdf", SAMPLE);
  const [pageSize, setPageSize] = useLocalStorageState<PdfPageSize>("sb.md2pdf.size", "a4");
  const [orientation, setOrientation] = useLocalStorageState<PdfOrientation>(
    "sb.md2pdf.orient",
    "portrait",
  );
  const [margin, setMargin] = useLocalStorageState<number>("sb.md2pdf.margin", 18);
  const [busy, setBusy] = useState(false);

  // DOMPurify needs a browser DOM, so the preview renders after mount (it broke server rendering).
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const previewHtml = useMemo(
    () => (mounted ? markdownToHtmlForPdf(input, true) : ""),
    [mounted, input],
  );

  const generate = async () => {
    if (!input.trim()) {
      toast.error("Nothing to convert");
      return;
    }
    setBusy(true);
    try {
      const blob = await markdownToPdf(input, {
        pageSize,
        orientation,
        marginMm: margin,
        gfm: true,
        title: "Document",
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "document.pdf";
      a.click(); converted();
      URL.revokeObjectURL(url);
      addRecent({ name: "Markdown → PDF", size: input.length, tool: "/markdown-to-pdf" });
      toast.success("PDF generated");
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "PDF generation failed");
    } finally {
      setBusy(false);
    }
  };

  const loadFile = async (file: File | undefined | null) => {
    if (!file) return;
    const text = await file.text();
    setInput(text);
    toast.success(`Loaded ${file.name}`);
  };

  const paste = async () => {
    try {
      const t = await navigator.clipboard.readText();
      if (t) setInput(t);
    } catch {
      toast.error("Clipboard access denied");
    }
  };

  return (
    <>
      <ConverterHeader
        title="Markdown → PDF"
        toolPath="/markdown-to-pdf"
        actions={
          <div className="flex items-center gap-2">
            <button
              onClick={() => setInput(SAMPLE)}
              className="tap flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold rounded-md hover:bg-surface-muted text-muted-foreground hover:text-foreground"
            >
              <Sparkles className="size-3.5" /> Sample
            </button>
            <button
              onClick={paste}
              className="tap flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold rounded-md hover:bg-surface-muted text-muted-foreground hover:text-foreground"
            >
              <Clipboard className="size-3.5" /> Paste
            </button>
            <label className="tap flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold rounded-md hover:bg-surface-muted cursor-pointer">
              <Upload className="size-3.5" /> Load .md
              <input
                type="file"
                aria-label="Upload a Markdown file"
                accept=".md,.markdown,text/markdown,text/plain"
                className="hidden"
                onChange={(e) => loadFile(e.target.files?.[0])}
              />
            </label>
            <button
              onClick={generate}
              disabled={busy || !input.trim()}
              className="tap flex items-center gap-2 px-3 py-1.5 text-xs font-semibold rounded-md bg-brand text-brand-foreground hover:opacity-90 disabled:opacity-40"
            >
              <Download className="size-3.5" />
              {busy ? "Generating…" : "Download PDF"}
            </button>
          </div>
        }
      />
      <div className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 scrollbar-thin">
        <div className="max-w-6xl mx-auto space-y-4">
          <div className="flex flex-wrap items-center gap-4 px-4 py-3 bg-card/60 backdrop-blur border border-border rounded-xl text-xs">
            <label htmlFor="md2pdf-size" className="flex items-center gap-2">
              <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                Page
              </span>
              <select
                id="md2pdf-size"
                value={pageSize}
                onChange={(e) => setPageSize(e.target.value as PdfPageSize)}
                className="px-2 py-1 bg-transparent border border-border rounded-md outline-none focus:border-brand"
              >
                <option value="a4">A4</option>
                <option value="letter">Letter</option>
              </select>
            </label>
            <label htmlFor="md2pdf-orientation" className="flex items-center gap-2">
              <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                Orientation
              </span>
              <select
                id="md2pdf-orientation"
                value={orientation}
                onChange={(e) => setOrientation(e.target.value as PdfOrientation)}
                className="px-2 py-1 bg-transparent border border-border rounded-md outline-none focus:border-brand"
              >
                <option value="portrait">Portrait</option>
                <option value="landscape">Landscape</option>
              </select>
            </label>
            <label htmlFor="md2pdf-margin" className="flex items-center gap-2">
              <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                Margin (mm)
              </span>
              <input
                id="md2pdf-margin"
                type="number"
                min={0}
                max={50}
                value={margin}
                onChange={(e) => setMargin(Number(e.target.value) || 0)}
                className="w-16 px-2 py-1 font-mono bg-transparent border border-border rounded-md outline-none focus:border-brand"
              />
            </label>
            <span className="ml-auto text-[11px] font-mono text-muted-foreground">
              {input.length.toLocaleString()} chars
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 min-h-[55vh] lg:h-[65vh]">
            <div className="flex flex-col bg-card/60 backdrop-blur border border-border rounded-2xl overflow-hidden">
              <div className="px-4 py-2.5 border-b border-border bg-surface-muted/50 flex items-center justify-between">
                <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">
                  Markdown Input
                </span>
                {input.length > 0 && (
                  <button
                    onClick={() => setInput("")}
                    className="tap flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground hover:text-destructive transition-colors"
                  >
                    <X className="size-3" />
                    Clear
                  </button>
                )}
              </div>
              <textarea
                aria-label="Markdown input"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                spellCheck={false}
                placeholder="Paste Markdown here…"
                className="flex-1 p-4 font-mono text-[13px] resize-none bg-transparent outline-none leading-relaxed scrollbar-thin"
              />
            </div>
            <div className="flex flex-col bg-card/60 backdrop-blur border border-border rounded-2xl overflow-hidden">
              <div className="px-4 py-2.5 border-b border-border bg-surface-muted/50">
                <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">
                  PDF Preview
                </span>
              </div>
              <div className="flex-1 overflow-auto scrollbar-thin bg-white text-black">
                <div
                  className="p-6 md-pdf-preview"
                  dangerouslySetInnerHTML={{ __html: previewHtml }}
                />
              </div>
            </div>
          </div>

          <section className="prose prose-sm max-w-none text-muted-foreground text-sm space-y-3">
            <h2 className="text-foreground text-base font-bold">About this Markdown to PDF converter</h2>
            <p>
              This free Markdown to PDF converter turns any <code>.md</code> file or pasted
              Markdown into a clean, paginated PDF, entirely in your browser. Your content
              never leaves your device, so it's safe for private notes, README files, meeting
              minutes, and technical documentation.
            </p>
            <p>
              Supports GitHub Flavored Markdown: headings, lists, tables, blockquotes, fenced
              code blocks, and links. Choose A4 or US Letter, portrait or landscape, and set
              your page margin before downloading.
            </p>
          </section>
        </div>
      </div>
    </>
  );
}