import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { Download } from "lucide-react";
import { ConverterHeader } from "../components/ConverterHeader";
import { svgToPng, optimizeSvg } from "../lib/converters/svg-png";
import DOMPurify from "dompurify";
import { converted } from "@/lib/lighthouse";

function sanitizeSvg(svg: string): string {
  if (typeof window === "undefined") return "";
  return DOMPurify.sanitize(svg, {
    USE_PROFILES: { svg: true, svgFilters: true },
  });
}

export const Route = createFileRoute("/svg-png")({
  head: () => ({
    meta: [
      { title: "SVG → PNG Converter & SVG Optimizer" },
      { name: "description", content: "Convert SVG to PNG at any scale, or optimize SVG with SVGO. Local in your browser." },
      { property: "og:title", content: "SVG → PNG / Optimizer | Switchboard" },
      { property: "og:description", content: "Local SVG → PNG and SVG optimizer." },
      { property: "og:url", content: "https://switchboard.vexto.app/svg-png" },
    ],
    links: [{ rel: "canonical", href: "https://switchboard.vexto.app/svg-png" }],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: 'SVG → PNG Converter & SVG Optimizer',
        applicationCategory: "UtilitiesApplication",
        operatingSystem: "Browser",
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      }),
    }],
  }),
  component: Page,
});

const SAMPLE = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="200" height="200">
  <circle cx="100" cy="100" r="80" fill="#3b82f6" />
  <text x="100" y="115" text-anchor="middle" font-size="40" fill="white" font-family="sans-serif">SVG</text>
</svg>`;

function Page() {
  const [svg, setSvg] = useState(SAMPLE);
  const [scale, setScale] = useState(2);
  const [optimized, setOptimized] = useState<{ data: string; before: number; after: number } | null>(null);

  const downloadPng = async () => {
    try {
      const blob = await svgToPng(svg, scale);
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob); a.download = "image.png"; a.click(); converted();
      URL.revokeObjectURL(a.href);
    } catch (e) { toast.error(e instanceof Error ? e.message : "Render failed"); }
  };

  const optimize = async () => {
    try {
      const r = await optimizeSvg(svg);
      setOptimized({ data: r.data, before: r.sizeBefore, after: r.sizeAfter });
    } catch (e) { toast.error(e instanceof Error ? e.message : "Optimize failed"); }
  };

  const downloadSvg = () => {
    const out = optimized?.data ?? svg;
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([out], { type: "image/svg+xml" }));
    a.download = "image.svg"; a.click(); converted();
    URL.revokeObjectURL(a.href);
  };

  return (
    <>
      <ConverterHeader
        toolPath="/svg-png"
        title="SVG → PNG / Optimizer"
        actions={
          <div className="flex items-center gap-2">
            <button onClick={optimize} className="px-3 py-1.5 text-xs font-semibold rounded-md hover:bg-surface-muted">Optimize SVG</button>
            <button onClick={downloadSvg} className="flex items-center gap-2 px-3 py-1.5 text-xs font-semibold rounded-md hover:bg-surface-muted"><Download className="size-3.5" /> SVG</button>
            <button onClick={downloadPng} className="flex items-center gap-2 px-3 py-1.5 text-xs font-semibold rounded-md bg-brand text-brand-foreground hover:opacity-90"><Download className="size-3.5" /> PNG</button>
          </div>
        }
      />
      <div className="flex-1 overflow-y-auto p-8">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-3">
            <label className="flex items-center gap-2 text-xs">
              <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Scale</span>
              <input aria-label="Scale factor" type="range" min={1} max={8} value={scale} onChange={(e) => setScale(Number(e.target.value))} className="flex-1" />
              <span className="font-mono">{scale}x</span>
            </label>
            <textarea aria-label="SVG markup" value={svg} onChange={(e) => { setSvg(e.target.value); setOptimized(null); }} spellCheck={false} className="w-full h-[60vh] p-4 font-mono text-[12px] bg-card/60 backdrop-blur border border-border rounded-2xl outline-none resize-none" />
            {optimized && (
              <div className="text-xs font-mono text-muted-foreground px-3">
                {optimized.before} → {optimized.after} bytes ({Math.round((1 - optimized.after / optimized.before) * 100)}% smaller)
              </div>
            )}
          </div>
          <div
            className="bg-card/60 backdrop-blur border border-border rounded-2xl p-6 flex items-center justify-center min-h-[300px]"
            dangerouslySetInnerHTML={{ __html: sanitizeSvg(optimized?.data ?? svg) }}
          />
        </div>
      </div>
    </>
  );
}