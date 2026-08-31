export type EscapeMode = "html" | "js" | "css" | "regex" | "sql" | "url";

export function escapeText(input: string, mode: EscapeMode): string {
  switch (mode) {
    case "html":
      return input.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]!));
    case "js":
      return input.replace(/[\\\n\r\t\b\f"']/g, (c) => ({ "\\": "\\\\", "\n": "\\n", "\r": "\\r", "\t": "\\t", "\b": "\\b", "\f": "\\f", '"': '\\"', "'": "\\'" }[c]!));
    case "css":
      return input.replace(/[^a-zA-Z0-9_-]/g, (c) => "\\" + c.charCodeAt(0).toString(16) + " ");
    case "regex":
      return input.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    case "sql":
      return input.replace(/'/g, "''");
    case "url":
      return encodeURIComponent(input);
  }
}

export function unescapeText(input: string, mode: EscapeMode): string {
  switch (mode) {
    case "html": {
      const map: Record<string, string> = { "&amp;": "&", "&lt;": "<", "&gt;": ">", "&quot;": '"', "&#39;": "'", "&apos;": "'", "&nbsp;": " " };
      return input
        .replace(/&(amp|lt|gt|quot|#39|apos|nbsp);/g, (m) => map[m] ?? m)
        .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
        .replace(/&#x([\da-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)));
    }
    case "js":
      return input.replace(/\\(["'\\bfnrt]|u\{[\da-f]+\}|u[\da-f]{4}|x[\da-f]{2})/gi, (_, esc) => {
        if (esc === "n") return "\n";
        if (esc === "r") return "\r";
        if (esc === "t") return "\t";
        if (esc === "b") return "\b";
        if (esc === "f") return "\f";
        if (esc === '"' || esc === "'" || esc === "\\") return esc;
        if (esc.startsWith("u{")) return String.fromCodePoint(parseInt(esc.slice(2, -1), 16));
        if (esc.startsWith("u")) return String.fromCodePoint(parseInt(esc.slice(1), 16));
        if (esc.startsWith("x")) return String.fromCodePoint(parseInt(esc.slice(1), 16));
        return esc;
      });
    case "css":
      return input.replace(/\\([\da-f]{1,6})\s?/gi, (_, hex) => String.fromCodePoint(parseInt(hex, 16)));
    case "regex":
      return input.replace(/\\([.*+?^${}()|[\]\\])/g, "$1");
    case "sql":
      return input.replace(/''/g, "'");
    case "url":
      try { return decodeURIComponent(input); } catch { return input; }
  }
}