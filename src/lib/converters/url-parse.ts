export interface ParsedUrl {
  href: string;
  protocol: string;
  username: string;
  password: string;
  host: string;
  hostname: string;
  port: string;
  pathname: string;
  search: string;
  hash: string;
  origin: string;
  params: { key: string; value: string }[];
}

export function parseUrl(input: string): ParsedUrl {
  const raw = input.trim();
  const url = new URL(raw);
  const params: { key: string; value: string }[] = [];
  url.searchParams.forEach((value, key) => params.push({ key, value }));
  return {
    href: url.href,
    protocol: url.protocol,
    username: url.username,
    password: url.password,
    host: url.host,
    hostname: url.hostname,
    port: url.port,
    pathname: url.pathname,
    search: url.search,
    hash: url.hash,
    origin: url.origin,
    params,
  };
}

export function buildUrl(parts: {
  protocol: string;
  hostname: string;
  port: string;
  pathname: string;
  params: { key: string; value: string }[];
  hash: string;
}): string {
  const proto = parts.protocol.replace(/:$/, "");
  const portPart = parts.port ? `:${parts.port}` : "";
  const search = new URLSearchParams();
  parts.params.forEach((p) => { if (p.key) search.append(p.key, p.value); });
  const qs = search.toString();
  const path = parts.pathname.startsWith("/") ? parts.pathname : `/${parts.pathname}`;
  const hash = parts.hash ? (parts.hash.startsWith("#") ? parts.hash : `#${parts.hash}`) : "";
  return `${proto}://${parts.hostname}${portPart}${path}${qs ? "?" + qs : ""}${hash}`;
}