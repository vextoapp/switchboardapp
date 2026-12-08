import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Copy, RefreshCw, Shield } from "lucide-react";
import { ConverterHeader } from "../components/ConverterHeader";
import { generatePassword, entropyBits, strengthLabel, type PasswordOpts } from "../lib/converters/password";
import { converted } from "@/lib/lighthouse";

export const Route = createFileRoute("/password")({
  head: () => ({
    meta: [
      { title: "Password Generator: Strong, Random, Local" },
      { name: "description", content: "Generate strong random passwords with adjustable length, character classes, and entropy meter. Runs entirely in your browser." },
      { property: "og:title", content: "Password Generator | Switchboard" },
      { property: "og:description", content: "Strong random passwords with entropy meter, generated locally." },
      { property: "og:url", content: "https://switchboard.vexto.app/password" },
    ],
    links: [{ rel: "canonical", href: "https://switchboard.vexto.app/password" }],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: 'Password Generator',
        applicationCategory: "UtilitiesApplication",
        operatingSystem: "Browser",
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      }),
    }],
  }),
  component: Page,
});

function Page() {
  const [opts, setOpts] = useState<PasswordOpts>({
    length: 20,
    lower: true,
    upper: true,
    digits: true,
    symbols: true,
    excludeAmbiguous: false,
  });
  const [pwd, setPwd] = useState("");

  const regen = () => setPwd(generatePassword(opts));
  useEffect(() => { regen(); /* eslint-disable-next-line react-hooks/exhaustive-deps */ }, [opts]);

  const bits = entropyBits(opts);
  const s = strengthLabel(bits);
  const toneClass = {
    weak: "bg-destructive",
    ok: "bg-yellow-500",
    good: "bg-accent",
    strong: "bg-brand",
  }[s.tone];

  const copy = async () => { if (pwd) { await navigator.clipboard.writeText(pwd); converted(); toast.success("Copied"); } };
  const set = <K extends keyof PasswordOpts>(k: K, v: PasswordOpts[K]) => setOpts((p) => ({ ...p, [k]: v }));

  return (
    <>
      <ConverterHeader
        toolPath="/password"
        title="Password Generator"
        actions={
          <div className="flex items-center gap-2">
            <button onClick={copy} className="flex items-center gap-2 px-3 py-1.5 text-xs font-semibold rounded-md hover:bg-surface-muted transition-colors"><Copy className="size-3.5" /> Copy</button>
            <button onClick={regen} className="flex items-center gap-2 px-3 py-1.5 text-xs font-semibold rounded-md bg-brand text-brand-foreground hover:opacity-90"><RefreshCw className="size-3.5" /> Regenerate</button>
          </div>
        }
      />
      <div className="flex-1 overflow-y-auto p-8">
        <div className="max-w-3xl mx-auto space-y-6">
          <div className="bg-card/60 backdrop-blur border border-border rounded-2xl p-6">
            <div className="font-mono text-lg break-all select-all min-h-[2rem] leading-relaxed">{pwd || <span className="text-muted-foreground">—</span>}</div>
            <div className="mt-4 flex items-center gap-3">
              <div className="flex-1 h-2 rounded-full bg-surface-muted overflow-hidden">
                <div className={`h-full ${toneClass} transition-all`} style={{ width: `${Math.min(100, (bits / 128) * 100)}%` }} />
              </div>
              <div className="flex items-center gap-1.5 text-xs font-semibold"><Shield className="size-3.5" />{s.label} · {bits} bits</div>
            </div>
          </div>

          <div className="bg-card/60 backdrop-blur border border-border rounded-2xl p-6 space-y-5">
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Length</label>
                <span className="font-mono text-sm">{opts.length}</span>
              </div>
              <input aria-label="Password length" type="range" min={4} max={128} value={opts.length} onChange={(e) => set("length", Number(e.target.value))} className="w-full accent-brand" />
            </div>

            <div className="grid grid-cols-2 gap-3">
              {([
                ["lower", "Lowercase (a-z)"],
                ["upper", "Uppercase (A-Z)"],
                ["digits", "Digits (0-9)"],
                ["symbols", "Symbols (!@#…)"],
                ["excludeAmbiguous", "Exclude ambiguous (O0Il1)"],
              ] as const).map(([k, label]) => (
                <label key={k} className="flex items-center gap-2 px-3 py-2 rounded-lg bg-surface-muted/40 border border-border cursor-pointer hover:border-brand transition-colors">
                  <input type="checkbox" checked={opts[k]} onChange={(e) => set(k, e.target.checked)} className="accent-brand" />
                  <span className="text-sm">{label}</span>
                </label>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}