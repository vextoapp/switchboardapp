export interface Parsed {
  date: Date;
  detected: "unix-s" | "unix-ms" | "iso" | "string";
}

export function parseInput(raw: string): Parsed {
  const s = raw.trim();
  if (!s) throw new Error("Empty input");
  if (/^-?\d+$/.test(s)) {
    const n = Number(s);
    // Heuristic: > 10^12 → ms, else seconds
    const isMs = Math.abs(n) >= 1e12;
    const date = new Date(isMs ? n : n * 1000);
    if (isNaN(date.getTime())) throw new Error("Invalid timestamp");
    return { date, detected: isMs ? "unix-ms" : "unix-s" };
  }
  const date = new Date(s);
  if (isNaN(date.getTime())) throw new Error("Could not parse date");
  return { date, detected: /^\d{4}-/.test(s) ? "iso" : "string" };
}

export function formatAll(date: Date, tz: string) {
  const ms = date.getTime();
  return {
    unixSeconds: Math.floor(ms / 1000).toString(),
    unixMillis: ms.toString(),
    iso: date.toISOString(),
    utc: date.toUTCString(),
    local: new Intl.DateTimeFormat(undefined, {
      dateStyle: "full",
      timeStyle: "long",
      timeZone: tz,
    }).format(date),
    relative: formatRelative(date),
  };
}

function formatRelative(date: Date): string {
  const diff = date.getTime() - Date.now();
  const abs = Math.abs(diff);
  const rtf = new Intl.RelativeTimeFormat(undefined, { numeric: "auto" });
  const units: Array<[Intl.RelativeTimeFormatUnit, number]> = [
    ["year", 365 * 24 * 3600 * 1000],
    ["month", 30 * 24 * 3600 * 1000],
    ["day", 24 * 3600 * 1000],
    ["hour", 3600 * 1000],
    ["minute", 60 * 1000],
    ["second", 1000],
  ];
  for (const [unit, ms] of units) {
    if (abs >= ms || unit === "second") {
      return rtf.format(Math.round(diff / ms), unit);
    }
  }
  return "now";
}