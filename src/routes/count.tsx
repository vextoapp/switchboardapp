import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { ConverterHeader } from "../components/ConverterHeader";
import { countText } from "../lib/converters/count";

export const Route = createFileRoute("/count")({
  head: () => ({
    meta: [
      { title: "Word & Character Counter — Reading Time, Lines, Sentences" },
      { name: "description", content: "Count characters, words, lines, sentences, paragraphs, plus reading and speaking time. Local, instant, no upload." },
      { property: "og:title", content: "Word Counter — Switchboard" },
      { property: "og:description", content: "Words, chars, lines, sentences, paragraphs, reading time." },
      { property: "og:url", content: "https://switchboard.vexto.app/count" },
    ],
    links: [{ rel: "canonical", href: "https://switchboard.vexto.app/count" }],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: 'Word & Character Counter',
        applicationCategory: "UtilitiesApplication",
        operatingSystem: "Browser",
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      }),
    }],
  }),
  component: Page,
});

function fmtTime(min: number): string {
  if (!min || !isFinite(min)) return "0s";
  const totalSec = Math.round(min * 60);
  if (totalSec < 60) return `${totalSec}s`;
  const m = Math.floor(totalSec / 60);
  const s = totalSec % 60;
  return s ? `${m}m ${s}s` : `${m}m`;
}

function Page() {
  const [input, setInput] = useState("");
  const stats = useMemo(() => countText(input), [input]);

  const cards: { label: string; value: string | number }[] = [
    { label: "Characters", value: stats.chars.toLocaleString() },
    { label: "Chars (no spaces)", value: stats.charsNoSpaces.toLocaleString() },
    { label: "Words", value: stats.words.toLocaleString() },
    { label: "Sentences", value: stats.sentences.toLocaleString() },
    { label: "Paragraphs", value: stats.paragraphs.toLocaleString() },
    { label: "Lines", value: stats.lines.toLocaleString() },
    { label: "Reading time", value: fmtTime(stats.readingMinutes) },
    { label: "Speaking time", value: fmtTime(stats.speakingMinutes) },
  ];

  return (
    <>
      <ConverterHeader
        toolPath="/count" title="Word & Character Counter" />
      <div className="flex-1 overflow-y-auto p-8">
        <div className="max-w-5xl mx-auto space-y-6">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {cards.map((c) => (
              <div key={c.label} className="bg-card/60 backdrop-blur border border-border rounded-xl p-4">
                <div className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-1">{c.label}</div>
                <div className="font-mono text-2xl font-semibold tabular-nums">{c.value}</div>
              </div>
            ))}
          </div>
          <div className="bg-card/60 backdrop-blur border border-border rounded-2xl overflow-hidden">
            <div className="px-4 py-2.5 border-b border-border bg-surface-muted/50">
              <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Paste or type text</span>
            </div>
            <textarea aria-label="Text to analyze" value={input} onChange={(e) => setInput(e.target.value)} spellCheck={false} placeholder="Start typing or paste your text here…" className="w-full p-4 text-sm bg-transparent outline-none resize-none min-h-[40vh] leading-relaxed" />
          </div>
        </div>
      </div>
    </>
  );
}