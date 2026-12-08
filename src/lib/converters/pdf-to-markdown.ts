type ProgressFn = (pct: number, status: string) => void;

export type PdfMode = "auto" | "force-ocr" | "text-only";

export interface PdfConvertOptions {
  mode?: PdfMode;
  pageRange?: string; // e.g. "1-5, 8"
  signal?: AbortSignal;
}

function parsePageRange(range: string | undefined, total: number): number[] {
  if (!range || !range.trim()) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }
  const pages = new Set<number>();
  for (const part of range.split(",")) {
    const piece = part.trim();
    if (!piece) continue;
    const m = piece.match(/^(\d+)\s*-\s*(\d+)$/);
    if (m) {
      const a = Math.max(1, parseInt(m[1], 10));
      const b = Math.min(total, parseInt(m[2], 10));
      for (let i = a; i <= b; i++) pages.add(i);
    } else if (/^\d+$/.test(piece)) {
      const n = parseInt(piece, 10);
      if (n >= 1 && n <= total) pages.add(n);
    } else {
      throw new Error(`Invalid page range fragment: "${piece}"`);
    }
  }
  return Array.from(pages).sort((a, b) => a - b);
}

function checkAbort(signal?: AbortSignal) {
  if (signal?.aborted) throw new DOMException("Cancelled", "AbortError");
}

interface PdfTextItem {
  str: string;
  transform: number[];
  height: number;
}

async function loadPdfjs() {
  const pdfjs = await import("pdfjs-dist");
  const workerSrc = (await import("pdfjs-dist/build/pdf.worker.min.mjs?url")).default;
  pdfjs.GlobalWorkerOptions.workerSrc = workerSrc;
  return pdfjs;
}

function itemsToMarkdown(items: PdfTextItem[]): string {
  if (items.length === 0) return "";
  const lines: { y: number; height: number; parts: PdfTextItem[] }[] = [];
  for (const it of items) {
    const y = Math.round(it.transform[5]);
    const existing = lines.find((l) => Math.abs(l.y - y) < 2);
    if (existing) existing.parts.push(it);
    else lines.push({ y, height: it.height, parts: [it] });
  }
  lines.sort((a, b) => b.y - a.y);

  const heights = lines.map((l) => l.height).filter((h) => h > 0);
  const median =
    heights.length > 0
      ? heights.slice().sort((a, b) => a - b)[Math.floor(heights.length / 2)]
      : 12;

  const out: string[] = [];
  let prevY: number | null = null;
  for (const line of lines) {
    const text = line.parts
      .sort((a, b) => a.transform[4] - b.transform[4])
      .map((p) => p.str)
      .join(" ")
      .replace(/\s+/g, " ")
      .trim();
    if (!text) {
      prevY = line.y;
      continue;
    }
    let prefix = "";
    if (line.height >= median * 1.6) prefix = "# ";
    else if (line.height >= median * 1.3) prefix = "## ";
    else if (line.height >= median * 1.15) prefix = "### ";

    let body = text;
    if (/^[\u2022\u00b7\u25cf\u25aa\u25e6\u2023]\s+/.test(body)) {
      body = body.replace(/^[\u2022\u00b7\u25cf\u25aa\u25e6\u2023]\s+/, "- ");
    } else if (/^[-*]\s+/.test(body)) {
      body = body.replace(/^[-*]\s+/, "- ");
    }

    if (prevY !== null && prevY - line.y > median * 1.6 && out.length > 0) {
      out.push("");
    }
    out.push(prefix + body);
    prevY = line.y;
  }
  return out.join("\n");
}

async function ocrPageToText(
  page: import("pdfjs-dist").PDFPageProxy,
  onProgress: ProgressFn,
  baseProgress: number,
  pageWeight: number,
): Promise<string> {
  const viewport = page.getViewport({ scale: 2 });
  const canvas = document.createElement("canvas");
  canvas.width = viewport.width;
  canvas.height = viewport.height;
  const ctx = canvas.getContext("2d");
  if (!ctx) return "";
  await page.render({ canvas, canvasContext: ctx, viewport } as never).promise;

  const { createWorker } = await import("tesseract.js");
  // Self-hosted (scripts/copy-tesseract.mjs), so OCR never reaches a CDN and works offline.
  const worker = await createWorker("eng", 1, {
    // Absolute URLs: the worker runs from a blob: URL, where relative paths don't resolve.
    workerPath: `${location.origin}/tesseract/worker.min.js`,
    corePath: `${location.origin}/tesseract`,
    langPath: `${location.origin}/tesseract`,
    logger: (m: { status: string; progress: number }) => {
      if (m.status === "recognizing text") {
        onProgress(baseProgress + m.progress * pageWeight, "OCR");
      }
    },
  });
  const { data } = await worker.recognize(canvas);
  await worker.terminate();
  return data.text || "";
}

export async function pdfToMarkdown(
  file: File,
  onProgress: ProgressFn = () => {},
  options: PdfConvertOptions = {},
): Promise<string> {
  const mode: PdfMode = options.mode ?? "auto";
  const signal = options.signal;
  onProgress(2, "Loading PDF");
  checkAbort(signal);
  const pdfjs = await loadPdfjs();
  const buf = await file.arrayBuffer();
  const doc = await pdfjs.getDocument({ data: buf }).promise;
  const numPages = doc.numPages;
  const pages = parsePageRange(options.pageRange, numPages);
  if (pages.length === 0) throw new Error("Page range matches no pages");

  const pageOutputs: string[] = [];
  for (let idx = 0; idx < pages.length; idx++) {
    checkAbort(signal);
    const i = pages[idx];
    const baseProgress = 5 + (idx / pages.length) * 90;
    onProgress(baseProgress, `Page ${i}`);
    const page = await doc.getPage(i);
    let md = "";
    if (mode !== "force-ocr") {
      const content = await page.getTextContent();
      const items = content.items as unknown as PdfTextItem[];
      md = itemsToMarkdown(items);
    }
    const needsOcr =
      mode === "force-ocr" || (mode === "auto" && md.trim().length < 20);
    if (needsOcr) {
      const pageWeight = 90 / pages.length;
      const text = await ocrPageToText(page, onProgress, baseProgress, pageWeight);
      md = text
        .split(/\n+/)
        .map((l) => l.trim())
        .filter(Boolean)
        .join("\n\n");
    }
    if (md) pageOutputs.push(md);
    page.cleanup();
  }
  onProgress(100, "Done");
  return pageOutputs.join("\n\n---\n\n");
}