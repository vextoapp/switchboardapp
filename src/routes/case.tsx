import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { Copy } from "lucide-react";
import { ConverterHeader } from "../components/ConverterHeader";
import { CASES, toCase } from "../lib/converters/case";
import { converted } from "@/lib/lighthouse";

export const Route = createFileRoute("/case")({
  head: () => ({
    meta: [
      { title: "Case Converter: camelCase, snake_case, kebab-case & More" },
      { name: "description", content: "Convert text between camelCase, PascalCase, snake_case, CONSTANT_CASE, kebab-case, Title Case and more, all in your browser." },
      { property: "og:title", content: "Case Converter | Switchboard" },
      { property: "og:description", content: "Convert text between 10 case styles, instantly and locally." },
      { property: "og:url", content: "https://switchboard.vexto.app/case" },
    ],
    links: [{ rel: "canonical", href: "https://switchboard.vexto.app/case" }],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: 'Case Converter',
        applicationCategory: "UtilitiesApplication",
        operatingSystem: "Browser",
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      }),
    }],
  }),
  component: Page,
});

function Page() {
  const [input, setInput] = useState("The quick brown fox jumps over the lazy dog");

  const copy = async (v: string) => { await navigator.clipboard.writeText(v); converted(); toast.success("Copied"); };

  return (
    <>
      <ConverterHeader
        toolPath="/case" title="Case Converter" />
      <div className="flex-1 overflow-y-auto p-8">
        <div className="max-w-4xl mx-auto space-y-6">
          <div className="bg-card/60 backdrop-blur border border-border rounded-2xl overflow-hidden">
            <div className="px-4 py-2.5 border-b border-border bg-surface-muted/50">
              <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Input</span>
            </div>
            <textarea value={input} onChange={(e) => setInput(e.target.value)} spellCheck={false} className="w-full p-4 font-mono text-[13px] bg-transparent outline-none resize-none min-h-[100px]" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {CASES.map((c) => {
              const out = toCase(input, c.id);
              return (
                <div key={c.id} className="group bg-card/60 backdrop-blur border border-border rounded-xl p-4 hover:border-brand transition-colors">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">{c.label}</span>
                    <button aria-label={`Copy ${c.label} result`} onClick={() => copy(out)} className="opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1 text-[11px] font-semibold px-2 py-1 rounded-md hover:bg-surface-muted">
                      <Copy className="size-3" /> Copy
                    </button>
                  </div>
                  <div className="font-mono text-sm break-all">{out || <span className="text-muted-foreground">—</span>}</div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
}