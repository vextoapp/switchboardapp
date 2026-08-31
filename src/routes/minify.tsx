import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { TextConverterShell } from "../components/TextConverterShell";
import { minify, type MinifyMode } from "../lib/converters/minify";
import { formatBytes } from "../lib/format";

export const Route = createFileRoute("/minify")({
  head: () => ({
    meta: [
      { title: "Minifier — JavaScript, CSS, and HTML" },
      { name: "description", content: "Minify JavaScript with Terser, CSS with CSSO, and HTML with html-minifier-terser. Runs entirely in your browser." },
      { property: "og:title", content: "Minifier — Switchboard" },
      { property: "og:description", content: "Local JS / CSS / HTML minification with size savings." },
      { property: "og:url", content: "https://switchboard.vexto.app/minify" },
    ],
    links: [{ rel: "canonical", href: "https://switchboard.vexto.app/minify" }],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: 'Minifier',
        applicationCategory: "UtilitiesApplication",
        operatingSystem: "Browser",
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      }),
    }],
  }),
  component: Page,
});

const SAMPLES: Record<MinifyMode, string> = {
  js: `function greet(name) {\n  // say hello\n  const message = "Hello, " + name + "!";\n  console.log(message);\n  return message;\n}\n\ngreet("World");`,
  css: `.button {\n  padding: 12px 24px;\n  background-color: #3b82f6;\n  color: #ffffff;\n  border-radius: 8px;\n  /* hover state */\n  transition: background-color 0.2s ease;\n}\n\n.button:hover {\n  background-color: #2563eb;\n}`,
  html: `<!DOCTYPE html>\n<html>\n  <head>\n    <title>Hello</title>\n  </head>\n  <body>\n    <!-- main -->\n    <h1>Hello, world!</h1>\n  </body>\n</html>`,
};

function Page() {
  const [mode, setMode] = useState<MinifyMode>("js");
  const [input, setInput] = useState(SAMPLES.js);
  const [output, setOutput] = useState("");
  const [info, setInfo] = useState("");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const r = await minify(input, mode);
        if (cancelled) return;
        setOutput(r.output);
        setError(null);
        setInfo(`${formatBytes(r.inputBytes)} → ${formatBytes(r.outputBytes)} · saved ${(r.ratio * 100).toFixed(1)}%`);
      } catch (e) {
        if (cancelled) return;
        setError((e as Error).message);
        setOutput("");
        setInfo("");
      }
    })();
    return () => { cancelled = true; };
  }, [input, mode]);

  return (
    <TextConverterShell
      title="Minifier"
      toolPath="/minify"
      input={input}
      onInputChange={setInput}
      output={output}
      error={error}
      leftLabel={mode.toUpperCase()}
      rightLabel="Minified"
      downloadName={`min.${mode === "html" ? "html" : mode}`}
      downloadMime={mode === "css" ? "text/css" : mode === "js" ? "application/javascript" : "text/html"}
      fileAccept={mode === "css" ? ".css" : mode === "js" ? ".js,.mjs" : ".html,.htm"}
      info={info}
      sample={SAMPLES[mode]}
      options={
        <div className="flex items-center gap-1 p-0.5 bg-surface-muted/40 border border-border rounded-md">
          {(["js", "css", "html"] as const).map((m) => (
            <button
              key={m}
              onClick={() => { setMode(m); setInput(SAMPLES[m]); }}
              className={`px-3 py-1 rounded text-[11px] font-semibold uppercase tracking-wider transition-colors ${mode === m ? "bg-brand text-brand-foreground" : "text-muted-foreground hover:text-foreground"}`}
            >
              {m}
            </button>
          ))}
        </div>
      }
    />
  );
}