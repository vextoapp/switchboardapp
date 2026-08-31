import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { TextConverterShell } from "../components/TextConverterShell";
import { decodeJwt, verifyHs256 } from "../lib/converters/jwt";

export const Route = createFileRoute("/jwt")({
  head: () => ({
    meta: [
      { title: "JWT Decoder — Switchboard" },
      { name: "description", content: "Decode and inspect JSON Web Tokens. Verify HS256 signatures — 100% in your browser." },
      { property: "og:title", content: "JWT Decoder — Switchboard" },
      { property: "og:description", content: "Local JWT decoder & HS256 verifier." },
      { property: "og:url", content: "https://switchboard.vexto.app/jwt" },
    ],
    links: [{ rel: "canonical", href: "https://switchboard.vexto.app/jwt" }],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: 'JWT Decoder',
        applicationCategory: "UtilitiesApplication",
        operatingSystem: "Browser",
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      }),
    }],
  }),
  component: Page,
});

const SAMPLE =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9." +
  "eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ." +
  "SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c";

function Page() {
  const [input, setInput] = useState(SAMPLE);
  const [secret, setSecret] = useState("");
  const [verify, setVerify] = useState<null | boolean>(null);

  const { output, error, exp } = useMemo(() => {
    try {
      const dec = decodeJwt(input);
      const exp = typeof dec.payload.exp === "number"
        ? new Date(dec.payload.exp * 1000).toUTCString()
        : null;
      return {
        output: `// Header\n${JSON.stringify(dec.header, null, 2)}\n\n// Payload\n${JSON.stringify(dec.payload, null, 2)}\n\n// Signature\n${dec.signature}`,
        error: null as string | null,
        exp,
      };
    } catch (e) {
      return { output: "", error: e instanceof Error ? e.message : "Decode error", exp: null };
    }
  }, [input]);

  const doVerify = async () => {
    try {
      const ok = await verifyHs256(input, secret);
      setVerify(ok);
    } catch {
      setVerify(false);
    }
  };

  return (
    <TextConverterShell
      title="JWT Decoder"
      toolPath="/jwt"
      input={input}
      onInputChange={(v) => { setInput(v); setVerify(null); }}
      output={output}
      error={error}
      info={exp ? `exp: ${exp}` : null}
      leftLabel="JWT Token"
      rightLabel="Decoded"
      downloadName="jwt-decoded.txt"
      fileAccept=".txt,.jwt,text/*"
      sample={SAMPLE}
      options={
        <div className="flex items-center gap-2 flex-1">
          <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">HS256 Secret</span>
          <input
            type="text"
            value={secret}
            onChange={(e) => { setSecret(e.target.value); setVerify(null); }}
            aria-label="Signing secret"
            placeholder="Optional — verify signature"
            className="flex-1 max-w-xs px-2 py-1 text-xs font-mono bg-transparent border border-border rounded-md outline-none focus:border-brand"
          />
          <button
            onClick={doVerify}
            disabled={!secret}
            className="px-3 py-1 text-xs font-semibold rounded-md bg-brand-soft text-brand hover:opacity-80 disabled:opacity-40"
          >
            Verify
          </button>
          {verify !== null && (
            <span className={`text-xs font-semibold ${verify ? "text-accent" : "text-destructive"}`}>
              {verify ? "✓ Valid signature" : "✗ Invalid signature"}
            </span>
          )}
        </div>
      }
    />
  );
}