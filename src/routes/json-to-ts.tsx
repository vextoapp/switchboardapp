import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { TextConverterShell } from "../components/TextConverterShell";
import { jsonToTypeScript } from "../lib/converters/json-to-ts";
import { useLocalStorageState } from "../hooks/useLocalStorageState";

export const Route = createFileRoute("/json-to-ts")({
  head: () => ({
    meta: [
      { title: "JSON → TypeScript | Switchboard" },
      { name: "description", content: "Generate TypeScript interfaces from JSON in your browser." },
      { property: "og:title", content: "JSON → TypeScript | Switchboard" },
      { property: "og:description", content: "Local JSON to TypeScript types generator." },
      { property: "og:url", content: "https://switchboard.vexto.app/json-to-ts" },
    ],
    links: [{ rel: "canonical", href: "https://switchboard.vexto.app/json-to-ts" }],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: 'JSON → TypeScript',
        applicationCategory: "UtilitiesApplication",
        operatingSystem: "Browser",
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      }),
    }],
  }),
  component: Page,
});

const DEFAULT_JSON = `{\n  "id": 1,\n  "title": "Hello",\n  "tags": ["a", "b"],\n  "author": { "name": "Ada", "active": true }\n}\n`;

function Page() {
  const [input, setInput] = useState(DEFAULT_JSON);
  const [topLevelName, setTopLevelName] = useLocalStorageState("sb.j2ts.name", "Root");
  const [output, setOutput] = useState("");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    setError(null);
    jsonToTypeScript(input, topLevelName || "Root")
      .then((ts) => {
        if (!cancelled) setOutput(ts);
      })
      .catch((e: unknown) => {
        if (!cancelled) {
          setOutput("");
          setError(e instanceof Error ? e.message : "Conversion error");
        }
      });
    return () => {
      cancelled = true;
    };
  }, [input, topLevelName]);

  return (
    <TextConverterShell
      title="JSON → TypeScript"
      toolPath="/json-to-ts"
      input={input}
      onInputChange={setInput}
      output={output}
      error={error}
      leftLabel="JSON"
      rightLabel="TypeScript"
      downloadName="types.ts"
      downloadMime="text/typescript"
      fileAccept=".json,application/json"
      sample={DEFAULT_JSON}
      options={
        <label className="flex items-center gap-2">
          <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
            Root name
          </span>
          <input
            type="text"
            value={topLevelName}
            onChange={(e) => setTopLevelName(e.target.value)}
            className="bg-surface-muted px-2 py-1 rounded text-foreground font-mono w-32"
          />
        </label>
      }
    />
  );
}