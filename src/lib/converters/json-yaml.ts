import { parse as yamlParse, stringify as yamlStringify } from "yaml";

export function jsonToYaml(input: string): string {
  const data = JSON.parse(input);
  return yamlStringify(data);
}

export function yamlToJson(input: string): string {
  const data = yamlParse(input);
  return JSON.stringify(data, null, 2);
}