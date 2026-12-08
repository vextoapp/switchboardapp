import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { TextConverterShell } from "../components/TextConverterShell";
import {
  csvToJson,
  jsonToCsv,
  type CsvDelimiter,
  type JsonStyle,
} from "../lib/converters/csv-json";
import { useLocalStorageState } from "../hooks/useLocalStorageState";

export const Route = createFileRoute("/csv-json")({
  head: () => ({
    meta: [
      { title: "CSV ↔ JSON | Switchboard" },
      { name: "description", content: "Convert CSV and JSON locally in your browser. Paste or upload files to switch between tabular CSV and structured JSON formats." },
      { property: "og:title", content: "CSV ↔ JSON | Switchboard" },
      { property: "og:description", content: "Convert CSV and JSON locally in your browser. Paste or upload files to switch between tabular CSV and structured JSON formats." },
      { property: "og:url", content: "https://switchboard.vexto.app/csv-json" },
    ],
    links: [{ rel: "canonical", href: "https://switchboard.vexto.app/csv-json" }],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: 'CSV ↔ JSON',
        applicationCategory: "UtilitiesApplication",
        operatingSystem: "Browser",
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      }),
    }],
  }),
  component: Page,
});

const DEFAULT_CSV = `name,role,active\nAda,Engineer,true\nGrace,Designer,true\nLinus,PM,false\n`;

const DELIM_OPTIONS: { value: CsvDelimiter; label: string }[] = [
  { value: "auto", label: "Auto" },
  { value: ",", label: "," },
  { value: ";", label: ";" },
  { value: "\t", label: "\\t" },
  { value: "|", label: "|" },
];

const STYLE_OPTIONS: { value: JsonStyle; label: string }[] = [
  { value: "objects", label: "Array of objects" },
  { value: "arrays", label: "Array of arrays" },
  { value: "ndjson", label: "NDJSON" },
];

function Page() {
  const [direction, setDirection] = useState<"csv2json" | "json2csv">("csv2json");
  const [input, setInput] = useState(DEFAULT_CSV);
  const [delimiter, setDelimiter] = useLocalStorageState<CsvDelimiter>(
    "sb.csv.delim",
    "auto",
  );
  const [header, setHeader] = useLocalStorageState<boolean>("sb.csv.header", true);
  const [style, setStyle] = useLocalStorageState<JsonStyle>("sb.csv.style", "objects");

  const { output, error, info } = useMemo(() => {
    try {
      if (direction === "csv2json") {
        const r = csvToJson(input, { delimiter, header, style });
        return {
          output: r.json,
          error: null as string | null,
          info: `${r.rowCount} rows · ${r.columnCount} cols · delim "${r.detectedDelimiter === "\t" ? "\\t" : r.detectedDelimiter}"`,
        };
      }
      return { output: jsonToCsv(input, delimiter), error: null, info: null };
    } catch (e) {
      return {
        output: "",
        error: e instanceof Error ? e.message : "Parse error",
        info: null,
      };
    }
  }, [input, direction, delimiter, header, style]);

  const flip = () => {
    setDirection((d) => (d === "csv2json" ? "json2csv" : "csv2json"));
    if (output) setInput(output);
  };

  const leftLabel = direction === "csv2json" ? "CSV" : "JSON";
  const rightLabel = direction === "csv2json" ? "JSON" : "CSV";
  const isCsvOut = direction === "json2csv";
  const downloadName = isCsvOut ? "data.csv" : style === "ndjson" ? "data.ndjson" : "data.json";
  const downloadMime = isCsvOut
    ? "text/csv"
    : style === "ndjson"
      ? "application/x-ndjson"
      : "application/json";

  return (
    <TextConverterShell
      title="CSV ↔ JSON"
      toolPath="/csv-json"
      input={input}
      onInputChange={setInput}
      output={output}
      error={error}
      info={info}
      leftLabel={leftLabel}
      rightLabel={rightLabel}
      downloadName={downloadName}
      downloadMime={downloadMime}
      fileAccept=".csv,.json,.ndjson,text/csv,application/json"
      onSwap={flip}
      sample={DEFAULT_CSV}
      onLoadFile={(f) => {
        setDirection(f.name.toLowerCase().endsWith(".json") ? "json2csv" : "csv2json");
      }}
      options={
        <>
          <Field label="Delimiter">
            <select
              value={delimiter}
              onChange={(e) => setDelimiter(e.target.value as CsvDelimiter)}
              className="bg-surface-muted px-2 py-1 rounded text-foreground font-mono"
            >
              {DELIM_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
          </Field>
          {direction === "csv2json" && (
            <>
              <Field label="First row header">
                <input
                  type="checkbox"
                  checked={header}
                  onChange={(e) => setHeader(e.target.checked)}
                  className="accent-[var(--brand)]"
                />
              </Field>
              <Field label="JSON style">
                <select
                  value={style}
                  onChange={(e) => setStyle(e.target.value as JsonStyle)}
                  className="bg-surface-muted px-2 py-1 rounded text-foreground"
                >
                  {STYLE_OPTIONS.map((o) => (
                    <option key={o.value} value={o.value}>
                      {o.label}
                    </option>
                  ))}
                </select>
              </Field>
            </>
          )}
        </>
      }
    />
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="flex items-center gap-2">
      <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
        {label}
      </span>
      {children}
    </label>
  );
}