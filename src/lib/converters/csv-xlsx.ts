export async function csvToXlsx(csvText: string, sheetName = "Sheet1"): Promise<Uint8Array> {
  const XLSX = await import("xlsx");
  const ws = XLSX.read(csvText, { type: "string" }).Sheets["Sheet1"];
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, sheetName);
  const out = XLSX.write(wb, { type: "array", bookType: "xlsx" });
  return new Uint8Array(out);
}

export interface XlsxSheets {
  names: string[];
  csv: (name: string) => string;
}

export async function xlsxToSheets(buf: ArrayBuffer): Promise<XlsxSheets> {
  const XLSX = await import("xlsx");
  const wb = XLSX.read(buf, { type: "array" });
  return {
    names: wb.SheetNames,
    csv: (name) => XLSX.utils.sheet_to_csv(wb.Sheets[name]),
  };
}