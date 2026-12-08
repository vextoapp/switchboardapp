import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import { Copy, Clock } from "lucide-react";
import { ConverterHeader } from "../components/ConverterHeader";
import { parseInput, formatAll } from "../lib/converters/timestamp";
import { converted } from "@/lib/lighthouse";

export const Route = createFileRoute("/timestamp")({
  head: () => ({
    meta: [
      { title: "Unix Timestamp Converter | Switchboard" },
      { name: "description", content: "Convert Unix timestamps (seconds or milliseconds) to ISO 8601 and human-readable dates. Local, instant." },
      { property: "og:title", content: "Timestamp Converter | Switchboard" },
      { property: "og:description", content: "Unix ↔ ISO 8601 ↔ human date converter." },
      { property: "og:url", content: "https://switchboard.vexto.app/timestamp" },
    ],
    links: [{ rel: "canonical", href: "https://switchboard.vexto.app/timestamp" }],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: 'Unix Timestamp Converter',
        applicationCategory: "UtilitiesApplication",
        operatingSystem: "Browser",
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      }),
    }],
  }),
  component: Page,
});

const TZS = ["UTC", "America/New_York", "America/Los_Angeles", "Europe/London", "Europe/Paris", "Asia/Tokyo", "Asia/Shanghai", "Asia/Kolkata", "Australia/Sydney"];

function Page() {
  const [input, setInput] = useState(String(Math.floor(Date.now() / 1000)));
  const [tz, setTz] = useState<string>(() =>
    typeof Intl !== "undefined" ? Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC" : "UTC",
  );
  const [, tick] = useState(0);

  useEffect(() => {
    const id = setInterval(() => tick((t) => t + 1), 1000);
    return () => clearInterval(id);
  }, []);

  const result = useMemo(() => {
    try {
      const { date, detected } = parseInput(input);
      return { ok: true as const, detected, ...formatAll(date, tz) };
    } catch (e) {
      return { ok: false as const, error: e instanceof Error ? e.message : "Parse error" };
    }
  }, [input, tz]);

  const copy = async (val: string) => {
    await navigator.clipboard.writeText(val); converted();
    toast.success("Copied");
  };

  const setNow = () => setInput(String(Math.floor(Date.now() / 1000)));

  return (
    <>
      <ConverterHeader
        toolPath="/timestamp"
        title="Timestamp Converter"
        actions={
          <button
            onClick={setNow}
            className="flex items-center gap-2 px-3 py-1.5 text-xs font-semibold rounded-md bg-brand text-brand-foreground hover:opacity-90 transition-opacity"
          >
            <Clock className="size-3.5" />
            Now
          </button>
        }
      />
      <div className="flex-1 overflow-y-auto p-8">
        <div className="max-w-3xl mx-auto space-y-4">
          <div className="bg-card/60 backdrop-blur border border-border rounded-2xl p-5 space-y-3">
            <label className="block">
              <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Input</span>
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Unix seconds, ms, or ISO 8601"
                className="mt-2 w-full px-4 py-3 font-mono text-lg bg-transparent border border-border rounded-lg outline-none focus:border-brand"
              />
            </label>
            <div className="flex items-center gap-3">
              <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Time zone</span>
              <select
                value={tz}
                onChange={(e) => setTz(e.target.value)}
                className="px-2 py-1 text-xs font-mono bg-transparent border border-border rounded-md outline-none focus:border-brand"
              >
                {TZS.includes(tz) ? null : <option value={tz}>{tz}</option>}
                {TZS.map((t) => <option key={t} value={t}>{t}</option>)}
              </select>
              {result.ok && (
                <span className="ml-auto text-[11px] font-mono text-muted-foreground">
                  Detected: {result.detected}
                </span>
              )}
            </div>
          </div>

          {result.ok ? (
            <div className="bg-card/60 backdrop-blur border border-border rounded-2xl divide-y divide-border">
              {([
                ["Unix (seconds)", result.unixSeconds],
                ["Unix (milliseconds)", result.unixMillis],
                ["ISO 8601", result.iso],
                ["UTC", result.utc],
                [`Local (${tz})`, result.local],
                ["Relative", result.relative],
              ] as const).map(([label, value]) => (
                <button
                  key={label}
                  onClick={() => copy(value)}
                  className="w-full flex items-center justify-between gap-4 px-5 py-3 hover:bg-surface-muted/60 transition-colors text-left"
                >
                  <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground w-44 shrink-0">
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