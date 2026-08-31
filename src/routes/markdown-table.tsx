import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { TextConverterShell } from "../components/TextConverterShell";
import { toMarkdownTable, type Align, type MdTableOpts } from "../lib/converters/markdown-table";

export const Route = createFileRoute("/markdown-table")({
  head: () => ({
    meta: [
      { title: "Markdown Table Generator — Paste CSV or TSV" },
      { name: "description", content: "Paste CSV, TSV, or any delimited data and get a clean GitHub-flavored Markdown table with alignment options." },
      { property: "og:title", content: "Markdown Table Generator — Switchboard" },
      { property: "og:description", content: "Turn CSV/TSV into a Markdown table, instantly." },
      { property: "og:url", content: "https://switchboard.vexto.app/markdown-table" },
    ],
    links: [{ rel: "canonical", href: "https://switchboard.vexto.app/markdown-table" }],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: 'Markdown Table Generator',
        applicationCategory: "UtilitiesApplication",
        operatingSystem: "Browser",
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      }),
    }],
  }),
  component: Page,
});

const SAMPLE = "Name,Role,Joined\nAda Lovelace,Engineer,1843\nGrace Hopper,Admiral,1944\nLinus Torvalds,Architect,1991";

function Page() {
  const [input, setInput] = useState(SAMPLE);
  const [opts, setOpts] = useState<MdTableOpts>({ delimiter: "auto", hasHeader: true, align: "left" });
  const output = useMemo(() => toMarkdownTable(input, opts), [input, opts]);
  const set = <K extends keyof MdTableOpts>(k: K, v: MdTableOpts[K]) => setOpts((p) => ({ ...p, [k]: v }));

  return (
    <TextConverterShell
      title="Markdown Table Generator"
      toolPath="/markdown-table"
      input={input}
      onInputChange={setInput}
      output={output}
      leftLabel="CSV / TSV"
      rightLabel="Markdown"
      downloadName="table.md"
      downloadMime="text/markdown"
      fileAccept=".csv,.tsv,.txt"
      placeholder="Name,Role,Joined&#10;Ada,Engineer,1843"
      sample={SAMPLE}
      options={
        <div className="flex flex-wrap items-center gap-4 text-xs">
          <label className="flex items-center gap-2">
            <span className="text-muted-foreground font-semibold uppercase tracking-wider text-[10px]">Delim</span>
            <select value={opts.delimiter} onChange={(e) => set("delimiter", e.target.value as MdTableOpts["delimiter"])} className="px-2 py-1 font-mono bg-transparent border border-border rounded-md outline-none focus:border-brand">
              <option value="auto">auto</option>
              <option value=",">,</option>
              <option value={"\t"}>tab</option>
              <option value=";">;</option>
              <option value="|">|</option>
            </select>
          </label>
          <label className="flex items-center gap-2">
            <span className="text-muted-foreground font-semibold uppercase tracking-wider text-[10px]">Align</span>
            <select value={opts.align} onChange={(e) => set("align", e.target.value as Align)} className="px-2 py-1 font-mono bg-transparent border border-border rounded-md outline-none focus:border-brand">
              <option value="left">left</option>
              <option value="center">center</option>
              <option value="right">right</option>
            </select>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" checked={opts.hasHeader} onChange={(e) => set("hasHeader", e.target.checked)} className="accent-brand" />
            <span>First row is header</span>
          </label>
        </div>
      }
    />
  );
}