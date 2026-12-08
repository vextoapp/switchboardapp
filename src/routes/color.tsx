import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { toast } from "sonner";
import { Copy } from "lucide-react";
import { ConverterHeader } from "../components/ConverterHeader";
import { parseColor, formatAll } from "../lib/converters/color";
import { converted } from "@/lib/lighthouse";

export const Route = createFileRoute("/color")({
  head: () => ({
    meta: [
      { title: "Color Converter (HEX, RGB, HSL, OKLCH) | Switchboard" },
      { name: "description", content: "Convert colors between HEX, RGB, HSL, OKLCH, and OKLAB. Modern CSS Color 4 ready." },
      { property: "og:title", content: "Color Converter | Switchboard" },
      { property: "og:description", content: "HEX ↔ RGB ↔ HSL ↔ OKLCH converter with live preview." },
      { property: "og:url", content: "https://switchboard.vexto.app/color" },
    ],
    links: [{ rel: "canonical", href: "https://switchboard.vexto.app/color" }],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: 'Color Converter (HEX, RGB, HSL, OKLCH)',
        applicationCategory: "UtilitiesApplication",
        operatingSystem: "Browser",
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      }),
    }],
  }),
  component: Page,
});

function Page() {
  const [input, setInput] = useState("#3B82F6");

  const result = useMemo(() => {
    try {
      const rgb = parseColor(input);
      return { ok: true as const, formats: formatAll(rgb), preview: formatAll(rgb).hex };
    } catch (e) {
      return { ok: false as const, error: e instanceof Error ? e.message : "Parse error" };
    }
  }, [input]);

  const copy = async (val: string) => {
    await navigator.clipboard.writeText(val); converted();
    toast.success("Copied");
  };

  return (
    <>
      <ConverterHeader
        toolPath="/color" title="Color Converter" />
      <div className="flex-1 overflow-y-auto p-8">
        <div className="max-w-3xl mx-auto space-y-4">
          <div className="bg-card/60 backdrop-blur border border-border rounded-2xl p-5">
            <div className="flex items-center gap-4">
              <div
                className="size-20 rounded-xl border border-border shrink-0 shadow-lg"
                style={{ background: result.ok ? result.preview : "transparent" }}
              />
              <div className="flex-1 space-y-2">
                <label className="block">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Color</span>
                  <input
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="#3b82f6, rgb(59 130 246), hsl(217 91% 60%)"
                    className="mt-2 w-full px-4 py-2 font-mono text-base bg-transparent border border-border rounded-lg outline-none focus:border-brand"
                  />
                </label>
                <input
                  type="color"
                  aria-label="Pick a color"
                  value={result.ok ? result.formats.hex.slice(0, 7) : "#000000"}
                  onChange={(e) => setInput(e.target.value)}
                  className="h-8 w-16 rounded cursor-pointer bg-transparent border border-border"
                />
              </div>
            </div>
          </div>

          {result.ok ? (
            <div className="bg-card/60 backdrop-blur border border-border rounded-2xl divide-y divide-border">
              {([
                ["HEX", result.formats.hex],
                ["RGB", result.formats.rgb],
                ["HSL", result.formats.hsl],
                ["OKLCH", result.formats.oklch],
                ["OKLAB", result.formats.oklab],
              ] as const).map(([label, value]) => (
                <button
                  key={label}
                  onClick={() => copy(value)}
                  className="w-full flex items-center justify-between gap-4 px-5 py-3 hover:bg-surface-muted/60 transition-colors text-left"
                >
                  <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground w-20 shrink-0">
                    {label}
                  </span>
                  <code className="flex-1 font-mono text-sm truncate">{value}</code>
                  <Copy className="size-3.5 opacity-40" />
                </button>
              ))}
            </div>
          ) : (
            <div className="p-4 bg-card/60 border border-border rounded-2xl text-sm text-destructive font-mono">
              {result.error}
            </div>
          )}
        </div>
      </div>
    </>
  );
}