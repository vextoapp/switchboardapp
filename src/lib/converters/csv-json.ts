import Papa from "papaparse";

export type JsonStyle = "objects" | "arrays" | "ndjson";
export type CsvDelimiter = "," | ";" | "\t" | "|" | "auto";

export interface CsvParseOptions {
  header: boolean;
  delimiter: CsvDelimiter;
  style: JsonStyle;
}

export interface CsvParseResult {
  json: string;
  rows: unknown[];
  fields: string[];
  rowCount: number;
  columnCount: number;
  detectedDelimiter: string;
  errors: { row: number; message: string }[];
}

export function csvToJson(csv: string, options: CsvParseOptions): CsvParseResult {
  const delim = options.delimiter === "auto" ? undefined : options.delimiter;
  const result = Papa.parse<Record<string, unknown> | unknown[]>(csv, {
    header: options.header,
    skipEmptyLines: true,
    dynamicTyping: true,
    delimiter: delim,
  });

  const errors = result.errors.map((e) => ({
    row: e.row ?? -1,
    message: e.message,
  }));
  const data = result.data;
  const fields = options.header
    ? (result.meta.fields as string[] | undefined) ?? []
    : data.length > 0 && Array.isArray(data[0])
      ? (data[0] as unknown[]).map((_, i) => `col${i + 1}`)
      : [];

  let payload: unknown[] = data;
  if (options.style === "arrays" && options.header) {
    payload = data.map((row) => fields.map((f) => (row as Record<string, unknown>)[f]));
  }

  let json: string;
  if (options.style === "ndjson") {
    json = data.map((row) => JSON.stringify(row)).join("\n");
  } else {
    json = JSON.stringify(payload, null, 2);
  }

  return {
    json,
    rows: data,
    fields,
    rowCount: data.length,
    columnCount: fields.length || (Array.isArray(data[0]) ? (data[0] as unknown[]).length : 0),
    detectedDelimiter: result.meta.delimiter,
    errors,
  };
}

export function jsonToCsv(json: string, delimiter: CsvDelimiter = ","): string {
  const trimmed = json.trim();
  // Support NDJSON: one JSON value per line.
  let parsed: unknown;
  if (trimmed.startsWith("[")) {
    parsed = JSON.parse(trimmed);
  } else if (trimmed.includes("\n")) {
    parsed = trimmed
      .split(/\n+/)
      .filter(Boolean)
      .map((line) => JSON.parse(line));
  } else {
    parsed = JSON.parse(trimmed);
  }
  if (!Array.isArray(parsed)) {
    throw new Error("JSON must be an array (or NDJSON) of records");
  }
  return Papa.unparse(parsed as Record<string, unknown>[], {
    delimiter: delimiter === "auto" ? "," : delimiter,
  });
}