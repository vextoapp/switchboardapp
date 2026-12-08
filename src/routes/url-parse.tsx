import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { toast } from "sonner";
import { Copy, Plus, Trash2 } from "lucide-react";
import { ConverterHeader } from "../components/ConverterHeader";
import { parseUrl, buildUrl } from "../lib/converters/url-parse";
import { converted } from "@/lib/lighthouse";

export const Route = createFileRoute("/url-parse")({
  head: () => ({
    meta: [
      { title: "URL Parser: Inspect & Edit Query Params" },
      { name: "description", content: "Parse a URL into its parts, inspect query parameters, edit them, and rebuild the URL. Local and instant." },
      { property: "og:title", content: "URL Parser | Switchboard" },
      { property: "og:description", content: "Decompose, edit, rebuild URLs and query params." },
      { property: "og:url", content: "https://switchboard.vexto.app/url-parse" },
    ],
    links: [{ rel: "canonical", href: "https://switchboard.vexto.app/url-parse" }],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: 'URL Parser',
        applicationCategory: "UtilitiesApplication",
        operatingSystem: "Browser",
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      }),
    }],
  }),
  component: Page,
});

function Page() {
  const [raw, setRaw] = useState("https://example.com:8443/path/to/page?utm_source=newsletter&utm_medium=email&q=hello%20world#section");
  const parsed = useMemo(() => {
    try { return { ok: true as const, data: parseUrl(raw) }; }
    catch (e) { return { ok: false as const, error: (e as Error).message }; }
  }, [raw]);

  const [params, setParams] = useState<{ key: string; value: string }[]>(() => {
    try { return parseUrl(raw).params; } catch { return []; }
  });

  // Sync params when raw URL changes externally
  useMemo(() => {
    if (parsed.ok) setParams(parsed.data.params);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [raw]);

  const rebuilt = useMemo(() => {
    if (!parsed.ok) return "";
    try {
      return buildUrl({
        protocol: parsed.data.protocol,
        hostname: parsed.data.hostname,
        port: parsed.data.port,
        pathname: parsed.data.pathname,
        params,
        hash: parsed.data.hash,
      });
    } catch { return ""; }
  }, [parsed, params]);

  const copy = async (v: string) => { await navigator.clipboard.writeText(v); converted(); toast.success("Copied"); };

  return (
    <>
      <ConverterHeader
        toolPath="/url-parse" title="URL Parser" />
      <div className="flex-1 overflow-y-auto p-8">
        <div className="max-w-5xl mx-auto space-y-6">
          <div className="bg-card/60 backdrop-blur border border-border rounded-2xl p-6">
            <label htmlFor="url-parse-input" className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">URL</label>
            <input id="url-parse-input" value={raw} onChange={(e) => setRaw(e.target.value)} spellCheck={false} className="mt-2 w-full font-mono text-sm bg-transparent border border-border rounded-lg px-3 py-2 outline-none focus:border-brand" />
            {!parsed.ok && <div className="mt-2 text-xs text-destructive font-mono">{parsed.error}</div>}
          </div>

          {parsed.ok && (
            <>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2 text-xs">
                {[
                  ["protocol", parsed.data.protocol],
                  ["hostname", parsed.data.hostname],
                  ["port", parsed.data.port || "—"],
                  ["pathname", parsed.data.pathname],
                  ["search", parsed.data.search || "—"],
                  ["hash", parsed.data.hash || "—"],
                  ["origin", parsed.data.origin],
                  ["username", parsed.data.username || "—"],
                  ["password", parsed.data.password ? "•••" : "—"],
                ].map(([k, v]) => (
                  <div key={k} className="flex items-center justify-between gap-2 px-3 py-2 bg-card/60 backdrop-blur border border-border rounded-lg">
                    <span className="text-muted-foreground font-semibold uppercase tracking-wider text-[10px]">{k}</span>
                    <span className="font-mono truncate">{v}</span>
                  </div>
                ))}
              </div>

              <div className="bg-card/60 backdrop-blur border border-border rounded-2xl p-6">
                <div className="flex items-center justify-between mb-3">
                  <h2 className="text-sm font-bold">Query Parameters</h2>
                  <button onClick={() => setParams((p) => [...p, { key: "", value: "" }])} className="flex items-center gap-1 px-2.5 py-1 text-[11px] font-semibold rounded-md bg-brand-soft text-brand hover:opacity-80"><Plus className="size-3" />Add</button>
                </div>
                <div className="space-y-2">
                  {params.length === 0 && <div className="text-xs text-muted-foreground italic">No query parameters.</div>}
                  {params.map((p, i) => (
                    <div key={i} className="grid grid-cols-[1fr_2fr_auto] gap-2 items-center">
                      <input aria-label={`Query parameter ${i + 1} name`} value={p.key} onChange={(e) => setParams((all) => all.map((x, idx) => idx === i ? { ...x, key: e.target.value } : x))} placeholder="key" className="px-2 py-1.5 text-xs font-mono bg-transparent border border-border rounded-md outline-none focus:border-brand" />
                      <input aria-label={`Query parameter ${i + 1} value`} value={p.value} onChange={(e) => setParams((all) => all.map((x, idx) => idx === i ? { ...x, value: e.target.value } : x))} placeholder="value" className="px-2 py-1.5 text-xs font-mono bg-transparent border border-border rounded-md outline-none focus:border-brand" />
                      <button aria-label="Remove parameter" onClick={() => setParams((all) => all.filter((_, idx) => idx !== i))} className="p-1.5 rounded hover:bg-destructive/10 hover:text-destructive transition-colors"><Trash2 className="size-3.5" /></button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-card/60 backdrop-blur border border-border rounded-2xl p-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Rebuilt URL</span>
                  <button onClick={() => copy(rebuilt)} disabled={!rebuilt} className="flex items-center gap-1 px-2 py-1 text-[11px] font-semibold rounded-md hover:bg-surface-muted disabled:opacity-40"><Copy className="size-3" />Copy</button>
                </div>
                <div className="font-mono text-xs break-all">{rebuilt}</div>
              </div>
            </>
          )}
        </div>
      </div>
    </>
  );
}