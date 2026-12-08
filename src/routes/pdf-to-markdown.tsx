import { createFileRoute } from "@tanstack/react-router";
import { useRef, useState } from "react";
import { toast } from "sonner";
import { ConverterHeader } from "../components/ConverterHeader";
import { DropZone } from "../components/DropZone";
import { FileCard } from "../components/FileCard";
import { OutputPane } from "../components/OutputPane";
import { EmptyState } from "../components/EmptyState";
import { pdfToMarkdown, type PdfMode } from "../lib/converters/pdf-to-markdown";
import { useLocalStorageState } from "../hooks/useLocalStorageState";
import { formatBytes, stripExt } from "../lib/format";
import { addRecent } from "../lib/recents";
import { FileText, XCircle } from "lucide-react";

export const Route = createFileRoute("/pdf-to-markdown")({
  head: () => ({
    meta: [
      { title: "PDF to Markdown | Switchboard" },
      { name: "description", content: "Convert PDF documents to Markdown in your browser. OCR fallback for scanned PDFs. Nothing uploads." },
      { property: "og:title", content: "PDF to Markdown | Switchboard" },
      { property: "og:description", content: "Local PDF → Markdown conversion with OCR." },
      { property: "og:url", content: "https://switchboard.vexto.app/pdf-to-markdown" },
    ],
    links: [{ rel: "canonical", href: "https://switchboard.vexto.app/pdf-to-markdown" }],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: 'PDF to Markdown',
        applicationCategory: "UtilitiesApplication",
        operatingSystem: "Browser",
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      }),
    }],
  }),
  component: PdfToMarkdownPage,
});

function PdfToMarkdownPage() {
  const [file, setFile] = useState<File | null>(null);
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState("");
  const [markdown, setMarkdown] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [mode, setMode] = useLocalStorageState<PdfMode>("sb.pdf.mode", "auto");
  const [pageRange, setPageRange] = useState("");
  const abortRef = useRef<AbortController | null>(null);
  const busy = file !== null && progress < 100 && markdown === null;

  const handleFiles = async (files: File[]) => {
    const f = files[0];
    if (!f) return;
    setFile(f);
    addRecent({ name: f.name, size: f.size, tool: "/pdf-to-markdown" });
    setMarkdown(null);
    setError(null);
    setProgress(0);
    setStatus("Loading");
    const controller = new AbortController();
    abortRef.current = controller;
    try {
      const md = await pdfToMarkdown(
        f,
        (pct, s) => {
          setProgress(pct);
          setStatus(s);
        },
        { mode, pageRange, signal: controller.signal },
      );
      setMarkdown(md);
      setProgress(100);
      setStatus("Done");
      toast.success("PDF converted");
    } catch (e) {
      if ((e as Error)?.name === "AbortError") {
        toast.message("Conversion cancelled");
      } else {
        setError(e instanceof Error ? e.message : "Conversion failed");
      }
      setFile(null);
    } finally {
      abortRef.current = null;
    }
  };

  const reset = () => {
    abortRef.current?.abort();
    setFile(null);
    setMarkdown(null);
    setProgress(0);
    setError(null);
  };

  const cancel = () => {
    abortRef.current?.abort();
  };

  return (
    <>
      <ConverterHeader
        toolPath="/pdf-to-markdown" title="PDF to Markdown" badge="OCR Enabled" />
      <div className="flex-1 overflow-y-auto p-8">
        <div className="max-w-4xl mx-auto space-y-6">
          <h2 className="sr-only">Conversion options</h2>
          <div className="flex flex-wrap items-center gap-6 px-4 py-3 bg-card/60 backdrop-blur border border-border rounded-xl text-xs">
            <label htmlFor="pdf-mode" className="flex items-center gap-2">
              <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                Mode
              </span>
              <select
                id="pdf-mode"
                value={mode}
                onChange={(e) => setMode(e.target.value as PdfMode)}
                disabled={busy}
                className="bg-surface-muted px-2 py-1 rounded text-foreground"
              >
                <option value="auto">Auto (text + OCR fallback)</option>
                <option value="text-only">Text only (no OCR)</option>
                <option value="force-ocr">Force OCR</option>
              </select>
            </label>
            <label htmlFor="pdf-pages" className="flex items-center gap-2 flex-1 min-w-[200px]">
              <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground whitespace-nowrap">
                Pages
              </span>
              <input
                id="pdf-pages"
                type="text"
                value={pageRange}
                onChange={(e) => setPageRange(e.target.value)}
                disabled={busy}
                placeholder="all (e.g. 1-5, 8)"
                className="bg-surface-muted px-2 py-1 rounded text-foreground font-mono flex-1 outline-none"
              />
            </label>
          </div>

          {!file && (
            <DropZone
              accept="application/pdf,.pdf"
              hint="PDF up to ~25 MB • Processed locally"
              onFiles={handleFiles}
            />
          )}

          {file && (
            <>
              <FileCard
                name={file.name}
                meta={formatBytes(file.size)}
                badge="PDF"
                progress={busy ? progress : undefined}
                status={status}
                onRemove={!busy ? reset : undefined}
              />
              {busy && (
                <button
                  onClick={cancel}
                  className="flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-md bg-destructive/10 text-destructive hover:bg-destructive/20 transition-colors"
                >
                  <XCircle className="size-3.5" />
                  Cancel conversion
                </button>
              )}
            </>
          )}

          {error && (
            <div className="p-4 rounded-xl bg-destructive/10 text-destructive text-sm">
              {error}
            </div>
          )}

          {markdown !== null && file && (
            <OutputPane
              label="Markdown Output"
              text={markdown}
              downloadName={`${stripExt(file.name)}.md`}
              downloadMime="text/markdown"
            >
              <pre className="p-6 font-mono text-[13px] leading-relaxed text-foreground whitespace-pre-wrap break-words">
                {markdown || "(empty)"}
              </pre>
            </OutputPane>
          )}

          {!file && (
            <EmptyState
              icon={<FileText className="size-5" />}
              title="Drop a PDF to start"
              description="Text-based PDFs convert instantly. Scanned PDFs run through OCR automatically."
            />
          )}
        </div>
      </div>
    </>
  );
}