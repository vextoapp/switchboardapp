export type CaseKind =
  | "camel"
  | "pascal"
  | "snake"
  | "constant"
  | "kebab"
  | "train"
  | "title"
  | "sentence"
  | "upper"
  | "lower";

function tokens(s: string): string[] {
  return s
    .replace(/([a-z\d])([A-Z])/g, "$1 $2")
    .replace(/([A-Z]+)([A-Z][a-z])/g, "$1 $2")
    .split(/[\s_\-\.\/\\]+/)
    .filter(Boolean)
    .map((w) => w.toLowerCase());
}

export function toCase(input: string, kind: CaseKind): string {
  if (kind === "upper") return input.toUpperCase();
  if (kind === "lower") return input.toLowerCase();
  const t = tokens(input);
  if (!t.length) return "";
  const cap = (w: string) => w.charAt(0).toUpperCase() + w.slice(1);
  switch (kind) {
    case "camel": return t[0] + t.slice(1).map(cap).join("");
    case "pascal": return t.map(cap).join("");
    case "snake": return t.join("_");
    case "constant": return t.join("_").toUpperCase();
    case "kebab": return t.join("-");
    case "train": return t.map(cap).join("-");
    case "title": return t.map(cap).join(" ");
    case "sentence": return cap(t.join(" "));
  }
}

export const CASES: { id: CaseKind; label: string; example: string }[] = [
  { id: "camel", label: "camelCase", example: "helloWorld" },
  { id: "pascal", label: "PascalCase", example: "HelloWorld" },
  { id: "snake", label: "snake_case", example: "hello_world" },
  { id: "constant", label: "CONSTANT_CASE", example: "HELLO_WORLD" },
  { id: "kebab", label: "kebab-case", example: "hello-world" },
  { id: "train", label: "Train-Case", example: "Hello-World" },
  { id: "title", label: "Title Case", example: "Hello World" },
  { id: "sentence", label: "Sentence case", example: "Hello world" },
  { id: "upper", label: "UPPER CASE", example: "HELLO WORLD" },
  { id: "lower", label: "lower case", example: "hello world" },
];