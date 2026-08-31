import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { TextConverterShell } from "../components/TextConverterShell";
import { jsonToYaml, yamlToJson } from "../lib/converters/json-yaml";

export const Route = createFileRoute("/json-yaml")({
  head: () => ({
    meta: [
      { title: "JSON ↔ YAML — Switchboard" },
      { name: "description", content: "Convert between JSON and YAML in your browser. Two-way, structure-preserving." },
      { property: "og:title", content: "JSON ↔ YAML — Switchboard" },
      { property: "og:description", content: "Local JSON / YAML converter." },
      { property: "og:url", content: "https://switchboard.vexto.app/json-yaml" },
    ],
    links: [{ rel: "canonical", href: "https://switchboard.vexto.app/json-yaml" }],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: 'JSON ↔ YAML',
        applicationCategory: "UtilitiesApplication",
        operatingSystem: "Browser",
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      }),
    }],
  }),
  component: Page,
});

const DEFAULT_JSON = `{\n  "name": "switchboard",\n  "features": ["offline", "private"],\n  "active": true\n}\n`;

function Page() {
  const [dir, setDir] = useState<"j2y" | "y2j">("j2y");
  const [input, setInput] = useState(DEFAULT_JSON);

  const { output, error } = useMemo(() => {
    try {
      return {
        output: dir === "j2y" ? jsonToYaml(input) : yamlToJson(input),
        error: null as string | null,
      };
    } catch (e) {
      return { output: "", error: e instanceof Error ? e.message : "Parse error" };
    }
  }, [input, dir]);

  const swap = () => {
    setDir((d) => (d === "j2y" ? "y2j" : "j2y"));
    if (output) setInput(output);
  };

  return (
    <TextConverterShell
      title="JSON ↔ YAML"
      toolPath="/json-yaml"
      input={input}
      onInputChange={setInput}
      output={output}
      error={error}
      leftLabel={dir === "j2y" ? "JSON" : "YAML"}
      rightLabel={dir === "j2y" ? "YAML" : "JSON"}
      downloadName={dir === "j2y" ? "data.yaml" : "data.json"}
      downloadMime={dir === "j2y" ? "text/yaml" : "application/json"}
      fileAccept=".json,.yaml,.yml,application/json,text/yaml"
      onSwap={swap}
      sample={DEFAULT_JSON}
      onLoadFile={(f) => {
        const name = f.name.toLowerCase();
        setDir(name.endsWith(".json") ? "j2y" : "y2j");
      }}
    />
  );
}