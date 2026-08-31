import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { TextConverterShell } from "../components/TextConverterShell";
import {
  prettify,
  minify,
  validate,
  sortKeysDeep,
  escapeJsonString,
  unescapeJsonString,
  jsonStats,
  runJsonPath,
  stripJsonc,
} from "../lib/converters/json-format";

export const Route = createFileRoute("/json-format")({
  head: () => ({
    meta: [
      { title: "JSON Formatter & Validator — Pretty Print, Minify, Validate" },
      { name: "description", content: "Pretty-print, minify, and validate JSON. Tolerates comments and trailing commas. Local in your browser." },
      { property: "og:title", content: "JSON Formatter — Switchboard" },
      { property: "og:description", content: "Format, minify, validate JSON locally." },
      { property: "og:url", content: "https://switchboard.vexto.app/json-format" },
    ],
    links: [{ rel: "canonical", href: "https://switchboard.vexto.app/json-format" }],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: 'JSON Formatter & Validator',
        applicationCategory: "UtilitiesApplication",
        operatingSystem: "Browser",
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      }),
    }],
  }),
  component: Page,
});

const SAMPLE = `{
  // JSONC comments and trailing commas are OK
  "name": "switchboard",
  "tools": 32,
  "offline": true,
  "tags": ["local", "fast"],
  "owner": { "team": "platform", "since": 2025 }
}`;

type Mode = "pretty" | "min" | "sort" | "escape" | "unescape" | "jsonpath";

function Page() {
  const [mode, setMode] = useState<Mode>("pretty");
  const [indent, setIndent] = useState(2);
  const [jsonPath, setJsonPath] = useState("$..tags[*]");
  const [input, setInput] = useState(SAMPLE);

  const { output, error, info } = useMemo(() => {
    try {
      if (mode === "escape") {
        const out = escapeJsonString(input);
        return { output: out, error: null as string | null, info: `${out.length} chars` };
      }
      if (mode === "unescape") {
        const out = unescapeJsonString(input);
        return { output: out, error: null as string | null, info: `${out.length} chars` };
      }
      const v = validate(input);
      if (!v.ok) return { output: "", error: v.error + (v.line ? ` (line ${v.line}, col ${v.col})` : ""), info: null };
      const parsed = JSON.parse(stripJsonc(input)) as unknown;
      if (mode === "min") {
        const out = minify(input);
        return { output: out, error: null, info: `${out.length} chars` };
      }
      if (mode === "sort") {
        const out = JSON.stringify(sortKeysDeep(parsed), null, indent);
        const s = jsonStats(parsed);
        return { output: out, error: null, info: `${s.keys} keys · depth ${s.depth}` };
      }
      if (mode === "jsonpath") {
        const result = runJsonPath(parsed, jsonPath);
        const arr = Array.isArray(result) ? result : [result];
        const out = JSON.stringify(arr, null, indent);
        return { output: out, error: null, info: `${arr.length} match${arr.length === 1 ? "" : "es"}` };
      }
      const out = prettify(input, indent);
      const s = jsonStats(parsed);
      return { output: out, error: null, info: `${s.keys} keys · depth ${s.depth} · ${out.length} chars` };
    } catch (e) {
      return { output: "", error: e instanceof Error ? e.message : "Format error", info: null };
    }
  }, [input, mode, indent, jsonPath]);

  return (
    <TextConverterShell
      title="JSON Formatter & Validator"
      toolPath="/json-format"
      input={input}
      onInputChange={setInput}
      output={output}
      error={error}
      info={info}
      leftLabel={mode === "unescape" ? "Escaped String" : "JSON"}
      rightLabel={
        mode === "pretty" ? "Pretty"
          : mode === "min" ? "Minified"
          : mode === "sort" ? "Sorted"
          : mode === "escape" ? "JSON String"
          : mode === "unescape" ? "Decoded"
          : "JSONPath"
      }
      downloadName="formatted.json"
      downloadMime="application/json"
      fileAccept=".json,.jsonc,application/json"
      sample={SAMPLE}
      options={
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex gap-1 flex-wrap">
            {([
              ["pretty", "Pretty"],
              ["min", "Minify"],
              ["sort", "Sort keys"],
              ["jsonpath", "JSONPath"],
              ["escape", "Escape"],
              ["unescape", "Unescape"],
            ] as const).map(([m, label]) => (
              <button key={m} onClick={() => setMode(m)} className={`px-2.5 py-1 text-[11px] font-semibold rounded-md transition-colors ${m === mode ? "bg-brand text-brand-foreground" : "bg-surface-muted text-muted-foreground hover:text-foreground"}`}>
                {label}
              </button>
            ))}
          </div>
          {(mode === "pretty" || mode === "sort" || mode === "jsonpath") && (
            <label className="flex items-center gap-2 text-xs">
              <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Indent</span>
              <input aria-label="Indent width" type="number" min={0} max={8} value={indent} onChange={(e) => setIndent(Number(e.target.value))} className="w-14 px-2 py-1 font-mono bg-transparent border border-border rounded-md outline-none focus:border-brand" />
            </label>
          )}
          {mode === "jsonpath" && (
            <label className="flex items-center gap-2 text-xs flex-1 min-w-[200px]">
              <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Path</span>
              <input aria-label="JSONPath query" value={jsonPath} onChange={(e) => setJsonPath(e.target.value)} spellCheck={false} placeholder="$..items[*].name" className="flex-1 px-2 py-1 font-mono bg-transparent border border-border rounded-md outline-none focus:border-brand" />
            </label>
          )}
        </div>
      }
    />
  );
}