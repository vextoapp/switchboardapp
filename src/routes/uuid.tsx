import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { Copy, RefreshCw } from "lucide-react";
import { ConverterHeader } from "../components/ConverterHeader";
import { generateBatch, type IdKind } from "../lib/converters/uuid";
import { converted } from "@/lib/lighthouse";

export const Route = createFileRoute("/uuid")({
  head: () => ({
    meta: [
      { title: "UUID & NanoID Generator | Switchboard" },
      { name: "description", content: "Generate UUID v4, UUID v7, NanoID, and short IDs in bulk. Fast, local, no upload." },
      { property: "og:title", content: "UUID / NanoID Generator | Switchboard" },
      { property: "og:description", content: "Bulk UUID v4, v7, NanoID and short ID generator." },
      { property: "og:url", content: "https://switchboard.vexto.app/uuid" },
    ],
    links: [{ rel: "canonical", href: "https://switchboard.vexto.app/uuid" }],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: 'UUID & NanoID Generator',
        applicationCategory: "UtilitiesApplication",
        operatingSystem: "Browser",
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      }),
    }],
  }),
  component: Page,
});

const KINDS: { id: IdKind; label: string; hint: string }[] = [
  { id: "uuid-v4", label: "UUID v4", hint: "Random, 36 chars" },
  { id: "uuid-v7", label: "UUID v7", hint: "Time-ordered" },
  { id: "nanoid", label: "NanoID", hint: "URL-safe, compact" },
  { id: "short", label: "Short ID", hint: "Crockford alphabet" },
];

function Page() {
  const [kind, setKind] = useState<IdKind>("uuid-v4");
  const [count, setCount] = useState(10);
  const [size, setSize] = useState(21);
  const [ids, setIds] = useState<string[]>(() => generateBatch("uuid-v4", 10));

  const regen = () => setIds(generateBatch(kind, count, size));

  const copyAll = async () => {
    await navigator.clipboard.writeText(ids.join("\n")); converted();
    toast.success(`Copied ${ids.length} IDs`);
  };
  const copyOne = async (id: string) => {
    await navigator.clipboard.writeText(id); converted();
    toast.success("Copied");
  };

  const sizeSupported = kind === "nanoid" || kind === "short";

  return (
    <>
      <ConverterHeader
        toolPath="/uuid"
        title="UUID / NanoID Generator"
        actions={
          <div className="flex items-center gap-2">
            <button
              onClick={copyAll}
              className="flex items-center gap-2 px-3 py-1.5 text-xs font-semibold rounded-md hover:bg-surface-muted transition-colors"
            >
              <Copy className="size-3.5" />
              Copy all
            </button>
            <button
              onClick={regen}
              className="flex items-center gap-2 px-3 py-1.5 text-xs font-semibold rounded-md bg-brand text-brand-foreground hover:opacity-90 transition-opacity"
            >
              <RefreshCw className="size-3.5" />
              Generate
            </button>
          </div>
        }
      />
      <div className="flex-1 overflow-y-auto p-8">
        <div className="max-w-4xl mx-auto space-y-4">
          <div className="flex flex-wrap items-center gap-3 px-4 py-3 bg-card/60 backdrop-blur border border-border rounded-xl">
            {KINDS.map((k) => (
              <button
                key={k.id}
                onClick={() => setKind(k.id)}
                className={`flex flex-col items-start px-3 py-2 rounded-md transition-colors ${
                  k.id === kind
                    ? "bg-brand-soft text-brand"
                    : "hover:bg-surface-muted text-muted-foreground"
                }`}
              >
                <span className="text-xs font-bold">{k.label}</span>
                <span className="text-[10px] opacity-70">{k.hint}</span>
              </button>
            ))}
            <div className="ml-auto flex items-center gap-3 text-xs">
              <label className="flex items-center gap-2">
                <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Count</span>
                <input
                  type="number"
                  min={1}
                  max={1000}
                  value={count}
                  onChange={(e) => setCount(Math.max(1, Math.min(1000, Number(e.target.value) || 1)))}
                  className="w-20 px-2 py-1 font-mono bg-transparent border border-border rounded-md outline-none focus:border-brand"
                />
              </label>
              {sizeSupported && (
                <label className="flex items-center gap-2">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Size</span>
                  <input
                    type="number"
                    min={4}
                    max={64}
                    value={size}
                    onChange={(e) => setSize(Math.max(4, Math.min(64, Number(e.target.value) || 4)))}
                    className="w-16 px-2 py-1 font-mono bg-transparent border border-border rounded-md outline-none focus:border-brand"
                  />
                </label>
              )}
            </div>
          </div>

          <div className="bg-card/60 backdrop-blur border border-border rounded-2xl divide-y divide-border max-h-[65vh] overflow-y-auto">
            {ids.map((id, i) => (
              <button
                key={i}
                onClick={() => copyOne(id)}
                className="w-full flex items-center justify-between gap-4 px-4 py-2.5 hover:bg-surface-muted/60 transition-colors text-left"
              >
                <span className="text-[10px] font-mono text-muted-foreground w-8 shrink-0">
                  {String(i + 1).padStart(3, "0")}
                </span>
                <code className="flex-1 font-mono text-[13px] truncate">{id}</code>
                <Copy className="size-3.5 opacity-40 group-hover:opacity-100" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}