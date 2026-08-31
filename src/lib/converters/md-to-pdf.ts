import { marked } from "marked";
import DOMPurify from "dompurify";
import { jsPDF } from "jspdf";

export type PdfPageSize = "a4" | "letter";
export type PdfOrientation = "portrait" | "landscape";

export interface MdToPdfOptions {
  pageSize?: PdfPageSize;
  orientation?: PdfOrientation;
  marginMm?: number;
  gfm?: boolean;
  title?: string;
}

export function markdownToHtmlForPdf(md: string, gfm = true): string {
  marked.setOptions({ gfm, breaks: false });
  const raw = marked.parse(md, { async: false }) as string;
  return DOMPurify.sanitize(raw, {
    FORBID_TAGS: ["iframe", "object", "embed", "base", "form", "script", "style"],
    FORBID_ATTR: ["srcdoc", "formaction", "onerror", "onload"],
  });
}

const PDF_CSS = `
  * { box-sizing: border-box; }
  body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif; color: #111; font-size: 12pt; line-height: 1.55; }
  h1 { font-size: 24pt; margin: 0 0 12pt; border-bottom: 1px solid #ddd; padding-bottom: 6pt; }
  h2 { font-size: 18pt; margin: 18pt 0 10pt; }
  h3 { font-size: 14pt; margin: 14pt 0 8pt; }
  h4, h5, h6 { margin: 12pt 0 6pt; }
  p { margin: 0 0 10pt; }
  ul, ol { margin: 0 0 10pt 20pt; padding: 0; }
  li { margin: 2pt 0; }
  a { color: #2563eb; text-decoration: underline; }
  code { font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; background: #f3f4f6; padding: 1px 4px; border-radius: 3px; font-size: 10.5pt; }
  pre { background: #f6f8fa; border: 1px solid #e5e7eb; border-radius: 4px; padding: 10pt; overflow: hidden; font-size: 10pt; white-space: pre-wrap; word-wrap: break-word; }
  pre code { background: transparent; padding: 0; }
  blockquote { border-left: 3px solid #d1d5db; margin: 0 0 10pt; padding: 2pt 12pt; color: #4b5563; }
  table { border-collapse: collapse; width: 100%; margin: 0 0 10pt; font-size: 10.5pt; }
  th, td { border: 1px solid #d1d5db; padding: 4pt 6pt; text-align: left; }
  th { background: #f3f4f6; }
  hr { border: none; border-top: 1px solid #d1d5db; margin: 14pt 0; }
  img { max-width: 100%; }
`;

function pageDimensionsMm(size: PdfPageSize, orientation: PdfOrientation): { w: number; h: number } {
  const base = size === "letter" ? { w: 215.9, h: 279.4 } : { w: 210, h: 297 };
  return orientation === "landscape" ? { w: base.h, h: base.w } : base;
}

/**
 * Render Markdown to a PDF Blob, entirely in the browser.
 * Uses jsPDF's html() renderer, which lays out an offscreen DOM tree
 * into paginated vector PDF pages (text stays selectable).
 */
export async function markdownToPdf(md: string, opts: MdToPdfOptions = {}): Promise<Blob> {
  if (typeof window === "undefined") {
    throw new Error("markdownToPdf must run in the browser");
  }
  const {
    pageSize = "a4",
    orientation = "portrait",
    marginMm = 18,
    gfm = true,
    title,
  } = opts;

  const html = markdownToHtmlForPdf(md, gfm);
  const { w: pageW } = pageDimensionsMm(pageSize, orientation);
  const contentW = pageW - marginMm * 2;

  // Offscreen container. jsPDF measures the DOM before rasterizing, so it
  // must be attached and have a fixed pixel width matching the content area.
  const mmToPx = 96 / 25.4;
  const container = document.createElement("div");
  container.style.position = "fixed";
  container.style.left = "-10000px";
  container.style.top = "0";
  container.style.width = `${contentW * mmToPx}px`;
  container.style.background = "#ffffff";
  container.innerHTML = `<style>${PDF_CSS}</style><div class="md-pdf-body">${html}</div>`;
  document.body.appendChild(container);

  try {
    const doc = new jsPDF({ unit: "mm", format: pageSize, orientation });
    if (title) doc.setProperties({ title });
    await doc.html(container, {
      x: marginMm,
      y: marginMm,
      width: contentW,
      windowWidth: contentW * mmToPx,
      autoPaging: "text",
      margin: [marginMm, marginMm, marginMm, marginMm],
      html2canvas: { scale: 0.75, useCORS: true, backgroundColor: "#ffffff" },
    });
    return doc.output("blob");
  } finally {
    container.remove();
  }
}