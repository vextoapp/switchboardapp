import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { toast } from "sonner";
import { Copy } from "lucide-react";
import { ConverterHeader } from "../components/ConverterHeader";
import { parseBase, formatBase, bitwise, type Base } from "../lib/converters/number-base";
import { converted } from "@/lib/lighthouse";

export const Route = createFileRoute("/number")({
  head: () => ({
    meta: [
      { title: "Number Base Converter: Bin · Oct · Dec · Hex" },
      { name: "description", content: "Convert between binary, octal, decimal, and hexadecimal. Supports BigInt and 64-bit bitwise AND / OR / XOR / NOT / shifts." },
      { property: "og:title", content: "Number Base Converter | Switchboard" },
      { property: "og:description", content: "Bin · Oct · Dec · Hex with BigInt and bitwise operations." },
      { property: "og:url", content: "https://switchboard.vexto.app/number" },
    ],
    links: [{ rel: "canonical", href: "https://switchboard.vexto.app/number" }],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: 'Number Base Converter',
        applicationCategory: "UtilitiesApplication",
        operatingSystem: "Browser",
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      }),
    }],
  }),
  component: Page,
});

const BASES: { base: Base; label: string; prefix: string }[] = [
  { base: 2, label: "Binary", prefix: "0b" },
  { base: 8, label: "Octal", prefix: "0o" },
  { base: 10, label: "Decimal", prefix: "" },
  { base: 16, label: "Hex", prefix: "0x" },
];

function Page() {
  const [src, setSrc] = useState("255");
  const [srcBase, setSrcBase] = useState<Base>(10);
  const [b, setB] = useState("12");
  const [shift, setShift] = useState(2);

  const parsed = useMemo(() => {
    try { return { ok: true as const, value: parseBase(src, srcBase).value }; }
    catch (e) { return { ok: false as const, error: (e as Error).message }; }
  }, [src, srcBase]);

  const parsedB = useMemo(() => {
    try { return parseBase(b, 10).value; } catch { return 0n; }
  }, [b]);

  const bw = useMemo(() => parsed.ok ? bitwise(parsed.value < 0n ? 0n : parsed.value, parsedB, shift) : null, [parsed, parsedB, shift]);

  const copy = async (v: string) => { await navigator.clipboard.writeText(v); converted(); toast.success("Copied"); };

  return (
    <>
      <ConverterHeader
        toolPath="/number" title="Number Base Converter" />
      <div className="flex-1 overflow-y-auto p-8">
        <div className="max-w-4xl mx-auto space-y-6">
          <div className="bg-card/60 backdrop-blur border border-border rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Input</span>
              <select aria-label="Input base" value={srcBase} onChange={(e) => setSrcBase(Number(e.target.value) as Base)} className="text-xs font-mono bg-transparent border border-border rounded-md px-2 py-1 outline-none focus:border-brand">
                {BASES.map((x) => <option key={x.base} value={x.base}>{x.label} (base {x.base})</option>)}
              </select>
            </div>
            <input aria-label="Number to convert" value={src} onChange={(e) => setSrc(e.target.value)} spellCheck={false} className="w-full font-mono text-lg bg-transparent border border-border rounded-lg px-4 py-3 outline-none focus:border-brand" />
            {!parsed.ok && <div className="mt-2 text-xs text-destructive font-mono">{parsed.error}</div>}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {BASES.map((x) => {
              const v = parsed.ok ? formatBase(parsed.value, x.base) : "";
              return (
                <div key={x.base} className="bg-card/60 backdrop-blur border border-border rounded-xl p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">{x.label}</span>
                    <button onClick={() => copy(v)} disabled={!v} className="text-[10px] flex items-center gap-1 px-2 py-0.5 rounded hover:bg-surface-muted disabled:opacity-40"><Copy className="size-3" />Copy</button>
                  </div>
                  <div className="font-mono text-sm break-all min-h-[1.25rem]">{x.prefix}{v || <span className="text-muted-foreground">—</span>}</div>
                </div>
              );
            })}
          </div>

          <div className="bg-card/60 backdrop-blur border border-border rounded-2xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-sm font-bold">Bitwise (64-bit)</h2>
              <div className="flex items-center gap-3 text-xs">
                <label className="flex items-center gap-2">
                  <span className="text-muted-foreground uppercase tracking-wider text-[10px] font-semibold">B (dec)</span>
                  <input aria-label="Bitwise operand" value={b} onChange={(e) => setB(e.target.value)} className="w-24 px-2 py-1 font-mono bg-transparent border border-border rounded-md outline-none focus:border-brand" />
                </label>
                <label className="flex items-center gap-2">
                  <span className="text-muted-foreground uppercase tracking-wider text-[10px] font-semibold">Shift</span>
                  <input aria-label="Shift amount" type="number" min={0} max={63} value={shift} onChange={(e) => setShift(Number(e.target.value))} className="w-16 px-2 py-1 font-mono bg-transparent border border-border rounded-md outline-none focus:border-brand" />
                </label>
              </div>
            </div>
            {bw && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono">
                {[
                  ["A & B", bw.and],
                  ["A | B", bw.or],
                  ["A ^ B", bw.xor],
                  ["~A (u64)", bw.notA],
                  [`A << ${shift}`, bw.shl],
                  [`A >> ${shift}`, bw.shr],
                ].map(([label, v]) => (
                  <div key={label as string} className="flex items-center justify-between gap-3 px-3 py-2 bg-surface-muted/40 border border-border rounded-lg">
                    <span className="text-muted-foreground">{label}</span>
                    <span className="break-all text-right">{(v as bigint).toString()} <span className="opacity-50">/ 0x{(v as bigint).toString(16)}</span></span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}