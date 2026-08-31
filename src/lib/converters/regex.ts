export interface RegexMatch {
  match: string;
  index: number;
  groups: string[];
  named: Record<string, string>;
}

export interface RegexResult {
  ok: true;
  matches: RegexMatch[];
}

export interface RegexError {
  ok: false;
  error: string;
}

export function runRegex(pattern: string, flags: string, text: string): RegexResult | RegexError {
  try {
    const safeFlags = flags.includes("g") ? flags : flags + "g";
    const re = new RegExp(pattern, safeFlags);
    const matches: RegexMatch[] = [];
    let last = -1;
    for (const m of text.matchAll(re)) {
      if (m.index === last) break; // zero-width loop guard
      last = m.index ?? -1;
      matches.push({
        match: m[0],
        index: m.index ?? 0,
        groups: m.slice(1).map((g) => g ?? ""),
        named: m.groups ? { ...m.groups } : {},
      });
      if (matches.length > 5000) break;
    }
    return { ok: true, matches };
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : "Invalid regex" };
  }
}

export function highlightMatches(text: string, matches: RegexMatch[]): Array<{ text: string; match: boolean }> {
  if (matches.length === 0) return [{ text, match: false }];
  const parts: Array<{ text: string; match: boolean }> = [];
  let cursor = 0;
  for (const m of matches) {
    if (m.index > cursor) parts.push({ text: text.slice(cursor, m.index), match: false });
    parts.push({ text: m.match, match: true });
    cursor = m.index + m.match.length;
  }
  if (cursor < text.length) parts.push({ text: text.slice(cursor), match: false });
  return parts;
}