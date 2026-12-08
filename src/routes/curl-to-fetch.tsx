import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { TextConverterShell } from "../components/TextConverterShell";
import { curlToFetch } from "../lib/converters/curl-to-fetch";

export const Route = createFileRoute("/curl-to-fetch")({
  head: () => ({
    meta: [
      { title: "cURL → fetch | Switchboard" },
      { name: "description", content: "Convert a curl command to a JavaScript fetch() snippet, in your browser." },
      { property: "og:title", content: "cURL → fetch | Switchboard" },
      { property: "og:description", content: "Paste curl, get fetch()." },
      { property: "og:url", content: "https://switchboard.vexto.app/curl-to-fetch" },
    ],
    links: [{ rel: "canonical", href: "https://switchboard.vexto.app/curl-to-fetch" }],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: 'cURL → fetch',
        applicationCategory: "UtilitiesApplication",
        operatingSystem: "Browser",
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      }),
    }],
  }),
  component: Page,
});

const DEFAULT_CURL = `curl -X POST https://api.example.com/users \\\n  -H "Content-Type: application/json" \\\n  -H "Authorization: Bearer TOKEN" \\\n  -d '{"name":"Ada","role":"engineer"}'`;

function Page() {
  const [input, setInput] = useState(DEFAULT_CURL);

  const { output, error } = useMemo(() => {
    try {
      return { output: curlToFetch(input), error: null as string | null };
    } catch (e) {
      return { output: "", error: e instanceof Error ? e.message : "Parse error" };
    }
  }, [input]);

  return (
    <TextConverterShell
      title="cURL → fetch"
      toolPath="/curl-to-fetch"
      input={input}
      onInputChange={setInput}
      output={output}
      error={error}
      leftLabel="cURL"
      rightLabel="JavaScript"
      downloadName="request.js"
      downloadMime="text/javascript"
      placeholder="Paste a curl command…"
      sample={DEFAULT_CURL}
    />
  );
}