import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Download } from "lucide-react";
import { ConverterHeader } from "../components/ConverterHeader";
import { qrToDataUrl, qrToSvg, wifiPayload, vcardPayload, mailtoPayload, type QrLevel } from "../lib/converters/qr";
import { converted } from "@/lib/lighthouse";

export const Route = createFileRoute("/qr")({
  head: () => ({
    meta: [
      { title: "QR Code Generator: Free, Offline, No Upload" },
      { name: "description", content: "Generate QR codes from text, URL, WiFi, vCard, or email, then download as PNG or SVG. Local in your browser." },
      { property: "og:title", content: "QR Code Generator | Switchboard" },
      { property: "og:description", content: "Local QR code generator. PNG + SVG output." },
      { property: "og:url", content: "https://switchboard.vexto.app/qr" },
    ],
    links: [{ rel: "canonical", href: "https://switchboard.vexto.app/qr" }],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: 'QR Code Generator',
        applicationCategory: "UtilitiesApplication",
        operatingSystem: "Browser",
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      }),
    }],
  }),
  component: Page,
});

type Mode = "text" | "url" | "wifi" | "vcard" | "email";

function Page() {
  const [mode, setMode] = useState<Mode>("url");
  const [text, setText] = useState("https://vexto.app");
  const [wifi, setWifi] = useState({ ssid: "", password: "", type: "WPA" as const, hidden: false });
  const [vcard, setVcard] = useState({ name: "", org: "", phone: "", email: "", url: "" });
  const [email, setEmail] = useState({ to: "", subject: "", body: "" });
  const [size, setSize] = useState(512);
  const [level, setLevel] = useState<QrLevel>("M");
  const [dataUrl, setDataUrl] = useState("");
  const [error, setError] = useState<string | null>(null);

  const payload = (() => {
    switch (mode) {
      case "text":
      case "url": return text;
      case "wifi": return wifi.ssid ? wifiPayload(wifi) : "";
      case "vcard": return vcard.name ? vcardPayload(vcard) : "";
      case "email": return email.to ? mailtoPayload(email) : "";
    }
  })();

  useEffect(() => {
    if (!payload) { setDataUrl(""); return; }
    let cancelled = false;
    qrToDataUrl(payload, { size, level })
      .then((u) => { if (!cancelled) { setDataUrl(u); setError(null); } })
      .catch((e) => { if (!cancelled) { setError(e?.message ?? "QR error"); setDataUrl(""); } });
    return () => { cancelled = true; };
  }, [payload, size, level]);

  const downloadPng = () => {
    if (!dataUrl) return;
    const a = document.createElement("a");
    a.href = dataUrl; a.download = "qr.png"; a.click(); converted();
  };
  const downloadSvg = async () => {
    if (!payload) return;
    try {
      const svg = await qrToSvg(payload, { level });
      const blob = new Blob([svg], { type: "image/svg+xml" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob); a.download = "qr.svg"; a.click(); converted();
      URL.revokeObjectURL(a.href);
    } catch (e) { toast.error(e instanceof Error ? e.message : "SVG export failed"); }
  };

  return (
    <>
      <ConverterHeader
        toolPath="/qr"
        title="QR Code Generator"
        actions={
          <div className="flex items-center gap-2">
            <button onClick={downloadSvg} disabled={!payload} className="flex items-center gap-2 px-3 py-1.5 text-xs font-semibold rounded-md hover:bg-surface-muted transition-colors disabled:opacity-40">
              <Download className="size-3.5" /> SVG
            </button>
            <button onClick={downloadPng} disabled={!dataUrl} className="flex items-center gap-2 px-3 py-1.5 text-xs font-semibold rounded-md bg-brand text-brand-foreground hover:opacity-90 disabled:opacity-40">
              <Download className="size-3.5" /> PNG
            </button>
          </div>
        }
      />
      <div className="flex-1 overflow-y-auto p-8">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div className="flex flex-wrap gap-1 p-1 bg-card/60 border border-border rounded-lg">
              {(["text", "url", "wifi", "vcard", "email"] as Mode[]).map((m) => (
                <button key={m} onClick={() => setMode(m)} className={`flex-1 px-3 py-1.5 text-xs font-semibold rounded-md uppercase tracking-wider transition-colors ${mode === m ? "bg-brand text-brand-foreground" : "text-muted-foreground hover:text-foreground"}`}>{m}</button>
              ))}
            </div>

            <div className="bg-card/60 backdrop-blur border border-border rounded-2xl p-5 space-y-3">
              {(mode === "text" || mode === "url") && (
                <Field label={mode === "url" ? "URL" : "Text"}>
                  <input value={text} onChange={(e) => setText(e.target.value)} className={fieldCls} placeholder={mode === "url" ? "https://example.com" : "Hello world"} />
                </Field>
              )}
              {mode === "wifi" && (
                <>
                  <Field label="SSID"><input value={wifi.ssid} onChange={(e) => setWifi({ ...wifi, ssid: e.target.value })} className={fieldCls} /></Field>
                  <Field label="Password"><input value={wifi.password} onChange={(e) => setWifi({ ...wifi, password: e.target.value })} className={fieldCls} /></Field>
                  <Field label="Security">
                    <select value={wifi.type} onChange={(e) => setWifi({ ...wifi, type: e.target.value as "WPA" })} className={fieldCls}>
                      <option>WPA</option><option>WEP</option><option value="nopass">None</option>
                    </select>
                  </Field>
                </>
              )}
              {mode === "vcard" && (
                <>
                  <Field label="Name"><input value={vcard.name} onChange={(e) => setVcard({ ...vcard, name: e.target.value })} className={fieldCls} /></Field>
                  <Field label="Org"><input value={vcard.org} onChange={(e) => setVcard({ ...vcard, org: e.target.value })} className={fieldCls} /></Field>
                  <Field label="Phone"><input value={vcard.phone} onChange={(e) => setVcard({ ...vcard, phone: e.target.value })} className={fieldCls} /></Field>
                  <Field label="Email"><input value={vcard.email} onChange={(e) => setVcard({ ...vcard, email: e.target.value })} className={fieldCls} /></Field>
                  <Field label="URL"><input value={vcard.url} onChange={(e) => setVcard({ ...vcard, url: e.target.value })} className={fieldCls} /></Field>
                </>
              )}
              {mode === "email" && (
                <>
                  <Field label="To"><input value={email.to} onChange={(e) => setEmail({ ...email, to: e.target.value })} className={fieldCls} /></Field>
                  <Field label="Subject"><input value={email.subject} onChange={(e) => setEmail({ ...email, subject: e.target.value })} className={fieldCls} /></Field>
                  <Field label="Body"><textarea value={email.body} onChange={(e) => setEmail({ ...email, body: e.target.value })} className={fieldCls + " min-h-[80px]"} /></Field>
                </>
              )}
            </div>

            <div className="bg-card/60 backdrop-blur border border-border rounded-2xl p-5 space-y-3">
              <Field label={`Size: ${size}px`}>
                <input aria-label="QR code size in pixels" type="range" min={128} max={1024} step={32} value={size} onChange={(e) => setSize(Number(e.target.value))} className="w-full" />
              </Field>
              <Field label="Error correction">
                <div className="flex gap-1">
                  {(["L", "M", "Q", "H"] as QrLevel[]).map((l) => (
                    <button key={l} onClick={() => setLevel(l)} className={`flex-1 px-2 py-1 text-xs font-semibold rounded-md ${l === level ? "bg-brand text-brand-foreground" : "bg-surface-muted text-muted-foreground hover:text-foreground"}`}>{l}</button>
                  ))}
                </div>
              </Field>
            </div>
          </div>

          <div className="bg-card/60 backdrop-blur border border-border rounded-2xl p-6 flex items-center justify-center min-h-[400px]">
            {error ? (
              <div className="text-destructive text-sm font-mono">{error}</div>
            ) : dataUrl ? (
              <img src={dataUrl} alt="QR code" className="max-w-full max-h-[60vh] rounded-lg shadow-lg" />
            ) : (
              <div className="text-muted-foreground text-sm">Fill in the form to generate a QR code.</div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

const fieldCls = "w-full px-3 py-2 text-sm font-mono bg-transparent border border-border rounded-md outline-none focus:border-brand";

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">{label}</span>
      <div className="mt-1">{children}</div>
    </label>
  );
}