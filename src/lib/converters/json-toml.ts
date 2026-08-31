import { parse as tomlParse, stringify as tomlStringify } from "smol-toml";

export function jsonToToml(input: string): string {
  const data = JSON.parse(input);
  if (data === null || typeof data !== "object" || Array.isArray(data)) {
    throw new Error("TOML root must be an object");
  }
  return tomlStringify(data as Record<string, unknown>);
}

export function tomlToJson(input: string): string {
  const data = tomlParse(input);
  return JSON.stringify(data, null, 2);
}