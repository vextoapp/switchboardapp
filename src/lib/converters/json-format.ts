import { JSONPath } from "jsonpath-plus";

export function prettify(input: string, indent = 2): string {
  return JSON.stringify(JSON.parse(stripJsonc(input)), null, indent);
}

export function minify(input: string): string {
  return JSON.stringify(JSON.parse(stripJsonc(input)));
}

export function sortKeysDeep(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(sortKeysDeep);
  if (value && typeof value === "object") {
    const out: Record<string, unknown> = {};
    for (const k of Object.keys(value as Record<string, unknown>).sort()) {
      out[k] = sortKeysDeep((value as Record<string, unknown>)[k]);
    }
    return out;
  }
  return value;
}

export function escapeJsonString(input: string): string {
  return JSON.stringify(input);
}

export function unescapeJsonString(input: string): string {
  const trimmed = input.trim();
  if ((trimmed.startsWith('"') && trimmed.endsWith('"')) || (trimmed.startsWith("'") && trimmed.endsWith("'"))) {
    return JSON.parse('"' + trimmed.slice(1, -1).replace(/"/g, '\\"') + '"');
  }
  return JSON.parse('"' + input.replace(/\\/g, "\\\\").replace(/"/g, '\\"') + '"');
}

export function jsonStats(value: unknown): { objects: number; arrays: number; strings: number; numbers: number; booleans: number; nulls: number; depth: number; keys: number } {
  const stats = { objects: 0, arrays: 0, strings: 0, numbers: 0, booleans: 0, nulls: 0, depth: 0, keys: 0 };
  const walk = (v: unknown, d: number) => {
    if (d > stats.depth) stats.depth = d;
    if (v === null) stats.nulls++;
    else if (Array.isArray(v)) { stats.arrays++; for (const x of v) walk(x, d + 1); }
    else if (typeof v === "object") {
      stats.objects++;
      for (const k of Object.keys(v as Record<string, unknown>)) { stats.keys++; walk((v as Record<string, unknown>)[k], d + 1); }
    }
    else if (typeof v === "string") stats.strings++;
    else if (typeof v === "number") stats.numbers++;
    else if (typeof v === "boolean") stats.booleans++;
  };
  walk(value, 0);
  return stats;
}

export function runJsonPath(value: unknown, path: string): unknown {
  return JSONPath({ path, json: value as object, wrap: true });
}

export function validate(input: string): { ok: true } | { ok: false; error: string; line?: number; col?: number } {
  try {
    JSON.parse(stripJsonc(input));
    return { ok: true };
  } catch (e) {
    const msg = e instanceof Error ? e.message : "Invalid JSON";
    const m = msg.match(/position\s+(\d+)/i);
    if (m) {
      const pos = Number(m[1]);
      const before = input.slice(0, pos);
      const line = before.split("\n").length;
      const col = pos - before.lastIndexOf("\n");
      return { ok: false, error: msg, line, col };
    }
    return { ok: false, error: msg };
  }
}

// JSONC (JSON with comments) tolerance — strip // line and /* block */ comments
// and trailing commas. Respects strings.
export function stripJsonc(input: string): string {
  let out = "";
  let i = 0;
  const n = input.length;
  while (i < n) {
    const c = input[i];
    if (c === '"') {
      let j = i + 1;
      while (j < n) {
        if (input[j] === "\\") { j += 2; continue; }
        if (input[j] === '"') { j++; break; }
        j++;
      }
      out += input.slice(i, j);
      i = j;
      continue;
    }
    if (c === "/" && input[i + 1] === "/") {
      const nl = input.indexOf("\n", i);
      i = nl === -1 ? n : nl;
      continue;
    }
    if (c === "/" && input[i + 1] === "*") {
      const end = input.indexOf("*/", i + 2);
      i = end === -1 ? n : end + 2;
      continue;
    }
    out += c;
    i++;
  }
  // strip trailing commas
  return out.replace(/,(\s*[}\]])/g, "$1");
}