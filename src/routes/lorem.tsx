import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Copy, RefreshCw } from "lucide-react";
import { ConverterHeader } from "../components/ConverterHeader";
import { generate, type LoremFlavor } from "../lib/converters/lorem";
import { converted } from "@/lib/lighthouse";

export const Route = createFileRoute("/lorem")({
  head: () => ({
    meta: [
      { title: "Lorem Ipsum Generator: Paragraphs, Sentences, Words" },
      { name: "description", content: "Generate Lorem Ipsum, Hipster, Pirate, or Tech-jargon placeholder text in paragraphs, sentences, or words." },
      { property: "og:title", content: "Lorem Ipsum Generator | Switchboard" },
      { property: "og:description", content: "Lorem, Hipster, Pirate, Tech placeholder text." },
      { property: "og:url", content: "https://switchboard.vexto.app/lorem" },
    ],
    links: [{ rel: "canonical", href: "https://switchboard.vexto.app/lorem" }],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: 'Lorem Ipsum Generator',
        applicationCategory: "UtilitiesApplication",
        operatingSystem: "Browser",
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      }),
    }],
  }),
  component: Page,
});

const FLAVORS: { id: LoremFlavor; label: string }[] = [
  { id: "lorem", label: "Lorem Ipsum" },
  { id: "hipster", label: "Hipster" },
  { id: "pirate", label: "Pirate" },
  { id: "tech", label: "Tech Jargon" },
];

function Page() {
  const [flavor, setFlavor] = useState<LoremFlavor>("lorem");
  const [unit, setUnit] = useState<"paragraphs" | "sentences" | "words">("paragraphs");
  const [count, setCount] = useState(3);
  const [output, setOutput] = useState("");

  useEffect(() => {
    setOutput(generate(flavor, unit, count));
  }, [flavor, unit, count]);

  const regen = () => setOutput(generate(flavor, unit, count));
  const copy = async () => { await navigator.clipboard.writeText(output); converted(); toast.success("Copied"); };

  return (
    <>
      <ConverterHeader
        toolPath="/lorem"
        title="Lorem Ipsum Generator"
        actions={
          <div className="flex items-center gap-2">
            <button onClick={copy} className="flex items-center gap-2 px-3 py-1.5 text-xs font-semibold rounded-md hover:bg-surface-muted transition-colors"><Copy className="size-3.5" /> Copy</button>
            <button onClick={regen} className="flex items-center gap-2 px-3 py-1.5 text-xs font-semibold rounded-md bg-brand text-brand-foreground hover:opacity-90"><RefreshCw className="size-3.5" /> Regenerate</button>
          </div>
        }
      />
      <div className="flex-1 overflow-y-auto p-8">
        <div className="max-w-4xl mx-auto space-y-4">
          <div className="flex flex-wrap items-center gap-4 px-4 py-3 bg-card/60 backdrop-blur border border-border rounded-xl">
            <div className="flex gap-1">
              {FLAVORS.map((f) => (
                <button key={f.id} onClick={() => setFlavor(f.id)} className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors ${f.id === flavor ? "bg-brand-soft text-brand" : "text-muted-foreground hover:text-foreground"}`}>{f.label}</button>
              ))}
            </div>
            <div className="ml-auto flex items-center gap-3 text-xs">
              <label className="flex items-center gap-2">
                <input aria-label="Amount to generate" type="number" min={1} max={100} value={count} onChange={(e) => setCount(Math.max(1, Math.min(100, Number(e.target.value) || 1)))} className="w-16 px-2 py-1 font-mono bg-transparent border border-border rounded-md outline-none focus:border-brand" />
                <select aria-label="Unit" value={unit} onChange={(e) => setUnit(e.target.value as "paragraphs")} className="px-2 py-1 text-xs font-mono bg-transparent border border-border rounded-md outline-none focus:border-brand">
                  <option value="paragraphs">paragraphs</option>
                  <option value="sentences">sentences</option>
                  <option value="words">words</option>
                </select>
              </label>
            </div>
          </div>

          <div className="bg-card/60 backdrop-blur border border-border rounded-2xl p-6 leading-relaxed whitespace-pre-wrap text-sm">
            {output}
          </div>
        </div>
      </div>
    </>
  );
}