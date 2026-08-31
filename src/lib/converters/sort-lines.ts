export interface SortOpts {
  mode: "alpha" | "alpha-ci" | "numeric" | "length" | "natural" | "shuffle" | "reverse-only";
  reverse: boolean;
  unique: boolean;
  trim: boolean;
  removeBlank: boolean;
}

const naturalCmp = new Intl.Collator(undefined, { numeric: true, sensitivity: "base" }).compare;

export function sortLines(input: string, o: SortOpts): { output: string; count: number; removed: number } {
  let lines = input.split(/\r?\n/);
  if (o.trim) lines = lines.map((l) => l.trim());
  if (o.removeBlank) lines = lines.filter((l) => l.length > 0);
  const before = lines.length;

  if (o.mode !== "reverse-only" && o.mode !== "shuffle") {
    lines = [...lines].sort((a, b) => {
      switch (o.mode) {
        case "alpha": return a < b ? -1 : a > b ? 1 : 0;
        case "alpha-ci": return a.toLowerCase() < b.toLowerCase() ? -1 : a.toLowerCase() > b.toLowerCase() ? 1 : 0;
        case "numeric": return (Number(a) || 0) - (Number(b) || 0);
        case "length": return a.length - b.length;
        case "natural": return naturalCmp(a, b);
        default: return 0;
      }
    });
  } else if (o.mode === "shuffle") {
    lines = [...lines];
    for (let i = lines.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [lines[i], lines[j]] = [lines[j], lines[i]];
    }
  }

  if (o.reverse) lines.reverse();

  if (o.unique) {
    const seen = new Set<string>();
    lines = lines.filter((l) => (seen.has(l) ? false : (seen.add(l), true)));
  }

  return { output: lines.join("\n"), count: lines.length, removed: before - lines.length };
}