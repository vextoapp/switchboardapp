import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { TextConverterShell } from "../components/TextConverterShell";
import { hashText, hashFile, type HashAlgo } from "../lib/converters/hash";
import { addRecent } from "../lib/recents";

const ALGOS: HashAlgo[] = ["MD5", "SHA-1", "SHA-256", "SHA-384", "SHA-512"];

export const Route = createFileRoute("/hash")({
  head: () => ({
    meta: [
      { title: "Hash Generator (MD5, SHA-1, SHA-256, SHA-512) — Switchboard" },
      { name: "description", content: "Generate MD5, SHA-1, SHA-256, SHA-384, and SHA-512 hashes from text or files — all in your browser." },
      { property: "og:title", content: "Hash Generator — Switchboard" },
      { property: "og:description", content: "Local hash generator. Text or file, MD5 through SHA-512." },
      { property: "og:url", content: "https://switchboard.vexto.app/hash" },
    ],
    links: [{ rel: "canonical", href: "https://switchboard.vexto.app/hash" }],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: 'Hash Generator (MD5, SHA-1, SHA-256, SHA-512)',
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
  const [algo, setAlgo] = useState<HashAlgo>("SHA-256");
  const [input, setInput] = useState(SAMPLE);
  const [output, setOutput] = useState("");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    hashText(input, algo)
      .then((h) => { if (!cancelled) { setOutput(h); setError(null); } })
      .catch((e) => { if (!cancelled) { setOutput(""); setError(e?.message ?? "Hash error"); } });
    return () => { cancelled = true; };
  }, [input, algo]);

  return (
    <TextConverterShell
      title="Hash Generator"
      toolPath="/hash"
      input={input}
      onInputChange={setInput}
      output={output}
      error={error}
      info={`${algo} · ${output.length * 4} bits`}
      leftLabel="Text"
      rightLabel={algo}
      downloadName={`hash-${algo.toLowerCase()}.txt`}
      fileAccept="*/*"
      sample={SAMPLE}
      onLoadFile={async (f) => {
        try {
          const h = await hashFile(f, algo);
          setInput(`[file: ${f.name}]`);
          setOutput(h);
          setError(null);
          addRecent({ name: f.name, size: f.size, tool: "/hash" });
        } catch (e) {
          setError(e instanceof Error ? e.message : "Hash error");
        }
      }}
      options={
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Algorithm</span>
          {ALGOS.map((a) => (
            <button
              key={a}
              onClick={() => setAlgo(a)}
              className={`px-2 py-1 text-[11px] font-semibold rounded-md transition-colors ${
                a === algo
                  ? "bg-brand text-brand-foreground"
                  : "bg-surface-muted text-muted-foreground hover:text-foreground"
              }`}
            >
              {a}
            </button>
          ))}
        </div>
      }
    />
  );
}