export type Align = "left" | "center" | "right";

export interface MdTableOpts {
  delimiter: "auto" | "," | "\t" | ";" | "|";
  hasHeader: boolean;
  align: Align;
}

function detectDelimiter(text: string): string {
  const first = text.split(/\r?\n/).find((l) => l.trim()) || "";
  const candidates = ["\t", ",", ";", "|"];
  let best = ",", max = -1;
  for (const d of candidates) {
    const n = first.split(d).length;
    if (n > max) { max = n; best = d; }
  }
  return best;
}

function parseLine(line: string, delim: string): string[] {
  if (delim !== ",") return line.split(delim).map((c) => c.trim());
  // simple CSV with quotes
  const out: string[] = [];
  let cur = "", inQ = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (inQ) {
      if (ch === '"' && line[i + 1] === '"') { cur += '"'; i++; }
      else if (ch === '"') inQ = false;
      else cur += ch;
    } else {
      if (ch === '"') inQ = true;
      else if (ch === ",") { out.push(cur.trim()); cur = ""; }
      else cur += ch;
    }
  }
  out.push(cur.trim());
  return out;
}

function escapeCell(s: string): string {
  return s.replace(/\|/g, "\\|").replace(/\n/g, " ");
}

export function toMarkdownTable(text: string, opts: MdTableOpts): string {
  const lines = text.replace(/\r\n/g, "\n").split("\n").filter((l) => l.length);
  if (!lines.length) return "";
  const delim = opts.delimiter === "auto" ? detectDelimiter(text) : opts.delimiter;
  const rows = lines.map((l) => parseLine(l, delim));
  const cols = Math.max(...rows.map((r) => r.length));
  for (const r of rows) while (r.length < cols) r.push("");

  const header = opts.hasHeader ? rows.shift()! : Array.from({ length: cols }, (_, i) => `Column ${i + 1}`);
  const widths = header.map((h, i) =>
    Math.max(h.length, ...rows.map((r) => (r[i] || "").length), 3),
  );
  const sep = widths.map((w) => {
    const dashes = "-".repeat(Math.max(3, w));
    if (opts.align === "left") return `:${dashes.slice(1)}`;
    if (opts.align === "right") return `${dashes.slice(1)}:`;
    if (opts.align === "center") return `:${dashes.slice(2)}:`;
    return dashes;
  });

  const pad = (s: string, w: number) => {
    const v = escapeCell(s);
    if (opts.align === "right") return v.padStart(w, " ");
    if (opts.align === "center") {
      const total = w - v.length;
      const left = Math.floor(total / 2);
      return " ".repeat(Math.max(0, left)) + v + " ".repeat(Math.max(0, total - left));
    }
    return v.padEnd(w, " ");
  };

  const head = `| ${header.map((h, i) => pad(h, widths[i])).join(" | ")} |`;
  const sepRow = `| ${sep.join(" | ")} |`;
  const body = rows.map((r) => `| ${r.map((c, i) => pad(c, widths[i])).join(" | ")} |`).join("\n");
  return [head, sepRow, body].filter(Boolean).join("\n");
}