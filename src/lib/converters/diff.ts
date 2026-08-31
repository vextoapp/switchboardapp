import { diffLines, createTwoFilesPatch, type Change } from "diff";

export interface DiffLine {
  type: "add" | "del" | "ctx";
  text: string;
}

export function computeLineDiff(left: string, right: string): DiffLine[] {
  const changes = diffLines(left, right);
  const out: DiffLine[] = [];
  for (const c of changes as Change[]) {
    const lines = c.value.replace(/\n$/, "").split("\n");
    for (const line of lines) {
      out.push({
        type: c.added ? "add" : c.removed ? "del" : "ctx",
        text: line,
      });
    }
  }
  return out;
}

export function unifiedDiff(left: string, right: string, leftName = "a", rightName = "b"): string {
  return createTwoFilesPatch(leftName, rightName, left, right);
}

export function canonicalizeJson(s: string): string {
  const v = JSON.parse(s);
  return JSON.stringify(sortKeys(v), null, 2);
}

function sortKeys(v: unknown): unknown {
  if (Array.isArray(v)) return v.map(sortKeys);
  if (v && typeof v === "object") {
    const o: Record<string, unknown> = {};
    for (const k of Object.keys(v as Record<string, unknown>).sort()) {
      o[k] = sortKeys((v as Record<string, unknown>)[k]);
    }
    return o;
  }
  return v;
}

export function summary(diff: DiffLine[]): { added: number; removed: number } {
  let added = 0, removed = 0;
  for (const d of diff) {
    if (d.type === "add") added++;
    else if (d.type === "del") removed++;
  }
  return { added, removed };
}