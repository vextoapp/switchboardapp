import { createFileRoute } from "@tanstack/react-router";
import { useRef, useState } from "react";
import { toast } from "sonner";
import { Upload, Download } from "lucide-react";
import { ConverterHeader } from "../components/ConverterHeader";
import { csvToXlsx, xlsxToSheets } from "../lib/converters/csv-xlsx";
import { addRecent } from "../lib/recents";
import { converted } from "@/lib/lighthouse";

export const Route = createFileRoute("/csv-xlsx")({
  head: () => ({
    meta: [
      { title: "CSV ↔ Excel (.xlsx) Converter: Offline" },
      { name: "description", content: "Convert CSV to Excel .xlsx and back in your browser. No upload, multi-sheet support." },
      { property: "og:title", content: "CSV ↔ Excel Converter | Switchboard" },
      { property: "og:description", content: "Local CSV ↔ XLSX converter." },
      { property: "og:url", content: "https://switchboard.vexto.app/csv-xlsx" },
    ],
    links: [{ rel: "canonical", href: "https://switchboard.vexto.app/csv-xlsx" }],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: 'CSV ↔ Excel (.xlsx) Converter',
        applicationCategory: "UtilitiesApplication",
        operatingSystem: "Browser",
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      }),
    }],
  }),
  component: Page,
});

function Page() {
  const ref = useRef<HTMLInputElement>(null);
  const [sheets, setSheets] = useState<{ names: string[]; current: string; csv: string } | null>(null);
  const [busy, setBusy] = useState(false);

  const handle = async (f: File) => {
    setBusy(true);
    try {
      const lower = f.name.toLowerCase();
      addRecent({ name: f.name, size: f.size, tool: "/csv-xlsx" });
      if (lower.endsWith(".csv")) {
        const text = await f.text();
        const data = await csvToXlsx(text);
        downloadBlob(new Blob([new Uint8Array(data)], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" }), f.name.replace(/\.csv$/i, ".xlsx"));
        toast.success("Converted to .xlsx");
      } else {
        const buf = await f.arrayBuffer();
        const parsed = await xlsxToSheets(buf);
        const first = parsed.names[0];
        setSheets({ names: parsed.names, current: first, csv: parsed.csv(first) });
        // store factory for sheet switching
        (window as unknown as { __xlsxCsv?: (n: string) => string }).__xlsxCsv = parsed.csv;
      }
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Conversion failed");
    } finally { setBusy(false); }
  };

  const switchSheet = (n: string) => {
    const fn = (window as unknown as { __xlsxCsv?: (n: string) => string }).__xlsxCsv;
    if (!fn || !sheets) return;
    setSheets({ ...sheets, current: n, csv: fn(n) });
  };

  const downloadCsv = () => {
    if (!sheets) return;
    downloadBlob(new Blob([sheets.csv], { type: "text/csv" }), `${sheets.current}.csv`);
  };

  return (
    <>
      <ConverterHeader
        toolPath="/csv-xlsx"
        title="CSV ↔ Excel (.xlsx)"
        actions={
          <>
            <button onClick={() => ref.current?.click()} className="flex items-center gap-2 px-3 py-1.5 text-xs font-semibold rounded-md bg-brand text-brand-foreground hover:opacity-90">
              <Upload className="size-3.5" /> Load file
            </button>
            <input ref={ref} type="file" aria-label="Choose a CSV or Excel file" accept=".csv,.xlsx,.xls" className="hidden" onChange={(e) => e.target.files?.[0] && handle(e.target.files[0])} />
          </>
        }
      />
      <div className="flex-1 overflow-y-auto p-8">
        <div className="max-w-5xl mx-auto space-y-4">
          {!sheets && (
            <div className="bg-card/60 backdrop-blur border border-border rounded-2xl p-12 text-center">
              <p className="text-muted-foreground mb-2">Drop a .csv to convert to .xlsx, or a .xlsx to extract sheets as CSV.</p>
              <p className="text-xs text-muted-foreground">{busy ? "Working…" : "Use Load file above."}</p>
            </div>
          )}
          {sheets && (
            <>
              <div className="flex items-center gap-2 flex-wrap p-2 bg-card/60 border border-border rounded-xl">
                {sheets.names.map((n) => (
                  <button key={n} onClick={() => switchSheet(n)} className={`px-3 py-1.5 text-xs font-semibold rounded-md ${n === sheets.current ? "bg-brand text-brand-foreground" : "text-muted-foreground hover:bg-surface-muted"}`}>{n}</button>
                ))}
                <button onClick={downloadCsv} className="ml-auto flex items-center gap-2 px-3 py-1.5 text-xs font-semibold rounded-md bg-foreground text-background hover:opacity-90">
                  <Download className="size-3.5" /> Download CSV
                </button>
              </div>
              <pre className="bg-card/60 backdrop-blur border border-border rounded-2xl p-4 font-mono text-[12px] max-h-[60vh] overflow-auto whitespace-pre">{sheets.csv}</pre>
            </>
          )}
        </div>
      </div>
    </>
  );
}

function downloadBlob(blob: Blob, name: string) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob); a.download = name; a.click(); converted();
  URL.revokeObjectURL(a.href);
}