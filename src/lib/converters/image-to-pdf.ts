export type PageSize = "Letter" | "A4" | "Fit";

const PAGE_DIMENSIONS: Record<Exclude<PageSize, "Fit">, [number, number]> = {
  Letter: [612, 792],
  A4: [595.28, 841.89],
};

export interface ImageToPdfOptions {
  pageSize: PageSize;
  orientation: "portrait" | "landscape";
  marginPt: number;
}

export async function imagesToPdf(files: File[], opts: ImageToPdfOptions): Promise<Uint8Array> {
  const { PDFDocument } = await import("pdf-lib");
  const pdf = await PDFDocument.create();

  for (const file of files) {
    const bytes = await file.arrayBuffer();
    const isPng = file.type === "image/png" || file.name.toLowerCase().endsWith(".png");
    const img = isPng ? await pdf.embedPng(bytes) : await pdf.embedJpg(bytes);

    let pageW: number, pageH: number;
    if (opts.pageSize === "Fit") {
      pageW = img.width + opts.marginPt * 2;
      pageH = img.height + opts.marginPt * 2;
    } else {
      const [w, h] = PAGE_DIMENSIONS[opts.pageSize];
      [pageW, pageH] = opts.orientation === "landscape" ? [h, w] : [w, h];
    }

    const page = pdf.addPage([pageW, pageH]);
    const availableWidth = pageW - opts.marginPt * 2;
    const availableHeight = pageH - opts.marginPt * 2;
    const scale = Math.min(availableWidth / img.width, availableHeight / img.height, 1);
    const drawWidth = img.width * scale;
    const drawHeight = img.height * scale;
    page.drawImage(img, {
      x: (pageW - drawWidth) / 2,
      y: (pageH - drawHeight) / 2,
      width: drawWidth,
      height: drawHeight,
    });
  }

  return pdf.save();
}

export async function pdfToImages(file: File, scale = 2): Promise<Blob[]> {
  const pdfjs = await import("pdfjs-dist");
  const workerSrc = (await import("pdfjs-dist/build/pdf.worker.min.mjs?url")).default;
  pdfjs.GlobalWorkerOptions.workerSrc = workerSrc;

  const buf = await file.arrayBuffer();
  const doc = await pdfjs.getDocument({ data: buf }).promise;
  const blobs: Blob[] = [];
  for (let i = 1; i <= doc.numPages; i++) {
    const page = await doc.getPage(i);
    const viewport = page.getViewport({ scale });
    const canvas = document.createElement("canvas");
    canvas.width = viewport.width;
    canvas.height = viewport.height;
    const ctx = canvas.getContext("2d")!;
    await page.render({ canvasContext: ctx, viewport, canvas }).promise;
    const blob: Blob = await new Promise((res) => canvas.toBlob((b) => res(b!), "image/png"));
    blobs.push(blob);
  }
  return blobs;
}