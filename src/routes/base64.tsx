import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { TextConverterShell } from "../components/TextConverterShell";
import { encodeBase64Text, decodeBase64Text } from "../lib/converters/base64";

export const Route = createFileRoute("/base64")({
  head: () => ({
    meta: [
      { title: "Base64 Encoder & Decoder | Switchboard" },
      { name: "description", content: "Encode and decode Base64 text in your browser. Fast, private, offline." },
      { property: "og:title", content: "Base64 Encoder / Decoder | Switchboard" },
      { property: "og:description", content: "Local Base64 encoder & decoder. No upload." },
      { property: "og:url", content: "https://switchboard.vexto.app/base64" },
    ],
    links: [{ rel: "canonical", href: "https://switchboard.vexto.app/base64" }],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: 'Base64 Encoder & Decoder',
        applicationCategory: "UtilitiesApplication",
        operatingSystem: "Browser",
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      }),
    }],
  }),
  component: Page,
});

const SAMPLE = "Hello, Switchboard!";

function Page() {
  const [dir, setDir] = useState<"enc" | "dec">("enc");
  const [input, setInput] = useState(SAMPLE);

  const { output, error } = useMemo(() => {
    try {
      return {
        output: dir === "enc" ? encodeBase64Text(input) : decodeBase64Text(input),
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
      title="Base64 ↔ Text"
      toolPath="/base64"
      input={input}
      onInputChange={setInput}
      output={output}
      error={error}
      leftLabel={dir === "enc" ? "Plain Text" : "Base64"}
      rightLabel={dir === "enc" ? "Base64" : "Plain Text"}
      downloadName={dir === "enc" ? "encoded.txt" : "decoded.txt"}
      fileAccept=".txt,text/*"
      onSwap={swap}
      sample={SAMPLE}
    />
  );
}