import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { ConverterHeader } from "../components/ConverterHeader";
import { explainCron, CRON_PRESETS } from "../lib/converters/cron";

export const Route = createFileRoute("/cron")({
  head: () => ({
    meta: [
      { title: "Cron Expression Explainer — Human-readable + Next Runs" },
      { name: "description", content: "Decode any cron expression into plain English and preview the next 5 scheduled runs. Works entirely in your browser." },
      { property: "og:title", content: "Cron Explainer — Switchboard" },
      { property: "og:description", content: "Cron to English, plus the next 5 run times." },
      { property: "og:url", content: "https://switchboard.vexto.app/cron" },
    ],
    links: [{ rel: "canonical", href: "https://switchboard.vexto.app/cron" }],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: 'Cron Expression Explainer',
        applicationCategory: "UtilitiesApplication",
        operatingSystem: "Browser",
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      }),
    }],
  }),
  component: Page,
});

function Page() {
  const [expr, setExpr] = useState("*/15 9-17 * * 1-5");
  const result = useMemo(() => explainCron(expr, 5), [expr]);

  return (
    <>
      <ConverterHeader
        toolPath="/cron" title="Cron Expression Explainer" />
      <div className="flex-1 overflow-y-auto p-8">
        <div className="max-w-3xl mx-auto space-y-6">
          <div className="bg-card/60 backdrop-blur border border-border rounded-2xl p-6">
            <label htmlFor="cron-expression" className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Cron expression</label>
            <input id="cron-expression" value={expr} onChange={(e) => setExpr(e.target.value)} spellCheck={false} placeholder="* * * * *" className="w-full mt-2 px-4 py-3 font-mono text-lg bg-transparent border border-border rounded-lg outline-none focus:border-brand" />
            <div className="mt-3 grid grid-cols-5 gap-2 text-[10px] font-mono text-muted-foreground text-center">
              <div>min</div><div>hour</div><div>day(m)</div><div>month</div><div>day(w)</div>
            </div>
          </div>

          {result.error ? (
            <div className="bg-destructive/10 border border-destructive/30 text-destructive rounded-xl p-4 text-sm font-mono">{result.error}</div>
          ) : result.human ? (
            <>
              <div className="bg-brand-soft/40 border border-brand/30 rounded-xl p-5">
                <div className="text-[10px] font-bold uppercase tracking-widest text-brand mb-1">Meaning</div>
                <div className="text-base">{result.human}</div>
              </div>
              <div className="bg-card/60 backdrop-blur border border-border rounded-2xl overflow-hidden">
                <div className="px-4 py-2.5 border-b border-border bg-surface-muted/50">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Next 5 runs</span>
                </div>
                <ul className="divide-y divide-border">
                  {result.nextRuns.map((d, i) => (
                    <li key={i} className="flex items-center justify-between px-4 py-2.5 text-sm font-mono">
                      <span className="text-muted-foreground">#{i + 1}</span>
                      <span>{d.toLocaleString()}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </>
          ) : null}

          <div>
            <div className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-2">Presets</div>
            <div className="flex flex-wrap gap-2">
              {CRON_PRESETS.map((p) => (
                <button key={p.expr} onClick={() => setExpr(p.expr)} className="px-3 py-1.5 text-xs rounded-md bg-surface-muted/60 hover:bg-brand-soft hover:text-brand transition-colors">
                  <span className="font-mono mr-2">{p.expr}</span>
                  <span className="text-muted-foreground">{p.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}