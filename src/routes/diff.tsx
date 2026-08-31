import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { toast } from "sonner";
import { ConverterHeader } from "../components/ConverterHeader";
import { computeLineDiff, canonicalizeJson, summary } from "../lib/converters/diff";

export const Route = createFileRoute("/diff")({
  head: () => ({
    meta: [
      { title: "Diff Viewer — Compare Text & JSON, Online" },
      { name: "description", content: "Compare two pieces of text or JSON side-by-side. Line-level highlights, JSON canonicalization, fully offline." },
      { property: "og:title", content: "Diff Viewer — Switchboard" },
      { property: "og:description", content: "Local text & JSON diff with line highlights." },
      { property: "og:url", content: "https://switchboard.vexto.app/diff" },
    ],
    links: [{ rel: "canonical", href: "https://switchboard.vexto.app/diff" }],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: 'Diff Viewer',
        applicationCategory: "UtilitiesApplication",
        operatingSystem: "Browser",
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      }),
    }],
  }),
  component: Page,
});

function Page() {
  const [left, setLeft] = useState(`{ "name": "ada", "age": 30 }`);
  const [right, setRight] = useState(`{ "name": "ada", "age": 31, "city": "London" }`);
  const [jsonMode, setJsonMode] = useState(true);

  const { lines, stats, error } = useMemo(() => {
    let l = left, r = right, err: string | null = null;
    if (jsonMode) {
      try { l = canonicalizeJson(left); r = canonicalizeJson(right); }
      catch (e) { err = e instanceof Error ? e.message : "JSON parse error"; }
    }
    const diffed = computeLineDiff(l, r);
    return { lines: diffed, stats: summary(diffed), error: err };
  }, [left, right, jsonMode]);

  return (
    <>
      <ConverterHeader
        toolPath="/diff"
        title="Diff Viewer"
        actions={
          <div className="flex items-center gap-2">
            <label className="flex items-center gap-2 text-xs font-semibold cursor-pointer">
              <input type="checkbox" checked={jsonMode} onChange={(e) => setJsonMode(e.target.checked)} className="accent-brand" />
              JSON mode
            </label>
            <button onClick={() => { setLeft(right); setRight(left); toast.success("Swapped"); }} className="px-3 py-1.5 text-xs font-semibold rounded-md bg-brand-soft text-brand hover:opacity-80">
              Swap
            </button>
          </div>
        }
      />
      <div className="flex-1 overflow-y-auto p-8">
        <div className="max-w-6xl mx-auto space-y-4">
          <div className="flex items-center gap-4 px-4 py-2 bg-card/60 border border-border rounded-xl text-xs font-mono">
            <span className="text-accent">+{stats.added}</span>
            <span className="text-destructive">-{stats.removed}</span>
            {error && <span className="text-destructive">{error}</span>}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:h-[35vh]">
            <textarea value={left} onChange={(e) => setLeft(e.target.value)} spellCheck={false} className="p-4 font-mono text-[13px] bg-card/60 backdrop-blur border border-border rounded-2xl outline-none resize-none leading-relaxed" placeholder="Original" />
            <textarea value={right} onChange={(e) => setRight(e.target.value)} spellCheck={false} className="p-4 font-mono text-[13px] bg-card/60 backdrop-blur border border-border rounded-2xl outline-none resize-none leading-relaxed" placeholder="Modified" />
          </div>

          <div className="bg-card/60 backdrop-blur border border-border rounded-2xl overflow-hidden">
            <div className="px-4 py-2.5 border-b border-border bg-surface-muted/50">
              <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Unified Diff</span>
            </div>
            <pre className="p-0 font-mono text-[12px] leading-relaxed max-h-[40vh] overflow-auto">
              {lines.map((l, i) => (
                <div
                  key={i}
                  className={`px-4 py-0.5 ${
                    l.type === "add" ? "bg-accent/10 text-accent" :
                    l.type === "del" ? "bg-destructive/10 text-destructive" :
                    "text-muted-foreground"
                  }`}
                >
                  <span className="select-none opacity-60 mr-3">{l.type === "add" ? "+" : l.type === "del" ? "-" : " "}</span>
                  {l.text || " "}
                </div>
              ))}
            </pre>
          </div>
        </div>
      </div>
    </>
  );
}