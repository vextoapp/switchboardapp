import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { TextConverterShell } from "../components/TextConverterShell";
import { encodeUrl, decodeUrl } from "../lib/converters/url-encode";

export const Route = createFileRoute("/url-encode")({
  head: () => ({
    meta: [
      { title: "URL Encoder & Decoder — Switchboard" },
      { name: "description", content: "Encode and decode URL components in your browser. Local, offline, no upload." },
      { property: "og:title", content: "URL Encoder / Decoder — Switchboard" },
      { property: "og:description", content: "Local URL component encoder & decoder." },
      { property: "og:url", content: "https://switchboard.vexto.app/url-encode" },
    ],
    links: [{ rel: "canonical", href: "https://switchboard.vexto.app/url-encode" }],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: 'URL Encoder & Decoder',
        applicationCategory: "UtilitiesApplication",
        operatingSystem: "Browser",
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      }),
    }],
  }),
  component: Page,
});

const SAMPLE = "hello world & friends?name=ada";

function Page() {
  const [dir, setDir] = useState<"enc" | "dec">("enc");
  const [input, setInput] = useState(SAMPLE);

  const { output, error } = useMemo(() => {
    try {
      return {
        output: dir === "enc" ? encodeUrl(input) : decodeUrl(input),
        error: null as string | null,
      };
    } catch (e) {
      return { output: "", error: e instanceof Error ? e.message : "Decode error" };
    }
  }, [input, dir]);

  const swap = () => {
    setDir((d) => (d === "enc" ? "dec" : "enc"));
    if (output) setInput(output);
  };

  return (
    <TextConverterShell
      title="URL Encoder ↔ Decoder"
      toolPath="/url-encode"
      input={input}
      onInputChange={setInput}
      output={output}
      error={error}
      leftLabel={dir === "enc" ? "Raw" : "Encoded"}
      rightLabel={dir === "enc" ? "Encoded" : "Raw"}
      downloadName="url.txt"
      onSwap={swap}
      sample={SAMPLE}
    />
  );
}