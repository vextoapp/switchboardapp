import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { TextConverterShell } from "../components/TextConverterShell";
import { sortLines, type SortOpts } from "../lib/converters/sort-lines";

export const Route = createFileRoute("/sort")({
  head: () => ({
    meta: [
      { title: "Line Sorter: Sort, Dedupe, Shuffle Text Lines" },
      { name: "description", content: "Sort text lines alphabetically, numerically, by length, naturally, or shuffle. Remove duplicates and blank lines instantly." },
      { property: "og:title", content: "Line Sorter | Switchboard" },
      { property: "og:description", content: "Sort, dedupe, shuffle and reverse, all in your browser." },
      { property: "og:url", content: "https://switchboard.vexto.app/sort" },
    ],
    links: [{ rel: "canonical", href: "https://switchboard.vexto.app/sort" }],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: 'Line Sorter',
        applicationCategory: "UtilitiesApplication",
        operatingSystem: "Browser",
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      }),
    }],
  }),
  component: Page,
});

const SAMPLE = "banana\napple\ncherry\napple\ndate\n";

function Page() {
  const [input, setInput] = useState(SAMPLE);
  const [opts, setOpts] = useState<SortOpts>({
    mode: "alpha-ci",
    reverse: false,
    unique: false,
    trim: true,
    removeBlank: true,
  });
  const result = useMemo(() => sortLines(input, opts), [input, opts]);
  const set = <K extends keyof SortOpts>(k: K, v: SortOpts[K]) => setOpts((p) => ({ ...p, [k]: v }));

  return (
    <TextConverterShell
      title="Line Sorter"
      toolPath="/sort"
      input={input}
      onInputChange={setInput}
      output={result.output}
      leftLabel="Lines"
      rightLabel="Sorted"
      downloadName="sorted.txt"
      info={`${result.count} lines${result.removed > 0 ? ` · ${result.removed} removed` : ""}`}
      sample={SAMPLE}
      options={
        <div className="flex flex-wrap items-center gap-4 text-xs">
          <label className="flex items-center gap-2">
            <span className="text-muted-foreground font-semibold uppercase tracking-wider text-[10px]">Mode</span>
            <select aria-label="Sort mode" value={opts.mode} onChange={(e) => set("mode", e.target.value as SortOpts["mode"])} className="bg-transparent border border-border rounded-md px-2 py-1 outline-none focus:border-brand">
              <option value="alpha">Alphabetical (A→Z)</option>
              <option value="alpha-ci">Alphabetical (case-insensitive)</option>
              <option value="natural">Natural (file2 &lt; file10)</option>
              <option value="numeric">Numeric</option>
              <option value="length">By length</option>
              <option value="shuffle">Shuffle</option>
              <option value="reverse-only">Reverse only</option>
            </select>
          </label>
          {(["reverse", "unique", "trim", "removeBlank"] as const).map((k) => (
            <label key={k} className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" checked={opts[k]} onChange={(e) => set(k, e.target.checked)} className="accent-brand" />
              <span>{k === "removeBlank" ? "drop blank" : k}</span>
            </label>
          ))}
        </div>
      }
    />
  );
}