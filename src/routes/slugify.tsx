import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { TextConverterShell } from "../components/TextConverterShell";
import { slugify, type SlugOpts } from "../lib/converters/slugify";

export const Route = createFileRoute("/slugify")({
  head: () => ({
    meta: [
      { title: "Slugify — URL Slug Generator" },
      { name: "description", content: "Convert any text to a clean URL-safe slug. Unicode-aware, customizable separator and max length." },
      { property: "og:title", content: "Slugify — Switchboard" },
      { property: "og:description", content: "URL slug generator. Unicode, custom separator, length cap." },
      { property: "og:url", content: "https://switchboard.vexto.app/slugify" },
    ],
    links: [{ rel: "canonical", href: "https://switchboard.vexto.app/slugify" }],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: 'Slugify',
        applicationCategory: "UtilitiesApplication",
        operatingSystem: "Browser",
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      }),
    }],
  }),
  component: Page,
});

const SAMPLE = "Héllo, World! — My First Post (2026)";

function Page() {
  const [input, setInput] = useState(SAMPLE);
  const [opts, setOpts] = useState<SlugOpts>({ separator: "-", lower: true, maxLength: 0, strict: true });
  const output = useMemo(() => slugify(input, opts), [input, opts]);
  const set = <K extends keyof SlugOpts>(k: K, v: SlugOpts[K]) => setOpts((p) => ({ ...p, [k]: v }));

  return (
    <TextConverterShell
      title="Slugify"
      toolPath="/slugify"
      input={input}
      onInputChange={setInput}
      output={output}
      leftLabel="Text"
      rightLabel="Slug"
      downloadName="slug.txt"
      info={`${output.length} chars`}
      sample={SAMPLE}
      options={
        <div className="flex flex-wrap items-center gap-4 text-xs">
          <label className="flex items-center gap-2">
            <span className="text-muted-foreground font-semibold uppercase tracking-wider text-[10px]">Sep</span>
            <input aria-label="Separator character" value={opts.separator} maxLength={3} onChange={(e) => set("separator", e.target.value || "-")} className="w-12 px-2 py-1 font-mono bg-transparent border border-border rounded-md outline-none focus:border-brand" />
          </label>
          <label className="flex items-center gap-2">
            <span className="text-muted-foreground font-semibold uppercase tracking-wider text-[10px]">Max</span>
            <input aria-label="Maximum slug length" type="number" min={0} value={opts.maxLength} onChange={(e) => set("maxLength", Math.max(0, Number(e.target.value) || 0))} className="w-16 px-2 py-1 font-mono bg-transparent border border-border rounded-md outline-none focus:border-brand" />
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" checked={opts.lower} onChange={(e) => set("lower", e.target.checked)} className="accent-brand" />
            <span>lowercase</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" checked={opts.strict} onChange={(e) => set("strict", e.target.checked)} className="accent-brand" />
            <span>ASCII only</span>
          </label>
        </div>
      }
    />
  );
}