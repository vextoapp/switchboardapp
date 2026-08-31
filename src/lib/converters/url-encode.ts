export function encodeUrl(s: string): string {
  return encodeURIComponent(s);
}

export function decodeUrl(s: string): string {
  return decodeURIComponent(s.replace(/\+/g, " "));
}

export function parseQuery(qs: string): Array<[string, string]> {
  const clean = qs.trim().replace(/^[?#]/, "");
  const p = new URLSearchParams(clean);
  return Array.from(p.entries());
}

export function buildQuery(pairs: Array<[string, string]>): string {
  const p = new URLSearchParams();
  for (const [k, v] of pairs) if (k) p.append(k, v);
  return p.toString();
}