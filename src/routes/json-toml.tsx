import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { TextConverterShell } from "../components/TextConverterShell";
import { jsonToToml, tomlToJson } from "../lib/converters/json-toml";

export const Route = createFileRoute("/json-toml")({
  head: () => ({
    meta: [
      { title: "JSON ↔ TOML | Switchboard" },
      { name: "description", content: "Convert between JSON and TOML config in your browser." },
      { property: "og:title", content: "JSON ↔ TOML | Switchboard" },
      { property: "og:description", content: "Local JSON / TOML converter." },
      { property: "og:url", content: "https://switchboard.vexto.app/json-toml" },
    ],
    links: [{ rel: "canonical", href: "https://switchboard.vexto.app/json-toml" }],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: 'JSON ↔ TOML',
        applicationCategory: "UtilitiesApplication",
        operatingSystem: "Browser",
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      }),
    }],
  }),
  component: Page,
});

const DEFAULT_JSON = `{\n  "title": "Switchboard",\n  "owner": { "name": "you" },\n  "ports": [8000, 8001]\n}\n`;

function Page() {
  const [dir, setDir] = useState<"j2t" | "t2j">("j2t");
  const [input, setInput] = useState(DEFAULT_JSON);

  const { output, error } = useMemo(() => {
    try {
      return {
        output: dir === "j2t" ? jsonToToml(input) : tomlToJson(input),
        error: null as string | null,
      };
    } catch (e) {
      return { output: "", error: e instanceof Error ? e.message : "Parse error" };
    }
  }, [input, dir]);

  const swap = () => {
    setDir((d) => (d === "j2t" ? "t2j" : "j2t"));
    if (output) setInput(output);
  };

  return (
    <TextConverterShell
      title="JSON ↔ TOML"
      toolPath="/json-toml"
      input={input}
      onInputChange={setInput}
      output={output}
      error={error}
      leftLabel={dir === "j2t" ? "JSON" : "TOML"}
      rightLabel={dir === "j2t" ? "TOML" : "JSON"}
      downloadName={dir === "j2t" ? "data.toml" : "data.json"}
      downloadMime={dir === "j2t" ? "application/toml" : "application/json"}
      fileAccept=".json,.toml,application/json,application/toml"
      onSwap={swap}
      sample={DEFAULT_JSON}
      onLoadFile={(f) => {
        setDir(f.name.toLowerCase().endsWith(".json") ? "j2t" : "t2j");
      }}
    />
  );
}