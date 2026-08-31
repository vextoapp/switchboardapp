import QRCode from "qrcode";

export type QrLevel = "L" | "M" | "Q" | "H";

export async function qrToDataUrl(text: string, opts: { size?: number; level?: QrLevel; margin?: number } = {}): Promise<string> {
  return QRCode.toDataURL(text, {
    errorCorrectionLevel: opts.level ?? "M",
    margin: opts.margin ?? 2,
    width: opts.size ?? 512,
    color: { dark: "#000000ff", light: "#ffffffff" },
  });
}

export async function qrToSvg(text: string, opts: { level?: QrLevel; margin?: number } = {}): Promise<string> {
  return QRCode.toString(text, {
    type: "svg",
    errorCorrectionLevel: opts.level ?? "M",
    margin: opts.margin ?? 2,
  });
}

export function wifiPayload(opts: { ssid: string; password: string; type: "WPA" | "WEP" | "nopass"; hidden?: boolean }): string {
  const esc = (s: string) => s.replace(/([\\;,":])/g, "\\$1");
  return `WIFI:T:${opts.type};S:${esc(opts.ssid)};P:${esc(opts.password)};${opts.hidden ? "H:true;" : ""};`;
}

export function vcardPayload(opts: { name: string; org?: string; phone?: string; email?: string; url?: string }): string {
  const lines = ["BEGIN:VCARD", "VERSION:3.0", `FN:${opts.name}`];
  if (opts.org) lines.push(`ORG:${opts.org}`);
  if (opts.phone) lines.push(`TEL:${opts.phone}`);
  if (opts.email) lines.push(`EMAIL:${opts.email}`);
  if (opts.url) lines.push(`URL:${opts.url}`);
  lines.push("END:VCARD");
  return lines.join("\n");
}

export function mailtoPayload(opts: { to: string; subject?: string; body?: string }): string {
  const params: string[] = [];
  if (opts.subject) params.push(`subject=${encodeURIComponent(opts.subject)}`);
  if (opts.body) params.push(`body=${encodeURIComponent(opts.body)}`);
  return `mailto:${opts.to}${params.length ? "?" + params.join("&") : ""}`;
}