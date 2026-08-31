import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { ConverterHeader } from "../components/ConverterHeader";
import { runRegex, highlightMatches } from "../lib/converters/regex";

export const Route = createFileRoute("/regex")({
  head: () => ({
    meta: [
      { title: "Regex Tester — Live Match Highlighting" },
      { name: "description", content: "Test regular expressions with live match highlighting and capture-group inspection. Runs in your browser." },
      { property: "og:title", content: "Regex Tester — Switchboard" },
      { property: "og:description", content: "Live regex tester with capture groups." },
      { property: "og:url", content: "https://switchboard.vexto.app/regex" },
    ],
    links: [{ rel: "canonical", href: "https://switchboard.vexto.app/regex" }],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: 'Regex Tester',
        applicationCategory: "UtilitiesApplication",
        operatingSystem: "Browser",
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      }),
    }],
  }),
  component: Page,
});

const FLAGS = ["g", "i", "m", "s", "u", "y"];

function Page() {
  const [pattern, setPattern] = useState("\\b(\\w+)@(\\w+\\.\\w+)\\b");
  const [flags, setFlags] = useState("gi");
  const [text, setText] = useState("Send mail to ada@example.com or grace@hopper.org for details.");

  const result = useMemo(() => runRegex(pattern, flags, text), [pattern, flags, text]);
  const parts = result.ok ? highlightMatches(text, result.matches) : [];

  const toggleFlag = (f: string) => {
    setFlags((cur) => cur.includes(f) ? cur.replace(f, "") : cur + f);
  };

  return (
    <>
      <ConverterHeader
        toolPath="/regex" title="Regex Tester" />
      <div className="flex-1 overflow-y-auto p-8">
        <div className="max-w-5xl mx-auto space-y-4">
          <div className="bg-card/60 backdrop-blur border border-border rounded-2xl p-5 space-y-3">
            <div className="flex items-center gap-2 font-mono text-sm">
              <span className="text-muted-foreground">/</span>
              <input aria-label="Regular expression pattern" value={pattern} onChange={(e) => setPattern(e.target.value)} className="flex-1 bg-transparent outline-none text-base" spellCheck={false} />
              <span className="text-muted-foreground">/</span>
              <input aria-label="Regular expression flags" value={flags} onChange={(e) => setFlags(e.target.value)} className="w-16 bg-transparent outline-none text-base" />
            </div>
            <div className="flex flex-wrap gap-1">
              {FLAGS.map((f) => (
                <button key={f} onClick={() => toggleFlag(f)} className={`size-7 text-xs font-mono font-bold rounded-md ${flags.includes(f) ? "bg-brand text-brand-foreground" : "bg-surface-muted text-muted-foreground hover:text-foreground"}`}>{f}</button>
              ))}
              <span className="ml-auto text-[11px] font-mono text-muted-foreground self-center">
                {result.ok ? `${result.matches.length} match${result.matches.length === 1 ? "" : "es"}` : <span className="text-destructive">{result.error}</span>}
              </span>
            </div>
          </div>

          <div className="bg-card/60 backdrop-blur border border-border rounded-2xl overflow-hidden">
            <div className="px-4 py-2.5 border-b border-border bg-surface-muted/50">
              <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Test String</span>
            </div>
            <textarea aria-label="Test text" value={text} onChange={(e) => setText(e.target.value)} spellCheck={false} className="w-full p-4 font-mono text-[13px] bg-transparent outline-none resize-none min-h-[180px] leading-relaxed" />
            <div className="p-4 border-t border-border font-mono text-[13px] leading-relaxed whitespace-pre-wrap break-words">
              {parts.map((p, i) =>
                p.match ? (
                  <mark key={i} className="bg-brand/30 text-foreground rounded px-0.5">{p.text}</mark>
                ) : (
                  <span key={i}>{p.text}</span>
                )
              )}
            </div>
          </div>

          {result.ok && result.matches.length > 0 && (
            <div className="bg-card/60 backdrop-blur border border-border rounded-2xl overflow-hidden">
              <div className="px-4 py-2.5 border-b border-border bg-surface-muted/50">
                <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Matches & Groups</span>
              </div>
              <div className="divide-y divide-border max-h-[40vh] overflow-y-auto">
                {result.matches.map((m, i) => (
                  <div key={i} className="px-4 py-2 text-xs font-mono">
                    <div className="flex gap-4">
                      <span className="text-muted-foreground w-12 shrink-0">#{i + 1}</span>
                      <code className="text-brand">{m.match}</code>
                      <span className="text-muted-foreground ml-auto">@ {m.index}</span>
                    </div>
                    {m.groups.length > 0 && (
                      <div className="mt-1 ml-12 space-y-0.5">
                        {m.groups.map((g, j) => (
                          <div key={j}><span className="text-muted-foreground">${j + 1}:</span> <code>{g}</code></div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}