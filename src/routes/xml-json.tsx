import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { TextConverterShell } from "../components/TextConverterShell";
import { xmlToJson, jsonToXml } from "../lib/converters/xml-json";
import { useLocalStorageState } from "../hooks/useLocalStorageState";

export const Route = createFileRoute("/xml-json")({
  head: () => ({
    meta: [
      { title: "XML ↔ JSON — Switchboard" },
      { name: "description", content: "Convert between XML and JSON in your browser." },
      { property: "og:title", content: "XML ↔ JSON — Switchboard" },
      { property: "og:description", content: "Local XML / JSON converter." },
      { property: "og:url", content: "https://switchboard.vexto.app/xml-json" },
    ],
    links: [{ rel: "canonical", href: "https://switchboard.vexto.app/xml-json" }],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: 'XML ↔ JSON',
        applicationCategory: "UtilitiesApplication",
        operatingSystem: "Browser",
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      }),
    }],
  }),
  component: Page,
});

const DEFAULT_XML = `<library>\n  <book id="1">\n    <title>Dune</title>\n    <author>Herbert</author>\n  </book>\n  <book id="2">\n    <title>Foundation</title>\n    <author>Asimov</author>\n  </book>\n</library>\n`;

function Page() {
  const [dir, setDir] = useState<"x2j" | "j2x">("x2j");
  const [input, setInput] = useState(DEFAULT_XML);
  const [attrPrefix, setAttrPrefix] = useLocalStorageState("sb.xml.attrPrefix", "@_");
  const [preserveAttrs, setPreserveAttrs] = useLocalStorageState("sb.xml.preserveAttrs", true);

  const { output, error } = useMemo(() => {
    try {
      const opts = { attrPrefix, preserveAttrs };
      return {
        output: dir === "x2j" ? xmlToJson(input, opts) : jsonToXml(input, opts),
        error: null as string | null,
      };
    } catch (e) {
      return { output: "", error: e instanceof Error ? e.message : "Parse error" };
    }
  }, [input, dir, attrPrefix, preserveAttrs]);

  const swap = () => {
    setDir((d) => (d === "x2j" ? "j2x" : "x2j"));
    if (output) setInput(output);
  };

  return (
    <TextConverterShell
      title="XML ↔ JSON"
      toolPath="/xml-json"
      input={input}
      onInputChange={setInput}
      output={output}
      error={error}
      leftLabel={dir === "x2j" ? "XML" : "JSON"}
      rightLabel={dir === "x2j" ? "JSON" : "XML"}
      downloadName={dir === "x2j" ? "data.json" : "data.xml"}
      downloadMime={dir === "x2j" ? "application/json" : "application/xml"}
      fileAccept=".xml,.json,application/xml,text/xml,application/json"
      onSwap={swap}
      sample={DEFAULT_XML}
      onLoadFile={(f) => {
        setDir(f.name.toLowerCase().endsWith(".json") ? "j2x" : "x2j");
      }}
      options={
        <>
          <label className="flex items-center gap-2">
            <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
              Preserve attrs
            </span>
            <input
              type="checkbox"
              checked={preserveAttrs}
              onChange={(e) => setPreserveAttrs(e.target.checked)}
              className="accent-[var(--brand)]"
            />
          </label>
          <label className="flex items-center gap-2">
            <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
              Attr prefix
            </span>
            <input
              type="text"
              value={attrPrefix}
              onChange={(e) => setAttrPrefix(e.target.value)}
              className="bg-surface-muted px-2 py-1 rounded text-foreground font-mono w-16"
            />
          </label>
        </>
      }
    />
  );
}